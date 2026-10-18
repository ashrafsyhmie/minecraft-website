import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mc.ashrafsyhmie.my',
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
