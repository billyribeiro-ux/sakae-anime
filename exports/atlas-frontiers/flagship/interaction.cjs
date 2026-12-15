const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const root = "audit/flagship",
  host = "http://127.0.0.1:4330";
(async () => {
  const b = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-proxy-server"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 0.7,
      reducedMotion: "no-preference",
    });
    const result = { errors: [], comparisons: 0, shifts: {} };
    p.on("pageerror", (e) => result.errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) result.errors.push(r.url());
    });
    p.setDefaultTimeout(9500);
    await p.goto(host + "/comparison/");
    await p.waitForSelector("#title option", { state: "attached" });
    const ids = await p.locator("#title option").evaluateAll((list) => list.map((n) => n.value));
    assert.equal(ids.length, 10);
    async function compare() {
      await p.evaluate(() => Promise.all([...document.images].map((im) => im.decode())));
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth && document.images.length === 2,
        ),
      );
    }
    await compare();
    await p.screenshot({ path: root + "/comparison.jpg" });
    for (const id of ids) {
      await p.selectOption("#title", id);
      assert.equal(await p.getAttribute("#open", "href"), "/sites/" + id + ".html");
      for (let j = 0; j < 4; j++) {
        await p.locator("button").nth(j).click();
        await compare();
        result.comparisons++;
      }
    }
    for (const width of [390, 768]) {
      await p.setViewportSize({ width, height: 844 });
      await compare();
    }
    console.log("matched views", result.comparisons);
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.goto(host + "/sites/MOT-01.html");
    await p.waitForSelector(".hero");
    const progress = () =>
      p
        .locator(".hero")
        .evaluate((el) => [
          el.getBoundingClientRect().top,
          parseFloat(el.style.getPropertyValue("--p")),
        ]);
    await p.waitForFunction(
      () => document.querySelector(".hero").style.getPropertyValue("--p") === "0",
    );
    result.start = await progress();
    await p.mouse.move(500, 380);
    await p.mouse.wheel(0, 570);
    await p.waitForFunction(
      () => Number(document.querySelector(".hero").style.getPropertyValue("--p")) > 0.4,
    );
    result.forward = await progress();
    await p.mouse.wheel(0, -570);
    await p.waitForFunction(
      () => document.querySelector(".hero").style.getPropertyValue("--p") === "0",
    );
    result.return = await progress();
    assert.deepEqual(result.start, result.return);
    assert.equal(result.start[0], result.forward[0]);
    console.log("wheel", result.start, result.forward, result.return);
    const go = (frac) =>
      p.evaluate((k) => {
        const box = document.querySelector(".chapter.film"),
          v = box.querySelector(".visual");
        window.scrollTo(
          0,
          box.getBoundingClientRect().bottom +
            scrollY -
            v.offsetHeight -
            document.querySelector(".bar").offsetHeight -
            innerHeight * 1.08 * (1 - k),
        );
      }, frac);
    await go(0.26);
    await p.waitForFunction(() => {
      const f = document.querySelector("video");
      return !f.seeking && f.currentTime / f.duration > 0.2 && f.currentTime / f.duration < 0.31;
    });
    await p.locator("video").evaluate(async (f) => {
      await f.play();
      f.pause();
    });
    const time = () => p.locator("video").evaluate((f) => f.currentTime / f.duration);
    result.manual = await time();
    await go(0.66);
    await p.waitForTimeout(360);
    assert(Math.abs(result.manual - (await time())) < 0.02);
    await p.locator(".scroll-film").click();
    await go(0.58);
    await p.waitForFunction(() => {
      const f = document.querySelector("video");
      return !f.seeking && Math.abs(f.currentTime / f.duration - 0.58) < 0.03;
    });
    result.synced = await time();
    console.log("manual and resynced", result.manual, result.synced);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForFunction(() => !document.querySelector(".motion .hero"));
    await p.addInitScript(() => {
      window.shifts = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.shifts += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await p.route("**/*.woff2", async (r) => {
      await new Promise((d) => setTimeout(d, 170));
      await r.continue();
    });
    for (const id of ["SPO-01", "TRA-15", "BEA-17", "ART-14", "ARC-19", "INT-20"]) {
      await p.goto(host + "/sites/" + id + ".html");
      await p.waitForSelector(".chapter");
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(380);
      result.shifts[id] = await p.evaluate(() => window.shifts);
      assert(result.shifts[id] <= 0.05);
    }
    assert.deepEqual(result.errors, []);
    fs.writeFileSync(root + "/interaction.json", JSON.stringify(result, null, 2));
    console.log(result.shifts);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
