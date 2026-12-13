// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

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

// https://astro.build/config
export default defineConfig({
  site: 'https://www.superheroes-inc.es',
  prefetch: true,
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes('/search-index.json') &&
        !page.includes('/buscar') &&
        !page.includes('/recursos/wizard-fullscreen') &&
        !draftAdventurePaths.some((p) => page.includes(p)),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    })
  ],
  compressHTML: true,
  build: {
    inlineStylesheets: 'never',
  },
});
