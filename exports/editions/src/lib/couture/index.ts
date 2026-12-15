import type { Draw } from "../spec";
type Pigment = string | CanvasGradient;
const { PI, sin, cos, min, max, abs, floor } = Math;
const tau = 2 * PI;
const paths = new Map<string, Path2D>();
function cutout(d: string) {
  let p = paths.get(d);
  if (!p) {
    p = new Path2D(d);
    paths.set(d, p);
  }
  return p;
}
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const { shot, turn, stage, phase, tempo, cutIndex: k } = s;
  const [ink, deep, brass, pastel, ivory, rouge] = p.colors;
  const t = u * tau * tempo + phase,
    drift = x - 0.5,
    lift = y - 0.5,
    opt = ["Gold leaf", "Silver leaf", "Pearl finish", "Gilt edges"].indexOf(p.action);
  const shades = [ink, deep, brass, pastel, ivory, rouge];
  const lacquer = [deep, rouge, ink, pastel][s.shade],
    rim = s.shade === 3 ? deep : ivory;
  const tint = [brass, rouge, ivory, pastel, ink, deep][p.tint];
  const unit = min(w, h) / 510;
  const W = w / 2 / unit,
    H = h / 2 / unit;
  const rand = (j: number) => {
    const z = sin(s.seed + j * 31.109) * 6477;
    return z - floor(z);
  };
  const node = (X: number, Y: number, r = 0, a = 1, b = a) => {
    c.save();
    c.translate(X, Y);
    c.rotate(r);
    c.scale(a, b);
  };
  const end = () => c.restore();
  const many = (n: number, fn: (i: number, v: number) => void) => {
    for (let i = 0; i < n; i++) fn(i, i / n);
  };
  const rect = (f: Pigment, X: number, Y: number, w: number, h: number) => {
    c.fillStyle = f;
    c.fillRect(X, Y, w, h);
  };
  const stroke = (f: Pigment, l: number) => {
    c.strokeStyle = f;
    c.lineWidth = l;
    c.stroke();
  };
  const oval = (f: Pigment, X: number, Y: number, a: number, b = a, d = 0) => {
    c.fillStyle = f;
    c.beginPath();
    c.ellipse(X, Y, a, b, d, 0, tau);
    c.fill();
  };
  const loop = (f: Pigment, l: number, X: number, Y: number, a: number, b = a, d = 0) => {
    c.beginPath();
    c.ellipse(X, Y, a, b, d, 0, tau);
    stroke(f, l);
  };
  const cut = (f: Pigment, d: string, outline?: Pigment, l = 1) => {
    const a = cutout(d);
    c.fillStyle = f;
    c.fill(a);
    if (outline) {
      c.strokeStyle = outline;
      c.lineWidth = l;
      c.stroke(a);
    }
  };
  const wire = (f: Pigment, l: number, ...v: number[]) => {
    c.beginPath();
    for (let j = 0; j < v.length; j += 2) c.lineTo(v[j], v[j + 1]);
    stroke(f, l);
  };
  const grad = (x: number, y: number, X: number, Y: number, ...colors: string[]) => {
    const g = c.createLinearGradient(x, y, X, Y);
    colors.forEach((h, i) => g.addColorStop(i / (colors.length - 1), h));
    return g;
  };
  const radial = (x: number, y: number, a: number, ...colors: string[]) => {
    const g = c.createRadialGradient(x, y, 0, x, y, a);
    colors.forEach((f, j) => g.addColorStop(j / (colors.length - 1), f));
    return g;
  };
  const gold = [
    ["#76452b", "#e8a94c", "#fffaca", "#d59b63", "#713921"],
    ["#48405c", "#c7c4c6", "#fff9f2", "#b9c6da", "#64697d"],
    ["#ad8973", "#e5c1a4", "#fffffa", "#ffd2e1", "#cb8a79"],
    ["#6b4629", "#cc8248", "#fff1b3", "#d7a563", "#795633"],
  ][opt];
  const metal = (r: number) => grad(-r + sin(t) * r * 0.33, -r, r, r * 0.66, ...gold);
  const satiny = (r: number) => grad(-r, -r * 0.3, r, r * 0.3, ink, lacquer, pastel, lacquer, deep);
  const pearl = (x: number, y: number, r: number) => {
    oval(radial(x - 0.31 * r, y - 0.32 * r, r * 1.5, "#fffef7", "#f5e3c5", brass, ink), x, y, r);
    oval("#ffffff", x - r * 0.31, y - r * 0.32, r * 0.16);
  };
  const flare = (x: number, y: number, a: number) => {
    node(x, y, t * 0.17, a);
    cut("#fff7d3", "M0 -1 Q.04 -.03 .83 0 Q.04 .03 0 1 Q-.04 .03 -.83 0 Q-.04 -.03 0 -1");
    end();
  };
  const jewel = (x: number, y: number, r: number, a: number) => {
    node(x, y, a);
    oval(metal(r), 0, 0, r * 1.22);
    many(10, (i, v) => {
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, r, v * tau, (v + 0.101) * tau);
      c.closePath();
      c.fillStyle = [ivory, pastel, deep, rouge, brass, ink][i % 6];
      c.fill();
    });
    oval(rouge, 0, 0, r * 0.5);
    flare(-r * 0.54, -r * 0.47, r * 0.34 * (1 + sin(t + a)));
    end();
  };
  const motif = (r: number, cloth: string) => {
    c.save();
    if (p.print === 0) {
      many(14, (_, v) => wire(cloth, 1.7, -r, r * (v * 2 - 1), r, r * (v * 2 - 1) - 25));
    } else if (p.print === 1) {
      for (let i = -5; i <= 5; i++)
        for (let j = -5; j <= 5; j++) oval(cloth, (r * i) / 5, (r * j) / 5, r * 0.035);
    } else if (p.print === 2) {
      many(15, (i, v) => loop(cloth, 1.3, 0, r * 0.6, 7 + r * v, 15 + r * v * 1.6, 0.37 * sin(t)));
    } else if (p.print === 3) {
      for (let i = -7; i <= 7; i++) {
        wire(cloth, 2, -r, (r * i) / 4 - r, r, (r * i) / 4 + r);
        wire(cloth, 1, -r, (r * i) / 4 + r, r, (r * i) / 4 - r);
      }
    } else {
      many(28, (i, v) => {
        const a = t * 0.045 + v * tau,
          b = (((i % 5) + 1) * r) / 6;
        oval(cloth, b * cos(a), b * sin(a), r * 0.07, r * 0.024, a);
      });
    }
    c.restore();
  };
  const finish = (r: number) => {
    if (action <= 0.001) return;
    c.save();
    c.globalAlpha *= action * 0.78;
    rect(metal(r), -r, -r, 2 * r, 2 * r);
    motif(r, ink + "80");
    end();
  };
  const gleam = (r: number) => {
    const q = 0.85 * r * sin(t + drift);
    rect(
      grad(q - r * 0.3, 0, q + r * 0.3, -42, "#ffffff00", "#ffffff54", "#ffffff00"),
      -2 * r,
      -2 * r,
      4 * r,
      4 * r,
    );
  };
  // Backdrops use independent layers of satin, shadows, lights and marble.
  node(w / 2, h / 2, 0, unit);
  c.lineCap = "round";
  c.lineJoin = "round";
  const warm = stage % 3 === 0;
  const wall = warm ? ivory : stage % 3 === 1 ? ink : pastel;
  const edge = warm ? deep : stage % 3 === 1 ? brass : ivory;
  rect(grad(-W, -H, W, H, wall, warm ? pastel : deep, wall), -W, -H, 2 * W, 2 * H);
  const pan = 37 * sin(t * 0.37) + drift * 53;
  node(pan, lift * 26);
  switch (stage) {
    case 0:
    case 7:
      for (let j = -3; j <= 3; j++) {
        const left = j * 295;
        oval(edge, left, -58, 131, 179);
        rect(edge, left - 131, -58, 262, 730);
        oval(wall, left, -58, 116, 164);
        rect(wall, left - 116, -58, 232, 600);
        rect(brass, left - 139, -164, 3, 515);
      }
      break;
    case 1:
    case 8:
      many(19, (i, v) => {
        const a = v * tau + t * 0.048;
        const b = a + 0.067;
        c.beginPath();
        c.moveTo(0, H * 0.5);
        c.lineTo(cos(a) * 2200, H * 0.5 + sin(a) * 2200);
        c.lineTo(cos(b) * 2200, H * 0.5 + sin(b) * 2200);
        c.closePath();
        c.fillStyle = (i % 3 ? edge : ivory) + "30";
        c.fill();
      });
      oval(wall, 0, -60, 198);
      loop(metal(205), 5, 0, -60, 210);
      break;
    case 2:
    case 9:
      for (let i = -10; i <= 10; i++) {
        const a = 84 * i + 27 * sin(i + t * 0.45);
        rect(grad(a, 0, a + 127, 0, deep + "00", edge + "95", wall + "00"), a, -2 * H, 127, 4 * H);
      }
      break;
    case 3:
    case 10:
      node(0, 0, -0.45);
      for (let i = -15; i < 16; i++) {
        const z = 86 * i;
        rect(i % 3 ? edge + "37" : wall, z, -1100, 37, 2200);
        rect(brass, z + 46, -1100, 3, 2200);
      }
      end();
      break;
    case 4:
    case 11:
      many(67, (i, v) => {
        const X = (rand(i) - 0.5) * W * 2.7,
          Y = (rand(7 + i) * 2.6 - 1.3) * H + 16 * sin(t + v * 9);
        const r = 8 + rand(i + 0.2) * 57;
        oval(radial(X, Y, r, ivory + "55", edge + "67", edge + "00"), X, Y, r);
      });
      break;
    case 5:
    case 12:
      for (let i = -6; i <= 6; i++) {
        const x = i * 118,
          ht = -110 - 190 * rand(i);
        rect(i % 3 === 0 ? ink : edge, x, ht, 113, H - ht + 71);
        for (let j = 0; j < 9; j++) rect(wall + "80", x + 8, ht + 12 + j * 43, 91, 21);
      }
      break;
    case 6:
      many(8, (i, v) => {
        oval([rouge, brass, deep, ivory][i % 4], v * 1170 - 499, 0, 92, 510, 0.48);
      });
      break;
    default:
      many(32, (i, v) =>
        loop(
          i % 5 === 0 ? brass : pastel + "6c",
          i % 5 === 0 ? 7 : 2,
          124 * cos(t * 0.4),
          -125,
          37 + v * 712,
          34 + v * 728,
          0.2,
        ),
      );
  }
  end();
  const presenter = shot === 0 || shot === 17 || shot === 16,
    portrait = shot === 6;
  const artist = presenter || portrait;
  if (presenter) {
    rect(grad(0, 90, 0, H, deep, wall), -W, 90, W * 2, H);
    const perspective = (q: number) => 110 + (q - 90) * 1.15;
    c.beginPath();
    c.moveTo(-110, 90);
    c.lineTo(110, 90);
    c.lineTo(perspective(H), H);
    c.lineTo(-perspective(H), H);
    c.closePath();
    c.fillStyle = grad(0, 90, 0, H, wall, ivory);
    c.fill();
    const panels = 8;
    for (let i = 0; i < panels; i++) {
      const q = 90 + (H - 90) * ((u + i) / panels) ** 1.7;
      wire(brass + "86", 1, -perspective(q), q, perspective(q), q);
    }
    oval(ink + "47", drift * 60, 201, 122, 9);
  } else if (!portrait) {
    if (stage % 2 === 0 && [1, 2, 7, 9, 12, 15].includes(shot)) {
      const a = stage % 4 === 0 ? 182 : 162;
      rect(grad(-a, 0, a, 0, deep, wall, edge), -a, 116, a * 2, H + 10);
      oval(wall, 0, 116, a, 26);
      oval(ink + "5d", 3, 118, 125, 14);
    }
  }
  const A = t + drift * 0.41;
  if (!artist)
    node(
      drift * 62 + sin(t) * 8,
      lift * 66 - 11 + 11 * sin(t),
      turn * 0.086 * cos(A) + drift * 0.2,
      0.91 + 0.09 * sin(t * 0.61) + lift * 0.08,
    );
  const fab = (d: string, r: number) => {
    cut(satiny(r), d, ink, 2);
    c.save();
    c.clip(cutout(d));
    motif(r, rim + "52");
    finish(r);
    gleam(r);
    end();
  };
  const bag = (size = 1) => {
    node(0, 0, 0.026 * sin(t), size);
    loop(ink, 14, 0, -47, 78, 100);
    loop(metal(100), 8, 0, -47, 78, 100);
    const d =
      "M-116 -62 Q-113 -77 -93 -77 L93 -77 Q113 -77 116 -62 L141 104 Q142 126 123 126 L-123 126 Q-142 126 -141 104 Z";
    fab(d, 146);
    cut(lacquer, "M-114 -64 L114 -64 L108 6 Q56 35 0 42 Q-63 35 -110 6 Z", brass, 3);
    for (const q of [-1, 1]) {
      rect(metal(83), q * 72 - 14, -86, 28, 38);
      pearl(q * 72, -66, 6);
      wire(brass, 2, q * 111, 32, q * 121, 111, q * 104, 111);
    }
    jewel(0, 31, 22, t * 0.21);
    wire(metal(128), 4, -129, 120, 129, 120);
    end();
  };
  const glasses = () => {
    for (const q of [-1, 1]) {
      node(0, 0, 0, q, 1);
      wire(ink, 13, 132, -20, 173, -56, 184, -84);
      const d = "M10 -21 Q17 -65 152 -51 Q150 -2 124 31 Q93 65 52 52 Q1 43 10 -21Z";
      cut(grad(0, -51, 0, 53, ink, deep, brass), d, metal(121), 10);
      c.save();
      c.clip(cutout(d));
      gleam(120);
      finish(150);
      end();
      pearl(138, -39, 6);
      end();
    }
    wire(brass, 8, -13, -24, 13, -24);
  };
  const pump = (tall: boolean) => {
    if (tall) {
      fab(
        "M-126 -185 L-14 -164 Q-17 -68 -28 3 L-16 71 Q19 96 139 113 L157 134 L-133 134 L-125 71 Q-110 -17 -126 -185Z",
        196,
      );
      wire(ink, 13, -123, 139, 155, 139);
      wire(metal(140), 12, -113, 54, -22, 47);
      jewel(-71, 51, 15, A);
      rect(metal(27), -108, 139, 51, 23);
    } else {
      fab(
        "M-179 -79 Q-130 -72 -99 -12 C-59 49 0 98 92 24 L199 90 L64 103 C-20 103 -75 33 -153 5 L-158 94 L-172 94Z",
        195,
      );
      cut(ink, "M-179 -79 Q-102 -85 -61 -34 Q-25 23 92 24 C0 98 -61 49 -99 -12 Q-130 -72 -179 -79");
      wire(metal(170), 4, -151, 7, -66, 40, 8, 83, 62, 102, 197, 90);
      jewel(94, 41, 21, A * 0.65);
    }
  };
  const fan = () => {
    node(0, 107, 0.1 * sin(t));
    const open = 0.84 + 0.26 * cos(t) + action * 0.17;
    for (let i = -10; i <= 10; i++) {
      node(0, 0, open * i * 0.106);
      cut(i % 2 ? lacquer : deep, "M0 0 L-19 -209 Q0 -241 19 -209Z", brass, 1);
      wire(brass, 2, 0, 0, 0, -177);
      oval(i % 2 ? ivory : metal(30), 0, -179, 8, 25);
      pearl(0, -207, 5);
      end();
    }
    jewel(0, 0, 23, t);
    end();
  };
  const bow = () => {
    for (const q of [-1, 1]) {
      node(0, 0, 0.13 * sin(t + q), q, 1);
      fab("M0 0 Q101 -60 161 -102 L158 103 Q95 82 0 8 Z", 172);
      cut(ink + "a5", "M8 0 L139 -39 L87 -16 L149 -5 L66 5 L135 49Z");
      end();
    }
    fab("M-31 -45 Q0 -52 31 -45 L28 45 Q0 55 -28 45Z", 52);
    jewel(0, 0, 17, A);
  };
  const watch = () => {
    rect(satiny(57), -54, -221, 108, 442);
    for (let i = -7; i <= 7; i++) wire(brass, 3, -46, i * 29, 46, i * 29);
    oval(metal(116), 0, 0, 117);
    oval(ink, 0, 0, 102);
    loop(grad(-71, 0, 71, 0, brass, ivory, brass), 2, 0, 0, 89);
    many(12, (i, v) => {
      node(0, 0, v * tau);
      rect(ivory, -3, -97, 6, i % 3 === 0 ? 18 : 11);
      end();
    });
    many(3, (i) => {
      node(0, 0, [A * 0.15, A, A * 3][i]);
      wire([ivory, brass, rouge][i], [8, 5, 2][i], 0, 13, 0, -[48, 68, 85][i]);
      end();
    });
    jewel(0, 0, 7, t);
    c.save();
    c.beginPath();
    c.arc(0, 0, 102, 0, tau);
    c.clip();
    gleam(102);
    end();
  };
  const earring = (z: number) => {
    node(0, 0, 0.15 * sin(t + z));
    jewel(0, 0, 18, A);
    loop(metal(24), 7, 0, 30, 8, 16);
    node(0, 42, 0.14 * sin(t * 1.3 + z));
    loop(metal(75), 7, 0, 77, 57, 75);
    loop(brass, 2, 0, 77, 46, 63);
    pearl(0, 83, 30 + action * 7);
    many(5, (i) => pearl((i - 2) * 19, 153 - 4 * (i - 2) ** 2, 9));
    end();
    end();
  };
  const flacon = () => {
    loop(brass, 6, 74, -84, 49, 35, -0.22);
    oval(satiny(54), 143, -91, 49, 28);
    rect(metal(55), -33, -121, 66, 60);
    rect(ink, -48, -130, 96, 17);
    const d = "M-40 -81 L40 -81 L122 -32 L113 143 L-113 143 L-122 -32 Z";
    cut(grad(-123, 0, 123, 0, deep, brass, ivory, pastel, ink), d, ivory, 4);
    c.save();
    c.clip(cutout(d));
    finish(155);
    gleam(136);
    end();
    rect(lacquer, -67, -25, 134, 114);
    jewel(0, 34, 40, A * 0.2);
    many(33, (i) => {
      const q = (rand(i) + u * 1.75) % 1;
      oval(ivory + "ab", -48 - q * 160, -122 + q * (rand(i + 1) * 101 - 85), 3 * (1 - q) + 0.65);
    });
  };
  const hat = () => {
    oval(ink, 0, 0, 207, 46);
    oval(satiny(190), -1, -12, 205, 42);
    cut(
      satiny(87),
      "M-98 -18 Q-102 -125 -76 -135 Q-25 -148 79 -135 Q95 -126 99 -18 Q-9 4 -98 -18Z",
    );
    cut(tint, "M-98 -56 Q0 -29 98 -56 L99 -24 Q6 -5 -98 -24Z", brass, 2);
    jewel(54, -41, 19, t);
    wire(brass, 2, 53, -47, 151, -174);
    many(15, (i, v) => {
      oval(i % 2 ? rouge : pastel, 67 + v * 86, -58 - v * 108, 42, 5, -0.3 - i * 0.056);
    });
  };
  switch (shot) {
    case 1:
      bag();
      break;
    case 2:
    case 9:
      pump(shot === 2);
      break;
    case 3:
      for (const q of [-1, 1]) {
        node(q * 87, -128, 0.13 * sin(A + q), 1.34);
        earring(q);
        end();
      }
      break;
    case 4:
      node(0, 0, 0.38 * sin(A));
      fab(
        "M-159 -167 Q-6 -135 163 -166 Q195 -36 166 161 Q38 211 -162 171 Q-136 38 -159 -167Z",
        212,
      );
      loop(metal(151), 4, 0, 0, 125);
      jewel(0, 0, 34, t);
      many(12, (_, v) => {
        node(0, 0, v * tau + 0.14 * t);
        oval(tint, 0, -78, 15, 34);
        pearl(0, -127, 5);
        end();
      });
      end();
      break;
    case 5:
      glasses();
      break;
    case 7:
      flacon();
      break;
    case 8:
      bow();
      break;
    case 10:
      wire(ink, 9, -237, -161, 237, -161);
      for (let i = -2; i <= 2; i++) {
        node(i * 78, -155, sin(t + i * 0.5) * 0.115, 0.92);
        loop(brass, 6, 0, 9, 14);
        wire(brass, 5, 0, 20, 0, 50, -64, 87, 64, 87, 0, 50);
        const d =
          "M-27 66 Q0 123 27 66 L67 84 L99 216 L71 226 L48 161 L66 339 L-69 339 L-47 162 L-69 227 L-94 216 L-69 82 Z";
        cut(grad(-87, 0, 87, 0, ink, shades[i + 2], deep), d, ivory, 1.5);
        wire(brass, 2, 0, 94, 0, 334);
        for (let j = 0; j < 6; j++) pearl(4, 125 + j * 24, 4);
        end();
      }
      break;
    case 11:
      for (let k = 0; k < 3; k++)
        many(37, (i, v) => {
          const a = tau * v;
          pearl(
            (148 + k * 18) * cos(a),
            -65 + k * 34 + (114 + k * 9) * sin(a) + sin(4 * a + t) * 11,
            8 + sin(a) * 4,
          );
        });
      jewel(0, 145, 29, t);
      break;
    case 12:
      rect(deep, -158, 0, 316, 136);
      oval(deep, 0, 136, 158, 28);
      oval(ink, 0, 0, 158, 32);
      rect(metal(31), -21, 0, 42, 158);
      node(0, -19, 0.09 * sin(t), 0.92);
      hat();
      end();
      break;
    case 13:
      watch();
      break;
    case 14:
      node(0, 40, A * 0.22);
      loop(metal(148), 47, 0, 0, 128, 124);
      loop(ivory, 2, 0, 0, 107, 103);
      many(21, (_, v) => pearl(128 * cos(v * tau), 124 * sin(v * tau), 12));
      jewel(0, -114, 68, t * 0.7);
      end();
      break;
    case 15:
      fan();
      break;
  }
  if (!artist) {
    if (action > 0) {
      c.save();
      c.globalAlpha *= action * 0.82;
      const r = 194 + 11 * cos(t);
      loop(metal(r), 2, 0, 0, r);
      loop(metal(r), 1, 0, 0, r + 9);
      many(24, (_, v) => pearl(r * cos(t * 0.28 + tau * v), r * sin(t * 0.28 + tau * v), 5));
      end();

      c.save();
      c.globalAlpha *= action;
      many(11, (i, v) =>
        flare(
          131 * cos(v * tau + t * 0.27),
          132 * sin(v * tau + t * 0.27),
          10 + 13 * abs(sin(v * 7 + t)),
        ),
      );
      end();
    }
    end();
  }

  if (artist) {
    const skin = ["#7a402e", "#af6440", "#db8a65", "#eeae84", "#ffd5aa"][p.model];
    const shadow = ["#432332", "#733732", "#874032", "#af5e49", "#d68969"][p.model];
    const walk = t * 2.75;
    const swing = sin(walk),
      hips = 8 * swing + drift * 13;
    const zoom = portrait ? 2.49 + 0.095 * sin(t) : shot === 17 ? 0.99 - 0.16 * u : 0.89 + 0.13 * u;
    const backdrop = shot === 17 && W > 320;
    if (backdrop) {
      for (const q of [-1, 1]) {
        node(q * (0.59 * W + pan * 0.21), 7, sin(t + q) * 0.073, 0.59);
        if (q === -1) bag();
        else if (k % 2 === 0) hat();
        else pump(false);
        end();
      }
    }
    node(
      drift * 48 + (portrait ? 18 : 0),
      portrait ? 277 + lift * 19 : 200 - 225 * zoom,
      0.007 * sin(t),
      turn * zoom,
      zoom,
    );
    const shift = -4 * cos(walk) ** 2;
    const coat = k === 0 || k === 3 || k === 6;
    const pants = [1, 4, 8].includes(k);
    const widest = [75, 43, 64, 73, 66, 45, 103, 125, 42, 152][k] * p.flare;
    const length = [185, 68, 116, 146, 70, 195, 118, 172, 48, 205][k] * p.hem;
    const accent = shades[s.accent] === lacquer ? rim : shades[s.accent];
    const face = () => {
      node(0, -123, 0.042 * sin(t) + drift * 0.21);
      const hair = p.hair === 2 ? brass : p.hair === 3 ? "#713331" : ink;
      if (p.hair === 1 || p.hair === 5) oval(hair, -14, -24, 14, 14);
      oval(hair, 1, -6, 25, 29);
      if (p.hair === 4 || p.hair === 3) {
        for (let i = -2; i <= 2; i++) oval(hair, i * 13, 0, 14, 21 + sin(i) * 6, i * 0.25);
      }
      if (p.hair === 0) cut(hair, "M-15 -9 Q-41 8 -25 44 L16 52 Q37 32 19 -14 Z");
      for (const q of [-1, 1]) oval(shadow, q * 19, 4, 4, 7);
      const shape = "M-17 -17 Q0 -30 18 -15 Q21 -2 15 11 C7 21 4 25 0 25 C-9 23 -19 12 -19 1Z";
      cut(grad(-19, -12, 18, 10, skin, skin, shadow), shape, shadow, 1);
      cut(hair, "M-21 4 Q-1 -12 6 -24 Q11 -14 21 0 L20 -22 Q0 -46 -21 -19Z");
      for (const q of [-1, 1]) {
        node(q * 9, 0, 0, q, 1);
        cut(ink, "M-6 -4 Q-1 -8 7 -6 Q1 -6 -6 -2Z");
        cut(ink, "M-6 2 Q-2 -2 8 -1 L10 -3 Q7 3 -6 2Z");
        oval(ink, 0, 1, 1.6, 2);
        oval(ivory, 0.55, 0.2, 0.6);
        end();
      }
      wire(shadow, 0.8, 0.6, 2, -1.3, 9, 1.7, 9);
      cut("#a72132", "M-6 14 L-2 12 L0 13 L2 12 L6 14 Q0 21 -6 14");
      wire("#efb198", 0.65, -2, 15, 2, 15);
      for (const q of [-1, 1]) {
        node(q * 21, 9, 0.09 * swing + 0.15 * drift, 0.19);
        earring(q);
        end();
      }
      if (k === 3 || k === 8 || k === 1) {
        node(0, 1, 0, 0.131);
        glasses();
        end();
      }
      if (k % 3 === 0 || s.shade === 1) {
        node(1, -18, -0.105 + 0.041 * cos(t), 0.237);
        hat();
        end();
      } else if (p.hair % 2 === 1) {
        node(-17, -22, -0.21, 0.085);
        bow();
        end();
      }
      end();
    };
    // Heel/toe exchange follows a shallow arc as the opposite foot accepts weight.
    const leg = (q: number) => {
      const reach = q * cos(walk),
        flex = max(0, -q * sin(walk));
      const top = hips + q * 18;
      const toe = q * (13 + reach * 11) + 6 * swing;
      const heel = 214 - 17 * flex + 5 * reach;
      const knee = top * 0.41 + toe * 0.59 - q * (7 + 5 * flex);
      const skinTone = q === 1 ? skin : shadow;
      wire(skinTone, 23, top, 42 + shift, knee, 119 - 13 * flex);
      wire(skinTone, 15, knee, 119 - 13 * flex, toe, heel);
      oval(skinTone, knee * 0.75 + toe * 0.25, 137 - 13 * flex, 10.5, 24, -0.1 * q);
      if (k === 8 || k === 6) {
        wire(ink, 22, knee, 121 - 13 * flex, toe, heel);
        wire(brass, 3, knee - 11, 112 - 13 * flex, knee + 11, 112 - 13 * flex);
      }
      if (pants) {
        const hem = k === 4 ? 28 : k === 1 ? 20 : 12;
        c.beginPath();
        c.moveTo(top - 18, 25);
        c.lineTo(top + 18, 25);
        c.quadraticCurveTo(knee + 22, 118, toe + hem, heel - 4);
        c.lineTo(toe - hem, heel - 4);
        c.quadraticCurveTo(knee - 22, 118, top - 18, 25);
        c.fillStyle = grad(toe - hem, 0, toe + hem, 0, ink, lacquer, deep);
        c.fill();
        wire(brass, 1, top, 59, knee, 121, toe, heel - 7);
      }
      node(toe, heel, 0.1 * q);
      cut(ink, "M-8 -8 L8 -8 L11 11 L1 17 L-10 10 Z");
      wire(brass, 2, -8, 9, 1, 15, 11, 10);
      end();
    };
    const arm = (q: number) => {
      const delta = sin(walk + q * 0.1);
      const elbow = q * (63 + delta * 9);
      const wrist = q * (67 + q * swing * 12) - hips * 0.47;
      const wristY = 61 - q * cos(walk) * 15;
      wire(skin, 14, q * 39 - hips * 0.61, -66, elbow, -6, wrist, wristY);
      wire(lacquer, coat ? 29 : 20, q * 38 - hips * 0.61, -66, elbow, -12);
      if (coat || pants) wire(lacquer, 23, elbow, -12, wrist, wristY - 10);
      wire(brass, 5, wrist - 9, wristY - 8, wrist + 9, wristY - 8);
      oval(skin, wrist, wristY, 7, 11, -q * 0.22);
      if (q === 1 && k !== 9 && k !== 7) {
        node(wrist + 6, wristY + 35, -0.11 * cos(walk), 0.24);
        bag();
        end();
      }
    };
    if (cos(walk) > 0) {
      leg(-1);
      leg(1);
    } else {
      leg(1);
      leg(-1);
    }
    node(hips, shift, 0.029 * swing);
    const move = 14 * sin(t) + 22 * drift;
    if (coat) {
      c.beginPath();
      c.moveTo(-35, -73);
      c.bezierCurveTo(-89, -33, -72 + move, 122, -widest - 65 + move, length);
      c.quadraticCurveTo(move, length + 37, widest + 33 + move, length - 17);
      c.quadraticCurveTo(69, 25, 32, -76);
      c.fillStyle = grad(-95, 0, 98, 0, deep, rouge, ink, accent, deep);
      c.fill();
      stroke(brass, 2);
    }
    arm(-1);
    const a = length,
      b = widest;
    const right = b + move * 0.45;
    c.beginPath();
    c.moveTo(-24, -9);
    c.bezierCurveTo(-42, 35, -b * 0.58 + move, a * 0.61, -b + move, a - 5);
    c.quadraticCurveTo(0, a + 20, right, a - 9);
    c.bezierCurveTo(b * 0.73 + move, a * 0.55, 38, 29, 24, -9);
    c.closePath();
    c.fillStyle = satiny(b);
    c.fill();
    stroke(ink, 1.6);
    c.save();
    c.clip();
    motif(a, rim + "43");
    many(k === 7 ? 33 : 12, (i, v) => {
      const sx = v * 2 - 1;
      c.beginPath();
      c.moveTo(24 * sx, -7);
      c.quadraticCurveTo(b * sx * 0.54, 73, sx * b + move + sin(walk + i) * 12, a + 24);
      c.lineTo(sx * b + move + 11, a + 33);
      c.fillStyle = i % 2 ? ink + "4a" : ivory + "32";
      c.fill();
    });
    finish(a + 43);
    gleam(b);
    end();
    node(-hips * 0.54, 0, -0.063 * swing);
    const neckline = "M-43 -70 Q-23 -85 -8 -88 L-8 -112 L8 -112 L8 -88 L41 -70 L10 -13 L-9 -13Z";
    cut(grad(-21, 0, 21, 0, skin, shadow), neckline);
    const bodice =
      "M-21 -85 Q-48 -80 -50 -68 L-30 -26 L-25 5 L25 5 L31 -26 L50 -68 L24 -85 L0 -62Z";
    cut(satiny(43), bodice, ink, 1);
    c.save();
    c.clip(cutout(bodice));
    motif(95, rim + "83");
    finish(106);
    gleam(45);
    end();
    for (const q of [-1, 1]) {
      node(0, 0, 0, q, 1);
      if (coat || pants) {
        cut(accent, "M16 -88 L33 -68 L19 -66 L30 -56 L0 -15 L0 -44 Z", brass, 0.9);
      } else {
        cut(lacquer, "M16 -87 Q45 -110 66 -67 Q27 -53 2 -48Z", rim, 1);
      }
      end();
    }
    loop(brass, 1.3, 0, -93, 17, 23);
    jewel(0, -71, 6, t * 0.27);
    rect(ink, -27, -7, 54, 12);
    rect(metal(18), -9, -9, 18, 16);
    pearl(0, -1, 5);
    if (k === 1) {
      node(0, -80, 0, 0.115);
      bow();
      end();
    }
    face();
    end();
    arm(1);
    end();
    end();
  }
  c.save();
  c.globalAlpha *= 0.12 + 0.38 * action;
  many(24, (i, v) => {
    const px = W * (rand(i) * 2 - 1) + pan * 0.42;
    const py = H * (rand(i + 11) * 2 - 1) + 18 * cos(A + i);
    flare(px, py, 4 + v * 9);
  });
  end();
  end();
};
