// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { buildSitemapLastmodMap, getSitemapLastmodForUrl } from './src/utils/editorialDates.mjs';
import { trailingSlashLinksIntegration } from './src/utils/trailingSlashIntegration.mjs';

function getDraftAdventurePaths() {
  const dir = path.resolve('./src/content/adventures');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .filter((f) => /^draft:\s*true\b/m.test(fs.readFileSync(path.join(dir, f), 'utf8')))
    .map((f) => `/recursos/aventuras/${f.replace(/\.md$/, '')}`);
}

const draftAdventurePaths = getDraftAdventurePaths();
const sitemapLastmodMap = buildSitemapLastmodMap();

// https://astro.build/config
export default defineConfig({
  site: 'https://www.superheroes-inc.es',
  prefetch: true,
  integrations: [
    react(),
    trailingSlashLinksIntegration(),
    sitemap({
      filter: (page) =>
        !page.includes('/search-index.json') &&
        !page.includes('/buscar') &&
        !page.includes('/cambios') &&
        !page.includes('/recursos/wizard-fullscreen') &&
        !draftAdventurePaths.some((p) => page.includes(p)),
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        const lastmod = getSitemapLastmodForUrl(item.url, sitemapLastmodMap);
        if (lastmod) {
          item.lastmod = lastmod;
        } else {
          delete item.lastmod;
        }
        return item;
      },
    })
  ],
  compressHTML: true,
  build: {
    inlineStylesheets: 'never',
  },
});
