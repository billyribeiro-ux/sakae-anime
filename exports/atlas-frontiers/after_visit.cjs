const fs = require("node:fs");
const { chromium } = require("playwright-core");
const root = "audit/after";
const origin = "http://127.0.0.1:4328/";
const rows = require("./audit/after/dist/catalog.json").filter(([id]) => id[0] === "W");
rows.sort((a, b) => a[6] - b[6] || a[3] - b[3] || a[2] - b[2]);
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];
const report = [];
(async () => {
  const b = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
  });
  let i = 0;
  try {
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        const p = await b.newPage({
          reducedMotion: "reduce",
          viewport: viewports[0],
          deviceScaleFactor: 0.6,
        });
        p.setDefaultTimeout(10000);
        let errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        p.on("response", (r) => {
          if (r.status() >= 400) errors.push(r.status() + " " + r.url());
        });
        for (; i < rows.length;) {
          const n = i++,
            [id] = rows[n];
          if (n % 50 === 0) console.log(n, Date.now());
          const result = { id, errors: (errors = []), sizes: [] };
          try {
            await p.goto(origin + "records/" + id + ".html", { waitUntil: "domcontentloaded" });
            await p.waitForSelector('.surface[data-shot="0"]');
            await p.waitForSelector('[data-rive="ready"]');
            await p.evaluate(() => document.fonts.ready);
            for (const size of n % 2 ? viewports : [...viewports].reverse()) {
              await p.setViewportSize(size);
              result.sizes.push(
                await p.evaluate(async () => {
                  await new Promise((resolve) =>
                    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
                  );
                  const h = document.querySelector("h1").getBoundingClientRect();
                  const taps = Array.from(document.querySelectorAll("input,button,a"))
                    .filter((el) => {
                      const r = el.getBoundingClientRect();
                      return r.width > 0 && (r.width < 43.95 || r.height < 43.95);
                    })
                    .map((el) => el.id || el.textContent.slice(0, 14));
                  return {
                    width: innerWidth,
                    overflow: document.documentElement.scrollWidth - innerWidth,
                    headline: h.left < 0 || h.right > innerWidth || h.bottom > innerHeight,
                    taps,
                  };
                }),
              );
            }
            await p.locator("#next").click();
            await p.waitForSelector('.surface[data-shot="1"]');
            result.renderer = await p.locator("#picture").getAttribute("data-output");
            result.ok =
              result.renderer === "webgl" &&
              result.sizes.every((v) => !v.overflow && !v.headline && !v.taps.length) &&
              !errors.length;
          } catch (e) {
            result.errors.push(e.message.slice(0, 140));
            result.ok = false;
          }
          report.push(result);
          if (!result.ok && n < 25) console.log(JSON.stringify(result));
          if (n % 100 === 0) fs.writeFileSync(root + "/visits.json", JSON.stringify(report));
        }
      }),
    );
  } finally {
    await b.close();
  }
  fs.writeFileSync(root + "/visits.json", JSON.stringify(report));
  console.log("passed", report.filter((v) => v.ok).length, report.length);
})();
