import type { Tools } from "./set";
import type { Work } from "../spec";
const { sin, cos } = Math;
const d = "#251823",
  red = "#e24132",
  pale = "#fff2cd",
  blush = "#ff896f";
const fur = [
  pale,
  "#e56224",
  "#ba6234",
  "#fffae0",
  pale,
  "#ffdeac",
  "#edd6ff",
  "#6abe78",
  "#f9ba69",
  "#feb642",
];
function head(to: Tools, k: number, t: number, look: number, nod: number, colors: string[]) {
  const { c, disc, path, star, stroke, node, ring, poly } = to;
  const [_, shade, , , gold, jade] = colors;
  const f = fur[k];
  if (k === 9)
    for (let i = 0; i < 13; i++) {
      const a = (Math.PI * 2 * i) / 13;
      disc(i % 2 ? "#9c2925" : "#be4121", 82 * cos(a), 75 * sin(a), 42 + 5 * sin(t * 2 + i), 38, a);
      disc("#de6230", 78 * cos(a), 72 * sin(a), 29, 19, a);
    }
  if (k === 5) disc(shade, 0, 0, 104, 81);
  for (const side of [-1, 1]) {
    node(54 * side, -43, 0, side, 1);
    switch (k) {
      case 0:
        node(-8, 0, 0.15 + 0.17 * sin(t * 2 + side), 1);
        disc(d, 0, -59, 30, 94);
        disc(f, 0, -59, 25, 89);
        disc(blush, 0, -59, 14, 68);
        c.restore();
        break;
      case 8:
        stroke(d, 9, 33, -60, 48, -94);
      // Fall through - pointed ears
      case 1:
        path(f, "M-41 -22 Q14 -74 40 -79 Q53 -49 34 24Z", d, 6);
        path("#a93230", "M-20 -21 L28 -59 L25 5Z");
        break;
      case 2:
        poly(d, [-40, 6, 49, -52, 27, 46]);
        break;
      case 3:
      case 9:
        disc(d, 12, -10, 37);
        disc(k === 9 ? f : "#593241", 10, -10, 25);
        break;
      case 4:
        path(d, "M-40 0 Q-50 -64 0 -71 Q-20 -36 34 -53 L-2 0Z");
        break;
      case 6:
        path("", "M-25 -15 Q-17 -91 29 -74", d, 6);
        disc(gold, 29, -74, 12);
        break;
    }
    c.restore();
  }
  disc(d, 0, 0, 99, 83);
  disc(f, 0, 0, 94, 78);
  if (k === 5 || k === 6) for (let i = -2; i <= 2; i++) disc(pale, i * 27, -68 + 5 * i * i, 24);
  if (k === 1 || k === 8)
    path(pale, "M-92 -7 Q-37 3 0 47 Q37 3 92 -7 Q93 16 110 20 L54 59 Q0 100 -54 59 L-110 20Z");
  if (k === 9 || k === 8)
    for (let a = -1; a <= 1; a++)
      poly("#963024", [a * 25 - 9, -65, a * 25 + 9, -65, a * 22, -29 + 8 * Math.abs(a)]);
  if (k === 7) disc("#d7efab", 0, 40, 75, 37);
  for (const side of [-1, 1]) {
    node(42 * side + look * 6, k === 7 ? -46 : 0, 0, side, 1);
    if (k === 5) {
      ring(d, 29, 43, -26, 34);
      ring("#c97f37", 22, 43, -26, 34);
      ring(gold, 6, 43, -26, 35);
    }
    if (k === 2) {
      disc("#633122", 0, 1, 52);
      disc(pale, 0, 1, 45);
      ring(gold, 5, 0, 0, 38);
    }
    if (k === 3) disc(d, 5, 4, 28, 37, -0.58);
    if (k === 7) {
      disc(d, 0, 0, 41);
      disc(f, 0, 0, 36);
      disc(pale, 0, 0, 28);
    }
    if (k === 4) {
      disc(d, 5, -4, 25, 33, 0.65);
    }
    const eye = k === 2 || k === 6 || k === 7 ? 21 : 15;
    const open = Math.min(1, 0.05 + (1 - cos(3.2 * t)) * 17);
    node(look * 5 * side, nod * 5, 0, 1, open);
    disc(k === 3 || k === 4 ? pale : d, 0, 0, eye, eye + 5);
    disc(d, 1, 1, eye - 4, eye + 1);
    disc("#ffffff", -4 * side, -6, 5);
    c.restore();
    disc(blush, 15, k === 7 ? 54 : 28, k === 7 ? 18 : 11, 6);
    if (k !== 7) stroke(d, 5, -9, -31, 8, -36 + 6 * sin(2 * t));
    c.restore();
  }
  node(look * 12, 21 + nod * 6);
  if (k === 2 || k === 4) {
    path(gold, "M-14 -3 Q9 -31 22 -9 L9 28Z", d, 4);
    if (k === 4) poly("#f78025", [-19, 1, 20, -9, 124, 31, 4, 27]);
  } else if (k === 7 || k === 6) path("", "M-18 2 Q0 22 18 2", d, 6);
  else {
    disc(pale, 0, 12, 35, 26);
    path(d, "M-16 -4 Q0 -15 16 -4 Q5 22 0 14 Q-5 16 -16 -4");
    path("", "M-16 19 Q-8 28 0 15 Q8 28 16 19", d, 3);
    if (k === 0) stroke("#ffffff", 9, 0, 23, 0, 34);
  }
  c.restore();
  if (k === 6) star(jade, 0, -44, 21);
}
export function puppet(
  to: Tools,
  p: Work,
  k: number,
  t: number,
  x: number,
  floor: number,
  scale: number,
  flip: number,
  hop: number,
  aim: number,
  lift: number,
  action: number,
  bow: number,
  style: number,
) {
  const { c, disc, stroke, path, node, star, poly } = to;
  const [ink, shade, cloth, sky, gold, jade, white] = p.colors;
  const f = fur[k],
    coat = (p.coat + (p.role === k ? 0 : 2)) % 5,
    body = [jade, cloth, shade, "#c73745", "#15747a"][coat],
    trim = [gold, pale, sky, jade, "#f76941"][p.trim];
  const joint = (x: number, y: number, r: number) => {
    disc(d, x, y, r);
    disc(gold, x, y, r * 0.74);
    disc("#a45922", x, y, r * 0.35);
    disc(pale, x - 3, y - 4, r * 0.18);
  };
  const link = (x: number, y: number, a: number, b: number, col: string, r: number) => {
    stroke(d, r + 7, x, y, a, b);
    stroke(col, r, x, y, a, b);
  };
  const wave = sin(2 * t),
    step = sin(t),
    sway = 0.125 * wave + 0.09 * aim * flip + 0.39 * bow;
  node(x, floor, 0, flip * scale, scale);
  disc("#10061886", 0, 8, 159 - hop * 0.4, 19);
  const h = -142 + 12 * wave * wave - hop;
  for (const i of [-1, 1]) {
    const ax = i * 32,
      fx = i * (53 + 35 * step) + 12 * wave,
      fy = -17 - Math.max(0, i * cos(t)) * 38 - hop * (i > 0 ? 1.21 : 0.89);
    const dx = fx - ax,
      dy = fy - h,
      L = Math.hypot(dx, dy),
      bend = Math.sqrt(Math.max(0, 70 ** 2 - 0.25 * L * L)) / L;
    const mx = (fx + ax) / 2 + dy * bend * i,
      my = (h + fy) / 2 - dx * bend * i;
    link(ax, h, mx, my, shade, 32);
    link(mx, my, fx, fy, white, 24);
    joint(mx, my, 14);
    node(fx, fy, 0.11 * wave * i, i, 1);
    path(ink, "M-16 -20 H15 Q12 -10 38 -8 Q51 -7 47 14 H-18Z", d, 5);
    stroke(gold, 5, -17, 12, 45, 12);
    c.restore();
  }
  node(0, h, sway, p.shape, 1);
  if (k === 6 || k === 4) {
    for (const i of [-1, 1]) {
      node(i * 36, -66, 0.23 * i * sin(t * 2), i, 1);
      if (k === 4) {
        for (let j = 0; j < 5; j++) {
          node(0, -14, 0.24 * j - 0.58);
          disc(d, 78, 0, 86, 21);
          disc(pale, 78, 0, 83, 17);
          disc(shade, 138, 0, 24, 11);
          c.restore();
        }
      } else {
        path(
          shade,
          "M-8 10 Q104 -146 172 -126 Q208 -24 92 -8 Q186 44 112 88 Q20 61 -8 10",
          gold,
          6,
        );
        disc(trim, 121, -66, 32, 39, 0.8);
        disc(ink, 121, -66, 19);
        disc(gold, 85, 37, 23);
      }
      c.restore();
    }
  } else if (k === 1 || k === 9 || k === 8) {
    node(-27, 12, -0.2 * wave);
    path(f, "M0 -7 C-107 -6 -98 -85 -184 -89 Q-174 69 0 15Z", d, 6);
    poly(pale, [-177, -84, -122, -54, -162, -21]);
    c.restore();
  }
  const wire = (x: number, y: number) => {
    const a = -Math.tan(sway) * 2400;
    stroke("#140a1c7a", 3, x, y, x + a + 19 * wave, y - 2400);
    stroke("#fff6bcaf", 1.5, x + 1, y, x + a + 19 * wave + 1, y - 2400);
  };
  wire(-26, -186);
  wire(26, -186);
  for (const i of [-1, 1]) {
    const shoulder = 55 * i,
      raise = i === 1 ? -0.28 + action * 0.8 - lift * 0.32 : -0.87;
    const a = raise + 0.72 * sin(t * (1 + (style % 3) * 0.5) + i),
      b = a + 0.69 + 0.48 * cos(2 * t + i) + aim * 0.45;
    const ex = shoulder + i * 79 * cos(a),
      ey = -96 - 79 * sin(a),
      wx = ex + i * 82 * cos(b),
      wy = ey - 82 * sin(b);
    wire(wx, wy);
    link(shoulder, -96, ex, ey, body, 43);
    link(ex, ey, wx, wy, trim, 28);
    joint(ex, ey, 17);
    node(wx, wy, -b * i, i, 1);
    disc(d, 11, 0, 27, 22);
    disc(pale, 11, 0, 23, 18);
    disc(pale, 9, -15, 10, 12);
    stroke(d, 8, -9, -20, -9, 20);
    stroke(gold, 4, -9, -18, -9, 18);
    c.restore();
  }
  if (coat === 1) {
    path(body, "M-57 -104 L0 -126 L57 -104 L64 5 L28 38 L0 3 L-28 38 L-64 5Z", d, 6);
    poly(white, [-37, -109, 0, -32, 37, -109]);
    for (const i of [-1, 1]) {
      stroke(gold, 7, i * 47, -100, i * 40, -12);
      stroke(ink, 13, i * 8, -62, i * 39, -58);
      star(trim, i * 30, 7, 13, 5);
    }
  } else if (coat === 2) {
    path(body, "M-52 -111 H52 L50 -66 Q106 -30 117 31 Q0 56 -117 31 Q-106 -30 -50 -66Z", d, 6);
    for (let j = -3; j <= 3; j++) {
      node(j * 12, -69, -j * 0.187);
      poly(trim, [-4, 0, 15, 90, -15, 90]);
      disc(gold, 0, 92, 8);
      c.restore();
    }
    stroke(gold, 7, -49, -62, 49, -62);
  } else if (coat === 4) {
    path(body, "M-52 -110 L0 -129 L52 -110 L62 3 Q0 39 -62 3Z", d, 6);
    for (let j = 0; j < 4; j++) stroke(pale, 8, -55, -74 + 20 * j, 55, -74 + 20 * j);
    poly(red, [-58, -110, 0, -41, 58, -110]);
    stroke(d, 10, -59, 0, 59, 0);
    joint(0, 0, 14);
  } else {
    path(body, "M-51 -117 Q0 -136 51 -117 L52 -57 L87 17 Q0 47 -87 17 L-52 -57Z", d, 7);
    poly(shade, [-46, -110, 0, -52, 49, -110]);
    path("", "M-80 12 Q0 39 80 12", gold, 7);
    for (let j = -2; j <= 2; j++) star(trim, j * 27, 1 - j * j * 2, 12, 4);
  }
  for (let j = -3; j <= 3; j++) disc(white, 17 * j, -109 - 1.7 * j * j, 19);
  joint(0, -84, 17);
  joint(0, -40, 10);
  node(0, -188, 0.11 * sin(3 * t) + aim * 0.16 + 0.33 * bow);
  head(to, k, t, aim * flip, lift + bow, p.colors);
  c.restore();
  c.restore();
  c.restore();
}
