const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const base = "http://127.0.0.1:4326";
(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
  });
  const errors = [],
    checks = [];
  const p = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  p.setDefaultTimeout(12000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  const cards = p.locator(".grid > a");
  await p.goto(base);
  await p.waitForSelector("html[data-active]");
  for (const [filter, n] of [
    ["new", 600],
    ["latest", 120],
    ...Array.from({ length: 10 }, (_, i) => [String(i), 60]),
    ["original", 1000],
    ["all", 1600],
  ]) {
    if (filter !== "new") await p.locator('nav a[href="/?area=' + filter + '"]').click();
    await p.waitForFunction((n) => document.querySelectorAll(".grid > a").length === n, n);
    const links = await cards.evaluateAll((el) => el.map((e) => e.href));
    assert.equal(new Set(links).size, n);
    checks.push({ filter, n });
    if (filter === "all" && process.env.RELEASE) {
      const requests = await cards.evaluateAll((links) =>
        links.map((a) => a.querySelector("img").src),
      );
      assert.equal(new Set(requests).size, 1600);
      let next = 0;
      await Promise.all(
        Array.from({ length: 8 }, async () => {
          while (next < requests.length) {
            const src = requests[next++];
            const response = await fetch(src, { method: "HEAD" });
            assert.equal(response.status, 200, src);
            assert.match(response.headers.get("content-type"), /image/);
          }
        }),
      );
      checks.push({ covers: requests.length });
    }
    if (filter === "new") {
      await p.evaluate(() => Promise.all([...document.images].slice(0, 6).map((i) => i.decode())));
      await p.screenshot({ path: "audit/gallery.jpg" });
    }
    if (filter === "original") {
      const first = await cards.first().getAttribute("href");
      const original = await browser.newPage();
      await original.goto(first);
      await original.waitForSelector("h1");
      checks.push({ first, title: await original.title() });
      await original.close();
    }
  }
  await p.locator("[type=search]").fill("circuit-veloce");
  assert.equal(await cards.count(), 1);
  await cards.first().click();
  await p.waitForSelector("[data-action]");
  await p.locator(".switcher button").click();
  await p.getByText("Next site").click();
  await p.waitForSelector('main[data-slug="circuit-brava"]');
  await p.locator("[data-story]").click();
  await p.locator("[data-back]").click();
  await p.waitForSelector(".stage");
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(base);
    await p.waitForSelector(".grid a");
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    if (width === 390) await p.screenshot({ path: "audit/mobile-index.jpg" });
    if (process.env.RELEASE) {
      for (const path of ["/sources.html", "/proof.html", "/sheets.html"]) {
        await p.goto(base + path, { waitUntil: "domcontentloaded" });
        await p.evaluate(() => document.fonts.ready);
        if (path === "/sheets.html") {
          assert.equal(await p.locator(".sheet a img").count(), 600);
        } else if (path === "/proof.html") {
          assert.equal(await p.locator("summary").count(), 600);
          await p.locator("summary").first().click();
          await p
            .locator("details[open] img")
            .first()
            .evaluate((el) => el.decode());
        } else
          assert.equal(await p.locator('a[href^="https://images.unsplash.com/"]').count(), 600);
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
          0,
          path + " width " + width,
        );
      }
    }
  }
  const sites = require("./audit/catalog.json");
  for (const s of sites.filter((x) => x.seed % 60 === 0)) {
    await p.goto(base + "/?site=" + s.slug);
    await p.waitForSelector('[data-rive="ready"]');
    const state = await p.evaluate(() => ({
      fallback: document.querySelector("[data-gl]").style.background.includes("/media/"),
      paused: document.querySelector("[data-film]").paused,
      animations: document.getAnimations().length,
    }));
    assert.deepEqual(state, { fallback: true, paused: true, animations: 0 });
    const current = () => p.locator(".roll .print").getAttribute("href");
    const home = await current();
    await p.locator('[aria-label="Next frame"]').click();
    assert.notEqual(await current(), home);
    await p.locator('[aria-label="Previous frame"]').click();
    assert.equal(await current(), home);
    checks.push({ slug: s.slug, reduced: state, contactSheet: true });
  }
  if (process.env.RELEASE) {
    for (const path of [
      "/frontiers.zip",
      "/inventory.json",
      "/interactions.json",
      "/report.json",
      "/sources.html",
      "/proof.html",
    ]) {
      const response = await p.request.head(base + path);
      assert.equal(response.status(), 200);
      checks.push({ path, bytes: Number(response.headers()["content-length"]) });
    }
  }
  fs.writeFileSync("audit/gallery-checks.json", JSON.stringify({ checks, errors }, null, 2));
  console.log(checks.length, errors.slice(0, 5));
  assert.equal(errors.length, 0);
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
