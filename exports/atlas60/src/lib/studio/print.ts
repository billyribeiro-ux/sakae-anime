import {
  type Plate,
  type Ctx,
  type Score,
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
const { sin, cos, abs, min } = Math;
export const chapters = ["Origins", "Strata", "Fields", "Bloom", "Afterlight"];
function texture(c: Ctx, s: Score, W: number, H: number, q: number, L: number, count: number) {
  const [paper, ink, ...palette] = s.colors;
  const field = palette[q % 5],
    cell = W / count;
  panel(c, -W / 2, -H / 2, W, H, field);
  c.save();
  c.beginPath();
  c.rect(-W / 2, -H / 2, W, H);
  c.clip();
  for (let j = 0; j < Math.ceil(H / cell); j++)
    for (let i = 0; i < count; i++) {
      const x = -W / 2 + cell * (i + 0.5),
        y = -H / 2 + cell * (j + 0.5);
      const odd = (i + j) % 2,
        idx = (q + 1 + ((i * j + s.form + odd) % 4)) % 5;
      const col = odd ? palette[idx] : i % 2 ? paper : ink;
      const phase = s.phase + sin(i + j + L) * 0.45 + L * (1 + odd);
      if (s.form % 3 === 0 && odd) panel(c, x - cell / 2, y - cell / 2, cell, cell, paper);
      glyph(c, s.shape, x, y, cell * (0.81 + 0.15 * sin(i * 2 + j + L)), phase, col, field);
    }
  c.restore();
}

export function enterprise({ c, w, h, s, t, p, pick, value }: Plate) {
  const [paper, ink, a, b, d, e, f] = s.colors;
  const L = t * tau + s.phase,
    u = min(w, h),
    N = 3 + Math.round(value * 5);
  const serif = s.form % 2 === 0 ? "Fair,serif" : "Beyond,sans-serif";
  const back = [f + "58", b + "36", e + "63", a + "25"][pick];
  panel(c, -w / 2, -h / 2, w, h, back);
  for (let j = -1; j < 6; j++)
    segment(c, -w / 2, -h / 2 + h * j * 0.26, w / 2, -h / 2 + h * (j - 0.24) * 0.26, ink + "24");
  c.rotate(0.16 * sin(L) + 0.29 * (p - 0.5));
  if (s.mode === 0) {
    for (let i = -1; i <= 1; i++) {
      c.save();
      c.translate(i * u * 0.263, u * 0.09 * sin(L + i * 2));
      c.rotate(i * 0.16);
      const W = u * 0.264,
        H = W * 1.96;
      panel(c, -W / 2 + 7, -H / 2 + 14, W, H, ink + "50", W * 0.07);
      panel(c, -W / 2, -H / 2, W, H, paper, W * 0.07);
      c.translate(0, H * 0.035);
      texture(c, s, W, H * 0.53, (pick + i + 5) % 5, L + i, N);
      label(c, s.name, 0, -H * 0.345, W * 0.26 + "px " + serif, ink);
      label(c, s.theme.toUpperCase(), 0, H * 0.33, W * 0.079 + "px monospace", ink);
      disk(c, 0, -H * 0.48, W * 0.044, ink);
      c.restore();
    }
  } else if (s.mode === 1) {
    const W = u * 0.82;
    c.rotate(s.angle * 0.004);
    panel(c, -W * 0.49, -W * 0.48, W, W, ink + "51");
    texture(c, s, W, W, pick, L, N + 2);
    for (let i = 0; i < 4; i++) {
      const g = tone(
        c,
        W * (-0.5 + i / 4),
        0,
        W * (-0.25 + i / 4),
        0,
        ink + "57",
        ink + "08",
        paper + "51",
        ink + "18",
      );
      c.fillStyle = g;
      c.fillRect(W * (-0.5 + i / 4), -W / 2, W / 4, W);
    }
    panel(c, -W / 2, W * 0.291, W * 0.31, W * 0.13, paper);
    label(c, s.name, -W * 0.345, W * 0.35, W * 0.083 + "px " + serif, ink);
  } else if (s.mode === 2) {
    const W = u * 0.58,
      H = W * 1.32;
    c.rotate(-0.1);
    panel(c, -W / 2 + 8, -H / 2 + 14, W, H, ink + "63");
    for (let i = 6; i >= 0; i--) panel(c, -W / 2 + i, -H / 2 + i, W, H, i % 2 === 0 ? paper : f);
    c.translate(0, H * 0.123);
    texture(c, s, W, H * 0.754, pick, L, N);
    label(c, s.theme, 0, -H * 0.507, W * 0.225 + "px " + serif, ink, "center", W * 0.83);
    c.fillStyle = tone(c, -W / 2, 0, -W * 0.38, 0, ink + "61", paper + "71", ink + "00");
    c.fillRect(-W / 2, -H * 0.623, W * 0.12, H);
    panel(c, -W * 0.35, H * 0.181, W * 0.72, H * 0.12, paper);
    label(
      c,
      s.name.toUpperCase() + "   /   ED. " + (s.edition + 1),
      0,
      H * 0.241,
      W * 0.052 + "px monospace",
      ink,
    );
  } else if (s.mode === 3) {
    const W = u * 0.6,
      H = u * 0.41;
    poly(
      c,
      [
        [-W / 2, -H / 2],
        [-W * 0.36, -H * 0.71],
        [W * 0.64, -H * 0.71],
        [W * 0.5, -H / 2],
      ],
      d,
      ink,
    );
    poly(
      c,
      [
        [W / 2, -H / 2],
        [W * 0.64, -H * 0.71],
        [W * 0.64, H * 0.29],
        [W * 0.5, H / 2],
      ],
      ink,
    );
    texture(c, s, W, H, pick, L, N);
    panel(c, -W * 0.11, -H * 0.5, W * 0.22, H, paper);
    c.rotate(-tau / 4);
    label(c, s.name, 0, 0, W * 0.11 + "px " + serif, ink);
  } else {
    const W = u * 0.61,
      H = u * 0.41;
    c.save();
    c.translate(-W * 0.18, -H * 0.31);
    c.rotate(-0.23);
    panel(c, -W / 2, -H / 2, W, H, ink);
    panel(c, -W / 2 + 1, -H / 2 + 1, W - 2, H - 2, paper);
    label(c, s.name, -W * 0.44, -H * 0.3, W * 0.155 + "px " + serif, ink, "left");
    for (let i = 0; i < 5; i++)
      segment(c, -W * 0.44, H * (-0.1 + i * 0.095), W * 0.41, H * (-0.1 + i * 0.095), ink + "45");
    c.restore();
    c.translate(W * 0.16, H * 0.31);
    c.rotate(0.12);
    panel(c, -W / 2 + 5, -H / 2 + 10, W, H, ink + "45");
    texture(c, s, W, H, pick, L, N);
    disk(c, 0, 0, W * 0.207, paper);
    glyph(c, s.shape, 0, 0, W * 0.32, L, ink, paper);
  }
}

function cover(c: Ctx, s: Score, w: number, h: number, i: number, L: number) {
  const [paper, ink, ...colors] = s.colors;
  const field = colors[(i + s.form) % 5],
    col = colors[(i + s.form + 2) % 5];
  panel(c, -w / 2 + 6, -h / 2 + 9, w, h, ink + "48");
  panel(c, -w / 2, -h / 2, w, h, ink);
  panel(c, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, paper);
  const r = min(w, h);
  c.save();
  c.beginPath();
  c.rect(-w * 0.468, -h * 0.477, w * 0.936, h * 0.721);
  c.clip();
  panel(c, -w * 0.47, -h * 0.48, w * 0.94, h * 0.735, field);
  c.translate(0, -h * 0.12);
  if (i === 0) {
    for (let j = 0; j < 10; j++) {
      c.rotate(tau / 10);
      glyph(c, s.shape, 0, r * 0.26, r * 0.29, L, j % 2 ? col : ink, field);
    }
    disk(c, 0, 0, r * 0.136, paper);
  } else if (i === 1) {
    for (let j = 0; j < 10; j++) {
      c.rotate(0.22 + sin(L) * 0.09);
      panel(
        c,
        -w * (0.5 - j * 0.04),
        -h * 0.24,
        w * (1 - j * 0.08),
        h * 0.48,
        colors[(j + s.form) % 5],
      );
    }
  } else if (i === 2) {
    for (let j = -2; j < 3; j++)
      for (let k = -2; k < 3; k++)
        glyph(
          c,
          s.shape,
          k * r * 0.225,
          j * r * 0.225,
          r * 0.2,
          L + j * 0.31,
          abs(j + k) % 2 ? ink : paper,
          field,
        );
  } else if (i === 3) {
    for (let j = 0; j < 5; j++)
      glyph(
        c,
        (s.shape + 3) % 10,
        cos(L + (j * tau) / 5) * r * 0.19,
        sin(L + (j * tau) / 5) * r * 0.19,
        r * 0.49,
        L + j,
        colors[j],
        paper,
      );
  } else {
    for (let j = 0; j < 14; j++)
      ring(
        c,
        0,
        0,
        (0.04 + j * 0.039) * r,
        j % 2 ? paper : col,
        r * 0.018,
        L + j * 0.33,
        L + j * 0.33 + 5.8,
      );
    glyph(c, s.shape, 0, 0, r * 0.32, L, ink, field);
  }
  c.restore();
  label(c, chapters[i], -w * 0.43, h * 0.366, w * 0.15 + "px Fair,serif", ink, "left", w * 0.69);
  label(c, "0" + (i + 1), w * 0.425, h * 0.36, w * 0.064 + "px monospace", ink, "right");
}
export function navigation({ c, w, h, s, t, p, pick }: Plate) {
  const L = t * tau + s.phase,
    u = min(w, h);
  for (const i of [-2, 2, -1, 1, 0]) {
    const id = (pick + 5 + i) % 5;
    c.save();
    let W = u * 0.52;
    const sway = u * 0.03 * sin(i + L + p * tau);
    if (s.mode === 0) {
      c.translate(i * W * 0.175, sway + i * W * 0.077);
      c.rotate(i * (0.26 + 0.13 * p) + 0.08 * sin(L));
    } else if (s.mode === 1) {
      const A = i * (0.95 + 0.23 * p);
      c.translate(w * 0.39 * sin(A), -h * 0.195 * cos(A) + sway);
      W *= i === 0 ? 0.74 : 0.53;
      c.rotate(-A * 0.62);
    } else if (s.mode === 2) {
      W *= i === 0 ? 1 : 0.79;
      c.translate(i * W * (1.17 + 0.1 * p), sway);
      c.rotate(sway * 0.004 + i * 0.053);
    } else if (s.mode === 3) {
      if (i === 0) W *= 0.74;
      else {
        W *= 0.55;
        c.translate(Math.sign(i) * w * 0.317, (abs(i) - 1.5) * h * 0.53);
      }
      c.translate(sway, sway);
      c.rotate(0.13 * (p - 0.5));
    } else {
      c.translate(i * W * (0.26 + 0.26 * p), i * h * 0.24 + sway);
      W *= i === 0 ? 0.81 : 0.62;
    }
    cover(c, s, W, W * 1.31, id, L + i + p * 4);
    c.restore();
  }
}
export function adaptive({ c, w, h, s, t, p, pick, value }: Plate) {
  const [paper, ink, ...colors] = s.colors;
  const L = t * tau + p * 3 + s.phase,
    i = Math.round(value),
    isWide = pick === 2,
    ratio = [0.62, 0.89, 1.57][pick];
  const W = min(w * 0.9, h * 0.875 * ratio),
    H = W / ratio,
    u = min(W, H),
    field = colors[(s.form + i) % 5];
  const face = s.form % 2 ? "Beyond,sans-serif" : "Fair,serif";
  panel(c, -w / 2, -h / 2, w, h, colors[4] + "4A");
  panel(c, -W * 0.5 + 5, -H * 0.5 + 8, W, H, ink + "49");
  panel(c, -W * 0.5, -H * 0.5, W, H, ink);
  panel(c, -W * 0.5 + 1, -H * 0.5 + 1, W - 2, H - 2, paper);
  const top = -H * 0.5;
  label(
    c,
    s.theme.toUpperCase() + "  /  " + (i + 1),
    -W * 0.436,
    top + u * 0.08,
    u * 0.04 + "px monospace",
    ink,
    "left",
  );
  glyph(c, s.shape, W * 0.408, top + u * 0.08, u * 0.078, L, ink, paper);
  segment(c, -W * 0.436, top + u * 0.133, W * 0.436, top + u * 0.133, ink);
  const tx = isWide ? -W * 0.232 : 0,
    ty = isWide ? 0 : top + u * 0.253;
  label(
    c,
    chapters[i],
    tx,
    ty,
    u * (isWide ? 0.215 : 0.175) + "px " + face,
    ink,
    "center",
    W * (isWide ? 0.42 : 0.88),
  );
  if (isWide) {
    label(c, s.name.toUpperCase(), tx, ty + 0.174 * u, u * 0.046 + "px monospace", ink);
  }
  const cx = isWide ? W * 0.225 : 0,
    cy = isWide ? 0.061 * H : u * 0.154;
  const X = isWide ? W * 0.414 : W * 0.876,
    Y = isWide ? H * 0.664 : H - u * 0.51;
  c.save();
  c.translate(cx, cy);
  c.beginPath();
  c.rect(-X / 2, -Y / 2, X, Y);
  c.clip();
  if (s.mode === 0) {
    panel(c, -X / 2, -Y / 2, X, Y, field);
    for (let k = 0; k < 8; k++) {
      c.rotate(tau / 8);
      glyph(c, s.shape, 0, Y * 0.29, X * 0.43, L + i, colors[k % 5], paper);
    }
  } else if (s.mode === 1) {
    panel(c, -X / 2, -Y / 2, X, Y * 0.57, field);
    glyph(c, s.shape, X * 0.12 * cos(L), -Y * 0.21, min(Y * 0.52, X * 0.5), L, ink, paper);
    const num = pick === 0 ? 2 : 3;
    for (let k = 0; k < num; k++)
      for (let j = 0; j < 9; j++) {
        const len = (X / num) * (0.9 - s.wave[(j + k) % 16] * 0.003);
        panel(c, -X * 0.5 + (k * X) / num, Y * (0.13 + j * 0.04), len, Y * 0.012, ink);
      }
  } else if (s.mode === 2) {
    for (let k = 0; k < 28; k++) {
      const x = X * (((k % 7) + 0.5) / 7 - 0.5),
        y = Y * ((Math.floor(k / 7) + 0.5) / 4 - 0.5);
      if (k % 5 === i)
        glyph(c, s.shape, x, y, min(X / 8, Y / 5) * (0.8 + 0.27 * sin(k + L * 3)), L, field, paper);
      else label(c, String(k + 1), x, y, min(X / 16, Y / 9) + "px monospace", ink);
    }
  } else if (s.mode === 3) {
    panel(c, -X / 2, -Y / 2, X, Y, field);
    glyph(c, s.shape, X * 0.095 * sin(L * 2), -Y * 0.104, min(X * 0.61, Y * 0.61), L, ink, paper);
    for (let j = 0; j < 50; j++)
      panel(c, X * (j / 58 - 0.43), Y * 0.31, X * 0.000147 * s.wave[(j + i) % 16], Y * 0.127, ink);
  } else {
    texture(c, s, X, Y, (i + 2) % 5, L, 4 + pick);
    disk(c, 0, 0, min(X, Y) * 0.28, paper);
    glyph(c, s.shape, 0, 0, min(X, Y) * 0.44, -L, ink, paper);
  }
  c.restore();
}
