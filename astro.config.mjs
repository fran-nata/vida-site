// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { lastmodFor } from './src/lib/lastmod.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://vidavitres.com',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/test-formulaire/'), serialize: (item) => ({ ...item, lastmod: lastmodFor(item.url) }) })],
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

