// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chandrubarani-cyber.github.io',
  base: '/Veniyammaal',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
