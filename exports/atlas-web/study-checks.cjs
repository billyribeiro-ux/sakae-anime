const fs = require("node:fs"),
  { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ args: ["--disable-webgl"] });
  fs.mkdirSync("audit/volume2", { recursive: true });
  const sites = (await import("./src/lib/encore/sites.ts")).sites;
  const results = [],
    errors = [];
  async function run(index) {
    const p = await b.newPage({
      viewport: index % 2 ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      deviceScaleFactor: 0.6,
    });
    p.setDefaultTimeout(12000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    for (let i = index; i < 10; i += 2) {
      const s = sites[(5 + 8 * i) * 10 + i];
      await p.goto("http://127.0.0.1:4325/?site=" + s.slug);
      await p.waitForSelector("[data-gl]");
      const cover = await p.evaluate(async () => {
        const c = document.querySelector("[data-gl]"),
          img = new Image();
        img.src = getComputedStyle(c).backgroundImage.split('"')[1];
        await img.decode();
        return { width: img.naturalWidth, static: !c.dataset.ready };
      });
      assert(cover.width > 0 && cover.static);
      await p.locator(".go").click();
      await p.waitForFunction(
        () => document.querySelector(".study").getBoundingClientRect().top < innerHeight,
      );
      const thumb = p.locator(".study figure img").last();
      const prev = await thumb.getAttribute("src"),
        style = await thumb.getAttribute("style");
      await p.locator(".study input").focus();
      await p.keyboard.press("ArrowRight");
      assert.notEqual(await thumb.getAttribute("style"), style);
      await p.locator(".shots button").nth(1).click();
      assert.notEqual(await thumb.getAttribute("src"), prev);
      await p.locator(".shots .reset").click();
      assert.equal(await thumb.getAttribute("src"), prev);
      assert.equal(await thumb.getAttribute("style"), style);
      results.push({ site: s.slug, study: await p.locator(".study h2").innerText(), cover });
    }
    await p.close();
  }
  await Promise.all([run(0), run(1)]);
  console.log(results.length, errors);
  assert.equal(errors.length, 0);
  fs.writeFileSync("audit/volume2/studies.json", JSON.stringify(results, null, 2));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
