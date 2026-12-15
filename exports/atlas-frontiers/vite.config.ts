import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite-plus";
export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({
        pages: "edition",
        assets: "edition",
        fallback: "200.html",
        strict: false,
      }),
    }),
  ],
  build: { chunkSizeWarningLimit: 1450 },
  fmt: {
    ignorePatterns: [
      "node_modules/**",
      ".svelte-kit/**",
      "audit/**",
      "autofix.json",
      "static/**",
      "edition/**",
      "src/lib/**/works.json",
      "build/**",
      "proof/**",
    ],
  },
  lint: {
    ignorePatterns: [
      "node_modules/**",
      ".svelte-kit/**",
      "audit/**",
      "autofix.json",
      "static/**",
      "edition/**",
      "build/**",
      "proof/**",
    ],
  },
});
