import { pi, tau, type Set3 } from "./set";
const { sin, cos, max } = Math;
export function portrait({ s, add, group, many, path, pool, actions }: Set3) {
  const { model: k, program: q, spec: f } = s;
  const coif = [14, 6, 5, 14, 3, 6, 14, 5, 14, 6][k];
  const head = group(0, 0.02, 0);
  const scalp = group(0, 0.33, 0, head);
  const w = 0.836 + 0.119 * f[0];
  scalp.scale.set(w, 0.995 + 0.09 * f[1], 1);
  const jaw = add("orb", 12, 0, -0.28, 0.082, 0.84, 0.858, 0.76, scalp);
  add("orb", 12, 0, 0.14, 0, 0.971, 1.052, 0.869, scalp);
  add("orb", coif, 0, 0.47, -0.267, 1.021, 0.98, 0.89, scalp);
  add("rod", 12, 0, -0.929, -0.04, 0.34, 1.4, 0.34);
  add("orb", 2, 0, -1.668, -0.09, 1.53, 0.601, 0.83);
  add("disk", 3, 0, -1.31, -0.04, 0.528, 0.43, 0.527);
  add("tor", 8, 0, -1.103, -0.04, 0.497).rotation.x = pi / 2;
  for (let j = 0; j < 3; j++) add("dot", 8, 0, -1.48 - 0.166 * j, 0.735, 0.044);
  pool(0, -2.12, 0, 5.32, 2.5);
  const lips = group(0, -0.626, 0.803, scalp);
  const aperture = add("orb", 13, 0, 0, 0, 0.236, 0.055, 0.032, lips);
  const teeth = add("orb", 7, 0, 0.026, 0.018, 0.186, 0.018, 0.022, lips);
  const lip = add("orb", 15, 0, -0.046, -0.008, 0.18, 0.039, 0.052, lips);
  add("orb", 12, 0, -0.247, 0.841, 0.133, 0.187, 0.167, scalp);
  for (const sign of [-1, 1]) {
    add("orb", 12, 0.935 * sign, -0.184, -0.02, 0.229, 0.291, 0.19, scalp);
    add("orb", 15, sign * 0.991, -0.177, 0.11, 0.13, 0.174, 0.067, scalp);
    const brow = add("orb", coif, 0.387 * sign, 0.238, 0.832, 0.218, 0.051, 0.054, scalp);
    const eyes = group(0.362 * sign, -0.015, 0.807, scalp);
    eyes.rotation.y = sign * 0.277;
    add("orb", 7, 0, 0, 0, 0.203, 0.138, 0.052, eyes);
    const iris = group(0, 0, 0.049, eyes);
    add("orb", 5, 0, 0, 0, 0.111, 0.127, 0.027, iris);
    add("orb", 18, 0, 0, 0.014, 0.065, 0.089, 0.026, iris);
    add("dot", 16, -0.036, 0.043, 0.048, 0.027, 0.027, 0.013, iris);
    add("orb", 15, 0.53 * sign, -0.342, 0.654, 0.156, 0.053, 0.031, scalp).rotation.y = sign * 0.66;
    if (k === 3 || k === 8) {
      add("tor", 8, sign * 0.373, -0.015, 0.925, 0.29, 0.29, 0.25, scalp).rotation.y = 0.15 * sign;
      add("box", 8, 0, 0.019, 0.95, 0.18, 0.034, 0.047, scalp);
      path(
        [
          [sign * 0.65, 0, 0.881],
          [sign * 0.91, 0.04, 0.41],
          [sign * 0.98, 0, 0.057],
        ],
        0.022,
        8,
        scalp,
      );
    }
    if (k % 2 === 0) {
      const pendant = group(sign * 0.991, -0.363, 0.131, scalp);
      add("tor", 8, 0, -0.139, 0, 0.16, 0.16, 0.16, pendant);
      add("gem", 11, 0, -0.346, 0, 0.083, 0.146, 0.083, pendant);
      actions.push((v) => {
        pendant.rotation.z = 0.28 * sin(2 * v + sign);
      });
    }
    actions.push((v, p, t, e) => {
      const pulse = 1 - Math.pow(max(0, cos(5 * t + f[20])), 76);
      eyes.scale.y = (0.062 + 0.938 * pulse) * (q === 3 ? 0.62 : q === 2 ? 1.14 : 1);
      iris.position.set(0.055 * sin(t * 2 + f[18]) + 0.018 * e, 0.01 + 0.024 * cos(v), 0.049);
      brow.position.y = 0.243 + 0.047 * sin(v) + (q === 2 ? 0.1 : 0) + 0.024 * p * sign;
      brow.rotation.z = sign * ((q === 1 || q === 3 ? -0.17 : 0.019) + 0.16 * cos(v + sign * f[4]));
    });
  }
  const curls = 8 + Math.floor(7 * f[5]);
  const locks = many("orb", coif, curls, scalp);
  for (let i = 0; i < curls; i++) {
    const a = (tau * i) / curls;
    const side = ([4, 5, 7, 8].includes(k) ? 0.66 : 0.79) + 0.131 * f[i];
    locks(
      i,
      0.818 * cos(a),
      side + 0.153 * sin(3 * a),
      0.61 * sin(a),
      0.358,
      k === 7 ? 0.31 : 0.328,
      0.343,
      0,
      a,
      lean(a),
    );
  }
  function lean(a: number) {
    return f[10] - 0.5 + 0.26 * sin(a);
  }
  if (k === 0 || k === 2) {
    const r = k === 2 ? 0.57 : 0.361;
    add("orb", coif, 0, 1.434, -0.299, r, r, r, scalp);
    add("tor", 11, 0, 1.24, -0.299, r * 0.98, r * 0.98, r * 0.98, scalp).rotation.x = pi / 2;
  }
  if (k === 1 || k === 9) {
    add("bow", 8, 0, 0.014, -0.081, 1.23, 1.5, 0.992, scalp);
    for (const sign of [-1, 1]) {
      add("orb", 6, sign * 1.036, -0.133, 0, 0.276, 0.49, 0.441, scalp);
      add("orb", 10, sign * 1.14, -0.133, 0, 0.275, 0.394, 0.401, scalp);
    }
  }
  if (k === 4 || k === 5 || k === 7 || k === 8) {
    const cap = group(0, 1.23, 0, scalp);
    cap.rotation.z = lean(0) * 0.62;
    add("disk", k === 4 ? 7 : 2, 0, -0.21, 0, k === 7 ? 1.4 : 1.082, 0.129, 1.051, cap);
    add(
      k === 8 ? "cone" : "orb",
      2,
      0,
      k === 8 ? 0.617 : 0,
      0,
      1.081,
      k === 8 ? 1.58 : 0.48,
      0.92,
      cap,
    );
    add("tor", 3, 0, -0.119, 0, 1.02, 1, 0.74, cap).rotation.x = pi / 2;
    add("gem", 8, 0, -0.087, 0.962, 0.101, 0.148, 0.068, cap);
  }
  if (k === 6) {
    add("disk", 8, 0, 1.008, -0.08, 0.993, 0.24, 0.887, scalp);
    for (let i = 0; i < 8; i++)
      add(
        "cone",
        8,
        0.789 * sin((i * pi) / 4),
        1.341,
        0.728 * cos((i * pi) / 4) - 0.08,
        0.236,
        0.58,
        0.23,
        scalp,
      );
  }
  actions.push((v, p, t, e) => {
    const phrase = (1 + sin(v * 3 + 0.83 * sin(7 * t))) * 0.5;
    const a = [0.13, 0.046, 0.117, 0.036, 0.095][q] * phrase;
    const width = [0.159, 0.185, 0.105, 0.185, 0.306][q] + 0.019 * cos(v * 3);
    head.rotation.set(
      0.062 * sin(v) + 0.053 * p,
      0.21 * sin(t * 2) + 0.09 * cos(v),
      0.081 * cos(v + 0.4 * e),
    );
    head.position.y = 0.015 + 0.046 * sin(v);
    aperture.scale.set(width, 0.025 + a, 0.049);
    teeth.scale.set(width * 0.78, 0.009 + 0.018 * phrase, 0.024);
    teeth.position.y = 0.017 + 0.51 * a;
    lip.position.y = -0.037 - a;
    jaw.position.y = -0.28 - 0.4 * a;
  });
}

export function player({ s, add, group, path, actions, pool }: Set3) {
  const { model: k, program: q, spec: f } = s;
  const animal = [0, 1, 2, 5, 6, 7].includes(k);
  const coat = [7, 5, 2, 10, 2, 6, 3, 5, 10, 7][k];
  const main = group(0, -0.559, 0);
  const head = group(0, 0.926, 0, main);
  const mask = group(0, 0.226, 0, head);
  const radius = 0.71 + 0.17 * f[3];
  add(
    k === 3 ? "soft" : "orb",
    coat,
    0,
    0,
    0,
    k === 3 ? 1.23 : 0.624,
    k === 3 ? 1.18 : 0.77,
    k === 3 ? 0.79 : 0.505,
    main,
  );
  add("orb", k === 8 ? 3 : 7, 0, -0.027, 0.36, 0.437, 0.491, 0.184, main);
  if (k === 3) {
    add("soft", 10, 0, 0, 0, 1.71, 1.36, 1.26, mask);
    add("soft", 6, 0, 0.02, 0.611, 1.413, 0.845, 0.168, mask);
    add("rod", 8, 0, 0.913, 0, 0.026, 0.693, 0.026, mask);
    add("orb", 17, 0, 1.21, 0, 0.101, 0.101, 0.101, mask);
    for (let i = 0; i < 4; i++)
      add("box", i === 1 ? 17 : 4, i * 0.164 - 0.244, 0.029, 0.52, 0.083, 0.164, 0.085, main);
  } else {
    add("orb", coat, 0, 0, 0, radius, 0.751, 0.706, mask);
    if (k === 9) {
      add("orb", 9, 0, 0, 0.34, 0.711, 0.631, 0.536, mask);
      add("tor", 8, 0, -0.65, 0, 0.46, 0.46, 0.56, mask).rotation.x = pi / 2;
      add("soft", 5, 0, 0.391, -0.62, 1.14, 1.48, 0.61, main);
    } else {
      if (animal || k === 4) add("orb", 7, 0, -0.148, 0.452, 0.666, 0.518, 0.266, mask);
      if (k === 2 || k === 5)
        add("cone", 3, 0, -0.166, 0.76, 0.137, 0.283, 0.172, mask).rotation.x = pi / 2;
      else
        add("orb", k === 4 ? 3 : 6, 0, -0.139, 0.724, k === 4 ? 0.158 : 0.099, 0.087, 0.09, mask);
      if (k === 4) {
        add("disk", 6, 0, 0.601, 0, 0.849, 0.081, 0.772, mask);
        add("disk", 6, 0, 0.864, 0, 0.542, 0.462, 0.548, mask);
        add("disk", 3, 0, 0.757, 0, 0.543, 0.105, 0.552, mask);
      }
    }
  }
  add("tor", 11, 0, 0.512, 0, 0.511, 0.423, 1.26, main).rotation.x = pi / 2;
  for (const sign of [-1, 1]) {
    const ear = group(sign * 0.484, 0.443, 0, mask);
    const eye = group(sign * 0.274, 0.034, k === 9 ? 0.824 : 0.673, mask);
    if (k === 0 || k === 1 || k === 6 || k === 7) {
      const r = k === 0 ? 0.63 : k === 1 ? 0.269 : 0.407;
      const shape = k > 1 ? "cone" : "orb";
      add(shape, coat, 0, r * 0.649, 0, 0.241, r, 0.216, ear);
      add(shape, 15, 0, r * 0.689, 0.096, 0.148, r * 0.721, 0.14, ear);
    }
    if (k === 8)
      path(
        [
          [0, 0, 0],
          [sign * 0.082, 0.44, 0],
          [sign * 0.19, 0.52, 0.029],
        ],
        0.026,
        6,
        ear,
      );
    if (k === 2) add("tor", 4, 0, 0, 0, 0.238, 0.238, 0.238, eye);
    add("orb", k === 3 || k === 9 ? 16 : 6, 0, 0, 0, k === 2 ? 0.176 : 0.082, 0.128, 0.062, eye);
    add("dot", 16, -0.024, 0.042, 0.054, 0.026, 0.026, 0.021, eye);
    const hand = group(sign * 0.547, 0.319, 0, main);
    const leg = group(sign * 0.279, -0.52, 0, main);
    const wing = k === 8 || k === 2;
    add(
      "orb",
      wing ? 11 : coat,
      0,
      -0.362,
      0,
      wing ? 0.293 : 0.169,
      wing ? 0.711 : 0.474,
      0.219,
      hand,
    );
    if (!wing) add("orb", k === 3 ? 8 : coat, 0, -0.779, 0, 0.193, 0.209, 0.205, hand);
    add("rod", k === 3 ? 8 : coat, 0, -0.266, 0, 0.149, 0.518, 0.149, leg);
    add("orb", k === 5 || k === 2 ? 3 : 6, 0, -0.549, 0.104, 0.218, 0.175, 0.347, leg);
    actions.push((v, p, t, e) => {
      eye.scale.y = 1 - 0.943 * Math.pow(max(0, cos(4 * t + f[19])), 82);
      ear.rotation.z = -sign * (0.322 + 0.123 * cos(v + sign * 0.514));
      const step = sin(2 * v);
      hand.rotation.z =
        sign *
        (wing
          ? 1.025 + 0.73 * sin(v * 3)
          : [
              0.994 + 0.67 * sin(2 * v + sign),
              sign > 0 ? 2.361 + 0.34 * step : 0.396,
              0.881 + 0.72 * sin(v),
              0.37,
              0.29,
            ][q] +
            e * 0.076);
      hand.rotation.x = 0.24 + sign * step * [0.271, 0.124, 0.343, 0.195, 0.799][q];
      leg.rotation.x = sign * step * [0.328, 0.048, 0.346, 0.071, 0.754][q];
      leg.rotation.z = sign * (q === 2 ? 0.25 + 0.41 * max(0, sin(v)) : 0.084 + p * 0.062);
    });
  }
  pool(0, -1.836, 0, 4.1, 2.68);
  add("disk", 5, 0, -1.861, 0, 1.498, 0.168, 1.498);
  add("disk", 4, 0, -1.77, 0, 1.492, 0.055, 1.492);
  actions.push((v, p, t) => {
    main.position.y = -0.505 + (q === 2 ? 0.712 * max(0, sin(v)) ** 2 : 0.108 * sin(v * 2) ** 2);
    main.rotation.set(
      q === 3 ? 0.314 + 0.38 * cos(v) : 0.029,
      0.28 * sin(v),
      q === 0 ? 0.172 * cos(v) : 0.042 * sin(v),
    );
    head.rotation.set(0.109 * cos(v), 0.273 * sin(2 * t), 0.149 * sin(v + 0.333));
  });
}
