// @ts-check
import { defineConfig } from 'astro/config';

// Pięć propozycji wyglądu serwisu aurema.pl. Adres: https://aurema-pl.github.io/propozycje/
export default defineConfig({
  site: 'https://aurema-pl.github.io',
  base: '/propozycje',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  server: { port: 4331 },
});
