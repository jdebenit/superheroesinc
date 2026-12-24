import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, vi } from 'vitest';
import { normalizeInternalUrl, buildCanonicalUrl } from '../src/utils/url.mjs';
import { normalizeHtmlInternalLinks } from '../src/utils/trailingSlashIntegration.mjs';
import {
  resolveEditorialDates,
  buildSitemapLastmodMap,
  getSitemapLastmodForUrl,
} from '../src/utils/editorialDates.mjs';
import {
  mapFilePathToSitePaths,
  collectChangedUrlsFromDiffLines,
  buildIndexNowPayload,
  submitIndexNow,
} from '../scripts/indexnow-submit.mjs';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');

describe('SEO URL normalization (trailing slashes)', () => {
  it('adds trailing slashes to internal directory paths while preserving query and hash', () => {
    expect(normalizeInternalUrl('/blog')).toBe('/blog/');
    expect(normalizeInternalUrl('/personajes/alice')).toBe('/personajes/alice/');
    expect(normalizeInternalUrl('/recursos/poderes?q=Vuelo')).toBe('/recursos/poderes/?q=Vuelo');
    expect(normalizeInternalUrl('/recursos/faqs#01-que-necesito')).toBe('/recursos/faqs/#01-que-necesito');
    expect(normalizeInternalUrl('/buscar?q=mutante#top')).toBe('/buscar/?q=mutante#top');
    expect(normalizeInternalUrl('/blog/')).toBe('/blog/');
    expect(normalizeInternalUrl('/')).toBe('/');
  });

  it('preserves files with extensions, external links, mailto, and hash-only anchors', () => {
    expect(normalizeInternalUrl('/rss.xml')).toBe('/rss.xml');
    expect(normalizeInternalUrl('/llms.txt')).toBe('/llms.txt');
    expect(normalizeInternalUrl('/logo_SHI.png')).toBe('/logo_SHI.png');
    expect(normalizeInternalUrl('/pdfs/manual.pdf')).toBe('/pdfs/manual.pdf');
    expect(normalizeInternalUrl('/404.html')).toBe('/404.html');
    expect(normalizeInternalUrl('https://suseyaediciones.com/producto/shi')).toBe(
      'https://suseyaediciones.com/producto/shi',
    );
    expect(normalizeInternalUrl('mailto:info@superheroes-inc.es')).toBe('mailto:info@superheroes-inc.es');
    expect(normalizeInternalUrl('#character-sheet')).toBe('#character-sheet');
  });

  it('builds canonical URLs with normalized trailing slashes', () => {
    expect(buildCanonicalUrl('/blog/lanzamiento', 'https://www.superheroes-inc.es')).toBe(
      'https://www.superheroes-inc.es/blog/lanzamiento/',
    );
    expect(buildCanonicalUrl('/', 'https://www.superheroes-inc.es')).toBe(
      'https://www.superheroes-inc.es/',
    );
  });

  it('normalizeHtmlInternalLinks normalizes internal HTML anchors without altering external or asset links', () => {
    const html = [
      '<a href="/personajes/alice">Alice</a>',
      '<a class="btn" href="/recursos/reglas?sec=combate">Reglas</a>',
      '<a href="/pdfs/guia.pdf">PDF</a>',
      '<a href="https://example.com/page">Ext</a>',
    ].join('');
    const result = normalizeHtmlInternalLinks(html);
    expect(result).toContain('href="/personajes/alice/"');
    expect(result).toContain('href="/recursos/reglas/?sec=combate"');
    expect(result).toContain('href="/pdfs/guia.pdf"');
    expect(result).toContain('href="https://example.com/page"');
  });
});

describe('Editorial dates unification & sitemap lastmod', () => {
  it('preserves original pubDate and uses gitLastModified when updatedDate is absent', () => {
    const result = resolveEditorialDates({
      pubDate: new Date('2025-11-26T00:00:00.000Z'),
      gitLastModified: new Date('2026-12-20T17:09:43.000Z'),
    });
    expect(result.publishedTime).toBe('2025-11-26T00:00:00.000Z');
    expect(result.modifiedTime).toBe('2026-12-20T17:09:43.000Z');
  });

  it('prefers explicit frontmatter updatedDate over gitLastModified while preserving datePlayed/pubDate', () => {
    const result = resolveEditorialDates({
      datePlayed: new Date('2026-01-10T00:00:00.000Z'),
      updatedDate: new Date('2026-03-15T00:00:00.000Z'),
      gitLastModified: new Date('2026-12-20T00:00:00.000Z'),
    });
    expect(result.publishedTime).toBe('2026-01-10T00:00:00.000Z');
    expect(result.modifiedTime).toBe('2026-03-15T00:00:00.000Z');
  });

  it('never returns a modifiedDate earlier than publishedDate', () => {
    const result = resolveEditorialDates({
      pubDate: new Date('2026-06-02T00:00:00.000Z'),
      gitLastModified: new Date('2026-05-01T00:00:00.000Z'),
    });
    expect(result.publishedTime).toBe('2026-06-02T00:00:00.000Z');
    expect(result.modifiedTime).toBe('2026-06-02T00:00:00.000Z');
  });

  it('omits dates (returns undefined) when no real date is known', () => {
    const result = resolveEditorialDates({});
    expect(result.publishedTime).toBeUndefined();
    expect(result.modifiedTime).toBeUndefined();
  });

  it('builds a real, non-uniform sitemap lastmod map supporting accented and uppercase slugs', () => {
    const map = buildSitemapLastmodMap(ROOT);
    expect(map.size).toBeGreaterThan(250);

    const uniqueDates = new Set(map.values());
    expect(uniqueDates.size).toBeGreaterThan(20);

    // Percent-encoded accented Spanish slug
    const accentedUrl =
      'https://www.superheroes-inc.es/blog/dise%C3%B1ar-un-sistema-no-te-protege-de-jugar-mal/';
    expect(getSitemapLastmodForUrl(accentedUrl, map)).toBeTruthy();

    // Uppercase source filename normalized to lowercase route
    const uppercaseSlugUrl =
      'https://www.superheroes-inc.es/blog/shi-tactic-master-terminal-el-cerebro-de-la-mesa/';
    expect(getSitemapLastmodForUrl(uppercaseSlugUrl, map)).toBeTruthy();

    // Unknown route must return undefined (omitted from sitemap)
    expect(getSitemapLastmodForUrl('https://www.superheroes-inc.es/ruta-inexistente/', map)).toBeUndefined();
  });
});

describe('IndexNow changed URL detection & submission', () => {
  it('maps added, modified, deleted, and renamed files to trailing-slash URLs only', () => {
    const diffLines = [
      'A\tsrc/content/blog/nuevo-post.md',
      'M\tsrc/content/characters/alpha-woman.md',
      'D\tsrc/content/lore/eventos/evento-borrado.md',
      'R100\tsrc/pages/antigua.astro\tsrc/pages/nueva.astro',
      'M\tREADME.md',
      'M\tsrc/pages/buscar.astro',
      'M\tsrc/pages/404.astro',
      'M\tsrc/pages/recursos/wizard-fullscreen.astro',
    ];

    const urls = collectChangedUrlsFromDiffLines(diffLines, {
      siteUrl: 'https://www.superheroes-inc.es',
      cwd: ROOT,
    });

    expect(urls).toContain('https://www.superheroes-inc.es/blog/nuevo-post/');
    expect(urls).toContain('https://www.superheroes-inc.es/blog/');
    expect(urls).toContain('https://www.superheroes-inc.es/personajes/alpha-woman/');
    expect(urls).toContain('https://www.superheroes-inc.es/personajes/');
    expect(urls).toContain('https://www.superheroes-inc.es/lore/eventos/evento-borrado/');
    expect(urls).toContain('https://www.superheroes-inc.es/lore/eventos/');
    expect(urls).toContain('https://www.superheroes-inc.es/antigua/');
    expect(urls).toContain('https://www.superheroes-inc.es/nueva/');
    expect(urls).not.toContain('https://www.superheroes-inc.es/buscar/');
    expect(urls).not.toContain('https://www.superheroes-inc.es/404/');
    expect(urls).not.toContain('https://www.superheroes-inc.es/recursos/wizard-fullscreen/');
    expect(urls.every((u) => u.endsWith('/'))).toBe(true);
  });

  it('ignores non-indexable or private underscore files', () => {
    expect(mapFilePathToSitePaths('src/content/blog/_borrador.md')).toEqual([]);
    expect(mapFilePathToSitePaths('tests/seoRegression.test.ts')).toEqual([]);
    expect(mapFilePathToSitePaths('src/pages/blog/[...slug].astro')).toEqual([]);
  });

  it('builds valid IndexNow payload and skips submission when key or URLs are missing', async () => {
    const payload = buildIndexNowPayload({
      siteUrl: 'https://www.superheroes-inc.es',
      key: 'abc12345key',
      urlList: ['https://www.superheroes-inc.es/blog/lanzamiento/'],
    });
    expect(payload).toEqual({
      host: 'www.superheroes-inc.es',
      key: 'abc12345key',
      keyLocation: 'https://www.superheroes-inc.es/abc12345key.txt',
      urlList: ['https://www.superheroes-inc.es/blog/lanzamiento/'],
    });

    const mockFetch = vi.fn().mockResolvedValue({ ok: true, status: 200, text: async () => '' });
    const emptyRes = await submitIndexNow({ key: 'abc12345key', urlList: [], fetchImpl: mockFetch });
    expect(emptyRes.submitted).toBe(false);
    expect(mockFetch).not.toHaveBeenCalled();

    const okRes = await submitIndexNow({
      key: 'abc12345key',
      urlList: ['https://www.superheroes-inc.es/blog/lanzamiento/'],
      fetchImpl: mockFetch,
    });
    expect(okRes.submitted).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });
});

describe('Repository SEO & CI configuration invariants', () => {
  it('astro.config.mjs does not set global build-time lastmod or constant changefreq/priority', () => {
    const config = fs.readFileSync(path.join(ROOT, 'astro.config.mjs'), 'utf8');
    expect(config).not.toMatch(/lastmod:\s*new\s+Date\s*\(/);
    expect(config).not.toMatch(/changefreq:/);
    expect(config).not.toMatch(/priority:/);
    expect(config).toContain('serialize(item)');
    expect(config).toContain('trailingSlashLinksIntegration');
  });

  it('BaseHead.astro does not auto-truncate SEO descriptions or emit obsolete meta tags', () => {
    const baseHead = fs.readFileSync(path.join(ROOT, 'src/components/SEO/BaseHead.astro'), 'utf8');
    expect(baseHead).not.toContain('…');
    expect(baseHead).not.toMatch(/maxLen\s*=\s*160/);
    expect(baseHead).not.toContain('name="keywords"');
    expect(baseHead).not.toContain('name="language"');
    expect(baseHead).not.toContain('name="revisit-after"');
  });

  it('deploy.yml fetches full Git history and runs IndexNow after deploy-pages', () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/deploy.yml'), 'utf8');
    expect(workflow).toContain('fetch-depth: 0');
    const deployIdx = workflow.indexOf('actions/deploy-pages@');
    const indexNowIdx = workflow.indexOf('scripts/indexnow-submit.mjs');
    expect(deployIdx).toBeGreaterThan(-1);
    expect(indexNowIdx).toBeGreaterThan(deployIdx);
  });
});

const hasBuiltDist = fs.existsSync(path.join(DIST_DIR, 'sitemap-0.xml'));

describe.skipIf(!hasBuiltDist)('Built dist/ SEO regression checks', () => {
  it('preserves robots.txt, rss.xml, llms.txt, and sitemap-index.xml', () => {
    expect(fs.existsSync(path.join(DIST_DIR, 'robots.txt'))).toBe(true);
    expect(fs.existsSync(path.join(DIST_DIR, 'rss.xml'))).toBe(true);
    expect(fs.existsSync(path.join(DIST_DIR, 'llms.txt'))).toBe(true);
    expect(fs.existsSync(path.join(DIST_DIR, 'sitemap-index.xml'))).toBe(true);
  });

  it('sitemap-0.xml has trailing-slash URLs and real, diverse lastmod dates', () => {
    const xml = fs.readFileSync(path.join(DIST_DIR, 'sitemap-0.xml'), 'utf8');
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const lastmods = [...xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);

    expect(urls.length).toBeGreaterThan(250);
    expect(urls.every((u) => u.endsWith('/'))).toBe(true);
    expect(urls.some((u) => u.includes('/buscar'))).toBe(false);
    expect(urls.some((u) => u.includes('/cambios'))).toBe(false);
    expect(urls.some((u) => u.includes('/search-index.json'))).toBe(false);
    expect(urls.some((u) => u.includes('/recursos/wizard-fullscreen'))).toBe(false);
    expect(xml).not.toContain('<changefreq>');
    expect(xml).not.toContain('<priority>');

    // Must NOT collapse all URLs to a single build timestamp
    const uniqueLastmods = new Set(lastmods);
    expect(uniqueLastmods.size).toBeGreaterThan(20);
  });

  it('built HTML pages have canonical trailing slash, non-truncated meta description, and unified dates', () => {
    const blogHtml = fs.readFileSync(path.join(DIST_DIR, 'blog/lanzamiento/index.html'), 'utf8');
    expect(blogHtml).toContain(
      '<link rel="canonical" href="https://www.superheroes-inc.es/blog/lanzamiento/">',
    );
    expect(blogHtml).toContain('property="article:published_time" content="2025-11-26T00:00:00.000Z"');
    expect(blogHtml).toContain('"datePublished":"2025-11-26T00:00:00.000Z"');
    expect(blogHtml).toContain('property="article:modified_time"');

    // Check meta description does not end with auto-truncation ellipsis on key pages
    const samplePages = [
      'index.html',
      'iniciacion/index.html',
      'blog/lanzamiento/index.html',
      'lore/index.html',
      'personajes/index.html',
      'recursos/index.html',
    ];
    for (const rel of samplePages) {
      const html = fs.readFileSync(path.join(DIST_DIR, rel), 'utf8');
      const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
      expect(descMatch, `${rel} should have meta description`).toBeTruthy();
      expect(descMatch?.[1].endsWith('…'), `${rel} description should not end with ellipsis`).toBe(false);
    }
  });

  it('built HTML pages contain zero internal directory links missing a trailing slash', () => {
    const htmlFiles: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) htmlFiles.push(full);
      }
    };
    walk(DIST_DIR);

    const offending: string[] = [];
    const hrefRe = /<a\b[^>]*\bhref="(\/[^"]*)"/gi;

    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf8');
      let match: RegExpExecArray | null;
      while ((match = hrefRe.exec(html)) !== null) {
        const href = match[1];
        const [pathname] = href.split(/[?#]/);
        if (pathname === '/' || pathname.endsWith('/')) continue;
        if (/\/[^/]+\.[a-z0-9]{1,10}$/i.test(pathname)) continue;
        offending.push(`${path.relative(DIST_DIR, file)} -> ${href}`);
      }
    }

    expect(offending).toEqual([]);
  });

  it('built HTML pages contain zero broken internal links', () => {
    const htmlFiles: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) htmlFiles.push(full);
      }
    };
    walk(DIST_DIR);

    const broken: string[] = [];
    const hrefRe = /<a\b[^>]*\bhref="(\/[^"#?]*)"/gi;

    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf8');
      let match: RegExpExecArray | null;
      while ((match = hrefRe.exec(html)) !== null) {
        const decoded = decodeURIComponent(match[1]);
        if (decoded === '/') continue;
        const relTarget = decoded.replace(/^\//, '');
        const asFile = path.join(DIST_DIR, relTarget);
        const asIndex = path.join(DIST_DIR, relTarget, 'index.html');
        if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
          broken.push(`${path.relative(DIST_DIR, file)} -> ${match[1]}`);
        }
      }
    }

    expect(broken).toEqual([]);
  });

  it('rss.xml includes a real lastBuildDate and llms.txt uses published wording with proper pluralization', () => {
    const rss = fs.readFileSync(path.join(DIST_DIR, 'rss.xml'), 'utf8');
    expect(rss).toMatch(/<lastBuildDate>[^<]+GMT<\/lastBuildDate>/);

    const llms = fs.readFileSync(path.join(DIST_DIR, 'llms.txt'), 'utf8');
    expect(llms).toContain('Contenido publicado:');
    expect(llms).not.toContain('Contenido indexado:');
    expect(llms).not.toMatch(/\b1\s+(?:aventuras|artículos|personajes|entradas|preguntas|respuestas|publicadas)\b/i);
  });

  it('built HTML pages have unique titles and descriptions without obsolete meta tags', () => {
    const htmlFiles: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) htmlFiles.push(full);
      }
    };
    walk(DIST_DIR);

    const titles = new Map<string, string[]>();
    const descriptions = new Map<string, string[]>();

    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf8');
      const rel = path.relative(DIST_DIR, file);
      expect(html).not.toMatch(/<meta\s+name="(?:keywords|language|revisit-after)"/i);

      const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
      const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim();
      if (title) titles.set(title, [...(titles.get(title) || []), rel]);
      if (desc) descriptions.set(desc, [...(descriptions.get(desc) || []), rel]);
    }

    const dupTitles = [...titles.entries()].filter(([, pages]) => pages.length > 1);
    const dupDescs = [...descriptions.entries()].filter(([, pages]) => pages.length > 1);
    expect(dupTitles).toEqual([]);
    expect(dupDescs).toEqual([]);
  });

  it('all built HTML pages have valid JSON-LD, accessible img alt attributes, fictional character schema, and timeline fallback', () => {
    const htmlFiles: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) htmlFiles.push(full);
      }
    };
    walk(DIST_DIR);

    const invalidJsonLd: string[] = [];
    const missingAlt: string[] = [];
    const jsonLdRe = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
    const imgRe = /<img\b[^>]*>/gi;

    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf8');
      const rel = path.relative(DIST_DIR, file);

      let jm: RegExpExecArray | null;
      while ((jm = jsonLdRe.exec(html)) !== null) {
        try {
          const parsed = JSON.parse(jm[1]);
          if (parsed['@context'] !== 'https://schema.org') {
            invalidJsonLd.push(`${rel}: unexpected @context`);
          }
        } catch {
          invalidJsonLd.push(`${rel}: invalid JSON`);
        }
      }

      let im: RegExpExecArray | null;
      while ((im = imgRe.exec(html)) !== null) {
        if (!/\balt=/i.test(im[0])) {
          missingAlt.push(`${rel}: ${im[0].slice(0, 80)}`);
        }
      }
    }

    expect(invalidJsonLd).toEqual([]);
    expect(missingAlt).toEqual([]);

    // Verify character profile marks fictional character linked to #game
    const charHtml = fs.readFileSync(path.join(DIST_DIR, 'personajes/alpha-woman/index.html'), 'utf8');
    expect(charHtml).toContain('https://www.wikidata.org/wiki/Q95074');
    expect(charHtml).toContain('https://www.superheroes-inc.es/#game');

    // Verify timeline has initial HTML fallback content without requiring JS
    const timelineHtml = fs.readFileSync(path.join(DIST_DIR, 'lore/timeline/index.html'), 'utf8');
    expect(timelineHtml).toContain('<noscript>');
    expect(timelineHtml).toContain('timeline-noscript-list');
  });
});
