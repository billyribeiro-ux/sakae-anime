import { fileURLToPath } from 'node:url';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite-plus';

const workspace = fileURLToPath(new URL('../../../', import.meta.url));

export default defineConfig({
  cacheDir: '.vite',
  plugins: [sveltekit()],
  resolve: { dedupe: ['svelte', 'three', 'ogl', 'gsap', 'tempus'] },
  server: { fs: { allow: [workspace] } },
});
