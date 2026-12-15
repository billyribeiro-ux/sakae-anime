import type { Draw } from "../spec";
const { sin, cos, sqrt, PI, min, max } = Math,
  tau = 2 * PI;
type Paint = string | CanvasGradient;

export const draw: Draw = (c, w, h, p, shot, u, x, y, action) => {
  const [ink, wash, alloy, silk, lacquer] = p.colors,
    black = "#07060b",
    white = "#fffdf1";
  const { kind: k, units: n, ribs, cage, trim, reach, pulse, room, light, ecc } = p;
  const family = Math.floor(k / 5),
    mode = shot.mode,
    side = shot.side;
  const t = shot.start + u * shot.seconds * shot.speed;
  // Continuous shaft angle with a positive base velocity and beat-dependent harmonics.
  const v = [0.67, 1.19, 1.47, 1.06, 1.32, 0.94, 0.75, 1.21, 1.04, 1.28][pulse];
  const beats = [0.9, 1.2, 3.3, 2, 3, 2.4, 1.65, 5.6, 3.5, 1.36][pulse];
  const driveAngle =
    v * t + (0.45 / beats) * sin(beats * t + pulse) + 0.115 * sin(0.8 * t + pulse * 2);
  const px = x - 0.5,
    py = y - 0.5;
  const yaw =
    (mode === 2 ? 0.91 * side : p.pitch * 0.013) +
    action * 0.32 * Math.sign(p.pitch) +
    0.15 * sin(t * 0.47) +
    0.49 * px +
    (mode === 5 ? 0.35 * side * cos(PI * u) : 0);
  const depth = sin(yaw) + action * 2.25 * Math.sign(p.pitch),
    dy = 0.13 + action * 0.23 + py * 0.3 + 0.08 * cos(0.47 * t);
  const disk = (X: number, Y: number, R: number, f: Paint, s?: Paint, width = 1, ry = R) => {
    c.beginPath();
    c.ellipse(X, Y, R, ry, 0, 0, tau);
    c.fillStyle = f;
    c.fill();
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = width;
      c.stroke();
    }
  };
  const ring = (X: number, Y: number, R: number, s: Paint, width = 1, from = 0, to = tau) => {
    c.beginPath();
    c.arc(X, Y, R, from, to);
    c.strokeStyle = s;
    c.lineWidth = width;
    c.stroke();
  };
  const rect = (l: number, b: number, W: number, H: number, f: Paint, r = 0) => {
    c.fillStyle = f;
    if (!r) {
      c.fillRect(l, b, W, H);
      return;
    }
    c.beginPath();
    c.roundRect(l, b, W, H, r);
    c.fill();
  };
  const line = (x1: number, y1: number, x2: number, y2: number, s: Paint, width = 1) => {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.strokeStyle = s;
    c.lineWidth = width;
    c.stroke();
  };
  const shape = (v: number[], f: Paint, s?: Paint, width = 1) => {
    c.beginPath();
    c.moveTo(v[0], v[1]);
    for (let i = 2; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]);
    c.closePath();
    c.fillStyle = f;
    c.fill();
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = width;
      c.stroke();
    }
  };
  const ramp = (x1: number, y1: number, x2: number, y2: number, ...colors: string[]) => {
    const g = c.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  };
  const move = (X: number, Y: number, r = 0) => {
    c.save();
    c.translate(X, Y);
    if (r) c.rotate(r);
  };
  const end = () => c.restore();
  const shift = (z: number) => {
    move(depth * z, -dy * z);
  };
  const metal = (R: number, col = alloy) =>
    ramp(-R, -R, R, R, ink, col, silk, col, ink, col, white);
  const enamel = (R: number) => ramp(-R * 1.3, -R, R, R, white, lacquer, lacquer, wash, ink);
  const spindle = (X: number, Y: number, R: number, angle = 0) => {
    move(X, Y, angle);
    disk(1, 1.5, R + 1, black);
    disk(0, 0, R, metal(R));
    disk(0, 0, R * 0.65, ink);
    disk(0, 0, R * 0.45, silk);
    line(-R * 0.32, 0, R * 0.32, 0, ink, max(0.6, 0.15 * R));
    end();
  };
  const ball = (X: number, Y: number, R: number, col = alloy) => {
    const g = c.createRadialGradient(X - 0.35 * R, Y - 0.42 * R, 0, X, Y, R);
    g.addColorStop(0, white);
    g.addColorStop(0.2, col);
    g.addColorStop(0.65, col);
    g.addColorStop(0.89, ink);
    g.addColorStop(1, col);
    disk(X, Y, R, g, ink, 0.7);
  };
  const bar = (X: number, Y: number, U: number, V: number, width: number, col = alloy) => {
    const r = width / 2;
    move(X, Y, Math.atan2(V - Y, U - X));
    const L = Math.hypot(U - X, V - Y);
    rect(-r, -r + 1, width + L, width + 1, ink, r);
    rect(-r, -r, width + L, width, ramp(0, -r, 0, r, col, silk, col, col, ink), r);
    end();
  };
  const ticks = (R: number, count: number, l: number, s: Paint) => {
    c.save();
    c.beginPath();
    for (let i = 0; i < count; i++) {
      c.moveTo(0, -R);
      c.lineTo(0, -R + (i % 5 ? l * 0.5 : l));
      c.rotate(tau / count);
    }
    c.strokeStyle = s;
    c.lineWidth = 1;
    c.stroke();
    end();
  };
  const wheel = (X: number, Y: number, R: number, b: number, count: number, cl = alloy) => {
    move(X, Y, b);
    const m = metal(R, cl);
    c.beginPath();
    for (let i = 0; i < count; i++) {
      const q = (tau * i) / count,
        d = PI / count;
      for (const [radius, off] of [
        [R * 0.92, -0.73],
        [R * 1.075, -0.48],
        [R * 1.075, 0.48],
        [R * 0.92, 0.73],
      ])
        c.lineTo(radius * cos(q + d * off), radius * sin(q + d * off));
    }
    c.closePath();
    c.arc(0, 0, R * 0.67, 0, tau);
    c.fillStyle = m;
    c.fill("evenodd");
    c.strokeStyle = ink;
    c.lineWidth = 0.9;
    c.stroke();
    ring(0, 0, R * 0.77, ink, R * 0.08);
    ring(0, 0, R * 0.83, silk, 0.65);
    for (let i = 0; i < ribs; i++) {
      c.rotate(tau / ribs);
      rect(-R * 0.06, 0, 0.12 * R, R * 0.72, cl);
      rect(-R * 0.06, 0, 0.018 * R, R * 0.72, silk);
    }
    disk(0, 0, R * 0.32, m, ink);
    spindle(0, 0, R * 0.17);
    end();
  };
  c.save();
  rect(0, 0, w, h, ramp(0, 0, 0.32 * w, h, ...(light ? [silk, silk, alloy] : [ink, wash, ink])));
  const size = min(w, h),
    S = size / 430;
  const centerX = w * (0.5 + 0.075 * px) + size * 0.026 * sin(0.53 * t),
    centerY = h * (0.5 + 0.05 * py);
  move(w / 2 + px * 18, h / 2 + py * 18);
  c.scale(S, S);
  const W = (w / S) * 0.5 + 40,
    H = (h / S) * 0.5 + 40;
  const B = light ? ink : silk;
  c.globalAlpha = light ? 0.12 : 0.16;
  switch (room) {
    case 0:
      for (let i = -Math.ceil(W / 140); i <= Math.ceil(W / 140); i++) {
        rect(i * 140 - 65, -90, 130, H + 90, B);
        disk(i * 140, -90, 65, B, undefined, 0, 105);
        rect(i * 140 - 70, -85, 140, 7, B);
      }
      break;
    case 1:
    case 6:
      if (room === 6) c.rotate(0.72);
      for (let i = -W - H; i < W + H; i += room === 1 ? 34 : 80) {
        rect(i, -W - H, room === 1 ? 15 : 63, 2 * (H + W), B);
      }
      break;
    case 2:
    case 8:
      for (let i = 0; i < 10; i++)
        ring(0, 0, room === 8 ? 78 + i * 35 : 196 + i * 6, B, room === 8 ? 10 : 2);
      ticks(270, room === 8 ? 48 : 12, room === 8 ? 170 : 72, B);
      break;
    case 3:
    case 9:
      for (let i = -Math.ceil(W / 58); i < W / 58; i++)
        for (let j = -Math.ceil(H / 58); j < H / 58; j++) {
          if (room === 9) disk(i * 58, j * 58, 10, B);
          else if ((i + j) % 2) rect(i * 58, j * 58, 57, 57, B);
        }
      break;
    case 4:
      for (let i = 0; i < 8; i++)
        rect(-W + (i * W) / 9, 168 - i * 34, 2 * (W - (i * W) / 9), 34, B);
      break;
    case 5:
    case 7:
      for (let i = -W; i < W; i += room === 5 ? 117 : 42) {
        const d = room === 5 ? 110 : 42;
        rect(i, -H, d, 2 * H, ramp(i, 0, i + d, 0, ink, B, ink));
      }
  }
  end();
  const halo = c.createRadialGradient(
    centerX,
    0.42 * h,
    0.05 * size,
    centerX,
    0.42 * h,
    0.79 * max(w, h),
  );
  halo.addColorStop(0, light ? silk + "88" : wash + "ee");
  halo.addColorStop(0.52, ink + "00");
  halo.addColorStop(1, ink + "be");
  rect(0, 0, w, h, halo);
  // A strip light passing across the workbench picks out the foreground silhouette.
  move(centerX, centerY);
  c.scale(S, S);
  if (family !== 3 && mode !== 4) {
    rect(-W, 161, 2 * W, H, ramp(0, 161, 0, H * 1.1, silk + "27", wash + "2d", ink + "67"));
    line(-W, 161, W, 161, silk + "43", 1);
    for (let i = -8; i <= 8; i++) line(i * 84, 161, i * 200, H, ink + "2a", 0.9);
  }
  const lx = -160 + 130 * sin(0.46 * t) + px * 100;
  c.rotate(0.28);
  rect(
    -W - H,
    -H - W,
    2 * (W + H),
    2 * (W + H),
    ramp(lx - 165, 0, lx + 165, 0, silk + "00", silk + "27", silk + "00"),
  );
  end();
  const radius =
    [0.97, 1.88, 0.98, 1.58, 0.72, 1.26 - 0.51 * u][mode] * shot.lens * (1 + 0.045 * sin(1.17 * t));
  const artwork = (delay: number) => {
    const phase = driveAngle + delay,
      a = p.sweep * phase;

    // The backplate and feet share the angular foreshortening of the bearing plane.
    shift(-16);
    if (family !== 3) {
      disk(0, 182, 162, "#08031032", undefined, 0, 14);
      disk(0, 181, 123, "#08031050", undefined, 0, 7);
      const base = k >= 23 ? 175 : family === 1 ? 163 : k === 22 ? 133 : 108;
      rect(-base, 166, base * 2, 16, ramp(0, 166, 0, 182, silk, alloy, ink, black), 5);
      rect(-base + 7, 159, base * 2 - 14, 10, metal(base), 3);
      for (let i = 0; i < ribs; i++) {
        rect(((i - (ribs - 1) / 2) * base * 1.57) / ribs - 5, 162, 10, 3, ink, 1);
      }
      if (family !== 1 && k < 22) {
        if (cage % 2) {
          bar(-79, 162, 0, 10, 15);
          bar(79, 162, 0, 10, 15);
        } else rect(-19, 0, 38, 164, ramp(-20, 0, 20, 0, ink, alloy, silk, alloy, ink));
      }
    }
    if (family === 0 || family === 2 || family === 3) {
      const m = metal(160);
      if (cage === 0 || cage === 1) {
        for (let i = 5; i > 0; i--) ring(-i * depth * 0.85, dy * i, 163, ink, 10);
        ring(0, 0, 163, ink, 10);
        ring(0, 0, 163, m, 6);
        ticks(156, n * 12, 8, silk);
      } else if (cage === 2) {
        for (let i = 0; i < 4; i++) {
          ring(0, 0, 166, m, 9, (tau * i) / 4 + 0.11, (tau * (i + 1)) / 4 - 0.11);
          ring(0, 0, 166, alloy, 2, (tau * i) / 4 - 0.125, (tau * i) / 4 + 0.125);
          spindle(cos((tau * i) / 4) * 166, sin((tau * i) / 4) * 166, 6);
        }
      } else if (cage === 3) {
        disk(0, 0, 143, ramp(-120, -120, 100, 120, wash, ink, ink, wash), m, 6);
        ticks(140, 90, 9, alloy);
      } else {
        for (let i = 0; i < ribs; i++) {
          c.rotate(tau / ribs);
          bar(0, 0, 0, -157, 4);
          ball(0, -158, 6);
        }
      }
    }
    end();
    switch (family) {
      case 0: {
        const count = n + (k === 3 ? 5 : 0),
          R = 89 + reach * 39;
        const step = tau / count;
        shift(-4);
        move(0, 0, -a * 0.29);
        for (let i = 0; i < count; i++) {
          c.rotate(step);
          bar(0, -22, 0, -R, 6);
          spindle(0, -R, 6);
        }
        ring(0, 0, R, metal(R), 5);
        wheel(0, 0, 59, a * 0.8, 25);
        end();
        end();
        shift(5);
        move(0, 0, 0.34 * a);
        if (k === 2 || k === 4) {
          ring(0, 0, R + 21, ink, 9);
          ring(0, 0, R + 21, metal(R), 5);
          ring(0, 0, R - 7, metal(R), 4);
        }
        for (let i = 0; i < count; i++) {
          c.rotate(step);
          const phi = i * step,
            F = (i + trim) % 3 ? lacquer : alloy;
          const rise = sin(phase * 1.5 + phi * (trim + 1));
          bar(0, 0, 0, -(k <= 1 ? 65 : R), k === 2 ? 7 : 12);
          move(0, k < 2 ? -52 : -R);
          if (k === 0) {
            c.rotate(0.64 + 0.35 * rise);
            const l = R - 21,
              d = 22 * reach;
            c.beginPath();
            c.moveTo(0, 11);
            c.bezierCurveTo(-d, 7, -d * 1.5, -l * 0.54, 0, -l);
            c.bezierCurveTo(d * 0.7, -l * 0.83, d * 2, 8, 0, 11);
            c.fillStyle = ramp(-d, -l, d, 0, silk, F, F, ink);
            c.fill();
            c.strokeStyle = alloy;
            c.lineWidth = 2;
            c.stroke();
            shape([0, -l + 4, 4, -28, 0, 0, -4, -28], metal(l * 0.5));
            for (let j = 0; j < 4; j++) disk(-4, -l * (0.28 + 0.1 * j), 1.3, silk);
          } else if (k === 1) {
            c.rotate(-0.48 + 0.3 * rise);
            const q = 24 + 6 * rise;
            shape(
              [-7, 7, -q, -69, 12, -92, q, -78, q, -10],
              ramp(-q, -70, q, -56, ink, alloy, silk, F, wash),
              ink,
            );
            shape(
              [-q, -69, 12, -92, q, -78, 0, -65],
              ramp(-q, -66, q, -83, alloy, silk, ink),
              silk,
            );
            for (let j = 0; j < 4; j++) line(4 + j * 4, -58, 7 + j * 3, -14, ink, 0.8);
          } else if (k === 2) {
            c.rotate(0.23 * rise);
            const q = R * step * 0.32;
            shape(
              [-q, -21, q, -21, 0.74 * q, 9, -0.74 * q, 9],
              ramp(-q, 0, q, 0, ink, F, silk, F, ink),
              ink,
            );
            rect(-q - 2, -24, q * 2 + 4, 6, metal(q), 2);
            line(-q * 0.74, 8, 0.74 * q, 8, silk, 1.5);
          } else if (k === 3) {
            c.rotate(-0.25 + 0.09 * rise);
            const d = R * step * 0.87;
            shape(
              [0, -21, d, -6, d * 0.39, R - 61, -3, R - 23],
              ramp(0, -21, d, R - 70, F, ink, alloy, silk),
              alloy,
              1.2,
            );
            shape([0, -21, d, -6, -3, R - 23], ramp(0, -21, 0, R - 23, silk, F, F, ink), silk, 0.5);
            line(0, -21, -3, R - 22, ink, 4);
          } else {
            c.rotate(a * 1.6);
            bar(0, -22, 0, 22, 5);
            ball(0, -22, 10, F);
            ball(0, 22, 8);
            ring(0, 0, 29, metal(30), 2);
          }
          spindle(0, 0, 7, -a);
          end();
        }
        end();
        end();
        shift(13);
        wheel(0, 0, 35, a * 0.34, 18);
        disk(0, 0, 19, enamel(17), alloy, 2);
        spindle(0, 0, 12, a * 0.34);
        end();
        break;
      }
      case 1: {
        const D = 301 / n,
          driveR = min(22, D * 0.42),
          L = 75 * reach;
        // One crank plane per carriage. The piston height is the exact intersection
        // of its vertical slide with the connecting rod's circle.
        const crank = (i: number, q: number) => q + ((i * tau) / n) * (1 + trim);
        const lift = (angle: number) =>
          61 + driveR * sin(angle) - sqrt(L * L - (driveR * cos(angle)) ** 2);
        shift(-11);
        // Each carriage type has its own upper casing, from the curved paper drum
        // to the tapered casting of the chime board.
        const top = [-130, -40, -113, -42, -142][k - 5],
          height = 145 - top;
        for (let z = 11; z > 0; z--) rect(-156 - depth * z, top + dy * z, 312, height, ink, 11);
        rect(-156, top, 312, height, ramp(-165, 0, 165, 0, ink, wash, ink), 11);

        rect(-148, top + 8, 296, height - 22, ramp(-140, -100, 140, 100, wash, ink, ink, wash), 7);
        if (k === 6 || k === 8) {
          bar(-147, top, 147, top, 9);
          if (k === 8) {
            for (let j = 0; j < n; j++) {
              const X = D * (j - (n - 1) / 2);
              const L = 42 + 39 * cos(((j + 0.5) / n) * PI * 2 + trim);
              rect(X - 8, -101 - L, 16, L + 60, ramp(X - 8, 0, X + 8, 0, ink, silk, alloy, ink), 4);
              rect(X - 8, -94 - L, 16, 6, ink, 2);
            }
          } else {
            ring(0, top, 125, metal(125), 6, PI, tau);
            for (let i = 0; i < ribs; i++) {
              const q = PI * (1 + (i + 0.5) / ribs);
              ball(cos(q) * 125, top + 125 * sin(q), 7, lacquer);
            }
          }
        }
        if (k === 9) {
          bar(-148, -140, 148, -140, 10);
          for (let i = 0; i < n; i++) {
            const X = D * (i - (n - 1) / 2);
            rect(X - D * 0.4, -131, D * 0.8, 15, metal(80), 2);
          }
        }
        for (const u of [-1, 1]) {
          bar(153 * u, top, 153 * u, 161, 14);
          spindle(153 * u, top, 11);
        }
        for (let j = 0; j <= n; j++) bar(D * (j - n / 2), top + 13, D * (j - n / 2), 132, 4);
        for (let i = 0; i < n; i++) {
          const X = D * (i - (n - 1) / 2);
          rect(X - D * 0.42, top + 17, D * 0.84, 24 - top, black, 5);
          for (let j = 0; j < (6 - top) / 6; j++)
            rect(X - D * 0.39, top + 22 + j * 6, j % 5 ? 3 : 6, 1, alloy);
          if (k === 7) {
            const Q = -116 - 15 * cos(i * PI * 0.5 + trim);
            rect(
              X - D * 0.32,
              Q,
              D * 0.64,
              47,
              ramp(X - D * 0.32, 0, X + D * 0.32, 0, ink, alloy, silk, wash, ink),
              5,
            );
            for (let b = 0; b < 4; b++) rect(X - D * 0.32, Q + b * 6, D * 0.64, 3, ink);
          }
        }
        end();
        if (k === 5) {
          shift(-3);
          rect(-148, -154, 296, 110, ramp(0, -154, 0, -44, alloy, silk, silk, alloy), 5);
          for (let j = 0; j < 8; j++)
            line(-145, -145 + j * 12, 145, -145 + j * 12, ink + "40", 0.7);
          for (const sign of [-1, 1]) bar(150 * sign, -155, 150 * sign, -41, 11);
          end();
        }
        shift(0);
        bar(-166, 61, 166, 61, 11);
        for (let i = 0; i < n; i++) {
          const X = D * (i - (n - 1) / 2),
            g = crank(i, a * 2.1);
          disk(X, 61, driveR + 1, metal(driveR), ink, 1);
          disk(X, 61, driveR * 0.83, ink);
          ring(X, 61, driveR * 0.49, lacquer, driveR * 0.6, g + 2, g + 4);
          spindle(X, 61, 5, g);
        }
        end();
        shift(6);
        for (let i = 0; i < n; i++) {
          const X = D * (i - (n - 1) / 2),
            g = crank(i, a * 2.1),
            Y = lift(g),
            P = driveR * cos(g) + X,
            Q = 61 + driveR * sin(g);
          const r = D * (k === 6 ? 0.255 : 0.36);
          bar(P, Q, X, Y, 8);
          bar(X, Y, X, Y - 63, 6);
          spindle(P, Q, 4, g);
          rect(X - r * 0.8, Y - 13, r * 1.6, 21, metal(r * 2), 3);
          spindle(X, Y, 6);
          move(X, Y - 63);
          const coat = ramp(-r, 0, r, 0, ink, alloy, silk, lacquer, ink);
          if (k === 5) {
            shape([-6, 16, -5, -12, 0, -30, 5, -12, 6, 16], coat, alloy);
            disk(0, -31, 3, lacquer);
          } else if (k === 6) {
            for (const j of [-1, 1]) {
              move(0, 0, j * 0.43 * sin(g + 0.27));
              shape([0, -5, r * 1.1 * j, -19, r * j, 0, 0, 6], coat, silk, 0.6);
              line(0, 0, r * j, -16, ink, 1.2);
              end();
            }
            spindle(0, 0, 5);
          } else if (k === 7) {
            rect(-r, -32, r * 2, 56, coat, 3);
            for (const j of [-30, -25, 16, 20]) rect(-r, j, r * 2, 2, ink, 1);
            rect(-r * 0.8, 7, r * 1.6, 3, silk, 1);
          } else if (k === 8) {
            c.beginPath();
            c.moveTo(-5, 24);
            c.quadraticCurveTo(-6, -14, -r, -19);
            c.lineTo(r, -19);
            c.quadraticCurveTo(6, -14, 5, 24);
            c.fillStyle = coat;
            c.fill();
            disk(0, -19, r, ink, silk, 2, r * (0.29 + 0.11 * cos(g)));
            disk(0, -19, r * 0.53, lacquer, undefined, 0, 2);
          } else {
            rect(-r, -20, 2 * r, 39, coat, 4);
            rect(-r + 2, -18, 2 * r - 4, 32, ink, 2);
            shape([0, -16, r * 0.73, -3, 0, 12, -r * 0.73, -3], enamel(15), silk);
          }
          end();
        }
        end();
        shift(12);
        bar(-150, 104, 150, 104, 9);
        bar(-150, 134, 150, 134, 8);
        for (let i = 0; i < ribs; i++) {
          const X = 265 * ((i + 0.5) / ribs - 0.5);
          wheel(X, 119, 12, a * (i % 2 ? 1 : -1), 12, i % 2 ? lacquer : alloy);
        }
        if (k === 5) {
          c.beginPath();
          for (let i = 0; i <= 150; i++)
            c.lineTo(D * ((i / 150) * n - n / 2), lift(crank((i / 150) * n - 0.5, a * 2.1)) - 94);
          c.strokeStyle = lacquer;
          c.lineWidth = 2.1;
          c.stroke();
        }
        end();
        break;
      }
      case 2: {
        if (k === 10) {
          shift(-3);
          for (let i = 0; i < n; i++) {
            const R = 47 + (i * 98) / (n - 1);
            ring(0, 0, R, i % 2 ? alloy : silk, 1.25);
            move(0, 0, a * (1.88 - (i / n) * 1.52) + i * 2.4);
            line(0, 0, R, 0, alloy, 2);
            move(R, 0, -a * 3);
            if (i % 2) {
              ring(0, 0, 18, metal(18), 2);
              ball(18, 0, 4);
            }
            ball(0, 0, 7 + (i % 3) * 4, i % 2 ? lacquer : silk);
            end();
            end();
          }
          end();
          shift(9);
          ball(0, 0, 39, lacquer);
          ring(0, 0, 44, metal(44), 4);
          end();
        } else if (k === 11) {
          const count = 3 + trim;
          // Equal tooth pitch. With the central gear fixed, carrier rotation
          // advances each planet by 1 + Zsun/Zplanet in the world frame.
          const Z = 8 * count,
            R = (138 * Z) / (Z + 32),
            r = (138 * 16) / (Z + 32);
          shift(-4);
          for (let i = 0; i < count; i++) {
            const b = 0.52 * a + (i * tau) / count;
            bar(0, 0, (R + r) * cos(b), (R + r) * sin(b), 13);
          }
          end();
          shift(6);
          wheel(0, 0, R, 0, Z);
          for (let i = 0; i < count; i++) {
            const b = 0.52 * a + (i * tau) / count;
            wheel((R + r) * cos(b), (R + r) * sin(b), r, b * (1 + Z / 16) + PI / 16, 16, lacquer);
          }
          end();
        } else if (k === 12) {
          for (let half = 0; half <= 1; half++) {
            if (half === 1) ball(0, 0, 36, lacquer);
            for (let i = 0; i < ribs; i++) {
              const g = a * 0.93 + (i * PI) / ribs,
                R = 72 + (76 * i) / ribs;
              move(depth * (i - ribs * 0.5) * 3, 0, g * 0.53 + (i * PI) / ribs);
              c.scale(1, 0.56 + 0.46 * cos(g * 2));
              ring(0, 0, R, ink, 10, half * PI, (half + 1) * PI);
              ring(0, 0, R, metal(R, i % 3 ? alloy : lacquer), 7, half * PI, (half + 1) * PI);
              ball(R * cos(half * PI), 0, 6);
              end();
            }
          }
        } else if (k === 13) {
          const count = n - 1,
            r = min(45, 260 / count);
          shift(3);
          for (let i = 0; i < count; i++) {
            move(0, 0, a * 0.56 + (i * tau) / count);
            bar(0, 0, 100, 0, 12);
            move(104, 0, -a * 2 + i);
            ring(0, 0, r, metal(r), 3);
            for (let j = 0; j < ribs; j++) {
              c.rotate(tau / ribs);
              shape(
                [0, 0, -0.36 * r, -0.68 * r, 0, -r, 0.2 * r, -0.39 * r],
                j % 2 ? metal(r) : enamel(r),
                ink,
                0.8,
              );
            }
            spindle(0, 0, 7);
            end();
            end();
          }
          wheel(0, 0, 41, -a, 20);
          end();
        } else {
          const q = (n - 2) / 2,
            L = 75 * reach,
            R = 143 - L,
            g = a * 0.82;
          shift(-2);
          for (let j = 0; j < 3; j++) {
            c.beginPath();
            for (let i = 0; i < 340; i++) {
              const b = g - (i * 2 * tau) / 340;
              c.lineTo(
                L * cos(b) + (R - j * 5) * cos(-b * q),
                L * sin(b) + (R - j * 5) * sin(-b * q),
              );
            }
            c.strokeStyle = [lacquer, silk, alloy][j];
            c.lineWidth = j ? 1.2 : 3;
            c.stroke();
          }
          end();
          const X = L * cos(g),
            Y = L * sin(g),
            U = X + R * cos(-g * q),
            V = Y + R * sin(-g * q);
          shift(6);
          wheel(0, 0, 49, g, 18);
          bar(0, 0, X, Y, 13);
          spindle(0, 0, 12, g);
          end();
          shift(13);
          bar(X, Y, U, V, 10);
          spindle(X, Y, 11, -g * q);
          ball(U, V, 10, lacquer);
          end();
        }
        break;
      }
      case 3: {
        // Beetle chassis, flight muscle gears and antennae behind the wing hinge.
        shift(-4);
        for (const sign of [-1, 1]) {
          c.save();
          c.scale(sign, 1);
          for (let j = 0; j < 3; j++) {
            const bend = 9 * sin(a * 2.2 + j),
              V = j * 39 - 54;
            bar(14, V, 43, V + bend, 5);
            bar(43, V + bend, 58 + 3 * j, V + 36 + bend, 3);
            spindle(43, V + bend, 4);
          }
          c.beginPath();
          c.moveTo(6, -73);
          c.bezierCurveTo(13, -119, 56, -111, 45, -144 + 10 * sin(a));
          c.lineWidth = 2.2;
          c.strokeStyle = alloy;
          c.stroke();
          ball(45, -144 + 10 * sin(a), 5, lacquer);
          end();
        }
        const len = k === 18 ? 13 : 9;
        for (let i = len; i >= 0; i--) {
          const R = (k === 18 ? 13 : 24) - i * 0.9;
          disk(0, i * 11, R, metal(R), ink, 1, R * 0.82);
          disk(0, i * 11, R * 0.72, enamel(R), ink, 1, R * 0.65);
        }
        wheel(0, -40, 28, a, 22);
        end();
        for (const sign of [-1, 1]) {
          for (let layer = 0; layer < 2; layer++) {
            const beat = phase * (1.85 + (k - 15) * 0.24) + layer * 1.7;
            const open = 0.74 + 0.25 * sin(beat);
            shift(1 + layer * 6);
            c.scale(sign, 1);
            const angle =
              [0.87, 0.55, 0.42, 1.14, 0.95][k - 15] -
              (layer ? 1.19 : 0) +
              (0.16 + ecc * 0.08) * sin(beat - 0.5);
            move(13, layer ? -37 : -10, angle);
            c.scale([0.93, 0.94, 1.06, 0.98, 1][k - 15] * reach, open);
            // Each wing has its own outline and enamel inlays.
            c.beginPath();
            c.moveTo(0, -5);
            if (k === 15) {
              if (layer) {
                c.bezierCurveTo(61, -71, 148, -96, 158, -41);
                c.quadraticCurveTo(109, 38, 0, 11);
              } else {
                c.bezierCurveTo(90, -46, 116, 29, 77, 56);
                c.quadraticCurveTo(41, 88, 28, 153);
                c.bezierCurveTo(24, 73, 43, 57, 0, 3);
              }
            } else if (k === 16) {
              c.bezierCurveTo(83, -51, 151, -30, 164, 21);
              c.bezierCurveTo(145, 45, 43, 43, 0, 9);
            } else if (k === 17) {
              c.bezierCurveTo(71, -23, 174, -12, 166, 24);
              c.bezierCurveTo(160, 48, 81, 51, 0, 6);
            } else if (k === 18) {
              c.bezierCurveTo(72, -32, 165, -21, 167, 3);
              c.bezierCurveTo(137, 32, 53, 18, 0, 5);
            } else if (layer) {
              c.bezierCurveTo(59, -47, 137, -82, 158, -53);
              c.quadraticCurveTo(165, -37, 149, -21);
              c.quadraticCurveTo(157, -4, 135, 2);
              c.quadraticCurveTo(143, 20, 117, 18);
              c.quadraticCurveTo(82, 44, 0, 7);
            } else {
              c.bezierCurveTo(64, -49, 128, -27, 103, 17);
              c.quadraticCurveTo(103, 57, 78, 51);
              c.quadraticCurveTo(56, 70, 39, 43);
              c.quadraticCurveTo(19, 43, 0, 0);
            }
            c.closePath();
            const sheen = 12 * sin(beat);
            c.fillStyle = ramp(
              0,
              -30 + sheen,
              135,
              30 + sheen,
              ink,
              layer ? lacquer : alloy,
              wash,
              silk,
              wash,
              ink,
            );
            c.globalAlpha = k === 17 || k === 18 ? 0.78 : 1;
            c.fill();
            c.globalAlpha = 1;
            c.strokeStyle = ink;
            c.lineWidth = 6;
            c.stroke();
            c.strokeStyle = alloy;
            c.lineWidth = 3;
            c.stroke();
            c.save();
            c.clip();
            for (let i = 0; i <= n; i++) {
              const V = 142 * (i / n - 0.5);
              line(0, 0, 160, V, silk, 0.85);
              if (k === 17 || k === 18) {
                for (let j = 3; j <= 8; j++)
                  line(j * 18, V * j * 0.112, j * 18 - 7, V * j * 0.112 + 10, ink, 0.8);
              }
            }
            if (k === 15 && !layer) line(48, 34, 28, 144, silk, 2);
            else line(0, 0, 161, 0, ink, 3);
            if (k === 19 || k === 15 || k === 16) {
              const X = layer ? 108 : 74,
                Y = layer && k !== 16 ? -20 : 11;
              disk(X, Y, 17, ink, silk, 1.5);
              ring(X, Y, 14, alloy, 2);
              ball(X, Y, 10, lacquer);
              for (let j = 0; j < 5; j++) disk(X - 24 - j * 9, Y + 3 - j, 2.6, silk);
            }
            if (k === 16) for (let j = 0; j < ribs; j++) disk(j * 16 + 31, -10, 4, ink, alloy);
            end();
            end();
            end();
          }
        }
        shift(15);
        disk(0, -75, 23, metal(22), ink, 2, 18);
        for (const j of [-1, 1]) ball(j * 15, -78, 7, lacquer);
        disk(0, -34, 25, metal(28), ink, 2, 31);
        wheel(0, -31, 19, -a * 1.4, 15, lacquer);
        for (const j of [-1, 1]) {
          spindle(j * 20, -41, 6, a);
          spindle(j * 18, -12, 5, -a);
        }
        end();
        break;
      }
      case 4: {
        const beat = sin(2.47 * phase);
        const bell = (R: number) => {
          const m = ramp(-R, 0, R, 0, ink, alloy, silk, alloy, ink, alloy);
          c.beginPath();
          c.moveTo(-R, 0);
          c.bezierCurveTo(-0.53 * R, -0.3 * R, -0.9 * R, -1.6 * R, 0, -1.61 * R);
          c.bezierCurveTo(0.9 * R, -1.6 * R, 0.53 * R, -0.3 * R, R, 0);
          c.fillStyle = m;
          c.fill();
          disk(0, 0, R, ink, alloy, 1.6, R * 0.28);
          line(0, -4, 3 * sin(a * 3), 4, silk, 2);
          ball(3 * sin(a * 3), 4, 0.25 * R, lacquer);
        };
        shift(-9);
        if (k === 20 || k === 21) {
          bar(-92, 159, -71, 91, 8);
          bar(92, 159, 71, 91, 8);
          bar(0, -60, 0, 113, 13);
          bar(-117, -60, 117, -60, 8);

          ring(0, -20, 135, metal(140), 7);
          move(0, -20);
          ticks(128, 80, 14, B);
          end();
        } else if (k === 22) {
          shape(
            [-127, 160, -34, -126, 34, -126, 127, 160],
            ramp(-130, 0, 120, 0, ink, wash, ink),
            alloy,
            5,
          );
          shape([-101, 144, -24, -116, 24, -116, 101, 144], ink, alloy, 1);
          for (let i = 0; i < 22; i++) {
            const Y = 113 - i * 10;
            line(-23 - Y * 0.06, Y, 23 + Y * 0.06, Y, i % 5 ? alloy : silk, i % 5 ? 1 : 2);
          }
        } else {
          for (const j of [-1, 1]) bar(161 * j, -135, 161 * j, 157, 10);
          bar(-161, -134, 161, -134, 10);
          bar(-160, -115, 160, -115, 6);
          for (const sign of [-1, 1]) {
            spindle(sign * 161, -133, 9);
            bar(sign * 161, -70, sign * 99, -134, 6);
            spindle(sign * 161, 155, 10);
          }
        }
        end();
        if (k === 20) {
          shift(-1);
          wheel(0, -60, 68, -a * 0.5, 28);
          wheel(93, -60, 25, a * 1.36 + PI / 10, 10, lacquer);
          end();
          shift(9);
          move(0, -61, 0.64 * beat);
          bar(0, -41, 0, 170, 11);
          spindle(0, 0, 16, a);
          disk(0, 165, 39, metal(39), ink, 2);
          disk(0, 165, 31, enamel(28), alloy, 2);
          spindle(0, 165, 13, -a);
          end();
          end();
        } else if (k === 21) {
          shift(0);
          bar(0, 151, 0, -42, 14);
          const angle = beat * 0.42;
          const D = 113 * cos(angle),
            Y = 113 * sin(angle);
          bar(-D, -42 - Y, D, -42 + Y, 11);
          for (const j of [-1, 1]) {
            move(j * D, -42 + j * Y, -0.17 * sin(phase * 2.47 - 0.4));
            spindle(0, 0, 8, a);
            for (const sign of [-1, 1]) line(0, 0, sign * 39, 121, alloy, 2);
            disk(0, 122, 41, ink, silk, 2, 10);
            ball(0, 105, 21, j > 0 ? lacquer : alloy);
            c.beginPath();
            c.arc(0, 122, 41, 0, PI);
            c.fillStyle = ramp(-41, 122, 41, 122, ink, alloy, silk, alloy, ink);
            c.fill();
            disk(0, 122, 41, ramp(-41, 0, 41, 0, ink, alloy, silk, alloy, ink), ink, 1, 5);
            end();
          }
          wheel(0, -42, 32, angle, 18);
          end();
        } else if (k === 22) {
          shift(5);
          move(0, 98, 0.43 * beat);
          bar(0, 27, 0, -230, 9);
          rect(-17, -171 + 28 * cos(phase), 34, 41, metal(20), 4);
          spindle(0, -150 + 28 * cos(phase), 8);
          ball(0, -228, 9, lacquer);
          end();
          wheel(0, 98, 43, a, 20);
          end();
        } else {
          const D = 283 / n;
          for (let i = 0; i < n; i++) {
            const X = (i - (n - 1) / 2) * D;
            const L = k === 23 ? 146 + 62 * cos(i * 0.71 + trim) : 222 - (69 * i) / n;
            const swing =
              (k === 23 ? 0.14 : 0.32) *
              sin(phase * 2.6 * sqrt(200 / L) + i * (k === 23 ? 0.7 : 0.27));
            shift(4 + 4 * (i % 2));
            line(X - depth * (13 + 4 * (i % 2)), -121 + dy * (13 + 4 * (i % 2)), X, -121, alloy, 4);
            move(X, -121, swing);
            bar(0, 0, 0, L, 3);
            spindle(0, 0, 6);
            move(0, L);
            if (k === 23) bell(D * 0.44);
            else {
              ball(0, 0, D * 0.43, (i + trim) % 3 === 0 ? alloy : lacquer);
              ring(0, 0, D * 0.52, silk, 1);
            }
            end();
            end();
            end();
          }
        }
        break;
      }
    }
  };
  const frame = (X: number, Y: number, Z: number, rotation: number, delay = 0) => {
    move(X, Y, rotation);
    c.scale(Z, Z);
    const focusX = mode === 3 ? [65, 28, 62, 59, 34][family] * side + 36 * (2 * u - 1) : 0;
    const focusY =
      mode === 1 ? [0, 43, 0, -40, -40][family] : mode === 3 ? [0, -76, 0, -18, 43][family] : 0;
    c.translate(-focusX + px * 31, -focusY + py * 27);
    c.transform(max(0.4, cos(yaw)), dy * sin(yaw), 0, 1 - (dy * dy) / 2, 0, 0);
    artwork(delay);
    end();
  };
  if (mode === 4) {
    const horizontal = w > h;
    const d = min(max(w, h) * 0.32, size * 0.79);
    for (const i of [-1, 1])
      frame(
        centerX + (horizontal ? d * i : 0),
        centerY + (horizontal ? 0 : d * i),
        S * radius * 0.72,
        i * 0.16 + sin(t * 0.44) * 0.1,
        i * 1.63,
      );
    frame(centerX, centerY, S * radius * 1.08, sin(t * 0.44) * 0.08);
  } else {
    frame(
      centerX,
      centerY,
      S * radius,
      mode === 3
        ? 0.42 * side + 0.18 * sin(t * 0.46)
        : mode === 1
          ? 0.23 * side
          : 0.034 * sin(t * 0.39),
    );
  }
  end();
};
