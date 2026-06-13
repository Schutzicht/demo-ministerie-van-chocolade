import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://chocolade.demo',
  server: { port: 4430, host: true },
  vite: { plugins: [tailwindcss()] },
});
