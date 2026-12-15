const { chromium } = require("playwright-core");
const fs = require("node:fs");
const path = "audit/flagship/dist/comparison",
  phase = process.argv[2];
fs.mkdirSync(path, { recursive: true });
(async () => {
  const b = await chromium.launch({
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-proxy-server"],
  });
  try {
    const p = await b.newPage({ deviceScaleFactor: 0.66, reducedMotion: "no-preference" });
    const result = {};
    for (const id of [
      "MOT-01",
      "MUS-01",
      "FIN-01",
      "ARC-01",
      "FAS-01",
      "GAM-01",
      "JEW-01",
      "AER-01",
      "ART-01",
      "SUS-01",
    ]) {
      const mobile = ["MUS-01", "AER-01", "FAS-01"].includes(id);
      await p.setViewportSize(mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 });
      await p.goto("http://127.0.0.1:4330/sites/" + id + ".html");
      await p.waitForSelector(".lens[data-gl=ready]");
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map((i) => i.decode()));
        await Promise.all(
          document
            .getAnimations()
            .filter((a) => a.animationName === "arrive")
            .map((a) => a.finished),
        );
      });
      result[id] = [];
      for (const i of [0, 0.28, 0.64, 1.02]) {
        await p.evaluate(async (f) => {
          window.scrollTo(0, innerHeight * f);
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r))),
          );
        }, i);
        result[id].push(
          await p.evaluate(() => {
            const h = document.querySelector(".hero"),
              heading = h.querySelector("h1");
            return {
              y: scrollY,
              top: h.getBoundingClientRect().top,
              title: heading.getBoundingClientRect().top,
              film: document.querySelector("video").currentTime,
            };
          }),
        );
        await p.screenshot({ path: path + "/" + phase + "-" + id + "-" + i + ".jpg", quality: 85 });
      }
      console.log(
        phase,
        id,
        result[id].map((d) => Math.round(d.top)),
      );
    }
    fs.writeFileSync(path + "/" + phase + ".json", JSON.stringify(result));
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
