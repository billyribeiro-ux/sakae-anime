import {
  type C,
  type Score,
  type Lens,
  PI,
  D,
  sin,
  cos,
  min,
  abs,
  floor,
  dot,
  poly,
  line,
  route,
  gradient,
  noise,
} from "./tools";
const paths = new Map<string, Path2D>();
function leaf(c: C, fill: string, d: string) {
  let path = paths.get(d);
  if (!path) {
    path = new Path2D(d);
    paths.set(d, path);
  }
  c.fillStyle = fill;
  c.fill(path);
}
function wing(c: C, k: number, t: number, [ink, mid, haze, light, hot]: string[]) {
  for (const flip of [-1, 1]) {
    c.save();
    c.scale(flip * (0.69 + 0.29 * cos(5 * t)), 1);
    for (let i = -1; i <= 1; i++) {
      const q = i * 37 + 9 * sin(i + 3 * t);
      line(c, ink, 3, i * 17, 48, q, 3);
      line(c, ink, 48, q, 69, q * 1.5, 2);
    }
    c.rotate(-0.18 + 0.12 * sin(4 * t));
    if (k === 3) leaf(c, hot, "M0,9 Q121,-13 82,115 L60,69 Q3,67 0,9");
    else dot(c, mid, 37, 25, 51, 31, 0.54);
    const shape = [
      "M0,7 Q23,-56 115,-88 C149,-38 97,48 0,7",
      "M0,-12 C66,-105 152,-50 137,-13 Q125,28 39,25Z",
      "M0,-39 C64,-63 63,38 0,67Z",
      "M0,0 Q17,-84 136,-115 L122,-71 L130,-63 Q97,2 3,26Z",
      "M0,-34 C37,-54 106,36 81,70 Q56,79 0,0",
    ][k];
    leaf(c, ink, shape);
    c.scale(0.91, 0.91);
    leaf(c, k % 2 === 0 ? hot : haze, shape);
    c.save();
    c.clip(paths.get(shape)!);
    for (let j = -4; j <= 5; j++) {
      line(c, ink, 0, 3, 152, j * 38, 1.4);
      dot(c, light, 84 + 21 * cos(j * 0.48), j * 17, 6, 3, j * 0.2);
    }
    if (k === 2) for (let i = 0; i < 6; i++) dot(c, ink, (i % 2) * 17 + 11, -21 + 12 * i, 5);
    else
      for (const [r, f] of [
        [22, ink],
        [16, light],
        [13, mid],
        [9, ink],
        [3, light],
      ] as const)
        dot(c, f, 70, k === 4 ? 32 : -26, r);
    c.restore();
    c.restore();
    line(c, ink, 0, -29, 33 * flip, -77, 2);
    dot(c, hot, flip * 33, -77, 4);
  }
  dot(c, ink, 0, 9, 11, 57);
  dot(c, ink, 0, -35, 16);
  for (let i = 0; i < 6; i++) line(c, light, -7, -9 + i * 12, 7, -9 + i * 12, 2);
}
function shoal(c: C, k: number, t: number, [ink, mid, haze, light, hot]: string[]) {
  if (k === 9) {
    for (let i = 0; i < 19; i++) {
      c.rotate(0.165);
      dot(c, i % 2 ? light : hot, 51, 0, 68, 12);
    }
    dot(c, ink, 0, 0, 61);
    dot(c, light, 7 * sin(t), 12, 45);
    dot(c, haze, 15, 17, 27);
    dot(c, light, 18, 28, 12);
  } else if (k === 8) {
    for (let j = -5; j <= 5; j++) {
      c.beginPath();
      for (let i = 0; i < 67; i++)
        c.lineTo(j * 11 + sin(i * 0.14 + 3 * t + j * 0.7) * (i * 0.4), 2 * i - 11);
      c.strokeStyle = j % 2 ? light : hot;
      c.lineWidth = j % 2 ? 2 : 4;
      c.stroke();
    }
    for (let j = -4; j <= 4; j++)
      dot(c, j % 2 ? mid : haze, j * 14, -19, 24, 69 - abs(j) * 7, j * 0.21);
    dot(c, hot, 0, 0, 81, 15);
    dot(c, ink, 0, 0, 69, 8);
  } else if (k === 7) {
    c.rotate(1.57);
    leaf(c, hot, "M0,0 Q4,148 -43,182 Q-4,140 -8,0Z");
    for (const a of [-1, 1]) {
      c.save();
      c.scale(a, 0.68 + 0.3 * cos(t * 2));
      leaf(c, mid, "M-2,-62 C75,-56 87,-18 168,-38 Q100,25 -1,66Z");
      leaf(c, haze, "M1,-61 C26,-84 82,-20 144,-34 Q77,-13 0,40Z");
      for (let i = 1; i <= 9; i++) dot(c, light, i * 10, -27 + sin(i * 0.9) * 7, 2);
      dot(c, hot, 24, -50, 6);
      c.restore();
    }
  } else {
    const spine = (u: number) => sin(t * 4 + u * 0.034) * u * 0.17;
    c.save();
    c.translate(100, spine(100));
    c.rotate(0.4 * sin(t * 4));
    leaf(c, hot, "M-17,0 Q18,-51 65,-46 Q15,-10 63,47 Q17,44 -17,0");
    c.restore();
    leaf(c, light, "M-50,-14 Q-12,-84 40,-69 L18,-17Z");
    for (let i = 100; i >= -81; i -= 3) {
      const z = (1 - ((i + 10) / 115) ** 2) * (k === 6 ? 46 : 25);
      dot(c, i % 4 === 0 ? mid : k === 6 ? light : haze, i, spine(i), 12, z);
      if (i % 7 === 0) dot(c, hot, i, spine(i) - z * 0.6, 10, z * 0.38);
      if (i % 15 === 0) dot(c, ink, i, spine(i), 6);
    }
    dot(c, hot, -75, 0, 30, k === 6 ? 32 : 20);
    dot(c, ink, -85, -6, 9);
    dot(c, light, -87, -7, 4);
    dot(c, mid, -18, 21, 41, 11, 0.65 + 0.24 * sin(t * 4));
  }
}
function bloom(c: C, k: number, t: number, [ink, mid, haze, light, hot]: string[]) {
  if (k >= 13) {
    c.rotate(0.18 * sin(t));
    for (let i = -8; i <= 8; i++) {
      const x = i * 5,
        y = i * 10;
      line(c, ink, x, y, x + 5, y + 10, 4);
      const u = i % 2 ? 1 : -1;
      if (k === 13) {
        line(c, mid, x, y, x + 35 * u, y - 36);
        dot(c, light, x + 35 * u, y - 36, 12, 21, u * 0.53);
      } else {
        dot(c, i % 3 ? mid : hot, x + 31 * u, y - 18, 46, 13, -u * 0.48);
        line(c, light, x, y, x + 59 * u, y - 32, 1);
      }
    }
    return;
  }
  const num = k === 10 ? 10 : k === 12 ? 5 : 18;
  for (let n = 0; n < (k === 11 ? 4 : 2); n++) {
    c.save();
    c.rotate(t * 0.13 * (n % 2 ? -1 : 1));
    c.scale(1 - n * 0.17, 1 - n * 0.17);
    for (let i = 0; i < num; i++) {
      c.rotate(D / num);
      c.save();
      c.rotate(0.08 * sin(i + t * 3));
      const f = [hot, light, haze, mid][n];
      if (k === 12) leaf(c, f, "M0,0 C-118,-110 20,-143 34,-117 C58,-75 1,-75 0,0");
      else if (k === 10) dot(c, f, 0, -65, 34, 61);
      else leaf(c, f, "M0,0 Q-46,-35 0,-143 Q43,-77 0,0");
      for (let m = -1; m <= 1; m++) line(c, ink + "88", 0, 0, m * 9, -91, 1);
      c.restore();
    }
    c.restore();
  }
  dot(c, ink, 0, 0, 34);
  for (let i = 0; i < 100; i++)
    dot(
      c,
      i % 4 ? light : hot,
      3 * Math.sqrt(i) * sin(i * 2.4),
      3 * Math.sqrt(i) * cos(i * 2.4),
      1.85,
    );
}
function dial(c: C, k: number, t: number, [ink, mid, haze, light, hot]: string[]) {
  if (k === 19) {
    for (let i = 0; i <= 20; i++) {
      c.save();
      c.rotate((i - 10) * (0.14 + 0.05 * cos(t)));
      poly(c, i % 2 ? mid : hot, 0, 0, -14, -132, 14, -132);
      line(c, light, 0, 0, 0, -117, 2);
      dot(c, ink, 0, -109, 5);
      c.restore();
    }
  } else {
    dot(c, mid, 0, 0, 127);
    dot(c, ink, 0, 0, 121);
    for (let i = 0; i < 96; i++) {
      c.rotate(D / 96);
      line(c, light, 0, 105 - (i % 8 ? 0 : 8), 0, 117, i % 8 ? 1 : 3);
    }
    for (let i = 0; i < 5; i++) {
      const r = i * 14 + 30;
      c.save();
      c.rotate((i + 1) * t * 0.46 + i * PI * 0.38);
      if (k === 17) c.scale(0.48, 1);
      c.beginPath();
      c.arc(0, 0, r, 0, D);
      c.strokeStyle = haze;
      c.lineWidth = 1.5;
      c.stroke();
      if (k !== 16) dot(c, i % 2 ? light : hot, r, 0, i * 2 + 4);
      if (k === 15) line(c, light, 0, 0, r, 0, i + 1);
      c.restore();
    }
    if (k === 16) {
      dot(c, light, 0, 0, 72);
      dot(c, ink, 62 * sin(t), 12, 63);
    }
  }
  dot(c, hot, 0, 0, 13);
  dot(c, light, 0, 0, 5);
}
export function paper(c: C, w: number, h: number, s: Score, { t, p, x, y }: Lens) {
  const k = s.mode,
    [ink, mid, haze, light, hot] = s.palette,
    r = min(w, h),
    [a, b, z] = route(s, p);
  const dark = s.layout % 2 === 1 || s.style === 0;
  gradient(c, h, dark ? ink : light, dark ? mid : haze);
  c.fillRect(0, 0, w, h);
  if (s.layout === 0) t = (floor((t * s.duration * 8) / D) * D) / (s.duration * 8);
  const cx = w * (0.54 + a * 0.21 + x * 0.11),
    cy = h * (0.5 + b * 0.31 + y * 0.11);
  const motif = k < 5 ? wing : k < 10 ? shoal : k < 15 ? bloom : dial;
  c.save();
  c.translate(cx, cy);
  c.rotate(t * 0.12 + p);
  for (let j = 0; j < 6; j++) {
    c.beginPath();
    c.arc(0, 0, r * (0.2 + j * 0.077), j, 5.5 + j);
    c.lineWidth = j === 2 ? 4 : 1;
    c.strokeStyle = (dark ? light : ink) + "6b";
    c.stroke();
  }
  for (let j = 0; j < 92; j++) {
    c.rotate(D / 92);
    const n = r * (0.35 + noise(s.seed + j) * 0.27);
    dot(c, j % 3 ? light : hot, 0, n, 1.7 + (j % 3));
    if (j % 5 === 0) line(c, dark ? light : mid, 0, n + 9, 0, n + 19);
  }
  c.restore();
  for (let i = s.cast.length - 1; i >= 0; --i) {
    const [u, v, d, e, g, f] = s.cast[i],
      theta = i * 2.4 + t * 0.32 + p * D + u;
    const size = (r / 320) * (i ? 0.08 + 0.28 * e : (0.78 + 0.1 * d) * z);
    const rx = [
      u * w,
      cx + cos(theta) * w * 0.36,
      w * ((u + t * 0.048) % 1),
      w * (0.5 + (i % 2 ? -0.35 : 0.35)),
      cx + r * (i % 2 ? -0.49 : 0.49) * cos(theta),
    ][s.style];
    const ry = [
      v * h,
      cy + sin(theta) * h * 0.39,
      v * h + sin(theta) * 34,
      v * h,
      cy + r * 0.47 * sin(theta),
    ][s.style];
    c.save();
    c.translate(i ? rx : cx, i ? ry : cy + sin(t * 2) * 12);
    c.rotate(
      (i ? (k < 5 || k > 9 ? g * D : g - 0.5) : d * 0.7 - 0.35) +
        x * 0.6 +
        sin(t + i) * 0.17 +
        (k >= 10 ? p * PI : p * 0.65),
    );
    c.scale(size, size);
    if (!i) {
      c.save();
      c.translate(6, 9);
      c.globalAlpha = 0.29;
      motif(c, k, t + f, [ink, ink, ink, ink, ink]);
      c.restore();
    }
    let pal = [ink, mid, haze, light, hot];
    if (i && g > 0.5) pal = [ink, hot, mid, light, haze];
    if (s.layout === 1 && i % 3 === 1) pal = [ink, ink, ink, ink, ink];
    if (s.layout === 3) pal[4] = sin(t + i) > 0.5 ? "#ffefaf" : "#dfa352";
    motif(c, k, t + f, pal);
    c.restore();
  }
}
