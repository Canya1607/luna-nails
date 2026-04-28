import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lunanails.com.br',
  output: 'static',
  image: {
    // Sharp is used by default in Astro for image optimisation
    // Generates WebP/AVIF automatically from source files
    defaultFormat: 'webp',
    quality: 82,
  },
  compressHTML: true,
  build: {
    assets: '_astro',
    inlineStylesheets: 'auto',
  },
});
