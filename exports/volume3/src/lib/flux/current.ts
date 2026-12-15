import type { Score } from "./stage";
export function generator(seed: number) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export function field(
  ctx: OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D,
  s: Score,
  t: number,
  p: number,
  mx: number,
  my: number,
  etch = false,
) {
  const { sin, cos, PI } = Math;
  const w = ctx.canvas.width,
    h = ctx.canvas.height,
    u = Math.min(w, h);
  const [a, b, c, d, e, f, g] = s.shape;
  const rnd = generator(s.seed + (etch ? 811 : 0));
  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.scale(u, u);
  ctx.rotate((g - 0.5) * 1.28 + 0.19 * cos(t));
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  for (let j = 0; j < (etch ? 860 : 335); j++) {
    const [ox, oy, power] = s.sources[j % s.sources.length];
    const ry = rnd(),
      q = ry * PI * 2;
    let x = 0,
      y = 0;
    if (s.style === 0) {
      x = -0.96;
      y = ry - 0.5;
    }
    if (s.style === 1) {
      x = ox - 0.5 + 0.05 * cos(q);
      y = oy - 0.5 + 0.05 * sin(q);
    }
    if (s.style === 2) {
      x = (ry * 0.47 + 0.02) * cos(q);
      y = (ry * 0.47 + 0.02) * sin(q);
    }
    if (s.style === 3) {
      x = (rnd() - 0.5) * 1.16;
      y = 0.46 + 0.08 * ry;
    }
    if (s.style === 4) {
      x = 0.02 * sin(q);
      y = 0.29 + 0.03 * cos(q);
    }
    const speed = (etch ? 0.007 : 0.011) * (0.6 + power);
    const steps = etch ? 170 : 92 + Math.round(rnd() * 43);
    const weight = rnd();
    ctx.lineWidth = etch ? 0.00086 : 0.00066 + 0.00283 * weight ** 5;
    ctx.strokeStyle = s.color[(j % 4) + 1];
    ctx.globalAlpha = etch ? 0.122 : 0.13 + weight * 0.26;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < steps; k++) {
      const dx = x - (mx - 0.5) * 0.58,
        dy = y - (my - 0.5) * 0.58;
      const wave = cos(x * (3 + 6 * b) + t + 3 * a) * sin(y * (5 + 4 * d) + p * 5);
      let angle = 0;
      switch (s.style) {
        case 0:
          angle = 0.76 * wave + 0.44 * sin(3 * x + t + p * 5);
          break;
        case 1:
          angle = q + 1.75 * wave + 2.6 * (k / steps) * power + 0.78 * sin(t + oy * 5);
          break;
        case 2:
          angle = Math.atan2(dy, dx) + 1.25 + 0.3 * wave + 0.19 * cos(t + q + 5 * p);
          break;
        case 3:
          angle = -PI / 2 + 0.87 * wave + 0.44 * cos(7 * x + t + 5 * p + 4 * f);
          break;
        case 4:
          angle =
            -PI / 2 +
            (ry - 0.5) * (2 + 1.7 * c) +
            0.57 * wave +
            1.24 * sin((PI * k) / steps + e * 4 + t);
          break;
      }
      const turn = angle + (0.008 + 0.034 * p) / (0.049 + dx * dx + dy * dy);
      x += cos(turn) * speed;
      y += sin(turn) * speed;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    if (!etch && j % 3 === 0) {
      ctx.fillStyle = s.color[4];
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(x, y, 0.0018 + 0.0018 * weight, 0, PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
