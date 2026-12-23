import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The one switch for hosting. Leave null for github.io/portfolio. With a custom
// domain, set it to e.g. 'example.com' and add public/CNAME with the same name.
const DOMAIN = null;
const base = DOMAIN ? '' : '/portfolio';

export default defineConfig({
  site: DOMAIN ? `https://${DOMAIN}` : 'https://manansawrangpate.github.io',
  base: base || '/',
  output: 'static',
  trailingSlash: 'always',
  // Old addresses. GitHub Pages cannot send real redirects, so these are small HTML pages.
  redirects: {
    '/resume': `${base}/resume.pdf`,
    '/Manan_Sawrangpate_Portfolio.pdf': `${base}/`,
  },
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
