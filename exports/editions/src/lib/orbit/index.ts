import type { Draw } from "../spec";
type Ink = string | CanvasGradient;
const { PI, sin, cos, min, max, abs } = Math,
  T = 2 * PI;
export const draw: Draw = (c, w, h, p, s, u, px, py, drive) => {
  const k = s.kind,
    scale = min(w, h) / 900,
    W = w / scale,
    H = h / scale;
  c.scale(scale, scale);
  const [night, dusk, gas, corona, sun, ion] = p.colors;
  let word = s.seed >>> 0;
  const rand = () => (word = (Math.imul(word, 1664525) + 1013904223) >>> 0) / 4294967296;
  const t = (u - 0.36) * s.seconds,
    side = s.side,
    yaw = (px - 0.5) * 156,
    pitch = (py - 0.5) * 140;
  const track = side * (t * (8 + s.flight * 3) + drive * 92) + yaw;
  const a = s.angle + 0.022 * t + px * 0.08;
  const color = (g: CanvasGradient, ...colors: string[]) => {
    colors.forEach((x, i) => g.addColorStop(i / (colors.length - 1), x));
    return g;
  };
  function disk(x: number, y: number, r: number, ink: Ink, ry = r, ang = 0) {
    c.beginPath();
    c.ellipse(x, y, r, ry, ang, 0, T);
    c.fillStyle = ink;
    c.fill();
  }
  function flare(x: number, y: number, r: number, col: string) {
    disk(
      x,
      y,
      r,
      color(
        c.createRadialGradient(x, y, 0, x, y, r),
        col + "ee",
        col + "50",
        col + "1c",
        col + "00",
      ),
    );
  }
  function line(x: number, y: number, X: number, Y: number, ink: Ink, b = 1) {
    c.strokeStyle = ink;
    c.lineWidth = b;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }
  function box(x: number, y: number, b: number, d: number, f: Ink) {
    c.fillStyle = f;
    c.fillRect(x, y, b, d);
  }
  const y0 = 0.13 + s.height * 0.17;
  const sx = (side > 0 ? 0.22 : 0.78) * W + track * 0.18,
    sy = y0 * H + pitch * 0.1;
  box(
    0,
    0,
    W,
    H,
    color(
      c.createLinearGradient(0, 0, W * 0.42, H),
      ...[
        [night, dusk, night],
        [gas, dusk, night],
        [night, night, dusk],
        [night, dusk, gas],
        [dusk, night, night],
      ][s.light],
    ),
  );
  // A tilted, filamentary nebula. Positions are stable during backward scrubs.
  c.save();
  c.translate(sx, sy);
  c.rotate(a * 0.78);
  c.scale(1, 0.48);
  for (let i = 0; i < 18; i++) {
    const x = (rand() - 0.45) * W * 1.8,
      y = sin(i * 0.88) * 199 + pitch * 0.26 + (rand() - 0.5) * 350;
    c.globalAlpha = 0.14 + rand() * 0.32;
    flare(x, y, 175 + rand() * 456, i % 4 ? gas : corona);
  }
  c.restore();
  for (let i = 0; i < 390; i++) {
    const x = rand() * W * 1.3 - W * 0.15 + track * 0.21,
      y = rand() * H + pitch * 0.08;
    const size = 0.55 + rand() ** 5 * 2;
    c.globalAlpha = 0.36 + 0.3 * cos(t * 0.9 + i) + 0.32 * rand();
    if (i % 39 === 0) {
      flare(x, y, 24, ion);
      line(x - 14, y, x + 14, y, sun, 1.1);
      line(x, y - 11, x, y + 11, sun, 1.1);
    }
    line(x, y, x + size + drive * size * 10, y, sun, size);
  }
  c.globalAlpha = 1;
  if (k !== 4) {
    const R = [18, 39, 72, 5, 122][s.light];
    flare(sx, sy, 238 + R, corona);
    flare(sx, sy, 68 + R, sun);
    disk(sx, sy, R, "#fff9e9");
    if (s.light % 2 === 0)
      line(
        0,
        sy,
        W,
        sy,
        color(c.createLinearGradient(0, 0, W, 0), sun + "00", sun + "66", sun + "00"),
        2,
      );
  }
  const planet = (x: number, y: number, R: number, mode: number, ring = false) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    const tilt = 0.16 + 0.17 * abs(p.inclination);
    const arc = (phase: number) => {
      for (let i = 0; i < 44; i++) {
        const d = R * (1.24 + i * 0.022);
        c.beginPath();
        c.ellipse(0, 0, d, d * tilt, 0, phase, phase + PI);
        c.lineWidth = R * (i % 10 === 3 ? 0.006 : 0.019);
        c.strokeStyle = [sun + "a3", gas + "c4", corona + "d9", sun + "61", dusk + "3e"][
          Math.floor(i / 4) % 5
        ];
        c.stroke();
      }
    };
    if (ring) arc(PI);
    const l = sx < x ? -1 : 1;
    disk(
      0,
      0,
      R * 1.04,
      color(
        c.createRadialGradient(0, 0, 0.94 * R, 0, 0, R * 1.04),
        ion + "00",
        ion + "80",
        ion + "00",
      ),
    );
    disk(0, 0, R, color(c.createLinearGradient(-R, -R, R, R), sun, corona, gas, dusk));
    c.save();
    c.clip();
    c.rotate(-a * 0.64 + p.inclination * 0.24);
    for (let j = 0; j < 68; j++) {
      const f = rand(),
        q = rand(),
        m = rand();
      const paint = [sun + "5d", corona + "9e", dusk + "70", ion + "41", night + "40"][j % 5];
      if (mode % 2 === 0) {
        const b = R * (2 * f - 1);
        c.beginPath();
        for (let i = -18; i <= 18; i++)
          c.lineTo(
            (i * R) / 16,
            b +
              R *
                (sin(i * 0.27 + t * 0.28 + f * 23) * 0.026 +
                  cos(i * 0.61 - t * 0.27 + f * 18) * 0.018),
          );
        c.strokeStyle = paint;
        c.lineWidth = R * (0.006 + 0.058 * q * q);
        c.stroke();
      } else {
        const lon = f * T + t * 0.105;
        const lat = (q - 0.5) * PI;
        const xx = sin(lon) * cos(lat) * R,
          yy = sin(lat) * R;
        const r = R * (0.007 + 0.12 * m * m);
        c.globalAlpha = max(0, cos(lon));
        disk(xx, yy, r, paint, r * 0.66, lon);
        disk(xx, yy + r * 0.16, r * 0.78, night + "49", r * 0.43, lon);
      }
    }
    c.restore();
    disk(
      0,
      0,
      R,
      color(
        c.createRadialGradient(l * R * 0.78, -R * 0.42, R * 0.12, l * R * 0.78, -R * 0.42, R * 1.7),
        sun + "08",
        night + "2b",
        night + "d5",
        night + "fc",
        "#030611",
      ),
    );
    disk(
      0,
      0,
      R,
      color(
        c.createRadialGradient(0, 0, R * 0.932, 0, 0, R),
        sun + "00",
        corona + "24",
        sun + "ac",
      ),
    );
    if (ring) arc(0);
    c.restore();
  };
  const zoom = s.lens * (1 + 0.19 * sin(t * 0.37) + drive * 0.18);
  const cx = W * (0.5 + 0.16 * side) + track * 0.54,
    cy = H * (0.44 + 0.036 * (s.height - 2)) + pitch * 0.6 + sin(t * 0.34) * 60;
  if (k === 4) {
    const r = 258 * zoom;
    flare(cx, cy, r * 2.2, corona);
    for (let j = 0; j < 240; j++) {
      const ang = j * 2.39996,
        b = r * (1.03 + 0.51 * rand() ** 4 + 0.036 * cos(ang * 9 + t));
      line(cx, cy, cx + cos(ang) * b, cy + sin(ang) * b, sun + "29", 1.9);
    }
    disk(cx, cy, r, sun);
    disk(cx + 18 * sin(t * 0.47), cy, r * 0.985, night);
    flare(cx + r * cos(t * 0.36), cy + r * sin(t * 0.36), 90, sun);
  } else if (k === 5 || k === 15) {
    for (let j = 0; j < (k === 5 ? 2 : 3); j++) {
      const q = t * 0.27 + p.inclination + (j * T) / (k === 5 ? 2 : 3);
      planet(
        W * 0.5 + 220 * cos(q) * zoom + track * 0.3,
        H * 0.5 + sin(q) * 155 + pitch * 0.5,
        (110 + j * 53) * zoom,
        s.terrain + j,
        j === 0 && k === 15,
      );
    }
  } else if ([1, 9, 11, 13].includes(k)) {
    const r = max(H, W) * (0.67 + 0.08 * s.terrain) * zoom;
    planet(
      k === 1 ? (side > 0 ? W + r * 0.55 : -r * 0.55) + track * 0.2 : cx,
      k === 1 ? cy : H * 0.53 + r + pitch * 0.35 + sin(t * 0.5) * 62,
      r,
      s.terrain,
      k === 11,
    );
  } else {
    planet(
      cx,
      cy,
      ([0, 6, 8, 10, 14].includes(k) ? 197 : 92) * zoom,
      s.terrain,
      k === 0 || k === 10,
    );
  }
  if (k === 9 || k === 10) {
    for (let j = 0; j < 31; j++) {
      c.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = i / 80;
        c.lineTo(
          x * W,
          H *
            (0.34 +
              0.09 * sin(x * 9 + t * 0.37) +
              0.06 * cos(x * 18 + t * 0.59) +
              0.1 * sin(x * 3 + a)) +
            j * (3 + 2 * sin(x * 10 + t)) +
            pitch * 0.3,
        );
      }
      c.strokeStyle = j % 3 ? ion + "33" : sun + "29";
      c.lineWidth = 4;
      c.stroke();
    }
  }
  function spacecraft(x: number, y: number, z: number, roll: number, station: boolean) {
    c.save();
    c.translate(x, y);
    c.rotate(roll);
    c.scale(z, z);
    const metal = color(
      c.createLinearGradient(-29, 0, 29, 0),
      dusk,
      corona,
      "#fffde9",
      "#ccd5de",
      "#425472",
      night,
    );
    if (station) {
      c.save();
      c.rotate(t * 0.12);
      for (let i = 0; i < 12; i++) {
        c.rotate(PI / 6);
        line(0, 0, 0, 131, sun, 4);
        line(0, 0, 2, 131, dusk, 2);
      }
      for (let i = 0; i < 72; i++) {
        c.rotate(T / 72);
        box(-6, 113, 12, 23, i % 4 === 0 ? corona : "#c2c5d6");
        box(-5, 120, 9, 8, night);
        box(-4, 122, 6, 2, ion);
      }
      c.restore();
    }
    for (const dir of [-1, 1]) {
      c.save();
      c.scale(dir, 1);
      const width = p.array * 20 + 32;
      for (let j = 0; j < (p.bus % 2 ? 2 : 1); j++) {
        const b = (j * 2 - 1) * (p.bus % 2 ? 37 : 8);
        box(0, b - 3, width + 50, 6, metal);
        c.save();
        c.translate(45, b);
        c.scale(1, 0.76 + 0.23 * sin(t * 0.57 + dir));
        box(0, -31, width, 62, sun);
        for (let i = 0; i < width / 11 - 1; i++)
          for (let v = -2; v <= 2; v++)
            box(2 + i * 11, v * 12 - 5, 10, 11, (i + v) % 3 ? "#193b74" : "#41679b");
        box(0, -2, width, 4, night);
        c.restore();
      }
      c.restore();
    }
    flare(0, 81, 19 + drive * 86, ion);
    disk(0, 74 + 22 * drive, 6 + 4 * drive, ion, 17 + 42 * drive);
    box(-20, 44, 40, 23, gas);
    box(-29, -51, 58, 106, metal);
    for (let i = 0; i < 5; i++) {
      box(-30, -48 + i * 24, 60, 4, night);
      box(7, -43 + i * 21, 8, 7, i % 2 ? corona : ion);
    }
    box(-14, -62, 28, 13, metal);
    line(0, -66, 0, -99, sun, 3);
    disk(0, -71, 44, metal, 16, 0.1);
    disk(0, -75, 42, night, 11, 0.1);
    disk(0, -99, 4, sun);
    c.restore();
  }
  const shipX = W * (0.5 - 0.18 * side) + track * 0.61,
    shipY = 0.62 * H + sin(t * 0.43) * 94 + pitch * 0.68;
  if ([2, 8, 13].includes(k)) spacecraft(cx, cy, (k === 13 ? 2.15 : 1.37) * zoom, a + 1.6, true);
  if (k === 7 || k === 12) {
    for (let j = 0; j < 2 + p.streams; j++) {
      const x = W * ((j + 0.5) / (2 + p.streams)) + t * 43 * side,
        y = H * (0.24 + rand() * 0.45) + t * 48 + pitch;
      const g = color(
        c.createLinearGradient(x, y, x - 290 * side, y - 310),
        sun,
        ion + "60",
        ion + "00",
      );
      line(x, y, x - 290 * side, y - 310, g, 4 + j * 2);
      flare(x, y, 36 + j * 5, ion);
      disk(x, y, 3 + j, sun);
    }
  }
  if (k === 3 || k === 14) {
    for (let j = 0; j < 64; j++) {
      const depth = (j + 1) / 64,
        r = (8 + rand() ** 2 * 65) * depth;
      const x = W * (rand() * 1.6 - 0.3) + track * depth * 1.6;
      const y = rand() * H + pitch * depth + sin(j + t * 0.32) * 62;
      c.save();
      c.translate(x, y);
      c.rotate(0.23 * t + j);
      c.beginPath();
      for (let i = 0; i < 9; i++) {
        const R = r * (0.7 + rand() * 0.5);
        c.lineTo(R * cos((T * i) / 9), R * sin((T * i) / 9));
      }
      c.closePath();
      c.fillStyle = color(c.createLinearGradient(0, -r, 0, r), sun, gas, night, night);
      c.fill();
      c.restore();
    }
  }
  const hero = [2, 3, 7, 8, 13].includes(k);
  spacecraft(
    shipX,
    shipY,
    zoom * (hero ? 0.86 : 0.32) + 0.1 * drive,
    a + side * 0.83 + sin(t * 0.32) * 0.22,
    false,
  );
  if (k === 6 || k === 14) {
    for (let j = 0; j < 3; j++) {
      const base = H * (0.69 + j * 0.095);
      c.beginPath();
      c.moveTo(0, H);
      for (let i = 0; i <= 128; i++) {
        const q = ((W * i) / 128 + track * (j + 1) * 0.58) / 170;
        c.lineTo(
          (W * i) / 128,
          base + 33 * sin(q * 1.8 + j) + 18 * cos(q * 3.5) + 6 * sin(q * 13) + pitch * 0.32,
        );
      }
      c.lineTo(W, H);
      c.fillStyle = [gas, dusk, night][j];
      c.fill();
    }
    const x = W * (0.5 + 0.19 * side) - track * 0.37;
    c.save();
    c.translate(x, H * 0.81 + pitch * 0.3);
    disk(0, 0, 94, color(c.createLinearGradient(-90, -74, 75, 2), sun, dusk, night), 85);
    box(-115, -3, 230, 95, night);
    for (let j = -8; j <= 8; j++) box(j * 12, -2, 5, 10, j % 3 ? corona : ion);
    c.rotate(-0.31 + t * 0.05);
    box(-17, -148, 34, 81, gas);
    disk(0, -148, 32, sun, 9);
    c.restore();
  }
};
