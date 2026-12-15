const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
const sites = JSON.parse(fs.readFileSync("audit/catalog.json"));
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ deviceScaleFactor: 0.65, reducedMotion: "reduce" });
  p.setDefaultTimeout(18000);
  const base = "http://127.0.0.1:4325/";
  let errors = [],
    runs = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(base);
    await p.waitForSelector(".grid img");
    await p.evaluate(async () => {
      await Promise.all(
        [...document.images].slice(0, 20).map(async (i) => {
          i.loading = "eager";
          await i.decode();
        }),
      );
      await document.fonts.ready;
    });
    const layout = await p.evaluate(() => [
      document.images.length,
      document.documentElement.scrollWidth - innerWidth,
      document.querySelectorAll("nav a").length,
    ]);
    assert.deepEqual(layout, [1000, 0, 11]);
    await p.screenshot({ path: "audit/index" + width + ".jpg" });
    await p.locator("nav a").nth(1).click();
    await p.waitForURL("**/?shelf=Drummers");
    assert.equal(await p.locator(".grid a").count(), 50);
    await p.getByRole("searchbox").fill("Ida Vale");
    assert.equal(await p.locator(".grid a").count(), 10);
    await p.getByRole("searchbox").fill("");
    await p.getByLabel("Choose collection").selectOption("brush");
    await p.waitForURL("**/?group=brush");
    assert.equal(await p.locator(".grid a").count(), 10);
    await p.getByRole("link", { name: "Originals", exact: true }).click();
    await p.waitForURL("**/?shelf=Originals");
    assert.equal(await p.locator(".grid a").count(), 160);
    await p.getByLabel("Choose collection").selectOption("racing");
    await p.waitForURL("**/?group=racing");
    assert.equal(await p.locator(".grid a").count(), 10);
    await p.locator(".grid a").first().click();
    await p.waitForSelector("[data-rive]");
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    await p.locator("video").scrollIntoViewIfNeeded();
    assert.equal(await p.evaluate(() => document.querySelector("video").paused), true);
    await p.locator(".switcher button").click();
    await p.locator(".switcher a").nth(1).click();
    await p.waitForSelector('[data-slug="twin-apex"]');
    await p.goBack();
    await p.waitForSelector('[data-slug="slipstream"]');
    await p.locator(".switcher button").click();
    await p.locator(".switcher a").last().click();
    await p.waitForSelector(".grid a");
    if (!process.env.INDEX) {
      await p.goto(base + "proof.html");
      await p.locator("summary").first().click();
      await p.waitForFunction(() => document.images[0].naturalWidth > 0);
      assert.equal(await p.locator("details").count(), 1000);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
      await p.goto(base + "sources.html");
      assert.equal(await p.locator(".row").count(), 1000);
    }
    runs.push({ width, height, layout });
  }
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.goto(base + "?site=slipstream");
  await p.waitForSelector("[data-ready]");
  await p.waitForTimeout(1050);
  for (let i = 0; i < 4; i++) {
    await p.locator(".switcher button").click();
    await p.locator(".switcher a").nth(1).click();
    await p.waitForSelector('[data-slug="' + sites[i + 1].slug + '"] [data-ready]');
    await p.waitForTimeout(1100);
  }
  console.log({ runs, errors });
  fs.writeFileSync("audit/smoke.json", JSON.stringify({ runs, errors }));
  assert.equal(errors.length, 0);
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
