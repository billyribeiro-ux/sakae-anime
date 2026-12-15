import type { Score } from "./record";
export function paint(c: CanvasRenderingContext2D, s: Score, i = 0) {
  const row = s.series[i],
    m = s.mode;
  let seed = s.seed + i * 177;
  const r = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const [bg, ink, tone, pop, gold] = s.pal;
  const tau = Math.PI * 2;
  function disk(x: number, y: number, rx: number, ry: number, a: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, a, 0, tau);
    c.fill();
  }
  function line(x: number, y: number, X: number, Y: number, w: number, color: string) {
    c.beginPath();
    c.strokeStyle = color;
    c.lineWidth = w;
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }
  function path(d: string, color: string, stroke = ink) {
    const p = new Path2D(d);
    c.fillStyle = color;
    c.fill(p);
    c.strokeStyle = stroke;
    c.lineWidth = 1.1;
    c.stroke(p);
  }
  const a = row.y;
  c.save();
  if (m < 20) {
    c.translate(500, 500);
    c.rotate((r() - 0.5) * 0.62);
    if (m === 15) {
      // Alternating pinnae
      const bend = 240 * r() - 120;
      for (let j = 0; j < 2; j++) {
        for (let k = 0; k < 24; k++) {
          const t = k / 24,
            x = bend * Math.sin(t * 3);
          c.save();
          c.translate(x, 320 - 710 * t);
          c.scale(j === 0 ? 1 : -1, 1);
          c.rotate(-0.19 - 0.71 * t);
          const L = (80 + 265 * Math.sin(t * 3)) * (0.65 + 0.4 * a[k + j * 24]);
          c.scale(L / 250, 0.7 + 1.3 * r());
          path("M0 0Q130 -59 250 -15Q111 34 0 0", k % 4 === 0 ? tone : k % 3 === 0 ? gold : ink);
          line(0, 0, 230, -14, 1.5, bg);
          for (let x = 30; x < 190; x += 4) line(x, -x * 0.05, x + 20, -17 - r() * 12, 0.8, bg);
          c.restore();
        }
      }
      for (let j = 0; j < 100; j++)
        line(
          bend * Math.sin(j * 0.03),
          320 - 7.1 * j,
          bend * Math.sin((j + 1) * 0.03),
          320 - 7.1 * (j + 1),
          9 - 0.07 * j,
          ink,
        );
      line(0, 320, -40, 435, 8, ink);
    } else if (m === 16) {
      for (let k = 0; k < 17; k++) {
        c.save();
        c.translate((r() - 0.5) * 360, 215 + r() * 100);
        c.rotate((r() - 0.5) * 1.42);
        c.scale(0.4 + 1.3 * r(), 0.19 + 0.86 * a[k]);
        path("M-72 0V-570L-3 -740L73 -568V0Z", ink);
        path("M-72 0V-570L-4 -521V0Z", k % 2 ? pop : tone);
        path("M-72 -570L-3 -740L-4 -521Z", gold);
        path("M73 -568L-3 -740L-4 -521Z", bg);
        for (let y = 0; y < 480; y += 4) line(-72, -y - 40, -4, -y, r(), bg);
        c.restore();
      }
    } else if (m === 17) {
      const tip = 350 + 110 * r(),
        span = 140 + 200 * r();
      for (const sign of [1, -1]) {
        c.save();
        c.scale(sign, 1);
        path("M0 0 Q380 -45 300 213 Q165 410 69 271 Z", tone);
        path("M0 0 Q92 -320 " + tip + " -" + span + " Q424 -90 346 21 Q235 134 0 0", ink);
        for (let j = 0; j < 140; j++) {
          const t = j / 140;
          line(0, 0, tip - 145 * t, -span + (0.9 * span + 80) * t, 0.8, pop);
          line(30, 60, 245 * t + 53, 244 + 56 * Math.sin(t * 4), 1, bg);
        }
        for (let j = 0; j < 6; j++) {
          const x = 234 + 91 * Math.sin(j * 0.7),
            y = -193 + 43 * j;
          disk(x, y, 14 + 15 * a[j], 11, 0.9 - j * 0.25, gold);
          disk(x, y, 10, 5, 0.9 - j * 0.25, ink);
        }
        for (let j = 0; j < 450; j++) disk(134 + r() * 126, -r() * 126, r() * 3, r() * 2, 0, tone);
        for (let j = 0; j < 5; j++)
          disk(163, 182, 66 - j * 14, 63 - j * 14, 0.8, [ink, bg, pop, ink, gold][j]);
        c.strokeStyle = ink;
        c.lineWidth = 3;
        c.stroke(new Path2D("M0 -76Q77 -310 160 -265"));
        c.restore();
      }
      disk(0, 6, 22, 129, 0, ink);
      for (let k = 0; k < 12; k++) line(-15, -64 + k * 13, 15, -64 + k * 13, 2, pop);
      disk(0, -114, 26, 26, 0, ink);
    } else if (m === 18) {
      const slope = 0.11 + r() * 0.07;
      for (let j = 0; j < 1700; j++) {
        const t = (j - 1700) / 64;
        const x = Math.exp(slope * t) * 300;
        c.save();
        c.rotate(t + s.layout);
        c.translate(x, 0);
        disk(0, 0, x * 0.56, x * 0.24, -0.5, j % 23 < 5 ? ink : j % 23 < 9 ? gold : tone);
        disk(-x * 0.1, 0, x * 0.38, x * 0.23, -0.5, pop);
        disk(-x * 0.2, 0, x * 0.22, x * 0.21, -0.5, bg);
        c.restore();
      }
    } else {
      const count = 7 + Math.floor(r() * 23);
      const size = 1 + 1.8 * r();
      for (let k = 0; k < 3; k++) {
        for (let j = 0; j < count; j++) {
          c.save();
          c.rotate((tau * (j + a[j] * 0.43)) / count);
          c.scale(1 - k * 0.22, (1 - k * 0.19) * (1 - r() * 0.22));
          c.scale(size, 1);
          path("M0 0 C-167 -251 -65 -425 0 -386 C83 -470 111 -267 0 0", [pop, tone, gold][k]);
          for (let x = -54; x < 54; x += 4) line(0, -32, x, -300 - 57 * r(), 0.6, ink);
          c.restore();
        }
      }
      for (let j = 0; j < 440; j++)
        disk(
          Math.sqrt(j) * 4 * Math.cos(2.4 * j),
          Math.sqrt(j) * 4 * Math.sin(2.4 * j),
          5,
          5,
          0,
          j % 3 ? ink : bg,
        );
    }
  } else {
    c.scale(1, 1.5);
    c.fillStyle = [bg, tone, gold, pop, ink][i];
    c.fillRect(0, 0, 1000, 1000);
    const sun = r() * 610 + 180;
    disk(sun, 290, 128, 86, 0, i === 0 ? tone : bg);
    if (m === 20 || m === 22) {
      for (let j = 0; j < 14; j++) {
        c.beginPath();
        for (let x = 0; x <= 1000; x += 4) {
          const z =
            m === 20
              ? (a[Math.floor(x / 64) + j] + 0.35 * Math.sin(0.009 * x + j)) * 200
              : Math.sin(0.01 * x + j * 1.8) * 35;
          c.lineTo(x, 385 + j * 58 - z + r() * 5);
        }
        c.lineTo(1000, 1050);
        c.lineTo(0, 1050);
        c.closePath();
        c.fillStyle = [ink, gold, tone, pop][j % 4];
        c.fill();
        c.strokeStyle = bg;
        c.lineWidth = 2;
        c.stroke();
      }
    } else if (m === 21) {
      for (let j = 0; j < 35; j++) {
        const x = r() * 1050 - 50,
          y = r() * 530 + 190;
        c.fillStyle = [gold, ink, pop][j % 3];
        c.fillRect(x, y, 132, 950);
        line(x + 66, y, x + 66, y - 90 * r(), 2, ink);
        for (let dx = 9; dx < 125; dx += 20)
          for (let dy = y + 12; dy < 1000; dy += 21)
            if (r() > 0.53) {
              c.fillStyle = bg;
              c.fillRect(x + dx, dy, 11, 7);
            }
      }
    } else if (m === 23) {
      for (let j = 0; j < 9; j++) {
        c.save();
        c.translate(r() * 1000, r() * 900);
        const scale = j === 8 ? 1.1 : 0.18 + r() * 0.51;
        c.scale(scale, scale);
        for (let k = 8; k > 0; k--) disk(0, 0, k * 17, 102, 0, k % 2 ? ink : gold);
        path("M-46 91L-17 146H17L46 91Z", tone);
        c.restore();
      }
    } else {
      for (let j = 0; j < 300; j++) disk(1000 * r(), 1000 * r(), r() * 4, r() * 2, 0, bg);
      for (let j = 0; j < 9; j++)
        disk(500, 680, 620 - j * 47, 425 - j * 31, 0, [ink, gold, pop, tone][j % 4]);
      c.rotate(-0.3);
      for (let j = 0; j < 28; j++) line(-150, 880 + j * 4, 1100, 880 + j * 4, 2, bg);
    }
    c.fillStyle = bg;
    c.fillRect(35, 44, 920, 74);
    c.fillStyle = ink;
    c.font = "600 48px Beyond,sans-serif";
    c.fillText(row.name, 62, 97);
    c.font = "34px monospace";
    c.fillText("0" + (i + 1), 854, 92);
  }
  c.globalAlpha = 0.16;
  for (let j = 0; j < 7000; j++) {
    c.fillStyle = r() > 0.5 ? ink : bg;
    c.fillRect(1000 * r() - (m < 20 ? 500 : 0), 1000 * r() - (m < 20 ? 500 : 0), 2, 2);
  }
  c.restore();
}
