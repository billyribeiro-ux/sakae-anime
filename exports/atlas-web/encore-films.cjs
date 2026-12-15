const { chromium } = require("playwright-core"),
  { spawn } = require("node:child_process"),
  { once } = require("node:events");
const groups = require("node:fs")
  .readFileSync("directions.txt", "utf8")
  .trim()
  .split("\n")
  .map((l) => l.split(" ")[0]);
function frame(id, i) {
  const c = (window.canvas ??= document.createElement("canvas"));
  c.width = 960;
  c.height = 540;
  const ctx = c.getContext("2d"),
    tau = Math.PI * 2,
    t = (i * tau) / 96,
    { cos, sin, pow } = Math;
  const [ink, base, accent] = [
    "121113 ece5d8 ff491b",
    "ede7d8 16152b bc4934",
    "080b37 e8eeff 4d93ff",
    "161918 efff00 b5a5ff",
    "f2a629 342015 fff5e2",
    "13372f f6dfa1 fc694c",
    "222124 eda4c8 fce5e1",
    "0a2443 6fecea f5f3ef",
    "edeff1 151515 ee3312",
    "381736 fdb8a6 dfbf65",
    "112251 bae3ff f0ec91",
    "51201a f7935c f8e8c8",
    "f1eeee 182620 719885",
    "190e14 dd2c2c e5c9af",
    "192e29 eedccb edb9bc",
    "0e161c 5dccff f1f7e7",
    "1c1247 f8ca65 ee6081",
  ][(id * 7) % 17]
    .split(" ")
    .map((x) => "#" + x);
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, 960, 540);
  ctx.translate(480, 270);
  const group = Math.floor(id / 14),
    m = group + 2;
  const each = (n, fn) => {
    for (let j = 0; j < n; j++) {
      ctx.save();
      ctx.strokeStyle = ctx.fillStyle = j % m ? base : accent;
      ctx.lineWidth = 2.5;
      fn(j, j / n);
      ctx.restore();
    }
  };
  const oval = (x, y, a, b, r = 0, solid = false) => {
    ctx.beginPath();
    ctx.ellipse(x, y, a, b, r, 0, tau);
    if (solid) ctx.fill();
    else ctx.stroke();
  };
  const bar = (x, y, w, h) => ctx.fillRect(x, y, w, h);
  const trace = (fn) => {
    ctx.beginPath();
    for (let n = 0; n <= 180; n++) ctx.lineTo(...fn(n / 180));
    ctx.stroke();
  };
  switch (id % 14) {
    case 0:
      each(15 + m, (j, u) => {
        const r = 40 + u * 170;
        ctx.rotate(t + u * m);
        oval(0, 0, r, r * (0.86 + 0.125 * cos(t * m - u * tau)), 0);
        oval(0, r, 4, 4, 0, true);
      });
      break;
    case 1:
      each(36, (j, u) => {
        ctx.rotate(t + u * tau);
        ctx.translate(54 + 48 * sin(m * u * tau - t), 0);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 152, 0.06, 0.83 + 0.22 * cos(2 * t + u * tau));
        ctx.stroke();
      });
      break;
    case 2:
      each(22, (j, u) => {
        let x = (u - 0.5) * 780;
        let y = cos(u * tau * m + t) * 80;
        for (let l = 0; l < 13; l++) bar(x, y - 108 + l * 18, 27, 11 + 4 * cos(l * 0.6 - t));
      });
      break;
    case 3:
      each(18, (j, u) => {
        ctx.rotate(tau * u);
        ctx.scale(0.9 + 0.1 * sin(t * m + j), 1);
        ctx.transform(1, 0.22 * sin(t + u * tau), 0, 1, 0, 0);
        bar(22, 0, 108 + 100 * pow(cos(t + u * m * tau), 4), 12);
      });
      break;
    case 4:
      each(6 + m, (j, u) => {
        ctx.rotate(t + u * tau);
        oval(117 + 18 * sin(t * m), 0, 86, 28 + 16 * sin(t + u * tau), 0.7, true);
        ctx.fillStyle = ink;
        oval(117 + 18 * sin(t * m), 0, 68, 10 + 6 * sin(t + u * tau), 0.7, true);
      });
      break;
    case 5:
      each(54, (j, u) => {
        ctx.rotate(-0.52);
        ctx.translate((u - 0.5) * 810, 0);
        ctx.scale(1, 0.6 + 0.34 * sin(t + u * m));
        ctx.rotate(0.15 * cos(t + u * 5));
        bar(-6, -176, 12, 352);
      });
      break;
    case 6:
      each(35, (j, u) =>
        trace((v) => [
          (v - 0.5) * 1040,
          136 * sin(v * tau + t + u * 2) + 44 * sin(m * tau * v - t + u * 5) + 92 * (u - 0.5),
        ]),
      );
      break;
    case 7:
      each(9, (j, u) => {
        ctx.translate((u - 0.44) * 90, cos(t + u * m) * 100);
        ctx.rotate(t * (j % 2 ? -1 : 1));
        ctx.lineWidth = 12;
        ctx.strokeRect(-68, -68, 136, 136);
        bar(-23, -23, 46, 46);
      });
      break;
    case 8:
      each(22, (j, u) => {
        ctx.rotate(u * tau);
        ctx.translate(94, 0);
        ctx.rotate(t * m + u * tau);
        oval(0, 0, 126, 14 + 8 * sin(t + u * tau), 0);
      });
      break;
    case 9:
      each(18, (j, u) => {
        ctx.rotate(u * 0.07 + t);
        trace((v) => {
          let r = 152 + 56 * sin(v * tau * (m + 1) + u * 4 + t * 2);
          return [r * cos(v * tau), r * sin(v * tau)];
        });
      });
      break;
    case 10:
      each(19, (j, u) => {
        ctx.rotate(u * tau);
        ctx.translate(76, 0);
        ctx.rotate(sin(t + m * tau * u) * 0.9);
        for (let n = 0; n < 6; n++) bar(n * 24, -5, 16, 10);
      });
      break;
    case 11:
      each(28, (j, u) => {
        ctx.rotate(0.4);
        let z = 0.2 + ((u + t / tau) % 1) ** 2;
        ctx.scale(z, z);
        ctx.translate(cos(u * tau * m) * 38, 0);
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(-324, -180, 648, 360, m * 22);
        ctx.stroke();
      });
      break;
    case 12:
      each(35, (j, u) => {
        ctx.rotate(t + u * tau);
        ctx.translate(0, 114);
        ctx.rotate(u * m * tau - t);
        ctx.lineWidth = 5;
        ctx.strokeRect(-38, -80, 76, 160);
      });
      break;
    case 13:
      each(23, (j, u) => {
        ctx.translate((u - 0.48) * 820, 0);
        for (let n = 0; n < 11; n++) {
          let z = sin(t * m + n * 0.53 + u * 6);
          oval(0, (n - 5) * 36, 13, 4 + 9 * Math.abs(z), z * 2, true);
        }
      });
  }
  return c.toDataURL("image/jpeg", 0.96).split(",")[1];
}
(async () => {
  const b = await chromium.launch();
  let n = 0;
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
