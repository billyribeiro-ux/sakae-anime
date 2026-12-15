import type { Draw } from "../spec";
const { PI, cos, sin, min, max, abs, round, floor, sqrt } = Math;
const tau = 2 * PI;
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const captions = [
  "Radius by month",
  "Volume by daypart",
  "Daypart trends",
  "Color density by count",
  "Months ranked by total",
  "Arc length by monthly total",
  "Month peaks on a common scale",
  "Profiles by daypart",
  "Monthly daypart peaks",
  "Share by daypart",
  "Monthly totals in three parts",
  "Disc area by monthly total",
  "Distance from monthly mean",
  "Year to date",
  "Monthly mountain heights",
  "Morning to night by month",
  "Monthly volume",
  "Counts by daypart",
  "Width by volume · height by share",
  "Profile of monthly totals",
];
const fmt = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
export const draw: Draw = (c, w, h, p, s, u, x, y, action) => {
  const k = s.kind;
  const values: number[][] = p.records[0].map((r: number[], i: number) =>
    r.map((v, j) => round(v * (1 - action) + p.records[1][i][j] * action)),
  );
  const monthsums = values.map((r) => r[0] + r[1] + r[2]);
  const year = monthsums.reduce((a, b) => a + b, 0);
  const top = max(...monthsums),
    part = max(...values.flat());
  const [paper, ink, ...colors] = s.ink as string[];
  const hue = colors[3];
  const small = w < h * 1.08;
  const unit = min(w, h);
  const pad = unit * 0.067;
  const font = max(11, min(w * 0.029, h * 0.023));
  const t = u * s.beat * tau + s.phase;
  const scan = (u * 12 + 11 * (x - 0.5) + s.offset + 12) % 12;
  const index = floor(scan);
  const unitY = y - 0.5;
  const ring = (color: string, X: number, Y: number, r: number, d = 0, a = 0, b = tau) => {
    c.beginPath();
    c.arc(X, Y, max(0, r), a, b);
    if (d) {
      c.strokeStyle = color;
      c.lineWidth = d;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  };
  const box = (color: string, X: number, Y: number, W: number, H: number) => {
    c.fillStyle = color;
    c.fillRect(X, Y, W, H);
  };
  const path = (color: string, d: number, xy: number[]) => {
    c.beginPath();
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
    if (d) {
      c.strokeStyle = color;
      c.lineWidth = d;
      c.stroke();
    } else {
      c.closePath();
      c.fillStyle = color;
      c.fill();
    }
  };
  const print = (
    text: string,
    X: number,
    Y: number,
    size: number,
    color = ink,
    align: CanvasTextAlign = "left",
    font = "Arial",
    weight = 400,
    limit = w,
  ) => {
    c.font = weight + " " + size + "px " + font;
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = "middle";
    c.fillText(text, X, Y, limit);
  };
  const mono = "ui-monospace,monospace";
  const tag = (text: string, X: number, Y: number, align: CanvasTextAlign = "left", color = ink) =>
    print(text, X, Y, font, color, align, mono, 500);
  const rows = (fn: (i: number) => void) => {
    for (let i = 0; i < 12; i++) fn(i);
  };
  const pick = (i: number) => i === index;
  const pulse = 1.16 + 0.23 * cos(t * 2) + 0.12 * unitY;
  const isRound = [0, 5, 7, 9, 19].includes(k);
  const split = s.style === 2 && !small;
  const mural = s.style === 1 || s.style === 4;
  const printed = s.style === 3;
  const side = small || s.mirror === 0;
  const L = side ? pad : w * 0.67;
  const tx = small ? w - 2 * pad : w * 0.33 - pad * 1.3;
  const metaY = small ? h * 0.136 : h * 0.24;
  let mW = small ? w - 2 * pad : w * 0.598;
  let mH = small ? h * 0.478 : h * 0.655;
  let ax = small ? pad : side ? w * 0.357 : pad;
  let ay = small ? h * 0.368 : h * 0.165;
  const title = unit * (small ? 0.078 : 0.069);
  const color = (j: number) => colors[j % 3];
  box(paper, 0, 0, w, h);
  const party = values[index];
  const total = monthsums[index];
  const titleLine = p.town + " / " + p.subject;
  const date = months[index] + " " + (p.year - round(action));
  const label = (i: number) => ["Morning", "Afternoon", "Night"][i] + "  " + party[i];
  const legend = (origin: number, top: number, width: number) => {
    for (let j = 0; j < 3; j++) {
      const a = origin + (j * width) / 3;
      ring(color(j), a + font * 0.43, top, font * 0.43);
      print(label(j), a + font * 1.3, top, font, ink, "left", mono, 500, width / 3 - 2 * font);
    }
  };
  if (mural) {
    // Data spread. The masthead and course through the year trade places across editions.
    const low = s.style === 4;
    const banner = small ? h * 0.245 : h * 0.202;
    const edge = low ? h - banner : 0;
    box(ink, 0, edge, w, banner);
    print(
      titleLine,
      pad,
      edge + banner * 0.301,
      unit * (small ? 0.055 : 0.058),
      paper,
      "left",
      low ? "Georgia" : "Arial",
      low ? 400 : 600,
      small ? w - 2 * pad : w * 0.65,
    );
    print(date, pad, edge + banner * 0.705, unit * 0.059, paper, "left", mono, 500, w * 0.4);
    print(
      fmt(total),
      w - pad,
      edge + banner * (small ? 0.71 : 0.537),
      unit * (small ? 0.12 : 0.16),
      paper,
      "right",
      "Arial",
      700,
      w * (small ? 0.37 : 0.23),
    );
    const footer = low ? pad : h - pad;
    legend(pad, footer, small ? w - 2 * pad : w * 0.532);
    if (!small) print(captions[k], w - pad, footer, font, ink, "right", mono, 500, w * 0.38);
    else print(captions[k], pad, footer + (low ? 1 : -1) * font * 1.7, font * 0.91);
    ax = pad * 1.25;
    mW = w - ax * 2;
    ay = low ? (small ? pad * 2.8 : pad * 1.9) : banner + pad * 0.67;
    mH = low ? h - banner - ay - 2.55 * font : h - ay - (small ? 3.1 : 2.4) * pad;
    if (isRound && !small) {
      // Side gauges compare the selected month with the annual peak.
      const left = (w - mH) / 2 - pad * 1.33;
      const margin = pad * 0.7;
      if (left > font * 6) {
        for (let j = 0; j < 3; j++) {
          const y0 = ay + mH * (0.12 + j * 0.305);
          const radius = min(left * 0.126, mH * 0.119);
          const amount = party[j] / part;
          const gx = margin + left * 0.29;
          const right = w - margin - left * 0.77;
          ring(color(j), gx, y0, radius * sqrt(amount));
          ring(ink, gx, y0, radius, 1);
          print(String(party[j]), gx + radius * 1.45, y0, font * 1.22, ink, "left", mono);
          box(ink + "31", right, y0 - radius * 0.35, left * 0.68, radius * 0.7);
          box(color(j), right, y0 - radius * 0.35, left * 0.68 * amount, radius * 0.7);
        }
      }
    }
  } else if (split) {
    // Billboard with the current value knocked out of a moving stripe field.
    const width = w * 0.47;
    const ll = side ? 0 : w - width;
    const left = side ? width : 0;
    box(ink, ll, 0, width, h);
    c.save();
    c.beginPath();
    c.rect(ll, 0, width, h);
    c.clip();
    const design = s.offset % 3;
    if (design === 0) {
      for (let i = 0; i < 22; i++) {
        ring(
          color(i),
          ll + width * 0.5,
          h * 0.52,
          i * unit * 0.043,
          unit * 0.021,
          t * 0.23 + i * 0.24,
          t * 0.23 + i * 0.24 + PI * 1.62,
        );
      }
    } else if (design === 1) {
      rows((i) => {
        const x0 = ll + (width * i) / 12;
        const size = (h * 0.77 * monthsums[i]) / top;
        box(color(i), x0, (h - size) / 2, width * 0.077, size);
        ring(paper, x0 + width * 0.038, h * 0.5 + size * 0.38 * sin(i * 0.37 + t), font * 0.51);
      });
    } else {
      for (let j = 0; j < 6; j++) {
        for (let i = 0; i < 6; i++) {
          const z = (j * 6 + i) % 12;
          const r = min(width, h) * 0.084 * sqrt(values[z][j % 3] / part);
          ring(color(j), ll + ((i + 0.5) * width) / 6, (h * (j + 0.5)) / 6, r);
        }
      }
    }
    box(ink + "d5", ll, h * 0.315, width, h * 0.38);
    print(
      fmt(total),
      ll + width * 0.5,
      h * 0.517,
      unit * 0.334,
      paper,
      "center",
      "Arial",
      800,
      width * 0.86,
    );
    c.restore();
    ax = left + pad;
    mW = w - width - 2 * pad;
    ay = h * 0.272;
    mH = h * 0.487;
    print(p.subject, ax, h * 0.091, title, ink, "left", "Georgia", 400, mW);
    print(date + "   /   " + p.town, ax, h * 0.184, font * 1.13, ink, "left", mono, 500, mW);
    legend(ax, h * 0.879, mW);
    print(captions[k], ax, h * 0.954, font, ink, "left", mono, 400, mW);
  } else if (printed) {
    // A second chart of the three selected dayparts, in a circular editorial inset.
    const banner = small ? h * 0.415 : h;
    const width = small ? w : w * 0.52;
    const ll = small || side ? 0 : w - width;
    const dx = ll + width * 0.5;
    const dy = banner * 0.492;
    const radius = min(width, banner) * 0.34;
    box(ink, ll, 0, width, banner);
    const a = t * 0.11 + s.offset;
    const mode = s.offset % 4;
    if (mode === 0) {
      let angle = a;
      for (let i = 0; i < 3; i++) {
        const size = (tau * party[i]) / total;
        ring(color(i), dx, dy, radius * 0.788, radius * 0.4, angle, angle + size);
        angle += size;
      }
    } else if (mode === 1) {
      for (let j = 0; j < 3; j++) {
        ring(paper + "30", dx, dy, (0.65 + 0.16 * j) * radius, radius * 0.125);
        ring(
          color(j),
          dx,
          dy,
          (0.65 + 0.16 * j) * radius,
          radius * 0.125,
          a,
          a + (tau * party[j]) / part,
        );
      }
    } else if (mode === 2) {
      for (let i = 0; i < 36; i++) {
        const theta = a + (i * tau) / 36;
        const r = radius * (0.63 + (0.45 * party[floor(i / 12)]) / part);
        path(color(floor(i / 12)), radius * 0.065, [
          dx + 0.61 * radius * cos(theta),
          dy + 0.61 * radius * sin(theta),
          dx + r * cos(theta),
          dy + r * sin(theta),
        ]);
      }
    } else {
      for (let i = 0; i < 3; i++) {
        const theta = a + (tau * i) / 3;
        ring(
          color(i),
          dx + 0.847 * radius * cos(theta),
          dy + 0.847 * radius * sin(theta),
          radius * 0.352 * sqrt(party[i] / part),
        );
      }
      ring(paper, dx, dy, radius * 0.5, 1.3);
    }
    print(fmt(total), dx, dy, radius * 0.41, paper, "center", "Georgia", 400, radius * 0.91);
    print(date, dx, banner * 0.079, font * 1.22, paper, "center", mono);
    print(titleLine, dx, banner * 0.924, font * 1.32, paper, "center", mono, 500, width - pad);
    ax = small ? pad : side ? width + pad : pad;
    ay = small ? h * 0.536 : h * 0.16;
    mW = small ? w - 2 * pad : w - width - 2 * pad;
    mH = small ? h * 0.343 : h * 0.67;
    legend(ax, small ? h * 0.465 : h * 0.078, mW);
    print(captions[k], ax, h * 0.947, font, ink, "left", mono, 400, mW);
  } else {
    tag(p.town.toUpperCase(), pad, pad * 0.92);
    tag("MODEL  /  " + (p.year - round(action)), w - pad, pad * 0.92, "right");
    box(ink + "60", pad, pad * 1.6, w - 2 * pad, 1);
    print(
      p.subject,
      L,
      metaY,
      title,
      ink,
      "left",
      s.style % 2 ? "Georgia" : "Arial",
      s.style % 2 ? 400 : 600,
      tx,
    );
    if (small) {
      print(
        fmt(monthsums[index]),
        L,
        h * 0.214,
        unit * 0.133,
        ink,
        "left",
        "Arial",
        600,
        tx * 0.48,
      );
      print(months[index], w - pad, h * 0.214, unit * 0.092, ink, "right", "Georgia", 400);
    } else {
      print(
        fmt(monthsums[index]),
        L,
        h * 0.399,
        unit * 0.154,
        ink,
        "left",
        s.style === 0 ? "Georgia" : "Arial",
        s.style === 0 ? 400 : 600,
        tx * 0.91,
      );
      tag(months[index].toUpperCase() + "   /   " + fmt(year) + " IN YEAR", L, h * 0.534);
    }
    for (let j = 0; j < 3; j++) {
      const X = small ? L + (j * tx) / 3 : L,
        Y = small ? h * 0.293 : h * (0.622 + j * 0.069);
      ring(color(j), X + font * 0.42, Y, font * 0.39);
      print(
        (small ? ["AM", "PM", "NT"] : ["Morning", "Afternoon", "Night"])[j],
        X + font * 1.42,
        Y,
        font * 1.06,
      );
      tag(String(values[index][j]), X + (small ? tx * 0.3 : tx * 0.78), Y, "right");
    }
    const footerY = h - pad * 0.88;
    box(ink + "60", pad, h - pad * 1.62, w - 2 * pad, 1);
    print(captions[k], pad, footerY, font * 1.03, ink, "left", mono, 400, w - 2 * pad - font * 4);
    tag(String(index + 1).padStart(2, "0") + "/12", w - pad, footerY, "right");

    box(hue, pad + ((w - pad * 2) * index) / 12, h - pad * 1.62 - 1, (w - pad * 2) / 12, 3);
  }
  c.save();
  c.translate(ax, ay + unitY * unit * 0.014);
  c.lineCap = "round";
  c.lineJoin = "round";
  const W = mW,
    H = mH;
  const Y = (v: number) => H * (1 - v);
  const M = (i: number) => ((i + 0.5) * W) / 12;
  const X = (i: number) => (W * i) / 11;
  const rad = min(W, H);
  const line = rad * 0.0045;
  const hand = (X: number, Y: number, r: number, col = hue) => {
    ring(col + "33", X, Y, r * 2.9 * pulse);
    ring(paper, X, Y, r + line * 0.6);
    ring(col, X, Y, r);
  };
  const guides = () => {
    for (let j = 0; j <= 4; j++) box(ink + "29", 0, (H * j) / 4, W, 1);
  };
  const tick = (i: number, a: number, b: number) =>
    print(
      small ? months[i][0] : months[i],
      a,
      b,
      font * 0.92,
      pick(i) ? ink : ink + "bf",
      "center",
      mono,
      pick(i) ? 700 : 400,
    );
  if (isRound) {
    const R = rad * 0.43;
    c.translate(W * 0.5, H * 0.5);
    const alpha = (i: number) => (tau * i) / 12 - PI / 2;
    if (k === 9) {
      // Each axis measures a share from the opposite side of the triangle.
      const vertex = [0, 4, 8].map((i) => [R * cos(alpha(i)), R * sin(alpha(i))]);
      for (let i = 1; i <= 5; i++)
        path(
          ink + "44",
          1,
          [...vertex, vertex[0]].flat().map((a) => (a * i) / 5),
        );
      for (let j = 0; j < 3; j++) {
        const [a, b] = vertex[j];
        path(color(j), line, [0, 0, a, b]);
        ring(color(j), a, b, line * 4);
        print(["AM", "PM", "NT"][j], a * 1.09, b * 1.09, font, color(j), "center", mono, 700);
      }
      const pts = values.map((z, i) =>
        [0, 1].map((v) => z.reduce((total, l, j) => total + (vertex[j][v] * l) / monthsums[i], 0)),
      );
      path(ink + "af", line, pts.flat());
      pts.forEach(([a, b], i) => ring(pick(i) ? hue : ink, a, b, line * (pick(i) ? 6 : 3)));
      const [dx, dy] = pts[index];
      hand(dx, dy, line * 4);
      ring(hue, dx, dy, rad * (0.062 + 0.021 * cos(t * 1.7)), line * 0.9);
      for (let j = 0; j < 3; j++) {
        const f = values[index][j] / monthsums[index];
        ring(color(j), 0, 0, R * 0.84 + line * j * 5, line * 3, alpha(0), alpha(0) + f * tau);
      }
    } else if (k === 5) {
      c.lineCap = "butt";
      const dl = R / 14;
      rows((i) => {
        const r = dl * (2 + i),
          a = alpha(0),
          b = a + (tau * monthsums[i]) / top;
        ring(ink + "18", 0, 0, r, dl * 0.72);
        ring(pick(i) ? hue : color(i), 0, 0, r, dl * (pick(i) ? 0.99 : 0.73), a, b);
        ring(ink, cos(b) * r, sin(b) * r, dl * 0.21);
        const r2 = a + (b - a) * (0.5 + 0.48 * sin(t + i * 0.3));
        ring(paper, cos(r2) * r, sin(r2) * r, dl * 0.19);
      });
    } else {
      const outer = (i: number, v: number) => [R * v * cos(alpha(i)), R * v * sin(alpha(i))];
      for (let j = 1; j <= 4; j++) ring(ink + "33", 0, 0, R * j * 0.25, 1);
      rows((i) => {
        const [a, b] = outer(i, 1.108);
        tick(i, a, b);
        path(ink + "33", 1, [0, 0, ...outer(i, 1)]);
      });
      if (k === 0) {
        c.lineCap = "butt";
        rows((i) => {
          const d = (R * 0.77 * monthsums[i]) / top;
          ring(
            pick(i) ? hue : color(i),
            0,
            0,
            R * 0.2 + d * 0.5,
            d,
            alpha(i - 0.43),
            alpha(i + 0.43),
          );
          const [dx, dy] = outer(i, 0.2 + d / R);
          ring(ink, dx, dy, pick(i) ? 6 : 2);
        });
      } else {
        for (let j = 0; j < (k === 7 ? 3 : 1); j++) {
          const point = (i: number) => outer(i, k === 7 ? values[i][j] / part : monthsums[i] / top);
          const pts: number[] = [];
          rows((i) => pts.push(...point(i)));
          path(color(j) + "41", 0, pts);
          path(color(j), line * 1.7, [...pts, ...point(0)]);
          rows((i) => {
            const [dx, dy] = point(i);
            if (pick(i)) hand(dx, dy, line * 3, color(j));
            else ring(color(j), dx, dy, line * 1.7);
          });
        }
      }
      path(ink, line, [0, 0, ...outer(scan - 0.5, 0.99)]);
      ring(ink, 0, 0, line * 2);
    }
  } else if (k === 1 || k === 16) {
    guides();
    const levels = (i: number, j: number) => {
      if (k === 16) return j ? Y(monthsums[i] / top) : H;
      return (
        H * 0.5 + (H * (monthsums[i] / 2 - values[i].slice(0, j).reduce((a, b) => a + b, 0))) / top
      );
    };
    for (let j = 0; j < (k === 1 ? 3 : 1); j++) {
      const points: number[] = [];
      rows((i) => points.push(X(i), levels(i, j + 1)));
      rows((i) => points.push(X(11 - i), levels(11 - i, j)));
      path(color(j), 0, points);
      if (k === 16) {
        for (let q = 1; q < 28; q++) {
          const l: number[] = [];
          rows((i) => l.push(X(i), H - ((H - levels(i, 1)) * q) / 28));
          path(paper + "91", line * 0.5, l);
        }
      }
      hand(X(index), levels(index, j + 1), line * 3, hue);
    }
    box(ink, (scan / 12) * W, 0, line * 0.67, H);
  } else if (k === 2 || k === 14) {
    guides();
    if (k === 2) {
      for (let j = 0; j < 3; j++) {
        const points: number[] = [];
        rows((i) => points.push(X(i), Y(values[i][j] / part)));
        path(color(j), line * 2, points);
        rows((i) => {
          ring(color(j), X(i), Y(values[i][j] / part), line * 2.5);
          if (pick(i)) hand(X(i), Y(values[i][j] / part), line * 4, color(j));
        });
      }
      box(ink + "89", (scan / 12) * W, 0, line, H);
    } else {
      rows((i) => {
        const X = M(i),
          py = Y(monthsums[i] / top);
        const size = W * (0.057 + 0.028 * (0.5 + 0.5 * cos(t + i)));
        path(pick(i) ? hue : color(i) + "dd", 0, [X - size, H, X, py, X + size, H]);
        path(ink + "37", 0, [X, H, X, py, X + size, H]);
        if (pick(i)) hand(X, py, line * 3);
      });
    }
  } else if (k === 3 || k === 17) {
    const width = W / 12,
      height = H / 3;
    rows((i) => {
      for (let j = 0; j < 3; j++) {
        const f = values[i][j] / part;
        const X = i * width,
          Y = j * height;
        if (k === 3) {
          const alpha = round(38 + 217 * f).toString(16);
          box(color(j) + alpha, X + 2, Y + 2, width - 4, height - 4);
          if (!small && width > font * 2.8) {
            box(
              paper + "cf",
              M(i) - font * 1.1,
              Y + height * 0.5 - font * 0.75,
              font * 2.2,
              font * 1.5,
            );
            print(String(values[i][j]), M(i), Y + height * 0.5, font, ink, "center", mono, 500);
          }
        } else {
          const cells = 10;
          for (let n = 0; n < cells; n++) {
            const q = Y + height * (0.95 - n * 0.1);
            ring(ink + "1e", M(i), q, height * 0.037);
            if (f * cells > n)
              ring(color(j), M(i), q, height * 0.037 * sqrt(min(1, f * cells - n)));
          }
        }
      }
    });
    c.strokeStyle = ink;
    c.lineWidth = line * 1.5;
    c.strokeRect(width * index, 0, width, H);
    box(ink + "73", 0, H * (0.5 + 0.48 * sin(t * 1.32)), W, line);
  } else if (k === 4 || k === 6) {
    const order = monthsums.map((_, i) => i);
    if (k === 4) order.sort((a, b) => monthsums[b] - monthsums[a]);
    const z = W - font * 3.4;
    order.forEach((i, row) => {
      const q = (H * (row + 0.5)) / 12,
        length = (z * monthsums[i]) / top;
      tick(i, font, q);
      const base = font * 2.9;
      box(ink + "30", base, q, z, 1);
      if (k === 4) box(pick(i) ? hue : color(row), base, q - H * 0.028, length, H * 0.056);
      else {
        path(pick(i) ? hue : color(i), line * 2, [base, q, base + length, q]);
        ring(pick(i) ? hue : color(i), base + length, q, line * (pick(i) ? 6 : 3.6));
      }
      ring(ink, base + length * (0.5 + 0.46 * sin(t + i * 0.4)), q, line * 1.45);
    });
  } else if (k === 8) {
    rows((i) => {
      const step = H / 14;
      const base = step * (i + 3);
      const pts = [0, base];
      for (let j = 0; j < 3; j++) {
        const center = (W * (j + 0.5)) / 3;
        const v = values[i][j] / part;
        const r = W / 6;
        for (let l = -8; l <= 8; l++) {
          const q = l / 8;
          pts.push(center + r * q, base - v * step * 2.87 * (0.5 + 0.5 * cos(q * PI)));
        }
      }
      pts.push(W, base);
      path(pick(i) ? hue : color(i) + "af", 0, pts);
      path(ink + "b5", line * 0.65, pts);
      const a = (sin(t + i * 0.21) + 1) * 0.5 * (pts.length / 2 - 1),
        idx = floor(a) * 2;
      const f = a - floor(a);
      ring(
        ink,
        pts[idx] + f * ((pts[idx + 2] ?? pts[idx]) - pts[idx]),
        pts[idx + 1] + f * ((pts[idx + 3] ?? pts[idx + 1]) - pts[idx + 1]),
        line * 1.7,
      );
    });
  } else if (k === 11) {
    const cols = small ? 3 : 4;
    const r = min(W / cols, H / (12 / cols)) * 0.447;
    rows((i) => {
      const X = (W * ((i % cols) + 0.5)) / cols,
        q = (H * (floor(i / cols) + 0.5)) / (12 / cols);
      ring(ink + "2b", X, q, r, 1);
      const size = r * sqrt(monthsums[i] / top);
      ring(pick(i) ? hue : color(i), X, q, size);
      ring(paper + "b3", X, q, size * 0.77, line * 0.72, t + i, t + i + PI);
      box(paper + "df", X - font * 1.12, q - font * 0.74, font * 2.24, font * 1.48);
      print(months[i], X, q, font, ink, "center", mono, 600);
      if (pick(i)) ring(ink, X, q, size + line * 2, line);
    });
  } else if (k === 15) {
    const q = (n: number) => (W * n) / 2;
    for (let j = 0; j < 3; j++) box(ink + "4a", q(j), 0, 1, H);
    const months = [...monthsums.keys()].filter((i) => !pick(i)).concat(index);
    for (const i of months) {
      const pts = values[i].flatMap((v, j) => [q(j), Y(v / part)]);
      path(pick(i) ? hue : color(i) + "85", line * (pick(i) ? 3 : 1.35), pts);
      for (let j = 0; j < 3; j++)
        ring(pick(i) ? hue : color(i), q(j), Y(values[i][j] / part), line * 2.45);
    }
    const a = 1 + sin(t),
      j = min(1, floor(a)),
      f = a - j;
    hand(q(a), Y((values[index][j] * (1 - f) + values[index][j + 1] * f) / part), line * 4);
  } else if (k === 18) {
    let l = 0;
    rows((i) => {
      const width = (W * monthsums[i]) / year;
      let top = 0;
      for (let j = 0; j < 3; j++) {
        const height = (H * values[i][j]) / monthsums[i];
        box(color(j), l + 1, top + 1, max(0, width - 2), max(0, height - 2));
        top += height;
      }
      if (pick(i)) {
        c.strokeStyle = ink;
        c.lineWidth = line * 2;
        c.strokeRect(l, 0, width, H);
      }
      l += width;
    });
  } else {
    guides();
    const d = max(...monthsums.map((v) => abs(v - year / 12)), 1);
    let cumulative = 0;
    rows((i) => {
      const width = W / 12,
        px = width * i;
      if (k === 10) {
        let base = H;
        for (let j = 0; j < 3; j++) {
          const hh = (H * values[i][j]) / top;
          box(color(j), px + width * 0.064, base - hh + 1, width * 0.872, max(0, hh - 2));
          base -= hh;
        }
        if (pick(i)) hand(M(i), base, line * 3);
      } else if (k === 12) {
        const change = (monthsums[i] - year / 12) / d;
        box(
          pick(i) ? hue : change > 0 ? color(0) : color(1),
          px + width * 0.06,
          H / 2,
          width * 0.88,
          -H * 0.49 * change,
        );
        if (pick(i)) hand(M(i), H / 2 - H * 0.49 * change, line * 3);
      } else {
        cumulative += monthsums[i];
        const ht = (H * cumulative) / year;
        box(pick(i) ? hue : color(i), px, H - ht, width + 0.2, ht);
        path(ink, line, [px, H - ht, px + width, H - ht]);
        if (pick(i)) hand(M(i), H - ht, line * 3);
      }
    });
    box(ink + "9d", (W * scan) / 12, 0, line * 0.79, H);
  }
  if (k === 8 || k === 15)
    for (let j = 0; j < 3; j++)
      print(
        ["Morning", "Afternoon", "Night"][j],
        k === 8 ? (W * (j + 0.5)) / 3 : (W * j) / 2,
        H + font * 1.3,
        font,
        ink,
        k === 8 || j === 1 ? "center" : j === 0 ? "left" : "right",
        mono,
      );
  if (!isRound && k !== 8 && k !== 4 && k !== 6 && k !== 11 && k !== 15 && k !== 18)
    rows((i) => tick(i, [2, 1, 16].includes(k) ? X(i) : M(i), H + font * 1.45));
  c.restore();
};
