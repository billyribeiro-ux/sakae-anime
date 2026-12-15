import type { Draw } from "../spec";
type P = [number, number];
const { PI, sin, cos, sqrt, atan2, min, max, hypot, abs, floor } = Math;
const turn = 2 * PI;
const frac = (x: number) => x - floor(x);
const offset = ([x, y]: P, l: number, a: number): P => [x + cos(a) * l, y + sin(a) * l];
const mix = ([x, y]: P, [X, Y]: P, t: number): P => [x + (X - x) * t, y + (Y - y) * t];
// Solve the two-bar linkage in the actor's plane, capping extension to keep
// knees and elbows on the intended side of the hip-to-contact axis.
function solve(a: P, target: P, l: number, m: number, side: number): [P, P] {
  const [x, y] = a;
  const dir = atan2(target[1] - y, target[0] - x);
  const d = max(abs(l - m) + 0.1, min(l + m - 0.03, hypot(target[0] - x, target[1] - y)));
  const n = (l * l - m * m + d * d) / (2 * d);
  return [
    offset(offset(a, n, dir), side * sqrt(max(0, l * l - n * n)), dir + PI / 2),
    offset(a, d, dir),
  ];
}
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const { sport, ground, tempo, side, angle, lens, style } = s;
  const [ink, mid, light, cream, red] = p.colors;
  const unit = min(w, h) / 430;
  const W = w / (2 * unit),
    H = h / (2 * unit);
  const X = x - 0.5,
    Y = y - 0.5,
    t = u * tempo + s.phase;
  const noise = (i: number) => frac(sin(s.seed * 0.113 + i * 71.3) * 23619);
  const node = (x: number, y: number, a = 0, z = 1) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(z, z);
  };
  const end = () => c.restore();
  const rect = (f: string, x: number, y: number, b: number, d: number) => {
    c.fillStyle = f;
    c.fillRect(x, y, b, d);
  };
  const disc = (f: string, x: number, y: number, b: number, d = b, a = 0) => {
    c.fillStyle = f;
    c.beginPath();
    c.ellipse(x, y, b, d, a, 0, turn);
    c.fill();
  };
  const path = (a: P[]) => {
    c.beginPath();
    for (const v of a) c.lineTo(...v);
  };
  const line = (f: string, l: number, ...a: P[]) => {
    path(a);
    c.strokeStyle = f;
    c.lineWidth = l;
    c.stroke();
  };
  const poly = (f: string, ...a: P[]) => {
    path(a);
    c.fillStyle = f;
    c.fill();
  };
  const ring = (f: string, l: number, x: number, y: number, r: number) => {
    c.beginPath();
    c.arc(x, y, r, 0, turn);
    c.lineWidth = l;
    c.strokeStyle = f;
    c.stroke();
  };
  const bands = (n: number, fn: (i: number) => void) => {
    for (let i = 0; i < n; i++) fn(i);
  };
  const foot = 126,
    slide = 76 * (u - 0.5) + X * 45;
  const dark = [2, 4, 8, 11, 13, 15].includes(ground);
  const border = dark ? light : mid;
  const bg = dark ? ink : cream;
  const scroll = t * 157;
  const base = H * 0.21 + 25;
  node(w / 2, h / 2, angle + 0.075 * X, unit);
  c.scale(side, 1);
  c.lineJoin = "round";
  c.lineCap = "round";
  rect(bg, -W * 2, -H * 2, W * 4, H * 4);
  const sunX = (noise(9) - 0.5) * W + X * 110,
    sunY = -56 + Y * 60;
  switch (ground) {
    case 0: {
      disc(red, sunX, sunY, H * 0.72);
      bands(16, (i) => rect(ink, -W * 2, base - i * 13, 4 * W, i * 0.45));
      break;
    }
    case 1:
    case 11: {
      for (let i = 0; i < 8; i++) {
        const yi = base - 44 * i;
        poly([mid, light, red, cream][i % 4], [-W * 2, yi], [W * 2, yi - 169], [-W * 2, yi - 45]);
      }
      break;
    }
    case 2: {
      bands(29, (i) => {
        const a = (i * turn) / 29 + 0.17 * t;
        poly(
          i % 2 ? mid : light,
          [sunX, sunY],
          offset([sunX, sunY], 1500, a),
          offset([sunX, sunY], 1500, a + 0.018),
        );
      });
      disc(red, sunX, sunY, 146);
      break;
    }
    case 3:
    case 8: {
      bands(3, (i) => {
        const col = i === 0 ? red : i === 1 ? light : mid;
        const cx = (i - 1) * W * 0.82 + sunX * 0.57;
        disc(col, cx, base - 78, W * 0.33, 158);
        rect(col, cx - W * 0.33, base - 78, W * 0.66, 212);
        for (let j = -4; j <= 4; j++) rect(bg, cx + j * W * 0.056, base - 64, 4, 165);
      });
      break;
    }
    case 4:
    case 14: {
      disc(ground === 4 ? cream : red, sunX, sunY, 96);
      for (let j = 0; j < 4; j++) {
        const peaks: P[] = [[-W * 2, H * 2]];
        for (let i = -20; i <= 20; i++)
          peaks.push([i * 62 - slide * (j + 0.6) * 0.5, base - 365 * noise(i + 57 * j) + j * 39]);
        poly([light, mid, ink, ground === 4 ? mid : light][j], ...peaks, [W * 2, H * 2]);
      }
      break;
    }
    case 5: {
      bands(27, (i) => ring(i % 3 === 0 ? ink : mid, 6 + sin(t + i) * 3, sunX, sunY, 23 + i * 15));
      break;
    }
    case 6:
    case 15: {
      for (let i = -10; i < 11; i++) {
        const rise = base - (75 + noise(i) * 376);
        const dx = i * 69 - slide;
        rect(i % 3 ? mid : light, dx, rise, 63, 544);
        for (let j = 0; j < 8; j++) rect(j % 2 ? ink : cream, dx + 12, rise + 18 + 27 * j, 36, 8);
      }
      break;
    }
    case 7: {
      node(slide, 0, -0.55);
      for (let i = -13; i <= 13; i++) rect(i % 3 === 0 ? red : ink, 56 * i, -1420, 28, 2840);
      end();
      break;
    }
    case 9:
    case 13: {
      const colors = [light, mid, red, bg];
      for (let i = -11; i <= 11; i++)
        for (let j = -7; j < 5; j++) {
          const dx = i * 54 - slide;
          disc(
            colors[Math.floor(noise(i + j * 13) * 4)],
            dx,
            j * 54 + 20,
            18 + 8 * sin(0.4 * i + 0.3 * j + t),
          );
        }
      break;
    }
    case 10: {
      for (let i = -9; i < 9; i++) {
        node(i * 90 + slide, -100, 0.4);
        rect(i % 2 ? red : light, -18, -670, 37, 1320);
        end();
      }
      disc(cream, sunX, sunY, 191);
      break;
    }
    case 12: {
      const gradient = c.createLinearGradient(0, -H, 0, base);
      gradient.addColorStop(0, mid);
      gradient.addColorStop(1, light);
      c.fillStyle = gradient;
      c.fillRect(-2 * W, -2 * H, 4 * W, 2 * H + base);
      disc(cream, sunX, sunY, 84);
      for (let i = 0; i < 21; i++) {
        const sx = (-1.35 + frac(noise(i) + t * 0.016) * 2.7) * W,
          sy = -noise(i + 27) * H + 34;
        disc(cream + "99", sx, sy, 47, 7);
        disc(cream + "99", sx + 19, sy + 4, 22, 11);
      }
      break;
    }
    default: {
      bands(12, (i) => {
        const pts: P[] = [];
        for (let j = -24; j <= 24; j++)
          pts.push([j * 42, -381 + 50 * i + 46 * sin(j * 0.46 + t * 0.59 + i * 0.4)]);
        line(i % 3 ? light : red, 24, ...pts);
      });
    }
  }
  const track = base + 4;
  rect(dark ? mid : light, -W * 2, track, 4 * W, H * 2);
  c.save();
  c.beginPath();
  c.rect(-2 * W, track, 4 * W, 2 * H);
  c.clip();
  const paint = style % 2 ? cream : ink;
  if (style === 0 || style === 3) {
    for (let i = 0; i < 5; i++) rect(paint, -W * 2, track + 15 + i * 36, 4 * W, 2);
    for (let i = -9; i < 11; i++) {
      const dx = i * 128 - (scroll % 128);
      line(paint, 5, [dx, track], [dx - 133, H * 1.6]);
    }
  } else if (style === 1 || style === 4) {
    for (let i = 0; i < 37; i++)
      ring(i % 2 ? cream : ink, 4, W * 0.68 + slide, H * 0.88, 24 + i * 22);
  } else {
    bands(100, (i) =>
      rect(
        paint,
        2.6 * W * (frac(noise(i) - t * 0.067) - 0.5),
        track + noise(i + 55) * H,
        6 + noise(i + 3) * 100,
        1.8,
      ),
    );
  }
  // Athlete space. The horizon follows the stance while the camera dollies.
  c.restore();
  const floorY = track + 34;
  const follow = angle + 0.075 * X;
  const extents = [296, 260, 286, 404, 265, 338, 374, 307, 312, 297, 283, 324, 374, 244, 237, 255];
  const halfwidth = [
    108, 139, 127, 149, 187, 208, 150, 186, 112, 126, 182, 141, 163, 172, 179, 176,
  ];
  const center = ((sport === 11 ? 0 : sin(u * turn) * 0.105) + X * 0.22) * W * min(1, W / 365);
  const available = H + floorY - 18 - abs(follow) * (abs(center) + 125);
  const z = min(
    lens * (0.97 + 0.055 * cos(u * PI) + Y * 0.11),
    available / extents[sport],
    (W - abs(center) - abs(follow) * 109 - 6) / halfwidth[sport],
  );
  node(center, floorY - z * foot, 0, z);
  const skin = ["#f7b678", "#a45139", "#e9804e", "#773332", "#bd6543"][p.tone];
  const shadow = ["#be5b3c", "#6b2930", "#ab4028", "#512335", "#783039"][p.tone];
  const body = [red, cream, mid, light][s.jersey];
  const trim = [cream, red, light, ink][s.jersey];
  const cycle = sport === 1,
    ski = sport === 4 || sport === 15,
    board = sport === 9;
  // Maintain contacts with moving props and landing planes.
  if (![11, 14].includes(sport)) disc(ink + "5c", 0, foot + 6, 115, 8);
  if (cycle) {
    for (const dir of [-1, 1]) {
      const xx = dir * 81;
      disc(cream + "71", xx, foot - 43, 41);
      bands(12, (i) =>
        line(
          ink + "a8",
          1,
          [xx, foot - 43],
          offset([xx, foot - 43], 43, (i * turn) / 12 + t * 2.7),
        ),
      );
      ring(ink, 6, xx, foot - 43, 43);
      ring(cream, 1.8, xx, foot - 43, 38);
    }
    line(ink, 6, [-81, 83], [-15, 83], [-42, 5], [-81, 83]);
    line(red, 6, [-42, 13], [56, 17], [-15, 83], [56, 17], [81, 83]);
    line(ink, 5, [56, 17], [52, -20], [72, -21]);
    line(ink, 7, [-53, 5], [-30, 5]);
    ring(ink, 5, -15, 83, 17);
  }
  if (sport === 11) {
    rect(ink + "60", -135, -H * 3, 270, H * 6);
    for (let i = 0; i < 42; i++) {
      const px = noise(i + 8) * 240 - 120,
        py = (frac(noise(i + 23) + t * 0.067) - 0.5) * 730;
      disc(i % 2 ? light : mid, px, py, 11, 6, i);
      disc(ink, px, py, 2);
    }
  }
  if (sport === 14) {
    rect(mid, -W * 3, -H * 0.42, W * 6, H * 3);
    bands(90, (i) =>
      rect(
        i % 2 ? cream : light,
        2.8 * W * (frac(noise(i) + t * 0.028) - 0.5),
        -H * 0.42 + noise(i + 30) * (H + 300),
        13 + noise(i + 97) * 76,
        2,
      ),
    );
  }
  if (sport === 12) {
    const dx = 132 - 264 * frac(t);
    rect(ink, dx - 3, foot - 54, 6, 54);
    rect(ink, dx - 23, foot - 4, 40, 5);
    rect(cream, dx - 9, foot - 61, 36, 10);
    rect(red, dx - 6, foot - 61, 11, 10);
  }
  const rim = dark ? cream + "d8" : ink + "ce";
  const actor = (time: number, ghost: boolean) => {
    const theta = turn * time,
      S = sin(theta),
      C = cos(theta),
      Q = frac(time);
    let hip: P = [0, 10 - 10 * S * S],
      tilt = 0.2 + 0.05 * C;
    const leap = 4 * Q * (1 - Q);
    if (cycle) {
      hip = [-41, -1];
      tilt = 0.99 + 0.03 * S;
    }
    if (ski) {
      hip = [-16 + 14 * C, 42 + 15 * S];
      tilt = 0.71 - 0.23 * S;
    }
    if (sport === 2) {
      hip = [-7, 20 + 9 * S];
      tilt = 0.32 - 0.11 * C;
    }
    if (sport === 3 || sport === 6 || sport === 12) {
      hip = [0, 17 - 75 * leap];
      tilt = 0.12 + 0.17 * C;
    }
    if (sport === 5 || sport === 10) {
      hip = [-13, 3 + 5 * C];
      tilt = sport === 10 ? 0.84 + 0.37 * S : 0.08 + 0.23 * C;
    }
    if (sport === 7) {
      hip = [0, 8 - 29 * leap];
      tilt = 0.085;
    }
    if (board) {
      hip = [-6, 32 + 18 * C - 35 * leap];
      tilt = 0.35 + 0.23 * S;
    }
    if (sport === 11) {
      hip = [20 * S, 16 * C];
      tilt = 0.19 * C;
    }
    if (sport === 13) {
      hip = [-9, 30 + 13 * S];
      tilt = 0.74 + 0.08 * C;
    }
    if (sport === 14) {
      hip = [-8, 1];
      tilt = 1.48 + 0.14 * S;
    }
    const shoulder = offset(hip, 91, tilt - PI / 2),
      neck = offset(hip, 105, tilt - PI / 2);
    const head = offset(neck, 17, 0.47 + tilt * 0.65 - PI / 2);
    const crank: P = [-15, 83];
    const legs = (near: boolean) => {
      const dir = near ? 1 : -1;
      const r = frac(time + (near ? 0 : 0.5)),
        a = turn * r;
      let target: P;
      // A linear support phase and a swept recovery phase separated by toe-off.
      if (r < 0.43) target = [35 - 157 * r, foot - 9];
      else {
        const f = (r - 0.43) / 0.57;
        target = [-32 + 67 * f - 38 * sin(turn * f), foot - 9 - 71 * sin(PI * f) ** 1.65];
      }
      if (cycle) target = offset(crank, 27, a);
      if (ski) target = [dir * (sport === 4 ? 34 + 16 * C : 25), foot - 11];
      if (sport === 2) target = [dir * 43, foot - 9];
      if ([3, 6, 12].includes(sport)) {
        target = [
          dir * (22 + leap * (sport === 3 ? 95 : 84)),
          foot - 9 - leap * (dir < 0 ? 128 : 145 + 19 * C),
        ];
      }
      if (sport === 5) target = [dir * 28, foot - 9];
      if (sport === 7) target = [dir * 10, foot - 9 - 29 * leap];
      if (board) target = [dir * 39, foot - 14 - 36 * leap];
      if (sport === 10) target = near ? [-14, foot - 8] : offset(hip, 126, PI + 0.24 * S);
      if (sport === 11) target = [dir * 54, 81 + 29 * cos(a)];
      if (sport === 13) target = near ? [24, foot - 10] : [-97, 78 + 25 * C];
      if (sport === 14) target = offset(hip, 124, PI + 0.27 * cos(a));
      const [knee, ankle] = solve(hip, target, 62, 62, -1);
      if (!ghost && ski) {
        const yy = ankle[1] + 9;
        line(ink, 5, [ankle[0] - 126, yy], [ankle[0] + 95, yy], [ankle[0] + 113, yy - 9]);
        line(cream, 2, [ankle[0] - 125, yy + 3], [ankle[0] + 95, yy + 3]);
      }
      if (!ghost && board && near) {
        node(0, foot - 4 - 36 * leap);
        const f = cos(turn * Q);
        disc(red, 0, 0, 69, 3 + 10 * abs(sin(turn * Q)));
        line(ink, 5, [-72, -8 * f], [-61, 0], [61, 0], [72, -8 * f]);
        for (const q of [-1, 1]) disc(ink, q * 48, 6 * f, 5);
        end();
      }
      if (!ghost && cycle) line(ink, 3, crank, ankle);
      if (!ghost && sport === 11) disc(light, ankle[0], ankle[1] + 7, 15, 7);
      const f = near ? skin : shadow;
      const j = near ? ink : mid;
      line(rim, 19, knee, ankle);
      line(rim, 27, hip, knee);
      line(rim, 36, hip, mix(hip, knee, 0.49));
      line(f, 15, knee, ankle);
      line(f, 20, knee, mix(knee, ankle, 0.33));
      line(j, 23, hip, knee);
      line(j, 32, hip, mix(hip, knee, 0.49));
      line(trim, 3, mix(hip, knee, 0.08), mix(hip, knee, 0.72));
      line(near ? cream : light, 15, mix(knee, ankle, 0.72), ankle);
      let rotation = 0.02;
      if (sport === 14) rotation = PI;
      else if (sport === 10 && !near) rotation = PI + 0.24 * S;
      else if ([0, 8].includes(sport) && r > 0.43) rotation = sin(((r - 0.43) / 0.57) * PI) * 1.22;
      else if (sport === 3 || sport === 6) rotation = dir * 0.53 * leap;
      node(...ankle, rotation);
      line(ink, 13, [-5, 1], [12, 3], [19, 4]);
      line(near ? red : cream, 5, [-8, 6], [21, 6]);
      line(cream, 2, [1, -2], [6, 2]);
      if (sport === 13) line(ink, 2, [-13, 10], [24, 10], [28, 7]);
      end();
    };
    const arms = (near: boolean) => {
      const dir = near ? 1 : -1;
      const a = theta + (near ? 0 : PI);
      const swing = cos(a + 0.57);
      let target = offset(offset(shoulder, 44, PI / 2 + 0.91 * swing), 42, 0.93 * swing);
      if (cycle) target = [65, -19];
      if (ski) target = [62 + dir * 35 * sin(theta), -4 + 26 * cos(a)];
      if (sport === 2) target = near ? [58, -42 + 24 * S] : [-44, -27];
      if (sport === 3 || sport === 5)
        target = offset(shoulder, 84, (near ? 0 : PI) - dir * (0.46 + 0.7 * C));
      if (sport === 6 || sport === 12)
        target = offset(shoulder, 84, (near ? 0 : PI) - dir * (0.48 * leap + 0.23 * S));
      if (sport === 7) target = [34 * dir + 10 * S, -19 + 12 * C];
      if (board) target = offset(shoulder, 89, (near ? 0 : PI) + 0.62 * C);
      if (sport === 10) target = offset(shoulder, 90, (near ? 0 : PI) + 0.39 * S);
      if (sport === 11) target = [dir * 56, -132 + 34 * cos(a)];
      if (sport === 13) target = offset(shoulder, 88, (near ? 0 : PI) + 0.36 * C);
      if (sport === 14) target = offset(shoulder, 85, a);
      const [elbow, hand] = solve(
        shoulder,
        target,
        45,
        44,
        sport === 0 || sport === 8 ? 1 : near ? 1 : -1,
      );
      if (!ghost && ski) line(ink, 3, hand, [hand[0] - 87, foot]);
      if (!ghost && sport === 11) disc(red, ...hand, 16, 7);
      if (!ghost && sport === 2 && near) {
        const bounce = (1 - abs(1 - frac(time) * 2)) ** 2;
        const py = hand[1] + 24 + (foot - hand[1] - 48) * bounce;
        node(hand[0] + 8, py, theta);
        disc("#ff772e", 0, 0, 24);
        ring(ink, 2, 0, 0, 24);
        line(ink, 2, [-23, 0], [23, 0]);
        line(ink, 2, [0, -23], [0, 23]);
        for (const z of [-1, 1]) line(ink, 2, [15 * z, -18], [10 * z, 0], [15 * z, 18]);
        end();
      }
      if (!ghost && sport === 3 && near) {
        const pts: P[] = [];
        for (let j = 0; j < 71; j++) {
          const q = j / 70;
          pts.push([
            hand[0] - min(275, W * 0.86) * q + q * 38 * cos(q * 24 - theta),
            hand[1] + q * (93 * sin(q * 12 + theta) + 89),
          ]);
        }
        line(red, 10, ...pts);
        line(cream, 2, ...pts);
      }
      if (!ghost && sport === 5 && near) {
        const o = offset(hand, 73, PI * 0.56 + 0.87 * sin(theta));
        ring(ink, 8, ...o, 73);
        ring(red, 5, ...o, 73);
      }
      if (!ghost && sport === 7 && near) {
        const pts: P[] = [];
        for (let i = 0; i < 41; i++) {
          const v = i / 40,
            g = sin(v * PI);
          pts.push([hand[0] - v * 68 + 142 * S * g, hand[1] - 124 * C * g]);
        }
        line(red, 4, ...pts);
      }
      if (!ghost && sport === 8 && near)
        line(red, 8, offset(hand, -14, -1.1), offset(hand, 38, -1.1));
      const f = near ? skin : shadow;
      line(rim, 21, shoulder, elbow);
      line(rim, 17, elbow, hand);
      line(f, 17, shoulder, elbow);
      line(f, 13, elbow, hand);
      line(near ? body : trim, 23, shoulder, mix(shoulder, elbow, 0.43));
      line(trim, 3, mix(shoulder, elbow, 0.24), mix(shoulder, elbow, 0.28));
      disc(f, ...hand, 8, 6, atan2(hand[1] - elbow[1], hand[0] - elbow[0]));
    };
    legs(false);
    arms(false);
    legs(true);
    node(...hip, tilt);
    line(skin, 19, [0, -78], [0, -108]);
    disc(ink, 0, -6, 22, 18);
    poly(
      body,
      [-25, -95],
      [13, -103],
      [27, -79],
      [16, -43],
      [21, -13],
      [-23, -10],
      [-19, -55],
      [-28, -84],
    );
    c.closePath();
    c.lineWidth = 2.3;
    c.strokeStyle = body === cream ? ink : rim;
    c.stroke();
    poly(trim, [-24, -50], [21, -69], [18, -54], [-24, -38]);
    if (p.outfit % 2 === 1) poly(ink, [-24, -16], [19, -16], [31, -3], [-33, -3]);
    rect(cream, -6, -82, 23, 15);
    rect(ink, 0, -80, 4, 11);
    rect(ink, 8, -80, 4, 11);
    end();
    node(...head, 0.23 * tilt + 0.09 * S);
    if (p.hair === 2 || p.hair === 4) {
      for (let i = 0; i < 9; i++)
        disc(ink, -14 - i * 4, -5 + sin(theta + i * 0.44) * i * 1.31, 7 - i * 0.42);
    }
    disc(rim, 0, -4, 20, 25);
    disc(skin, 1, -2, 17, 21);
    poly(skin, [15, -6], [22, 2], [14, 4]);
    disc(ink, -4, -12, 20, 14);
    disc(ink, -14, -2, 8, 13);
    if (p.hair === 1) disc(ink, -18, -22, 12);
    if (p.hair === 3)
      for (let i = 0; i < 11; i++) disc(ink, -4 + 18 * cos(i * 0.35), -11 - 12 * sin(i * 0.35), 8);
    disc(skin, -7, 0, 5);
    line(ink, 2, [10, -1], [14, -2]);
    line(shadow, 2, [11, 9], [15, 9]);
    if (cycle || ski || board) {
      disc(trim, -3, -13, 24, 14);
      for (let j = 0; j < 3; j++) line(ink, 2, [-18 + j * 10, -20], [-12 + j * 10, -15]);
      line(ink, 6, [-4, -3], [19, -3]);
      line(light, 2, [8, -5], [16, -5]);
    } else line(trim, 5, [-21, -10], [15, -10]);
    end();
    arms(true);
  };
  if (action > 0.001)
    for (let k = 4; k > 0; k--) {
      node(-k * 34 * action, 0);
      c.globalAlpha *= action * (0.64 - k * 0.125);
      actor(t - 0.081 * k, true);
      end();
    }
  actor(t, false);
  end();
  // Offset tracking marks, halftone dust and thin editorial edge bars.
  for (let i = 0; i < 55; i++) {
    const px = (frac(noise(i + 73) - u * 0.48) * 2.4 - 1.2) * W,
      py = (noise(i + 47) * 2 - 1) * H;
    rect(cream + "96", px, py, 1 + noise(i + 7) * 16, 1.7);
  }
  if (!dark) rect(border, -2 * W, -H * 0.85, 4 * W, 1);
  end();
};
