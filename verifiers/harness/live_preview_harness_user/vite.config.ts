import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig, type Plugin } from "vite-plus";

function candidateInvalidator(): Plugin {
  return {
    name: "sakae-candidate-invalidator",
    configureServer(server) {
      server.middlewares.use("/__invalidate_candidate", (_req, res) => {
        server.moduleGraph.invalidateAll();
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end('{"ok":true}');
      });
    },
  };
}

export default defineConfig({
  resolve: {
    dedupe: ["three"],
  },
  optimizeDeps: {
    exclude: ["three", "three/webgpu", "three/tsl", "three-msdf-text-utils", "three-msdf-text-utils/webgpu"],
    include: [
      "lil-gui",
      "ogl",
      "gsap",
      "lenis",
      "tempus",
      "pixi.js",
      "postprocessing",
      "tweakpane",
      "cannon-es",
      "matter-js",
      "animejs",
      "curtainsjs",
      "d3",
    ],
  },
  server: {
    hmr: false,
    headers: {
      "Cache-Control": "no-store",
    },
  },
  plugins: [
    candidateInvalidator(),
    sveltekit({
      adapter: adapter({
        pages: "build",
        assets: "build",
        fallback: "200.html",
        precompress: false,
        strict: false,
      }),
    }),
  ],
});
