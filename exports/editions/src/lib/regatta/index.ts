import type { Draw } from "../spec";
type Paint = string | CanvasGradient;
const { PI, cos, sin, min } = Math;
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const unit = min(w, h) / 920,
    W = w / unit,
    H = h / unit;
  c.scale(unit, unit);
  const [ink, deep, blue, air, ivory, red, gold] = p.colors;
  const t = (u - 0.36) * s.seconds,
    k = s.kind,
    d = s.wind,
    bob = p.swell;
  let seed = s.seed >>> 0;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const pan = action * 52 * d + (x - 0.5) * 140 + d * t * (14 + 4 * s.camera),
    lift = (y - 0.5) * 96 + sin(0.49 * t) * 18;
  const horizon = H * (k === 13 ? 0.29 : k === 15 ? -0.04 : s.depth) + lift;
  const left = d === 1;
  const X = W * (s.sun / 100) + pan * 0.2;
  function rect(x: number, y: number, w: number, h: number, col: Paint) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function circle(x: number, y: number, r: number, col: Paint, ry = r) {
    c.beginPath();
    c.ellipse(x, y, r, ry, 0, 0, PI * 2);
    c.fillStyle = col;
    c.fill();
  }
  function stroke(x: number, y: number, xx: number, yy: number, col: Paint, r = 1.8) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(xx, yy);
    c.lineWidth = r;
    c.strokeStyle = col;
    c.stroke();
  }
  function poly(xy: number[], col: Paint) {
    c.beginPath();
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  function grad(y: number, Y: number, ...palette: string[]) {
    const g = c.createLinearGradient(0, y, 0, Y);
    palette.forEach((v, i) => g.addColorStop(i / (palette.length - 1), v));
    return g;
  }
  const night = k === 14 || s.weather === 4;
  const sunlight = night ? ivory : s.weather === 1 ? red : gold;
  const sky = night
    ? [ink, deep, blue]
    : k === 11
      ? [blue, red, gold]
      : s.weather === 3
        ? [deep, air, ivory]
        : [blue, air, ivory];
  rect(0, 0, W, H, grad(0, horizon, ...sky));
  const rSun = night ? 43 : 48 + 17 * s.camera;
  circle(X, horizon * (0.36 + 0.095 * s.camera), rSun, sunlight);
  if (night)
    for (let i = 0; i < 138; i++)
      circle(random() * W, random() * horizon, 0.6 + 1.2 * random(), ivory + "bc");
  for (let j = 0; j < 20; j++) {
    const xx = (random() * 1.4 - 0.2) * W + pan * 0.2 + sin(j) * t * 8,
      yy = (0.08 + 0.7 * random()) * horizon;
    const r = random() * 117 + 22;
    const cloud = (night ? air : ivory) + (s.weather === 2 ? "bc" : "67");
    c.beginPath();
    c.moveTo(xx - r, yy);
    c.bezierCurveTo(xx - r * 0.59, yy - 4, xx - r * 0.36, yy - r * 0.32, xx, yy - r * 0.21);
    c.bezierCurveTo(xx + r * 0.3, yy - r * 0.44, xx + r * 0.41, yy - 4, xx + 1.6 * r, yy);
    c.fillStyle = cloud;
    c.fill();
    rect(xx - r * 0.55, yy + 8, r * 1.2, 2.2, cloud);
  }
  if (k !== 15) {
    for (let layer = 0; layer < 3; layer++) {
      const off = pan * (0.13 + 0.18 * layer),
        height = (layer === 0 ? 95 : layer === 1 ? 63 : 28) * (1 + 0.17 * s.shore);
      const coast = (v: number) =>
        horizon -
        height *
          (0.78 +
            sin(v * 0.007 + s.shore + layer) * 0.39 +
            cos(v * 0.016 + layer * 3) * 0.18 +
            sin(v * 0.049 + 2) * 0.046);
      c.beginPath();
      c.moveTo(0, horizon + 5);
      for (let j = 0; j <= 120; j++) c.lineTo((W * j) / 120, coast((W * j) / 120 + off));
      c.lineTo(W, horizon + 5);
      c.fillStyle = [blue + "84", deep + "ab", ink][layer];
      c.fill();
      if (layer === 1 && [8, 10, 14, 0].includes(k)) {
        for (let j = 0; j < 74; j++) {
          const xx = ((j / 74) * 1.4 - 0.2) * W - off,
            yy = coast(xx + off) - random() * 46;
          const ww = 14 + random() * 27;
          rect(xx, yy, ww, horizon - yy, night ? deep : j % 2 ? ivory : air);
          poly([xx - 2, yy, xx + ww * 0.6, yy - ww * 0.34, xx + ww + 2, yy], j % 4 ? red : ink);
          for (let q = 0; q < 3; q++)
            rect(xx + 3 + (q * ww) / 3, yy + 7, ww * 0.13, 7, night ? gold : ink);
        }
      }
    }
    if (k === 6) {
      const Y = horizon - 131;
      for (let i = -1; i < 6; i++) {
        const xx = (i * W) / 4 - pan * 0.6,
          r = W / 4;
        rect(xx - 10, Y - 107, 21, 240, ink);
        for (let j = 0; j < 15; j++) {
          const q = j / 15;
          stroke(xx + q * r, Y - 98 + 300 * q * (1 - q), xx + q * r, Y, deep, 2.4);
        }
        c.beginPath();
        c.moveTo(xx, Y - 98);
        c.quadraticCurveTo(xx + 0.5 * r, Y + 52, xx + r, Y - 98);
        c.lineWidth = 5;
        c.strokeStyle = ink;
        c.stroke();
      }
      rect(0, Y, W, 17, ink);
    }
    if ([0, 4, 9, 11].includes(k)) {
      c.save();
      c.translate(W * (left ? 0.18 : 0.82) - pan * 0.42, horizon);
      const z = (k === 4 ? 1.37 : 0.76) * s.scale;
      c.scale(z, z);
      poly([-224, 0, -167, -37, -127, -41, -105, -75, -26, -84, 119, -38, 170, -7, 215, 0], ink);
      const tower = grad(-278, -53, ivory, air);
      poly([-36, -60, -20, -258, 19, -258, 36, -60], tower);
      for (let j = 0; j < 3; j++) {
        const Y = -98 - j * 58,
          r = 34 - 5 * j;
        poly([-r, Y, r, Y, r - 2, Y - 24, 2 - r, Y - 24], red);
        rect(-5, Y - 42, 9, 14, ink);
      }
      rect(-34, -265, 68, 12, ink);
      rect(-21, -298, 42, 33, ink);
      rect(-13, -294, 26, 23, gold);
      poly([-36, -298, 0, -328, 36, -298], red);
      if (night || k === 4)
        poly([0, -281, 970 * cos(t * 0.8), -190, 970 * cos(t * 0.8), -400], gold + "42");
      c.restore();
    }
    for (let i = 0; i < 6 + s.shore; i++) {
      const xx = W * (0.18 + 0.6 * random()) - t * 32 * d + pan * 0.24,
        yy = horizon * (0.14 + 0.25 * random()) + 10 * sin(t + jitter(i));
      const r = 6 + random() * 15,
        b = sin(t * 4 + i) * r * 0.5;
      c.beginPath();
      c.moveTo(xx - r, yy - b);
      c.quadraticCurveTo(xx - r * 0.22, yy - r * 0.4, xx, yy);
      c.quadraticCurveTo(xx + r * 0.26, yy - r * 0.4, xx + r, yy - b);
      c.lineWidth = 2;
      c.strokeStyle = night ? air : ink;
      c.stroke();
    }
  }
  function jitter(i: number) {
    return i * 1.87;
  }
  rect(
    0,
    horizon,
    W,
    H - horizon,
    grad(horizon, H, ...(night ? [blue, deep, ink] : [air, blue, deep])),
  );
  const tide = (q: number, l: number) =>
    bob * (sin(q * 0.017 + t * 1.54 + l) * 5 + sin(q * 0.033 - t * 2.13 + l * 3) * 2.7);
  for (let i = 0; i < 410; i++) {
    const f = random() ** 1.8,
      xx = random() * W + 19 * sin(i + t * 1.7),
      yy = horizon + f * (H - horizon) + tide(xx, i) * f;
    const v = 4 + (8 + f * 91) * random();
    poly(
      [xx - v, yy, xx, yy - 1 - f * 6, xx + v, yy, xx + 0.12 * v, yy + f * 2],
      [ink + "65", blue + "71", ivory + "90", air + "a4", deep + "4c"][i % 5],
    );
  }
  for (let i = 0; i < 97; i++) {
    const f = i / 97,
      yy = horizon + f * (H - horizon);
    const xx = X + Math.sin(t * 2 + i) * (0.3 + f) * 65 + random() * 47 - 24;
    const r = (1.3 - f) * random() * 77;
    rect(xx - r, yy, 2 * r, 1 + random() * 5, (night ? gold : ivory) + (i % 3 ? "86" : "c8"));
  }
  function boat(xx: number, yy: number, z: number, id: number, hero = false) {
    const flag = [red, gold, ivory, ink, air][id % 5];
    const roll = 0.034 * bob * sin(t * 1.9 + id) + 0.035 * s.wind + 0.081 * action;
    const Y = yy + tide(xx, id) * z * 1.6;
    const rake = 7 * sin(t * 2.2 + id) + p.rig * 4;
    c.save();
    c.translate(xx, Y);
    c.scale(z * d, z);
    for (let q = 0; q < 32; q++) {
      const b = q * 4,
        f = sin(t * 2 + q * 4) * 19;
      rect(-128 + b * 0.46 + f, 6 + b, 228 - b * 1.35, 4, q % 4 === 0 ? flag + "63" : ivory + "55");
    }
    for (let j = 0; j < 32; j++) {
      const q = (j / 32 + t * 0.34 + 3) % 1;
      const xx = -114 - q * 247;
      rect(xx, 4 + q * (12 + 17 * sin(j * 11)), 25 + q * 34, 2 + q * 2, ivory + "94");
    }
    c.rotate(roll);
    const mast = -295 - p.rig * 14;
    stroke(0, mast + 7, 136, -38, ink, 1.6);
    stroke(0, mast, -132, -29, ink, 1.6);
    rect(-4, mast - 13, 7, -mast - 8, ink);
    const fabric = grad(mast, -45, ivory, ivory, air);
    c.beginPath();
    c.moveTo(-7, mast + 7);
    c.quadraticCurveTo(-124 - rake, mast * 0.46, -131 - rake, -64);
    c.lineTo(-7, -58);
    c.closePath();
    c.fillStyle = fabric;
    c.fill();
    c.save();
    c.clip();
    for (let j = 0; j < 11; j++) {
      const yy = mast + 29 * j;
      if (p.pattern % 3 === 0 || j === 6 || j === 8)
        rect(-190, yy, 191, 13 + (p.pattern % 2) * 9, flag);
      stroke(-190, yy, 0, yy + 12, ink + "47", 1);
    }
    if (p.pattern > 2) {
      circle(-44, -148, 26, gold);
      circle(-44, -148, 17, flag);
      poly([-88, -85, -11, -208, -20, -88], red + "bb");
    }
    c.restore();
    c.beginPath();
    c.moveTo(6, mast + 38);
    c.quadraticCurveTo(108 + rake, -194, 129, -53);
    c.lineTo(9, -64);
    c.closePath();
    c.fillStyle = p.rig % 2 ? flag : fabric;
    c.fill();
    c.save();
    c.clip();
    for (let j = 0; j < 4; j++) stroke(0, -219 + j * 30, 132, -126 + j * 28, ivory + "b9", 4);
    c.restore();
    if (hero && action > 0) {
      c.save();
      c.globalAlpha = action;
      c.beginPath();
      c.moveTo(3, mast + 13);
      c.bezierCurveTo(105 + 92 * action, mast + 16, 142 + 67 * action, -106, 134, -52);
      c.quadraticCurveTo(-86, -117, 3, mast + 13);
      c.fillStyle = grad(mast, -55, gold, red, red);
      c.fill();
      c.clip();
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(0, mast + 12);
        c.quadraticCurveTo(-120 + i * 112, -180, 134, -52);
        c.strokeStyle = i % 2 ? ivory : gold;
        c.lineWidth = 14;
        c.stroke();
      }
      c.restore();
    }
    stroke(-135 - rake, -57, 0, -53, ink, 5);
    poly([0, mast - 11, -61, mast - 7 + 5 * sin(t * 4), -1, mast + 9], red);
    poly([-125, -37, 145, -46, 97, -3, -90, 0], ink);
    poly([-116, -26, 135, -37, 126, -29, -109, -19], flag);
    rect(-58, -54, 106, 15, ivory);
    for (let j = 0; j < 6; j++) rect(-51 + j * 16, -51, 11, 8, ink);
    for (let j = 0; j < 4 + p.hull; j++) circle(-66 + j * 17, -13, 3, air);
    if (p.rig === 4) {
      rect(-99, -195, 4, 160, ink);
      poly([-102, -190, -173, -59, -105, -63], ivory);
    }
    for (let i = 0; i < 38; i++) {
      const q = (i / 38 + t * 0.79 + 9) % 1;
      const dy = (17 + 17 * sin(i * 43)) * (4 * q - 4 * q * q);
      circle(112 - q * (37 + i * 2), 3 - dy, 1.3 + 2.7 * q, ivory + "c9");
    }
    c.restore();
  }
  if (k === 15) {
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(-0.48 + 0.11 * s.camera + 0.08 * t);
    c.translate(-W / 2, -H / 2);
    for (let j = 0; j < p.fleet + 3; j++) {
      const q = j === 0 ? 0.5 : 0.07 + 0.86 * random();
      const xx = q * W - pan * 0.85,
        yy = (j === 0 ? 0.5 : 0.1 + random() * 0.8) * H + t * (j === 0 ? 11 : 30);
      c.save();
      c.translate(xx, yy);
      c.rotate(j * 0.71 + 0.21 * t);
      c.scale(j === 0 ? 1.4 : 0.74, j === 0 ? 1.4 : 0.74);
      for (const side of [-1, 1]) stroke(0, 28, side * 59, 233, ivory + "8e", 5);
      c.beginPath();
      c.moveTo(0, -86);
      c.quadraticCurveTo(43, -11, 21, 73);
      c.lineTo(-21, 73);
      c.quadraticCurveTo(-43, -11, 0, -86);
      c.fillStyle = ivory;
      c.fill();
      rect(-12, -21, 24, 73, ink);
      c.beginPath();
      c.moveTo(0, -61);
      c.quadraticCurveTo(105 + action * 54, 4, -26, 36);
      c.fillStyle = j % 2 ? gold : red;
      c.fill();
      c.restore();
    }
    c.restore();
  } else {
    const fleet = k === 1 || k === 10 ? p.fleet + 4 : k === 8 ? 5 : k % 4;
    for (let i = 0; i < fleet; i++) {
      const f = (i + 1) / (fleet + 1);
      boat(
        W * (0.02 + 0.96 * random()) + d * t * 19 - pan * 0.18,
        horizon + (H - horizon) * (0.06 + f * 0.16),
        s.scale * (0.18 + 0.44 * f),
        i + 1,
      );
    }
    const close = k === 12 || k === 13;
    const X0 = W * (0.5 + (s.camera - 2) * 0.074) + d * W * 0.14 * sin(t * 0.49) - pan * 0.61;
    const Y0 = horizon + (H - horizon) * (close ? 0.72 : 0.43 + 0.075 * (k % 3));
    const z = min(
      s.scale * (close ? 2.08 : k === 1 ? 0.94 : 1.25) * (1 + 0.13 * sin(t * 0.54)),
      (Y0 - 25) / (close ? 270 : 370),
    );
    const center = W * 0.5 - pan * 0.34;
    if ([0, 2, 3, 4, 5, 7, 9, 12, 13, 14].includes(k)) {
      const distant = [4, 5, 9, 14].includes(k);
      boat(
        X0,
        horizon + (H - horizon) * (distant ? 0.26 : 0.16),
        z * (distant ? 0.68 : 0.33),
        p.hull,
        true,
      );
    } else boat(X0, Y0, z, p.hull, true);
    function compass(X: number, Y: number, r: number) {
      c.save();
      c.translate(X, Y);
      c.rotate(sin(t * 0.43) * 0.26 + p.rig * 0.93);
      circle(0, 0, r * 1.1, ink);
      circle(0, 0, r * 1.04, gold);
      circle(0, 0, r, ivory);
      for (let j = 0; j < 60; j++) {
        stroke(0, r * 0.95, 0, r * (j % 5 ? 0.89 : 0.76), deep, r * 0.02);
        if (j % 15 === 0) poly([0, r * 0.84, -r * 0.12, 0, r * 0.12, 0], j === 0 ? red : deep);
        c.rotate(PI / 30);
      }
      circle(0, 0, r * 0.13, gold);
      circle(0, 0, r * 0.07, ink);
      c.restore();
    }
    if (k === 0) {
      const chart = night ? deep : ivory,
        ground = night ? ink : air;
      rect(0, 0, W, H, chart);
      for (let i = -4; i < 32; i++) {
        stroke(i * 81 - pan, 0, i * 81 - pan, H, blue + "75");
        stroke(0, i * 81 + lift, W, i * 81 + lift, blue + "75");
      }
      for (let i = 0; i < 17; i++) {
        const X = (random() * 1.3 - 0.15) * W - pan,
          Y = random() * H + lift,
          r = 32 + random() * 139;
        const dots: number[] = [];
        for (let j = 0; j < 38; j++) {
          const q = (j * 2 * PI) / 38;
          const b = r * (0.88 + 0.22 * sin(3 * q + i) + 0.12 * sin(6 * q) + random() * 0.13);
          dots.push(X + b * cos(q), Y + b * sin(q) * 0.79);
        }
        poly(dots, ground);
        c.lineWidth = 6;
        c.strokeStyle = blue;
        c.stroke();
      }
      c.save();
      c.setLineDash([17, 10]);
      c.beginPath();
      for (let i = 0; i <= 100; i++) {
        const q = i / 100;
        c.lineTo(W * (0.05 + 0.9 * q) - pan, H * (0.55 + 0.23 * cos(q * 7 + p.rig)) + lift);
      }
      c.lineWidth = 6;
      c.strokeStyle = red;
      c.stroke();
      c.restore();
      const q = 0.12 + 0.76 * u;
      const X = W * (0.05 + 0.9 * q) - pan,
        Y = H * (0.55 + 0.23 * cos(q * 7 + p.rig)) + lift;
      compass(W * 0.8 - pan * 0.34, H * 0.23 + lift * 0.5, 113 * s.scale);
      c.save();
      c.translate(X, Y);
      c.rotate(Math.atan2(-1.61 * H * sin(7 * q + p.rig), 0.9 * W));
      poly([-44, -22, 66, 0, -44, 22, -23, 0], red);
      poly([-28, -12, 29, 0, -28, 12], gold);
      if (action > 0) {
        c.globalAlpha = action;
        circle(0, 0, 77, red + "39");
        poly([-14, -9, 0, -94, 37, -8], red);
      }
      c.restore();
    }
    if (k === 2 || k === 7) {
      c.save();
      c.translate(center, H * 0.78 + lift * 0.3);
      c.rotate(0.055 * bob * sin(t * 1.56));
      const span = k === 7 ? W * 0.3 : 168;
      poly([-span, -144, span, -144, W, 600, -W, 600], ink);
      for (let j = -11; j < 11; j++)
        poly(
          [
            (span * j) / 11,
            -140,
            (span * (j + 0.94)) / 11,
            -140,
            (W * (j + 0.94)) / 11,
            600,
            (W * j) / 11,
            600,
          ],
          j % 2 ? "#bc6436" : "#d98445",
        );
      for (const d of [-1, 1]) {
        stroke(span * d, -144, W * d, 596, ivory, 17);
        stroke(span * d, -232, W * d, 385, ink, 6);
        for (let j = 0; j < 4; j++) {
          const b = j * 0.14;
          stroke(
            (span + (W - span) * b) * d,
            -143 + 736 * b,
            (span + (W - span) * b) * d,
            -233 + 626 * b,
            ivory,
            11,
          );
        }
      }
      if (k === 2) {
        stroke(0, -168, -38, -H, ink, 24);
        poly([0, -169, -37, -H, -W * 0.63, -337 + 23 * sin(t * 2)], ivory);
        stroke(0, -169, W * 0.3, -H, ivory, 4);
        compass(0, 24, 119);
      } else {
        for (let j = 0; j < 24; j++) {
          const q = (2 * PI * j) / 24;
          circle(-span * 0.65 + cos(q) * 12, 72 + sin(q) * 6, 92, j % 6 ? gold : ivory, 38);
        }
        circle(-span * 0.65, 72, 52, ink, 23);
        rect(-span * 0.65 - 24, -15, 48, 80, ink);
        circle(-span * 0.65, -16, 42, ink, 17);
      }
      c.restore();
    }
    if (k === 5 || k === 12) {
      c.save();
      c.translate(center, H * 0.12 + lift);
      c.rotate(0.09 * sin(t) + d * 0.14);
      for (const dir of [-1, 1]) {
        stroke(0, -0.15 * H, W * 0.71 * dir, H, ink, 6);
        if (k === 12 || dir === -1) {
          for (let j = 0; j < 14; j++) {
            const v = (j + 1) / 14;
            c.beginPath();
            c.moveTo(0, -0.12 * H);
            c.quadraticCurveTo(
              W * dir * (0.93 - 0.81 * v + 0.055 * sin(t * 1.6) + action * 0.16),
              H * 0.35,
              W * dir * (0.82 - 0.8 * v),
              H * 0.75,
            );
            c.lineTo(W * dir * (0.89 - 0.8 * v), H * 0.75);
            c.quadraticCurveTo(
              W * dir * (1 - 0.81 * v + 0.055 * sin(t * 1.6) + action * 0.16),
              H * 0.35,
              0,
              -0.12 * H,
            );
            c.fillStyle = [ivory, gold, red, blue, ivory, red][(j + p.pattern + (dir + 1)) % 6];
            c.fill();
          }
        } else {
          for (let j = 0; j < 7; j++) {
            const xx = (0.71 * W * (j + 1)) / 8,
              yy = H * (-0.15 + (1.15 * (j + 1)) / 8);
            poly(
              [xx, yy, xx + 32, yy + 51, xx + 165 + 20 * sin(t + j), yy + 58 * sin(t * 2 + j)],
              j % 2 ? gold : red,
            );
          }
        }
      }
      rect(-11, -H, 22, 2 * H, ink);
      stroke(-8, -H, -8, H, ivory, 4);
      c.restore();
    }
    if (k === 9 || k === 4) {
      c.save();
      c.translate(left ? W : 0, H * 0.86 + lift);
      c.scale(left ? -1 : 1, 1);
      for (let j = 0; j < 19; j++) {
        const z = j / 19,
          y = -H * 0.52 * (1 - z) + 20 * sin(8 * z) + 22 * random(),
          xx = z * W * 0.4 + pan * 0.48;
        poly([-108, H * 0.25, -100, y, xx, y, xx + 48, H * 0.25], j % 2 ? ink : deep);
        rect(xx - 43, y, 43, 8, gold);
      }
      c.restore();
    }
    if (k === 13) {
      for (let j = 0; j < 5; j++) {
        const Y = H * (0.58 + j * 0.105) + lift * 0.45;
        c.beginPath();
        c.moveTo(0, H * 1.26);
        for (let i = 0; i <= 120; i++) {
          const q = i / 120;
          const ph = q * 13 + t * 2 + j * 4;
          c.lineTo(q * W, Y + sin(ph) * 62 + sin(ph * 2.1) * 24 + cos(ph * 8) * 6);
        }
        c.lineTo(W, H * 1.36);
        c.fillStyle = [blue, deep, blue, ink, deep][j];
        c.fill();
        c.lineWidth = 9;
        c.strokeStyle = ivory;
        c.stroke();
      }
    }
    if (k === 14) {
      for (let i = 0; i < 6; i++) {
        const xx = W * (0.12 + 0.76 * random()) - pan * 0.25,
          yy = horizon * (0.24 + 0.52 * random());
        const phase = (t * 0.43 + 9 + i * 0.28) % 1;
        c.globalAlpha = sin(PI * phase);
        for (let j = 0; j < 58; j++) {
          const a = (j * PI) / 29,
            b = 60 + random() * 181;
          const r = b * (1 - (1 - phase) ** 3);
          stroke(
            xx + r * cos(a),
            yy + r * sin(a) + 128 * phase ** 2,
            xx + r * 0.82 * cos(a),
            yy + r * 0.82 * sin(a) + 99 * phase ** 2,
            [red, ivory, gold][i % 3],
            3,
          );
        }
        c.globalAlpha = 1;
      }
    }

    if (k === 3 || k === 7) {
      c.save();
      c.translate(W * (left ? 0.16 : 0.84) - pan * 0.6, H * 0.88 + sin(t * 2) * 14);
      c.rotate(0.11 * cos(t * 1.9));
      circle(0, 0, 90, ink + "74", 21);
      poly([-53, 0, -25, -97, 25, -97, 53, 0], red);
      rect(-36, -64, 72, 26, ivory);
      rect(-5, -145, 10, 51, ink);
      circle(0, -148, 14, gold);
      c.restore();
    }
    if (k === 7 || k === 10) {
      for (let i = 0; i < 7; i++) {
        const x = (i * W) / 5 - pan * 0.72 - 55;
        rect(x, H - 95, 47, 95, ink);
        circle(x + 23, H - 95, 24, deep, 12);
        for (let j = 0; j < 3; j++) rect(x - 2, H - 81 + j * 8, 51, 6, gold);
        c.beginPath();
        c.moveTo(x + 21, H - 63);
        c.quadraticCurveTo(x + W / 10, H + 7, x + 21 + W / 5, H - 63);
        c.lineWidth = 5;
        c.strokeStyle = ink;
        c.stroke();
      }
    }
  }
};
