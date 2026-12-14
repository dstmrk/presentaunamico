// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import { SITE_URL } from './src/lib/site.ts';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Astro 7 defaults to compressHTML: 'jsx', which drops the space before a tag:
  // "periodi dal <time>" would render as "periodi dal1 gen 2025".
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    // Vite 6's default targets: Lightning CSS (Vite 8) otherwise emits
    // range media queries and drops prefixes that older Safari needs.
    build: { cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'] },
  },
});
