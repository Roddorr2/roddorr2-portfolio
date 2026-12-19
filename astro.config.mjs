import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO(content): Replace `site` with final Cloudflare Pages or custom domain URL once deployed.
export default defineConfig({
  site: 'https://roddorr-portfolio.pages.dev',
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
