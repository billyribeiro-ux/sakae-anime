const { chromium } = require("playwright-core");
const fs = require("node:fs");
const base = "audit/flagship/dist",
  url = "http://127.0.0.1:4330",
  sites = JSON.parse(fs.readFileSync(base + "/catalog.json")).filter(
    (s) => process.argv.length === 2 || process.argv.includes(s.id),
  );
const dims = [
  [390, 844],
  [768, 1024],
  [1440, 900],
];
const dirs = ["forward", "backward"];
fs.mkdirSync(base + "/motion-checks", { recursive: true });
(async () => {
  const b = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-proxy-server"],
  });
  let index = 0;
  try {
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        const p = await b.newPage({ deviceScaleFactor: 0.38, reducedMotion: "no-preference" });
        p.setDefaultTimeout(12500);
        let e = [];
        p.on("pageerror", (x) => e.push(x.message.slice(0, 120)));
        p.on("console", (x) => {
          if (x.type() === "error") e.push(x.text().slice(0, 120));
        });
        while (index < sites.length) {
          const s = sites[index++],
            result = { id: s.id, layouts: [], errors: (e = []) };
          try {
            await p.goto(url + s.url, { waitUntil: "domcontentloaded" });
            await p.waitForSelector(".lens[data-gl=ready]");
            await p.evaluate(() => document.fonts.ready);
            for (const [width, height] of dims) {
              await p.setViewportSize({ width, height });
              result.layouts.push(
                await p.evaluate(
                  async ({ dirs, width }) => {
                    const wait = (n = 1) =>
                      new Promise((resolve) => {
                        function f() {
                          if (--n) requestAnimationFrame(f);
                          else resolve();
                        }
                        requestAnimationFrame(f);
                      });
                    const sections = [...document.querySelectorAll(".chapter")];
                    const canvas = document.querySelector(".lens");
                    const surface = document.createElement("canvas");
                    surface.width = 128;
                    surface.height = 128;
                    const context = surface.getContext("2d", { willReadFrequently: true });
                    function fingerprint() {
                      context.drawImage(canvas, 0, 0, 128, 128);
                      return context.getImageData(0, 0, 128, 128).data;
                    }
                    window.scrollTo(0, 0);
                    await wait(4);
                    const before = fingerprint();
                    await new Promise((r) => setTimeout(r, 165));
                    const after = fingerprint();
                    const diff = before.reduce((a, x, i) => a + Math.abs(x - after[i]), 0);
                    let transitions = [];
                    const bar = document.querySelector(".bar").offsetHeight;
                    for (const dir of dirs) {
                      const order = dir === "forward" ? sections : [...sections].reverse();
                      for (let i = 1; i < order.length; i++) {
                        const next = order[i],
                          prev = order[i - 1];
                        const edge =
                          (dir === "forward" ? next : prev).getBoundingClientRect().top + scrollY;
                        window.scrollTo({ top: edge - innerHeight * 0.5, behavior: "instant" });
                        await wait(2);
                        const a = prev.getBoundingClientRect(),
                          b = next.getBoundingClientRect();
                        transitions.push({
                          dir,
                          into: next.dataset.animate,
                          scroll: Math.round(scrollY),
                          seam: Math.abs(dir === "forward" ? a.bottom - b.top : b.bottom - a.top),
                          both:
                            a.bottom > bar &&
                            b.bottom > bar &&
                            a.top < innerHeight &&
                            b.top < innerHeight,
                        });
                      }
                    }
                    window.scrollTo(0, 0);
                    await wait(2);
                    return { width, diff, transitions, sampling: "128px full frame" };
                  },
                  { dirs, width },
                ),
              );
            }
          } catch (ex) {
            e.push(ex.message.slice(0, 200));
          }
          result.ok =
            !e.length &&
            result.layouts.length === 3 &&
            result.layouts.every(
              (l) =>
                l.diff > 0 &&
                l.transitions.length === 2 * (s.length - 1) &&
                l.transitions.every((t) => t.both && t.seam < 2),
            );
          fs.writeFileSync(base + "/motion-checks/" + s.id + ".json", JSON.stringify(result));
          if (index % 30 === 0 || !result.ok)
            console.log(
              index,
              s.id,
              result.ok,
              result.layouts.map((x) => x.diff),
              e.slice(0, 1),
            );
        }
      }),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
