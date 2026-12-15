const { chromium } = require("playwright-core");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const root = "audit/flagship",
  url = "http://127.0.0.1:4330";
(async () => {
  const b = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-proxy-server"],
  });
  try {
    const p = await b.newPage({ deviceScaleFactor: 0.72, reducedMotion: "reduce" });
    const errors = [],
      screens = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    await p.goto(url);
    await p.waitForSelector("article");
    await p.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [390, 844],
      [768, 1024],
      [1440, 900],
    ]) {
      await p.setViewportSize({ width, height });
      await p.evaluate(async () => {
        await Promise.all(
          [...document.images]
            .filter((i) => i.offsetWidth)
            .slice(0, 4)
            .map((i) => i.decode()),
        );
      });
      await p.screenshot({ path: root + "/gallery-" + width + ".jpg", quality: 86 });
      screens.push(
        await p.evaluate(() => ({
          width: innerWidth,
          overflow: document.documentElement.scrollWidth - innerWidth,
          small: [...document.querySelectorAll("a,input,button,select")]
            .filter((x) => x.offsetWidth < 44 || x.offsetHeight < 44)
            .map((x) => x.innerText)
            .slice(0, 5),
        })),
      );
    }
    const count = async () => p.locator(".summary span").innerText(),
      selects = p.locator(".filters select");
    assert.equal(await count(), "420 websites");
    await selects.nth(0).selectOption("Finance");
    assert.equal(await count(), "20 websites");
    await selects.nth(2).selectOption("8");
    assert.equal(await count(), "5 websites");
    await selects.nth(3).selectOption("1");
    assert.equal(await count(), "2 websites");
    await p.locator("input").fill("Cash calendar");
    await p.waitForFunction(() =>
      document.querySelector(".summary span").textContent.startsWith("1 "),
    );
    await p.locator("article a").first().click();
    await p.waitForSelector(".chapter");
    await p.locator(".bar a").click();
    await p.waitForFunction(() =>
      document.querySelector(".summary span")?.textContent.startsWith("1 "),
    );
    await p.locator(".summary button").click();
    assert.equal(await count(), "420 websites");
    await selects.nth(1).selectOption("Live score");
    assert.equal(await count(), "21 websites");
    await p.locator(".summary button").click();
    await p.locator(".pagination select").selectOption("18");
    assert.equal(await p.locator("article").count(), 12);
    await p.locator(".pagination button").first().click();
    assert.equal(await p.locator("article").count(), 24);
    await p.emulateMedia({ reducedMotion: "no-preference" });
    const cover = p.locator(".scrub-cover").first();
    await cover.waitFor({ state: "visible" });
    await p.locator("article a").first().hover();
    await cover.evaluate((img) => img.decode());
    await p.waitForFunction(
      () => getComputedStyle(document.querySelector(".scrub-cover")).clipPath === "inset(0px)",
      null,
      { timeout: 4500 },
    );
    console.log(JSON.stringify({ errors, screens }));
    fs.writeFileSync(root + "/gallery.json", JSON.stringify({ errors, screens, filters: true }));
    assert(!errors.length && screens.every((x) => !x.overflow && !x.small.length));
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
