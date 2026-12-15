import { insert } from "./interval";
import type { Draw } from "../spec";
import { tools, scenery, type Tools } from "./set";
import { puppet } from "./cast";
const { sin, cos, PI } = Math;
const tau = 2 * PI;
function token(to: Tools, k: number, t: number, action: number, colors: string[]) {
  const { node, glow, disc, path, poly, star, line, stroke, rect, ring, c } = to;
  const [ink, shade, , , gold, , white] = colors;
  glow(gold, 0, 0, 119 + 47 * action);
  const ruby = "#d92a37";
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + t * 0.28,
      r = 80 + 7 * sin(t * 2 + i) + 35 * action;
    star(white, r * cos(a), r * sin(a), 7 + sin(i + t) * 4, 4, t);
  }
  switch (k) {
    case 0:
      path(white, "M17 -57 A58 58 0 1 0 53 28 A50 50 0 0 1 17 -57Z", ink, 4);
      star(gold, 29, -18, 17, 5, t);
      break;
    case 1:
      path(gold, "M-46 32 L-66 -38 L-24 -15 L0 -55 L24 -15 L66 -38 L46 32 Z", ink, 6);
      stroke(ink, 4, -47, 15, 47, 15);
      star(ruby, 0, -6, 15);
      break;
    case 2:
      rect(ink, -58, -39, 116, 78);
      rect(white, -53, -34, 106, 68);
      line(shade, 4, [-53, -32, 0, 6, 53, -32]);
      disc(ruby, 0, 6, 15);
      star(gold, 0, 6, 8);
      break;
    case 3:
      path("#0a5295", "M-46 -14 L0 -60 L46 -14 L0 62Z", ink, 6);
      poly("#48cdeb", [0, -57, 44, -14, 0, 60]);
      stroke(white, 4, -45, -14, 45, -14);
      for (let i = 0; i < 5; i++) {
        const v = i * 19 + 60;
        stroke(white, 3, i * 6 * sin(t + i * 0.7), v, (i + 1) * 6 * sin(t + (i + 1) * 0.7), v + 19);
        star(i % 2 ? ruby : gold, i * 6 * sin(t + i * 0.7), v, 9);
      }
      break;
    case 4:
      for (let j = 0; j < 10; j++) {
        node(0, 0, (j * tau) / 10 + t * 0.4);
        disc(j % 2 ? ruby : "#ff7f76", 0, -26 - action * 13, 17, 27);
        c.restore();
      }
      disc(gold, 0, 0, 23);
      star(white, 0, 0, 18, 8, t);
      break;
    case 5:
      ring(ink, 5, 0, -47, 17);
      disc(ruby, 0, 0, 44, 58);
      disc(gold, 0, 0, 27, 54);
      disc(white, 0, 0, 13, 54);
      for (const i of [-1, 1]) stroke(ink, 12, -26, i * 49, 26, i * 49);
      stroke(gold, 5, 0, 55, 0, 79);
      break;
    case 6:
      path(shade, "M-78 -47 L0 -19 L78 -47 Q63 56 0 24 Q-63 56 -78 -47Z", gold, 6);
      for (const i of [-1, 1]) {
        disc(white, 32 * i, 0, 21, 12, -i * 0.43);
        disc(ink, 32 * i, 0, 9);
      }
      star(gold, 0, -6, 12);
      break;
    case 7:
      star(ink, 0, 0, 66, 5, t, 0.5);
      star(gold, 0, 0, 57, 5, t, 0.5);
      star(white, 0, 0, 28, 5, t, 0.5);
      break;
    case 8:
      node(0, 0, 0.82 * sin(2 * t) + 0.5);
      stroke(ink, 13, 0, 74, 0, -69);
      stroke(white, 7, 0, 74, 0, -69);
      stroke(gold, 14, 0, 49, 0, 75);
      c.restore();
      for (const i of [-1, 1]) {
        node(i * 37, i * sin(2 * t) * 27, 0.16);
        disc(ink, 0, 0, 15, 10, -0.35);
        stroke(ink, 6, 12, 0, 12, -41);
        stroke(gold, 7, 12, -41, 27, -36);
        c.restore();
      }
      break;
    case 9:
      node(0, 0, t * 0.42 + action * PI);
      ring(ink, 20, 0, -42, 23);
      ring(gold, 13, 0, -42, 23);
      stroke(ink, 19, 0, -19, 0, 65);
      stroke(gold, 12, 0, -19, 0, 65);
      for (let i = 0; i < 2; i++) stroke(gold, 12, 0, 59 - i * 22, 25, 59 - i * 22);
      c.restore();
  }
}
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  if (w <= 0 || h <= 0) return;
  const unit = Math.min(w, h) / 800,
    W = w / (2 * unit),
    H = h / (2 * unit);
  const aim = x * 2 - 1,
    lift = y * 2 - 1;
  const to = tools(c),
    { node, tint, star, poly, disc, stroke, glow } = to;
  const [ink, shade, cloth, , gold, , white] = s.skin;
  const rand = (i: number) => {
    const v = sin(i * 123.4 + s.seed * 1.37) * 728.2;
    return v - Math.floor(v);
  };
  const t = u * tau * s.tempo + s.seed * 0.023;
  const act = s.act,
    k = p.story;
  const duet = act === 1 || act === 5 || act === 3;
  const side = p.march * s.sail;
  const z = Math.min(H / (duet ? 362 : 345), W / (duet ? 510 : 330));
  const stage = H * 0.48 + 48;
  node(w / 2, h / 2, 0, unit);
  c.lineCap = "round";
  c.lineJoin = "round";
  if (act === 2) {
    const a = t - s.seed * 0.023 + s.booth + aim * 0.28;
    insert(to, W, H, s.skin, (s.site + 3 * k + s.style) % 10, a, aim, action, rand);
    const r = 2.35 + 0.45 * sin(a) + 0.47 * action;
    const px = Math.min(W - r * 78, Math.max(-W + r * 78, 105 * cos(a * 0.78) + aim * W * 0.24));
    const py = 68 * sin(a) + lift * H * 0.16 - (k === 3 ? 81 : 0);
    node(px, py, 0.21 * sin(a * 1.3) + aim * 0.25, r);
    token(to, k, t, action, s.skin);
    c.restore();
    c.restore();
    return;
  }
  const alternate = (s.style + act + p.role) % 4;
  const portrait = act === 4 || (act === 1 && alternate === 2);
  if (portrait) {
    insert(
      to,
      W,
      H,
      s.skin,
      (s.site + 2 * s.style + 3) % 10,
      u * tau * s.tempo + aim * 0.45,
      aim,
      action,
      rand,
    );
    const mask = act === 1 ? 2 : 1;
    for (let i = 0; i < mask; i++) {
      const X = (i - (mask - 1) * 0.5) * Math.min(W * 0.86, 593);
      const radius = Math.min(W * (mask === 1 ? 0.75 : 0.43), H * 0.83);
      node(X + aim * 37, 23 * sin(t + i), 0.12 * sin(t * 0.8 + i), radius / 300);
      disc(shade, 0, 0, 308);
      to.ring(gold, 9, 0, 0, 297);
      to.ring(white, 3, 0, 0, 279);
      disc(ink, 0, 0, 268);
      c.clip();
      for (let j = 0; j < 32; j++)
        star(gold, 251 * cos((j * tau) / 32), 251 * sin((j * tau) / 32), 10, 5, t);
      const scale = 1.62 + 0.13 * cos(t);
      puppet(
        to,
        p,
        i === 0 ? p.role : p.rival,
        t + i,
        0,
        scale * 298,
        scale,
        i === 0 ? side : -side,
        8,
        aim,
        lift,
        action,
        0,
        s.style + i,
      );
      c.restore();
    }
    node(W * 0.56 + aim * 30, H * 0.52 + lift * 34, 0.25 * cos(t), 1.35 + action * 0.36);
    token(to, k, t, action, s.skin);
    c.restore();
    c.restore();
    return;
  }
  scenery(to, W, H, stage, s.site, s.skin, t, aim, lift, rand, p.seed);
  // Adjustable theatrical crosslights.
  for (const i of [-1, 1]) {
    const beam = (i * 0.26 + aim * 0.23) * W + (i * action + 0.6 * sin(t)) * 91;
    const origin = i * W * 0.64;
    poly(white + "23", [origin - 54, -H, origin + 54, -H, beam + 183, stage, beam - 183, stage]);
    disc(white + "27", beam, stage, 185, 23);
  }
  const bow = act === 3 ? sin(PI * u) ** 4 : 0;
  const hop = 12 * (1 + sin(2 * t));
  const offset = duet ? 205 * z : W * (0.15 + s.rim * 0.5);
  const anchor = aim * 0.083 * W + side * (-offset + sin(t * s.pace) * 31 * z);
  const soloScale = z,
    base = stage;
  const rhythm = t * s.pace + action * 0.38;
  if (duet) {
    const entrance = act === 1 ? (1 - u) ** 3 * W : 0;
    puppet(
      to,
      p,
      p.rival,
      rhythm + 2.1,
      side * (offset + entrance + 27 * z * cos(t)) + aim * W * 0.073,
      stage,
      z * 0.95,
      -side,
      hop,
      -aim,
      lift,
      action,
      bow,
      s.style + 1,
    );
  }
  puppet(
    to,
    p,
    p.role,
    rhythm,
    anchor,
    base,
    soloScale,
    side,
    hop + action * 23,
    aim,
    lift,
    action,
    bow,
    s.style,
  );
  // Each story has a signature prop, path and audience intervention.
  let tx = anchor + side * (226 + 26 * sin(t)) * soloScale;
  let ty = base - (351 + 23 * cos(1.4 * t) + hop) * soloScale;
  if (duet) {
    tx = side * offset * (act === 5 ? -0.85 * cos(PI * u) : 0.4 * sin(t));
    ty = stage - z * (526 + 26 * sin(t));
  }
  if (act === 3) {
    tx = side * offset * (k % 2 ? 0.43 : -0.43);
    ty = stage - z * (517 + 12 * bow);
  }
  if (k === 0) ty -= 78 * action;
  if (k === 1 || k === 6) {
    tx += (anchor + side * soloScale * 29 * sin(2 * rhythm) - tx) * action;
    ty += (base - ((k === 1 ? 426 : 330) + hop) * soloScale - ty) * action;
  }
  if (k === 2) tx -= side * W * 0.77 * action;
  if (k === 3) ty -= action * H * 0.22;
  if (k === 7) {
    tx += side * action * W * 0.28;
    ty -= action * H * 0.4;
  }
  const size = z;
  tx = Math.max(-W + size * 81, Math.min(W - size * 81, tx + aim * 49));
  ty = Math.max(-H + size * 97, Math.min(H - size * 97, ty + lift * 61));
  node(tx, ty, 0.15 * sin(t * 1.2) + 0.23 * aim, size * (1 + 0.23 * action));
  token(to, k, t, action, s.skin);
  c.restore();
  if (act !== 0 && alternate !== 0) {
    if (alternate === 1) {
      for (let j = 0; j < 20; j++) {
        const px = W * (j / 9.5 - 1);
        const py = -H + 61 + 41 * sin(j * 0.4 + t * 0.6);
        stroke(gold, 2, px, -H, px, py);
        star(j % 2 ? gold : white, px, py, 22, 5, t * 0.27);
      }
    }
    if (act === 3) {
      for (let j = 0; j < 48; j++) {
        const px = (rand(j + 40) * 2 - 1) * W + 22 * sin(t + j);
        const py = H * (((rand(j) + u * 0.77) % 1) * 2.5 - 1.32);
        node(px, py, t * 2 + j);
        to.rect(j % 3 ? gold : white, -9, -4, 18, 8);
        c.restore();
      }
    }
    c.restore();
    return;
  }
  // Silk scrims and embroidered valances.
  const fold = s.booth;
  for (const i of [-1, 1]) {
    node(W * i, 0, 0, -i, 1);
    const spread = W * (0.085 + fold * 0.011);
    for (let j = 5; j >= 0; j--) {
      const f = (spread * (j + 1)) / 6,
        corner = f * (1.5 + 0.2 * cos(t + j));
      c.beginPath();
      c.moveTo(-1, -H);
      c.lineTo(corner, -H);
      c.bezierCurveTo(f * 0.91, -H * 0.42, f * 0.4, H * 0.06, f * 0.49, H * 0.37);
      c.lineTo(f, H);
      c.lineTo(-1, H);
      c.closePath();
      tint(j % 2 ? shade : ink, j % 2 ? cloth : shade, 0, 0, f, 0);
      c.fill();
      if (j === 5) {
        c.strokeStyle = gold;
        c.lineWidth = 4;
        c.stroke();
      }
    }
    stroke(gold, 10, 0, H * 0.36, spread * 0.5, H * 0.35);
    disc(ink, spread * 0.5, H * 0.35, 16);
    star(gold, spread * 0.5, H * 0.35, 13, 6, t);
    c.restore();
  }
  const count = 3 + fold,
    d = (2 * W) / count;
  for (let j = 0; j < count; j++) {
    const X = -W + j * d,
      fall = H * (0.13 + 0.04 * sin(t + j));
    c.beginPath();
    c.moveTo(X, -H - 5);
    c.bezierCurveTo(X + d * 0.19, -H + fall, X + d * 0.81, -H + fall, X + d, -H - 5);
    c.fillStyle = shade;
    c.fill();
    c.lineWidth = 5;
    c.strokeStyle = gold;
    c.stroke();
    star(gold, X + d / 2, -H + fall * 0.51, fall * 0.17, 5);
  }
  for (let j = 0; j < 36; j++) {
    const a = rand(j + 60) * W * 2 - W + sin(t + j) * 18,
      b = ((rand(j + 20) + u * 0.11) % 1) * 2 * H - H;
    star(white + "a8", a, b, 3 + rand(j + 120) * 3, 4, t + j);
    if (k === 5 && j % 3 === 0) glow(gold, a, b, 9 + action * 38);
  }
  c.restore();
};
