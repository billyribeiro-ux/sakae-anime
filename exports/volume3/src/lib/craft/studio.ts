import { disc, grid, box, line, TAU, clamp, type Score, type C } from "./draw";
const { sin, cos, abs } = Math;
export function plot(
  c: C,
  w: number,
  h: number,
  s: Score,
  t: number,
  p: number,
  params: number[],
  bypass: boolean[],
  rotate: number,
  word: string,
) {
  const {
    kind: k,
    colors: [paper, ink, a, b, d, e],
    angle,
    density: n,
    form: f,
  } = s;
  const palette = [a, b, d, e].map((_, i) => [a, b, d, e][(i + rotate) % 4]);
  c.fillStyle = paper;
  c.fillRect(0, 0, w, h);
  const u = Math.min(w, h),
    L = TAU * t;
  if (s.family === 3) {
    // Four print separations share a single registration point.
    c.save();
    c.translate(w * (0.5 + 0.17 * sin(angle + L)), h * (0.48 + 0.1 * cos(L + angle)));
    c.rotate(angle + L + (p - 0.5) * 3);
    for (let i = 0; i < n * 2; i++) {
      const r = i / (n * 2);
      c.save();
      c.rotate(r * (f + 1) * 2 + p * r);
      c.fillStyle = palette[i % 4];
      c.strokeStyle = ink;
      const x = u * (0.17 + 0.08 * sin(r * 5 + L * 2)),
        y = u * (0.42 - r * 0.28);
      c.lineWidth = 1.2;
      if (k === 0) box(c, u * (r - 0.5), -y, x * 0.72, y * 2, 4);
      if (k === 1) {
        c.beginPath();
        c.moveTo(-x, -y);
        c.bezierCurveTo(x * 3, 0, -x * 3, 0, x, y);
        c.lineWidth = u / n;
        c.strokeStyle = palette[i % 4];
        c.stroke();
      }
      if (k === 2) {
        c.beginPath();
        c.moveTo(-x, 0);
        c.lineTo(0, -y);
        c.lineTo(y, x);
        c.closePath();
        c.fill();
        c.stroke();
      }
      if (k === 3) {
        c.lineWidth = u * 0.008;
        c.beginPath();
        c.ellipse(0, 0, x, y * 1.55, 0, 0, TAU);
        c.stroke();
        disc(c, 0, -y * 1.55, u * 0.036);
      }
      if (k === 4) box(c, -x * 2, -y, x * 4, u * 0.04);
      c.restore();
    }
    c.restore();
    const serif = f % 2 === 0;
    c.font = "100px " + (serif ? "Fair,serif" : "Beyond,sans-serif");
    const size = Math.min((w * 0.89 * 100) / c.measureText(word || " ").width, h * 0.36);
    const top = f < 2 ? h * 0.19 : f === 2 ? h * 0.5 : h * 0.8;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = size + "px " + (serif ? "Fair,serif" : "Beyond,sans-serif");
    c.fillStyle = ink;
    c.strokeStyle = paper;
    c.lineWidth = size * 0.035;
    c.strokeText(word, w / 2, top);
    c.fillText(word, w / 2, top);
    c.fillStyle = paper;
    box(c, 0, h - 32, w, 32);
    c.fillStyle = ink;
    c.font = "12px monospace";
    c.fillText(
      "PRINT    /    " +
        String(s.edition + 1).padStart(2, "0") +
        "      •      " +
        s.collection.toUpperCase(),
      w / 2,
      h - 16,
    );
    return;
  }
  grid(c, w, h, ink, 20);
  if (s.family === 2) {
    const rot = L + angle + (rotate * TAU) / 12 + p * 2,
      co = cos(rot),
      si = sin(rot);
    const depth = Math.ceil(params[0] * 10),
      width = Math.ceil(params[1] * 10),
      tall = params[2] * 5;
    const tilt = 0.42 + p * 0.26;
    const span = Math.hypot(depth, k === 3 ? Math.min(3, width) : width);
    const sz = Math.min((w * 0.82) / span, (h * 0.82) / (span * tilt + tall * 1.1));
    c.translate(w / 2, h * 0.5 + tall * sz * 0.32);
    const project = (x: number, y: number, z: number): [number, number] => [
      sz * (x * co - y * si),
      sz * ((x * si + y * co) * tilt - z * Math.sqrt(1 - tilt ** 2)),
    ];
    c.strokeStyle = ink + "38";
    for (let i = -6; i <= 6; i++) {
      line(c, ...project(i, -6, 0), ...project(i, 6, 0));
      line(c, ...project(-6, i, 0), ...project(6, i, 0));
    }
    const pieces: { x: number; y: number; z: number; size: number; color: string }[] = [];
    for (let i = 0; i < depth; i++)
      for (let j = 0; j < width; j++) {
        const x = i - (Math.ceil(depth) - 1) / 2,
          y = j - (Math.ceil(width) - 1) / 2;
        const outer = i === 0 || j === 0 || i + 1 >= depth || j + 1 >= width;
        const height = [
          1 - abs(y) / (width * 0.85),
          outer ? 1 : 0.075,
          0.45 + 0.36 * sin(i * 1.2 + j + L * 3),
          0.32 + 0.66 * abs(cos((i / depth) * TAU)),
          (i + 1) / depth,
        ][k];
        if (k === 3 && abs(y) > 1.5) continue;
        const z = tall * height * (0.8 + 0.28 * sin(i * 0.55 + j * 0.2 + L * 2 + p * 4));
        pieces.push({
          x,
          y,
          z,
          size: 0.44 - 0.09 * sin(p * TAU + L),
          color: palette[(i + j + f) % 4],
        });
      }
    pieces.sort((a, b) => (a.x - b.x) * si + (a.y - b.y) * co);
    function face(points: [number, number][], color: string) {
      c.beginPath();
      points.forEach(([x, y]) => c.lineTo(x, y));
      c.closePath();
      c.fillStyle = color;
      c.fill();
      c.strokeStyle = ink;
      c.lineWidth = 0.8;
      c.stroke();
    }
    for (const { x, y, z, size: r, color } of pieces) {
      const I = si >= 0 ? r : -r,
        J = co >= 0 ? r : -r;
      face(
        [
          project(x + I, y - J, 0),
          project(x + I, y + J, 0),
          project(x + I, y + J, z),
          project(x + I, y - J, z),
        ],
        ink,
      );
      face(
        [
          project(x - I, y + J, 0),
          project(x + I, y + J, 0),
          project(x + I, y + J, z),
          project(x - I, y + J, z),
        ],
        color,
      );
      face(
        [
          project(x - I, y - J, z),
          project(x - I, y + J, z),
          project(x + I, y + J, z),
          project(x + I, y - J, z),
        ],
        paper,
      );
    }
    return;
  }
  // The same pair of cubic segments is displayed in each editable track.
  const values = params.map((v, i) => {
    if (s.family === 0) return bypass[i] ? 0 : v;
    const x = t <= 0.5 ? t * 2 : 2 - 2 * t;
    return 3 * x * x * (1 - x) * v + x * x * x;
  });
  c.translate(w * 0.5, h * 0.5);
  const wave = (i: number) => sin(L * (i + 1) + angle + p * 4) * values[i];
  const span = 0.82 + 0.17 * wave(0);
  c.scale(span, span);
  const count = 8 + n + Math.round(p * 15),
    radius = u * 0.39;
  c.rotate(angle + p * Math.PI + wave(1));
  for (let j = 0; j < count; j++) {
    const v = j / count,
      theta = v * TAU + L * 2,
      phase = sin(theta * (f + 1) + L * 3 + wave(2) * 4);
    const x = radius * cos(theta),
      y = radius * sin(theta);
    const m = radius * (0.35 + wave(3) * 0.16 + phase * values[2] * 0.2);
    c.save();
    c.fillStyle = palette[(j + f) % 4];
    c.strokeStyle = ink;
    c.lineWidth = Math.max(1, u * 0.002);
    if (s.family === 1) {
      c.rotate(theta + wave(j % 4) * 0.75);
      c.translate(0, -radius * (0.34 + 0.71 * values[j % 4] + 0.2 * phase));
      c.rotate(s.profile[j % 4][j % 3] * 4 + phase * values[2]);
      if (k === 0) box(c, -m / 3, -m / 3, m, m * 0.54, 1);
      if (k === 1) {
        c.beginPath();
        c.ellipse(0, 0, m * 0.52, m, 0, 0, TAU);
        c.fill();
      }
      if (k === 2) box(c, -m / 3, -m / 2, m * 0.66, m * 1.4, m * 0.33);
      if (k === 3) {
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(-m / 4, m);
        c.lineTo(m / 2, 2 * m);
        c.closePath();
        c.fill();
      }
      if (k === 4) {
        c.lineWidth = u * 0.024;
        c.strokeStyle = c.fillStyle;
        c.beginPath();
        c.arc(0, 0, m, 0, TAU * 0.87);
        c.stroke();
      } else c.stroke();
    } else {
      if (k === 0) {
        c.rotate(theta);
        box(c, -m * 0.1, m * 0.68, m * 0.2, radius * (1 + 0.16 * phase), m / 8);
      }
      if (k === 1) {
        c.strokeStyle = c.fillStyle;
        c.lineWidth = u * 0.02;
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(m * 3, m, x * 0.14, -y);
        c.stroke();
      }
      if (k === 2) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(m, -m);
        c.lineTo(-x, 0);
        c.closePath();
        c.fill();
      }
      if (k === 3) {
        c.rotate(theta);
        c.beginPath();
        c.ellipse(0, -radius * 0.68, m * 0.56, m * 1.65, phase * 0.4, 0, TAU);
        c.fill();
      }
      if (k === 4) {
        c.rotate(theta);
        c.translate(x * 0.8, y * 0.6);
        box(c, -m, -m, m * 1.7, m * 1.7, phase * 3 + 3);
      }
      c.stroke();
    }
    c.restore();
  }
  c.fillStyle = paper;
  disc(c, 0, 0, u * 0.085);
  c.fillStyle = ink;
  disc(c, 0, 0, u * 0.05 * clamp(1 + wave(0), 0.5, 1.3));
}
