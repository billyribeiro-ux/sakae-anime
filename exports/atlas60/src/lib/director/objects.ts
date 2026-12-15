import * as T from "three";
import { pi, tau, type Set3 } from "./set";
const { sin, cos, abs, pow } = Math;

export function drive({ s, actions, group, add, path, pool, many }: Set3) {
  const { model: k, program: q, spec: f } = s;
  const car = group(0, -0.79, 0);
  // Wheelbase, shoulder height, glazing rise, windshield rake, rear roof overhang.
  const [base, H, rise, rake, tail] = [
    [1.523, 0.942, 0.598, 0.76, 0.69],
    [1.397, 1.11, 0.726, 0.526, 0.967],
    [1.54, 0.98, 0.619, 0.86, 0.779],
    [1.496, 1.14, 0.849, 0.543, 1.462],
    [1.56, 0.849, 0.42, 0.444, 0.379],
    [1.229, 1.239, 0.871, 0.499, 1.128],
    [1.613, 0.842, 0.549, 0.622, 0.644],
    [1.504, 1.168, 0.612, 0.556, 1.021],
    [1.568, 1.28, 0.974, 0.337, 1.315],
    [1.643, 0.921, 0.561, 0.95, 1.008],
  ][k];
  const wheel = base + 0.072 * f[2],
    len = wheel + 0.67 + 0.122 * f[5];
  const track = 0.878 + 0.085 * f[6],
    tire = (k === 8 ? 0.516 : 0.422) + 0.03 * f[0];
  const start = -1.11 + 0.232 * f[8],
    end = tail + 0.422;
  const A = start + rake,
    B = tail + 0.096 * f[3];
  const width = (x: number) => track * (1 - 0.107 * pow(x / len, 6));
  const line = (x: number) => H + 0.047 * x - 0.099 * pow(x / len, 8) + 0.041 * cos(3.73 * x);
  const rows = 70,
    cols = 48;
  const pts: number[] = [],
    idx: number[] = [];
  for (let i = 0; i <= rows; i++) {
    const x = ((i / rows) * 2 - 1) * len;
    for (let j = 0; j < cols; j++) {
      const u = (tau * j) / cols;
      const Y = Math.sign(sin(u)) * pow(abs(sin(u)), 0.46);
      const Z = Math.sign(cos(u)) * pow(abs(cos(u)), 0.384);
      const y = 0.229 + (line(x) - 0.229) * (0.5 + 0.5 * Y) + 0.058 * Z ** 4;
      pts.push(x, y, Z * width(x));
      if (i < rows) {
        const l = i * cols + j,
          r = i * cols + ((j + 1) % cols);
        idx.push(l, l + cols, r, r, l + cols, r + cols);
      }
    }
  }
  for (const x of [0, rows * cols]) {
    for (let j = 1; j < cols - 1; j++) idx.push(x, x + j + (x ? 1 : 0), x + j + (x ? 0 : 1));
  }
  const coach = new T.BufferGeometry();
  coach.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  coach.setIndex(idx);
  coach.computeVertexNormals();
  add(coach, 10, 0, 0, 0, 1, 1, 1, car);
  const roof = H + rise;
  function quad(v: number[][], mat: number) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(v.flat(), 3));
    g.setIndex([0, 1, 2, 0, 2, 3, 2, 1, 0, 3, 2, 0]);
    g.computeVertexNormals();
    // Per-face normals are required at the shared edge of the two sides.
    const flat = g.toNonIndexed();
    flat.computeVertexNormals();
    g.dispose();
    add(flat, mat, 0, 0, 0, 1, 1, 1, car);
  }
  const b = 0.94 * track,
    top = 0.773 * track;
  quad(
    [
      [start, H - 0.068, -b],
      [A, roof, -top],
      [A, roof, top],
      [start, H - 0.068, b],
    ],
    9,
  );
  if (k !== 4) {
    quad(
      [
        [end, H, -b],
        [B, roof, -top],
        [B, roof, top],
        [end, H, b],
      ],
      9,
    );
    add("soft", 10, (A + B) / 2, roof, 0, B - A + 0.086, 0.126, top * 2.09, car);
  } else {
    add("soft", 6, 0.147, H + 0.076, 0, 1.18, 0.134, b * 1.98, car);
    for (const sign of [-1, 1])
      add("bow", 8, 0.642, H + 0.064, sign * 0.382, 0.218, 0.26, 0.211, car).rotation.y = pi / 2;
  }
  const wheels: T.Group[] = [];
  for (const sign of [-1, 1]) {
    const sb = b * sign,
      st = top * sign;
    if (k !== 4) {
      quad(
        [
          [start, H - 0.069, sb],
          [A, roof, st],
          [B, roof, st],
          [end, H, sb],
        ],
        9,
      );
      path(
        [
          [B, roof, st],
          [end, H, sb],
        ],
        0.071,
        10,
        car,
      );
      path(
        [
          [0.22, H, sb],
          [0.221, roof, st],
        ],
        0.044,
        6,
        car,
      );
      path(
        [
          [start, H, sb],
          [end, H, sb],
        ],
        0.021,
        8,
        car,
      );
    }
    path(
      [
        [start, H - 0.02, sb],
        [A, roof, st],
      ],
      0.059,
      10,
      car,
    );
    add("soft", 6, 0, 0.296, track * sign, 2 * wheel - 0.31, 0.139, 0.079, car);
    add("soft", 8, 0.181, H - 0.082, track * sign, 0.194, 0.032, 0.027, car);
    add("soft", 10, -0.632, H + 0.136, sign * 1.018, 0.209, 0.127, 0.229, car);
    add("soft", 6, -len - 0.004, H - 0.257, 0.51 * sign, 0.092, 0.149, 0.418, car);
    add("soft", 16, -len - 0.054, H - 0.243, 0.51 * sign, 0.025, 0.069, 0.381, car);
    add("soft", 11, len + 0.008, H - 0.147, 0.519 * sign, 0.056, 0.102, 0.43, car);
    for (const x of [-wheel, wheel]) {
      const spoke = group(x, tire, sign * track, car);
      wheels.push(spoke);
      add(
        "bow",
        6,
        0,
        0,
        0.015 * sign,
        tire + 0.033,
        tire + 0.033,
        0.89,
        spoke.parent!,
      ).position.set(x, tire, (track + 0.026) * sign);
      add("disk", 6, 0, 0, 0, tire, 0.21, tire, spoke).rotation.x = pi / 2;
      add("disk", 5, 0, 0, 0.114 * sign, tire * 0.693, 0.036, tire * 0.693, spoke).rotation.x =
        pi / 2;
      add("tor", 8, 0, 0, 0.128 * sign, tire * 0.676, tire * 0.676, tire * 0.376, spoke);
      const count = 5 + Math.floor(f[1] * 8);
      const fin = many("box", 8, count, spoke);
      for (let j = 0; j < count; j++) {
        const a = (tau * j) / count;
        fin(
          j,
          0.168 * cos(a),
          0.168 * sin(a),
          0.144 * sign,
          tire * 0.57,
          0.046,
          0.021,
          0,
          0,
          a + 0.224,
        );
      }
      add("disk", 10, 0, 0, 0.149 * sign, 0.088, 0.044, 0.088, spoke).rotation.x = pi / 2;
    }
  }
  add("soft", 6, -len - 0.012, 0.418, 0, 0.056, 0.196, 1.245, car);
  for (let j = 0; j < 3; j++)
    add("box", 8, -len - 0.049, 0.36 + j * 0.049, 0, 0.024, 0.015, 1.131, car);
  if (k === 1 || k === 6) {
    add("soft", 6, len - 0.142, H + 0.247, 0, 0.319, 0.072, 1.921, car);
    for (const z of [-0.6, 0.6]) add("box", 6, len - 0.184, H + 0.113, z, 0.143, 0.269, 0.048, car);
  }
  pool(0, -0.797, 0, 7.92, 3.8);
  for (const x of [-wheel, wheel]) pool(x, -0.794, 0, 1.71, 4.28);
  const strip = many("box", 4, 32);
  const scene = many(q === 3 ? "gem" : q === 0 ? "disk" : "box", q === 2 ? 6 : 5, 23);
  actions.push((v) => {
    wheels.forEach((g) => {
      g.rotation.z = 4 * v;
    });
    car.position.y = -0.79 + 0.013 * sin(6 * v);
    for (let i = 0; i < 32; i++) {
      const x = (i % 16) * 2 - 16 + (((v / tau) * 8) % 1) * 2;
      strip(i, x, -0.814, i < 16 ? -2.21 : 2.19, i < 16 ? 1.61 : 0.801, 0.016, 0.063);
    }
    for (let i = 0; i < 23; i++) {
      const x = i * 1.79 - 20 + (((v / tau) * 5) % 1) * 1.79;
      if (q === 0) scene(i, x, -0.68, -5, 0.172, 1.22, 0.173);
      if (q === 1) scene(i, x, -0.19, -4, 0.105, 2.74, 0.192, 0, 0, 0.614 * (i % 2 ? 1 : -1));
      if (q === 2) scene(i, x, 0.351, -6, 0.235, 2.423, 1.14);
      if (q === 3) scene(i, x, -1.27, -6, 1.964, 0.929 + 0.671 * f[i % 22], 1.209, 0, 1.3 * i);
      if (q === 4) scene(i, x, -0.459, -3.61, 1.68, 0.32, 0.153);
    }
  });
}

export function goods({ s, add, group, path, actions, pool, turned, many }: Set3) {
  const { model: k, program: q, spec: f } = s;
  const main = group();
  const color = [7, 6, 11, 10, 2][q],
    trim = [11, 8, 6, 8, 3][q];
  const body = group(0, 0, 0, main);
  const r = 0.84 + f[9] * 0.18;
  const front = (mat: number, x: number, y: number, z: number, w: number, h: number) =>
    (add("disk", mat, x, y, z, w, h, w, body).rotation.x = pi / 2);
  let bottom = -1.38;
  if (k === 0) {
    const neck = 0.22 + 0.46 * f[3],
      h = 0.676 + 0.286 * f[1];
    turned(
      [
        [0, -1.42],
        [0.483, -1.42],
        [0.546, -1.308],
        [r, -0.35],
        [r * (0.411 + 0.52 * f[4]), 0.493],
        [neck, h],
        [neck, 1.34],
        [neck * 1.216, 1.421],
        [neck, 1.456],
        [neck - 0.051, 1.274],
        [0.014, 1.02],
      ],
      color,
      body,
    );
    add("disk", 6, 0, 1.318, 0, neck - 0.034, 0.011, neck - 0.034, body);
    for (const y of [1.166, 1.228, 1.29])
      add("loop", trim, 0, y, 0, neck * 1.039, neck * 1.039, 0.7, body).rotation.x = pi / 2;
    if (f[6] > 0.4)
      path(
        [
          [neck, 1.006, 0],
          [1.04, 0.921, 0],
          [1.128, 0.109, 0],
          [0.57, -0.291, 0],
        ],
        0.065,
        trim,
        body,
      );
  } else if (k === 1) {
    add("bow", color, 0, 0.125, 0, 1.211, 1.384, 1.873, body);
    add("bow", trim, 0, 0.116, 0, 1.167, 1.264, 1.99, body);
    for (const sign of [-1, 1]) {
      const cup = group(sign * 1.111, -0.686, 0, body);
      add("rod", trim, 0, 0.687, 0, 0.087, 0.394, 0.113, cup);
      add("orb", color, 0, 0, 0, 0.411, 0.716, 0.551, cup);
      add("orb", 6, -0.231 * sign, 0, 0, 0.289, 0.696, 0.559, cup);
      add("disk", trim, 0.359 * sign, 0, 0, 0.305, 0.065, 0.358, cup).rotation.z = pi / 2;
      actions.push((v, p) => {
        cup.rotation.y = sign * (0.286 + 0.48 * p + 0.136 * sin(v));
      });
    }
  } else if (k === 2) {
    bottom = -0.519;
    add("soft", color, 0, -0.306, 0, 3.411, 0.438, 2.746, body);
    const disc = group(-0.278, -0.054, 0, body);
    add("disk", trim, 0, 0, 0, 1.164, 0.133, 1.164, disc);
    add("disk", 6, 0, 0.09, 0, 1.162, 0.041, 1.162, disc);
    add("disk", 3, 0, 0.122, 0, 0.391, 0.028, 0.391, disc);
    add("box", 7, 0, 0.138, 0.143, 0.349, 0.012, 0.034, disc);
    for (let j = 0; j < 9; j++)
      add("loop", 9, 0, 0.109, 0, 0.446 + 0.082 * j, 0.446 + 0.082 * j, 0.12, disc).rotation.x =
        pi / 2;
    path(
      [
        [1.28, 0, -0.816],
        [1.28, 0.396, -0.833],
        [0.628, 0.347, 0.441],
      ],
      0.039,
      8,
      body,
    );
    add("soft", 5, 0.641, 0.258, 0.428, 0.139, 0.221, 0.241, body);
    actions.push((v) => {
      disc.rotation.y = -2 * v;
    });
  } else if (k === 3) {
    bottom = -1.023;
    add("soft", 6, 0, -0.072, 0, 3.029, 1.837, 0.946, body);
    add("soft", color, 0, 0.729, 0, 3.057, 0.482, 0.981, body);
    add("soft", trim, 0, -0.934, 0, 3.042, 0.16, 0.961, body);
    add("disk", trim, -1, 0.998, 0, 0.282, 0.191, 0.282, body);
    add("soft", 9, 1.013, 0.748, 0.481, 0.721, 0.361, 0.119, body);
    for (let i = 0; i < 8; i++)
      front(
        [8, 6, 6, 6, 8, 6, 9, 9][i],
        -0.083,
        -0.121,
        0.511 + i * 0.131,
        [0.83, 0.763, 0.763, 0.763, 0.746, 0.702, 0.51, 0.351][i],
        0.144,
      );
    const knurls = many("box", 5, 64, body);
    for (let i = 0; i < 64; i++)
      knurls(
        i,
        0.764 * cos((i * pi) / 32) - 0.083,
        0.764 * sin((i * pi) / 32) - 0.121,
        0.81,
        0.036,
        0.038,
        0.296,
        0,
        0,
        (i * pi) / 32,
      );
    add("orb", 9, -0.083, -0.121, 1.509, 0.317, 0.317, 0.082, body);
  } else if (k === 4) {
    add("soft", 10, 0, -0.394, 0, 1.967, 1.991, 1.047, body);
    add("soft", 4, 0, -0.338, 0.528, 1.136, 0.972, 0.022, body);
    for (let i = 0; i < 4; i++)
      add(
        "box",
        5,
        0,
        -0.087 - i * 0.154,
        0.545,
        i === 0 ? 0.681 : 0.441,
        i === 0 ? 0.052 : 0.017,
        0.01,
        body,
      );
    add("disk", 8, 0, 0.749, 0, 0.317, 0.346, 0.317, body);
    const cap = add("disk", color, 0, 1.106, 0, 0.481, 0.561, 0.481, body);
    actions.push((v, p) => {
      cap.position.y = 1.151 + 0.351 * p + 0.076 * cos(v);
    });
  } else if (k === 5) {
    bottom = -1.963;
    add("soft", 5, 0, 0, 0, 1.001, 3.918, 0.189, body);
    front(trim, 0, 0, 0.14, 1.126, 0.394);
    front(color, 0, 0, 0.355, 1.026, 0.079);
    const ticks = many("box", q === 0 ? 6 : 7, 60, body);
    for (let j = 0; j < 60; j++) {
      const a = (tau * j) / 60;
      ticks(j, 0.884 * cos(a), 0.884 * sin(a), 0.419, j % 5 ? 0.043 : 0.156, 0.026, 0.012, 0, 0, a);
    }
    for (let j = 0; j < 3; j++) {
      const knob = group(0, 0, 0.452 + j * 0.033, body);
      add(
        "box",
        j === 2 ? 3 : trim,
        0,
        0.281,
        0,
        j === 2 ? 0.028 : 0.062,
        0.852 - 0.101 * j,
        0.014,
        knob,
      );
      actions.push((v, p, t) => {
        knob.rotation.z = -[1.16 + t * 0.05, 4.913 + t, v * 2][j];
      });
    }
    front(trim, 0, 0, 0.575, 0.081, 0.096);
  } else if (k === 6) {
    add("soft", color, 0, 0, 0, 1.926, 2.794, 1.267, body);
    for (const [y, w] of [
      [0.768, 0.42],
      [-0.472, 0.71],
    ]) {
      front(trim, 0, y, 0.624, w + 0.074, 0.084);
      front(6, 0, y, 0.683, w, 0.122);
      front(5, 0, y, 0.747, w * 0.761, 0.061);
      const dome = add("orb", 9, 0, y, 0.771, w * 0.442, w * 0.442, 0.139, body);
      actions.push((v) => {
        dome.position.z = 0.771 + 0.074 * sin(v * 8);
      });
    }
  } else if (k === 7) {
    add("disk", color, 0, -1.274, 0, 0.899, 0.204, 0.899, body);
    path(
      [
        [-0.29, -1.181, 0],
        [-0.881, 0.612, 0],
        [-0.666, 1.138, 0],
        [0.306, 1.228, 0],
      ],
      0.063,
      trim,
      body,
    );
    const shade = group(0.446, 1.323, 0, body);
    turned(
      [
        [0.858, -0.798],
        [0.886, -0.742],
        [0.372, 0.028],
        [0.189, 0.162],
        [0, 0.167],
      ],
      color,
      shade,
    );
    add("orb", 16, 0, -0.701, 0, 0.397, 0.397, 0.397, shade);
    actions.push((v, p) => {
      shade.rotation.z = -0.199 + 0.313 * cos(v) + 0.49 * p;
    });
  } else if (k === 8) {
    bottom = -1.793;
    for (let j = 0; j < 3; j++) {
      const pen = group((j - 1) * 0.641, 0, 0, body);
      add("disk", j === 0 ? color : j === 1 ? trim : 10, 0, 0, 0, 0.177, 2.708, 0.177, pen);
      add("cone", 8, 0, -1.549, 0, 0.18, 0.422, 0.18, pen).rotation.x = pi;
      add("disk", trim, 0, 1.425, 0, 0.192, 0.183, 0.192, pen);
      add("soft", 8, 0, 1.07, 0.194, 0.077, 0.906, 0.087, pen);
      actions.push((v, p) => {
        pen.rotation.z = (j - 1) * (0.236 * p + 0.126);
        pen.position.y = 0.114 * sin(v + j);
      });
    }
  } else {
    bottom = -1.003;
    add("soft", color, 0, 0, 0, 3.242, 2.012, 1.079, body);
    const grille = many("dot", 6, 208, body);
    for (let j = 0; j < 208; j++)
      grille(
        j,
        -1.381 + 0.118 * (j % 16),
        -0.71 + 0.118 * Math.floor(j / 16),
        0.547,
        0.039,
        0.039,
        0.01,
      );
    front(trim, 1.048, -0.317, 0.568, 0.36, 0.161);
    add("soft", 9, 1.031, 0.487, 0.544, 0.829, 0.449, 0.061, body);
    add("box", 16, 1.031, 0.487, 0.585, 0.672, 0.029, 0.021, body);
    add("rod", 8, -1.182, 1.431, 0, 0.028, 1.134, 0.028, body).rotation.z = 0.463;
  }
  pool(0, bottom, 0, 5.52, 3.919);
  actions.push((v, p, t) => {
    main.rotation.y = 0.283 * sin(t + f[4]) + 0.314 * (f[5] - 0.5);
  });
}
