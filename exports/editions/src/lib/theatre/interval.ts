import type { Tools } from "./set";
const { PI, sin, cos } = Math;
const tau = PI * 2;
// Scenic inserts. The prop takes the spotlight between the entrance and the bow.
export function insert(
  to: Tools,
  W: number,
  H: number,
  colors: string[],
  set: number,
  a: number,
  skew: number,
  power: number,
  rand: (i: number) => number,
) {
  const { c, disc, rect, node, stroke, line, star, ring, tint, glow, poly } = to;
  const [ink, shade, cloth, sky, gold, jade, white] = colors;
  const dark = set % 2 === 0;
  tint(dark ? ink : sky, dark ? cloth : white, 0, -H, W * 0.25, H);
  c.fillRect(-W, -H, 2 * W, 2 * H);
  const count = 8 + Math.floor(rand(5) * 13);
  if (set === 0) {
    for (let j = 0; j < 65; j++)
      star(
        white,
        (2 * rand(20 + j) - 1) * W,
        (rand(j) * 2 - 1) * H,
        3 + rand(j) * 9,
        4,
        a * j * 0.018,
      );
    for (let j = 0; j < 6; j++) {
      node(0, 0, -0.21 + j * 0.07);
      c.beginPath();
      c.ellipse(0, 0, 375 + 48 * j, 99 + j * 24, 0, 0, tau);
      c.strokeStyle = gold;
      c.lineWidth = 1.8;
      c.stroke();
      const f = a * 0.65 + j * 7;
      disc(
        j % 2 ? white : gold,
        (375 + 48 * j) * cos(f),
        (99 + j * 24) * sin(f),
        17 + 11 * sin(j + 1),
      );
      c.restore();
    }
  } else if (set === 1) {
    for (let i = -6; i <= 6; i++) {
      const X = i * 153 + 25 * sin(a + skew);
      const top = 125 + 65 * sin(i * 0.71 + a * 0.5) - Math.abs(i) * 40;
      rect(i % 2 ? cloth : shade, X - 76, top, 152, H - top);
      poly(ink, [X - 82, top, X, top - 169, X + 82, top]);
      disc(gold, X, top - 169, 9);
      for (let j = 0; j < 4; j++) rect(gold, X - 24, top + 38 + j * 85, 48, 51);
    }
  } else if (set === 2) {
    for (let i = 0; i < count; i++) {
      const q = (rand(i + 4) + a * 0.031) % 1;
      node(
        (q - 0.5) * 2.7 * W,
        (rand(i) * 2 - 1) * H + 55 * sin(a + q * 6),
        0.43 * sin(a * 0.6 + i),
        0.4 + rand(i) * 0.7,
      );
      rect(i % 2 ? sky : white, -102, -66, 204, 132);
      for (let j = 0; j < 4; j++) rect(shade, -81, -25 + j * 19, 85 + 32 * cos(j), 4);
      rect(jade, 31, -49, 50, 54);
      ring(ink, 3, 43, -13, 23);
      c.restore();
    }
  } else if (set === 3) {
    for (let j = 0; j < 22; j++) {
      const x = W * (((rand(j) + 0.018 * a) % 1) * 2.6 - 1.3),
        y = H * (rand(j + 19) * 2 - 1);
      for (let i = -2; i <= 2; i++)
        disc(j % 2 ? white : sky, x + i * 58, y, 67, 22 + rand(j + i) * 43);
    }
    for (let j = 0; j < 8; j++) {
      const y = H * (0.51 + j * 0.077);
      c.beginPath();
      c.moveTo(-W, H);
      c.lineTo(-W, y);
      c.quadraticCurveTo(0, y - 245 * sin(a * 0.4 + j), W, y);
      c.lineTo(W, H);
      c.fillStyle = [jade, shade, cloth, ink][j % 4];
      c.fill();
    }
  } else if (set === 4) {
    for (let i = 0; i < count; i++) {
      node(0, 0, (i * tau) / count + a * 0.17);
      const size = 227 + 43 * sin(a + i) + 58 * power;
      disc(i % 2 ? jade : sky, 386, 0, size, 58);
      stroke(ink, 3, 151, 0, 536, 0);
      disc(gold, 548, 0, 12);
      c.restore();
    }
  } else if (set === 5) {
    rect(ink, -W, -H, W * 2, H * 2);
    for (let i = 0; i < 36; i++) {
      const x = (rand(i) * 2 - 1) * W + 40 * sin(i + a),
        y = H * (2 * rand(i + 6) - 1) + 40 * cos(a + i);
      const r = 18 + 11 * sin(a * 2 + i);
      glow(i % 3 ? gold : jade, x, y, r * 6);
      disc(white, x, y, r * 0.36);
      disc(white + "58", x - r, y - r, r * 0.6, r * 0.28, 0.6);
      disc(white + "58", x + r, y - r, r * 0.6, r * 0.28, -0.6);
    }
  } else if (set === 6) {
    const n = 12 + count;
    for (let j = 0; j < n; j++) {
      node(0, 0, (j * tau) / n + 0.22 * a);
      poly([gold, jade, sky, cloth][j % 4], [0, 0, -180, -1340, 180, -1340]);
      disc(ink, 0, -341, 16, 39);
      c.restore();
    }
    disc(ink, 0, 0, 262);
    ring(gold, 8, 0, 0, 262);
  } else if (set === 7) {
    for (let i = 0; i < 60; i++) {
      const x = (rand(i) * 2 - 1) * W + 23 * sin(a * 0.6 + i),
        yy = (((rand(i + 11) + a * 0.012) % 1) * 2.4 - 1.2) * H;
      stroke(i % 2 ? shade : gold, 2, x, -H, x, yy);
      star(i % 2 ? ink : cloth, x, yy, 16 + 44 * rand(i + 12), 5, a * 0.3);
    }
  } else if (set === 8) {
    for (const sign of [-1, 1])
      for (let i = 0; i < 5; i++) {
        const points = [];
        for (let j = 0; j <= 60; j++) {
          const x = W * (j / 30 - 1);
          points.push(x, sign * (164 + i * 33) + sin(a * 0.72 + x * 0.005) * 67);
        }
        line(white, 4, points);
        for (let j = 0; j < 6; j++) {
          const x = W * (((j * 0.164 + rand(3 + i) + a * 0.02) % 1) * 2.1 - 1.05);
          const y = sign * (164 + i * 33) + sin(a * 0.72 + x * 0.005) * 67;
          disc(gold, x, y, 18, 12, -0.44);
          stroke(gold, 5, x + 14, y, x + 14, y - 43);
        }
      }
  } else {
    for (let j = 0; j < 11; j++) {
      node(skew * 50, j * 8, 0.07 * sin(a * 0.4 + j * 0.36));
      const r = 770 - j * 61;
      rect([ink, cloth, shade, sky][j % 4], -r, -r, r * 2, r * 2);
      rect(gold, r - 18, -r, 5, r * 2);
      disc(white, r - 46, 0, 18);
      c.restore();
    }
  }
}
