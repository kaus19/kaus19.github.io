// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kaus19.github.io',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
  // Keep links from the old Jekyll site (permalink: /:title/) working.
  redirects: {
    '/blog': '/writing',
    '/Viber': '/writing/viber-bot',
    '/Running': '/life/running',
    '/VegInJapan': '/life/veg-in-japan',
    '/Volunteer': '/life/volunteering',
    '/Japan': '/life/japan-help',
  },
});
