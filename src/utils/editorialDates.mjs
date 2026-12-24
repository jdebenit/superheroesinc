import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { normalizeInternalUrl } from './url.mjs';

/** @type {Map<string, Map<string, { lastModified: Date; firstCommitted: Date }>>} */
const gitDatesCache = new Map();

/**
 * Safely parses a date value into a valid Date instance, or returns undefined.
 *
 * @param {Date | string | number | null | undefined} value
 * @returns {Date | undefined}
 */
export function parseValidDate(value) {
  if (value === null || value === undefined || value === '') return undefined;
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date;
}

/**
 * Returns the latest valid Date among the provided candidates, or undefined.
 *
 * @param {...(Date | string | number | null | undefined)} candidates
 * @returns {Date | undefined}
 */
export function maxDate(...candidates) {
  /** @type {Date | undefined} */
  let latest;
  for (const candidate of candidates) {
    const parsed = parseValidDate(candidate);
    if (!parsed) continue;
    if (!latest || parsed.getTime() > latest.getTime()) {
      latest = parsed;
    }
  }
  return latest;
}

/**
 * Builds (and caches) a map of relative POSIX paths under `src/` to their
 * latest commit date and first commit date from Git history.
 *
 * @param {string} [cwd]
 * @returns {Map<string, { lastModified: Date; firstCommitted: Date }>}
 */
export function getGitFileDatesMap(cwd = process.cwd()) {
  const resolvedCwd = path.resolve(cwd);
  const cached = gitDatesCache.get(resolvedCwd);
  if (cached) return cached;

  /** @type {Map<string, { lastModified: Date; firstCommitted: Date }>} */
  const map = new Map();

  try {
    const output = execFileSync(
      'git',
      ['-c', 'core.quotepath=false', 'log', '--format=COMMIT %cI', '--name-only', '--', 'src/'],
      {
        cwd: resolvedCwd,
        encoding: 'utf8',
        maxBuffer: 32 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    );

    /** @type {Date | undefined} */
    let currentDate;
    for (const rawLine of output.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('COMMIT ')) {
        currentDate = parseValidDate(line.slice('COMMIT '.length).trim());
        continue;
      }
      if (!currentDate) continue;

      const normalizedPath = line.replace(/^"(.*)"$/, '$1').replace(/\\/g, '/');
      const existing = map.get(normalizedPath);
      if (!existing) {
        map.set(normalizedPath, {
          lastModified: currentDate,
          firstCommitted: currentDate,
        });
      } else {
        existing.firstCommitted = currentDate;
      }
    }
  } catch {
    // Git unavailable or not a git repository: omit unknown Git dates
  }

  gitDatesCache.set(resolvedCwd, map);
  return map;
}

/**
 * Clears the in-memory Git date cache (primarily useful in unit tests).
 */
export function clearGitDatesCache() {
  gitDatesCache.clear();
}

/**
 * Resolves unified editorial publication and modification dates:
 * - Original `publishedDate` (`datePlayed` or `pubDate`) is always preserved.
 * - `modifiedDate` prefers explicit frontmatter `updatedDate`, then Git last-modified date,
 *   then `publishedDate` (never falling back to build time).
 * - Guarantees `modifiedDate >= publishedDate` when both exist.
 *
 * @param {{
 *   pubDate?: Date | string | null;
 *   datePlayed?: Date | string | null;
 *   updatedDate?: Date | string | null;
 *   gitLastModified?: Date | string | null;
 * }} input
 */
export function resolveEditorialDates(input) {
  const publishedDate = parseValidDate(input.datePlayed) ?? parseValidDate(input.pubDate);
  const explicitUpdated = parseValidDate(input.updatedDate);
  const gitUpdated = parseValidDate(input.gitLastModified);

  let modifiedDate = explicitUpdated ?? gitUpdated ?? publishedDate;
  if (publishedDate && modifiedDate && modifiedDate.getTime() < publishedDate.getTime()) {
    modifiedDate = publishedDate;
  }

  return {
    publishedDate,
    modifiedDate,
    publishedTime: publishedDate ? publishedDate.toISOString() : undefined,
    modifiedTime: modifiedDate ? modifiedDate.toISOString() : undefined,
  };
}

/**
 * Resolves unified editorial dates for a content file by combining frontmatter dates
 * with Git history for that exact file.
 *
 * @param {string} relativePosixPath e.g. "src/content/blog/lanzamiento.md"
 * @param {{
 *   pubDate?: Date | string | null;
 *   datePlayed?: Date | string | null;
 *   updatedDate?: Date | string | null;
 * }} frontmatterDates
 * @param {string} [cwd]
 */
export function resolveContentFileDates(relativePosixPath, frontmatterDates = {}, cwd = process.cwd()) {
  const gitMap = getGitFileDatesMap(cwd);
  const normalizedPath = relativePosixPath.replace(/\\/g, '/').replace(/^\.\//, '');
  let gitEntry = gitMap.get(normalizedPath);
  if (!gitEntry) {
    const lowerTarget = normalizedPath.toLowerCase();
    for (const [k, v] of gitMap.entries()) {
      if (k.toLowerCase() === lowerTarget) {
        gitEntry = v;
        break;
      }
    }
  }

  return resolveEditorialDates({
    pubDate: frontmatterDates.pubDate,
    datePlayed: frontmatterDates.datePlayed,
    updatedDate: frontmatterDates.updatedDate,
    gitLastModified: gitEntry?.lastModified,
  });
}

/**
 * Lightweight frontmatter parser for extracting top-level scalar date/category/draft fields.
 *
 * @param {string} content
 * @returns {Record<string, string>}
 */
export function parseSimpleFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};

  /** @type {Record<string, string>} */
  const data = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const lineMatch = rawLine.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (!lineMatch) continue;
    const key = lineMatch[1];
    let val = lineMatch[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1).trim();
    }
    data[key] = val;
  }
  return data;
}

/**
 * Recursively collects markdown files (excluding `_`-prefixed drafts/templates).
 *
 * @param {string} dir
 * @param {string[]} [out]
 * @returns {string[]}
 */
function walkMarkdownFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMarkdownFiles(fullPath, out);
    } else if (entry.name.endsWith('.md')) {
      out.push(fullPath);
    }
  }
  return out;
}

/**
 * Computes the latest Git lastModified date across all files matching a prefix.
 *
 * @param {Map<string, { lastModified: Date; firstCommitted: Date }>} gitMap
 * @param {string[]} prefixes
 * @returns {Date | undefined}
 */
function latestGitDateForPrefixes(gitMap, prefixes) {
  /** @type {Date | undefined} */
  let latest;
  for (const [filePath, entry] of gitMap.entries()) {
    if (prefixes.some((p) => filePath === p || filePath.startsWith(p))) {
      latest = maxDate(latest, entry.lastModified);
    }
  }
  return latest;
}

/**
 * Builds a complete map of normalized site pathnames (e.g. "/blog/lanzamiento/")
 * to their real ISO-8601 modification date string. Routes without a known real date
 * are omitted from the map.
 *
 * @param {string} [cwd]
 * @returns {Map<string, string>}
 */
export function buildSitemapLastmodMap(cwd = process.cwd()) {
  const resolvedCwd = path.resolve(cwd);
  const gitMap = getGitFileDatesMap(resolvedCwd);
  /** @type {Map<string, Date>} */
  const routeDates = new Map();

  /** @param {string} route @param {Date | undefined} date */
  const setRouteDate = (route, date) => {
    if (!date) return;
    const key = normalizeInternalUrl(route).toLowerCase();
    routeDates.set(key, maxDate(routeDates.get(key), date));
  };

  /** @param {string} relPath */
  const gitDate = (relPath) => gitMap.get(relPath.replace(/\\/g, '/'))?.lastModified;

  // 1. Blog posts
  /** @type {Date | undefined} */
  let latestBlogDate;
  const blogDir = path.join(resolvedCwd, 'src/content/blog');
  for (const file of walkMarkdownFiles(blogDir)) {
    const relPath = path.relative(resolvedCwd, file).replace(/\\/g, '/');
    const slug = path.relative(blogDir, file).replace(/\\/g, '/').replace(/\.md$/, '');
    const fm = parseSimpleFrontmatter(fs.readFileSync(file, 'utf8'));
    const { modifiedDate } = resolveEditorialDates({
      pubDate: fm.pubDate,
      updatedDate: fm.updatedDate,
      gitLastModified: gitDate(relPath),
    });
    setRouteDate(`/blog/${slug}/`, modifiedDate);
    latestBlogDate = maxDate(latestBlogDate, modifiedDate);
  }
  setRouteDate('/blog/', maxDate(gitDate('src/pages/blog/index.astro'), latestBlogDate));

  // 2. Lore entries (including actual-plays)
  /** @type {Date | undefined} */
  let latestLoreDate;
  /** @type {Map<string, Date>} */
  const loreCategoryDates = new Map();
  const loreDir = path.join(resolvedCwd, 'src/content/lore');
  for (const file of walkMarkdownFiles(loreDir)) {
    const relPath = path.relative(resolvedCwd, file).replace(/\\/g, '/');
    const fm = parseSimpleFrontmatter(fs.readFileSync(file, 'utf8'));
    const filename = path.basename(file, '.md');
    const category = fm.category || path.relative(loreDir, file).replace(/\\/g, '/').split('/')[0];
    const { modifiedDate } = resolveEditorialDates({
      pubDate: fm.pubDate,
      datePlayed: fm.datePlayed,
      updatedDate: fm.updatedDate,
      gitLastModified: gitDate(relPath),
    });
    if (category) {
      setRouteDate(`/lore/${category}/${filename}/`, modifiedDate);
      loreCategoryDates.set(category, maxDate(loreCategoryDates.get(category), modifiedDate));
    }
    latestLoreDate = maxDate(latestLoreDate, modifiedDate);
  }
  setRouteDate('/lore/', maxDate(gitDate('src/pages/lore/index.astro'), latestLoreDate));
  for (const [category, date] of loreCategoryDates.entries()) {
    const categoryPageFile =
      category === 'actual-plays'
        ? 'src/pages/lore/actual-plays/index.astro'
        : 'src/pages/lore/[category]/index.astro';
    setRouteDate(`/lore/${category}/`, maxDate(gitDate(categoryPageFile), date));
  }

  // 3. Characters
  /** @type {Date | undefined} */
  let latestCharacterDate;
  const charDir = path.join(resolvedCwd, 'src/content/characters');
  for (const file of walkMarkdownFiles(charDir)) {
    const relPath = path.relative(resolvedCwd, file).replace(/\\/g, '/');
    const slug = path.relative(charDir, file).replace(/\\/g, '/').replace(/\.md$/, '');
    const fm = parseSimpleFrontmatter(fs.readFileSync(file, 'utf8'));
    const { modifiedDate } = resolveEditorialDates({
      pubDate: fm.pubDate,
      updatedDate: fm.updatedDate,
      gitLastModified: gitDate(relPath),
    });
    setRouteDate(`/personajes/${slug}/`, modifiedDate);
    latestCharacterDate = maxDate(latestCharacterDate, modifiedDate);
  }
  setRouteDate('/personajes/', maxDate(gitDate('src/pages/personajes.astro'), latestCharacterDate));

  // 4. Adventures (published)
  /** @type {Date | undefined} */
  let latestAdventureDate;
  const advDir = path.join(resolvedCwd, 'src/content/adventures');
  for (const file of walkMarkdownFiles(advDir)) {
    const relPath = path.relative(resolvedCwd, file).replace(/\\/g, '/');
    const slug = path.relative(advDir, file).replace(/\\/g, '/').replace(/\.md$/, '');
    const fm = parseSimpleFrontmatter(fs.readFileSync(file, 'utf8'));
    if (fm.draft === 'true') continue;
    const { modifiedDate } = resolveEditorialDates({
      pubDate: fm.pubDate,
      updatedDate: fm.updatedDate,
      gitLastModified: gitDate(relPath),
    });
    setRouteDate(`/recursos/aventuras/${slug}/`, modifiedDate);
    latestAdventureDate = maxDate(latestAdventureDate, modifiedDate);
  }
  setRouteDate(
    '/recursos/aventuras/',
    maxDate(gitDate('src/pages/recursos/aventuras/index.astro'), latestAdventureDate),
  );

  // 5. FAQs & Timeline (aggregated pages)
  let latestFaqDate = gitDate('src/pages/recursos/faqs.astro');
  const faqDir = path.join(resolvedCwd, 'src/content/faq');
  for (const file of walkMarkdownFiles(faqDir)) {
    const relPath = path.relative(resolvedCwd, file).replace(/\\/g, '/');
    const fm = parseSimpleFrontmatter(fs.readFileSync(file, 'utf8'));
    const { modifiedDate } = resolveEditorialDates({
      updatedDate: fm.updatedDate,
      gitLastModified: gitDate(relPath),
    });
    latestFaqDate = maxDate(latestFaqDate, modifiedDate);
  }
  setRouteDate('/recursos/faqs/', latestFaqDate);

  const latestTimelineDate = maxDate(
    gitDate('src/pages/lore/timeline.astro'),
    latestGitDateForPrefixes(gitMap, ['src/content/timeline/']),
  );
  setRouteDate('/lore/timeline/', latestTimelineDate);

  // 6. Homepage (reflects latest page edit or latest featured content)
  setRouteDate(
    '/',
    maxDate(
      gitDate('src/pages/index.astro'),
      latestBlogDate,
      latestLoreDate,
      latestCharacterDate,
      latestAdventureDate,
    ),
  );

  // 7. Static & tool/catalog pages
  /** @type {Record<string, string[]>} */
  const staticRouteSources = {
    '/anexos-shi/': ['src/pages/anexos-shi.astro'],
    '/contacto/': ['src/pages/contacto.astro'],
    '/iniciacion/': ['src/pages/iniciacion.astro'],
    '/politica-privacidad/': ['src/pages/politica-privacidad.astro'],
    '/recursos/': ['src/pages/recursos.astro'],
    '/recursos/reglas/': ['src/pages/recursos/reglas.astro'],
    '/recursos/generador-fichas/': ['src/pages/recursos/generador-fichas.astro'],
    '/recursos/visor-fichas/': ['src/pages/recursos/visor-fichas.astro'],
    '/recursos/tactic-master-terminal/': ['src/pages/recursos/tactic-master-terminal.astro'],
    '/recursos/tactic-player-terminal/': ['src/pages/recursos/tactic-player-terminal.astro'],
    '/recursos/poderes/': ['src/pages/recursos/poderes.astro', 'src/data/powers.ts', 'src/data/powers/'],
    '/recursos/hechizos/': ['src/pages/recursos/hechizos.astro', 'src/data/spells.ts', 'src/data/spells/'],
    '/recursos/modulos-tecnologicos/': [
      'src/pages/recursos/modulos-tecnologicos.astro',
      'src/data/techModules.ts',
    ],
  };

  for (const [route, sources] of Object.entries(staticRouteSources)) {
    setRouteDate(route, latestGitDateForPrefixes(gitMap, sources));
  }

  /** @type {Map<string, string>} */
  const isoMap = new Map();
  for (const [route, date] of routeDates.entries()) {
    isoMap.set(route, date.toISOString());
  }
  return isoMap;
}

/**
 * Looks up the real ISO lastmod string for a sitemap URL, decoding percent-encoded paths.
 * Returns undefined when no real modification date is known.
 *
 * @param {string} urlString
 * @param {Map<string, string>} lastmodMap
 * @returns {string | undefined}
 */
export function getSitemapLastmodForUrl(urlString, lastmodMap) {
  try {
    const parsed = new URL(urlString);
    const decodedPath = normalizeInternalUrl(decodeURIComponent(parsed.pathname)).toLowerCase();
    return lastmodMap.get(decodedPath);
  } catch {
    return undefined;
  }
}
