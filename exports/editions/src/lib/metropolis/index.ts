import type { Draw } from "../spec";
type V = [number, number, number];
type Ink = string | CanvasGradient;
const { cos, sin, PI, abs, max, min, floor, sqrt } = Math;
const tau = PI * 2;
const unit = (x: number) => max(0, min(1, x));
const ease = (x: number) => unit(x) ** 2 * (3 - 2 * unit(x));
const mod = (x: number, y: number) => x - y * floor(x / y);
function tint(a: string, b: string, t: number) {
  const x = parseInt(a.substring(1, 7), 16),
    y = parseInt(b.substring(1, 7), 16);
  const channel = (n: number) => Math.round(((x >> n) & 255) * (1 - t) + ((y >> n) & 255) * t);
  return (
    "#" + (0x1000000 + (channel(16) << 16) + (channel(8) << 8) + channel(0)).toString(16).slice(1)
  );
}

export const draw: Draw = (c, w, h, p, s, u, x, y, a) => {
  const W = (w * 900) / h,
    k = s.view,
    px = x - 0.5,
    py = y - 0.5,
    kind = k === 2 ? 2 : k === 8 ? 4 : k === 7 ? 3 : k === 15 ? 1 : k === 10 ? 5 : s.kind;
  const wide = p.spacing,
    roof = k === 14 || k === 6,
    alt = s.alt,
    z0 = (u - 0.36) * s.seconds,
    clock = z0 * s.pace,
    stage = u * u * (3 - 2 * u),
    cx = wide * (s.align * 0.62 + sin(clock * 0.31) * 0.13 + px * 0.26) * (alt < 4 ? 0.14 : 1),
    cy = (k === 10 ? 34 - stage * 26 : k === 15 ? 2 + stage * 19 : alt) + sin(clock * 0.56) * 0.21,
    cz = clock + 3,
    pitch =
      s.pitch +
      py * 0.37 +
      cos(u * PI) * 0.045 +
      (k === 10 ? stage * 0.32 : k === 15 ? -stage * 0.56 : 0),
    yaw =
      s.yaw * (k === 12 ? 0.46 : k === 3 ? 0.27 + 0.07 * sin(z0 * 0.63) : 1) +
      0.31 * px +
      sin(z0 * 0.47) * 0.09 +
      (k === 7 || k === 17 ? (u - 0.5) * 1.42 : 0),
    roll = s.roll * (0.4 + cos(3 * u) * 0.51) + px * 0.032,
    f = min(898, W * 0.92) * s.lens * (k === 17 ? 0.73 : k === 3 ? 0.74 : 1),
    aspect = W / 900,
    scale = min(1, aspect),
    dy = cos(yaw),
    dx = sin(yaw),
    co = cos(pitch),
    si = sin(pitch);
  const [blue, haze, dusk, light, cream, accent] = p.colors;
  const dark = tint(blue, "#050727", 0.69),
    base = tint(dark, dusk, 0.51),
    metal = tint(dusk, light, 0.57),
    white = tint(cream, "#ffffff", 0.51);
  const snow = p.effect === 1 ? a : 0,
    rain = p.effect === 3 ? a : 0,
    illum = p.effect === 0 ? a : 0,
    smog = p.effect === 2 ? a : 0;
  const canal = kind === 0;
  const air = tint(haze, cream, smog * 0.58);
  const night = [0, 1, 5, 11, 12, 14, 15].includes(p.grade);
  const seed = (j: number) => {
    let v = Math.imul((j + p.district) ^ s.seed, 0x7feb352d);
    v = Math.imul(v ^ (v >>> 16), 0x846ca68b);
    return ((v ^ (v >>> 16)) >>> 0) / 4294967296;
  };
  // Camera space uses positive depth, a pitch about camera right and a final sensor roll.
  const eye = (x: number, y: number, z: number): V => {
    const a = x - cx,
      b = y - cy,
      d = z - cz,
      along = a * dx + d * dy;
    return [a * dy - d * dx, along * si - b * co, b * si + along * co];
  };
  const near = 0.27;
  const clip = (a: V, b: V): V => {
    const u = (near - a[2]) / (b[2] - a[2]);
    return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, near];
  };
  const sx = (p: V) => (p[0] * f) / p[2],
    sy = (p: V) => (p[1] * f) / p[2];
  // Clip before dividing. Faces can pass fully across the sensor on a side-looking dolly.
  const face = (paint: Ink, vs: V[]) => {
    let left = true,
      right = true,
      top = true,
      bottom = true;
    for (const v of vs) {
      const X = v[0] * f,
        Y = v[1] * f,
        Z = max(0, v[2]);
      if (X > -(0.5 * W + 86) * Z) left = false;
      if (X < (0.5 * W + 86) * Z) right = false;
      if (Y > -(450 + W * 0.086) * Z) top = false;
      if (Y < (450 + W * 0.086) * Z) bottom = false;
    }
    if (left || right || top || bottom) return;
    let prev = vs[vs.length - 1],
      q = prev[2] >= near;
    c.beginPath();
    for (const point of vs) {
      const inside = point[2] >= near;
      if (q !== inside) {
        const cut = clip(prev, point);
        c.lineTo(sx(cut), sy(cut));
      }
      if (inside) c.lineTo(sx(point), sy(point));
      prev = point;
      q = inside;
    }
    c.fillStyle = paint;
    c.fill();
  };
  const rod = (v: Ink, r: number, A: V, B: V) => {
    if (A[2] < near && B[2] < near) return;
    if (A[2] < near) A = clip(A, B);
    if (B[2] < near) B = clip(A, B);
    c.beginPath();
    c.moveTo(sx(A), sy(A));
    c.lineTo(sx(B), sy(B));
    c.strokeStyle = v;
    c.lineWidth = max(0.49, (r * 2 * f) / (A[2] + B[2]));
    c.stroke();
  };
  const xy = (x: number, y: number, z: number, r: number, h: number, v: Ink) =>
    face(v, [eye(x, y, z), eye(x + r, y, z), eye(x + r, y + h, z), eye(x, y + h, z)]);
  const yz = (x: number, y: number, z: number, r: number, h: number, v: Ink) =>
    face(v, [eye(x, y, z), eye(x, y, z + r), eye(x, y + h, z + r), eye(x, y + h, z)]);
  const xz = (x: number, y: number, z: number, r: number, h: number, v: Ink) =>
    face(v, [eye(x, y, z), eye(x + r, y, z), eye(x + r, y, z + h), eye(x, y, z + h)]);
  const dot = (x: number, y: number, r: number, b: number, v: Ink) => {
    c.beginPath();
    c.ellipse(x, y, r, b, 0, 0, tau);
    c.fillStyle = v;
    c.fill();
  };
  const halo = (x: number, y: number, r: number, color: string) => {
    const glow = c.createRadialGradient(x, y, 0, x, y, r);
    glow.addColorStop(0, color + "ac");
    glow.addColorStop(0.29, color + "32");
    glow.addColorStop(1, color + "00");
    dot(x, y, r, r, glow);
  };
  const bead = (v: V, r: number, color: string, tall = 1, lit = false) => {
    if (v[2] < near) return;
    const x = sx(v),
      y = sy(v),
      size = (r * f) / v[2];
    if (lit) halo(x, y, size * 6, color);
    dot(x, y, size, size * tall, color);
  };
  const gradient = (a: number, b: number, ...colors: string[]) => {
    const g = c.createLinearGradient(0, a, 0, b);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  };
  const density = (distance: number) => ease((distance - 4) / 128) * 0.86;
  const mist = (color: string, d: number) => tint(color, air, density(d));
  const block = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    right: string,
    front: string,
    top: string,
  ) => {
    const edge = cx < x ? x : x + w,
      end = cz < z ? z : z + d;
    if (cz < z || cz > z + d) xy(x, y, end, w, h, front);
    if (cx < x || cx > x + w) yz(edge, y, z, d, h, right);
    if (cy >= y + h) xz(x, y + h, z, w, d, top);
    else if (cy < y) xz(x, y, z, w, d, front);
  };
  const boulevard = () => {
    // Long city shadows rake across the street. Street markings live in the same plane as the crossing.
    const width = wide * 0.76;
    xz(-151, 0, -93, 302, 276, tint(base, light, 0.3));
    xz(-width, 0.001, -79, 2 * width, 244, canal ? tint(blue, haze, 0.41) : base);
    for (const d of [-1, 1]) {
      xz(width * d, 0.01, -84, d * 0.082, 255, light);
      xz(width * d, 0.01, -84, d * 0.84, 255, tint(metal, blue, 0.31));
    }
    for (let j = -13; j <= 41; j++) {
      const z = j * 3.4;
      if (!canal) {
        xz(-0.055, 0.024, z, 0.11, 1.67, cream);
        if (j % 8 === 1)
          for (let i = -4; i <= 4; i++)
            xz(i * width * 0.211 - width * 0.065, 0.026, z, width * 0.13, 1.92, light);
      } else {
        const X = (seed(j + 53) - 0.5) * 1.43 * width;
        for (let h = 0; h < 4; h++) {
          const x = X + sin(tau * seed(j * 2) + z0 + h * 0.46) * 0.48;
          xz(
            x,
            0,
            z + h * 0.64,
            0.46 + seed(j + h) * 1.28,
            0.055,
            h % 2 ? cream + "92" : white + "54",
          );
        }
      }
      if (j % 3 === 1)
        face(dark + "5c", [
          eye(-wide, 0, z),
          eye(wide, 0, z + 4),
          eye(wide, 0, z + 9),
          eye(-wide, 0, z + 6),
        ]);
    }
    // Traffic moving in opposing streams, with glazed roofs and lamps reflected on the road.
    for (const d of [-1, 1]) {
      const lane = d * width * 0.51;
      for (let j = 8; j >= -6; j--) {
        const Z = j * 15.5 + d * z0 * (canal ? 1.52 : 5.32) + d * 8;
        const size = min(width * 0.33, 1.12);
        const coat = seed(j + d * 11) > 0.56 ? accent : cream;
        const L = canal ? 6.4 : 3.83;
        if (canal) {
          face(dark, [
            eye(lane - size, 0, Z),
            eye(lane - size, 0, Z + L),
            eye(lane, 0, Z + L + 1.4),
            eye(lane + size, 0, Z + L),
            eye(lane + size, 0, Z),
          ]);
          for (const r of [-1, 1])
            rod(
              white + "91",
              0.035,
              eye(lane + r * size, 0.02, Z + L * 0.5),
              eye(lane + 2 * r * size, 0.02, Z + L * 0.5 - 4 * d),
            );
        }
        const X = lane - size,
          X2 = lane + size,
          front = cz < Z ? Z : Z + L;
        if (canal) {
          block(X, 0.08, Z, size * 2, 0.72, L, coat, dark, coat);
          block(
            lane - size * 0.87,
            0.8,
            Z + L * 0.19,
            size * 1.74,
            0.69,
            L * 0.63,
            blue,
            base,
            coat,
          );
          block(lane - 0.14, 1.48, Z + 1.85, 0.28, 1.72, 0.28, base, dark, dusk);
        } else {
          const edge = cx < lane ? X : X2;
          xz(X - 0.11, 0.02, Z - 0.17, size * 2 + 0.19, L + 0.29, dark);
          block(X, 0.19, Z, size * 2, 0.58, L, coat, tint(coat, base, 0.54), coat);
          const left = lane - 0.78 * size,
            right = lane + 0.78 * size;
          face(base, [
            eye(edge, 0.74, Z + 0.52),
            eye(edge, 0.74, Z + L - 0.48),
            eye(edge, 1.28, Z + L - 0.92),
            eye(edge, 1.28, Z + 1.09),
          ]);
          const z1 = front === Z ? Z + 0.52 : Z + L - 0.48,
            z2 = front === Z ? Z + 1.09 : Z + L - 0.92;
          face(blue, [
            eye(X, 0.74, z1),
            eye(X2, 0.74, z1),
            eye(right, 1.28, z2),
            eye(left, 1.28, z2),
          ]);
          xz(left, 1.28, Z + 1.09, 1.56 * size, L - 2.01, coat);
          if (abs(Z - cz) < 22) {
            yz(edge, 0.69, Z + 0.23, L - 0.4, 0.09, metal);
            yz(edge, 0.81, Z + L * 0.51, 0.09, 0.44, coat);
            for (const off of [0.69, L - 0.72]) {
              for (const radius of [0.28, 0.13]) {
                const hoop: V[] = [];
                for (let n = 0; n < 12; n++) {
                  const theta = (n * tau) / 12;
                  hoop.push(eye(edge, 0.28 + radius * sin(theta), Z + off + radius * cos(theta)));
                }
                face(radius > 0.2 ? dark : metal, hoop);
              }
            }
            xy(X, 0.19, front, 2 * size, 0.12, metal);
            xy(lane - 0.27, 0.32, front, 0.54, 0.16, white);
            xy(lane - size * 0.36, 0.49, front, 0.72 * size, 0.19, base);
          }
        }
        if (cz < Z || cz > Z + L)
          for (const sign of [-1, 1]) {
            const q = lane + sign * size * 0.73;
            const head = cz < Z === d < 0;
            const beam = head ? white : "#ff572f";
            xy(q - size * 0.21, 0.47, front, size * 0.42, 0.15, beam);
            if (!canal && abs(Z - cz) < 36 && night) {
              bead(eye(q, 0.55, front), 0.089, beam, 0.79, true);
              xz(q - 0.07, 0.026, front, 0.14, (head ? -1 : 1) * d * -0.88, beam + "5c");
            }
          }
      }
    }
  };
  c.save();
  c.scale(h / 900, h / 900);
  c.translate(W * 0.5, 450);
  c.rotate(roll);
  const horizon = (f * si) / max(0.004, co);
  const sunX = (s.light - 0.5) * W - sin(yaw - s.yaw) * f,
    sunY = horizon - f * (0.13 + s.light * 0.19);
  c.fillStyle = gradient(
    min(-590, horizon - 560),
    max(-135, horizon),
    blue,
    tint(blue, air, 0.41),
    air,
  );
  c.fillRect(-W - 200, -900, W * 2 + 400, 1800);
  // Keep the high-angle lightwell anchored to the rooftops. Sun and
  // stars turn with the sky while the birds cross in front of the disc.
  if (k === 17) {
    const q = yaw - s.yaw;
    const mx = f * (0.22 * s.align - 0.38 * sin(q));
    const my = f * (pitch - 1.39 + 0.18 * (s.light - 0.5));
    const r = (73 + 36 * s.light) * scale;
    halo(mx, my, r * 3.1, cream);
    dot(mx, my, r, r, white);
    for (let j = 0; j < 60; j++) {
      const x = W * (seed(830 + j) - 0.5) * 1.7 - f * 0.29 * sin(q);
      const y = 1050 * (seed(734 + j) - 0.5) + my;
      if (night) dot(x, y, 1.5, 1.5, white + "c7");
      if (j % 5 === 0) dot(x + z0 * 8, y, 61 + 97 * seed(522 + j), 3 + j * 0.09, white + "29");
    }
  }
  if (horizon > -760 && horizon < 1900 && k !== 17) {
    if (night)
      for (let i = 0; i < 78; i++) {
        const px = (seed(i + 889) - 0.5) * W * 1.4 - sin(yaw - s.yaw) * f,
          py = (seed(i + 511) - 0.5) * 1300 + horizon - 420;
        dot(px, py, 1, 1, white + "bd");
      }
    const r = (40 + s.light * 81) * scale;
    halo(sunX, sunY, r * 3.72, cream);
    dot(sunX, sunY, r, r, white);
    for (let j = 0; j < 15; j++)
      dot(
        (seed(j + 329) - 0.5) * W * 1.6 - sin(yaw - s.yaw) * f + z0 * 4,
        horizon - seed(j + 119) * 620,
        56 + seed(j * 18) * 180,
        seed(j) * 9 + 2,
        white + "1f",
      );
    for (let i = -35; i <= 35; i++) {
      const x = 38 * i - sin(yaw - s.yaw) * f - 1.9 * cz,
        y = horizon - (58 + seed(i + 737) ** 2 * 215) * s.lens;
      c.fillStyle = tint(blue, air, 0.66);
      c.fillRect(x, y, 43, horizon - y + 96);
    }
  }
  if (horizon < 1260) boulevard();

  const tree = (X: number, Y: number, Z: number, H: number, idx: number) => {
    const P = eye(X, Y, Z),
      Q = eye(X, Y + H, Z);
    if (P[2] < 0.41 || Q[2] < 0.41) return;
    const leaf = [
      tint(blue, dark, 0.69),
      tint(accent, base, 0.34),
      tint("#198377", air, 0.32),
      tint(light, cream, 0.32),
    ][p.tree];
    rod(dark, 0.118, P, Q);
    for (let i = 0; i < 5; i++) {
      const angle = i * 1.27 + idx * 0.61,
        r = 0.24 * H;
      const x = X + r * cos(angle) + sin(z0 * 1.8 + idx) * 0.041,
        y = Y + H * (0.72 + i * 0.072);
      const A = eye(x, y, Z + sin(angle) * r);
      bead(
        A,
        r * (i === 4 ? 1.24 : 1),
        i === 4 ? tint(leaf, light, 0.34) : leaf,
        p.tree === 0 ? 1.65 : 1,
      );
    }
  };
  // Eight architectural treatments. Towers use consistent cells on all four faces;
  // openings and ledges are projected in the wall plane, never screen-space patterns.
  const tower = (side: number, row: number, j: number) => {
    const key = side * 18771 + row * 507 + j * 97;
    const r = (n: number) => seed(key + n);
    const gap = kind === 3 && mod(j, 4) === 1 ? 5 : 0.72,
      width = 7 + r(8) * 3.65,
      depth = 12 - gap - r(1) * 2.4,
      distance = wide + row * 12 + r(2) * 1.18,
      edge = side * distance,
      X = side < 0 ? edge - width : edge,
      Z = j * 12 + gap,
      far = Z + depth,
      end = cz < Z ? Z : far,
      other = cos(p.district + key);
    const style = p.styles[floor(r(7) * 4)];
    const levels =
      (k === 17 && row === 0 ? 10 : 2) +
      floor((3 + r(4) ** 2 * 13) * p.density * (row === 0 && roof ? 0.61 : 1));
    const H = levels * 2.4;
    const d = sqrt((cx - X - width * 0.5) ** 2 + (cz - Z - depth * 0.5) ** 2);
    const center = eye(X + width * 0.5, H * 0.5, Z + depth * 0.5);
    const R = 0.5 * sqrt(width ** 2 + (H + 14) ** 2 + depth ** 2) + 3.2;
    if (center[2] + R < near) return;
    const tx = (W * 0.5 + 102) / f,
      ty = (450 + 0.068 * W) / f;
    if (
      abs(center[0]) - tx * center[2] > R * sqrt(1 + tx * tx) ||
      abs(center[1]) - ty * center[2] > R * sqrt(1 + ty * ty)
    )
      return;
    const b = tint(base, blue, r(11) * 0.56);
    const faceLight = side === 1 ? r(3) * 0.39 + 0.53 : r(3) * 0.49 + 0.05;
    const sunny = tint(light, cream, 0.11 + 0.21 * r(37));
    const wall = mist(tint(b, [sunny, metal, accent, dusk, light][floor(r(73) * 5)], faceLight), d);
    const shadow = mist(tint(dark, b, 0.24 + r(23) * 0.65), d);
    const sunlit = mist(tint(light, cream, side === 1 ? 0.25 : 0.12), d);
    const top = tint(wall, sunlit, 0.6);
    const glass = tint(wall, shadow, 0.76);
    const lamp = tint(mist(night ? cream : white, d), white, illum * 0.63);
    const trim = tint(wall, side < 0 ? shadow : sunlit, 0.36);

    // Lock detail to the block. A moving camera must never swap a facade mid-shot.
    const lod = Math.hypot(X + 0.5 * width, Z + 0.5 * depth - 5);
    const fine = lod < 42 && row < 2;
    const street = row === 0;
    const mid = X + width * 0.5,
      zc = Z + depth * 0.5;
    const little = width * 0.13;
    const plain = style === 2 || style === 6;
    const wing = (sideFace: boolean) => {
      const span = sideFace ? depth : width;
      const front = (l: number, y: number, s: number, h: number, col: Ink) => {
        if (sideFace) yz(edge, y, Z + l, s, h, col);
        else xy(X + l, y, end, s, h, col);
      };
      const substrate = sideFace ? wall : tint(wall, shadow, 0.48);
      front(0, 0, span, H, substrate);
      const groundColor = gradient(-450, 580, shadow + "00", shadow + "74");
      front(0, 0, span, H, groundColor);
      const detail = street && lod < 34;
      const cols = style === 1 ? 6 : style === 4 ? 5 : style === 6 ? 3 : 4;
      const cw = (span - 0.58) / cols;
      const tall = style === 7 || style === 0;
      const band = k !== 3 && (style === 2 || style === 3);
      const darkened = tint(glass, substrate, 0.39);
      const ledge = tint(top, substrate, 0.42);
      const mirrored = tint(substrate, air, 0.37);
      if (lod < 71) {
        const margin = style === 5 ? 0.02 : style === 1 ? 0.25 : 0.15;
        for (let i = street ? 1 : 0; i < levels; i++) {
          const bot = i * 2.4;
          if (band || !fine || !sideFace)
            front(0.25, bot + 0.5, span - 0.5, 1.31, style === 2 ? darkened : glass);
          if (style === 7 || style === 5 || style === 3) front(0, bot + 0.15, span, 0.14, ledge);
          const f = detail && sideFace;
          for (let h = 0; h < cols; h++) {
            const prob = r(31 + i * 211 + h * 467 + (sideFace ? 101 : 0));
            const b = 0.29 + cw * (h + margin),
              width = cw * (1 - 2 * margin);
            const lampStrength = ease(
              (prob - (k === 3 ? 0.53 : night ? 0.58 : 0.93) + illum * 0.55) * 13,
            );
            if ((lod > 45 || !sideFace) && lampStrength === 0) continue;
            const color =
              lampStrength > 0
                ? tint(glass, lamp, lampStrength * (0.62 + prob * 0.38))
                : style === 5
                  ? mirrored
                  : glass;
            if (!band || lampStrength > 0)
              front(b, bot + (tall ? 0.24 : 0.48), width, tall ? 1.96 : 1.45, color);
            if (f) {
              if (lod < 20 && style !== 2) {
                front(b + 0.05, bot + 0.6, 0.066, 0.93, white + "56");
                front(b + 0.09, bot + 1.38, width * 0.76, 0.049, cream + "71");
                if (prob > 0.39) {
                  front(b + 0.14, bot + 0.52, width * 0.56, 0.39, darkened);
                  front(b + 0.17, bot + 0.76, width * 0.47, 0.11, accent);
                }
              }
              if (style === 3 || style === 1)
                front(b + width * 0.45, bot + 0.41, 0.06, 1.49, darkened);
              if (style === 4) front(b - 0.12, bot + 0.32, width + 0.24, 0.12, ledge);
              if (prob > 0.6) front(b, bot + 1.64, width, 0.21, shadow + "7c");
              if (style === 6) front(b, bot + 0.62, width, 0.08, mirrored);
              if (style === 7 || style === 0) {
                front(b - 0.08, bot + 0.34, width + 0.16, 0.11, trim);
                front(b + 0.11, bot + 0.36, 0.1, 0.57, trim);
                front(b + width - 0.21, bot + 0.36, 0.1, 0.57, trim);
                front(b - 0.08, bot + 0.91, width + 0.16, 0.054, trim);
              }
            }
          }
        }
        if (!plain && fine && sideFace) {
          for (let h = 0; h <= cols; h++)
            front(0.28 + h * cw, 0, 0.11, H, style === 5 ? shadow : ledge);
        }
        if (detail && sideFace && style === 5) {
          face(white + "26", [
            eye(edge, H * 0.23, Z),
            eye(edge, H * 0.56, far),
            eye(edge, H * 0.93, far),
            eye(edge, H * 0.47, Z),
          ]);
        }
      }
      if (street) {
        front(0, 0, span, 2.53, shadow);
        front(
          0.18,
          0.14,
          span - 0.35,
          1.82,
          night ? tint(lamp, accent, 0.33) : tint(glass, air, 0.23),
        );
        for (let i = 1; i < 5; i++) front((i * span) / 5, 0, 0.12, 2.31, shadow);
        front(0, 2.15, span, 0.46, style === 3 ? accent : trim);
        if (detail && sideFace) {
          front(span * 0.68, 0, 1.41, 2.12, dark);
          front(span * 0.68 + 0.13, 0.34, 1.11, 1.58, glass);
          front(span * 0.68 + 0.33, 0.79, 0.08, 0.47, cream);
          if (kind === 2 || style === 4 || style === 3)
            for (let i = 0; i < 10; i++) {
              const z = Z + (i * span) / 10,
                ext = edge - side * 0.93,
                col = i % 2 === 0 ? cream : accent;
              face(col, [
                eye(edge, 2.22, z),
                eye(edge, 2.22, z + span / 10),
                eye(ext, 1.96, z + span / 10),
                eye(ext, 1.96, z),
              ]);
              yz(ext, 1.81, z, span / 10, 0.16, col);
            }
        }
      }
      front(0, H - 0.22, span, 0.25, top);
    };
    if (row >= 2 || lod > 58) {
      block(X, 0, Z, width, H, depth, wall, tint(wall, shadow, 0.5), top);
      if (row === 2 && lod < 58 && style % 2)
        for (let n = 2; n < levels; n += 2)
          yz(edge, n * 2.4, Z + 0.08, depth - 0.16, 0.83, n % 6 ? glass : trim);
      return;
    }
    if (cz <= Z || cz >= far) wing(false);
    wing(true);
    if (cy > H) {
      xz(X, H, Z, width, depth, top);
      xz(X + 0.28, H + 0.01, Z + 0.28, width - 0.56, depth - 0.56, tint(wall, top, 0.38));
      if (fine && style % 2 === 0) {
        for (let i = 0; i < 3; i++) {
          xz(mid - 1.65, H + 0.02, zc + 1 + i * 0.66, 3.3, 0.56, glass);
          xz(mid - 1.52, H + 0.022, zc + 1 + i * 0.66, 2.77, 0.05, cream);
        }
      }
    }
    if (lod < 74) {
      if (style === 1 || style === 7) {
        const ht = style === 1 ? 1.74 : 4.1;
        block(
          X + little,
          H,
          Z + little,
          width - 2 * little,
          ht,
          depth - 2 * little,
          wall,
          glass,
          top,
        );
        block(mid - 1.31, H + ht, zc - 1.31, 2.62, 2.76, 2.62, trim, shadow, top);
        const height = H + ht + 2.76;
        rod(top, 0.16, eye(mid, height, zc), eye(mid, height + 5, zc));
        bead(eye(mid, height + 5, zc), 0.126, accent, 1, fine);
      } else if (style === 3) {
        const peak = H + 2.23;
        const south = eye(mid, peak, Z),
          north = eye(mid, peak, far);
        if (cz < Z || cz > far)
          face(substrateRoof(), [eye(X, H, end), eye(mid, peak, end), eye(X + width, H, end)]);
        function substrateRoof() {
          return tint(shadow, trim, 0.4);
        }
        face(trim, [eye(edge, H, Z), eye(edge, H, far), north, south]);
        for (let l = 1; l < 12; l++)
          rod(
            glass,
            0.041,
            eye(edge, H, Z + (depth * l) / 12),
            eye(mid, peak, Z + (depth * l) / 12),
          );
      } else if (style === 2 || style === 6) {
        block(mid - 1.9, H, zc - 1.4, 3.8, 0.99, 2.8, trim, shadow, top);
        for (let j = 0; j < 3; j++) {
          const X = mid - 1.06 + j;
          block(X - 0.42, H + 0.99, zc - 0.42, 0.84, 0.52, 0.84, wall, shadow, top);
        }
      } else if (fine) {
        const x = mid + other * 1.21;
        rod(glass, 0.16, eye(x, H, zc), eye(x, H + 4.43, zc));
        for (let l = 0; l < 3; l++)
          rod(
            glass,
            0.091,
            eye(x - 0.78, H + 4 - l * 0.55, zc),
            eye(x + 0.78, H + 4 - l * 0.55, zc),
          );
        if (roof || kind === 1 || style === 0) {
          for (let i = 0; i < 3; i++)
            tree(mid - side * 2, H, zc + 2.54 - i * 2.43, 2.24 + r(4 + i), i * 4);
        }
      }
    }
    if (street && lod < 43) {
      if ((kind === 2 || kind === 5 || style === 1) && Z > cz + 0.24) {
        const xx = edge - side * 0.86,
          height = 4.4 + r(59) * 2.15;
        const neon = r(72) > 0.4 ? accent : light;
        block(xx - 0.57, height - 1.82, Z, 0.97, 3.48, 0.36, shadow, dark, trim);
        xy(xx - 0.5, height - 1.75, Z, 0.83, 3.34, neon);
        for (let n = 0; n < 4; n++) {
          const h = height - 1.25 + n * 0.75;
          xy(xx - 0.41, h, Z, 0.62, 0.086, white);
          if (n % 2) xy(xx - 0.21, h - 0.19, Z, 0.09, 0.58, cream);
          else xy(xx - 0.4, h + 0.16, Z, 0.24, 0.12, cream);
        }
      }
      if (kind === 1 || kind === 3 || style === 0)
        tree(side * (wide - 0.5), 0, zc - 1, 2.64 + r(72) * 2, key);
    }
  };
  // The road divides the scene into two independently ordered banks of buildings.
  // In each bank, far streets precede near streets and lots closer to the camera.
  const section = floor(cz / 12);
  for (const direction of [-1, 1]) {
    for (let row = 3; row >= 0; row--) {
      for (let j = 10; j >= -5; j--) {
        const index = section + (j > 0 ? j : j === 0 ? -5 : -5 - j);
        tower(direction, row, index);
      }
    }
  }

  // Fixtures in the avenue have their bases inside the building lines.
  for (let j = 10; j >= -3; j--) {
    const z = 12 * j + 1;
    if (kind === 4 && (j + 3) % 2 === 0) {
      const H = k === 8 ? 10.5 : alt >= 13 ? 7.8 : 15.6;
      block(-wide, H, z, wide * 2, 2.68, 2.44, dark, tint(dusk, dark, 0.4), metal);
      const faceZ = cz < z ? z : z + 2.44;
      if (cz < z || cz > z + 2.44) {
        for (let i = 0; i < 10; i++) {
          const x = -wide + i * wide * 0.2;
          xy(
            x + 0.06,
            H + 0.43,
            faceZ,
            wide * 0.2 - 0.12,
            1.81,
            (i + j) % 4 ? light : glassColor(),
          );
        }
        xy(-wide, H + 0.21, faceZ, wide * 2, 0.07, cream);
      }
      if (cy < H)
        for (let i = 0; i < 9; i++) xz(-wide + i * wide * 0.24, H - 0.02, z, 0.14, 2.44, light);
    }
    if (kind === 2 || kind === 5 || k === 17) {
      const H = kind === 2 ? (alt < 5 ? 7.35 : 4.8) : kind === 5 ? (alt < 7 ? 9.1 : 5.3) : 13;
      let A = eye(-wide, H, z);
      for (let i = 1; i <= 14; i++) {
        const X = wide * (i / 7 - 1),
          Y = H - sin((PI * i) / 14) * 1.18;
        const B = eye(X, Y, z);
        rod(dark, 0.032, A, B);
        if (kind === 2 && i % 2 === 1) {
          const d = sin(z0 * 2.14 + i * 0.65) * 0.091;
          rod(dark, 0.028, B, eye(X + d, Y - 0.36, z));
          const lantern = eye(X + d * 1.63, Y - 0.55, z);
          bead(lantern, 0.312, accent, 1.27, true);
          bead(lantern, 0.169, cream, 1.61);
        } else if (kind === 5 && i % 2 === 1)
          face(i % 3 ? accent : cream, [
            B,
            eye(X + 0.46, Y, z),
            eye(X + 0.24, Y - 0.65, z + 0.18 * sin(z0 * 2 + i)),
          ]);
        A = B;
      }
    }
    if (kind !== 2 && kind !== 4) {
      for (const d of [-1, 1]) {
        const x = d * wide * 0.865,
          y = 3.51 + seed(94 + j) * 0.57;
        rod(dark, 0.065, eye(x, 0, z), eye(x, y, z));
        rod(metal, 0.069, eye(x, y, z), eye(x * 0.81, y + 0.21, z));
        bead(eye(x * 0.81, y + 0.11, z), 0.149, cream, 0.74, night || illum > 0.3);
      }
    }
  }
  function glassColor() {
    return tint(blue, dark, 0.41);
  }
  // The aviary is projected in the upper sky around the steepest tilt.
  if (k === 17 || k === 5) {
    for (let i = 0; i < 9; i++) {
      const X = sin(z0 * 0.18 + i) * 2.82 + (u - 0.5) * 9.3,
        Y = 26 + seed(i + 31) * 7.4,
        Z = cz + (k === 17 ? 6 : 19) + seed(i + 19) * 10;
      const wing = sin(z0 * 6 + i * 1.37) * 0.44;
      rod(dark, 0.088, eye(X, Y, Z), eye(X - 0.49, Y + wing, Z - 0.27));
      rod(dark, 0.088, eye(X, Y, Z), eye(X + 0.49, Y + wing, Z - 0.27));
    }
  }
  c.restore();
  c.save();
  c.scale(h / 900, h / 900);
  if (smog > 0) {
    c.globalAlpha = smog * 0.45;
    c.fillStyle = gradient(0, 900, cream + "52", cream, accent + "73");
    c.fillRect(0, 0, W, 900);
    c.globalAlpha = 1;
  }
  if (snow > 0 || rain > 0) {
    c.globalAlpha = a;
    for (let i = 0; i < 277; i++) {
      const layer = 0.48 + seed(i + 823);
      const X = mod(seed(i * 17) * W - z0 * layer * 120 + sin(z0 + i * 0.87) * 4, W),
        Y = mod(seed(i * 753) * 990 + z0 * layer * (rain ? 786 : 117), 990) - 40;
      if (rain) {
        c.strokeStyle = white + "74";
        c.lineWidth = layer;
        c.beginPath();
        c.moveTo(X, Y);
        c.lineTo(X - 6, Y + layer * 52);
        c.stroke();
      } else dot(X, Y, layer * 2.8, layer * 2.8, white + "d7");
    }
    c.globalAlpha = 1;
  }
  if (illum > 0) {
    c.globalAlpha = illum * 0.75;
    halo(W * 0.5, 360, min(W, 1250) * 0.51, cream);
    c.globalAlpha = 1;
  }
  c.fillStyle = gradient(0, 900, dark + "29", dark + "00", dark + "00", dark + "3b");
  c.fillRect(0, 0, W, 900);
  c.restore();
};
