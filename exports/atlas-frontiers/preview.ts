import { defineConfig } from "vite-plus";
export default defineConfig({
  publicDir: false,
  build: { outDir: process.env.EDITION || "build" },
});
