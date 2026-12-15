const { chromium } = require("playwright-core"),
  { once } = require("node:events"),
  { spawn } = require("node:child_process");
const groups = require("node:fs")
  .readFileSync("subjects.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.split(" ")[0]);
function frame(id, i) {
  const c = (window.art ??= document.createElement("canvas"));
  c.width = 960;
  c.height = 540;
  const ctx = c.getContext("2d"),
    { sin, cos, PI, pow } = Math,
    tau = PI * 2,
    t = (i * tau) / 96,
    m = (id % 6) + 2;
  const [bg, fg, hi] = [
    "151217 ff5727 f1eadd",
    "0c1032 a9caff ffec9a",
    "142521 e9dfac 86b7b8",
    "321920 f5cb90 f6f1ea",
    "e4e3d8 242428 ff4611",
    "182e21 d6ee8a f8af86",
    "12131f ffa6cd 9ff4e1",
    "181514 e0e9ff f64029",
    "0a2324 bce6c4 ffa94c",
    "f9e9bf 211e3a ff3321",
  ][Math.floor(id / 6)]
    .split(" ")
    .map((x) => "#" + x);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 960, 540);
  ctx.translate(480, 270);
  function each(n, fn) {
    for (let j = 0; j < n; j++) {
      ctx.save();
      ctx.strokeStyle = ctx.fillStyle = j % m ? fg : hi;
      ctx.lineWidth = 2;
      fn(j, j / n);
      ctx.restore();
    }
  }
  function stroke(fn, n = 160) {
    ctx.beginPath();
    for (let j = 0; j <= n; j++) ctx.lineTo(...fn(j / n));
    ctx.stroke();
  }
  function dot(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
  }
  switch (Math.floor(id / 6)) {
    case 8:
      ctx.rotate(0.09 * sin(t));
      each(46, (j, u) => {
        const r = 38 + u * 414;
        ctx.lineWidth = j % 5 === 0 ? 1.9 : 0.6;
        stroke((v) => {
          const a = v * tau,
            d =
              r +
              sin(3 * a + t + u * 6) * 26 +
              cos(m * a - t * 2 + u * 9) * 14 +
              sin(11 * a + u * 5) * 6;
          return [1.35 * cos(a) * d + cos(t) * 43, sin(a) * d * 0.87 + sin(2 * t + u) * 14];
        }, 260);
      });
      each(6, (j, u) => {
        const a = u * tau + t;
        ctx.translate(300 * cos(a), 161 * sin(a));
        dot(0, 0, 4);
        ctx.beginPath();
        ctx.arc(0, 0, 14 + 3 * sin(t * 3), 0, tau);
        ctx.stroke();
      });
      break;
    case 9:
      ctx.rotate(-0.28);
      each(44 * 30, (j) => {
        const x = (j % 44) - 22,
          y = Math.floor(j / 44) - 15;
        const a = Math.hypot(x + 6 * cos(t), y + 4 * sin(2 * t)) * 0.45 - t * 2;
        const w = (0.5 + 0.5 * cos(a + 0.8 * sin(x * 0.26 + y * 0.17 * m + t))) * 11 + 1;
        ctx.translate(x * 26, y * 27);
        ctx.rotate(a * 0.5);
        if (id % 3 === 0) ctx.fillRect(-w, -w, w * 2, w * 2);
        else if (id % 3 === 1) dot(0, 0, w);
        else {
          ctx.lineWidth = 4;
          ctx.strokeRect(-w, -w, w * 2, w * 2);
        }
      });
      break;
    case 0:
      ctx.transform(1, 0, -0.35, 1, 0, 0);
      each(36, (j, u) => {
        const z = 1 + cos(t - u * tau) * 0.5;
        const x = (((u + t / tau) % 1) - 0.5) * 1280;
        ctx.fillRect(x, -110 * z, 6 + m, 220 * z);
        ctx.fillRect(x, 158 * z, 6 + m, 3 * m);
        ctx.fillRect(x, -158 * z, 6 + m, 3 * m);
      });
      break;
    case 1:
      each(1250, (j, u) => {
        const a = j * 2.39996 + t,
          r = 228 * Math.sqrt(u),
          h = 0.64 + 0.34 * cos(a * m + t + u * 12);
        dot(r * cos(a) * 1.5, r * sin(a) * h, 1.4 + 1.8 * h);
      });
      break;
    case 2:
      each(33, (j, u) => {
        ctx.lineWidth = 3;
        stroke((v) => [
          v * 1000 - 500,
          (u - 0.45) * 310 +
            32 * sin(t + v * m + u * 3) +
            cos(t - v * 12) * 25 -
            82 * Math.exp(-pow((v - 0.5) * 6, 2)) +
            18 * sin(v * 35 + u * 5 + t),
        ]);
      });
      break;
    case 3:
      each(31, (j, u) => {
        ctx.rotate(u * tau + t);
        ctx.translate(132, 0);
        ctx.rotate(u * tau * m * 0.5 + t);
        ctx.beginPath();
        ctx.roundRect(-92, -19, 184, 38, 17);
        ctx.stroke();
      });
      break;
    case 4:
      each(11, (j, u) => {
        ctx.translate((u - 0.455) * 845, 0);
        ctx.transform(1, sin(t + u * m) * 0.72, 0, 1, 0, cos(t - u * m) * 67);
        for (let k = 0; k < 6; k++)
          ctx.fillRect(-33, k * 49 - 147, 66, 7 + 32 * (0.5 + 0.5 * sin(u * m + t * 2 + k * 0.4)));
      });
      break;
    case 5:
      each(4 * m, (j, u) => {
        ctx.rotate(u * tau + t);
        ctx.translate(0, 79 + 35 * cos(t * 2 + m * u * tau));
        ctx.beginPath();
        ctx.ellipse(0, 0, 28, 114, 0.45 * sin(t + u * tau * m), 0, tau);
        ctx.stroke();
        dot(0, 93, 5);
      });
      break;
    case 6:
      each(21, (j, u) => {
        let d = (u + t / tau) % 1;
        ctx.scale(0.12 + 2 * d * d, 0.12 + 2 * d * d);
        ctx.rotate(0.28 * sin(d * tau * m * 0.5));
        ctx.translate(sin(d * tau) * 110, 0);
        ctx.strokeRect(-256, -145, 512, 290);
      });
      break;
    case 7:
      each(84, (j, u) => {
        let h =
          16 +
          92 * (1 + sin(u * m * 4 - t + sin(t * 2 + u * 13))) * (0.7 + 0.3 * cos(t * 4 + u * 45));
        ctx.fillRect((u - 0.5) * 872, -h, 6, h * 2);
        dot((u - 0.5) * 872 + 3, -h - 20, 3);
      });
      break;
  }
  return c.toDataURL("image/jpeg", 0.96).split(",")[1];
}
(async () => {
  const b = await chromium.launch();
  let n = Number(process.env.START || 0);
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const p = await b.newPage();
      await p.addScriptTag({ content: "window.draw=" + frame.toString() });
      while (n < groups.length) {
        const id = n++,
          proc = spawn(
            "ffmpeg",
            [
              "-loglevel",
              "error",
              "-y",
              "-f",
              "image2pipe",
              "-framerate",
              "24",
              "-vcodec",
              "mjpeg",
              "-i",
              "pipe:0",
              "-an",
              "-pix_fmt",
              "yuv420p",
              "-c:v",
              "libvpx-vp9",
              "-crf",
              "30",
              "-b:v",
              "0",
              "-deadline",
              "realtime",
              "-cpu-used",
              "6",
              "-threads",
              "3",
              "static/motion/" + groups[id] + ".webm",
            ],
            { stdio: ["pipe", "inherit", "inherit"] },
          );
        for (let i = 0; i < 96; i++) {
          const img = await p.evaluate(([a, b]) => window.draw(a, b), [id, i]);
          if (!proc.stdin.write(Buffer.from(img, "base64"))) await once(proc.stdin, "drain");
        }
        proc.stdin.end();
        const [code] = await once(proc, "close");
        if (code) throw Error(groups[id]);
        console.log(groups[id]);
      }
    }),
  );
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
