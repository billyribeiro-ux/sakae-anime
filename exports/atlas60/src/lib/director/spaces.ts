import { pi, tau, type Set3 } from "./set";
const { sin, cos, floor } = Math;
export function spaces({ s, many, group, add, pool, actions }: Set3) {
  const { model: k, program: q, spec: f } = s;
  const levels = 5 + floor(6 * f[7]);
  const main = group(0, -1.221, 0);
  pool(0, -1.413, 0, 7.96, 6.87);
  add("box", 4, 0, -0.09, 0, 4.26, 0.18, 3.712, main);
  if (q === 2) add("box", 5, 0, 0.563, -1.571, 4.029, 1.164, 0.089, main);
  if (q === 1) add("disk", 11, 0, 2.047, 0, 1.214, 0.064, 1.214, main);
  for (let i = 0; i < (q === 3 ? 2 : 1); i++) {
    const block = group(q === 3 ? i * 2.046 - 1.023 : 0, 0, 0, main);
    block.scale.set(q === 3 ? 0.504 : 1, q === 4 ? 1.221 : 0.899 + 0.129 * f[0], 1);
    if (k === 0) {
      for (const z of [-1, 1]) {
        const col = many("disk", 7, levels + 1, block);
        for (let j = 0; j <= levels; j++)
          col(j, (3.5 * j) / levels - 1.75, 0.963, z, 0.1, 1.926, 0.1);
      }
      add("box", 2, 0, 1.956, 0, 3.897, 0.201, 2.5, block);
      add("box", 4, 0, 2.144, 0, 3.623, 0.168, 2.34, block);
    } else if (k === 1 || k === 3) {
      for (let j = 0; j < levels; j++) {
        const h = (k === 1 ? 2 : 2.936) / levels;
        const w = k === 1 ? 3.182 : 3 - (j * 2.435) / levels;
        const base = group(0, j * h, k === 1 ? 0.789 - (j * 1.653) / levels : 0, block);
        add("box", j % 2 ? 5 : 2, 0, h / 2, 0, w * 0.94, h, k === 1 ? 1.099 : w * 0.667, base);
        add("box", 7, 0, h, 0, w, 0.069, k === 1 ? 1.382 : w * 0.748, base);
        if (k === 3)
          actions.push((v, p) => {
            base.rotation.y = (p + 0.164 * cos(v)) * j * 0.189;
          });
      }
    } else if (k === 2 || k === 9) {
      for (let j = 0; j < levels; j++) {
        const arch = group(0, 0, (j * 2.812) / (levels - 1) - 1.406, block);
        add("bow", k === 9 ? 2 : 4, 0, 1.162, 0, 1.352, k === 9 ? 1.721 : 0.72, 1, arch);
        for (const sign of [-1, 1])
          add("box", 5, sign * 1.352, 0.591, 0, 0.171, 1.182, 0.151, arch);
      }
      add("box", 3, 0, 0.087, 0, 2.154, 0.17, 2.319, block);
    } else if (k === 4) {
      for (let j = 0; j < 3; j++) {
        const slab = group(0.527 * cos(j * pi), 0.296 + j * 0.631, 0, block);
        add("box", 9, 0, 0, 0, 2.329, 0.615, 1.821, slab);
        add("box", 7, 0, 0.321, 0, 2.824, 0.174, 2.233, slab);
        for (let n = 0; n < 5; n++)
          add("box", 5, n * 0.527 - 1.033, 0, 0.921, 0.052, 0.492, 0.047, slab);
      }
      add("box", 2, -0.571, 1.094, -0.351, 0.722, 2.186, 1.612, block);
    } else if (k === 5) {
      add("box", 9, 0, 1, 0, 3.31, 2, 2.31, block);
      for (let j = 0; j < levels; j++)
        add("box", 4, (j * 3.328) / (levels - 1) - 1.664, 1.038, 0, 0.099, 2.076, 2.492, block);
      for (let j = 0; j <= 4; j++) add("box", 2, 0, j * 0.509, 0, 3.471, 0.109, 2.574, block);
    } else if (k === 6) {
      for (let j = 0; j < 2 * levels; j++) {
        const a = (j * tau) / (2 * levels);
        const screen = group(1.317 * cos(a), 0, 1.317 * sin(a), block);
        add("box", 2, 0, 1.031, 0, 0.212, 2.064, 0.053, screen);
        actions.push((v, p) => {
          screen.rotation.y = 0.439 * cos(a + v) + p - a;
        });
      }
      add("disk", 4, 0, 2.123, 0, 1.69, 0.158, 1.69, block);
    } else if (k === 7) {
      add("disk", 4, 0, 1.117, 0, 0.472, 2.232, 0.472, block);
      add("disk", 9, 0, 2.437, 0, 0.847, 0.681, 0.847, block);
      for (const y of [2.124, 2.762]) add("disk", 2, 0, y, 0, 1.096, 0.131, 1.096, block);
      add("rod", 8, 0, 3.027, 0, 0.029, 0.531, 0.029, block);
    } else {
      const stairs = many("box", 4, levels * 2, block);
      for (let j = 0; j < levels * 2; j++) {
        const h = (j + 1) / levels;
        stairs(j, 0, h / 2, 1.465 - (j * 1.465) / levels, 2.504, h, 1.585 / levels);
      }
      add("box", 2, 0, 1.043, -1.466, 2.809, 2.086, 0.38, block);
    }
  }
}

export function exhibit({ s, many, add, pool, actions }: Set3) {
  const { model: k, program: q, spec: f } = s;
  pool(0, -1.634, 0, 6.613, 5.594);
  add("disk", 5, 0, -1.592, 0, 1.96, 0.102, 1.96);
  add("disk", 4, 0, -1.536, 0, 1.978, 0.039, 1.978);
  const N = k === 3 ? 225 : k === 1 ? 62 : 21 + Math.floor(f[4] * 27);
  const item = many(
    k === 0 ? "orb" : k === 4 ? "tor" : k === 5 ? "disk" : k === 7 ? "loop" : "box",
    k === 5 ? 16 : q === 1 ? 8 : 10,
    N,
  );
  const join = many(k === 0 || k === 5 ? "rod" : "dot", q === 1 ? 6 : 3, N);
  actions.push((v, p, t) => {
    for (let i = 0; i < N; i++) {
      const u = i / N,
        a = tau * u,
        h = u * 2 - 1;
      const b = a + v * (q === 2 ? 2 : 1),
        l = 1.223 + 0.367 * sin(t + 3 * a);
      const lift = 0.318 * cos(b * 3 + q * 0.19) + 0.207 * sin(a * q + v);
      let x = 1.461 * cos(a),
        y = lift,
        z = 1.461 * sin(a);
      if (k === 0 || k === 5) {
        x *= l * 0.771;
        z *= l * 0.771;
        y = lift + sin(a * 3 + p) * 0.531;
        if (k === 5) item(i, x, y, z, 0.098, 0.532, 0.098);
        else item(i, x, y, z, 0.118 + 0.054 * sin(b));
        join(i, x, (y + 1.964) / 2, z, 0.008, 1.964 - y, 0.008);
      } else {
        if (k === 1) item(i, x, y, z, 0.72, 1.649, 0.021, 0.183 * cos(b), -a + 0.229, 0);
        if (k === 2) item(i, x, y, z, 0.129, 1.534 + 1.122 * sin(b * 3), 0.129, 0, -a);
        if (k === 3) {
          x = ((i % 15) - 7) * 0.208;
          z = (Math.floor(i / 15) - 7) * 0.208;
          y = 0.631 * sin(v + 3 * x) * cos(2 * z + p);
          item(i, x, y, z, 0.119, 0.847 + y * 0.763, 0.119);
        }
        if (k === 4) item(i, 0, y * 0.732, 0, 1.463, 1.463, 0.155, a, b, a);
        if (k === 6) {
          x = h * 1.93;
          z = 0.851 * sin(7 * h + v);
          item(i, x, y, z, 0.036, 2.017, 0.079, 0, b, lift);
        }
        if (k === 7)
          item(i, 0, 0, h * 1.43, 1.076 + l * 0.317, 1.346, 1, 0, 0.224 * sin(v), a * 0.34 + v);
        if (k === 8) {
          x = lift;
          y = h * 1.493;
          z = 0.231 * cos(a + v);
          item(i, x, y, z, 1.433, 2.62 / N, 1.512, 0, v + i * (0.194 + 0.085 * p));
        }
        if (k === 9) {
          x = cos(b * 2);
          y = h * 1.418;
          z = sin(b * 2);
          item(i, x, y, z, 0.93, 2.51 / N, 0.315, 0, -b * 2);
        }
        join(i, x, y + 0.625, z, 0.058);
      }
    }
  });
}
