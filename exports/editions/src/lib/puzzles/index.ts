import type { Draw, Work, Shot } from "../spec";
const { sin, cos, PI, min, max, floor, ceil } = Math;
const tau = PI * 2;
function board(s: Shot, w: number, h: number) {
  const cols =
    w / h < 0.85
      ? s.total === 8
        ? 2
        : 3
      : w / h < 1.3
        ? s.total <= 9
          ? 3
          : 4
        : s.total < 9
          ? s.total / 2
          : s.total === 9
            ? 3
            : s.total === 12
              ? 4
              : 5;
  const rows = ceil(s.total / cols),
    header = min(92, h * 0.14);
  const dx = min((w * 0.93) / cols, (((h - header) * 0.94) / rows) * 1.43);
  const dy = min(((h - header) * 0.94) / rows, dx * 1.3);
  const points = Array.from({ length: s.total }, (_, i) => {
    const row = floor(i / cols),
      n = min(cols, s.total - row * cols);
    return [
      w / 2 + ((i % cols) - (n - 1) / 2) * dx,
      h / 2 + header * 0.42 + (row - (rows - 1) / 2) * dy,
    ];
  });
  return { cols, points, unit: min(dx, dy), header };
}
function closest(points: number[][], x: number, y: number) {
  let best = Infinity,
    idx = -1;
  points.forEach(([a, b], i) => {
    const d = Math.hypot(x - a, y - b);
    if (d < best) {
      best = d;
      idx = i;
    }
  });
  return { idx, best };
}
export function pick(
  p: Work,
  index: number,
  w: number,
  h: number,
  x: number,
  y: number,
  key: string,
) {
  const s = p.scenes[index],
    { cols, points, unit } = board(s, w, h);
  const pos = closest(points, x * w, y * h);
  if (s.solved) {
    if (key === "tap" || key === "Enter") {
      if (p.scenes.every((r) => r.solved))
        for (const r of p.scenes) {
          delete r.solved;
          delete r.guess;
          delete r.cursor;
        }
      return true;
    }
    return false;
  }
  if (key === "tap") {
    if (pos.best > unit * 0.62) return false;
    s.cursor = pos.idx;
  } else if (key !== "Enter") {
    const v = ({ w: -cols, s: cols, a: -1, d: 1 } as Record<string, number>)[key] || 0;
    s.cursor = max(0, min(s.total - 1, (s.cursor ?? 0) + v));
    return false;
  }
  s.guess = s.cursor ?? 0;
  s.solved = s.guess === s.odd;
  return false;
}
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const { points, unit, header } = board(s, w, h);
  const { shape: n, piece: k, format: f, odd } = s;
  const [night, shade, gold, blush, cream, jade] = s.palette;
  const [bg, fg] = s.paper ? [cream, night] : [night, cream];
  const q = u * tau * s.spin + s.phase;
  const disc = (col: string, a: number, b: number, r: number, m = r, angle = 0) => {
    c.beginPath();
    c.ellipse(a, b, r, m, angle, 0, tau);
    c.fillStyle = col;
    c.fill();
  };
  const box = (col: string, a: number, b: number, W: number, H: number, r = 0) => {
    c.beginPath();
    c.roundRect(a, b, W, H, r);
    c.fillStyle = col;
    c.fill();
  };
  const line = (col: string, r: number, ...v: number[]) => {
    c.beginPath();
    for (let j = 0; j < v.length; j += 2) c.lineTo(v[j], v[j + 1]);
    c.lineWidth = r;
    c.strokeStyle = col;
    c.stroke();
  };
  const poly = (col: string, ...v: number[]) => {
    c.beginPath();
    for (let j = 0; j < v.length; j += 2) c.lineTo(v[j], v[j + 1]);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  };
  const turn = (a: number, b: number, t: number) => {
    c.save();
    c.translate(a, b);
    c.rotate(t);
  };
  const many = (count: number, fn: (i: number) => void) => {
    for (let i = 0; i < count; i++) {
      turn(0, 0, (i * tau) / count);
      fn(i);
      c.restore();
    }
  };
  const star = (col: string, r: number, z: number, l: number) => {
    const pts = [];
    for (let j = 0; j < l * 2; j++) {
      const t = (j * PI) / l - PI / 2;
      pts.push(cos(t) * (j % 2 ? z : r), sin(t) * (j % 2 ? z : r));
    }
    poly(col, ...pts);
  };
  box(bg, 0, 0, w, h);
  c.lineCap = "round";
  c.lineJoin = "round";
  if (f === 0 || f === 7) {
    const gap = unit * 0.21;
    for (let a = 0; a < w + gap; a += gap)
      for (let b = 0; b < h + gap; b += gap)
        disc(fg + "26", a + sin(q + b) * gap * 0.06, b, unit * 0.009);
  } else if (f === 1 || f === 9) {
    for (let j = 0; j < 12; j++) {
      const t = j / 12;
      const g = c.createLinearGradient(t * w, 0, (t + 1 / 12) * w, 0);
      g.addColorStop(0, fg + "16");
      g.addColorStop(1, fg + "00");
      c.fillStyle = g;
      c.fillRect(t * w, 0, w / 12, h);
    }
  } else if (f === 4 || f === 2) {
    for (let j = 0; j < 24; j++) line(fg + "14", 1, (w * j) / 18, 0, (w * (j - 6)) / 18, h);
  } else {
    for (let j = 0; j < 8; j++)
      disc(fg + "08", w * (0.04 + 0.12 * j), h * (0.35 + 0.22 * cos(j + q)), unit * 1.14);
  }
  const font = min(31, w * 0.052, h * 0.061);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = fg;
  c.font = "italic " + font + "px Georgia, serif";
  const won = p.scenes.filter((r) => r.solved).length;
  const caption = s.solved
    ? won === p.scenes.length
      ? "All found · Tap to replay"
      : "Found it · Tap to continue"
    : s.guess != null
      ? "Look again · Try another"
      : "Tap the odd one";
  c.fillText(caption, w / 2, header * 0.49, w * 0.9);
  for (let j = 0; j < p.scenes.length; j++)
    disc(
      p.scenes[j].solved ? jade : s === p.scenes[j] ? fg : fg + "55",
      w / 2 + (j - 2) * 15,
      header * 0.83,
      3.25,
    );
  const focus = closest(points, x * w, y * h);
  for (const [i, [a, b]] of points.entries()) {
    const unusual = i === odd,
      active = s.cursor === i || (focus.idx === i && focus.best < unit * 0.5);
    const correct = s.solved && unusual,
      bad = !s.solved && s.guess === i;
    const phase = q + i * 0.43;
    const v = unit / 108;
    turn(a, b, 0);
    c.scale(v, v);
    if (active || correct || bad || (unusual && action > 0.02)) {
      c.save();
      c.globalAlpha *= active || correct || bad ? 1 : action;
      const col = correct ? jade : bad ? "#ef4a40" : fg;
      disc(col + "22", 0, 0, 49);
      for (let j = 0; j < 4; j++) {
        line(col, 2.3, 35, -45, 45, -45, 45, -35);
        c.rotate(PI / 2);
      }
      c.restore();
    }
    c.globalAlpha *= unusual ? 1 : 1 - 0.69 * action;
    if (f === 0 || f === 3) {
      disc(f === 3 ? shade : fg + "24", 0, 2, 40);
      disc(f === 3 ? night : bg, 0, 0, 37);
    } else if (f === 1 || f === 8) {
      box(f === 1 ? fg + "18" : shade, -39, -35, 78, 74, 11);
      box(f === 1 ? bg : night, -37, -36, 74, 69, 9);
    } else if (f === 2) {
      line(fg + "70", 1.1, 0, -48, 0, -23);
      disc(fg, 0, -44, 3);
    } else if (f === 6 || f === 9) {
      disc(fg + "29", 0, 35, 23 + sin(phase) * 4, 3);
    }
    const light = s.paper && ![3, 8].includes(f);
    const paper = light ? night : cream,
      ground = light ? cream : night;
    const t = q + 0.7 * x - 0.4 * y;
    c.translate((x - 0.5) * 8, 2.9 * sin(phase) + (y - 0.5) * 7);
    c.rotate(0.09 * sin(t) + 0.2 * (x - 0.5));
    const grow = 1 + 0.05 * cos(phase) + 0.045 * (active ? 1 : 0);
    c.scale(grow, grow);
    const count = n + Number(unusual);
    switch (k) {
      case 0:
        c.rotate(t);
        many(4, (i) => {
          poly(i === 2 && unusual ? paper : i % 2 ? gold : blush, 0, 0, -8, -25, 10, -26, 9, -13);
          poly(paper, 0, 0, -8, -25, -8, -12);
        });
        disc(ground, 0, 0, 5);
        disc(gold, 0, 0, 3);
        break;
      case 1:
        c.rotate(t * 0.5);
        many(count, (i) => {
          disc(i === 0 ? blush : paper, 0, -20, 6);
          disc(jade, 1, -21, 2);
        });
        disc(gold, 0, 0, 10);
        disc(ground, 0, 0, 5);
        break;
      case 2:
        poly(blush, -19, -6, 0, -30, 19, -6, 0, 18);
        poly(gold, 0, -30, 19, -6, 0, 18);
        line(paper, 2, -18, -6, 18, -6);
        line(paper, 2, 0, 17, 4 * sin(t), 28);
        if (!unusual) disc(ground, 0, -6, 5);
        break;
      case 3:
        c.rotate(0.8);
        disc(gold, 0, -13, 14);
        disc(ground, 0, -13, 8);
        line(gold, 7, 0, 0, 0, 26);
        line(gold, 6, 0, 22, 11, 22);
        if (!unusual) line(gold, 5, 0, 10, 9, 10);
        break;
      case 4:
        disc(blush, 0, 0, 27);
        disc(paper, 0, 0, 22);
        disc(blush, 0, 0, 19);
        c.rotate(t * 0.4);
        many(unusual ? 3 : 4, () => disc(ground, 0, -10, 4));
        break;
      case 5:
        c.rotate(t * 0.24);
        star(paper, 30, 30, unusual ? 3 : 4);
        star(blush, 21, 21, unusual ? 3 : 4);
        disc(ground, 0, 0, 7);
        break;
      case 6:
        c.rotate(t * 0.23);
        many(unusual ? 3 : 4, () => {
          disc(jade, 0, -14, 12, 14);
          disc(gold, 0, -16, 3);
        });
        disc(ground, 0, 0, 5);
        break;
      case 7:
        for (let j = 0; j < 3; j++) {
          c.rotate(PI / 3);
          c.beginPath();
          c.ellipse(0, 0, 27, 10, 0, 0, tau);
          c.lineWidth = 2;
          c.strokeStyle = paper;
          c.stroke();
        }
        disc(unusual ? blush : gold, 0, 0, 8);
        if (unusual) disc(ground, 0, 0, 5);
        break;
      case 8:
        c.rotate(t * 0.45);
        star(gold, 30, 13, n + 3);
        disc(blush, 0, 0, 13);
        if (unusual) star(ground, 10, 4, 5);
        break;
      case 9:
        disc(paper, 0, 20, 6);
        disc(blush, 0, -17, 7);
        disc(gold, 0, -4, 17, 17);
        poly(gold, -17, -5, -24, 16, 24, 16, 17, -5);
        box(paper, -24, 11, 48, 6, 3);
        if (!unusual) box(ground, -11, -5, 22, 6, 3);
        break;
      case 10:
        poly(gold, -27, -15, -12, -5, 0, -23, 12, -5, 27, -15, 20, 18, -20, 18);
        box(paper, -21, 12, 42, 5, 2);
        disc(unusual ? ground : blush, 0, 2, 6);
        if (unusual) disc(gold, 0, 2, 3);
        break;
      case 11:
        line(jade, 4, 0, -8, 0, 28);
        disc(jade, -9, 16, 7, 14, -0.7);
        if (!unusual) disc(jade, 9, 16, 6, 13, 0.76);
        disc(blush, 0, -11, 16, 12);
        poly(blush, -16, -10, -17, -27, -6, -19, 0, -27, 6, -19, 17, -27, 16, -10);
        break;
      case 12:
        disc(gold, 0, 9, 20, 17);
        disc(gold, 0, -5, 13, 17);
        line(paper, 3, 0, -20, 5, -28);
        disc(jade, unusual ? 13 : -9, -24, 9, 5, unusual ? 0.34 : -0.34);
        disc(cream, -9, 7, 3, 6, 0.4);
        break;
      case 13:
        box(paper, -24, -24, 48, 48, 9);
        many(4, () => disc(ground, 12, 12, 4.5));
        if (!unusual) disc(blush, 0, 0, 5);
        break;
      case 14:
        disc(blush, 0, 0, 21, 20);
        disc(gold, 0, 0, 12, 20);
        box(paper, -13, -23, 26, 6, 2);
        box(paper, -13, 17, 26, 6, 2);
        if (unusual) box(ground, -17, -3, 34, 6);
        line(gold, 3, 0, 23, 0, 30);
        break;
      case 15:
        c.rotate(t);
        many(unusual ? 4 : 5, (i) => disc(i % 2 ? blush : jade, 6, -13, 7, 16, 0.46));
        disc(gold, 0, 0, 6);
        break;
      case 16:
        disc(paper, 0, 0, 30, 18);
        disc(jade, 7 * sin(t), 0, 14);
        disc(ground, 7 * sin(t), 0, 9);
        disc(cream, 7 * sin(t) - 3, -4, 3);
        if (unusual) for (let j = -1; j <= 1; j++) line(paper, 3, j * 12, -13, j * 16, -24);
        break;
      case 17:
        c.rotate(t * 0.4);
        many(unusual ? 5 : 6, () => {
          line(paper, 3, 0, 0, 0, -28);
          line(paper, 2, -7, -23, 0, -15, 7, -23);
        });
        disc(blush, 0, 0, 6);
        break;
      case 18:
        c.rotate(t * 0.54);
        disc(blush, 0, 0, 16);
        line(gold, 4, -25, 11, 24, -10);
        disc(paper, 24, -10, 5);
        if (!unusual) disc(paper, -25, 11, 5);
        break;
      default:
        disc(gold, 19, 3, 11);
        disc(ground, 19, 3, 7);
        poly(blush, -13, 10, -30, -10, -19, -8, -10, 0);
        disc(blush, 0, 4, 20, 15);
        box(gold, -13, -15, 26, 6, 3);
        disc(paper, 0, -18, 4);
        if (unusual) star(paper, 9, 4, 5);
        else disc(paper, 0, 4, 4);
    }
    c.restore();
  }
};
