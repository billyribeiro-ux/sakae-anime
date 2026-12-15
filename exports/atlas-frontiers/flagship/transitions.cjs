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
fs.mkdirSync(base + "/scrubs", { recursive: true });
fs.mkdirSync(base + "/motion-checks", { recursive: true });
(async () => {
  const b = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-proxy-server"],
  });
  let index = 0;
  try {
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        const p = await b.newPage({ deviceScaleFactor: 0.52, reducedMotion: "no-preference" });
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
            await p.waitForFunction(() => document.querySelector("video")?.readyState >= 1);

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
                    const canvas = document.querySelector(".engraving");
                    const surface = document.createElement("canvas");
                    surface.width = 128;
                    surface.height = 96;
                    const ctx = surface.getContext("2d", { willReadFrequently: true });
                    function pixels() {
                      ctx.clearRect(0, 0, 128, 96);
                      ctx.drawImage(canvas, 0, 0, 128, 96);
                      return ctx.getImageData(0, 0, 128, 96).data;
                    }
                    function diffPixels(a, b) {
                      return a.reduce((sum, x, i) => sum + Math.abs(x - b[i]), 0);
                    }
                    const opening = sections[0],
                      hero = document.querySelector(".hero");
                    window.scrollTo(0, 0);
                    await wait(3);
                    const tall = Math.max(
                      0,
                      hero.offsetHeight - innerHeight + document.querySelector(".bar").offsetHeight,
                    );
                    const travel = opening.offsetHeight - hero.offsetHeight;
                    const sample = async (p) => {
                      window.scrollTo(0, tall + travel * p);
                      await wait(3);
                      return {
                        top: hero.getBoundingClientRect().top,
                        frame: pixels(),
                        progress: +hero.style.getPropertyValue("--p"),
                        label: [...document.querySelectorAll(".cueword")].findIndex(
                          (el) => parseFloat(el.style.opacity) > 0.9,
                        ),
                      };
                    };
                    const one = await sample(0.305),
                      two = await sample(0.534),
                      three = await sample(0.866),
                      back = await sample(0.305);
                    const frames = [one, two, three, back];
                    const change = [
                      diffPixels(one.frame, two.frame),
                      diffPixels(two.frame, three.frame),
                    ];
                    const diff = Math.min(...change),
                      reverse = diffPixels(one.frame, back.frame);
                    const pin =
                      Math.max(...frames.map((v) => v.top)) - Math.min(...frames.map((v) => v.top));
                    const cues = frames.map((x) => x.label),
                      positions = frames.map((x) => x.progress);
                    const film = document.querySelector("video"),
                      reel = film.closest(".visual"),
                      box = film.closest(".film");
                    const filmStart =
                      box.getBoundingClientRect().bottom +
                      scrollY -
                      reel.offsetHeight -
                      document.querySelector(".bar").offsetHeight -
                      innerHeight * 1.08;
                    const filmTimes = [];
                    for (const k of [0.18, 0.78, 0.18]) {
                      window.scrollTo(0, filmStart + innerHeight * 1.08 * k);
                      await wait(3);
                      const start = performance.now();
                      while (
                        (film.seeking || Math.abs(film.currentTime / film.duration - k) > 0.09) &&
                        performance.now() - start < 1750
                      )
                        await wait();
                      filmTimes.push(film.currentTime / film.duration);
                    }
                    const testFilm =
                      filmTimes[1] - filmTimes[0] > 0.4 &&
                      Math.abs(filmTimes[2] - filmTimes[0]) < 0.09;
                    const overflow = document.documentElement.scrollWidth - innerWidth;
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
                    return {
                      width,
                      diff,
                      change,
                      reverse,
                      pin,
                      cues,
                      positions,
                      overflow,
                      filmTimes,
                      testFilm,
                      transitions,
                      sampling: "128×96 transparent illustration at fixed scroll distances",
                    };
                  },
                  { dirs, width },
                ),
              );
              if (width === 1440) {
                await p.evaluate(async () => {
                  const stage = document.querySelector(".hero"),
                    opening = document.querySelector(".opening");
                  window.scrollTo(
                    0,
                    (opening.offsetHeight - stage.offsetHeight) * 0.534 +
                      Math.max(
                        0,
                        stage.offsetHeight -
                          innerHeight +
                          document.querySelector(".bar").offsetHeight,
                      ),
                  );
                  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                });
                await p.screenshot({ path: base + "/scrubs/" + s.id + ".jpg", quality: 82 });
              }
            }
          } catch (ex) {
            e.push(ex.message.slice(0, 200));
          }
          result.ok =
            !e.length &&
            result.layouts.length === 3 &&
            result.layouts.every(
              (l) =>
                l.diff > 1000 &&
                l.reverse < l.diff * 0.025 &&
                l.cues.join() === "0,1,2,0" &&
                l.pin < 2 &&
                !l.overflow &&
                l.testFilm &&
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
