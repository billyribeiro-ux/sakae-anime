import { defineConfig } from "vite-plus";
import { svelte } from "@sveltejs/vite-plugin-svelte";
export default defineConfig({
  publicDir: false,
  plugins: [svelte()],
  build: {
    outDir: "audit/folio/shell",
    rollupOptions: { input: "folio.html" },
    chunkSizeWarningLimit: 1400,
  },
});
