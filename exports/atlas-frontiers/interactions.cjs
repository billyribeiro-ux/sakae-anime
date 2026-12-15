const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const sites = require("./audit/catalog.json");
const queue = sites
  .filter((s) => !process.env.MATCH || new RegExp(process.env.MATCH).test(s.slug))
  .sort((a, b) => a.variant - b.variant || a.style - b.style);
fs.mkdirSync("audit/actions", { recursive: true });
async function test(p, s, r) {
  const a = p.locator("[data-action]");
  const pixels = () =>
    p.evaluate(() => {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 48;
      const ctx = c.getContext("2d");
      ctx.drawImage(
        document.querySelector("canvas[data-bloom]") || document.querySelector("canvas[data-gl]"),
        0,
        0,
        64,
        48,
      );
      return Array.from(ctx.getImageData(0, 0, 64, 48).data);
    });
  const delta = async (before) => {
    const after = await pixels();
    r.pixelChange = +(
      before.reduce((n, v, i) => n + Math.abs(v - after[i]), 0) / before.length
    ).toFixed(4);
    assert(r.pixelChange > 0);
  };
  await p.goto("http://127.0.0.1:4326/?site=" + s.slug, { waitUntil: "domcontentloaded" });
  await p.waitForSelector("[data-gl][data-ready]");
  switch (s.area) {
    case 0: {
      const v = p.locator('input[aria-label="Run position"]');
      r.from = Number(await v.inputValue());
      await a.click();
      await p.waitForFunction(
        (start) => +document.querySelector('[aria-label="Run position"]').value > start + 0.015,
        r.from,
      );
      r.to = Number(await v.inputValue());
      r.value = await p.locator("output").textContent();
      await a.click();
      assert.match(await a.textContent(), /Run|Replay/);
      break;
    }
    case 1: {
      await p.waitForSelector('[data-points="7000"]');
      const before = await pixels();
      await a.click();
      await p.waitForSelector('[data-burst="0.92"]');
      await p.waitForTimeout(450);
      r.spread = await p.locator("[aria-label=Spread]").inputValue();
      assert.equal(r.spread, "92");
      await delta(before);
      break;
    }
    case 2: {
      const t = () => p.locator(".cut").evaluate((v) => v.currentTime);
      await a.click();
      await p.waitForFunction(() => document.querySelector(".cut").currentTime > 1.7);
      r.forward = await t();
      await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await p.waitForFunction(() => document.querySelector(".cut").currentTime < 0.12);
      r.reverse = await t();
      break;
    }
    case 3: {
      const price = () => p.locator(".order strong").innerText();
      r.base = await price();
      await a.click();
      r.price = await price();
      assert.notEqual(r.price, r.base);
      await p.locator(".buy").click();
      r.saved = await p.evaluate(
        (slug) => JSON.parse(localStorage.getItem("frontiers:" + slug)),
        s.slug,
      );
      assert.equal(r.saved.finish, 1);
      await p.reload({ waitUntil: "domcontentloaded" });
      await p.waitForSelector(".order button[data-action][aria-pressed=true]");
      assert.equal(await price(), r.price);
      break;
    }
    case 4: {
      await p.locator(".word").fill("Wave");
      await p.locator("[aria-label=Tension]").press("End");
      await a.click();
      r.word = await p.locator(".theater.reverse h1").getAttribute("aria-label");
      assert.equal(r.word, "WAVE");
      r.tension = await p.locator("[aria-label=Tension]").inputValue();
      assert.equal(r.tension, "100");
      break;
    }
    case 5: {
      await p.waitForSelector("[data-light=true]");
      await p.waitForTimeout(1250);
      const before = await pixels();
      await a.click();
      await p.waitForSelector("[data-light=false]");
      await p.waitForTimeout(1300);
      await delta(before);
      break;
    }
    case 6: {
      const room = () => p.locator(".museum [aria-live]").innerText();
      r.from = await room();
      await a.click();
      r.to = await room();
      assert.notEqual(r.from, r.to);
      await p.keyboard.press("ArrowLeft");
      assert.equal(await room(), r.from);
      await p.locator(".track button:enabled").click();
      await p.waitForSelector(".track.expanded");
      break;
    }
    case 8: {
      const index = p.locator('[aria-label="Reading"]');
      await index.press("Home");
      const stops = [];
      for (let j = 0; j < 5; j++) {
        assert.equal(await index.inputValue(), String(j));
        stops.push(await p.locator(".reading").innerText());
        await a.click();
      }
      assert.equal(new Set(stops).size, 5);
      assert.equal(await index.inputValue(), "0");
      await p.locator('[aria-label="Previous reading"]').click();
      assert.equal(await index.inputValue(), "4");
      r.stops = stops;
      break;
    }
    case 9: {
      const before = await pixels();
      await a.click();
      await p.waitForSelector('[data-proof="1"]');
      await p.waitForTimeout(120);
      await delta(before);
      const slider = p.locator("#amount");
      await slider.press("End");
      await p.waitForSelector('[data-setting="100"][data-proof="0"]');
      assert.equal(await a.getAttribute("aria-pressed"), "false");
      await p.waitForTimeout(130);
      const [file] = await Promise.all([p.waitForEvent("download"), p.locator(".export").click()]);
      r.file = file.suggestedFilename();
      assert.equal(r.file, s.slug + ".png");
      const buffer = fs.readFileSync(await file.path());
      assert.equal(buffer.subarray(1, 4).toString(), "PNG");
      r.size = [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
      assert.deepEqual(r.size, [1200, 1500]);
      r.bytes = buffer.length;
      r.sha256 = require("node:crypto").createHash("sha256").update(buffer).digest("hex");
      assert(r.bytes > 20000);
      if (s.variant === 0) await file.saveAs("audit/" + s.slug + ".png");
      await file.delete();
      break;
    }
    case 7: {
      const level = () => p.locator("[data-spectrum]").getAttribute("data-level");
      await a.click();
      await p.waitForFunction(() => +document.querySelector("[data-spectrum]").dataset.level > 0);
      r.peak = Number(await level());
      await a.click();
      assert.equal(await a.getAttribute("aria-pressed"), "false");
      assert.equal(await level(), "0");
      break;
    }
  }
}
(async () => {
  const browser = await chromium.launch({
    args: [
      "--enable-unsafe-swiftshader",
      "--ignore-gpu-blocklist",
      "--disable-renderer-backgrounding",
      "--disable-background-timer-throttling",
      "--disable-backgrounding-occluded-windows",
      "--mute-audio",
    ],
  });
  let count = 0;
  async function worker() {
    const p = await browser.newPage({ deviceScaleFactor: 0.5 });
    p.setDefaultTimeout(12000);
    let errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    while (queue.length) {
      const s = queue.shift();
      const [width, height] = [
        [390, 844],
        [768, 1024],
        [1440, 900],
      ][s.seed % 3];
      await p.setViewportSize({ width, height });
      errors = [];
      const r = { slug: s.slug, area: s.area, width, height, errors };
      try {
        await test(p, s, r);
      } catch (e) {
        r.failure = e.message.slice(0, 270);
      }
      r.ok = !r.failure && !errors.length;
      if (!r.ok) console.log(s.slug, JSON.stringify(r));
      fs.writeFileSync("audit/actions/" + s.slug + ".json", JSON.stringify(r));
      if (++count % 24 === 0) console.log(count, new Date().toISOString());
    }
    await p.close();
  }
  await Promise.all(Array.from({ length: +process.env.JOBS || 4 }, worker));
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
