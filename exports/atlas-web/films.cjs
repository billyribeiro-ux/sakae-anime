const { chromium } = require("playwright-core"),
  { spawn } = require("node:child_process"),
  { once } = require("node:events");
const groups =
  "racing alpine coast canopy desert polar architecture interiors horology mobility optics sound dining flora city flight".split(
    " ",
  );
function frame(id, i) {
  const c = (window.sheet ??= document.createElement("canvas"));
  c.width = 1152;
  c.height = 648;
  const ctx = c.getContext("2d"),
    tau = 2 * Math.PI,
    t = (i * tau) / 120,
    { sin, cos } = Math;
  const [ink, base, pop] =
    "0d0c18 fcf9ee ff3c12/172b3b e6e7d9 a2cfe2/063f81 fdd97a f3f3ea/103931 c4e3a5 6ba391/5e281e f5d096 e06b3f/091d37 69e6ee ebf6fb/ebe4d3 2a2622 f03b23/53231e d58a5b f7dec8/151513 ecdbad d86837/0e1b2c bbc6d1 f75327/161422 e0dafc 8494ff/191231 f793d3 eaed6b/632517 ffd08d fff8dd/20382e ff936d fddfd2/ed4928 191923 f7e4ca/172e65 f5ede0 759cf7"
      .split("/")
      [id].split(" ")
      .map((v) => "#" + v);
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.translate(576, 324);
  const loop = (n, cb) => {
    for (let k = 0; k < n; k++) {
      ctx.save();
      ctx.strokeStyle = ctx.fillStyle = k % 7 === 0 ? pop : base;
      ctx.lineWidth = 2;
      cb(k, k / n);
      ctx.restore();
    }
  };
  const ellipse = (x, y, a, b, r, fill = false) => {
    ctx.beginPath();
    ctx.ellipse(x, y, a, b, r, 0, tau);
    if (fill) ctx.fill();
    else ctx.stroke();
  };
  const line = (x, y, a, b) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(a, b);
    ctx.stroke();
  };
  const rect = (...args) => ctx.fillRect(...args);
  switch (id) {
    case 0:
      ctx.transform(1, 0, -0.48, 1, 0, 0);
      loop(76, (k, v) => {
        let x = (((v + t / tau) * 950) % 950) - 475;
        let h = 65 + 145 * Math.pow(cos(x / 300), 6);
        ctx.fillStyle = k % 19 < 9 ? pop : base;
        rect(x, -h, 8, h * 2);
      });
      break;
    case 1:
      loop(42, (k, v) => {
        ctx.beginPath();
        for (let x = -660; x < 660; x += 6) {
          ctx.lineTo(
            x,
            50 +
              v * 250 -
              250 * Math.exp((-x * x) / 60000) +
              40 * sin(t + x / 95 + v * 3) +
              25 * cos(x / 46 + t * 2 + v * 6) +
              5 * cos(x / 9 + t),
          );
        }
        ctx.stroke();
      });
      break;
    case 2:
      loop(38, (k, v) => {
        ctx.lineWidth = 7;
        ctx.beginPath();
        for (let x = -580; x < 590; x += 6)
          ctx.lineTo(
            x,
            (v - 0.5) * 400 + 48 * sin(x / 100 - t + v * 4) + 24 * cos(2 * t + x / 70 + v * 5),
          );
        ctx.stroke();
      });
      break;
    case 3:
      loop(84, (k, v) => {
        ctx.rotate(k * 2.4 + t);
        ctx.translate(30 + v * 245, 0);
        ellipse(0, 0, 20 + v * 48, 6 + v * 7, 0.7 + 0.4 * sin(v * 8 + t), true);
      });
      break;
    case 4:
      ellipse(0, -128 + 24 * sin(t), 104, 104, 0, true);
      loop(32, (k, v) => {
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let x = -580; x < 600; x += 6)
          ctx.lineTo(x, 30 + v * 280 + sin(t + x / 190 + v * 5) * 80);
        ctx.stroke();
      });
      break;
    case 5:
      loop(240, (k, v) => {
        let h = sin(t + v * 5) * 75 + cos(t * 2 - v * 17) * 35;
        ctx.globalAlpha = 0.5 + 0.49 * cos(v * 6 + t);
        ctx.lineWidth = 3;
        line(v * 1152 - 576, h - 130, v * 1152 - 550, h + 60 + cos(v * 8 + t) * 65);
      });
      break;
    case 6:
      loop(60, (k, v) => {
        ctx.rotate(t + v * 1.4);
        ctx.scale(v * 1.85 + 0.2, v * 1.85 + 0.2);
        ctx.strokeRect(-150, -150, 300, 300);
      });
      break;
    case 7:
      loop(32, (k, v) => {
        ctx.translate((v - 0.5) * 780, 0);
        ctx.transform(1, 0, 0.12 * sin(t + v * 8), 1, 0, 0);
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(0, -45 + 70 * sin(v * 6 + t), 92, Math.PI, 2 * Math.PI);
        ctx.lineTo(92, 260);
        ctx.stroke();
      });
      break;
    case 8:
      loop(5, (j) => {
        ctx.rotate(t * (j % 2 ? 1 : -1));
        loop(96, (k, v) => {
          ctx.rotate(v * tau);
          ctx.lineWidth = k % 8 ? 2 : 6;
          line(55 + j * 50, 0, (k % 8 ? 72 : 91) + j * 50, 0);
        });
      });
      break;
    case 9:
      loop(44, (k, v) => {
        let z = (v + t / tau) % 1;
        ctx.translate(152 * sin(t + z * 3), 0);
        ctx.scale(0.12 + 3 * z * z, 0.12 + 3 * z * z);
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(-250, -124, 500, 248, 52);
        ctx.stroke();
      });
      break;
    case 10:
      loop(72, (k, v) =>
        ellipse(90 * cos(t + v * 4), 0, 250, 125 + 100 * cos(t + v * 3), v * Math.PI + t),
      );
      break;
    case 11:
      loop(94, (k, v) => {
        let h = 18 + 182 * Math.abs(sin(v * 15 + t) * cos(v * 7 - t) + 0.18 * sin(80 * v + 3 * t));
        rect((v - 0.5) * 980, -h, 7, h * 2);
      });
      break;
    case 12:
      loop(16, (k, v) => {
        ctx.rotate(t + v * tau);
        ellipse(0, 168, 36 + 16 * cos(t * 2), 84, 0.45, true);
        ctx.fillStyle = ink;
        ellipse(0, 168, 12, 66, 0.45, true);
      });
      break;
    case 13:
      loop(6, (j, u) => {
        ctx.rotate(t * (j % 2 ? 1 : -1) + u);
        loop(12, (k, v) => {
          ctx.rotate(tau * v);
          ellipse(0, 54 + j * 20, 18 + 5 * sin(t + j), 49 + j * 16, 0);
        });
      });
      break;
    case 14:
      loop(48, (k, v) => {
        let h = 90 + 200 * Math.abs(cos(v * 18 + t)) * (0.65 + 0.35 * sin(t + v * 8));
        rect(v * 960 - 480, 165 - h, 16, h);
        ctx.fillStyle = ink;
        for (let y = 160; y > 170 - h; y -= 12) rect(v * 960 - 477, y, 10, 4);
      });
      break;
    case 15:
      loop(51, (k, v) => {
        ctx.rotate(-0.4);
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = -700; x <= 700; x += 8)
          ctx.lineTo(x, (v - 0.5) * 210 + sin(x / 270 + t) * 90 + 90 * sin(x / 170 + v * 4 - t));
        ctx.stroke();
      });
  }
  return c.toDataURL("image/jpeg", 0.97).split(",")[1];
}
(async () => {
  const b = await chromium.launch();
  let n = 0;
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const p = await b.newPage();
      await p.addScriptTag({ content: "window.draw=" + frame.toString() });
      while (n < 16) {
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
              "23",
              "-b:v",
              "0",
              "-deadline",
              "realtime",
              "-cpu-used",
              "5",
              "-threads",
              "3",
              "static/motion/" + groups[id] + ".webm",
            ],
            { stdio: ["pipe", "inherit", "inherit"] },
          );
        for (let i = 0; i < 120; i++) {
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
