// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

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
        !page.includes('/recursos/wizard-fullscreen'),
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
