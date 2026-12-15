import { type Frame, D, PI, cos, sin, dot, rect, line, ring, rand, gradient, poly } from "./draw";
export function sequence({ c, s, w, h, r, p, t, x, y, alt }: Frame) {
  const [ink, cream, red, glaze, shade] = s.inks;
  const scene = s.mode,
    phase = p * PI + t;
  const X = w * (0.24 + 0.48 * s.bits[2] + 0.15 * x + 0.17 * sin(phase)),
    Y = h * (0.31 + 0.21 * s.bits[3] + 0.1 * y + 0.13 * cos(phase));
  const R = r * (0.22 + 0.19 * s.bits[4] + 0.11 * sin(t));
  gradient(c, h, ink, shade, alt ? red : glaze);
  c.fillRect(0, 0, w, h);
  if (scene === 0 || scene === 9) {
    for (let j = 0; j < 155; j++)
      dot(c, cream, rand(j + s.seed) * w, rand(15 * j) * h * 0.61, 0.3 + rand(j) * 1.4);
    dot(c, red, X, Y, R);
    if (scene === 9) dot(c, ink, X + 0.71 * R * sin(phase), Y - R * 0.3, R * 0.92);
    else
      for (let j = 0; j < 40; j++)
        ring(c, cream + "55", X, Y, R * (1 + ((j + t * 3) % 40) / 20), 1);
  } else if (scene === 1 || scene === 8) {
    for (let i = 0; i < 24; i++) {
      c.save();
      c.translate(X, Y);
      c.rotate(i * 0.038 + phase * 0.5);
      const a = r * (0.02 + i * 0.03);
      if (scene === 1) poly(c, i % 3 ? ink + "48" : red + "b0", -a, 0, 0, -a, a, 0, 0, a);
      else {
        c.strokeStyle = i % 2 ? red : cream;
        c.lineWidth = 3;
        c.strokeRect(-a, -a, a * 2, a * 2);
      }
      c.restore();
    }
  } else if (scene === 2 || scene === 7) {
    c.save();
    c.translate(X, Y);
    for (let i = 0; i < 32; i++) {
      c.rotate(D / 32);
      const h = R * (0.5 + 0.24 * cos(phase + i));
      rect(c, i % 4 ? ink : cream, -6, -R - h, 12, h);
      rect(c, i % 2 ? red : glaze, -4, -R * 0.9, 8, 36);
    }
    dot(c, ink, 0, 0, R * 0.68);
    ring(c, red, 0, 0, R * 0.75, 8, phase, phase + PI * 1.7);
    c.restore();
  } else if (scene === 4 || scene === 6) {
    dot(c, glaze, X, Y, R);
    for (let i = 0; i < 16; i++) {
      const z = i / 16;
      c.beginPath();
      c.moveTo(0, h);
      for (let j = 0; j <= 140; j++) {
        const a = j / 140 + z * 0.18 * t + p;
        c.lineTo(
          (w * j) / 140,
          h * (0.36 + z * 0.5) +
            r * (0.1 * sin(a * 12 + i) + 0.02 * sin(a * 34) + 0.03 * rand(j + s.seed + i)),
        );
      }
      c.lineTo(w, h);
      c.closePath();
      c.fillStyle = i % 3 === 0 ? red : ink;
      c.globalAlpha = 0.2 + z * 0.8;
      c.fill();
    }
    c.globalAlpha = 1;
  } else {
    c.save();
    c.translate(X, Y);
    c.rotate(scene === 3 ? -0.39 : 0.13);
    for (let i = 0; i < 36; i++) {
      const l = r * (((i / 18 + t * 0.14 + p) % 2) - 1);
      rect(c, i % 3 ? ink : red, -w, l, w * 2, r * 0.027);
      for (let j = 0; j < 10; j++)
        rect(c, i % 4 ? cream : ink, (-0.5 + j * 0.11) * w, l, w * 0.06, r * 0.013);
    }
    c.restore();
  }
  if (s.style === 0 || s.style === 4) {
    for (let i = 0; i < 24; i++) rect(c, ink + "48", w * rand(i + s.seed), 0, rand(i) * 2, h);
  } else if (s.style === 2) {
    for (let i = 0; i < 34; i++) line(c, glaze + "33", 0, (h * i) / 34, w, (h * i) / 34);
  }
  rect(c, ink + "52", 0, 0, w, h);
}
export function type({ c, s, w, h, r, p, t, x, y, alt }: Frame) {
  const [ink, cream, red, mid, shade] = s.inks;
  const dark = (s.layout % 2 === 0) !== alt;
  const X = w * (0.5 + 0.13 * x + 0.1 * sin(t * 0.7)),
    Y = h * (0.5 + 0.1 * y + 0.08 * cos(t)),
    L = r * (0.19 + 0.13 * p + 0.1 * s.bits[2]);
  rect(c, dark ? ink : cream, 0, 0, w, h);
  c.save();
  c.translate(X, Y);
  c.rotate(p * PI + t * 0.21);
  for (let i = 0; i < 47; i++) {
    const u = i / 47,
      angle = u * D + 0.22 * cos(t * 2 + u * D * 3);
    c.save();
    c.rotate(angle);
    const f = i % 5 ? red : dark ? mid : shade;
    if (s.style === 0) rect(c, f, L * 0.75, 0, L * (0.49 + 0.28 * sin(i + t)), 3);
    if (s.style === 1) dot(c, f, L, 0, L * (0.13 + 0.07 * cos(phase(i))), L * 0.032);
    if (s.style === 2) ring(c, f, 0, 0, L * (0.8 + u * 0.81), 1.5, t * 0.6, t * 0.6 + D * 0.74);
    if (s.style === 3) poly(c, f, 0, L, -8, L, 42, L * (1.23 + 0.33 * cos(i + t)), 12, L);
    if (s.style === 4) rect(c, f, L * cos(u * D * 2), 0, 11, L * 0.76);
    c.restore();
  }
  function phase(i: number) {
    return i * 0.55 + t * 4;
  }
  c.restore();
}
