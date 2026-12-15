import type { Draw } from "../spec";
const { sin, cos, PI, min, max, floor } = Math;
const tau = PI * 2;
const vanilla = "#fff6d9",
  shine = "#fffef2",
  crisp = "#f9be5b",
  gold = "#f9da88",
  greeny = "#52964a",
  olive = "#1b5632",
  umber = "#472518";
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const [ink, tile, milk, trim, deep, flesh, juice] = p.colors;
  const crust = p.crust;
  const [k, F, D] = [s.recipe, p.fruit, p.sweet];
  const unit = min(w, h) / 800,
    W = (w * 0.5) / unit,
    H = (h * 0.5) / unit;
  const t = u * tau * s.speed + s.cloth;
  const aim = x - 0.5,
    lift = y - 0.5;
  const rng = (i: number) => {
    const q = sin(i * 33.7 + s.seed * 2.22) * 736.282;
    return q - floor(q);
  };
  type Pig = string | CanvasGradient;
  const box = (col: Pig, X: number, Y: number, a: number, b: number, r = 0) => {
    c.fillStyle = col;
    if (!r) c.fillRect(X, Y, a, b);
    else {
      c.beginPath();
      c.roundRect(X, Y, a, b, r);
      c.fill();
    }
  };
  const grad = (a: string, b: string, u: number, v: number, horizontal = false) => {
    const g = horizontal ? c.createLinearGradient(u, 0, v, 0) : c.createLinearGradient(0, u, 0, v);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  };
  const pose = (X: number, Y: number, r = 0, a = 1, b = a) => {
    c.save();
    c.translate(X, Y);
    c.rotate(r);
    c.scale(a, b);
  };
  const pop = () => c.restore();
  const oval = (col: Pig, X: number, Y: number, a: number, b = a, r = 0) => {
    c.beginPath();
    c.ellipse(X, Y, a, b, r, 0, tau);
    c.fillStyle = col;
    c.fill();
  };
  const line = (col: Pig, r: number, points: number[]) => {
    c.strokeStyle = col;
    c.lineWidth = r;
    c.beginPath();
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.stroke();
  };
  const ring = (col: Pig, r: number, X: number, Y: number, a: number, b = a) => {
    c.strokeStyle = col;
    c.lineWidth = r;
    c.beginPath();
    c.ellipse(X, Y, a, b, 0, 0, tau);
    c.stroke();
  };
  const leaf = (X: number, Y: number, a: number, r: number) => {
    pose(X, Y, a, r);
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-42, -67, 35, -99, 96, -99);
    c.quadraticCurveTo(95, -6, 0, 0);
    c.fillStyle = grad(greeny, olive, -99, 0);
    c.fill();
    line("#c5dc75", 3, [1, 0, 70, -79]);
    pop();
  };
  const fruit = (X: number, Y: number, R: number, a: number, cut = false, leaves = false) => {
    pose(X, Y, a, R / 100);
    const berry = F % 4 === 2,
      pear = F === 5 || F === 9,
      citrus = F % 4 === 0;
    if (cut) {
      oval(deep, 0, 0, 102);
      oval(flesh, 0, -3, 99);
      oval(citrus ? vanilla : juice, 0, -4, 91);
      if (citrus) {
        for (let j = 0; j < 9; j++) {
          pose(0, -4, (tau * j) / 9);
          c.beginPath();
          c.arc(0, 0, 84, 0.029, tau / 9 - 0.029);
          c.lineTo(7, 3);
          c.fillStyle = j % 2 ? flesh : grad(flesh, juice, 0, 65);
          c.fill();
          oval(shine + "a4", 64, 28, 12, 3, 0.34);
          oval(shine + "75", 40, 16, 10, 2, 0.43);
          pop();
        }
      } else if (F % 4 === 1) {
        for (let i = 0; i < 30; i++) {
          pose(0, -4, (tau * i) / 30);
          oval(F === 1 ? flesh : milk, 41, 0, 37, 6);
          oval(umber, 40 + (i % 3) * 5, 0, 5, 2.7);
          pop();
        }
        oval(vanilla, 0, -4, 24, 19);
      } else {
        for (let i = 0; i < 16; i++) {
          const a = (tau * i) / 16;
          oval(flesh, 62 * cos(a), 62 * sin(a), 22, 15, a);
        }
        oval(deep, 0, 0, 27, 36, 0.28);
        oval(crust, -6, -6, 15, 28, 0.29);
      }
    } else {
      const g = c.createRadialGradient(-44, -55, 2, 0, 0, 106);
      g.addColorStop(0, juice);
      g.addColorStop(0.49, flesh);
      g.addColorStop(1, deep);
      if (F === 2 || pear) {
        pose(0, 0, pear ? PI : 0);
        c.beginPath();
        c.moveTo(0, -73);
        c.bezierCurveTo(106, -119, 132, -23, 26, 92);
        c.quadraticCurveTo(0, 125, -26, 92);
        c.bezierCurveTo(-132, -23, -106, -119, 0, -73);
        c.fillStyle = g;
        c.fill();
        pop();
      } else oval(g, 0, 0, 100, 96);
      if (berry) {
        if (F === 2)
          for (let i = 0; i < 18; i++)
            oval(
              gold,
              ((i % 5) - 2) * (28 - floor(i / 5) * 3),
              floor(i / 5) * 35 - 47 + sin(i) * 6,
              3,
              6,
              0.3,
            );
        else if (F === 14)
          for (let i = 0; i < 22; i++)
            oval(
              i % 2 ? deep : flesh,
              sin(i * 2.4) * 17 * Math.sqrt(i),
              cos(i * 2.4) * 16 * Math.sqrt(i),
              20,
            );
        else
          for (let i = 0; i < 6; i++) {
            pose(2, -47, (i * tau) / 6);
            oval(ink, 16, 0, 22, 8);
            pop();
          }
      }
      if (pear || F === 13 || F === 6) line(umber, 8, [0, -79, 7, -120, 25, -142]);
      if (leaves) {
        leaf(-2, -78, 0.39, 0.77);
        leaf(1, -80, -1.94, 0.49);
      }
      oval(shine + "9e", -46, -40, 22, 10, -0.7);
      oval(shine + "92", -24, -58, 5);
    }
    pop();
  };
  const base = (X: number, Y: number, R: number, ratio = 1) => {
    pose(X, Y, 0, R / 300, (R / 300) * ratio);
    oval(umber + "30", 15, 32, 311);
    oval(ink, 0, 6, 300);
    oval(grad(shine, milk, -260, 288), 0, 0, 300);
    ring(ink, 5, 0, 0, 286);
    ring(trim, 3, 0, 0, 276);
    oval(grad(milk, shine, -210, 223), 0, 0, 230);
    if (p.pattern !== 0)
      for (let j = 0; j < 36; j++) {
        pose(0, 0, (j * tau) / 36);
        oval(j % 2 ? trim : ink, 255, 0, p.pattern * 3 + 2, 6, j * 0.39);
        pop();
      }
    pop();
  };
  const cream = (X: number, Y: number, R: number) => {
    pose(X, Y, 0, R / 80);
    oval(crust + "55", 6, 12, 76, 69);
    for (let j = 0; j < 11; j++) {
      pose(0, 0, j * 2.2);
      const b = 1 - j * 0.064;
      oval(grad(shine, "#efc697", -54, 30), b * 40, 0, b * 39, b * 34, 0.45);
      pop();
    }
    oval(shine, -5, -4, 18);
    pop();
  };
  const table = (flat = false) => {
    const cloth = s.cloth;
    const top = flat ? -H : H * 0.16;
    box(grad(ink, tile, -H, top), -W, -H, 2 * W, 2 * H);
    if (!flat && s.cloth === 0) {
      // Backlit canisters on a wooden dresser.
      for (let i = -2; i < 1; i++) {
        const row = i * H * 0.35;
        box(umber, -W, row, 2 * W, 18);
        for (let j = -6; j <= 6; j++) {
          const X = j * 156 + aim * 26;
          const size = 77 + 47 * rng(j + i * 13);
          box(grad(milk, tile, X - 51, X + 52, true), X - 57, row - size, 114, size, 17);
          box(ink, X - 58, row - size - 9, 116, 20, 5);
          oval(trim, X, row - size * 0.41, 27, 19);
        }
      }
    } else if (!flat && (s.cloth === 1 || s.cloth === 6)) {
      // Pendant lamps.
      for (let i = -4; i <= 4; i++) {
        pose(i * 232 + aim * 56, -H, 0.06 * sin(t + i));
        const y = H * (0.42 + 0.23 * cos(i));
        line(ink, 8, [0, 0, 0, y]);
        oval(shine + "33", 0, y, 156);
        oval(shine, 0, y + 17, 35, 36);
        box(ink, -77, y - 54, 154, 78, 32);
        box(grad(trim, gold, y - 62, y + 22), -83, y - 61, 166, 79, 33);
        pop();
      }
    } else if (!flat && (s.cloth === 4 || s.cloth === 2)) {
      // Through the open shutters.
      oval(shine, W * 0.47 + aim * 64, -H * 0.54, 87);
      for (let j = 0; j < 3; j++)
        for (let i = -5; i <= 5; i++) {
          const X = i * 209 + j * 31 + aim * 57 * j;
          const Y = -H * (0.07 + 0.37 * rng(i * 7 + j));
          box([tile, trim, ink][j], X, Y, 214, H * 0.76);
          for (let l = 0; l < 4; l++) box(milk + "8c", X + 23 + l * 44, Y + 28, 25, 51, 9);
        }
      for (let j = -1; j < 2; j++) box(umber, j * W * 0.78, -H, 22, H * 1.29);
    } else if (!flat) {
      for (let j = -2; j <= 2; j++) {
        const px = j * max(388, W * 0.6) - 172 + 52 * aim;
        box(ink, px, -H * 0.84, 344, H * 0.9, 156);
        box(grad(milk, gold, -H * 0.9, 0), px + 15, -H * 0.84 + 15, 314, H * 0.9, 150);
        box(ink, px + 163, -H * 0.82, 17, H * 0.9);
        box(ink, px, -H * 0.42, 344, 15);
      }
    }
    box([milk, tile, trim, ink][cloth % 4], -W, top, W * 2, H * 2);
    if (cloth < 5) {
      const width = cloth === 3 ? 42 : 96;
      for (let j = -W; j < W; j += width) box(shine + "35", j, top, width * 0.47, H * 2);
      for (let j = top; j < H; j += width) box(shine + "35", -W, j, W * 2, width * 0.47);
    } else {
      for (let i = 0; i < 74; i++)
        oval(shine + "50", W * (2 * rng(i + 1) - 1), top + (H - top) * rng(i + 83), 8, 10, t);
    }
    if (!flat) box(ink, -W, top, W * 2, 8);
  };
  const bubbles = (X: number, Y: number, N: number) => {
    for (let i = 0; i < N; i++) {
      const q = (rng(i) + u * 1.45) % 1;
      const a = X + (rng(i + 10) - 0.5) * 419 + 37 * sin(t + q * 5);
      oval(shine + "68", a, Y - 272 * q, 7 + 21 * q, 10 + q * 21);
      oval(shine + "b3", a - 6, Y - 272 * q - 4, 4);
    }
  };
  const bowl = (X: number, Y: number, r: number, col: string, liquid: string) => {
    pose(X, Y, 0, r / 254);
    oval(umber + "42", 15, 184, 240, 32);
    box(ink, -265, -38, 530, 102, 50);
    box(grad(col, ink, -205, 290, true), -238, -31, 476, 210, 41);
    oval(col, 0, -28, 238, 69);
    oval(liquid, 0, -23, 218, 59);
    ring(shine, 6, 0, -29, 235, 65);
    box(shine + "76", -213, 26, 22, 111, 11);
    line(gold, 4, [-224, 154, 224, 154]);
    pop();
  };
  const tool = (X: number, Y: number, r: number, spoon = false) => {
    pose(X, Y, r);
    box(umber + "4d", -8, -90, 44, 310, 22);
    box(grad(milk, crust, -25, 23, true), -22, -90, 44, 310, 22);
    oval(ink, 0, 192, 8);
    if (spoon) {
      oval(grad(milk, crust, -82, 65, true), 0, -119, 69, 102);
      oval(crust, 0, -123, 53, 84);
      oval(flesh, 0, -115, 47, 71);
      oval(shine + "c2", -26, -135, 7, 22, 0.2);
    } else {
      box(ink, -17, -130, 34, 121);
      for (let i = 1; i <= 4; i++) ring(shine, 6, 0, -179, 19 * i, 129);
      box(ink, -25, -93, 50, 35, 7);
    }
    pop();
  };
  const dessert = () => {
    const n = p.layers,
      kind = D % 5;
    const z = 0.5 + 0.5 * sin(t * 0.89);
    oval(umber + "34", 8, 9, 208, 48);
    if (D < 5 || D === 22) {
      const r = D === 22 ? 202 : 170 + kind * 9;
      const count = D === 22 ? 5 : n;
      const thick = (D === 22 ? 158 : 294) / count;
      for (let i = 0; i < count; i++) {
        const y = -i * (thick + action * 12 * z);
        const col = i % 2 ? (D === 2 ? umber : deep) : crust;
        box(grad(crisp, col, -r, r, true), -r, y - thick, r * 2, thick + 4);
        oval(grad(crisp, col, -r, r, true), 0, y, r, 38);
        oval(i % 2 ? flesh : vanilla, 0, y - thick, r + 5, 42);
        if (kind === 1 || kind === 2)
          for (let m = 0; m < 17; m++)
            oval(crisp, r * (rng(m + 12 * i) * 2 - 1), y + 14 - thick * 0.48, 3);
      }
      const Y = -(count - 1) * (thick + action * 12 * z) - thick;
      oval(D === 22 ? gold : vanilla, 0, Y, r, 43);
      for (let j = 0; j < 12; j++)
        oval(
          D === 22 ? crust : vanilla,
          r * cos((PI * j) / 11),
          Y + 33 * sin((PI * j) / 11),
          15,
          20 + 9 * sin(j + u),
        );
      for (let i = 0; i < 7; i++)
        fruit(
          137 * cos(t * 0.37 + i * 0.9),
          Y - 45 + 27 * sin(t * 0.37 + i * 0.9),
          35,
          cos(i),
          i % 3 === 2,
        );
      cream(0, Y - 51, 55);
      leaf(0, Y - 73, 0.38, 0.8);
    } else if (D < 10 || D === 24) {
      const q = D === 24 ? 215 : 138;
      const count = D === 24 ? 1 : 3;
      for (let i = 0; i < count; i++) {
        const col = D === 5 ? flesh : D === 9 ? umber : crust;
        pose(26 * sin(t * 0.6 + i * 3), -69 - i * (108 + action * 36 * z), 0.047 * cos(t + i));
        box(grad(crisp, col, -42, 44), -q, -46, q * 2, 102, 47);
        oval(col, 0, -37, q * 0.93, 37);
        box(deep, -q - 2, -14, q * 2 + 4, 26, 12);
        for (let j = -4; j <= 4; j++) oval(shine, j * 0.234 * q, 9, 28, 19);
        if (D === 5) for (let j = -20; j <= 20; j++) oval(juice, (j * q) / 21, -22, 5, 7);
        if (i === count - 1) {
          cream(-28, -75, 47);
          fruit(26, -94, 51, 0.33, false, true);
        }
        pop();
      }
    } else if (D < 15 || D === 21 || D === 23) {
      pose(0, -67, -0.04 + 0.055 * sin(t), 1, 0.67);
      if (D === 21) {
        box(crust, -185, -166, 370, 380, 35);
        box(crisp, -185, -184, 370, 370, 35);
        for (let j = 0; j < 36; j++)
          box(crust, ((j % 6) - 2.5) * 54 - 20, (floor(j / 6) - 2.5) * 54 - 20, 40, 40, 9);
      } else if (D === 12) {
        ring(crust, 130, 0, 24, 146);
        ring(flesh, 126, 0, 0, 146);
        for (let j = 0; j < 64; j++)
          oval(
            j % 2 ? shine : gold,
            (112 + rng(j) * 66) * cos(j * 1.7),
            (112 + rng(j) * 66) * sin(j * 1.7),
            13,
            4,
            j,
          );
      } else {
        oval(crust, 0, 24, 227);
        oval(kind === 3 ? crisp : vanilla, 0, 0, 227);
        for (let j = 0; j < 36; j++)
          oval(
            kind === 3 ? crust : crisp,
            209 * cos((j * tau) / 36),
            209 * sin((j * tau) / 36),
            18,
            22,
            (j * tau) / 36,
          );
        oval(kind === 3 ? flesh : juice, 0, 0, 175);
      }
      for (let i = 0; i < p.garnish + 2; i++) {
        const a = (tau * i) / (p.garnish + 2);
        if (D !== 12 || i % 3 === 0) fruit(128 * cos(a), 128 * sin(a) - 32, 47, a, true);
      }
      pop();
      if (D !== 12) {
        cream(-31, -148, 79);
        fruit(27, -178, 62, 0.33, false, true);
      }
    } else if (D === 20) {
      for (let j = 0; j < 3; j++) {
        pose(111 - j * 102, -175 + j * 35, -0.2);
        oval(crust, 15, 16, 121, 128);
        oval(crisp, 0, 0, 121, 128);
        const points: number[] = [];
        for (let i = 0; i < 68; i++) {
          const a = i * 0.25;
          points.push(cos(a) * i * 1.63, sin(a) * i * 1.64);
        }
        line(vanilla, 24, points);
        line(deep, 6, points);
        pop();
      }
      fruit(109, -328, 56, 0.36, false, true);
    } else {
      oval(ink, 0, 0, 121, 24);
      oval(shine, 0, -5, 115, 20);
      box(shine, -17, -114, 34, 114);
      c.beginPath();
      c.moveTo(-160, -316);
      c.quadraticCurveTo(-120, -63, 0, -70);
      c.quadraticCurveTo(120, -63, 160, -316);
      c.fillStyle = grad(deep, juice, -122, 171, true);
      c.fill();
      ring(shine, 8, 0, -315, 159, 33);
      for (let j = 0; j < 5; j++)
        line(j % 2 ? shine : deep, 13, [-84 - j * 12, -145 - j * 31, 84 + j * 12, -145 - j * 31]);
      line(trim, 17, [51, -285, 148, -493]);
      for (let j = 0; j < 4; j++) {
        const X = ((j % 3) - 1) * 88,
          Y = -323 - (j === 3 ? 83 : 0);
        oval(j % 2 ? juice : flesh, X, Y, 72);
        oval(shine + "a1", X - 25, Y - 26, 23, 12, -0.46);
      }
      cream(15, -402, 58);
      fruit(8, -465, 48, 0.26, false, true);
    }
  };

  pose(w / 2, h / 2, 0, unit);
  c.lineJoin = "round";
  c.lineCap = "round";
  const curve = sin(t);
  const height = 54 * lift;
  const tilt = s.angle + 0.12 * aim;
  if (k === 0) {
    table(true);
    pose(74 * aim, 36 * lift, tilt);
    for (let i = 0; i < 18; i++) {
      const a = (tau * i) / 18 + 0.11 * t;
      leaf(167 * cos(a), 167 * sin(a), a + 0.88, 1.2 + sin(i * 2.6) * 0.42);
    }
    oval(umber + "44", 5, 27, 204);
    fruit(0, 9 * curve, 207, tilt, true);
    fruit(-161, 119 + 12 * curve, 91, 0.23, false, true);
    fruit(145, -92 + 9 * cos(t), 78, -0.45, false, true);
    pop();
  } else if (k === 1) {
    box(grad(tile, milk, -H, H), -W, -H, 2 * W, H * 2);
    for (let i = 0; i < 63; i++)
      oval(shine + "46", (rng(i) * 2 - 1) * W, (rng(i + 22) * 2 - 1) * H, 4 + 47 * rng(i + 110));
    pose(84 * aim, 52 * lift, 0.072 * curve);
    line(umber, 27, [-W - 180, -420, -271, -154, 0, -115, 214, -211, W + 160, -332]);
    for (let j = -3; j <= 3; j++) {
      const X = j * 219;
      const Y = -137 - 65 * Math.abs(j) + 21 * sin(j);
      const Y2 = Y + 193 + 90 * sin(2 * j + 1);
      const x2 = X + 42 * sin(j + t);
      line(crust, 12, [X, Y, x2, Y2]);
      leaf(X, Y, 1.21 + 0.12 * curve, 1.24);
      leaf(X, Y, -1.56, 0.9);
      fruit(x2, Y2 + 74, j === 0 ? 158 : 94, tilt + 0.12 * sin(j + t), false, true);
    }
    pop();
  } else if (k === 2 || k === 3) {
    table(false);
    pose(aim * 73, 31 + height, tilt * 0.39);
    if (k === 3) {
      box(crust, -326, -384, 16, 587);
      box(crust, 310, -384, 16, 587);
      for (let j = -5; j <= 5; j++) {
        box(j % 2 ? trim : shine, 68 * j - 34, -443, 68, 160);
        oval(j % 2 ? trim : shine, 68 * j, -286, 34, 30);
      }
      for (let i = 0; i < 2; i++) {
        box(crust, -324, -94 + i * 234, 648, 127, 8);
        for (let j = -2; j <= 2; j++)
          fruit(
            j * 124,
            -123 + i * 234 + 7 * cos(t + j),
            62,
            tilt + 0.1 * sin(t + j),
            j === 1,
            j % 2 !== 0,
          );
        for (let j = 0; j < 2; j++) box(crisp, -318, -91 + i * 234 + j * 61, 636, 56);
      }
    } else {
      ring(crust, 28, 0, -81, 262, 249);
      for (let i = 0; i < 10; i++) {
        const n = i < 4 ? 4 : 3;
        const X = (i < 4 ? i - 1.5 : i < 7 ? i - 5 : i - 8) * 136;
        fruit(
          X,
          (i < 4 ? 49 : i < 7 ? -88 : -174) + 8 * sin(i + t),
          79 + 23 * rng(n + i),
          0.39 * sin(i + t * 0.5),
          i === 8,
          true,
        );
      }
      box(crust, -317, 68, 634, 196, 64);
      for (let j = 0; j < 5; j++)
        for (let i = -4; i <= 4; i++)
          box((j + i) % 2 ? gold : crisp, 68 * i - 32, 76 + j * 36, 64, 32, 10);
      box(crisp, -337, 39, 674, 51, 20);
    }
    pop();
  } else if (k === 4) {
    table(true);
    pose(49 * aim, height, tilt);
    box(umber + "44", -294, -190, 628, 449, 56);
    box(crust, -311, -220, 622, 444, 52);
    box(grad(crisp, gold, -222, 201), -300, -223, 600, 430, 48);
    for (let j = 0; j < 19; j++)
      line(crust + "31", 3, [
        rng(j) * 351 - 291,
        -180 + j * 20,
        132 + rng(j + 41) * 150,
        -180 + j * 20,
      ]);
    fruit(-144, -28, 124, -0.5, false, true);
    for (let j = 0; j < 5; j++) {
      const Y = -136 + j * 71;
      oval(umber + "42", 71 + j * 20, Y + 13, 110, 79);
      pose(71 + j * 20 + 15 * sin(t + j * 0.42), Y, 0, 1, 0.67);
      fruit(0, 0, 106, tilt + 0.4 * j, true);
      pop();
    }
    line(ink, 7, [-256, 145, -195, 145]);
    pop();
  } else if (k === 5) {
    box(grad(deep, flesh, -H, H), -W, -H, 2 * W, 2 * H);
    for (let i = 0; i < s.n + 6; i++) {
      const a = t * 0.34 + i * 2.41;
      const d = 1 - i / (s.n + 6);
      const X = W * 0.91 * d * cos(a) + aim * 79;
      const Y = H * 0.95 * d * sin(a) + lift * 100;
      const R = 72 + 117 * (1 - d);
      pose(X, Y, a, 1, 0.5 + 0.48 * Math.abs(cos(i + t * 0.48)));
      oval(umber + "45", 12, 23, R);
      fruit(0, 0, R, a, true);
      pop();
    }
  } else if (k === 6 || k === 7) {
    table(false);
    pose(61 * aim, height, tilt * 0.24);
    if (k === 6) {
      box(umber, -296, 211, 592, 55, 22);
      box(ink, -320, 185, 640, 40, 20);
      for (let i = -4; i <= 4; i++) oval(trim, i * 47, 153, 23, 42 + 24 * cos(t * 3 + i));
      bowl(0, 0, 282, trim, deep);
      for (let i = -2; i <= 2; i++) fruit(77 * i, -31 + 9 * sin(i + t), 39, tilt, true);
      bubbles(0, -46, 19);
    } else {
      for (let i = -1; i <= 1; i++) {
        pose(i * 212, 205 + 35 * cos(i), 0, i === 0 ? 1.26 : 0.81);
        oval(ink + "66", 0, 0, 113, 22);
        // A rising meniscus, a settling lid, then a paper label rolled onto the glass.
        const ramp = (v: number) => {
          const z = min(1, max(0, v));
          return z * z * (3 - 2 * z);
        };
        const clock = u * 1.21 - (i + 1) * 0.098;
        const liquid = ramp(clock / 0.55);
        const seal = ramp((clock - 0.52) / 0.22);
        const label = ramp((clock - 0.66) / 0.27);
        const surface = -51 - 204 * liquid;
        box(shine + "6d", -99, -280, 198, 277, 35);
        c.save();
        c.clip();
        box(grad(deep, flesh, -123, 124, true), -99, surface, 198, 276);
        oval(juice, 0, surface, 99, 11);
        for (let j = 0; j < 12; j++) {
          const yy = -16 + (surface + 18) * ((rng(j + 3) + u * 0.85) % 1);
          oval(shine + "64", 149 * rng(j) - 72, yy, 4 + rng(j + 41) * 7);
        }
        const flash = -206 + clock * 381;
        box(shine + "57", flash, -283, 12, 283);
        box(shine + "86", -84, -243, 14, 186, 7);
        c.restore();
        ring(shine, 4, 0, -267, 88, 11);
        pose(0, -(1 - seal) * 94, -0.135 * (1 - seal));
        box(grad(gold, crisp, -295, -248), -102, -295, 204, 47, 16);
        for (let j = -8; j <= 8; j++)
          box(umber + "42", j * 11 + 6 * sin(seal * PI), -288, 3, 31, 1);
        box(shine + "b0", -91, -292, 182, 4, 2);
        pop();
        if (label > 0.0001) {
          pose(0, -132, 0, 1, label);
          box(milk, -103, -56, 206, 112, 3);
          box(trim, -103, -52, 206, 4);
          box(trim, -103, 48, 206, 4);
          fruit(0, 0, 44, 0.18 * curve, true);
          pop();
        }
        pop();
      }
    }
    pop();
  } else if (k === 8 || k === 14) {
    table(false);
    pose(74 * aim, height, 0);
    const Y = 187;
    if (k === 8) bowl(0, Y - 45, 206, tile, flesh);
    else {
      base(0, Y + 46, 291, 0.29);
      box(crust, -192, Y - 84, 384, 130, 17);
      oval(crisp, 0, Y - 80, 192, 45);
      oval(grad(flesh, deep, Y - 113, Y), 0, Y - 80, 190, 45);
      for (let i = -6; i <= 6; i++)
        oval(deep, i * 30, Y - 62 + 19 * cos(i * 0.19), 17, 31 + 33 * (1 + sin(i * 5 + t)) * 0.5);
    }
    const X = 67 * curve + aim * 111;
    c.beginPath();
    c.moveTo(X, -218);
    c.bezierCurveTo(X - 15, -104, X + 4, -126, X, k === 8 ? Y - 71 : Y - 89);
    c.strokeStyle = flesh;
    c.lineWidth = 31;
    c.stroke();
    line(juice, 5, [X - 7, -218, X - 11, Y - 96]);
    oval(flesh, X, Y - (k === 8 ? 71 : 89), 38 + sin(t * 2) * 9, 8);
    pose(X - 129, -244, -0.42);
    line(ink, 46, [61, 13, 102, 39, 112, 80]);
    box(ink, -123, -178, 242, 266, 44);
    box(trim, -107, -174, 208, 256, 34);
    oval(shine, 0, 81, 98, 18);
    ring(gold, 24, -125, -57, 52, 74);
    pop();
    pop();
  } else if (k === 9 || k === 11) {
    table(true);
    pose(aim * 63, height, tilt);
    base(0, 0, 327);
    oval(k === 9 ? vanilla : deep, 0, 0, 233);
    for (let i = 0; i < 14; i++) {
      const a = i * 0.97 + t * 0.49;
      const R = i * 13 + 27;
      if (k === 9) cream(R * cos(a), R * sin(a), 53);
      else fruit(R * cos(a), R * sin(a), 36, tilt + i, i % 2 === 0);
    }
    tool(117 * cos(t) + 112, 85 * sin(t) + 105, -0.71 + 0.28 * sin(t), k === 11);
    pop();
  } else if (k === 10) {
    table(true);
    pose(33 * aim, height, tilt);
    for (let i = 0; i < 140; i++)
      oval(shine, (rng(i) * 2 - 1) * 362, (rng(i + 15) * 2 - 1) * 362, 2 + rng(i) * 6);
    oval(crisp, 0, 12, 249, 293);
    oval(gold, 0, 0, 249, 286);
    for (let j = 0; j < 39; j++)
      oval(crust + "55", (rng(j) * 2 - 1) * 181, (rng(j + 40) * 2 - 1) * 196, 3, 5);
    pose(0, 133 * curve, 0.04 * curve);
    box(crust, -343, -21, 686, 42, 17);
    box(grad(crust, crisp, -53, 41), -241, -71, 482, 142, 19);
    box(shine + "75", -223, -48, 448, 11, 5);
    pop();
    leaf(-219, 191, -1.3, 0.86);
    fruit(-221, 197, 77, 0.43, true);
    pop();
  } else if (k === 12) {
    box(ink, -W, -H, 2 * W, 2 * H);
    pose(aim * 51, height);
    box(grad(trim, crust, -299, 276), -365, -311, 730, 622, 40);
    box(umber, -335, -189, 670, 426, 31);
    box(grad(umber, trim, -158, 190), -316, -173, 632, 386, 33);
    for (let j = -1; j <= 1; j++) {
      oval(ink, j * 192, -251, 41);
      line(gold, 6, [j * 192, -251, j * 192 + 22 * cos(t + j), -251 + 22 * sin(t + j)]);
      for (let i = 0; i < 2; i++) {
        const y = -46 + 191 * i;
        box(umber, j * 193 - 75, y - 21, 150, 47, 11);
        oval(grad(gold, crisp, y - 88, y), j * 193, y - 25, 73, 63 + 15 * sin(t + i * 2 + j));
        fruit(j * 193, y - 35, 29, 0.2, true);
        box(ink, -300, y + 22, 600, 15);
      }
    }
    box(shine + "25", -311, -169, 621, 372, 22);
    box(gold, -241, 259, 482, 17, 7);
    pop();
  } else if (k === 13) {
    table(true);
    pose(aim * 62, height, tilt);
    base(0, 0, 335);
    oval(crust, 0, 0, 255);
    oval(flesh, 0, 0, 231);
    for (let i = 0; i < 14; i++) {
      const a = (i * tau) / 14;
      cream(189 * cos(a), 189 * sin(a), 48);
    }
    for (let i = 0; i < 13; i++) {
      const a = (i * tau) / 13 + t * 0.41;
      fruit(103 * cos(a), 103 * sin(a), 34, a, i % 3 === 2);
    }
    cream(0, 0, 78 + 11 * curve);
    pop();
  } else if (k === 16) {
    table(true);
    pose(aim * 51, height, tilt);
    for (const side of [-1, 1]) {
      const a = side * 0.52 + 0.09 * curve;
      pose(side * 134, side * 152, a, 0.69);
      base(0, 0, 275);
      ring(shine, 24, 201, 0, 51, 32);
      oval(ink, 0, 0, 165);
      oval(shine, 0, 0, 159);
      oval(grad(umber, crust, -76, 98), 0, 0, 137);
      fruit(48 * cos(t), 42 * sin(t), 68, t * 0.24, true);
      oval(shine + "61", -62, -66, 37, 13, -0.62);
      pop();
    }
    pop();
  } else {
    if (k === 17) {
      table(false);
      pose(105 * curve + 48 * aim, height, 0, 0.76);
      for (let j = -1; j <= 1; j += 2) {
        ring(umber, 14, j * 224, 308, 83);
        for (let i = 0; i < 8; i++) {
          pose(j * 224, 308, (tau * i) / 8 + t * 0.85);
          line(ink, 6, [0, 0, 76, 0]);
          pop();
        }
        box(umber, j * 224 - 7, 132, 14, 175);
      }
      box(ink, -358, 130, 716, 44, 15);
      pose(0, 112, 0, 0.83);
    } else {
      table(k === 18);
      pose(73 * aim, 182 + height + 8 * curve, tilt * 0.23, 0.96 + 0.052 * sin(t));
      if (k === 18) pose(0, -4);
    }
    base(0, 0, 341, 0.34);
    dessert();
    if (k === 15)
      for (let i = 0; i < 96; i++)
        oval(
          shine,
          rng(i) * 565 - 282,
          ((rng(i + 11) + u * 2.2) % 1) * 563 - 550,
          2 + 4 * rng(i + 2),
        );
    if (k === 17 || k === 18) pop();
    pop();
  }
  for (let j = 0; j < 6; j++) {
    const a = j * 2.4 + t * 0.43;
    const R = 0.82 - 0.31 * action + 0.037 * sin(j + t);
    const X = W * R * cos(a) + aim * 42;
    const Y = H * R * sin(a) + lift * 52;
    if (action > 0.001) fruit(X, Y, action * (49 + 8 * cos(a)), a, j % 2 === 0);
  }
  pop();
};
