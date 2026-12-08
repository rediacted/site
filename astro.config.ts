
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rediacted.github.io',
  base: '/site',
  cacheDir: '.cache',
  vite: { worker: { format: 'es' } },
});
