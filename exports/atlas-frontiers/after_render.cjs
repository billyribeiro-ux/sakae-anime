const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  crypto = require("node:crypto");
const root = "audit/after/dist",
  workers = Number(process.env.JOBS || 6);
const all = JSON.parse(fs.readFileSync(root + "/catalog.json"));
const rows = all.filter(
  (p) => !process.env.ONLY || process.env.ONLY.split(",").includes(String(p[2])),
);
rows.sort((a, b) => a[6] - b[6]);
(async () => {
  const b = await chromium.launch();
  try {
    let cursor = 0;
    const records = [];
    await Promise.all(
      Array.from({ length: workers }, async () => {
        const page = await b.newPage();
        await page.goto("http://127.0.0.1:4328/probe.html");
        await page.evaluate(async () => {
          const api = await import("/after/score.js");
          const el = document.createElement("canvas"),
            ctx = el.getContext("2d", { willReadFrequently: true });
          const thumb = document.createElement("canvas"),
            small = thumb.getContext("2d", { willReadFrequently: true });
          const render = (s, w, h, t, width, full = true) => {
            el.width = full ? w : width;
            el.height = full ? h : Math.round((h * width) / w);
            ctx.scale(el.width / w, el.height / h);
            api.paint(ctx, api.frame(s, t, w, h));
            thumb.width = width;
            thumb.height = Math.round((h * width) / w);
            small.drawImage(el, 0, 0, thumb.width, thumb.height);
            return small.getImageData(0, 0, thumb.width, thumb.height).data;
          };
          window.check = ([id]) => {
            const s = api.record(id);
            const data = [];
            const dims = [
              [390, 844],
              [768, 1024],
              [1440, 900],
            ];
            for (let j = 0; j < 3; j++) {
              const [w, h] = dims[j],
                t = s.times[0] * 0.25,
                sz = [68, 95, 160][j];
              const A = render(s, w, h, t, sz);
              const B = render(s, w, h, t + 0.48, sz);
              let d = 0,
                min = 765,
                max = 0;
              for (let k = 0; k < A.length; k += 4) {
                d +=
                  Math.abs(A[k] - B[k]) +
                  Math.abs(A[k + 1] - B[k + 1]) +
                  Math.abs(A[k + 2] - B[k + 2]);
                const Y = A[k] + A[k + 1] + A[k + 2];
                min = Math.min(min, Y);
                max = Math.max(max, Y);
              }
              data.push([max - min, Math.round((10000 * d) / (A.length * 0.75)) / 10000]);
            }
            let t = 0,
              shots = 0;
            for (const sec of s.times) {
              const pix = render(s, 640, 400, t + sec * 0.55, 116, false);
              let mx = 0,
                mn = 765;
              for (let i = 0; i < pix.length; i += 4) {
                let v = pix[i] + pix[i + 1] + pix[i + 2];
                mx = Math.max(mx, v);
                mn = Math.min(mn, v);
              }
              if (mx - mn > 0) shots++;
              t += sec;
            }
            render(s, 1440, 900, s.times[0] * 0.25, s.site ? 640 : 320, false);
            return {
              id,
              data,
              shots,
              expected: s.times.length,
              image: el.toDataURL("image/jpeg", 0.83).split(",")[1],
            };
          };
        });
        while (cursor < rows.length) {
          const start = cursor;
          cursor += 12;
          const group = rows.slice(start, start + 12);
          const results = await page.evaluate(
            (r) =>
              r.map((row) => {
                try {
                  return window.check(row);
                } catch (e) {
                  return { id: row[0], error: e.stack };
                }
              }),
            group,
          );
          for (const row of results) {
            if (row.error) {
              console.error(row);
              throw Error(row.id);
            }
            const jpg = Buffer.from(row.image, "base64");
            delete row.image;
            row.hash = crypto.createHash("sha256").update(jpg).digest("hex");
            fs.writeFileSync(root + "/thumb/" + row.id + ".jpg", jpg);
            records.push(row);
          }
          if (start % 600 === 0) console.log(start, Date.now());
        }
      }),
    );
    fs.writeFileSync(
      "audit/after/render" + (process.env.ONLY || "") + ".json",
      JSON.stringify(records),
    );
    console.log(
      "renders",
      records.length,
      "unique",
      new Set(records.map((r) => r.hash)).size,
      "check",
      records.filter((r) => r.data.some(([v, d]) => !v || !d)).length,
    );
  } finally {
    await b.close();
  }
})();
