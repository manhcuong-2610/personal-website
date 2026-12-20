import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: process.env.SITE_URL || 'https://manhcuong-2610.github.io',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  redirects: { '/projects/': '/code/' },
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
