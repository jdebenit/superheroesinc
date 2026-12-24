import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { normalizeInternalUrl } from '../src/utils/url.mjs';

const DEFAULT_SITE_URL = 'https://www.superheroes-inc.es';
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const ZERO_SHA_RE = /^0+$/;

const EXCLUDED_PATH_PREFIXES = [
  '/buscar/',
  '/cambios/',
  '/404',
  '/recursos/wizard-fullscreen/',
  '/search-index.json',
];

/**
 * Checks whether an adventure markdown file on disk is currently marked as `draft: true`.
 *
 * @param {string} relPath
 * @param {string} cwd
 * @returns {boolean}
 */
function isDraftAdventureFile(relPath, cwd) {
  const fullPath = path.join(cwd, relPath);
  if (!fs.existsSync(fullPath)) return false;
  try {
    const content = fs.readFileSync(fullPath, 'utf8');
    return /^draft:\s*true\b/m.test(content);
  } catch {
    return false;
  }
}

/**
 * Converts a lowercase-normalized internal pathname into an absolute URL.
 *
 * @param {string} pathname
 * @param {string} siteUrl
 * @returns {string | null}
 */
function toPublicUrl(pathname, siteUrl) {
  const normalized = normalizeInternalUrl(pathname);
  if (EXCLUDED_PATH_PREFIXES.some((prefix) => normalized === prefix || normalized.startsWith(prefix))) {
    return null;
  }
  return new URL(normalized, siteUrl).toString();
}

/**
 * Maps a single repository-relative POSIX path (from `git diff --name-status`)
 * to the public site pathnames affected by adding, modifying, or removing that file.
 *
 * @param {string} relPath
 * @param {{ status?: string; cwd?: string }} [options]
 * @returns {string[]}
 */
export function mapFilePathToSitePaths(relPath, options = {}) {
  const cleanPath = relPath.replace(/^"(.*)"$/, '$1').replace(/\\/g, '/');
  const cwd = options.cwd || process.cwd();
  const status = options.status || 'M';

  // Ignore private/template markdown files prefixed with `_`
  if (path.basename(cleanPath).startsWith('_')) {
    return [];
  }

  // 1. Blog posts
  const blogMatch = cleanPath.match(/^src\/content\/blog\/(.+)\.md$/i);
  if (blogMatch) {
    const slug = blogMatch[1].toLowerCase();
    return [`/blog/${slug}/`, '/blog/', '/'];
  }

  // 2. Lore entries (including actual-plays)
  const loreMatch = cleanPath.match(/^src\/content\/lore\/([^/]+)\/(.+)\.md$/i);
  if (loreMatch) {
    const category = loreMatch[1].toLowerCase();
    const slug = loreMatch[2].split('/').pop()?.toLowerCase() || '';
    if (!slug) return [];
    return [`/lore/${category}/${slug}/`, `/lore/${category}/`, '/lore/', '/'];
  }

  // 3. Characters
  const charMatch = cleanPath.match(/^src\/content\/characters\/(.+)\.md$/i);
  if (charMatch) {
    const slug = charMatch[1].toLowerCase();
    return [`/personajes/${slug}/`, '/personajes/', '/'];
  }

  // 4. Adventures (skip if currently draft on disk)
  const advMatch = cleanPath.match(/^src\/content\/adventures\/(.+)\.md$/i);
  if (advMatch) {
    if (status !== 'D' && isDraftAdventureFile(cleanPath, cwd)) {
      return [];
    }
    const slug = advMatch[1].toLowerCase();
    return [`/recursos/aventuras/${slug}/`, '/recursos/aventuras/'];
  }

  // 5. FAQs & Timeline
  if (/^src\/content\/faq\/.+\.md$/i.test(cleanPath)) {
    return ['/recursos/faqs/'];
  }
  if (/^src\/content\/timeline\/.+\.md$/i.test(cleanPath)) {
    return ['/lore/timeline/'];
  }

  // 6. Data-backed catalogs
  if (cleanPath === 'src/data/powers.ts' || cleanPath.startsWith('src/data/powers/')) {
    return ['/recursos/poderes/'];
  }
  if (cleanPath === 'src/data/spells.ts' || cleanPath.startsWith('src/data/spells/')) {
    return ['/recursos/hechizos/'];
  }
  if (cleanPath === 'src/data/techModules.ts') {
    return ['/recursos/modulos-tecnologicos/'];
  }

  // 7. Static Astro pages (skip dynamic route templates containing `[`)
  const pageMatch = cleanPath.match(/^src\/pages\/(.+)\.astro$/i);
  if (pageMatch) {
    const routePart = pageMatch[1];
    if (routePart.includes('[')) return [];
    if (routePart === 'index') return ['/'];
    if (routePart.endsWith('/index')) {
      return [`/${routePart.slice(0, -'/index'.length)}/`];
    }
    return [`/${routePart}/`];
  }

  return [];
}

/**
 * Parses `git diff --name-status` output lines and returns a deduplicated, sorted
 * array of absolute URLs for added, modified, renamed, or deleted pages.
 *
 * @param {string[]} diffLines
 * @param {{ siteUrl?: string; cwd?: string }} [options]
 * @returns {string[]}
 */
export function collectChangedUrlsFromDiffLines(diffLines, options = {}) {
  const siteUrl = options.siteUrl || DEFAULT_SITE_URL;
  const cwd = options.cwd || process.cwd();
  /** @type {Set<string>} */
  const urls = new Set();

  for (const rawLine of diffLines) {
    const line = rawLine.trim();
    if (!line) continue;
    const parts = line.split('\t');
    if (parts.length < 2) continue;

    const statusToken = parts[0].trim();
    const statusCode = statusToken[0];

    if (statusCode === 'R' || statusCode === 'C') {
      // Rename/Copy: notify both removed old URL (for R) and added new URL
      const oldPath = parts[1];
      const newPath = parts[2];
      if (statusCode === 'R' && oldPath) {
        for (const p of mapFilePathToSitePaths(oldPath, { status: 'D', cwd })) {
          const url = toPublicUrl(p, siteUrl);
          if (url) urls.add(url);
        }
      }
      if (newPath) {
        for (const p of mapFilePathToSitePaths(newPath, { status: 'A', cwd })) {
          const url = toPublicUrl(p, siteUrl);
          if (url) urls.add(url);
        }
      }
      continue;
    }

    if (statusCode === 'A' || statusCode === 'M' || statusCode === 'D') {
      const filePath = parts[1];
      for (const p of mapFilePathToSitePaths(filePath, { status: statusCode, cwd })) {
        const url = toPublicUrl(p, siteUrl);
        if (url) urls.add(url);
      }
    }
  }

  return Array.from(urls).sort();
}

/**
 * Builds the JSON payload required by the IndexNow API.
 *
 * @param {{ siteUrl?: string; key: string; urlList: string[] }} params
 */
export function buildIndexNowPayload({ siteUrl = DEFAULT_SITE_URL, key, urlList }) {
  const parsedSite = new URL(siteUrl);
  return {
    host: parsedSite.host,
    key,
    keyLocation: `${parsedSite.origin}/${key}.txt`,
    urlList,
  };
}

/**
 * Submits changed URLs to IndexNow in batches (max 10,000 per request).
 *
 * @param {{
 *   siteUrl?: string;
 *   key: string;
 *   urlList: string[];
 *   endpoint?: string;
 *   fetchImpl?: typeof fetch;
 * }} params
 */
export async function submitIndexNow({
  siteUrl = DEFAULT_SITE_URL,
  key,
  urlList,
  endpoint = INDEXNOW_ENDPOINT,
  fetchImpl = fetch,
}) {
  if (!key) {
    return { submitted: false, reason: 'missing_key', urlCount: 0 };
  }
  if (!urlList || urlList.length === 0) {
    return { submitted: false, reason: 'no_urls', urlCount: 0 };
  }

  const BATCH_SIZE = 10000;
  let lastStatus = 200;

  for (let i = 0; i < urlList.length; i += BATCH_SIZE) {
    const batch = urlList.slice(i, i + BATCH_SIZE);
    const payload = buildIndexNowPayload({ siteUrl, key, urlList: batch });
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    lastStatus = response.status;
    if (!response.ok) {
      const bodyText = await response.text().catch(() => '');
      throw new Error(`IndexNow API returned HTTP ${response.status}: ${bodyText}`);
    }
  }

  return { submitted: true, status: lastStatus, urlCount: urlList.length };
}

/**
 * Retrieves `git diff --name-status` lines between two commits.
 *
 * @param {string} beforeSha
 * @param {string} afterSha
 * @param {string} [cwd]
 * @returns {string[]}
 */
function getGitDiffLines(beforeSha, afterSha, cwd = process.cwd()) {
  const targetAfter = afterSha || 'HEAD';
  let targetBefore = beforeSha;

  if (!targetBefore || ZERO_SHA_RE.test(targetBefore)) {
    try {
      targetBefore = execFileSync('git', ['rev-parse', `${targetAfter}~1`], {
        cwd,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
    } catch {
      return [];
    }
  }

  const output = execFileSync(
    'git',
    ['-c', 'core.quotepath=false', 'diff', '--name-status', '-M', targetBefore, targetAfter],
    {
      cwd,
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    },
  );

  return output.split(/\r?\n/).filter(Boolean);
}

async function main() {
  const key = (process.env.INDEXNOW_KEY || '').trim();
  const siteUrl = (process.env.SITE_URL || DEFAULT_SITE_URL).trim();
  const beforeSha = (process.env.INDEXNOW_BEFORE_SHA || '').trim();
  const afterSha = (process.env.INDEXNOW_AFTER_SHA || 'HEAD').trim();
  const dryRun = process.env.INDEXNOW_DRY_RUN === 'true';

  if (!key) {
    console.log('ℹ️ INDEXNOW_KEY no está configurada en los secretos del repositorio. Se omite el envío a IndexNow.');
    return;
  }

  const diffLines = getGitDiffLines(beforeSha, afterSha);
  const urlList = collectChangedUrlsFromDiffLines(diffLines, { siteUrl });

  if (urlList.length === 0) {
    console.log('ℹ️ No se han añadido, modificado ni eliminado URLs indexables en este despliegue. Se omite IndexNow.');
    return;
  }

  console.log(`📡 IndexNow: ${urlList.length} URL(s) detectadas para notificación:`);
  for (const url of urlList) {
    console.log(`   - ${url}`);
  }

  if (dryRun) {
    console.log('🧪 INDEXNOW_DRY_RUN=true activo: no se realiza petición HTTP.');
    return;
  }

  const result = await submitIndexNow({ siteUrl, key, urlList });
  console.log(`✅ IndexNow notificado correctamente (HTTP ${result.status}, ${result.urlCount} URLs).`);
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  main().catch((err) => {
    console.error('❌ Error al notificar a IndexNow:', err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
