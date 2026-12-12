// @ts-check
import { defineConfig } from 'astro/config';

// SITE i BASE_PATH ustawia workflow publikacji (.github/workflows/deploy.yml).
// Lokalnie: domyślnie podkatalog GitHub Pages.
export default defineConfig({
  site: process.env.SITE || 'https://wiktortusznio.github.io',
  base: process.env.BASE_PATH || '/koncepcja_jl',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
