import {
  type Frame,
  type C,
  PI,
  D,
  cos,
  sin,
  min,
  abs,
  floor,
  dot,
  ring,
  form,
  poly,
  line,
  rect,
  gradient,
  camera,
} from "./draw";
function gem(c: C, z: number, t: number, pal: string[]) {
  const [ink, cream, accent, glaze, shade] = pal;
  for (let j = 0; j < 12; j++) {
    const a = (D * j) / 12 + t,
      b = a + D / 12;
    poly(
      c,
      [shade, glaze, accent, cream, ink][j % 5],
      0,
      0,
      z * cos(a),
      z * sin(a),
      z * cos(b),
      z * sin(b),
    );
  }
  dot(c, cream, -z * 0.23, -z * 0.31, z * 0.22);
}
export function fashion({ s, c, w, h, r, t, p, x, y, alt }: Frame) {
  const [ink, paper, accent, glaze, shade] = s.inks,
    b = s.bits,
    m = s.mode,
    k = s.style;
  const dark = (s.layout === 0 || s.layout === 2) !== alt;
  const base = dark ? ink : paper,
    contrast = dark ? paper : ink,
    silk = alt ? shade : accent;
  const [pan, tilt, zoom] = camera(s, p);
  gradient(c, h, base, base, dark ? shade : glaze);
  c.fillRect(0, 0, w, h);
  const scale = min(h / 840, w / 500) * (0.93 + 0.17 * zoom);
  const X = w * (w > h * 1.2 ? 0.615 : 0.5) + r * (0.075 * (pan - 0.5) + 0.034 * x),
    Y = h * 0.52 + r * 0.025 * (tilt + y - 0.5);
  c.save();
  c.translate(X, Y);
  c.scale(scale, scale);
  c.globalAlpha = 0.21;
  if (m % 3 === 0) {
    rect(c, glaze, -204, -200, 408, 600);
    dot(c, glaze, 0, -200, 204);
    for (let i = 0; i < 5; i++) ring(c, contrast, 0, -200, 207 + i * 6, 1, PI, D);
  } else if (m % 3 === 1) {
    c.rotate(-0.14);
    for (let i = -8; i <= 8; i++) rect(c, contrast, i * 105, -850, 14, 1700);
    c.rotate(0.14);
  } else for (let j = 0; j < 7; j++) ring(c, contrast, 0, -120, 190 + j * 24, 1.5);
  c.globalAlpha = 1;
  dot(c, ink + "44", 0, 341, 205, 14);
  const phase = t * 2 + 3 * p,
    drift = sin(phase) * 12 + x * 21;
  c.rotate(0.025 * cos(phase));
  const skin = glaze;
  if (m === 3) {
    for (let i = 0; i < 4; i++) {
      const yy = -360 + i * 12;
      for (let j = 0; j <= 85; j++) {
        const q = (j / 85) * PI;
        const X = (156 + i * 32) * cos(q),
          Y = yy + sin(q) * (292 + i * 50 + sin(t + i) * 19);
        dot(c, j % 3 === 0 ? accent : contrast, X, Y, 4 + i);
        if (i === 3 && j % 6 === 0) {
          c.save();
          c.translate(X, Y + 27);
          c.scale(0.71, 1.36);
          gem(c, 14, t + j, s.inks);
          c.restore();
        }
      }
    }
    c.save();
    c.translate(0, 198 + sin(t + 3) * 18);
    c.rotate(0.17 * sin(t * 3) + 0.2 * x);
    for (let i = 0; i < 5; i++) ring(c, contrast, 0, 0, 99 + i * 4, 2);
    gem(c, 96, t * 0.5, s.inks);
    c.restore();
  } else if (m === 7) {
    c.translate(0, 49 + 22 * sin(t * 2));
    c.rotate(0.15 * sin(t) + 0.14 * x);
    for (const f of [ink, glaze, silk]) {
      c.beginPath();
      c.ellipse(0, -103, 109, 176, 0, 0, D);
      c.strokeStyle = f;
      c.lineWidth = f === ink ? 23 : f === glaze ? 16 : 11;
      c.stroke();
    }
    form(c, ink, "M-179,-96 L179,-96 L239,191 Q237,220 186,221 L-197,221 Q-245,219 -233,183Z");
    form(c, silk, "M-173,-90 L173,-90 L229,188 Q231,213 183,214 L-193,214 Q-233,212 -226,182Z");
    c.save();
    c.clip(new Path2D("M-164,-88 L164,-88 L208,208 L-209,208Z"));
    for (let i = -9; i < 10; i++)
      for (const d of [-1, 1]) line(c, glaze, i * 54 * d, -96, i * 54 * d + 298 * d, 208, 3);
    c.restore();
    form(c, shade, "M-177,-93 L177,-93 L203,39 L0,94 L-203,39Z");
    rect(c, glaze, -41, 42, 82, 68);
    rect(c, ink, -31, 53, 62, 46);
    rect(c, glaze, -21, 69, 42, 12);
  } else if (m === 2 || m === 8) {
    c.rotate(-0.46 + x * 0.25);
    const warp = (u: number, v: number) => [
      v * 211 + 60 * sin(u * 5 + t + v) + u * 50,
      335 * u + v * 52 * cos(4 * u + v + t) + 41 * sin(7 * v + t + u * 4),
    ];
    for (let i = 0; i < 56; i++)
      for (let j = 0; j < 24; j++) {
        const u = i / 28 - 1,
          v = j / 12 - 1;
        const pts = [
          ...warp(u, v),
          ...warp(u + 0.036, v),
          ...warp(u + 0.036, v + 0.086),
          ...warp(u, v + 0.086),
        ];
        const sel =
          m === 8
            ? (floor(i / 8) + floor(j / 4)) % 2
              ? shade
              : glaze
            : i % 7 === 1
              ? contrast
              : silk;
        poly(c, sel, ...pts);
        c.globalAlpha = 0.13 + 0.17 * abs(sin(7 * v + t + u * 4));
        poly(c, cos(7 * v + t + u * 4) > 0 ? paper : ink, ...pts);
        c.globalAlpha = 1;
      }
  } else {
    for (const d of [-1, 1]) {
      c.save();
      c.scale(d, 1);
      c.rotate(d * drift * 0.002);
      form(c, skin, "M9,51 L53,56 42,190 50,318 29,318 20,195Z");
      form(c, ink, "M25,298 L53,298 57,323 92,337 28,337Z");
      form(c, skin, "M67,-168 Q93,-167 103,-91 L124,18 114,46 99,18 73,-92 35,-113Z");
      c.restore();
    }
    c.save();
    c.translate(drift * 0.22, -249);
    c.rotate(0.1 * sin(phase));
    rect(c, skin, -18, 16, 36, 70);
    dot(c, skin, 0, 0, 44, 61);
    form(c, ink, "M-41,40 Q-87,-76 -6,-74 Q61,-76 51,35 Q24,18 22,-29 Q0,9 -41,17Z");
    dot(c, ink, -39, -42, 32, 35);
    line(c, ink, 4, 10, 25, 7, 2.2);
    line(c, accent, 5, 34, 21, 33, 3);
    dot(c, paper, -31, 13, 6);
    line(c, paper, -31, 16, -32, 46, 1);
    dot(c, silk, -32, 47, 5, 10);
    if (m === 1 || m === 9) {
      dot(c, contrast, 0, -41, 132, 15, -0.1);
      dot(c, silk, -8, -69, 65, 46, -0.1);
    }
    c.restore();
    const width = [98, 188, 224, 146, 205][k] * (0.85 + b[4] * 0.33);
    const length = m === 4 ? 273 : m === 9 ? 94 : 170 + 128 * b[1];
    const hem = (i: number) => {
      const u = i * 2 - 1;
      return [
        u * width + drift * 2 + sin(phase + u * 5) * 18,
        length + cos(u * 4 + phase) * 13 + sin(29 * u + phase) * 8 + u * (m === 5 ? 94 : 17),
      ];
    };
    const strips = k === 1 ? 54 : 38;
    for (let i = 0; i < strips; i++) {
      const u = i / strips,
        v = (i + 1) / strips;
      const f = m === 6 ? [silk, ink, contrast][i % 3] : m === 1 && i % 2 ? glaze : silk;
      const pts = [u * 99 - 50, -18, v * 99 - 49, -18, ...hem(v + 0.001), ...hem(u)];
      poly(c, f, ...pts);
      c.globalAlpha = 0.045 + 0.39 * abs(sin(i * 0.82 + t));
      poly(c, cos(i * 0.82 + t) < 0 ? ink : paper, ...pts);
      c.globalAlpha = 1;
      if (i % 5 === 0) line(c, contrast + "90", u * 99 - 50, -17, hem(u)[0], hem(u)[1], 1);
    }
    form(c, silk, "M-49,-12 L-87,-173 -31,-192 0,-119 29,-192 87,-174 49,-12Z");
    form(c, shade, "M-31,-192 L-88,-173 -57,-132 49,-18 6,-18Z");
    if (k === 2 || m === 5)
      for (const d of [-1, 1]) {
        dot(c, silk, d * 76, -143, 42, 61, d * 0.38);
        dot(c, glaze, d * 86, -162, 21, 33, d * 0.38);
      }
    if (m === 4 || k === 3)
      for (let i = 0; i < 9; i++) {
        const q = (i * D) / 9;
        dot(c, i % 2 ? accent : shade, 55 * cos(q), -152 + 26 * sin(q), 29, 33, q);
      }
    rect(c, ink, -52, -27, 104, 16);
    gem(c, 14, t, s.inks);
  }
  c.restore();
}
