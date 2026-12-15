const fs = require("node:fs"),
  crypto = require("node:crypto"),
  { chromium } = require("playwright-core");
const out = "audit/folio",
  origin = "http://127.0.0.1:4329/";
const rows = require("./audit/folio/dist/editions.json");
(async () => {
  const browser = await chromium.launch();
  const records = [];
  try {
    let n = 0;
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        const p = await browser.newPage();
        await p.goto(origin + "probe.html");
        await p.evaluate(async () => {
          const { draw } = await import("/after/art.js");
          await document.fonts.load("900 16px Archivo");
          const canvas = document.createElement("canvas"),
            c = canvas.getContext("2d", { willReadFrequently: true });
          const small = document.createElement("canvas"),
            ctx = small.getContext("2d", { willReadFrequently: true });
          window.render = (s) => {
            const data = [];
            for (const [w, h] of [
              [390, 844],
              [768, 1024],
              [1440, 900],
            ]) {
              canvas.width = w;
              canvas.height = h;
              small.width = 112;
              small.height = Math.round((h / w) * 112);
              const shot = (t, a, j) => {
                draw(c, s, w, h, t, a, j);
                ctx.drawImage(canvas, 0, 0, small.width, small.height);
                return ctx.getImageData(0, 0, small.width, small.height).data;
              };
              function diff(A, B) {
                let sum = 0;
                for (let i = 0; i < A.length; i++) sum += Math.abs(A[i] - B[i]);
                return Math.round((10000 * sum) / (A.length * 0.75)) / 10000;
              }
              const first = shot(2, s.a / 100, 0),
                second = shot(2.6, s.a / 100, 0),
                edited = shot(2, 1, 0);
              const range = [];
              for (let j = 0; j < 3; j++) {
                const A = shot((s.seconds * (j + 0.36)) / 3, s.a / 100, j);
                let min = 765,
                  max = 0;
                for (let i = 0; i < A.length; i += 4) {
                  let r = A[i] + A[i + 1] + A[i + 2];
                  min = Math.min(min, r);
                  max = Math.max(max, r);
                }
                range.push(max - min);
              }
              data.push({ w, motion: diff(first, second), control: diff(first, edited), range });
            }
            canvas.width = 640;
            canvas.height = 400;
            draw(c, s, 640, 400, 1.5 + s.v * 0.13, s.a / 100, 0);
            return { id: s.id, data, img: canvas.toDataURL("image/jpeg", 0.87).split(",")[1] };
          };
        });
        while (n < rows.length) {
          const s = rows[n++];
          const result = await p.evaluate((s) => window.render(s), s);
          const image = Buffer.from(result.img, "base64");
          delete result.img;
          fs.writeFileSync(out + "/dist" + s.img, image);
          result.sha = crypto.createHash("sha256").update(image).digest("hex");
          records.push(result);
        }
      }),
    );
  } finally {
    await browser.close();
  }
  fs.writeFileSync(out + "/render.json", JSON.stringify(records));
  const flagged = records.filter((r) =>
    r.data.some((d) => !d.control || !d.motion || d.range.includes(0)),
  );
  console.log(
    "render",
    records.length,
    "distinct",
    new Set(records.map((r) => r.sha)).size,
    "flagged",
    flagged.length,
    flagged.slice(0, 14).map((r) => r.id),
  );
})();
