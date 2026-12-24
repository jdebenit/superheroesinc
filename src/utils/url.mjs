const FILE_EXTENSION_RE = /\/[^/]+\.[a-z0-9]{1,10}$/i;
const EXTERNAL_OR_SPECIAL_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

/**
 * Normalizes internal root-relative URLs so directory routes always end with `/`,
 * preserving query strings, hashes, and direct file URLs (e.g. `.pdf`, `.xml`, `.png`).
 * External URLs, mailto/tel links, and hash-only anchors are returned unchanged.
 *
 * @param {string} href
 * @returns {string}
 */
export function normalizeInternalUrl(href) {
  if (!href || typeof href !== 'string') return href;
  const trimmed = href.trim();
  if (!trimmed || EXTERNAL_OR_SPECIAL_RE.test(trimmed)) return trimmed;
  if (!trimmed.startsWith('/')) return trimmed;

  const hashIdx = trimmed.indexOf('#');
  const queryIdx = trimmed.indexOf('?');

  let splitIdx = trimmed.length;
  if (queryIdx !== -1 && hashIdx !== -1) {
    splitIdx = Math.min(queryIdx, hashIdx);
  } else if (queryIdx !== -1) {
    splitIdx = queryIdx;
  } else if (hashIdx !== -1) {
    splitIdx = hashIdx;
  }

  let pathname = trimmed.slice(0, splitIdx);
  const suffix = trimmed.slice(splitIdx);

  // Collapse duplicate slashes in pathname
  pathname = pathname.replace(/\/{2,}/g, '/');

  if (pathname === '/' || pathname.endsWith('/')) {
    return `${pathname}${suffix}`;
  }

  // Keep direct file paths (assets, feeds, downloads, .html) untouched
  if (FILE_EXTENSION_RE.test(pathname)) {
    return `${pathname}${suffix}`;
  }

  return `${pathname}/${suffix}`;
}

/**
 * Builds a canonical absolute URL with a normalized trailing slash for directory routes.
 *
 * @param {string} pathname
 * @param {string | URL | undefined} site
 * @returns {string}
 */
export function buildCanonicalUrl(pathname, site) {
  const base = site ? site.toString() : 'https://www.superheroes-inc.es/';
  const normalizedPath = normalizeInternalUrl(pathname || '/');
  return new URL(normalizedPath, base).toString();
}
