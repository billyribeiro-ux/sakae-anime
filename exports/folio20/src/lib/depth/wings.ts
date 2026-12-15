import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

type P = [number, number, number];
export async function wings(k: number, c: string[], f: number[]) {
  const body: number[] = [],
    wing: number[] = [];
  function tri(out: number[], a: P, b: P, d: P, col: number) {
    const { r, g, b: blue } = new T.Color(c[col]);
    for (const pt of [a, b, d]) out.push(...pt, r, g, blue);
  }
  const span = 0.9 + f[1] * 0.55,
    width = 0.25 + 0.28 * f[2],
    h = 0.12 + f[3] * 0.15;
  const shapes: P[][] = [
    [
      [0, 0, -0.25],
      [0.47, 0.16, -0.4],
      [1, 0, -0.15],
      [1.52, 0.2, 0.31],
      [0.7, 0, 0.17],
      [0.59, 0.03, 0.38],
      [0, 0, 0.3],
    ],
    [
      [0, 0, 0],
      [0.65, 0.14, -0.7],
      [1.15, 0, -0.88],
      [1.25, 0.1, -0.39],
      [0.98, 0, 0],
      [0.73, 0.12, 0.08],
      [1.03, 0, 0.3],
      [0.83, 0.1, 0.58],
      [0.62, 0.14, 1.06],
      [0.53, 0.06, 0.5],
      [0, 0, 0.22],
    ],
    [
      [0, 0, -0.32],
      [0.52, 0.17, 0.04],
      [0.61, 0, 0.45],
      [0.28, 0.11, 0.27],
      [0, 0, 0.35],
    ],
    [
      [0, 0, -0.38],
      [0.65, 0.06, -0.64],
      [1.39, 0.17, -0.5],
      [1.76, 0.13, 0.29],
      [1.07, 0, 0.23],
      [0.89, 0.1, 0.65],
      [0.56, 0, 0.37],
      [0.37, 0.05, 0.57],
      [0, 0, 0.28],
    ],
    [
      [0, 0, -0.48],
      [0.39, -0.06, -0.55],
      [1.13, 0.05, -0.25],
      [1.51, 0.06, -0.16],
      [1.28, 0.1, 0.09],
      [0.61, 0.05, 0.29],
      [0.2, 0, 0.61],
      [0, 0, 0.8],
    ],
  ];
  const path = shapes[k - 15].map(([x, y, z]): P => [
    x * span,
    y * (0.7 + f[4]),
    z * (0.8 + 0.55 * f[5]),
  ]);
  const pivot: P = [0.39 * span, -0.1, 0.01];
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i];
    tri(wing, pivot, a, b, [2, 3, 2, 5, 1, 4][(i + Math.floor(5 * f[6])) % 6]);
    if (k === 16 || k === 19) {
      const x = a[0] * 0.5 + b[0] * 0.5,
        z = (a[2] + b[2]) * 0.5;
      tri(
        wing,
        [x * 0.75 + 0.09, 0.13, z * 0.74],
        [a[0], a[1] + 0.04, a[2]],
        [b[0], b[1] + 0.04, b[2]],
        4,
      );
    }
  }
  const nose: P = [0, 0, k === 17 ? -1.15 : -0.77],
    tail: P = [0, 0, k === 19 ? 1.76 : 1];
  for (const sign of [1, -1]) {
    const hip: P = [sign * width * 0.46, 0, 0];
    for (const up of [-1, 1]) {
      const ridge: P = [0, h * up, -0.14];
      tri(body, nose, hip, ridge, up === 1 ? 1 : 4);
      tri(body, tail, hip, ridge, up === 1 ? 3 : 2);
    }
    tri(body, tail, [0, 0, 0.64], [sign * 0.29, 0.1, k === 17 ? 1.25 : 1.07], 5);
    if (k === 16) tri(body, [0, 0, -0.48], [0, 0.02, -0.42], [sign * 0.3, 0.2, -1.1], 1);
  }
  const times = [0, 0.5, 1, 1.5, 2];
  const rot = times.flatMap((t) =>
    new T.Quaternion()
      .setFromAxisAngle(new T.Vector3(0, 0, 1), (0.22 + f[7] * 0.47) * Math.cos(Math.PI * t))
      .toArray(),
  );
  const bin = new Float32Array([...body, ...wing, ...times, ...rot]);
  const uri =
    "data:application/octet-stream;base64," +
    btoa(String.fromCharCode(...new Uint8Array(bin.buffer)));
  const bl = body.length * 4,
    wl = wing.length * 4;
  const doc = {
    asset: { version: "2.0" },
    scene: 0,
    scenes: [{ nodes: [0, 1, 2] }],
    buffers: [{ uri, byteLength: bin.byteLength }],
    bufferViews: [
      { buffer: 0, byteLength: bl, byteStride: 24 },
      { buffer: 0, byteOffset: bl, byteLength: wl, byteStride: 24 },
      { buffer: 0, byteOffset: bl + wl, byteLength: 20 },
      { buffer: 0, byteOffset: bl + wl + 20, byteLength: 80 },
    ],
    accessors: [0, 1, 2, 3, 4, 5].map((i) => ({
      componentType: 5126,
      bufferView: i === 5 ? 3 : i >> 1,
      byteOffset: i < 4 ? 12 * (i % 2) : 0,
      type: i === 4 ? "SCALAR" : i === 5 ? "VEC4" : "VEC3",
      count: i < 2 ? body.length / 6 : i < 4 ? wing.length / 6 : 5,
      ...(i === 4
        ? { min: [0], max: [2] }
        : i % 2 === 0
          ? { min: [-3, -1, -2], max: [3, 1, 2] }
          : {}),
    })),
    materials: [
      { doubleSided: true, pbrMetallicRoughness: { metallicFactor: 0, roughnessFactor: 0.8 } },
    ],
    meshes: [0, 2].map((i) => ({
      primitives: [{ attributes: { POSITION: i, COLOR_0: i + 1 }, material: 0 }],
    })),
    nodes: [
      { mesh: 0, name: "Spine" },
      { mesh: 1, name: "Starboard" },
      { scale: [-1, 1, 1], children: [3] },
      { mesh: 1, name: "Port" },
    ],
    animations: [
      {
        samplers: [{ input: 4, output: 5 }],
        channels: [1, 3].map((node) => ({ sampler: 0, target: { node, path: "rotation" } })),
      },
    ],
  };
  return new GLTFLoader().parseAsync(JSON.stringify(doc), "");
}
