const { chromium } = require("playwright-core");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const root = "audit/flagship",
  url = "http://127.0.0.1:4330";
const sites = JSON.parse(fs.readFileSync(root + "/dist/catalog.json")).filter(
  (s) => s.number === 1,
);
(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-proxy-server"],
  });
  const results = [];
  try {
    const p = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 0.7,
      reducedMotion: "no-preference",
    });
    p.setDefaultTimeout(8500);
    for (const site of sites) {
      await p.goto(url + site.url);
      await p.waitForSelector(".motion .engraving");
      await p.waitForFunction(() => document.querySelector("video")?.readyState >= 1);
      const data = await p.evaluate(async () => {
        const wait = () =>
          new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const stage = document.querySelector(".hero"),
          bar = document.querySelector(".bar").offsetHeight;
        const travel = stage.closest(".opening").offsetHeight - stage.offsetHeight,
          start = Math.max(0, stage.offsetHeight + bar - innerHeight);
        const surface = document.createElement("canvas");
        surface.width = 96;
        surface.height = 64;
        const ctx = surface.getContext("2d", { willReadFrequently: true });
        function grab(source) {
          ctx.clearRect(0, 0, 96, 64);
          ctx.drawImage(source, 0, 0, 96, 64);
          return ctx.getImageData(0, 0, 96, 64).data;
        }
        const diff = (a, b) => a.reduce((n, x, j) => n + Math.abs(x - b[j]), 0);
        const frames = [],
          positions = [];
        for (let i = 0; i <= 24; i++) {
          scrollTo(0, start + travel * (0.18 + i * 0.032));
          await wait();
          frames.push(grab(document.querySelector(".engraving")));
          positions.push(Number(stage.style.getPropertyValue("--p")));
        }
        const film = document.querySelector("video"),
          host = film.closest(".film");
        const first =
          host.getBoundingClientRect().bottom +
          scrollY -
          film.closest(".visual").offsetHeight -
          bar -
          1.08 * innerHeight;
        const videos = [];
        for (const t of [0.18, 0.78, 0.18]) {
          scrollTo(0, first + innerHeight * 1.08 * t);
          await wait();
          const begin = performance.now();
          while (
            film.seeking ||
            film.readyState < 2 ||
            Math.abs(film.currentTime / film.duration - t) > 0.04
          ) {
            if (performance.now() - begin > 3000) throw new Error("Film seek timed out");
            await wait();
          }
          await wait();
          videos.push(grab(film));
        }
        return {
          advances: positions.slice(1).filter((v, i) => v > positions[i]).length,
          frameChanges: frames.slice(1).filter((f, i) => diff(f, frames[i]) > 0).length,
          filmChange: diff(videos[0], videos[1]),
          filmReturn: diff(videos[0], videos[2]),
        };
      });
      results.push({ id: site.id, ...data });
      console.log(site.id, ...Object.values(data));
    }
    fs.writeFileSync(root + "/frames.json", JSON.stringify(results, null, 2));
    assert.equal(results.length, 21);
    assert(
      results.every(
        (r) =>
          r.advances === 24 &&
          r.frameChanges === 24 &&
          r.filmChange > 0 &&
          r.filmReturn < r.filmChange * 0.05,
      ),
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
