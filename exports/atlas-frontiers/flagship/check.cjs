const { chromium } = require("playwright-core"),
  fs = require("node:fs");
const root = "audit/flagship",
  dist = root + "/dist",
  url = "http://127.0.0.1:4330",
  sites = JSON.parse(fs.readFileSync(dist + "/catalog.json"));
const lite = process.argv.includes("sample"),
  all = process.argv.includes("all");
const out = lite ? "sample" : all ? "verification" : "retest",
  dims = [
    [1440, 900],
    [390, 844],
    [768, 1024],
  ];
for (const n of ["previews", "pages", "checks"]) fs.mkdirSync(dist + "/" + n, { recursive: true });
const queue = lite
  ? sites.filter((s) => s.number === 1)
  : all
    ? sites
    : sites.filter((s) => process.argv.includes(s.id));
(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-proxy-server"],
  });
  const records = [];
  try {
    let index = 0;
    await Promise.all(
      Array.from({ length: lite ? 3 : 5 }, async () => {
        const page = await browser.newPage({
          viewport: { width: 1440, height: 900 },
          deviceScaleFactor: lite ? 0.76 : 0.6,
          reducedMotion: "reduce",
        });
        let errors = [];
        page.setDefaultTimeout(8400);
        page.on("pageerror", (e) => errors.push(e.message.slice(0, 140)));
        page.on("console", (m) => {
          if (m.type() === "error") errors.push(m.text().slice(0, 120));
        });
        page.on("response", (r) => {
          if (r.status() >= 400) errors.push(r.status() + " " + r.url());
        });
        await page.addInitScript(() => {
          window.shift = 0;
          new PerformanceObserver((list) => {
            for (const e of list.getEntries()) if (!e.hadRecentInput) window.shift += e.value;
          }).observe({ type: "layout-shift", buffered: true });
        });
        while (index < queue.length) {
          const s = queue[index++];
          const r = { id: s.id, mode: s.mode, layouts: [], errors: (errors = []) };
          try {
            await page.setViewportSize({ width: 1440, height: 900 });
            await page.goto(url + s.url, { waitUntil: "domcontentloaded" });
            await page.waitForSelector(".chapter");
            await page.waitForFunction(
              () =>
                document.querySelector('.lens[data-gl="ready"]') &&
                document.querySelector('[data-rive="ready"]') &&
                document.querySelector("video")?.readyState > 0,
            );
            await page.evaluate(async () => {
              await document.fonts.ready;
              await Promise.all([...document.images].map((im) => im.decode()));
            });
            for (const [width, height] of dims) {
              await page.setViewportSize({ width, height });
              const res = await page.evaluate(async () => {
                await new Promise((resolve) =>
                  requestAnimationFrame(() => requestAnimationFrame(resolve)),
                );
                const q = (s) => [...document.querySelectorAll(s)],
                  h = document.querySelector("h1").getBoundingClientRect(),
                  hero = document.querySelector(".hero").getBoundingClientRect();
                const bad = q("a,button,input,select,textarea")
                  .filter((el) => {
                    const b = el.getBoundingClientRect();
                    return (
                      b.width &&
                      b.height &&
                      (b.width < 43.96 ||
                        b.height < 43.96 ||
                        b.left < -0.1 ||
                        b.right > innerWidth + 0.1)
                    );
                  })
                  .map((e) => e.textContent.slice(0, 40) || e.getAttribute("aria-label"));
                const gl = document.querySelector(".lens").getContext("webgl"),
                  px = new Uint8Array(4);
                gl.readPixels(
                  Math.floor(gl.drawingBufferWidth / 2),
                  Math.floor(gl.drawingBufferHeight / 2),
                  1,
                  1,
                  gl.RGBA,
                  gl.UNSIGNED_BYTE,
                  px,
                );
                const clipped = q(".chapter h2,.chapter h1,.chapter p,.chapter output")
                  .filter((e) => e.scrollWidth > e.clientWidth + 2)
                  .map((e) => e.textContent.slice(0, 22));
                return {
                  width: innerWidth,
                  sections: q("section.chapter").length,
                  overflow: document.documentElement.scrollWidth - innerWidth,
                  bad,
                  clipped,
                  title: h.left >= 0 && h.right <= innerWidth + 1 && h.bottom <= hero.bottom + 1,
                  cls: window.shift,
                  gl: !!px[3] && !gl.getError(),
                };
              });
              r.layouts.push(res);
              if (width === 1440) {
                await page.screenshot({ path: dist + "/previews/" + s.id + ".jpg", quality: 83 });
                await page.screenshot({
                  path: dist + "/pages/" + s.id + ".jpg",
                  quality: 74,
                  fullPage: true,
                });
              }
              if (lite && width !== 1440)
                await page.screenshot({
                  path: root + "/" + s.id + "-" + width + ".jpg",
                  quality: 76,
                });
            }
            await page.locator(".bar button").click();
            await page.locator("dialog .navlink").nth(1).click();
            await page.locator('[data-choice="1"]').click();
            const tool = page.locator(".bench");
            const slide = tool.locator("input[type=range]").nth(s.mode === "allocate" ? 1 : 0);
            if (await slide.count()) {
              await slide.focus();
              await page.keyboard.press("ArrowRight");
            } else if (s.mode === "tile") await tool.locator(".tiles button").first().click();
            else if (s.mode === "book") await tool.locator(".slots button").last().click();
            else await tool.locator(".trackrow button").first().click();
            const pending = page.waitForEvent("download", { timeout: 8000 });
            await page.locator(".actions .secondary").click();
            const download = await pending;
            const path = await download.path();
            r.download = fs.statSync(path).size;
            await download.delete();
            await page.locator(".actions .primary").click();
            if (s.mode === "allocate") {
              const parsed = await page.evaluate(
                (id) => JSON.parse(localStorage.getItem("longform:" + id)),
                s.id,
              );
              if (parsed.mix[1] !== 36 || parsed.mix.reduce((a, b) => a + b) !== 100)
                throw Error("Invalid split");
            }
            r.saved = await page.evaluate(
              (id) => JSON.parse(localStorage.getItem("longform:" + id))?.sel === 1,
              s.id,
            );
            await page.reload({ waitUntil: "domcontentloaded" });
            await page.waitForSelector('[data-choice="1"][aria-pressed=true]', {
              state: "attached",
            });
            r.restore = true;
            await page.locator(".actions button").last().click();
            r.reset = await page.evaluate((id) => !localStorage.getItem("longform:" + id), s.id);
            r.motion = await page.evaluate(async () => {
              const sections = [...document.querySelectorAll(".chapter")],
                down = [],
                up = [];
              for (const seq of [sections, [...sections].reverse()]) {
                const a = seq[0] === sections[0] ? down : up;
                for (const el of seq) {
                  el.scrollIntoView({ behavior: "instant" });
                  await new Promise((resolve) => requestAnimationFrame(resolve));
                  a.push(Math.round(el.getBoundingClientRect().top));
                }
              }
              return [down.length, up.length];
            });
          } catch (e) {
            r.errors.push(e.message.slice(0, 190));
          }
          r.ok =
            r.download > 12 &&
            r.layouts.length === 3 &&
            r.layouts.every(
              (x) =>
                x.sections === s.length &&
                !x.overflow &&
                !x.bad.length &&
                !x.clipped.length &&
                x.title &&
                x.cls <= 0.05 &&
                x.gl,
            ) &&
            !!r.saved &&
            r.restore &&
            r.reset &&
            !!r.motion &&
            !r.errors.length;
          fs.writeFileSync(dist + "/checks/" + s.id + ".json", JSON.stringify(r));
          records.push(r);
          if (!r.ok && records.length <= 6) console.log(JSON.stringify(r).slice(0, 840));
          if (records.length % 15 === 0)
            console.log("visited", records.length, "pass", records.filter((x) => x.ok).length);
        }
      }),
    );
  } finally {
    await browser.close();
  }
  fs.writeFileSync(root + "/" + out + ".json", JSON.stringify(records));
  console.log("total", records.length, "pass", records.filter((x) => x.ok).length);
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
