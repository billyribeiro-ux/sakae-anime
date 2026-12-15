const { chromium, firefox, webkit } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const engine = process.env.ENGINE || "chromium",
  base = "http://127.0.0.1:4326/";
const main = engine === "chromium" && !process.env.OTHER;
const dir = "audit/next/" + engine;
for (const f of [dir, "static/covers", "static/frames", "build/covers", "build/frames"])
  fs.mkdirSync(f, { recursive: true });
async function layout() {
  await document.fonts.ready;
  for (const a of document.getAnimations()) if (a.id === "headline-arrival") a.finish();
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const rect = document.createRange();
  rect.selectNodeContents(document.querySelector("h1"));
  const edges = [...rect.getClientRects()].filter(
    (b) => b.width > 1 && (b.left < -4 || b.right > innerWidth + 4),
  );
  const small = [...document.querySelectorAll("main :is(a,button:enabled,input),.switcher button")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width * r.height > 0 && (r.width < 43.9 || r.height < 43.9);
    })
    .map((el) => el.outerHTML.slice(0, 45));
  return {
    width: innerWidth,
    overflow: document.documentElement.scrollWidth - innerWidth,
    heading: edges.map((b) => [Math.round(b.left), Math.round(b.right)]),
    small,
  };
}
async function check(p, s, r) {
  await p.goto(base + "?site=" + s.slug, { waitUntil: "domcontentloaded" });
  await p.waitForSelector("main h1");
  const mesh = s.area === 10 || s.area === 16;
  await p.waitForSelector(mesh ? "[data-mesh][data-ready]" : "[data-gl][data-ready]");
  await p.waitForSelector('[data-rive="ready"]');
  if (s.area === 13 || s.area === 14) await p.waitForSelector('[data-sim][data-ready="ready"]');
  if (s.area === 11 && main) await p.waitForSelector("[data-fly][data-ready]");
  r.render = await p.locator(mesh ? "[data-mesh]" : "[data-gl]").getAttribute("data-ready");
  const screen = async (w) => {
    const buf = await p.screenshot({ type: "jpeg", quality: 82 });
    const rel = w === 1440 ? "covers/" + s.slug + ".jpg" : "frames/" + s.slug + "-" + w + ".jpg";
    for (const prefix of ["static/", "build/"]) fs.writeFileSync(prefix + rel, buf);
  };
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
  ]) {
    await p.setViewportSize({ width, height });
    r.layouts.push(await p.evaluate(layout));
    if (main) await screen(width);
  }
  const a = p.locator("[data-action]").first();
  const state = () =>
    p.evaluate(
      () =>
        document.querySelector("[data-action]").getAttribute("aria-pressed") ??
        document.querySelector("[data-step]")?.dataset.step,
    );
  r.before = await state();
  if (s.area === 11) await a.click();
  else await a.click({ timeout: 5500 });
  await p.waitForFunction(
    (old) =>
      (document.querySelector("[data-action]").getAttribute("aria-pressed") ??
        document.querySelector("[data-step]")?.dataset.step) !== old,
    r.before,
  );
  r.after = await state();
  if (s.area === 12)
    await p.waitForFunction(
      () => Number(document.querySelector('[aria-label="Replay position"]').value) > 0.28,
    );
  if (s.area === 15)
    await p.waitForFunction(() => document.querySelector(".short video").currentTime > 0.07);
  if (s.area === 19 || s.area === 18) {
    await a.click();
    assert.equal(await state(), "2");
    await a.click();
    if (s.area === 19)
      assert(await p.evaluate((slug) => localStorage.getItem("atlas-plan:" + slug), s.slug));
    else assert.equal(await state(), "0");
  }
  if (s.area === 14) {
    await p.locator("#gear").press("End");
    await p.waitForSelector('canvas[data-drive="true"][data-gear="4"]');
  }
  if (s.area === 15 || s.area === 12) await a.click();
  r.action = true;
  if (s.variant === 0 || !main) {
    await p.locator(".switcher button").click();
    await p.waitForSelector('[data-rive="open"]');
    await p.keyboard.press("Escape");
    await p.waitForSelector('[data-rive="closed"]');
    const v = p.locator("[data-film]");
    await v.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await p.waitForFunction(() => document.querySelector("[data-film]").currentTime > 0.05);
    r.film = await v.evaluate((el) => el.currentSrc);
  }
  await p.locator("[data-story]").first().click();
  await p.waitForSelector("[data-back]");
  r.detail = await p.evaluate(layout);
  r.transition = await p.evaluate(
    () =>
      document.getAnimations().find((a) => /^(arrive|.*Arc)$/.test(a.animationName))?.animationName,
  );
}
(async () => {
  const { sites } = await import("./src/lib/catalog.ts");
  fs.writeFileSync("audit/next/catalog.json", JSON.stringify(sites.slice(600)));
  const todo = sites
    .slice(600)
    .sort((a, b) => a.variant - b.variant || a.style - b.style)
    .filter(
      (s) =>
        (main || (s.variant === 0 && s.style === 0)) &&
        (!process.env.MATCH || new RegExp(process.env.MATCH).test(s.slug)) &&
        (!process.env.RESUME || !fs.existsSync(dir + "/" + s.slug + ".json")),
    );
  const browser = await { chromium, firefox, webkit }[engine].launch({
    args:
      engine === "chromium"
        ? [
            "--enable-unsafe-swiftshader",
            "--ignore-gpu-blocklist",
            "--disable-renderer-backgrounding",
            "--disable-background-timer-throttling",
            "--disable-backgrounding-occluded-windows",
            "--mute-audio",
          ]
        : [],
  });
  let done = 0;
  async function worker() {
    const p = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 0.6,
    });
    p.setDefaultTimeout(10000);
    let errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 180));
    });
    p.on("response", (res) => {
      if (res.status() >= 400) errors.push(res.status() + " " + res.url());
    });
    while (todo.length) {
      const s = todo.shift();
      errors = [];
      const r = {
        slug: s.slug,
        engine,
        version: browser.version(),
        area: s.area,
        layouts: [],
        errors,
      };
      try {
        await check(p, s, r);
      } catch (e) {
        r.failure = e.message.slice(0, 200);
      }
      r.ok = !!(
        r.action &&
        r.detail &&
        !r.failure &&
        !errors.length &&
        [...r.layouts, r.detail].every(
          (x) => !x.overflow && !x.heading.length && !x.small.length,
        ) &&
        (!main || r.render !== "fallback")
      );
      if (!r.ok) console.log(JSON.stringify(r).slice(0, 850));
      fs.writeFileSync(dir + "/" + s.slug + ".json", JSON.stringify(r));
      if (++done % 20 === 0) console.log(done, todo.length, new Date().toISOString());
    }
    await p.close();
  }
  await Promise.all(Array.from({ length: +process.env.JOBS || 8 }, worker));
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
