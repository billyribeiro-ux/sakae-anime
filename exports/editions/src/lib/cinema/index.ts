import { glider } from "./glider";
import type { Draw } from "../spec";

// Entire world is plotted in 1000 vertical units. Layer-specific travel and
// depth are analytic functions of the current shot, so reverse seeks are exact.
const { sin, cos, PI, abs, min, max, floor, sqrt } = Math;
const tau = 2 * PI;
function frac(n: number) {
  return n - floor(n);
}
function tint(col: string, amount: number) {
  return (
    col +
    Math.round(max(0, min(1, amount)) * 255)
      .toString(16)
      .padStart(2, "0")
  );
}
function mix(a: string, b: string, t: number) {
  const n = parseInt(a.slice(1), 16),
    m = parseInt(b.slice(1), 16);
  let out = "#";
  for (let k = 16; k >= 0; k -= 8) {
    const x = (n >> k) & 255,
      y = (m >> k) & 255;
    out += Math.round(x + (y - x) * t)
      .toString(16)
      .padStart(2, "0");
  }
  return out;
}
type Pigment = string | CanvasGradient;
export const draw: Draw = (c, w, h, film, shot, u, x, y, action, incoming) => {
  const W = (1000 * w) / h,
    H = 1000,
    L = min(W, H),
    low = -W * 0.3 - 240,
    high = W * 1.3 + 240;
  const { lens, site, frame, camera, speed, fov, bearing, bank, obstruction } = shot;
  const cast = film.actor,
    event = film.occurrence;
  const tracking = film.tracking;
  const cue = film.scenes.indexOf(shot);
  const lead = incoming ?? film.scenes.at(cue - 1)!.blend;
  const loop =
    (tau *
      (film.scenes.slice(0, cue).reduce((total, s) => total + s.seconds, 0) +
        u * (shot.seconds + lead) -
        lead)) /
    film.duration;
  const shift = (x - 0.5) * L * 0.14,
    rise = (y - 0.5) * L * 0.1,
    t = u * shot.seconds,
    wind = t * speed;
  const seed = shot.seed * 3.931;
  const noise = (i: number) => frac(sin(i * 17.12 + seed) * 34592.869);
  const { phase } = film;
  const angle = wind * 0.36 + phase,
    drift = (u - 0.5) * L * speed;
  const palette = film.colors.map((col: string, i: number) =>
    mix(col, shot.mood[i], 0.38 + 0.28 * sin(u * PI + phase) + 0.15 * action),
  );
  const [top, mid, dusk, rim, light, ink] = palette;
  const accent = film.band;
  const rock = mix(mid, ink, 0.51),
    near = mix(ink, top, 0.18),
    fade = mix(mid, rim, 0.45);
  const horizon = tracking
    ? 745 + 15 * sin(loop * 3) + rise * 0.25
    : shot.height * H + rise * 0.7 + [0, -70, 75, 15, -16][lens] + 26 * cos(angle * 0.61);
  const sunX = tracking
    ? W * (0.72 + 0.038 * cos(loop)) + shift * 0.24
    : W * (0.22 + 0.56 * bearing) + shift * 0.42 + L * 0.06 * sin(angle * 0.56);
  const sunY = tracking
    ? 186 + L * 0.023 * sin(loop * 2)
    : horizon * (0.24 + 0.42 * noise(91)) + 0.042 * L * cos(angle * 0.43);
  const sunR = tracking ? L * 0.131 : L * (0.076 + 0.143 * noise(159)) * fov;
  const rect = (p: Pigment, px: number, py: number, pw: number, ph: number) => {
    c.fillStyle = p;
    c.fillRect(px, py, pw, ph);
  };
  const path = (a: number[]) => {
    c.beginPath();
    c.moveTo(a[0], a[1]);
    for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
  };
  const fill = (p: Pigment) => {
    c.fillStyle = p;
    c.fill();
  };
  const line = (p: Pigment, r: number, ...a: number[]) => {
    path(a);
    c.strokeStyle = p;
    c.lineWidth = r;
    c.stroke();
  };
  const poly = (p: Pigment, ...a: number[]) => {
    path(a);
    fill(p);
  };
  const oval = (p: Pigment, px: number, py: number, rx: number, ry = rx, rot = 0) => {
    c.beginPath();
    c.ellipse(px, py, rx, ry, rot, 0, tau);
    fill(p);
  };
  const halo = (px: number, py: number, r: number, p: string, a: number) => {
    const g = c.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, tint(p, a));
    g.addColorStop(0.32, tint(p, 0.4 * a));
    g.addColorStop(1, tint(p, 0));
    rect(g, px - r, py - r, 2 * r, 2 * r);
  };
  const shade = (a: number, b: number, ...cols: string[]) => {
    const g = c.createLinearGradient(0, a, 0, b);
    cols.forEach((col, i) => g.addColorStop(i / (cols.length - 1), col));
    return g;
  };
  const pose = (px: number, py: number, z: number, r = 0) => {
    c.save();
    c.translate(px, py);
    c.rotate(r);
    c.scale(z, z);
  };
  const finish = () => c.restore();
  c.save();
  c.scale(h / H, h / H);
  c.lineJoin = "round";
  c.lineCap = "round";
  if (film.mirror < 0) {
    c.translate(W, 0);
    c.scale(-1, 1);
  }
  const base = c.getTransform();
  const dolly = tracking
    ? 1.015 + u * 0.021
    : 1 +
      abs(bank) * 1.3 +
      [0.046 * u, 0.12 * (1 - u), 0.16 * u, 0.14 * abs(u - 0.5), 0.09 * (1 - u)][lens];
  c.translate(W / 2, H / 2);
  c.rotate(bank * sin(u * PI + 0.3));
  c.scale(dolly, dolly);
  c.translate(-W / 2, -H / 2);
  rect(shade(-68, horizon, top, mid, dusk, rim), low, -400, high - low, H + 800);
  // Sky optics, orbit and illumination.
  if ([1, 3, 5, 7, 8].includes(event)) {
    for (let i = 0; i < 95; i++) {
      const px = noise(i + 13) * W,
        py = horizon * noise(336 + i) * 0.8;
      oval(tint(light, 0.24 + 0.21 * sin(i + wind)), px, py, 1.8 * noise(i + 13.3) + 0.24);
    }
  }
  if (event === 5) {
    for (let j = 0; j < 4; j++) {
      const dy = j * 26 + 140;
      c.beginPath();
      c.moveTo(low, -300);
      for (let i = 0; i <= 90; i++) {
        const px = low + ((high - low) * i) / 90;
        c.lineTo(px, dy + 64 * cos(px * 0.012 + angle + j * 0.45) + 71 * sin(px * 0.004 - angle));
      }
      c.lineTo(high, -340);
      fill(shade(-60, dy + 62, "#54ffde00", tint(light, 0.032), tint("#7fffd2", 0.16 + 0.04 * j)));
    }
  }
  halo(sunX, sunY, sunR * 3, rim, 0.57);
  if (event === 1) {
    halo(sunX, sunY, sunR * 1.73, light, 0.84);
    oval(light, sunX, sunY, sunR * 1.04);
    const eclipse = sunX + sunR * (u - 0.53) * 1.5;
    oval(shade(sunY - sunR, sunY + sunR, top, ink), eclipse, sunY - 3, sunR);
    halo(sunX + sunR * cos(PI * u), sunY + sunR * sin(PI * u), sunR * 0.52, light, 0.82);
  } else if (event === 3) {
    c.save();
    if (tracking) c.setTransform(base);
    pose(sunX, sunY, sunR, tracking ? -0.32 : bank * 4 - 0.27);
    const rings = (a: number) => {
      for (let i = 0; i < 13; i++) {
        c.beginPath();
        c.ellipse(0, 0, 1.21 + i * 0.081, 0.22 + i * 0.025, 0, a, a + PI);
        c.lineWidth = i === 3 ? 0.055 : 0.01 + 0.014 * noise(i);
        c.strokeStyle = tint(light, 0.25 + noise(i + 0.7) * 0.53);
        c.stroke();
      }
    };
    rings(PI);
    const globe = c.createRadialGradient(-0.61, -0.81, 0.1, 0, 0, 1.15);
    [light, rim, dusk, mid, top].forEach((k, i) => globe.addColorStop(i / 4, k));
    oval(globe, 0, 0, 1);
    c.save();
    c.clip();
    for (let i = 0; i < 48; i++) {
      const yy = (i - 24) / 24;
      c.beginPath();
      c.moveTo(-1.1, yy);
      c.quadraticCurveTo(-0.25, yy + 0.19 + 0.022 * cos(i + angle), 1.1, yy - 0.04);
      c.strokeStyle = tint(i % 3 ? top : light, 0.06 + 0.13 * noise(i + 56));
      c.lineWidth = 0.01 + 0.045 * noise(i);
      c.stroke();
    }
    c.restore();
    rings(0);
    c.restore();
    finish();
  } else if (event === 7) {
    for (let j = 0; j < 12; j++) {
      const px = W * (1.25 - frac(noise(j + 54) + wind * 0.12) * 1.6),
        py = 90 + 350 * noise(j + 92) + (W - px) * 0.16;
      const len = 0.05 * L + noise(j) * 0.26 * L;
      const g = c.createLinearGradient(px, py, px + len, py - 0.42 * len);
      g.addColorStop(0, light);
      g.addColorStop(1, tint(light, 0));
      line(g, noise(j + 12) * 3 + 0.5, px, py, px + len, py - 0.42 * len);
      halo(px, py, 17, light, 0.7);
    }
  } else {
    const r = event === 8 ? sunR * 0.69 : event === 2 || event === 6 ? sunR * 0.46 : sunR;
    oval(shade(sunY - r, sunY + r, light, mix(light, rim, 0.45)), sunX, sunY, r);
    if (event === 8)
      oval(tint(light, 0.73), sunX + (sunX > W / 2 ? -1 : 1) * r * 1.63, sunY - r * 0.72, r * 0.39);
    if (event === 0 || event === 4) halo(sunX, sunY, r * 1.4, light, 0.34);
  }
  // Cumulus banks emerge as nested ribbon contours; far and near convection shear separately.
  const banks = (frame % 3) + 3;
  for (let j = 0; j < banks; j++) {
    const px = noise(943 + j) * W + 0.05 * L * wind * (0.55 + j * 0.11) - L * 0.23;
    const py = tracking ? 425 + noise(879 + j) * 145 : 50 + noise(879 + j) * horizon * 0.78;
    const r = L * (0.24 + 0.7 * noise(j + 183));
    const ht = tracking ? 0.068 * r : (event === 9 ? 0.062 : 0.15) * r;
    for (let m = 0; m < 2; m++) {
      c.beginPath();
      c.moveTo(px - r, py);
      for (let k = -18; k <= 18; k++) {
        const a = k / 18;
        c.lineTo(
          px + a * r,
          py -
            ht *
              (0.45 +
                0.23 * cos(9 * a + j + angle * 0.32) +
                0.17 * cos(20 * a + j) +
                0.21 * noise(k + 76 * j)) *
              (1 - a * a) +
            m * 6,
        );
      }
      c.lineTo(px + r, py);
      fill(m === 0 ? tint(light, 0.28) : shade(py - ht, py, tint(mid, 0.66), tint(rim, 0.06)));
    }
  }
  const ridge = (j: number, base: number, amplitude: number, material: Pigment) => {
    const x0 = 0.055 * L * (3 + j),
      slide = shift * (0.35 + j * 0.3) - drift * (0.028 + j * 0.071);
    const pathY = (k: number) =>
      base - amplitude * (0.61 + 0.36 * sin(k * 0.52 + j * 3 + phase) + 0.33 * noise(19 * j + k));
    c.beginPath();
    c.moveTo(low, base + amplitude);
    let last = base;
    for (let k = floor((low - slide) / x0); k <= (high - slide) / x0 + 1; k++) {
      const px = k * x0 + slide,
        py = pathY(k);
      if (site === 12 || site === 17 || site === 9)
        c.bezierCurveTo(px - x0 * 0.59, last, px - x0 * 0.41, py, px, py);
      else
        for (let q = 1; q <= 6; q++) {
          c.lineTo(
            px - x0 * (1 - q / 6),
            last + ((py - last) * q) / 6 - amplitude * 0.12 * noise(33 * k + q),
          );
        }
      last = py;
    }
    c.lineTo(high, H + 400);
    c.lineTo(low, H + 400);
    fill(material);
  };
  for (let j = 0; j < 3; j++) {
    const tone = [mix(dusk, mid, 0.34), mix(dusk, top, 0.51), rock][j];
    const height = (0.31 - j * 0.072) * L * shot.scale;
    ridge(
      j,
      horizon - j * 8,
      height,
      shade(horizon - height * 1.27, horizon, tone, mix(tone, rim, 0.51)),
    );
  }
  // Each landscape uses a distinct construction and a different relationship to the horizon.
  const land = (k: number, material: string, lit: string, n: number) => {
    const value = noise(k + 101 * n);
    const flare = tint(light, 0.72);
    const face = mix(material, lit, 0.36);
    const window = (x0: number, y0: number, r = 1) => rect(flare, x0, y0, r * 2, r * 3);
    switch (site) {
      case 0: {
        poly(
          material,
          -47,
          0,
          -40,
          -31,
          -31,
          -35,
          -18,
          -87,
          -14,
          -95,
          11,
          -100,
          26,
          -85,
          34,
          -28,
          47,
          -17,
          61,
          0,
        );
        poly(face, -31, -35, -18, -87, -14, -95, 11, -100, -3, -89, -13, -37, -39, -17);
        for (let i = 0; i < 7; i++) line(face, 0.62, 5 + i * 2, -83, 15 + i * 4, -9);
        break;
      }
      case 1:
      case 16: {
        if (site === 1) poly(material, -8, 0, -5, -104, 5, -104, 8, 0);
        else {
          c.beginPath();
          c.moveTo(-29, 0);
          c.quadraticCurveTo(-8, -54, -18, -91);
          c.lineTo(18, -91);
          c.quadraticCurveTo(8, -54, 29, 0);
          fill(material);
          poly(face, -25, 0, -18, -24, -14, -64, -16, -88, -10, -88, -11, -27, -17, 0);
        }
        const h0 = site === 1 ? -104 : -91;
        rect(lit, site === 1 ? -6 : -19, h0, site === 1 ? 12 : 38, 3);
        rect(material, -36, -19, 68, 19);
        for (let i = 0; i < 7; i++) window(i * 7 - 28, -15, 1.2);
        for (let i = 0; i < 13; i++) {
          const a = frac((i + wind * 1.1) / 13);
          oval(
            tint(lit, 0.17 * (1 - a)),
            a * 79 + a * 6 * sin(i + angle),
            h0 - a * 65,
            4 + a * 21,
            5 + a * 15,
          );
        }
        break;
      }
      case 2: {
        rect(material, -1.7, -82, 3.4, 83);
        for (let i = 0; i < 9; i++) {
          const r = 5 + i * 1.9,
            v = -100 + i * 8.5;
          poly(
            material,
            -r,
            v + 22,
            0,
            v,
            r,
            v + 24,
            r * 0.39,
            v + 20,
            0.4 * r,
            v + 25,
            -0.3 * r,
            v + 19,
            -0.5 * r,
            v + 24,
          );
        }
        break;
      }
      case 3: {
        const r = 14 + value * 11;
        rect(material, -r, -94, 2 * r, 94);
        rect(face, -r, -94, 0.53 * r, 94);
        rect(material, -r * 0.6, -102, r * 1.2, 9);
        line(material, 1.2, 0, -102, 0, -118);
        oval(light, 0, -118, 1.5);
        for (let i = 0; i < 44; i++)
          if (noise(i * 0.7 + k * 21 + n) > 0.54)
            window(((i % 4) - 1.75) * r * 0.51, -92 + floor(i / 4) * 8, 1.1);
        rect(lit, r * 0.68, -76, 2, 37);
        break;
      }
      case 4:
      case 10: {
        const offset = 42 * (value - 0.5);
        poly(material, -35, 0, -21, -57, offset, -105, 18, -76, 32, 0);
        poly(lit, -35, 0, -21, -57, offset, -105, 1, -28);
        poly(face, offset, -105, 18, -76, 32, 0, 1, -28);
        if (site === 10) line(flare, 1, offset, -105, 1, -28, -35, 0);
        break;
      }
      case 5: {
        rect(material, -17, -74, 34, 74);
        for (let i = 0; i < 4; i++) {
          const r = 23 + 4 * i,
            py = -97 + i * 21;
          rect(face, -r * 0.61, py + 10, 1.22 * r, 12);
          for (let j = -2; j <= 2; j++) window(j * 5, py + 16);
          poly(
            material,
            -r,
            py + 9,
            -r * 0.67,
            py + 10,
            0,
            py,
            0.68 * r,
            py + 10,
            r,
            py + 9,
            r * 0.85,
            py + 14,
            -r * 0.85,
            py + 14,
          );
        }
        line(material, 1, 0, -113, 0, -93);
        oval(lit, 0, -105, 2);
        break;
      }
      case 6: {
        rect(material, -61, -57, 122, 57);
        for (let i = 0; i < 4; i++) {
          const q = -55 + i * 30;
          rect(material, q, -73, 12, 25);
          rect(face, q, -70, 4, 70);
          rect(lit, q, -49, 10, 2);
          if (i < 3) poly(tint(light, 0.54), q + 12, -46, q + 27, -46, q + 27, 0, q + 9, 0);
        }
        line(material, 2, -60, -68, 60, -68);
        break;
      }
      case 7:
      case 18: {
        const r = site === 7 ? 32 : 22;
        for (const s of [-1, 1]) {
          rect(material, r * s - 5, -70, 10, 70);
          rect(face, r * s - 4, -69, 2, 69);
          rect(material, r * s - 7, -71, 14, 6);
          if (site === 18) rect(material, r * s - 6, -95, 12, 28);
        }
        c.beginPath();
        c.arc(0, -67, r, PI, tau);
        c.lineWidth = 8;
        c.strokeStyle = material;
        c.stroke();
        if (site === 18) rect(material, -r - 10, -101, 2 * r + 20, 12);
        else oval(lit, 0, -94, 4 + 2 * sin(angle));
        break;
      }
      case 8: {
        poly(material, -7, 0, -2, -88, 2, -88, 7, 0);
        pose(0, -86, 1, wind * 0.59 + k);
        for (let j = 0; j < 3; j++) {
          c.rotate(tau / 3);
          poly(material, 0, 0, -3, -9, 0, -41, 3, -12);
          line(lit, 0.7, 0, -17, 0, -39);
        }
        oval(lit, 0, 0, 4);
        finish();
        break;
      }
      case 9: {
        poly(material, -53, 0, -50, -80, -34, -87, 0, -89, 31, -95, 53, -79, 62, 0);
        const water = shade(-90, 0, mix(lit, light, 0.61), mix(lit, mid, 0.37), lit);
        poly(water, -31, -87, 10, -88, 21, 0, -35, 0);
        for (let i = 0; i < 9; i++) {
          const q = frac(noise(i + k) + wind * 0.35),
            x0 = i * 4.1 - 26;
          line(tint(light, 0.56), 1, x0, -86 + q * q * 69, x0, -78 + q * q * 76);
          oval(tint(light, 0.24), x0 + sin(angle + i) * 2, -4, 10, 4 + 2 * cos(i + wind));
        }
        break;
      }
      case 11: {
        for (const d of [-54, 54]) {
          rect(material, d - 4, -97, 8, 97);
          rect(lit, d - 4, -97, 8, 3);
        }
        rect(material, -90, -39, 180, 5);
        for (let j = -14; j < 15; j++) {
          const py = -56 - 36 * (j / 14) ** 2;
          line(material, 0.75, j * 4, py, j * 4, -39);
        }
        c.beginPath();
        c.moveTo(-56, -92);
        c.quadraticCurveTo(0, -20, 56, -92);
        c.strokeStyle = material;
        c.lineWidth = 1.6;
        c.stroke();
        break;
      }
      case 12: {
        c.beginPath();
        c.moveTo(-146, 0);
        c.bezierCurveTo(-14, -37, -76, -64, 1, -78);
        c.quadraticCurveTo(25, -64, 140, 0);
        fill(material);
        c.beginPath();
        c.moveTo(-146, 0);
        c.bezierCurveTo(-14, -37, -76, -64, 1, -78);
        c.quadraticCurveTo(-42, -48, 53, 0);
        fill(face);
        break;
      }
      case 13: {
        poly(material, -14, 0, -4, -68, 4, -68, 14, 0);
        pose(0, -74, 1, 0.45 * sin(k + angle * 0.55));
        c.beginPath();
        c.arc(0, -21, 34, 0, PI);
        fill(material);
        oval(face, 0, -21, 34, 4);
        line(lit, 1.4, -29, -21, 0, -42, 28, -21);
        oval(light, 0, -42, 2);
        finish();
        break;
      }
      case 14: {
        const dy = sin(angle + k) * 6;
        c.translate(0, dy);
        poly(material, -20, -12, -20, -91, 7, -100, 7, -19);
        poly(face, 7, -100, 21, -91, 21, -12, 7, -19);
        line(lit, 1.5, 7, -100, 7, -19);
        oval(lit, -7, -73, 4.5);
        line(lit, 1, -7, -73, -7, -29);
        halo(-7, -74, 14, lit, 0.7);
        break;
      }
      case 15: {
        poly(material, -41, -12, 41, -12, 28, -2, -28, 0);
        for (let i = 0; i < 2; i++) {
          const x0 = i * 32 - 16,
            h0 = 93 - i * 22;
          line(material, 1.5, x0, -13, x0, -h0);
          poly(i === 1 ? face : lit, x0 + 1, -h0 + 9, x0 + 22, -26, x0 + 1, -20);
          poly(material, x0 - 1, -h0 + 16, x0 - 17, -26, x0 - 2, -27);
          line(material, 0.8, x0, -h0 + 1, 38, -13);
        }
        break;
      }
      case 17: {
        for (let j = 0; j < 6; j++) {
          const dx = j * 33,
            r = 121 - j * 13;
          rect(material, -r + dx * 0.26, -j * 13 - 10, 2 * r, 13);
          oval(face, dx * 0.26, -j * 13 - 10, r, 7);
          oval(tint(lit, 0.71), dx * 0.26, -j * 13 - 10, r - 5, 4);
        }
        break;
      }
      case 19: {
        rect(material, -71, -61, 142, 8);
        for (let i = -2; i < 3; i++) {
          const x0 = i * 29;
          line(material, 2, x0 - 11, -58, x0 + 9, 0, x0 + 12, -58, x0 - 12, 0, x0 - 11, -58);
          rect(lit, x0 - 11, -61, 19, 2);
        }
        break;
      }
      case 20: {
        for (const s of [-1, 1]) {
          line(material, 4, 0, -58, s * 6, -22, s * 19, 0);
          line(material, 3, 0, -37, s * 13, -68, s * 26, -75);
          for (let j = 0; j < 5; j++)
            oval(material, s * (j * 8 - 4), -78 + 11 * sin(j + value * 4), 19, 10);
        }
        break;
      }
      case 21: {
        poly(material, -18, 0, -8, -68, 8, -68, 18, 0);
        rect(face, -5, -70, 4, 70);
        rect(material, -13, -74, 26, 7);
        rect(material, -9, -87, 18, 14);
        rect(light, -6, -85, 12, 9);
        poly(material, -13, -87, 0, -101, 13, -87);
        const sweep = cos(angle * 1.5 + k);
        const beam = c.createLinearGradient(0, 0, sweep * 166 + 0.01, 0);
        beam.addColorStop(0, tint(light, 0.54));
        beam.addColorStop(1, tint(light, 0));
        poly(beam, 0, -81, 166 * sweep, -101, 166 * sweep, -59);
        halo(0, -80, 18, light, 0.84);
        break;
      }
      case 22: {
        poly(material, -133, 0, -24, -98, 28, -92, 100, 0);
        poly(face, -108, -3, -17, -96, -31, -47, -9, 0);
        line(accent, 2, -21, -92, -32, -55, -51, -43, -58, -23);
        halo(0, -95, 43, accent, 0.95);
        for (let i = 0; i < 12; i++) {
          const q = frac(i / 12 + wind * 0.16);
          oval(tint(material, 0.23 * (1 - q)), q * 70, -91 - 85 * q, 14 + 20 * q, 11 + q * 12);
        }
        break;
      }
      case 23: {
        rect(material, -32, -63, 64, 63);
        oval(material, 0, -63, 32, 32);
        line(material, 2, 0, -93, 0, -110);
        oval(lit, 0, -103, 2);
        rect(face, -32, -62, 64, 3);
        for (let j = 0; j < 7; j++) {
          const a = j * 8 - 24;
          oval(lit, a, -44, 2.4, 5);
          rect(lit, a - 2.4, -44, 4.8, 12);
          line(face, 1, a, -65, 0.35 * a, -89);
        }
        break;
      }
      default: {
        line(material, 2, 0, 0, 0, -102);
        for (let i = 0; i < 5; i++) {
          const px = i * 12 - 24,
            py = -74 + i * 2 + 6 * sin(i * 0.68 + angle);
          line(material, 0.89, px, -89, px, py);
          halo(px, py, 17, accent, 0.61);
          oval(i % 2 ? light : accent, px, py, 5, 8);
          rect(material, px - 3, py - 8, 6, 2);
          line(lit, 1, px, py + 8, px, py + 16);
        }
        line(material, 1.2, -30, -89, 31, -89);
      }
    }
  };
  const wet = [0, 4, 6, 7, 9, 10, 11, 13, 14, 15, 17, 19, 20, 21, 23, 24].includes(site);
  const surface = site === 12 ? mix(dusk, light, 0.67) : mix(mid, rim, 0.65);
  rect(shade(horizon, H + 90, surface, rock, ink), low, horizon - 1, high - low, 500 + H - horizon);
  const span = [
    79, 88, 31, 37, 49, 75, 105, 73, 67, 92, 48, 119, 167, 80, 64, 71, 88, 198, 51, 139, 49, 119,
    187, 57, 83,
  ][site];
  for (let j = 0; j < 2; j++) {
    const material = j === 0 ? mix(mid, ink, 0.35) : mix(top, ink, 0.71);
    const z = (tracking ? 0.85 : 1) * (((j === 0 ? 0.86 : 1.67) * L) / 720) * shot.scale;
    const d = span * z * 0.93;
    const slide = shift * (0.43 + 0.35 * j) - drift * (0.076 + 0.146 * j);
    const landmark = site === 21 || site === 11 || site === 22 || site === 6;
    const base = horizon + j * 0.043 * L;
    for (let k = -3; k < W / d + 4; k++) {
      const r = noise(k + 183 * j);
      const px = (k + noise(k * j + 19) * 0.37) * d + slide;
      if (px < -2 * d || px > W + 2 * d) continue;
      if (landmark && j === 0 && k % 2 === 0) continue;
      const scale = site === 19 ? z : z * (0.51 + 0.78 * r) * (1 + 0.37 * cos(k + phase));
      pose(px, base, scale);
      land(k, material, j === 0 ? fade : dusk, j);
      finish();
      if (wet) {
        for (let i = 0; i < 7; i++) {
          const s = i / 7;
          const dx = scale * span * 0.28 * (1 - s) * (0.6 + 0.42 * sin(t + i));
          rect(
            tint(material, 0.38 * (1 - s)),
            px - dx,
            base + i * scale * 2.94,
            dx * 2,
            scale * 2.1,
          );
        }
      } else rect(material, px - d, base - 1, 2 * d, 46);
    }
    if (j === 0)
      rect(shade(base - 99, base, tint(rim, 0), tint(rim, 0.38)), low, base - 99, high - low, 99);
  }
  if (wet) {
    const lightPath = c.createLinearGradient(0, horizon, 0, H);
    lightPath.addColorStop(0, tint(light, 0.7));
    lightPath.addColorStop(1, tint(rim, 0.05));
    for (let j = 0; j < 139; j++) {
      const q = noise(72 + j),
        dy = q * q * (H - horizon + 58);
      const r = L * (0.018 + q * 0.092) * noise(j + 0.15);
      const xx =
        sunX +
        sin(q * 49 + angle * 3) * L * (0.013 + q * 0.062) +
        L * (noise(j + 19) - 0.5) * 0.123;
      const bright = j % 3 === 1;
      rect(
        bright ? lightPath : tint(j % 5 ? light : ink, 0.065 + 0.074 * sin(q * 28 + angle)),
        bright ? xx - r : W * noise(j - 21) + sin(angle + j) * 13,
        horizon + dy,
        r * (bright ? 2 : 3),
        0.97 + q * 3,
      );
    }
  } else {
    for (let j = 0; j < 4; j++)
      ridge(j + 4, horizon + 0.18 * L + j * 0.113 * L, 0.1 * L, mix(rock, near, j * 0.26));
  }
  if (site === 19) {
    const z = (L / 720) * shot.scale * 1.67;
    const track = horizon + 0.043 * L - z * 61;
    rect(near, low, track, high - low, 5 * z);
    line(rim, 1, low, track - 1, high, track - 1);
    for (let j = 0; j < 9; j++) {
      const px = frac(u * 1.18 - j * 0.089) * W * 1.6 - W * 0.36;
      const ww = W * 0.13;
      rect(ink, px, track - 14 * z, ww, 14 * z);
      for (let i = 0; i < 7; i++)
        rect(rim, px + (ww * (i + 0.37)) / 7, track - 14 * z + 3 * z, ww * 0.07, 5 * z);
    }
  }
  // Hero craft in local coordinates, the same fittings and livery travel through each cut.
  const stroke = tau * t;
  if (!tracking) {
    const sh = shade(-120, 40, light, dusk, rock, near);
    const lacquer = shade(-25, 16, rim, accent, ink);
    const shine = shade(-22, 28, light, fade, rock);
    const trajectory = film.course[lens];
    const a = phase + wind * 0.51;
    const screenPath =
      0.5 + [0.55, 0.14, 0.32, 0.72, 0.41][lens] * (u - 0.5) + 0.055 * cos(a * 1.28);
    const px = W * (screenPath + (camera - 2.5) * 0.027 * cos(u * PI * 2)) + shift * 0.56;
    const flight = [
      0.048 * sin(a * 1.7 + phase),
      -0.09 * cos(PI * u),
      0.12 * sin(a),
      0.085 * cos(PI * u),
      0.12 * u - 0.05,
    ][trajectory];
    const py = max(
      140,
      horizon - L * (0.29 + [0.02, 0.052, 0.12, -0.004, 0.04][lens] + flight) + rise * 0.46,
    );
    const actorScale =
      L *
      0.00205 *
      [1.26 + 0.31 * cos(camera), 1.74 + 0.32 * sin(u * PI), 1.28, 0.72, 0.96 - 0.49 * u][lens] *
      fov;
    const lean = sin(a) * 0.06 + bank * 0.69 - 0.05 * sin(trajectory + PI * u);
    // Keep the craft clear of the image gate even on a low, rolling pass.
    // A soft bound preserves velocity through the camera's change in elevation.
    const padding = [42, 50, 53, 67, 46, 68, 43, 78, 52, 68][cast];
    const minimum = padding * actorScale + 70 + (frame === 6 ? 74 : 0);
    const altitude = (py + minimum + Math.hypot(py - minimum, 52)) * 0.5;
    const gate = frame === 6 || frame === 2 ? 0.25 : 0.32;
    const cx = W * (0.5 + gate * Math.tanh((px / W - 0.5) / gate));
    pose(cx, altitude, actorScale, lean);
    if (cast === 0) {
      c.rotate(-action * 0.35);
      const blade = cos(stroke * 2.62);
      for (let j = 0; j < 7; j++)
        oval(
          tint(light, 0.4 - j * 0.05),
          -72 - j * 7,
          -3 + j * 1.2 * sin(angle * 3 + j),
          1 + j * 1.6,
          1 + j * 0.46,
        );
      poly(rock, -64, 0, -74, -27, -61, -28, -42, -6);
      oval(accent, -64, -19, 4);
      poly(lacquer, -65, -6, 22, -15, 49, -12, 53, 12, 22, 15, -54, 4);
      oval(ink, 6, -14, 13, 4);
      oval(near, 1, -17, 5, 6);
      oval(shine, 12, -16, 4, 7);
      rect(rock, 41, -13, 9, 26);
      oval(ink, 49, 0, 4, 13);
      oval(tint(ink, 0.31), 57, 0, 4, 35);
      oval(ink, 57, 0, 2, 4 + 31 * abs(blade));
      oval(light, 58, 0, 5, 4);
      for (const i of [-1, 1]) {
        poly(ink, -14, i * 3, 9, i * 3, -7, i * 34, -29, i * 34);
        poly(shine, -14, i * 3, 4, i * 3, -11, i * 32, -29, i * 32);
        line(near, 1.75, -17, i * 23, -21, i * 23, -16, 1);
      }
      oval(ink, -7, 21, 6);
      oval(light, -7, 21, 2.5);
      line(ink, 2, 7, 8, -7, 20, 0, 8);
      line(ink, 1, -55, 1, -70, 3, -77, 2);
    } else if (cast === 1) {
      for (let i = film.count; i >= 0; i--) {
        const z = 1 / (1 + 0.21 * i);
        const beat = sin(stroke * 0.76 - i * 0.79);
        pose(
          i === 0 ? 0 : -(20 + i * 14) * (1 + action * 0.57),
          i === 0 ? 0 : (i % 2 ? 1 : -1) * (i * 6 + 17 + action * 16) + 5 * sin(i + a),
          z,
        );
        oval(near, -3, 1, 22, 5);
        oval(ink, 20, -3, 10, 2.5);
        line(ink, 4, -9, 1, 8, -1, 21, -3);
        poly(accent, 27, -4, 36, -2, 27, -2);
        poly(ink, -23, 0, -37, -1, -33, 5, -13, 2);
        for (const j of [-1, 1]) {
          const tip = beat * 26 + j * 17;
          c.beginPath();
          c.moveTo(11, 1);
          c.quadraticCurveTo(7, tip * 1.24, -33, tip * (1.2 + 0.29 * cos(stroke * 0.76)));
          c.quadraticCurveTo(-9, tip * 0.79, -8, 2);
          fill(j === -1 ? rock : near);
          line(j === -1 ? mid : rim, 0.6, 5, 0, 1, tip * 0.44, -12, tip * 0.89);
        }
        finish();
      }
    } else if (cast === 2) {
      c.rotate(-0.38 + 0.11 * sin(a));
      for (const i of [-1, 0, 1]) {
        let lx = -39,
          ly = 21;
        for (let j = 1; j < 32; j++) {
          const tx = -39 - j * (3 + 2 * action),
            ty = 21 + j * 1.32 + sin(0.44 * j - stroke * 0.61) * (0.8 * j) + i * 0.42 * j;
          line(i === 0 ? light : accent, 1.57, lx, ly, tx, ty);
          if (j % 4 === 0) poly(ink, tx + 3, ty - 5, tx - 4, ty + 5, tx + 3, ty + 6);
          lx = tx;
          ly = ty;
        }
      }
      poly(near, -41, 21, -11, -43, 42, -13, 13, 34);
      const points = [
        [-41, 21],
        [-10, -40],
        [39, -13],
        [12, 31],
      ];
      for (let i = 0; i < 4; i++) {
        const [x1, y1] = points[i],
          [x2, y2] = points[(i + 1) % 4];
        poly([accent, shine, ink, rim][i], 0, 0, x1, y1, x2, y2);
      }
      line(ink, 1.5, -41, 21, 42, -13);
      line(ink, 1.5, -11, -43, 13, 34);
      oval(near, 0, 0, 9);
      oval(light, 0, 0, 4);
      line(tint(light, 0.69), 0.5, 0, 0, 56, 154, 128, 236);
    } else if (cast === 3) {
      for (let j = 8; j >= 0; j--) {
        const r = j / 8;
        c.beginPath();
        c.moveTo(0, -65);
        c.bezierCurveTo(-76 * r, -64, -52 * r, 1, -8 * r, 30);
        c.lineTo(8 * r, 30);
        c.bezierCurveTo(52 * r, 1, 76 * r, -64, 0, -65);
        fill(j % 2 ? lacquer : sh);
      }
      for (const i of [-1, 1]) line(ink, 1.25, i * 15, 23, i * 7, 47);
      rect(ink, -9, 44, 18, 11);
      rect(rim, -9, 44, 18, 2);
      const flame = (0.52 + 0.18 * sin(stroke * 3)) * action + 0.14;
      halo(0, 31, 46, accent, flame);
      oval(light, 0, 39 - flame * 10, 1.5 + flame * 4, 3 + flame * 11);
    } else if (cast === 4) {
      poly(near, -39, 6, -84, 26, -74, -2, -87, -28, -47, -21);
      poly(accent, -76, -14, -80, -23, -52, -18, -47, -10);
      oval(shine, 0, -5, 77, 32);
      for (let i = -3; i <= 3; i++) {
        const dx = i * 18;
        oval(tint(ink, 0.31), dx, -5, 1.14, 32 * sqrt(1 - (dx / 77) ** 2));
      }
      poly(ink, -74, 0, 60, 12, 52, 15, -63, 6);
      line(light, 0.84, -69, -13, 61, -13);
      poly(rock, -26, 20, 35, 18, 23, 35, -19, 37);
      rect(ink, -19, 25, 38, 11);
      for (let j = -2; j <= 2; j++) rect(light, j * 7 - 2, 27, 4, 6);
      halo(0, 30, 49, accent, action * 0.94);
      oval(near, -54, 22, 13, 4);
      oval(ink, -68, 22, 1.8, 1 + abs(11 * sin(stroke * 2.2)));
    } else if (cast === 5) {
      const beat = 0.56 + 0.41 * sin(2.4 * stroke);
      for (const sign of [-1, 1]) {
        pose(0, 0, 1, 0.17 * sign);
        c.scale(1, sign * (beat * (1 - action) + action));
        c.beginPath();
        c.moveTo(-11, 3);
        c.bezierCurveTo(-54, 28, -35, 56, 9, 32);
        c.bezierCurveTo(27, 42, 39, 67, 51, 53);
        c.quadraticCurveTo(47, 21, 8, 0);
        fill(near);
        for (let j = 0; j < 8; j++) {
          poly(j % 2 ? lacquer : shine, 4, 5, 6 + j * 5, 22 + j * 4, 12 + j * 5, 23 + j * 4);
          oval(light, 12 + j * 5, 28 + j * 4, 1.8);
        }
        oval(dusk, -12, 27, 9, 7);
        oval(ink, -11, 27, 6);
        oval(light, -10, 25, 2);
        finish();
      }
      oval(near, 0, 0, 21, 5);
      for (let j = -2; j <= 2; j++) oval(accent, j * 5 - 4, 0, 1, 3.8);
      for (const i of [-1, 1]) line(ink, 1.4, 16, 0, 28, 6 * i, 42, 8 * i);
    } else if (cast === 6) {
      c.rotate(0.43 * action);
      const sway = sin(stroke * 0.37);
      const cy = 18 * sway;
      c.beginPath();
      c.moveTo(73, -4);
      c.bezierCurveTo(73, -26, 17, -35, -28, -17);
      c.quadraticCurveTo(-65, -4, -79, cy);
      c.quadraticCurveTo(-57, 11, -25, 15);
      c.bezierCurveTo(24, 34, 73, 16, 73, -4);
      fill(shine);
      c.beginPath();
      c.moveTo(72, -2);
      c.quadraticCurveTo(42, 22, -13, 12);
      c.bezierCurveTo(-56, 6, -49, 3, -79, cy);
      c.quadraticCurveTo(-67, -6, -22, -18);
      c.bezierCurveTo(15, -32, 66, -28, 72, -2);
      fill(near);
      oval(light, 33, -3, 1.6);
      line(rock, 1.5, 42, 5, 55, 4, 71, -1);
      for (let j = 0; j < 6; j++)
        line(tint(ink, 0.47), 0.83, 27 + j * 6, 15 - j * 1.97, 32 + j * 5, 17 - j * 1.67);
      poly(near, -74, cy, -101, cy - 19, -93, cy, -102, cy + 13);
      poly(near, -26, -15, -42, -32, -6, -21);
      poly(ink, 20, 5, -18, 31 + 6 * sway, 1, 12);
      for (let i = 0; i < 8; i++) oval(accent, -32 + i * 4, -11 + i * 0.36, 1);
    } else if (cast === 7) {
      poly(ink, -69, 5, 68, 5, 52, 22, -46, 22);
      line(rim, 2, -64, 10, 61, 10);
      for (let j = -4; j <= 4; j++) oval(light, j * 11, 16, 1.9);
      for (let i = 0; i < 3; i++) {
        const x0 = i * 32 - 32,
          r = 35 + (i % 2) * 13 + action * 21;
        line(ink, 1.33, x0, 6, x0, -r - 8);
        poly(accent, x0, -r, x0 - 18, -r + 4 * sin(i + angle), x0, -r + 5);
        c.beginPath();
        c.moveTo(x0 + 2, -r);
        c.quadraticCurveTo(x0 + 31 + 4 * sin(stroke * 0.38 + i), -12, x0 + 24, 1);
        c.lineTo(x0 + 2, 1);
        fill(i === 1 ? light : shine);
        poly(rock, x0 - 1, -r + 12, x0 - 8, -6, x0 - 1, 0);
        oval(ink, x0, 24, 6);
        oval(rim, x0, 24, 4);
        halo(x0, 26, 15, rim, 0.8);
      }
    } else if (cast === 8) {
      glider(c, a * 1.8, action, accent);
    } else {
      const spread = 0.78 + action * 0.42;
      for (let j = -5; j <= 5; j++) {
        const dx = j * 10 * spread;
        line(near, 0.73, dx, -16, (3 * dx) / 50, 28);
      }
      for (let j = -4; j <= 4; j++) {
        const dx = j * 11 * spread;
        c.beginPath();
        c.moveTo(dx - 7 * spread, -16);
        c.quadraticCurveTo(dx, -60 + j * j * 1.1, 0, -63);
        c.quadraticCurveTo(dx, -60 + j * j * 1.1, dx + 7 * spread, -16);
        c.quadraticCurveTo(dx, -22, dx - 7 * spread, -16);
        fill(j % 2 === 0 ? lacquer : shine);
      }
      poly(near, -8, 27, 8, 27, 19, 55, 14, 60, -14, 60, -19, 55);
      oval(shine, 0, 42, 9);
      oval(ink, 0, 42, 6);
      oval(light, 2, 41, 2);
      rect(accent, -15, 57, 30, 2);
    }
    finish();
  }
  // With motion staggered by depth, weather and foreground structures pass in front of the lens.
  const foreground = ink;
  const sx = shift - drift * (0.37 + 0.2 * camera);
  if (frame === 1 || frame === 5) {
    const side = bearing > 0.5 ? -1 : 1;
    pose(side === 1 ? -0.02 * W : 1.02 * W, H, 1);
    c.scale(side, 1);
    for (let j = 0; j < 12; j++) {
      const dz = j / 12,
        dy = noise(j * 0.87);
      const dx = L * (0.54 * dz + 0.061 * sin(angle + dz * 3)) + sx * 0.269;
      const height = H * (0.21 + (0.4 + 0.34 * dy) * (1 - dz) ** 2);
      const r = height * 0.14;
      if (frame === 1) {
        pose(dx, 0, height / 100, bank);
        for (let i = 0; i < 10; i++) {
          const y0 = -100 + i * 8.4;
          poly(foreground, 0, y0, -i * 1.92 - 5, y0 + 21, 0, y0 + 16, i * 1.82 + 4, y0 + 21);
        }
        finish();
      } else
        poly(
          foreground,
          dx - r,
          0,
          dx - r * 0.75,
          -height * 0.85,
          dx + r * 0.12,
          -height,
          dx + r * 0.42,
          -height * 0.58,
          dx + r,
          0,
        );
    }
    finish();
  } else if (frame === 2 || frame === 8) {
    for (const i of [-1, 1]) {
      const xx = W / 2 + i * W * 0.49 + sx * 0.21;
      if (frame === 2) {
        rect(ink, xx - 24, -150, 48, H + 230);
        rect(rock, xx - 15, -150, 9, H + 230);
        for (let j = 0; j < 17; j++) oval(rock, xx + 12, j * 72 + rise, 3.7);
      } else {
        line(ink, 18, xx - i * L * 0.18, -100, xx, H + 120);
        line(ink, 9, xx - i * L * 0.45, -100, xx, H + 120);
      }
    }
    if (frame === 2) rect(ink, low, H * 0.928 + rise, high - low, 210);
  } else if (frame === 3) {
    const g = c.createRadialGradient(
      W * 0.5,
      H * 0.5,
      L * 0.41,
      W * 0.5,
      H * 0.5,
      max(H, W) * 0.68,
    );
    g.addColorStop(0, tint(ink, 0));
    g.addColorStop(1, tint(ink, 0.91));
    rect(g, low, -200, high - low, H + 440);
    for (let j = 0; j < 35; j++) {
      const xx = frac(noise(44 + j) + wind * 0.043) * 1.4 - 0.2;
      const yy = H * 0.93 + sin(11 * xx + angle) * 63 + 122 * noise(j);
      oval(tint(j % 3 ? light : accent, 0.174), xx * W, yy, L * 0.045 * noise(j + 12) + 2);
    }
  } else if (frame === 4) {
    for (let j = 0; j < 4; j++) {
      const yy = 17 + noise(11 + j) * 89;
      c.beginPath();
      c.moveTo(low, yy - 123);
      c.quadraticCurveTo(W * 0.5 + sx, yy + 120, high, yy - 123);
      c.strokeStyle = near;
      c.lineWidth = 2.8 + j;
      c.stroke();
    }
    const pole = bearing < 0.5 ? W * 0.135 : W * 0.87;
    rect(ink, pole + sx * 0.23, -47, 26, H + 200);
    rect(ink, pole + sx * 0.23 - 54, 105, 134, 13);
  } else if (frame === 6) {
    const xx = shift * 0.7 + W * 0.5;
    c.beginPath();
    c.rect(low, -200, high - low, H + 400);
    c.moveTo(xx + W * 0.48, H * 0.59);
    c.ellipse(xx, H * 0.59, W * 0.48, H * 0.55, 0, 0, PI, true);
    c.lineTo(xx - W * 0.48, H + 200);
    c.lineTo(xx + W * 0.48, H + 200);
    c.closePath();
    c.fillStyle = ink;
    c.fill("evenodd");
  } else if (frame === 7) {
    for (let j = 0; j < 59; j++) {
      const r = L * (0.02 + 0.12 * noise(j));
      const xx = (frac(noise(15.1 + j) - sx * 0.00022) * 1.7 - 0.3) * W;
      const yy = H - 116 * noise(j + 2);
      const offset = 24 * sin(angle * 1.8 + xx * 0.01);
      line(near, r * 0.045, xx + 16, H + 57, xx + offset, yy - r);
      oval(j % 8 === 0 ? dusk : ink, xx + offset, yy - r, r * 0.048, r * 0.32, offset * 0.019);
    }
  }
  if ([2, 4, 6].includes(event)) {
    for (let j = 0; j < 115; j++) {
      const q = 0.38 + noise(j + (0.42 + obstruction));
      const xx = (frac(noise(j + 47) + wind * 0.035 * q) + 0.047 * sin(angle + j)) * W;
      const yy =
        (frac(noise(3.12 + j) + wind * (event === 2 ? 0.52 : 0.088) * q) * 1.25 - 0.16) * H;
      if (event === 2) line(tint(light, 0.32), q, xx, yy, xx - 11 * q, yy - 52 * q);
      else if (event === 4)
        oval(tint(j % 3 === 0 ? accent : light, 0.71), xx, yy, 5.8 * q, 2.5 * q, angle + j);
      else oval(tint(light, 0.68), xx, yy, 2.54 * q);
    }
  } else {
    for (let j = 0; j < 39; j++) {
      const xx = (frac(noise(j + 16) - angle * 0.043) + 0.046 * sin(angle + j)) * W;
      const yy = (0.98 - 0.62 * frac(noise(j + 86) + angle * 0.057)) * H;
      oval(tint(light, 0.45 + 0.33 * cos(j + angle)), xx, yy, noise(j) * 2.18 + 0.33);
    }
  }
  // The tracking shot uses the same clock on both sides of each edit.
  if (tracking) {
    c.setTransform(base);
    const xpos = W * (0.47 + 0.097 * sin(loop * 2) + 0.042 * sin(5 * loop) + 0.09 * (x - 0.5));
    const ypos = 389 + 42 * cos(loop * 3) + L * (0.088 * (y - 0.5) - 0.044 * action);
    const z = L * (0.00264 + 0.00036 * cos(loop * 2));
    halo(xpos, ypos, 128 * z, rim, 0.28);
    pose(xpos, ypos, z, -0.086 * sin(loop * 3));
    glider(c, loop * 4, action, accent);
    finish();
  }
  // Edge falloff.
  const vignette = c.createRadialGradient(W / 2, H / 2, L * 0.28, W / 2, H / 2, max(W, H) * 0.715);
  vignette.addColorStop(0, tint(ink, 0));
  vignette.addColorStop(1, tint(ink, 0.49));
  rect(vignette, low, -200, high - low, H + 440);
  finish();
};
