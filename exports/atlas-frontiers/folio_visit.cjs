const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const root = "audit/folio",
  origin = "http://127.0.0.1:4329";
const sites = require("./audit/folio/dist/editions.json").sort((a, b) => a.v - b.v || a.g - b.g);
const dims = [
  [390, 844],
  [768, 1024],
  [1440, 900],
];
(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
  });
  const report = [];
  try {
    let i = 0;
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        const p = await browser.newPage({ reducedMotion: "reduce", deviceScaleFactor: 0.7 });
        p.setDefaultTimeout(7000);
        let errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        p.on("console", (e) => {
          if (e.type() === "error") errors.push(e.text().slice(0, 120));
        });
        p.on("response", (r) => {
          if (r.status() >= 400) errors.push(r.status() + " " + r.url());
        });
        while (i < sites.length) {
          const s = sites[i++];
          const result = { id: s.id, errors: (errors = []), layouts: [] };
          try {
            await p.goto(origin + s.url, { waitUntil: "domcontentloaded" });
            await p.waitForSelector('.art[data-shot="0"][data-output="webgl"]');
            await p.waitForSelector('[data-rive="ready"]');
            if (s.family === 5) await p.waitForSelector('[data-garden="ready"]');
            await p.evaluate(() => document.fonts.ready);
            for (const [width, height] of s.v % 2 ? dims : [...dims].reverse()) {
              await p.setViewportSize({ width, height });
              result.layouts.push(
                await p.evaluate(async () => {
                  await new Promise((resolve) =>
                    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
                  );
                  const h = document.querySelector("h1").getBoundingClientRect();
                  const controls = Array.from(document.querySelectorAll("a,input,button"))
                    .filter((el) => {
                      const r = el.getBoundingClientRect();
                      return r.width > 0 && (r.width < 43.95 || r.height < 43.95);
                    })
                    .map((el) => el.id || el.textContent.slice(0, 14));
                  return {
                    width: innerWidth,
                    overflow: document.documentElement.scrollWidth - innerWidth,
                    headline: h.left < 0 || h.right > innerWidth || h.bottom > innerHeight,
                    controls,
                  };
                }),
              );
            }
            await p.click('[data-part="1"]');
            await p.waitForSelector('.art[data-shot="1"]');
            if (s.v === 0) {
              await p.click(".menu");
              await p.waitForSelector("dialog[open]");
              await p.keyboard.press("Escape");
              await p.click('a[href="#studio"]');
              await p.locator("#tune").press("End");
              if (s.family === 4) await p.fill("#word", "PULSE");
              if (s.family === 5) await p.click("#sun");
              if (s.family === 7) {
                await p.click("#sound");
                await p.waitForSelector('#sound[aria-pressed="true"]');
                await p.click("#sound");
              }
              const state = await p.inputValue("#tune");
              await p.click("#save");
              await p.evaluate(() => document.querySelector("video").play());
              await p.waitForFunction(() => document.querySelector("video").currentTime > 0);
              await p.evaluate(() => document.querySelector("video").pause());
              await p.reload({ waitUntil: "domcontentloaded" });
              await p.waitForSelector('.art[data-shot="1"]');
              assert.equal(await p.inputValue("#tune"), state);
              result.studio = true;
            }
            result.ok =
              !errors.length &&
              result.layouts.every((l) => !l.overflow && !l.headline && !l.controls.length);
          } catch (e) {
            errors.push(e.message.slice(0, 165));
            result.ok = false;
          }
          report.push(result);
          if (!result.ok && report.length < 50) console.log(JSON.stringify(result));
          if (report.length % 40 === 0) {
            console.log(report.length);
            fs.writeFileSync(root + "/visits.json", JSON.stringify(report));
          }
        }
      }),
    );
  } finally {
    await browser.close();
  }
  console.log("passed", report.filter((r) => r.ok).length, report.length);
})();
