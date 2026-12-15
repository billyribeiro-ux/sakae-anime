const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core"),
  crypto = require("node:crypto");
const base = "http://127.0.0.1:4325/";
fs.mkdirSync("audit/volume2/wav", { recursive: true });
(async () => {
  const b = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--disable-background-timer-throttling"],
  });
  const context = await b.newContext({
    deviceScaleFactor: 0.65,
    reducedMotion: "reduce",
    acceptDownloads: true,
  });
  const errors = [],
    rows = [];
  await context.addInitScript(() => {
    const Native = window.AudioContext;
    window.activeKits = [];
    window.AudioContext = class extends Native {
      constructor(...args) {
        super(...args);
        window.activeKits.push(this);
      }
    };
  });
  context.on("page", (p) => {
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
  });
  const artists = (await import("./src/lib/encore/sites.ts")).sites.slice(0, 50);
  let n = 0;
  const hashes = new Set();
  async function worker() {
    const p = await context.newPage();
    p.setDefaultTimeout(15000);
    while (n < 50) {
      const id = n++,
        s = artists[id];
      const [width, height] = [
        [390, 844],
        [768, 1024],
        [1440, 900],
      ][id % 3];
      await p.setViewportSize({ width, height });
      await p.goto(base + "?site=" + s.slug);
      await p.locator("a.go").click();
      await p.waitForFunction(
        () => document.querySelector(".instrument").getBoundingClientRect().top < 200,
      );
      const pads = p.locator(".lane button");
      assert.equal(await pads.count(), 24);
      const read = () =>
        pads.evaluateAll((buttons) =>
          buttons.map((x) => (x.getAttribute("aria-pressed") === "true" ? 1 : 0)).join(""),
        );
      const initial = await read();
      const exporting = p.waitForEvent("download");
      await p.getByRole("button", { name: "WAV ↓" }).click();
      const wav = fs.readFileSync(await (await exporting).path());
      fs.writeFileSync("audit/volume2/wav/" + s.slug + ".wav", wav);
      assert.equal(wav.toString("ascii", 0, 4), "RIFF");
      const hash = crypto.createHash("sha256").update(wav).digest("hex");
      hashes.add(hash);
      let peak = 0;
      for (let pos = 44; pos < wav.length; pos += 2)
        peak = Math.max(peak, Math.abs(wav.readInt16LE(pos)));
      assert(peak > 100 && peak < 32767);
      await pads.first().click();
      assert.notEqual(await read(), initial);
      const tempo = p.getByLabel("Tempo"),
        originalBpm = Number(await tempo.inputValue());
      assert.equal(wav.length, 44 + 2 * Math.round((44100 * 240) / originalBpm));
      await tempo.focus();
      await tempo.press("ArrowRight");
      assert.equal(Number(await tempo.inputValue()), originalBpm + 1);
      await p.locator(".play").click();
      await p.waitForFunction(
        () =>
          window.activeKits.at(-1)?.state === "running" &&
          document.querySelectorAll(".lane button.hit").length === 3,
      );
      if (id === 0 || id === 2) await p.screenshot({ path: "audit/volume2/kit" + width + ".jpg" });
      await p.getByRole("button", { name: "Reset" }).click();
      assert.equal(await read(), initial);
      assert.equal(Number(await tempo.inputValue()), originalBpm);
      await p.locator(".play").click();
      await p.waitForFunction(
        () => window.activeKits.length === 2 && window.activeKits[1].state === "running",
      );
      await p.locator("[data-story]").first().click();
      await p.waitForSelector("[data-back]");
      await p.waitForFunction(
        () =>
          window.activeKits.length === 2 && window.activeKits.every((a) => a.state === "closed"),
      );
      rows.push({
        site: s.slug,
        width,
        initial,
        originalBpm,
        hash,
        peak,
        bytes: wav.length,
        contextsClosed: 2,
      });
    }
    await p.close();
  }
  await Promise.all([worker(), worker()]);
  console.log("Audio", rows.length, hashes.size, errors.slice(0, 2));
  assert.equal(hashes.size, 50);
  assert.equal(new Set(rows.map((r) => r.initial)).size, 50);
  const p = await context.newPage();
  p.setDefaultTimeout(14000);
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(base + "?studio=pulse");
    await p.waitForSelector(".poster img");
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    await p.screenshot({ path: "audit/volume2/studio" + width + ".jpg" });
  }
  await p.getByLabel("Artist name").fill("Hana Sun");
  await p.getByLabel("Home city").fill("Lisbon");
  await p.getByLabel("Biography").fill("Test profile for a touring musician.");
  await p.getByLabel("Starting tempo").fill("109");
  await p.getByLabel("Optional cover").setInputFiles("static/media/brush/0.jpg");
  await p.waitForSelector('.preview img[src^="data:"]');
  await p.getByRole("button", { name: "+ Add an artist link" }).click();
  await p.getByLabel("Link name").fill("Booking");
  await p.getByLabel("Website").fill("https://example.org/");
  const file = p.waitForEvent("download");
  await p.getByRole("button", { name: "Export profiles" }).click();
  const exported = JSON.parse(fs.readFileSync(await (await file).path()));
  assert.equal(Object.keys(exported).length, 5);
  assert.equal(exported.pulse.name, "Hana Sun");
  await p.getByRole("button", { name: "Save & open" }).click();
  await p.waitForSelector("[data-gl]");
  assert.equal(
    await p
      .locator("h1")
      .innerText()
      .then((t) => t.replace(/\s/g, "").toLowerCase()),
    "hanasun",
  );
  await p.locator("[data-story]").click();
  await p.waitForSelector("[data-back]");
  assert.equal(
    await p.getByRole("link", { name: "Booking" }).getAttribute("href"),
    "https://example.org/",
  );
  await p.goto(base + "?group=pulse");
  await p.waitForSelector(".grid");
  assert.equal(await p.locator(".grid h2").filter({ hasText: "Hana Sun" }).count(), 10);
  await p.goto(base + "?studio=pulse");
  await p.getByRole("button", { name: "Load original" }).click();
  await p.getByRole("button", { name: "Save & open" }).click();
  await p.waitForSelector("[data-gl]");
  assert.match((await p.locator("h1").textContent()).replace(/\s/g, ""), /IdaVale/i);
  fs.writeFileSync(
    "audit/volume2/music.json",
    JSON.stringify({ rows, errors, editRoundTrip: true }, null, 2),
  );
  console.log("Profile checks", errors.slice(0, 3));
  assert.equal(errors.length, 0);
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
