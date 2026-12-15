import type { Draw } from "../spec";
const { cos, sin, PI, hypot } = Math,
  T = PI * 2;
const wave = (v: number) => sin(v) * 0.5 + 0.5;
const hash = (v: number) => {
  const k = sin(v * 73.253 + 135) * 1739.911;
  return k - Math.floor(k);
};
export const draw: Draw = (c, w, h, p, s, u, x, y, q) => {
  const [dark, shadow, mid, bright, light, accent] = p.colors,
    A = p.animal,
    B = s.region,
    G = p.gait,
    L = p.frame,
    N = p.shape;
  const d = Math.min(w, h),
    t = u * T * s.wind * s.lens,
    r = (i: number) => hash(i + p.seed * 0.0913 + s.seed * 0.03);
  const mx = (x - 0.5) * d,
    my = (y - 0.5) * d,
    k = s.kind;
  const shape = (f: string | CanvasGradient) => {
    c.fillStyle = f;
    c.fill();
  };
  const line = (color: string, size: number) => {
    c.lineWidth = size;
    c.strokeStyle = color;
    c.stroke();
  };
  const oval = (
    f: string | CanvasGradient,
    cx: number,
    cy: number,
    a: number,
    b = a,
    angle = 0,
  ) => {
    c.beginPath();
    c.ellipse(cx, cy, a, b, angle, 0, T);
    shape(f);
  };
  const rod = (f: string, width: number, X: number, Y: number, X2: number, Y2: number) => {
    c.beginPath();
    c.moveTo(X, Y);
    c.lineTo(X2, Y2);
    line(f, width);
  };
  const leaf = (base: string, a: number, b: number, tip: number) => {
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(a * 0.45, b, a, b * 0.6 + tip, a, tip);
    c.bezierCurveTo(a * 0.81, -b * 0.8 + tip, a * 0.35, -b * 0.5, 0, 0);
    shape(base);
  };
  const grad = c.createLinearGradient(0, h * 0.1, w * 0.33, h);
  grad.addColorStop(0, dark);
  grad.addColorStop(0.6, shadow);
  grad.addColorStop(1, k === 4 ? mid : dark);
  c.fillStyle = grad;
  c.fillRect(0, 0, w, h);
  c.lineCap = "round";
  const px = w * (0.22 + 0.55 * r(53)) + mx * 0.12,
    py = h * (0.25 + 0.45 * r(14)) + my * 0.12;
  const sun = c.createRadialGradient(px, py, 0, px, py, d * 0.67);
  sun.addColorStop(0, bright + "75");
  sun.addColorStop(1, mid + "00");
  oval(sun, px, py, d * 0.67);
  c.save();
  c.translate(w * 0.5, h * 0.5);
  c.rotate((L - 2) * 0.11 + 0.03 * sin(t));
  c.translate(-w * 0.5 + mx * 0.08, -h * 0.5 + my * 0.07);
  const amount = k === 1 ? 16 : 34;
  for (let i = 0; i < amount; i++) {
    const X = w * (-0.17 + 1.34 * r(i * 9)),
      Y = h * (-0.14 + 1.28 * r(i * 9 + 1)),
      size = d * (0.05 + r(i * 9 + 2) * 0.22),
      a = t * 0.36 + T * r(i * 9 + 3);
    const f = [mid, shadow, light, mid, bright][i % 5];
    c.save();
    c.globalAlpha = 0.11 + 0.34 * r(i + 5);
    switch (B) {
      case 0: {
        const H = ((i / amount) * 1.5 - 0.25) * h;
        c.beginPath();
        for (let j = -9; j < 47; j++) {
          const z = j / 38;
          c.lineTo(
            z * w,
            H +
              d *
                (0.04 * sin(z * 7 + i * 0.34 + t) +
                  0.09 * sin(z * 4 + t * 0.5) +
                  0.07 * cos(z * 16 - i * 0.05 + a * 0.2)),
          );
        }
        line(f, d * (i % 3 ? 0.002 : 0.016));
        break;
      }
      case 1: {
        c.translate(X, h * 1.21);
        c.rotate(0.23 * sin(a));
        for (let j = 0; j < 11; j++) {
          c.translate(0, -Y * 0.087);
          c.rotate(0.035 * sin(a + j * 0.2));
          rod(f, 0.003 * d, 0, 0, 0, Y * 0.09);
          c.save();
          c.scale(j % 2 ? -1 : 1, 1);
          leaf(f, size * 0.48, size * 0.139, -size * 0.21);
          c.restore();
        }
        break;
      }
      case 2: {
        c.translate(X, Y);
        c.rotate(0.34 + t * 0.07);
        c.beginPath();
        c.moveTo(-size, 0);
        c.lineTo(-0.3 * size, -0.11 * size);
        c.lineTo(size, 0);
        c.lineTo(size * 0.2, size * 0.37);
        shape(f);
        rod(light, 0.0015 * d, -size, 0, size, 0);
        break;
      }
      case 3: {
        c.translate(X, Y);
        c.rotate(a);
        for (let j = 0; j < N; j++) {
          c.rotate(T / N);
          oval(f, size * 0.28, 0, size * 0.33, size * 0.09 * wave(a));
        }
        oval(light, 0, 0, 0.009 * d);
        break;
      }
      case 4: {
        c.beginPath();
        for (let j = -8; j < 42; j++) {
          const z = j / 32;
          c.lineTo(
            z * w,
            h * ((i / amount) * 1.4 - 0.15) +
              d *
                (0.04 * sin(z * 9 + i * 0.2 + t) +
                  0.11 * cos(z * 6 + t * 0.16) +
                  0.008 * r(j * 13 + i)),
          );
        }
        c.lineTo(w * 1.35, 1.5 * h);
        c.lineTo(-w * 0.25, h * 1.4);
        c.globalAlpha = 0.85;
        shape(i % 4 === 0 ? mid : i % 2 ? shadow : dark);
        line(f, d * 0.0016);
        break;
      }
      case 5: {
        c.translate(X, Y + d * 0.027 * sin(a));
        oval(f, 0, 0, size * 0.6, size * 0.154);
        oval(dark, 0, -size * 0.025, size * 0.61, size * 0.145);
        oval(mid, 0, -size * 0.07, size * 0.47, size * 0.096);
        rod(light, d * 0.001, 0, 0, 0, -size * 0.5);
        oval(bright, 0, -size * 0.5, d * 0.006);
        break;
      }
      case 6: {
        c.translate(X, Y);
        c.rotate(a * 0.2);
        c.beginPath();
        for (let j = 0; j < 7; j++) {
          const m = (j * T) / 7,
            b = size * (0.43 + 0.47 * r(j + i));
          c.lineTo(b * cos(m), b * sin(m));
        }
        c.closePath();
        shape(i % 2 ? dark : f);
        line(mid, d * 0.006);
        break;
      }
      case 7: {
        c.beginPath();
        c.moveTo(X, -h * 0.24);
        c.bezierCurveTo(X + size * cos(a), h * 0.7, w - X + size * sin(a), h * 0.3, w - X, 1.3 * h);
        line(f, i % 4 ? d * 0.002 : size * 0.15);
        break;
      }
      case 8: {
        for (let j = 0; j < 4; j++) {
          const R = size * (0.12 + j * 0.2 + 0.07 * sin(a - j * 0.8));
          c.beginPath();
          c.ellipse(X, Y, R, R * 0.6, 0, 0, T);
          line(f, d * 0.0017);
        }
        break;
      }
      default: {
        c.translate(X, Y);
        c.rotate(a);
        for (let j = 0; j < 7; j++) {
          c.rotate(0.29);
          leaf(f, size * (0.65 + 0.3 * sin(j * 0.53)), size * 0.118, -size * 0.26);
        }
      }
    }
    c.restore();
  }
  c.restore();
  // Anatomy is drawn at local scale with a forward axis along the positive x direction.
  const life = (X: number, Y: number, size: number, angle: number, id: number) => {
    const a = t * (p.speed * 3 + id * 0.03) + id * 0.68,
      beat = wave(a),
      F = id % 3 === 0 ? bright : accent;
    c.save();
    c.translate(X, Y);
    c.rotate(angle);
    c.scale(size, size);
    c.lineWidth = 0.02;
    const eye = (X: number, Y: number) => {
      oval(light, X, Y, 0.081);
      oval(dark, X + 0.018, Y, 0.049);
      oval(light, X + 0.032, Y - 0.021, 0.013);
    };
    const spokes = (count: number, fn: (j: number) => void) => {
      for (let j = 0; j < count; j++) {
        c.save();
        c.rotate((T * j) / count);
        fn(j);
        c.restore();
      }
    };
    const halves = (fn: () => void) => {
      c.save();
      fn();
      c.restore();
      c.save();
      c.scale(1, -1);
      fn();
      c.restore();
    };
    switch (k === 3 && id % 3 === 1 ? p.companion : A) {
      case 0:
        halves(() => {
          c.scale(1, 0.4 + 0.6 * beat);
          oval(F, 0.15, 0.58, 0.64, 0.365, 1);
          oval(bright, -0.33, 0.4, 0.39, 0.344, 1.1);
          oval(dark, 0.29, 0.804, 0.224, 0.17, 1);
          oval(light, 0.29, 0.804, 0.096);
          for (let j = 0; j < 6; j++)
            rod(shadow, 0.014, -0.1, 0, 0.02 + j * 0.118, 0.93 - j * 0.061);
          oval(dark, -0.45, 0.59, 0.096);
          oval(light, -0.45, 0.59, 0.038);
          rod(light, 0.017, 0.28, 0, 0.69, 0.21);
          oval(bright, 0.69, 0.21, 0.042);
        });
        oval(dark, 0, 0, 0.56, 0.087);
        oval(mid, 0.08, 0, 0.27, 0.062);
        break;
      case 1:
        for (let j = 0; j < N + 3; j++) {
          c.beginPath();
          for (let z = 0; z <= 16; z++)
            c.lineTo(
              0.15 - z * 0.098,
              (j / (N + 2) - 0.5) * 0.92 + (0.15 * sin(z * 0.46 - a + j * 0.3) * z) / 16,
            );
          line(j % 3 ? light : F, j % 3 ? 0.013 : 0.046);
        }
        c.beginPath();
        c.arc(0, 0, 0.65, -PI / 2, PI / 2);
        shape(bright);
        oval(F, 0, 0, 0.21, 0.65);
        oval(shadow, -0.03, 0, 0.135, 0.56);
        for (let i = -2; i <= 2; i++) oval(light, 0.34, i * 0.17, 0.16, 0.038, i * 0.16);
        break;
      case 2:
        c.save();
        c.translate(-0.56, 0);
        c.rotate(0.34 * sin(a));
        halves(() => leaf(F, -0.65, 0.43, 0.45));
        c.restore();
        oval(F, 0, 0, 0.86, 0.33);
        oval(bright, 0.06, -0.08, 0.74, 0.231);
        for (let j = 0; j < 6; j++) oval(dark, -0.45 + 0.135 * j, -0.066, 0.032, 0.172, 0.4);
        leaf(mid, -0.4, 0.19, 0.38);
        eye(0.54, -0.05);
        break;
      case 3:
        rod(light, 0.022, -0.86, 0, 0.14, 0.06 * sin(a));
        oval(F, -0.75, 0, 0.236, 0.107);
        for (let j = -10; j <= 10; j++) {
          const v = j * 0.117 + 0.14 * sin(a);
          rod(light, 0.012, 0.1, 0, 0.12 + 0.68 * cos(v), 0.71 * sin(v));
          oval(light, 0.12 + 0.68 * cos(v), 0.71 * sin(v), 0.048);
        }
        oval(bright, 0.11, 0, 0.088);
        break;
      case 4:
        halves(() => {
          leaf(F, 0.05, 0.45, 1.15);
          c.rotate(0.15 + 0.63 * beat);
          leaf(light, -0.47, 0.32, 1.12);
          leaf(mid, -0.92, 0.17, 0.23);
        });
        oval(dark, 0, 0, 0.61, 0.19);
        oval(bright, 0.42, 0, 0.245, 0.211);
        leaf(bright, 0.9, 0.075, 0);
        eye(0.46, -0.065);
        break;
      case 5:
        c.rotate(0.15 * a);
        spokes(N * 3, (j) => {
          const z = 0.74 + 0.19 * sin(j * 2.4 + a);
          rod(light, 0.015, 0.2, 0, z, 0);
          oval(j % 2 ? F : bright, z, 0, 0.053);
        });
        oval(mid, 0, 0, 0.59);
        spokes(N, () => oval(light, 0.32, 0, 0.22, 0.078));
        oval(dark, 0, 0, 0.275);
        oval(F, 0, 0, 0.136 + 0.05 * beat);
        break;
      case 6:
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(-0.66, 0.4 * sin(a), -1.5, 0.19 * cos(a));
        line(light, 0.03);
        halves(() => {
          c.scale(1, 0.61 + 0.36 * beat);
          leaf(mid, -0.22, 0.91, 1.27);
          leaf(light, -0.22, 0.54, 1.23);
          leaf(F, -0.13, 0.36, 1);
          oval(bright, 0.37, 0.17, 0.254, 0.171);
          eye(0.38, 0.22);
        });
        oval(bright, 0.02, 0, 0.58, 0.22);
        break;
      case 7:
        c.rotate(a * 0.18);
        spokes(N + 4, (j) => {
          const z = sin(a + j * 0.77);
          c.beginPath();
          c.moveTo(0, 0);
          c.bezierCurveTo(0.53, 0.05, 0.41, 0.62 + z * 0.2, 0.97, 0.24 * z);
          line(j % 3 ? bright : accent, 0.09);
          oval(light, 0.97, 0.24 * z, 0.065);
        });
        oval(shadow, 0, 0, 0.31);
        oval(light, 0, 0, 0.234);
        spokes(N, () => oval(dark, 0.124, 0, 0.032));
        break;
      case 8:
        halves(() => {
          for (let i = -1; i <= 1; i++) {
            const v = 0.33 * i + 0.12 * sin(a + 3 * i);
            rod(light, 0.04, i * 0.26, 0.1, v, 0.58);
            rod(light, 0.035, v, 0.58, v - 0.23, 0.76);
          }
          rod(light, 0.015, 0.6, 0, 1, 0.38);
        });
        oval(dark, 0.45, 0, 0.374, 0.37);
        oval(F, -0.14, 0, 0.69, 0.496);
        rod(dark, 0.042, -0.83, 0, 0.39, 0);
        halves(() => {
          for (let j = -1; j <= 1; j++) oval(shadow, -0.16 + 0.33 * j, 0.24, 0.091);
          eye(0.57, 0.14);
        });
        break;
      default:
        c.rotate(a * 0.11);
        spokes(N * 2, (j) => {
          c.scale(0.82 + 0.16 * sin(j + a), 1);
          leaf(j % 2 ? F : bright, 1.11, 0.19, 0.14);
        });
        spokes(N, () => oval(light, 0.41, 0, 0.325, 0.13, 0.28));
        oval(shadow, 0, 0, 0.295);
        spokes(N * 2, () => oval(bright, 0.21, 0, 0.033));
        oval(F, 0, 0, 0.115);
    }
    c.restore();
  };

  // A field lens, diptych, or stroboscopic study of the same animal.
  if (k === 1) {
    c.save();
    if (s.view === 1 || s.view === 3) {
      for (const dir of [-1, 1]) {
        const dx = w * 0.5 + dir * (w > h ? w * 0.32 : 0),
          dy = h * 0.5 + (w > h ? 0 : dir * h * 0.31);
        oval(shadow, dx, dy, d * 0.188);
        line(light, d * 0.002);
        life(dx, dy, d * 0.137, PI * 0.5 * dir + t * 0.22, dir * 4);
      }
    } else if (s.view === 2 || s.view === 5) {
      c.globalAlpha = 0.64;
      for (let j = 0; j < 7; j++) {
        const phase = t * 0.17 + (j * T) / 7;
        life(
          w * 0.5 + cos(phase) * 0.42 * w,
          h * 0.5 + sin(phase) * 0.41 * h,
          0.055 * d,
          phase + q,
          j + 1,
        );
      }
    } else if (s.view === 4) {
      c.globalAlpha = 0.17;
      for (let j = 0; j < 9; j++)
        life(
          w * 0.5 + sin(t * 0.45 + j * 0.2) * 0.36 * w,
          h * 0.5 + cos(t + j * 0.4) * 0.22 * d,
          d * 0.22,
          0.15 * j,
          j,
        );
    }
    c.restore();
  }
  const count = [p.swarm, 1, p.shape + 4, p.swarm + 6, 4 + 2 * s.view][k];
  const cx = w * 0.5 + mx * 0.44,
    cy = h * 0.5 + my * 0.44;
  const motion = (i: number, v: number) => {
    const id = i + 9,
      rho = (i + 0.5) / count,
      ang = T * rho + t * 0.48 + v + q * 1.2;
    const m = 0.13 + 0.34 * r(id + 54),
      j = r(id * 23),
      offset = 0.074 * sin(ang * 3 + id + t);
    let X = 0,
      Y = 0,
      z = 0.052 + 0.044 * r(id);
    if (k === 1) {
      X = 0.12 * cos(t * 0.56 + v);
      Y = 0.045 * sin(t + v);
      z = 0.265 + 0.027 * s.view + q * 0.043;
    } else if (k === 4) {
      const phase = ang + 0.06 * t;
      X = 0.29 * cos(phase);
      if (s.view === 1 || s.view === 2) X = 0.36 * sin(phase * 2);
      if (s.view === 3) X = 0.39 * (2 * rho - 1);
      if (s.view === 4) X = 0.41 * cos(phase) * sin(phase * 2);
      if (s.view === 5) X = 0.4 * sin(phase * 0.81 + 2 * i);
      Y = 0.236 * sin(ang + 0.06 * t);
      z = 0.078 + 0.041 * sin(ang + 0.66);
      if (i === count - 1) {
        X = Y = 0;
        z = 0.15;
      }
    } else if (k === 2) {
      X = (rho - 0.5) * 0.94;
      Y = 0.202 * sin(X * (G + 4) + t + v);
      z = 0.045 + 0.045 * wave(X * 7 + t);
      if (w < h) {
        const a = X;
        X = Y;
        Y = a;
      }
    } else {
      const form = k === 3 ? G : L;
      if (form === 0) {
        X = m * cos(ang * 2 + id);
        Y = m * sin(ang * 2 + id);
      }
      if (form === 1) {
        X = (0.1 + 0.38 * rho) * cos(ang * 2);
        Y = (0.1 + 0.38 * rho) * sin(ang * 2);
      }
      if (form === 2) {
        X = 0.426 * sin(ang);
        Y = 0.206 * cos(ang * 2) + offset;
      }
      if (form === 3) {
        X = 0.37 * cos(ang * 0.4 + id);
        Y = (rho - 0.5) * 0.88 + offset;
      }
      if (form === 4) {
        X = (rho - 0.5) * 0.84;
        Y = (j - 0.5) * 0.66 + offset;
      }
      if (i === 0 && k === 0) {
        X = 0.035 * cos(t);
        Y = 0.02 * sin(t);
        z = 0.24;
      }
    }
    const force = q * (k === 1 ? 0.18 : k === 4 ? 0.4 : 0.85);
    let a = X,
      b = Y;
    switch (G) {
      case 0:
        a = X * 0.37;
        b = Y * 0.37;
        break;
      case 1:
        a = 0.34 * cos(ang);
        b = 0.34 * sin(ang);
        break;
      case 2:
        a = (rho - 0.5) * 0.86;
        b = 0.17 * cos(ang * 2 + v);
        break;
      case 3:
        a = 0.38 * cos(rho * PI);
        b = 0.26 * sin(rho * PI) - 0.12;
        break;
      default: {
        const l = hypot(a, b) || 1;
        a *= 0.44 / l;
        b *= 0.44 / l;
      }
    }
    const ex = X + (a - X) * force,
      ey = Y + (b - Y) * force;
    return [
      cx + (w * 0.6 + d * 0.4) * ex + mx * (0.35 - j) * 0.44,
      cy + (h * 0.52 + d * 0.48) * ey + my * (0.35 - j) * 0.44,
      z * d * s.lens,
    ];
  };
  for (let i = 0; i < 90; i++) {
    const z = r(i * 13 + 29);
    c.globalAlpha = 0.14 + 0.49 * z;
    oval(
      i % 2 ? light : bright,
      w * r(i * 4 + 1) + d * 0.03 * sin(t + i) + z * mx * 0.21,
      h * r(i * 4 + 3) + 0.04 * d * cos(t + i * 2) + z * my * 0.2,
      d * (0.001 + 0.0036 * z),
    );
  }
  c.globalAlpha = 1;
  for (let i = count - 1; i >= 0; i--) {
    const [X, Y, size] = motion(i, 0);
    if (k === 1 || ((k === 2 || k === 4) && i % 2 === 0)) {
      c.globalAlpha = 0.48;
      c.beginPath();
      c.arc(X, Y, size * 1.31, t + i, t + i + 4.6);
      line(light, d * 0.0018);
      c.globalAlpha = 1;
    }
    if (k === 3 || L === 1) {
      c.globalAlpha = 0.31;
      c.beginPath();
      for (let j = 0; j < 9; j++) {
        const [xx, yy] = motion(i, -j * 0.09);
        c.lineTo(xx, yy);
      }
      line(bright, d * 0.002);
      c.globalAlpha = 1;
    }
    life(
      X,
      Y,
      size,
      (s.wind < 0 ? PI : 0) +
        0.31 * sin(i * 0.89 + t * 0.78) +
        0.34 * (x - 0.5) +
        q * 0.24 * cos(i) +
        (k === 4 && i < 4 ? (T * i) / 5 + t * 0.48 : 0),
      i,
    );
  }
};
