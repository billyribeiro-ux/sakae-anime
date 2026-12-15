import { defineConfig } from "vite-plus";
import { svelte } from "@sveltejs/vite-plugin-svelte";
export default defineConfig({
  publicDir: false,
  plugins: [svelte()],
  build: {
    outDir: "audit/flagship/shell",
    rollupOptions: { input: "flagship.html" },
    chunkSizeWarningLimit: 1400,
  },
});
