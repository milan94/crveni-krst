import { defineConfig } from 'astro/config';

// SITE i BASE se zadaju samo za pregled na GitHub Pages (vidi .github/workflows/pages.yml).
// Bez njih sajt se gradi za pravi domen, u korijenu.
export default defineConfig({
  site: process.env.SITE || 'https://crvenikrstbanjaluka.org',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
});
