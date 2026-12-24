import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeInternalUrl } from './url.mjs';

const ANCHOR_HREF_RE = /(<a\b[^>]*?\bhref=)(["'])(\/[^"']*)\2/gi;

/**
 * Normalizes internal root-relative `<a href="/...">` attributes in an HTML string
 * so directory routes always end with `/`, avoiding 301 redirects on GitHub Pages
 * without modifying Markdown source files or disturbing their Git history.
 *
 * @param {string} html
 * @returns {string}
 */
export function normalizeHtmlInternalLinks(html) {
  return html.replace(ANCHOR_HREF_RE, (fullMatch, prefix, quote, href) => {
    const normalized = normalizeInternalUrl(href);
    if (normalized === href) return fullMatch;
    return `${prefix}${quote}${normalized}${quote}`;
  });
}

/**
 * Recursively collects all `.html` files inside a directory.
 *
 * @param {string} dir
 * @param {string[]} [out]
 * @returns {string[]}
 */
function walkHtmlFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(full, out);
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

/**
 * Astro integration that ensures all rendered internal `<a href="/...">` links
 * (including those generated from Markdown content collections) end with a trailing slash.
 */
export function trailingSlashLinksIntegration() {
  return {
    name: 'shi-trailing-slash-links',
    hooks: {
      /** @param {{ dir: URL }} params */
      'astro:build:done'({ dir }) {
        const outDir = fileURLToPath(dir);
        for (const file of walkHtmlFiles(outDir)) {
          const original = fs.readFileSync(file, 'utf8');
          const updated = normalizeHtmlInternalLinks(original);
          if (updated !== original) {
            fs.writeFileSync(file, updated, 'utf8');
          }
        }
      },
    },
  };
}
