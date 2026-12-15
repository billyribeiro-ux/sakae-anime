import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { Site } from "../catalog";

const pi = Math.PI,
  tau = pi * 2;
type Mat = T.Material;
type XYZ = [number, number, number];

// Tinted grain is baked locally to keep repeatable, seamless surface detail.
function grain(seed: number, timber = false) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 256; x++) {
      seed = (1664525 * seed + 1013904223) >>> 0;
      const b =
        255 -
        (35 * seed) / 4294967296 -
        (timber
          ? 18 + 18 * Math.sin(y * 0.74 + Math.sin(x * 0.025) * 1.3 + Math.sin(y * 0.24) * 2)
          : 0);
      const i = 4 * (y * 256 + x);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = b;
      img.data[i + 3] = 255;
    }
  ctx.putImageData(img, 0, 0);
  return new T.CanvasTexture(c);
}
export function kit(s: Site) {
  const root = new T.Group();
  const grainMap = grain(s.seed),
    woodMap = grain(s.seed, true);
  const materials: T.Material[] = [];
  function finish(color: string, shine = 16, specular = 0x252525, map: T.Texture | null = null) {
    const m = new T.MeshPhongMaterial({ color, shininess: shine, specular, map });
    materials.push(m);
    return m;
  }
  const paper = finish("#ede4d4", 6, 0x17181a, grainMap),
    charcoal = finish("#161820", 45, 0x333336, grainMap);
  const rubber = finish("#0d1014", 9, 0x101217),
    metal = finish("#b6bcc3", 68, 0xc2c2bb);
  const bronze = finish("#b2834f", 76, 0xeec993),
    glass = finish("#152a34", 116, 0xfaffff);
  const oak = finish(
    ["#b17241", "#8b4c2b", "#deaf7b", "#995f44"][s.variant % 4],
    18,
    0x202020,
    woodMap,
  );
  const trim = finish(s.accent, 54, 0x777575, grainMap);
  const enamel = finish("#d8d3bf", 50, 0x67615b);
  let part = root;
  const segments: { group: T.Group; offset: T.Vector3; name: string }[] = [];
  function layer(name: string, x: number, y: number, z: number) {
    part = new T.Group();
    root.add(part);
    segments.push({ group: part, offset: new T.Vector3(x, y, z), name });
  }
  function add(g: T.BufferGeometry, m: Mat, x: number, y: number, z: number) {
    const obj = new T.Mesh(g, m);
    obj.position.set(x, y, z);
    obj.castShadow = true;
    obj.receiveShadow = true;
    part.add(obj);
    return obj;
  }
  function box(m: Mat, x: number, y: number, z: number, w: number, h: number, d: number, r = 0) {
    return add(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m, x, y, z);
  }
  function cyl(m: Mat, x: number, y: number, z: number, r: number, h: number, rBottom = r) {
    return add(new T.CylinderGeometry(r, rBottom, h, 48), m, x, y, z);
  }
  function disc(m: Mat, x: number, y: number, z: number, r: number, h: number, rBottom = r) {
    const o = cyl(m, x, y, z, r, h, rBottom);
    o.rotation.x = pi / 2;
    return o;
  }
  function ring(m: Mat, x: number, y: number, z: number, r: number, wire: number) {
    return add(new T.TorusGeometry(r, wire, 10, 64), m, x, y, z);
  }
  function ball(m: Mat, x: number, y: number, z: number, r: number) {
    return add(new T.SphereGeometry(r, 32, 20), m, x, y, z);
  }
  function bar(m: Mat, a: XYZ, b: XYZ, r: number) {
    const v = new T.Vector3(...a),
      w = new T.Vector3(...b);
    const mid = v.clone().lerp(w, 0.5);
    const o = cyl(m, mid.x, mid.y, mid.z, r, v.distanceTo(w));
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), w.sub(v).normalize());
    return o;
  }
  function product() {
    const v = s.variant;
    const bright = v % 2 === 0 ? bronze : metal;
    const skin = v % 3 === 0 ? trim : enamel;
    const radius = 0.89 + v * 0.016;
    switch (s.style) {
      case 0: {
        layer("Bayonet", 0, 0, -1);
        disc(metal, 0, 0, -1.12, 0.8, 0.21);
        disc(charcoal, 0, 0, -0.87, radius, 0.4);
        ring(bright, 0, 0, -0.81, radius, 0.023);
        layer("Focus barrel", 0, 0, 0);
        disc(charcoal, 0, 0, -0.1, radius, 0.98);
        for (let j = 0; j < 84; j++) {
          const a = (j * tau) / 84;
          const b = box(
            rubber,
            Math.sin(a) * radius,
            Math.cos(a) * radius,
            -0.13,
            0.036,
            0.055,
            0.71,
          );
          b.rotation.z = -a;
        }
        ring(trim, 0, 0, 0.28, radius, 0.022);
        layer("Aperture", 0, 0, 0.67);
        disc(skin, 0, 0, 0.59, radius * 0.98, 0.39);
        for (let j = 0; j < 40; j++) {
          const a = (j * tau) / 40;
          const b = box(
            charcoal,
            Math.sin(a) * radius * 0.98,
            Math.cos(a) * radius * 0.98,
            0.57,
            0.019,
            0.015,
            j % 5 ? 0.08 : 0.2,
          );
          b.rotation.z = -a;
        }
        layer("Front element", 0, 0, 1.41);
        disc(charcoal, 0, 0, 0.88, radius * 1.04, 0.22);
        ring(bright, 0, 0, 0.99, radius * 0.91, 0.025);
        ring(rubber, 0, 0, 0.99, radius * 0.82, 0.072);
        ball(glass, 0, 0, 0.98, radius * 0.77).scale.z = 0.27;
        break;
      }
      case 1: {
        layer("Cabinet", 0, 0, -0.46);
        box(v % 2 ? oak : enamel, 0, 0, 0, 2.1, 3.3, 1.78, 0.105);
        layer("Baffle", 0, 0, 0.32);
        box(charcoal, 0, 0, 0.89, 1.97, 3.12, 0.21, 0.06);
        layer("Driver assembly", 0, 0, 1.17);
        for (const [y, r] of [
          [-0.55, 0.81],
          [0.88, 0.45],
        ]) {
          disc(rubber, 0, y, 1, r, 0.18);
          disc(v % 2 ? metal : skin, 0, y, 1.1, r * 0.82, 0.15, r * 0.7);
          ring(rubber, 0, y, 1.15, r * 0.88, 0.067);
          ring(bright, 0, y, 1.18, r * 0.95, 0.018);
          ball(charcoal, 0, y, 1.16, r * 0.38).scale.z = 0.48;
        }
        for (const x of [-0.82, 0.82])
          for (const y of [-1.39, 1.39]) disc(metal, x, y, 1.01, 0.042, 0.04);
        break;
      }
      case 2: {
        layer("Bracelet", 0, 0, -0.48);
        for (const sign of [-1, 1])
          for (let i = 0; i < 6; i++) {
            const a = 0.22 * i;
            box(
              i % 2 ? metal : bright,
              0,
              sign * (0.98 + i * 0.206),
              -0.46 - 1.3 * (1 - Math.cos(a)),
              1.14 - i * 0.042,
              0.225,
              0.23,
              0.04,
            ).rotation.x = -sign * a;
          }
        layer("Case and crown", 0, 0, 0);
        disc(bright, 0, 0, 0, 1.19, 0.54);
        cyl(bright, 1.24, 0, 0, 0.136, 0.19).rotation.z = pi / 2;
        ring(metal, 0, 0, 0.26, 1.11, 0.094);
        layer("Dial", 0, 0, 0.73);
        disc(v % 2 ? paper : charcoal, 0, 0, 0.285, 1.02, 0.06);
        for (let i = 0; i < 60; i++) {
          const a = (i * tau) / 60;
          box(
            i % 5 ? metal : bright,
            0.902 * Math.sin(a),
            0.902 * Math.cos(a),
            0.335,
            i % 5 ? 0.014 : 0.052,
            i % 5 ? 0.071 : 0.183,
            0.025,
          ).rotation.z = -a;
        }
        layer("Movement", 0, 0, 1.24);
        for (const [a, l, w, m, z] of [
          [-1.03, 0.6, 0.074, bright, 0.364],
          [1.04, 0.85, 0.058, bright, 0.4],
          [v * 0.488 + 2, 0.93, 0.022, trim, 0.44],
        ] as const) {
          bar(m, [0, 0, z], [Math.sin(a) * l, Math.cos(a) * l, z], w / 2);
        }
        disc(trim, 0, 0, 0.463, 0.075, 0.04);
        break;
      }
      case 3: {
        layer("Weighted base", 0, -0.55, 0);
        cyl(skin, 0, -1.27, 0, 0.73, 0.225, 0.82);
        cyl(bright, 0, -1.125, 0, 0.56, 0.065);
        layer("Column", 0, 0, 0);
        cyl(bright, 0, -0.23, 0, 0.085, 1.78);
        cyl(oak, 0, -0.68, 0, 0.178, 0.89, 0.24);
        layer("Diffuser", 0, 0.45, 0);
        ball(paper, 0, 0.56, 0, 0.51);
        layer("Reflector", 0, 1, 0);
        const shade = add(new T.SphereGeometry(1.22, 54, 30, 0, tau, 0, pi / 2), skin, 0, 0.52, 0);
        skin.side = T.DoubleSide;
        shade.scale.y = 0.63 + v * 0.035;
        ring(bright, 0, 0.52, 0, 1.221, 0.026).rotation.x = pi / 2;
        break;
      }
      case 4: {
        layer("Plinth", 0, -0.54, 0);
        box(v % 2 ? oak : skin, 0, -0.24, 0, 3.95, 0.56, 3.06, 0.1);
        for (const x of [-1.53, 1.53])
          for (const z of [-1.13, 1.13]) cyl(rubber, x, -0.58, z, 0.23, 0.19);
        layer("Platter", 0, 0, 0);
        cyl(metal, -0.36, 0.1, 0, 1.37, 0.18);
        cyl(rubber, -0.36, 0.202, 0, 1.35, 0.036);
        layer("Record", 0, 0.68, 0);
        cyl(charcoal, -0.36, 0.243, 0, 1.31, 0.032);
        for (let k = 0; k < 18; k++)
          ring(rubber, -0.36, 0.262, 0, 0.51 + 0.044 * k, 0.006).rotation.x = pi / 2;
        cyl(trim, -0.36, 0.267, 0, 0.421, 0.012);
        cyl(bright, -0.36, 0.295, 0, 0.04, 0.1);
        layer("Tonearm", 0.24, 1, 0);
        cyl(bright, 1.47, 0.218, -0.83, 0.23, 0.36);
        bar(metal, [1.47, 0.42, -0.83], [0.535, 0.42, 1.004], 0.044);
        box(skin, 0.554, 0.398, 0.97, 0.18, 0.14, 0.41, 0.025).rotation.y = -0.58;
        cyl(bright, 1.57, 0.11, 1.12, 0.136, 0.131);
        break;
      }
      case 5: {
        layer("Spring band", 0, 0.58, 0);
        for (const z of [-0.145, 0.145]) {
          add(new T.TorusGeometry(1.21, 0.068, 10, 60, pi), bright, 0, 0.23, z);
        }
        add(new T.TorusGeometry(1.13, 0.155, 12, 60, pi * 0.79), rubber, 0, 0.205, 0).rotation.z =
          0.105 * pi;
        for (const k of [-1, 1]) {
          layer(k === 1 ? "Right earcup" : "Left earcup", k * 0.55, 0, 0);
          cyl(metal, k * 1.21, 0.004, 0, 0.091, 0.59);
          for (const [x, r, h, m] of [
            [1.12, 0.74, 0.45, skin],
            [0.815, 0.712, 0.187, rubber],
            [1.361, 0.52, 0.087, bright],
          ] as const) {
            const cup = cyl(m, k * x, -0.502, 0, r, h);
            cup.rotation.z = pi / 2;
            cup.scale.z = 0.81;
          }
          ring(charcoal, k * 0.698, -0.502, 0, 0.501, 0.179).rotation.y = pi / 2;
        }
        break;
      }
      case 6: {
        layer("Drip tray", 0, -0.64, 0);
        box(bright, 0, -1.13, 0.12, 2.75, 0.27, 2.07, 0.079);
        for (let j = 0; j < 12; j++) box(rubber, 0, -0.984, 0.114 + j * 0.076, 2.36, 0.026, 0.033);
        layer("Housing", 0, 0, 0);
        box(skin, 0, 0.029, -0.62, 2.7, 2.36, 0.78, 0.13);
        box(skin, 0, 0.85, 0.17, 2.7, 1.1, 1.95, 0.12);
        disc(metal, 0, 0.89, 1.162, 0.34, 0.08);
        disc(paper, 0, 0.89, 1.214, 0.28, 0.032);
        bar(charcoal, [0, 0.89, 1.24], [0.124, 1.04, 1.24], 0.016);
        for (const x of [-0.96, 0.96]) disc(charcoal, x, 0.859, 1.18, 0.163, 0.167);
        layer("Group head", 0, 0.74, 0.41);
        cyl(bright, -0.32, 0.195, 0.619, 0.44, 0.277);
        cyl(rubber, -0.32, 0.026, 0.619, 0.326, 0.13);
        bar(oak, [-0.32, 0.07, 0.62], [-1.349, 0.07, 1.83], 0.081);
        bar(metal, [0.938, 0.28, 0.639], [0.874, -0.645, 1.081], 0.048);
        break;
      }
      case 7: {
        layer("Body", 0, 0, -0.42);
        box(skin, 0, 0, 0, 3.47, 1.99, 0.98, 0.154);
        box(charcoal, 0, -0.113, 0.06, 3.48, 1.351, 0.95, 0.09);
        box(rubber, -1.322, -0.09, 0.54, 0.687, 1.418, 0.369, 0.1);
        box(glass, 0.91, 0.772, 0.496, 0.883, 0.291, 0.12, 0.027);
        for (const x of [-1.04, 0.981]) cyl(bright, x, 1.031, 0, 0.339, 0.171);
        layer("Lens mount", 0, 0, 0.43);
        disc(metal, 0.09, -0.061, 0.602, 0.795, 0.3);
        layer("Optical assembly", 0, 0, 1.28);
        disc(charcoal, 0.09, -0.061, 0.939, 0.721, 0.52);
        ring(trim, 0.09, -0.061, 1.167, 0.694, 0.033);
        disc(bright, 0.09, -0.061, 1.219, 0.617, 0.085);
        ball(glass, 0.09, -0.061, 1.255, 0.539).scale.z = 0.38;
        break;
      }
      case 8: {
        layer("Flacon", 0, -0.51, 0);
        box(skin, 0, -0.281, 0, 1.989, 2.43, 1.152, 0.212);
        box(paper, 0, -0.214, 0.583, 1.197, 1.157, 0.012);
        for (let j = 0; j < 6; j++)
          box(bright, 0, -0.08 - j * 0.085, 0.602, j === 0 ? 0.68 : 0.379, 0.019, 0.008);
        ring(bright, 0, 0.139, 0.602, 0.123, 0.038);
        layer("Atomiser", 0, 0.177, 0);
        cyl(bright, 0, 1.03, 0, 0.323, 0.251);
        cyl(metal, 0, 1.228, 0, 0.196, 0.25);
        layer("Stopper", 0, 0.848, 0);
        cyl(v % 2 ? oak : charcoal, 0, 1.419, 0, 0.488, 0.59);
        cyl(bright, 0, 1.724, 0, 0.51, 0.045);
        break;
      }
      case 9: {
        layer("Chassis", 0, -0.459, 0);
        box(enamel, 0, -0.194, 0, 5.83, 0.42, 2.289, 0.13);
        layer("Switch plate", 0, 0.052, 0);
        box(charcoal, 0, 0.035, 0, 5.665, 0.125, 2.148, 0.049);
        layer("Keycaps", 0, 0.78, 0);
        for (let j = 0; j < 5; j++)
          for (let i = 0; i < 14; i++) {
            if (j === 4 && i > 3 && i < 10) continue;
            const long = j === 4 && i === 3;
            box(
              long || (i === 0 && j === 0) ? trim : j < 1 || i === 13 ? charcoal : paper,
              long ? 0 : (i - 6.5) * 0.4,
              0.204,
              (j - 2) * 0.402,
              long ? 2.739 : 0.368,
              0.215,
              0.365,
              0.04,
            );
          }
        break;
      }
    }
  }

  function space() {
    const k = s.style,
      v = s.variant;
    const stone = finish(
      [
        "#ccbfa4",
        "#dfd6c5",
        "#db815d",
        "#d2dbcf",
        "#a18068",
        "#a99988",
        "#dfcb9d",
        "#ad7d57",
        "#bbb9a8",
        "#ead6c6",
      ][k],
      6,
      0x1b1815,
      grainMap,
    );
    const frame = k === 5 || k === 3 ? charcoal : k === 6 || k === 4 ? oak : stone;
    const water = finish(k === 9 ? "#429a9c" : "#307e78", 65, 0x97e7ed);
    const green = finish("#495b2f", 9, 0x161911, grainMap);
    const ground = k === 8 ? green : k === 4 || k === 6 || k === 7 ? oak : k === 1 ? paper : stone;
    const repeat = (n: number, fn: (j: number) => void) => {
      for (let j = 0; j < n; j++) fn(j);
    };
    box(ground, 0, -0.135, -2, 20, 0.26, 23);
    const empty = [0, 2, 3, 8, 9].includes(k);
    const h = 4.3 + v * 0.085;
    const depth = 3.25 + v * 0.073;
    const sides = [-1, 1];
    if (!empty) box(k === 5 ? charcoal : paper, 0, h + 0.12, -2, 14, 0.21, 22);
    if (k !== 8)
      for (const sign of sides) {
        if (!empty || k === 2) {
          box(stone, sign * 6, h * 0.5, -2, 0.27, h, 22);
          box(frame, sign * 5.79, 0.18, -2, 0.16, 0.34, 22);
        }
        if (k === 1 || k === 4 || k === 7) box(frame, sign * depth, h * 0.49, -1, 0.16, h, 20);
        for (let j = 0; j < 7; j++) {
          const z = 7 - j * 2.82;
          if (k === 0 || k === 2) {
            const x = sign * depth;
            cyl(stone, x, h * 0.5, z, 0.263, h, 0.327);
            for (const y of [0.13, 0.335, h - 0.36, h - 0.18])
              cyl(paper, x, y, z, y === 0.13 || y === h - 0.18 ? 0.517 : 0.421, 0.179);
            if (k === 2 && j > 0)
              add(
                new T.TorusGeometry(1.41, 0.229, 8, 32, pi),
                stone,
                x,
                h - 1.51,
                z + 1.41,
              ).rotation.y = pi / 2;
          }
          if (k === 1 || k === 4 || k === 5 || k === 6 || k === 7) {
            const x = sign * (k === 5 || k === 6 ? 4.99 : depth - 0.28);
            box(frame, x, h / 2, z, 0.34, h, 0.28);
            if (k === 1) {
              box(v % 2 ? oak : charcoal, x, 2.176, z - 1.32, 0.17, 2.54, 1.879);
              box(paper, x - sign * 0.1, 2.176, z - 1.32, 0.045, 2.38, 1.71);
              box(
                [trim, glass, bronze][j % 3],
                x - sign * 0.131,
                2.176,
                z - 1.32,
                0.034,
                1.82,
                1.19,
              );
              disc(metal, 0, h - 0.28, z, 0.149, 0.41).rotation.x = 0;
            }
            if (k === 4) {
              for (let m = 0; m < 6; m++) {
                box(oak, x, (h * (m + 1)) / 7, z - 1.392, 0.541, 0.063, 2.784);
                for (let q = 0; q < 6; q++)
                  box(
                    [glass, bronze, oak, enamel, trim, charcoal][(m * 7 + q * 3 + j + v) % 6],
                    x,
                    (h * (m + 0.528)) / 7,
                    z - 0.24 - q * 0.46,
                    0.44,
                    0.44 + ((m + j + q) % 3) * 0.029,
                    0.45,
                  );
              }
            }
            if (k === 5 || k === 6) {
              box(paper, x, h * 0.48, z - 1.41, 0.084, h * 0.83, 2.739);
              for (let m = 0; m < 5; m++)
                box(frame, x - sign * 0.09, 0.53 + m * 0.85, z - 1.41, 0.137, 0.038, 2.82);
            }
            if (k === 7) {
              for (let m = 0; m < 7; m++)
                box(
                  m % 2 ? bronze : oak,
                  x - sign * 0.125,
                  h * 0.49,
                  z - 0.21 - m * 0.386,
                  0.13,
                  h * 0.82,
                  0.085,
                );
            }
          }
          if (k === 3 || k === 9) {
            const x = sign * depth * 1.21;
            box(frame, x, h * 0.5, z, 0.139, h, 0.18);
            box(frame, x, h * 0.78, z - 1.408, 0.11, 0.073, 2.82);
          }
          if (k === 0 || k === 3 || k === 5 || k === 6 || k === 9)
            box(frame, 0, h, z, depth * 2.61, 0.23, 0.174);
        }
        if (empty) box(frame, sign * depth, h, -2, 0.933, 0.455, 21);
      }
    if (!empty || k === 2) {
      box(stone, 0, h * 0.5, -11.87, 13, h, 0.24);
      box(frame, 0, 2.17, -11.65, 5.15, 3.91, 0.21);
    }
    if (k === 0 || k === 2 || k === 8 || k === 9) {
      const hedge = k === 8 ? 4.21 : 6.55;
      for (const sign of sides)
        for (let j = 0; j < 8; j++) {
          const x = sign * (hedge + 0.36 * Math.cos(j * 3.6 + v)),
            z = 6 - j * 2.46;
          const tall = 1 + 0.14 * Math.cos(v + j);
          cyl(oak, x, 1.35, z, 0.063, 2.7, 0.157);
          ball(green, x, tall * 2.53, z, 0.91).scale.set(0.82, tall * 2.138, 0.83);
        }
    }
    if (k === 9 || k === 2) {
      box(water, 0, 0.021, -3, 4, 0.04, 15);
      repeat(32, (j) =>
        box(
          j % 4 === 0 ? paper : water,
          1.43 * Math.sin(j * 73.92),
          0.044,
          -10.14 + 0.441 * j,
          0.22 + 0.33 * Math.abs(Math.cos(1.7 * j)),
          0.004,
          0.021,
        ),
      );
      for (const sign of sides) box(paper, sign * 2.14, 0.05, -3, 0.28, 0.11, 15);
    }
    if (k === 3 || k === 4 || k === 5 || k === 6) {
      box(oak, 0, k === 6 ? 0.43 : 0.81, -2, 3.694, 0.148, 1.62, 0.051);
      for (const x of [-1.52, 1.52])
        for (const z of [-2.54, -1.46])
          box(frame, x, k === 6 ? 0.224 : 0.389, z, 0.172, k === 6 ? 0.43 : 0.78, 0.164);
      for (let j = 0; j < 4; j++)
        cyl(
          [trim, bronze, stone, glass][j],
          (j - 1.5) * 0.43,
          (k === 6 ? 0.5 : 0.89) + 0.136 + j * 0.072,
          -2.12,
          0.139,
          0.271 + j * 0.144,
          0.162,
        );
    }
    if (k === 7) {
      box(stone, 0, 0.389, -8.51, 6.37, 0.78, 6);
      for (let j = 0; j < 6; j++)
        for (let i = 0; i < 6; i++) {
          const x = (i < 3 ? -1 : 1) * (0.921 + (i % 3) * 0.847),
            z = -3.94 + j * 1.46;
          box(charcoal, x, 0.358, z, 0.714, 0.487, 0.711);
          box(trim, x, 0.73, z + 0.29, 0.72, 0.885, 0.171, 0.065);
        }
    }
    if (![3, 8, 9].includes(k)) {
      for (let i = 0; i < 3; i++) {
        const z = -5 + i * 4;
        bar(charcoal, [0, h, z], [0, h - 0.701, z], 0.013);
        cyl(bronze, 0, h - 0.768, z, 0.077, 0.211, 0.39);
        cyl(paper, 0, h - 0.889, z, 0.34, 0.039);
      }
    }
    if ([0, 1, 2, 8, 9].includes(k)) {
      const z = -5 + v * 0.127;
      cyl(paper, 0, 0.539, z, 0.906, 1.078);
      const sculpture = new T.TorusKnotGeometry(0.681, 0.193, 91, 9, 2 + (v % 2), 3 + (v % 3));
      const obj = add(sculpture, v % 2 ? bronze : trim, 0, 0, 0);
      obj.position.set(0, 2.25, z);
      obj.rotation.set(0.53 + v * 0.202, -0.42, 0.316);
    }
  }
  if (s.area === 10) product();
  else space();
  return { root, segments, materials, grainMap, woodMap, enamel, trim, bronze, metal };
}
