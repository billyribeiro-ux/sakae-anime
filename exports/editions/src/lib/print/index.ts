import type { Draw } from "../spec";
const { sin, cos, PI, min } = Math;
const turn = PI * 2;
function blend(a: string, b: string, t: number) {
  const rgb = [1, 3, 5].map((i) =>
    Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t),
  );
  return "rgb(" + rgb.join(",") + ")";
}
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const { word, venue, petals, rhythm } = p;
  const { n, plate: k, inverse, serif, slant, order } = s;
  const cols = p.colors;
  const [paper, ink] = inverse ? [cols[0], cols[1]] : [cols[1], cols[0]];
  const [red, blue, sun] = [2, 3, 4].map((i) => blend(cols[i], cols[i === 4 ? 2 : i + 1], action));
  const paints = [red, blue, sun, ink];
  const t = turn * (u * s.frequency * s.spin + (0.14 * x - 0.09 * y) + action * 0.245);
  const portrait = w < h;
  const unit = min(w, h);
  const a = slant + 0.21 * (x - 0.5);
  const row = (count: number, fn: (i: number, z: number) => void) => {
    for (let i = 0; i < count; i++) fn(i, i / count);
  };
  const box = (color: string, l: number, b: number, width: number, height: number) => {
    c.fillStyle = color;
    c.fillRect(l, b, width, height);
  };
  const disk = (color: string, X: number, Y: number, r: number, b = r) => {
    c.beginPath();
    c.ellipse(X, Y, r, b, 0, 0, turn);
    c.fillStyle = color;
    c.fill();
  };
  const loop = (color: string, width: number) => {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  };
  const pose = (X: number, Y: number, angle = 0) => {
    c.save();
    c.translate(X, Y);
    c.rotate(angle);
  };
  const end = () => c.restore();
  const type = (
    text: string,
    X: number,
    Y: number,
    W: number,
    H: number,
    color: string,
    style = serif,
    outline = false,
  ) => {
    pose(X, Y);
    c.font = ["900 100px Arial", "italic bold 100px Georgia", "bold 100px Georgia"][style];
    const m = c.measureText(text);
    c.scale(
      W / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight || m.width),
      H / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || 70),
    );
    const l = m.actualBoundingBoxLeft,
      b = m.actualBoundingBoxAscent;
    if (outline) {
      c.lineWidth = 1.3;
      c.strokeStyle = color;
      c.strokeText(text, l, b);
    } else {
      c.fillStyle = color;
      c.fillText(text, l, b);
    }
    end();
  };
  box(paper, 0, 0, w, h);
  const gutter = 0.054 * unit;
  const line = unit * 0.0022;
  const banner = (where: number) => {
    const size = unit * 0.021;
    type(venue, gutter, where, size * venue.length * 0.9, size, ink, 0);
    type("0" + order, w - gutter - 1.98 * size, where, size * 1.98, size, ink, 0);
    const left = gutter + size * (venue.length * 0.9 + 1);
    box(ink, left, where + size * 0.45, w - gutter - left - size * 3, line);
  };
  banner(gutter * 0.7);
  const headline = [1, 5, 8, 10, 13, 17, 19].includes(k);
  if (headline) {
    pose(w * 0.5 + (x - 0.5) * 0.07 * w, h * 0.5 + (y - 0.5) * 0.055 * h, a * 0.47);
    const W = w * 0.82,
      H = h * 0.64;
    switch (k) {
      case 1:
        row(9, (i, z) =>
          type(
            word,
            -W / 2 + sin(t + z * 6) * 0.055 * w,
            H * (z - 0.53),
            W,
            H * 0.184,
            i === 4 ? red : ink,
            serif,
            i !== 4,
          ),
        );
        break;
      case 5:
        disk(sun, 0, 0, unit * 0.388);
        row(4, (i, z) =>
          type(
            word,
            -W / 2 + sin(t) * (0.75 - z) * w * 0.132,
            -H * 0.4 + cos(t) * (0.75 - z) * h * 0.146,
            W,
            H * 0.8,
            [red, blue, paper, ink][i],
            serif,
            i === 3,
          ),
        );
        break;
      case 8:
        row(5, (i, z) => {
          const amount = (u * s.spin + z * 3 + 0.075 * sin(t + i) + 5) % 1;
          for (let j = -1; j <= 1; j++) {
            const left = (j + amount) * w * 1.1 - w * 0.55;
            type(word, left, -H * 0.59 + z * 1.23 * H, w, H * 0.211, i === 2 ? red : ink, 0);
          }
        });
        break;
      case 10: {
        const spans = Array.from(word as string, (_, i) => 1 + 0.64 * sin(t * 1.35 + i * 0.84));
        const factor = W / spans.reduce((v, q) => v + q, 0);
        let left = -W / 2;
        spans.forEach((q, i) => {
          const height = H * (0.69 + 0.17 * cos(t + i));
          type(
            word[i],
            left,
            -height / 2,
            q * factor * 0.92,
            height,
            i === order % spans.length ? red : ink,
          );
          left += q * factor;
        });
        break;
      }
      case 13:
        row(12, (i, z) => {
          const delta = sin(t + z * 6);
          box(paints[i % 3], -W / 2, z * H - H / 2, W, H * 0.0835);
          c.save();
          c.beginPath();
          c.rect(-W / 2, z * H - H / 2, W, H * 0.084);
          c.clip();
          type(word, -W * 0.45 + 0.05 * W * delta, -H * 0.44, W * 0.9, H * 0.88, paper);
          end();
        });
        break;
      case 17:
        row(14, (i, z) => {
          pose(W * (z - 0.5), 0);
          c.transform(1, 0.6 * sin(t + z * turn * 2), 0, 1, 0, 0);
          box(i % 2 ? red : ink, 0, -H * 0.39, W / 14 + 0.3, H * 0.78);
          c.beginPath();
          c.rect(0, -H * 0.39, W / 14 + 0.3, H * 0.78);
          c.clip();
          type(word, -W * z + 0.04 * W, -H * 0.34, W * 0.92, H * 0.68, paper, 0);
          end();
        });
        break;
      default:
        row(17, (i, z) => {
          const r = 0.12 * unit * (1 - z);
          type(
            word,
            -W / 2 + cos(t) * r,
            -H * 0.35 + sin(t) * r,
            W,
            H * 0.7,
            i === 16 ? ink : paints[i % 3],
            serif,
            i < 16,
          );
        });
    }
    end();
  } else {
    const stack = k % 3 === 0 || portrait;
    const left = k % 2 === 0;
    const side = stack ? 0 : left ? 1 : 0;
    const area = stack ? min(h * 0.59, w * 0.84) : min(h * 0.74, w * 0.42);
    const X = stack ? w * 0.5 : w * (side ? 0.716 : 0.284);
    const Y = stack ? h * 0.391 : h * 0.5;
    pose(X + (x - 0.5) * unit * 0.085, Y + (y - 0.5) * unit * 0.084, a);
    c.scale(area, area);
    switch (k) {
      case 0:
        disk(red, 0, 0, 0.5);
        c.clip();
        row(n + 7, (i, z) => {
          const f = z + 0.06 * sin(t + z * 7);
          box(i % 3 ? paper : ink, -0.6, f - 0.5, 1.2, (0.16 + z * 0.74) / (n + 7));
        });
        break;
      case 2:
        row(petals + 6, (i, z) => {
          pose(0.29 * cos(z * turn + t), 0.29 * sin(z * turn + t), z * turn + 0.4 * t);
          box(paints[i % 4], -0.14, -0.06, 0.29, 0.105);
          end();
        });
        disk(ink, 0, 0, 0.12);
        disk(paper, 0, 0, 0.04);
        break;
      case 3:
        disk(ink, 0, 0, 0.5);
        row(35, (i, z) => {
          c.beginPath();
          c.arc(0, 0, 0.2 + 0.29 * z, t + z * 4, t + z * 4 + 5.7);
          loop(i % 5 === 0 ? sun : paper, 0.0016);
        });
        disk(red, 0, 0, 0.19);
        c.rotate(t);
        type(word, -0.127, -0.089, 0.254, 0.045, paper, 0);
        disk(paper, 0, 0, 0.024);
        break;
      case 4:
        row(7, (i, z) => {
          pose(-0.36 + z * 0.83, 0.08 * cos(z * 8 + t), sin(z * 3 + t) * 0.43);
          box(paints[i % 4], -0.09, -0.32, 0.18, 0.68);
          disk(paper, 0, -0.24, 0.042);
          end();
        });
        break;
      case 6:
        row(petals, (i, z) => {
          pose(0, 0, z * turn + t * 0.38);
          disk(i % 2 ? red : sun, 0.24, 0, 0.241, 0.069 + 0.05 * sin(t + z * turn));
          end();
        });
        disk(ink, 0, 0, 0.14 + 0.04 * cos(t));
        disk(paper, 0, 0, 0.04);
        break;
      case 7:
        row(n * 3, (i, z) => {
          const q =
            0.14 +
            0.31 * (0.5 + 0.5 * cos(t + z * rhythm[0])) * (0.61 + 0.39 * sin(t * 1.71 + z * 18));
          box(i % 5 ? ink : red, z - 0.5, -q, 0.24 / n, q * 2);
          disk(blue, z - 0.5, q + 0.02, 0.006);
        });
        break;
      case 9:
        row(n, (i, z) => {
          const a = 0.62 * sin(t * (1 + z * 0.55) + z * 7);
          pose(0, -0.44, a);
          box(ink, -0.002, 0, 0.004, 0.8 - z * 0.45);
          disk(paints[i % 4], 0, 0.8 - z * 0.45, 0.057);
          end();
        });
        disk(ink, 0, -0.44, 0.039);
        break;
      case 11:
        row(n + 3, (i, z) => {
          pose(0.092 * cos(z * 4 + t), 0.09 * sin(z * 4 + t), t * 0.55 + z * 3);
          const d = 0.77 * (1 - z);
          box(paints[i % 4], -d / 2, -d / 2, d, d);
          end();
        });
        break;
      case 12:
        row(6, (i, z) =>
          row(6, (j, v) => {
            pose(z - 0.416, v - 0.416, sin(t + z * 6 + v * 5) * PI);
            box(paints[(i + j) % 4], -0.077, -0.077, 0.154, 0.154);
            disk(paper, 0.026, 0, 0.046);
            end();
          }),
        );
        break;
      case 14:
        row(n, (i, z) => {
          pose(0, 0, z * turn + t * 0.22);
          box(i % 2 ? ink : red, 0.16 + sin(t + z * turn) * 0.08, -0.041, 0.27, 0.082);
          end();
        });
        type(word[0], -0.07, -0.09, 0.14, 0.18, ink, 1);
        break;
      case 15:
        for (const sign of [-1, 1]) {
          row(23, (i, z) => {
            c.beginPath();
            c.arc(sign * 0.156, sign * 0.125 * sin(t), 0.028 + z * 0.34, 0, turn);
            loop(sign === 1 ? red : ink, 0.008);
          });
        }
        break;
      case 16:
        disk(blue, 0, 0, 0.491);
        c.clip();
        row(16, (i, z) => {
          c.beginPath();
          row(51, (_, v) => c.lineTo(v * 1.1 - 0.529, z - 0.5 + 0.057 * cos(t + z * 9 + v * 8)));
          loop(i % 3 ? sun : paper, 0.028);
        });
        break;
      default:
        row(petals, (i, z) => {
          pose(0, 0, z * PI + t * 0.27);
          c.beginPath();
          c.ellipse(0, 0, 0.46, 0.11 + 0.065 * sin(t + z), 0, 0, turn);
          loop(ink, 0.005);
          disk(paints[i % 3], 0.46 * cos(t + i), (0.11 + 0.065 * sin(t + z)) * sin(t + i), 0.028);
          end();
        });
    }
    end();
    if (stack) type(word, gutter, h * 0.729, w - gutter * 2, h * 0.184, ink);
    else {
      const X = w * (side ? 0.057 : 0.529);
      const W = w * 0.411;
      type(word, X, 0.316 * h, W, 0.312 * h, ink);
      box(ink, X, 0.673 * h, W, line);
      type(venue, X, 0.701 * h, W * 0.39, 0.043 * h, ink, 0);
      disk(red, X + W - 0.022 * h, h * 0.72, 0.022 * h);
    }
  }
  const baseline = h - gutter * 0.72;
  row(16, (i, z) =>
    box(
      ink,
      gutter + z * unit * 0.18,
      baseline,
      unit * 0.006,
      unit * 0.014 * (i % 3 === 0 ? 1.6 : 1),
    ),
  );
  row(4, (i, z) =>
    disk(paints[i], w - gutter - unit * (0.117 - z * 0.14), baseline + 0.008 * unit, 0.013 * unit),
  );
};
