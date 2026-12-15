import {
  type Plate,
  type Pt,
  type Ctx,
  tau,
  segment,
  poly,
  disk,
  panel,
  tone,
  ring,
  glyph,
  label,
} from "./plate";
const { sin, cos, min, hypot } = Math;

// Camera moves through a periodic row of landmarks. Far geometry paints first.
export function spatial({ c, w, h, s, t, p, pick, value }: Plate) {
  const [paper, ink, a, b, d, e, f] = s.colors,
    colors = [a, b, d, e];
  const u = min(w, h),
    L = t * tau + s.phase,
    r = s.shape;
  const x0 = w * ((value - 0.5) * 0.55 + 0.09 * sin(L + pick * 1.4)),
    y0 = h * (-0.08 + 0.09 * cos(L + p * 4) + 0.06 * sin(pick * 1.6));
  const horizon = y0 + 0.14 * u;
  c.fillStyle = tone(c, 0, -h / 2, 0, h / 2, f, paper, e, paper);
  c.fillRect(-w / 2, -h / 2, w, h);
  const sun = u * (0.115 + 0.05 * p),
    sx = 0.75 * x0 + w * 0.17 * sin(pick * 2 + s.phase),
    sy = y0 - sun * 0.62;
  disk(c, sx, sy, sun, colors[(r + pick) % 4]);
  for (let i = -3; i < 4; i++) {
    const half = sun * Math.sqrt(1 - (i * i) / 16);
    panel(c, sx - half, sy + (sun * i) / 4, 2 * half, sun * 0.04, paper);
  }
  for (let j = 0; j < 3; j++) {
    const pts: Pt[] = [[-w / 2, horizon]];
    for (let i = 0; i <= 16; i++) {
      pts.push([
        (i / 16 - 0.5) * w,
        y0 +
          u *
            (0.09 * j - 0.08 - 0.13 * (s.wave[(i + j + pick) % 16] / 100) + 0.04 * sin(i * j + L)),
      ]);
    }
    pts.push([w / 2, horizon]);
    poly(c, pts, [b + "62", f, ink][j]);
  }
  c.fillStyle = tone(c, 0, horizon, 0, h / 2, e, f, paper);
  c.fillRect(-w / 2, horizon, w, h);
  for (let i = -14; i <= 14; i++)
    segment(c, x0 + i * u * 0.042, horizon, x0 + i * u * 0.21, h / 2, ink + "65");
  const travel = (t * 16 + p * 5) % 1;
  for (let i = 22; i >= 0; i--) {
    const z = i + 1.65 - travel,
      q = u / z;
    c.globalAlpha = i === 0 ? 1 - travel : i === 22 ? travel : 1;
    const j = (i + Math.floor(t * 16 + p * 5) + pick * 4) % 16;
    const x = x0 + q * (0.26 * sin(0.52 * (i - travel) + L + pick) + 0.27 * cos(pick * r));
    const y = horizon + q * 0.52 - u * 0.038;
    const wid = q * (0.66 + 0.16 * cos(s.phase + r)),
      height = q * (1.04 + s.wave[j] / 125);
    const col = colors[(j + r) % 4];
    segment(c, x - wid * 2, y, x + wid * 2, y, ink + "64", min(2, q * 0.009));
    for (const sign of [-1, 1]) {
      const X = x + sign * wid,
        D = sign * q * 0.24;
      if (s.mode === 0) {
        panel(c, X, y - height, D, height, col);
        panel(c, X, y - height, D * 0.21, height, ink);
        panel(c, X, y - height, D * 1.22, q * 0.07, ink);
        poly(
          c,
          [
            [X, y - height],
            [X + D * 1.22, y - height],
            [X + D * 1.22, y - height - q * 0.12],
            [X, y - height - q * 0.06],
          ],
          e,
        );
      } else if (s.mode === 1) {
        panel(c, X, y - q * 0.43, D * 0.37, q * 0.43, ink);
        glyph(c, r, X, y - height * 0.51, q * 0.51, sign * L + j * 0.23, col, paper);
        segment(c, X, y - height * 0.51, X, y, ink);
      } else if (s.mode === 2) {
        poly(
          c,
          [
            [X, y],
            [X + D * 4, y],
            [X + D, y - height],
          ],
          col,
          ink,
        );
        poly(
          c,
          [
            [X + D * 1.7, y],
            [X + D * 4, y],
            [X + D, y - height],
          ],
          ink,
        );
        segment(c, X + D * 1.4, y, X + D, y - height, paper);
      } else if (s.mode === 3) {
        panel(c, X, y - height, D * 2, height, ink);
        for (let k = 0; k < 6; k++)
          panel(
            c,
            X + D * 0.1,
            y - height + (k * height) / 6,
            D * 1.7,
            height * 0.1,
            k === 2 ? col : f,
          );
        panel(c, X, y - height, D * 2, q * 0.04, col);
      } else {
        ring(c, X + 2 * D, y - height * 0.54, q * 0.56, col, q * 0.13);
        ring(c, X + 2 * D, y - height * 0.54, q * 0.56, ink);
        segment(c, X, y - height * 0.54, X, y, ink, q * 0.035);
      }
    }
    if (s.mode === 0 && j % 3 === 0) {
      panel(c, x - wid, y - height, wid * 2, -q * 0.11, col);
      panel(c, x - wid, y - height, wid * 2, q * 0.025, ink);
    }
    if (s.mode === 3) panel(c, x - wid, y, wid * 2, q * 0.028, col);
  }
  c.globalAlpha = 1;
  const pos = -w / 2 + 18;
  panel(c, pos, h / 2 - 45, 88, 28, paper);
  label(c, "STOP 0" + (pick + 1), pos + 44, h / 2 - 31, "12px monospace", ink);
}

export function gestures({ c, w, h, s, t, p, pick, x, y, value }: Plate) {
  const [paper, ink, ...colors] = s.colors,
    L = t * tau + s.phase,
    u = min(w, h);
  const count = 40 + s.count * 7,
    angle = (s.angle * tau) / 360;
  const X = x * w,
    Y = y * h,
    sign = pick % 2 ? -1 : 1;
  const at = Math.round(value * 4) + 2;
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996 + angle,
      L1 = L * (1 + (i % 3)),
      v = i / count;
    const q = s.wave[i % 16] / 100;
    const startX = w * (0.44 * Math.sqrt(v) * cos(a + L) + 0.09 * sin(v * 7 + L1));
    const startY = h * (0.45 * Math.sqrt(v) * sin(a + L) + 0.14 * cos(v * 14 + L));
    const dx = X - startX,
      dy = Y - startY,
      dist = hypot(dx, dy) / u;
    const k = sign * (0.52 + 0.33 * sin(L1)) * Math.exp(-dist * (1.4 + p));
    const px = startX + dx * k,
      py = startY + dy * k;
    const color = colors[i % 5];
    const A = Math.atan2(dy, dx) + sin(dist * 7 + L1) * 0.52;
    const size = u * (0.034 + 0.073 * q + 0.057 * p);
    if (s.mode === 0) {
      c.beginPath();
      c.moveTo(X, Y);
      c.quadraticCurveTo(px - u * 0.1, py + sin(L + i) * u * 0.12, px, py);
      c.strokeStyle = color + "98";
      c.stroke();
      glyph(c, s.shape, px, py, size, A, color, paper);
    }
    if (s.mode === 1) {
      c.save();
      c.translate(px, py);
      c.rotate(A);
      const radius = size * 1.6;
      c.fillStyle = tone(c, -radius, 0, radius, 0, ink, color, colors[(i + 1) % 5], paper);
      c.beginPath();
      c.moveTo(-radius, 0);
      c.lineTo(0, -size * 0.37);
      c.lineTo(radius, 0);
      c.lineTo(0, size * 0.37);
      c.closePath();
      c.fill();
      segment(c, -radius, 0, radius, 0, paper);
      c.restore();
    }
    if (s.mode === 2) {
      const anchor = Math.round(a * at) / at;
      const dx1 = cos(anchor) * size,
        dy1 = sin(anchor) * size;
      segment(c, px - dx1, py - dy1, px, py, color, size * 0.15);
      disk(c, px, py, size * 0.28, ink);
      disk(c, px, py, size * 0.2, color);
    }
    if (s.mode === 3) {
      const frame = (i / count + t * (1 + (i % 2))) % 1;
      const amp = u * frame * sign * (0.37 + q * 0.34);
      const tx = X + cos(a) * amp,
        ty = Y + sin(a) * amp + u * frame * frame * (0.44 - p);
      ring(c, tx, ty, size * (0.7 - frame * 0.6), color, size * 0.056);
      glyph(c, s.shape, tx, ty, size * (0.66 - frame * 0.55), A, ink, paper);
    }
    if (s.mode === 4) {
      const arc = a + L + sign * at * 0.31,
        delta = tau * (0.3 + 0.56 * q);
      ring(c, px, py, size * 0.72, color, size * 0.13, arc, arc + delta);
      segment(
        c,
        px - size * 0.48 * cos(A),
        py - size * 0.48 * sin(A),
        px + size * 0.48 * cos(A),
        py + size * 0.48 * sin(A),
        ink,
        1.4,
      );
      disk(c, px, py, size * 0.11, ink);
    }
  }
  ring(c, X, Y, u * 0.043, ink, 1.5);
  disk(c, X, Y, u * 0.017, ink);
}

function overprint(
  c: Ctx,
  x: number,
  y: number,
  A: number,
  s: number,
  mode: number,
  ink: string,
  paper: string,
) {
  c.save();
  c.translate(x, y);
  c.rotate(A);
  if (mode === 0) {
    poly(
      c,
      [
        [-s, 0],
        [0, -0.18 * s],
        [s, 0],
        [0, 0.18 * s],
      ],
      ink,
      paper,
    );
  } else if (mode === 1) {
    ring(c, 0, 0, s * 0.54, ink, s * 0.071);
    ring(c, 0, 0, s * 0.75, ink, 1);
  } else {
    segment(c, -s, -s * 0.32, s, s * 0.32, ink, s * 0.075);
    segment(c, -s, s * 0.32, s, -s * 0.32, ink, s * 0.075);
    disk(c, 0, 0, s * 0.22, paper);
  }
  c.restore();
}

export function fusion({ c, w, h, s, t, p, pick, value }: Plate) {
  const [paper, ink, ...colors] = s.colors,
    u = min(w, h),
    L = t * tau + s.phase;
  const n = 48 + s.count * 4;
  const g = tone(c, 0, -h / 2, 0, h / 2, paper, colors[4] + "70", paper);
  c.fillStyle = g;
  c.fillRect(-w / 2, -h / 2, w, h);
  for (let i = 0; i < n; i++) {
    const a = i / n,
      A = a * tau + L,
      F = 0.35 + (0.65 * s.wave[i % 16]) / 100;
    const radius = u * (0.28 + 0.21 * sin(A * 3 + p * tau));
    const color = colors[(i + s.form) % 5];
    c.save();
    c.translate(w * 0.075 * cos(L + p * 6), h * 0.05 * sin(L * 2 + p * 8));
    if (s.mode === 0) {
      c.rotate(A);
      c.beginPath();
      c.ellipse(0, 0, u * 0.18, u * (0.35 + 0.13 * F), 0.45 * sin(L + i), 0, tau);
      c.strokeStyle = color;
      c.stroke();
      disk(c, 0, -radius, u * 0.022 * F, color);
    } else if (s.mode === 1) {
      const x = w * (a - 0.5),
        y = h * 0.3 * sin(A * (s.form + 2) + p * tau);
      segment(c, x, y, x, -y, ink);
      segment(c, x, y, x + u * 0.1, y, color, 4);
      disk(c, x, -y, u * 0.012, color);
    } else if (s.mode === 2) {
      c.beginPath();
      c.moveTo(-w * 0.7, h * (a - 0.5));
      c.bezierCurveTo(-w * 0.08, -radius, w * 0.18, radius, w * 0.7, h * (0.45 - a));
      c.strokeStyle = color;
      c.lineWidth = u * 0.006;
      c.stroke();
    } else if (s.mode === 3) {
      c.rotate(A);
      panel(c, -u * 0.012, u * 0.06, u * 0.024, radius, color, u * 0.012);
      disk(c, 0, radius + u * 0.081, u * 0.029 * F, color);
    } else {
      const x = w * (a - 0.5),
        y = h * (0.12 - 0.53 * F) + u * 0.12 * sin(A * 4);
      c.beginPath();
      c.moveTo(0, h * 0.65);
      c.quadraticCurveTo(x + radius, y + u * 0.1, x, y);
      c.lineWidth = 1.4;
      c.strokeStyle = color;
      c.stroke();
      glyph(c, s.shape, x, y, u * 0.078, A, color, paper);
    }
    c.restore();
  }
  for (let j = 0; j < 18 + s.form * 2; j++) {
    const q = j / (18 + s.form * 2),
      A = q * tau - L + p * 4;
    const radius = u * (0.16 + 0.29 * value);
    overprint(
      c,
      cos(A) * radius,
      sin(A) * radius * 0.83,
      A + L * 2 + sin(q * 6),
      u * (0.06 + 0.13 * value),
      pick,
      colors[(j + 2) % 5],
      ink,
    );
  }
  glyph(c, s.shape, 0, 0, u * (0.25 + 0.18 * value), p * 4 + L, ink, paper);
}
