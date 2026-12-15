import * as T from "three";

export type Score = {
  finish?: "orrery";
  title: string;
  category: string;
  collection: string;
  description: string;
  duration: number;
  mode: number;
  palette: string[];
  form: number[];
  angle: number;
  tempo: number;
  count: number;
  seed: number;
  layout: number;
  stations: { x: number; y: number; r: number; phase: number }[];
};
export type Cue = (phase: number, p: number, t: number) => void;
const { sin, cos, PI, sqrt } = Math;
const tau = 2 * PI;
const V = T.Vector3;
const Y = new V(0, 1, 0);

export function atelier(s: Score, scene: T.Scene) {
  const { mode: k, palette: c, form: f, count: n, stations: marks, angle: lean } = s;
  const cues: Cue[] = [];
  const clean: (() => void)[] = [];
  const root = new T.Group();
  scene.add(root);
  const geo = {
    box: new T.BoxGeometry(),
    orb: new T.SphereGeometry(1, 24, 14),
    bead: new T.IcosahedronGeometry(1, 1),
    gem: new T.OctahedronGeometry(),
    rod: new T.CylinderGeometry(1, 1, 1, 20),
    cone: new T.ConeGeometry(1, 1, 6),
    torus: new T.TorusGeometry(1, 0.042, 7, 64),
    ring: new T.TorusGeometry(1, 0.012, 6, 96),
    arch: new T.TorusGeometry(1, 0.055, 8, 48, PI),
    plate: new T.CylinderGeometry(1, 1, 1, n + 1),
    spike: new T.CylinderGeometry(0.15, 1, 1, 5),
  };
  type Form = keyof typeof geo;
  const m = c.map(
    (color, i) =>
      new T.MeshStandardMaterial({
        color,
        roughness: 0.19 + 0.32 * f[i],
        metalness: i === 4 ? 0.58 : 0.14,
        flatShading: i === 5,
      }),
  );
  const mats: T.Material[] = [
    ...m,
    new T.MeshBasicMaterial({ color: c[3] }),
    new T.MeshBasicMaterial({ color: c[1] }),
    new T.MeshBasicMaterial({ color: c[2] }),
  ];
  const anchor = (a: T.Object3D, x = 0, y = 0, z = 0, parent: T.Object3D = root) => {
    parent.add(a);
    a.position.set(x, y, z);
  };
  const group = (x = 0, y = 0, z = 0, parent: T.Object3D = root) => {
    const g = new T.Group();
    anchor(g, x, y, z, parent);
    return g;
  };
  function add(
    shape: Form,
    i: number,
    x: number,
    y: number,
    z: number,
    w = 1,
    h = w,
    d = w,
    parent: T.Object3D = root,
  ) {
    const a = new T.Mesh(geo[shape], mats[i]);
    anchor(a, x, y, z, parent);
    a.scale.set(w, h, d);
    return a;
  }
  function repeat(shape: Form, i: number, count: number) {
    const a = new T.InstancedMesh(geo[shape], mats[i], count);
    a.frustumCulled = false;
    a.instanceMatrix.setUsage(T.DynamicDrawUsage);
    clean.push(() => a.dispose());
    root.add(a);
    const xform = new T.Object3D();
    return (
      j: number,
      x: number,
      y: number,
      z: number,
      w: number,
      h = w,
      d = w,
      rx = 0,
      ry = 0,
      rz = 0,
    ) => {
      xform.position.set(x, y, z);
      xform.scale.set(w, h, d);
      xform.rotation.set(rx, ry, rz);
      xform.updateMatrix();
      a.setMatrixAt(j, xform.matrix);
      if (j === 0) a.instanceMatrix.needsUpdate = true;
    };
  }
  let seed = s.seed;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function line(a: T.Object3D, u: T.Vector3, v: T.Vector3) {
    a.position.lerpVectors(u, v, 0.5);
    const dir = new V().subVectors(v, u);
    a.scale.y = dir.length();
    a.quaternion.setFromUnitVectors(Y, dir.normalize());
  }
  function disk(y: number, r: number) {
    add("plate", 5, 0, y, 0, r, 0.12, r);
    add("ring", 6, 0, y + 0.072, 0, r * 0.85).rotation.x = PI / 2;
  }
  // Weighted rings generate a continuous skin. Both clips share local bind poses.
  function spine(j: number, parent: T.Group, length: number) {
    const segments = 8,
      rows = 64,
      sides = 24;
    const bones = Array.from({ length: segments + 1 }, (_, h) => {
      const b = new T.Bone();
      b.name = "joint" + h;
      if (h) b.position.x = length / segments;
      return b;
    });
    for (let h = 1; h < bones.length; h++) bones[h - 1].add(bones[h]);
    const positions: number[] = [],
      weights: number[] = [],
      indices: number[] = [],
      tri: number[] = [],
      colors: number[] = [];
    for (let h = 0; h <= rows; h++) {
      const u = h / rows,
        q = u * segments,
        b = Math.min(segments - 1, Math.floor(q));
      const belly = Math.pow(sin(u * PI), 0.52);
      for (let i = 0; i < sides; i++) {
        const a = (i * tau) / sides;
        const rib = 1 + 0.2 * sin(tau * u * n * 2);
        const ry = [
          0.045 + belly * (0.48 + 0.18 * f[8]) * (1 - u) + 0.32 * u ** 12,
          (0.015 + 0.18 * belly) * rib,
          0.08 + 0.22 * f[8],
          0.018 + 0.079 * (1 - u),
          (0.04 + 0.22 * belly) * rib,
        ][k];
        const rz = [0.02 + 0.28 * belly * (1 - u), 0.025, 0.022, 0.018 + 0.078 * (1 - u), 0.036][k];
        positions.push(u * length, ry * cos(a), rz * sin(a));
        indices.push(b, b + 1, 0, 0);
        weights.push(1 - q + b, q - b, 0, 0);
        const band =
          k === 0
            ? i % 12 < 3
              ? 2
              : i % 12 < 7
                ? 4
                : 1
            : k === 2
              ? i % 12 < 3
                ? 1
                : 2 + (j % 4)
              : h % 9 === 0 || i % 12 === 6
                ? 3
                : 2 + (j % 4);
        const color = new T.Color(c[band]);
        colors.push(color.r, color.g, color.b);
        if (h < rows) {
          const l = h * sides + i,
            r = h * sides + ((i + 1) % sides);
          tri.push(l, r, l + sides, r, r + sides, l + sides);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.setAttribute("skinIndex", new T.Uint16BufferAttribute(indices, 4));
    g.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
    g.setIndex(tri);
    g.computeVertexNormals();
    const skin = new T.SkinnedMesh(
      g,
      new T.MeshStandardMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        roughness: 0.3,
        metalness: 0.25,
      }),
    );
    skin.frustumCulled = false;
    skin.add(bones[0]);
    const skeleton = new T.Skeleton(bones);
    skin.bind(skeleton);
    parent.add(skin);
    const mixer = new T.AnimationMixer(skin);
    function swim(deep: boolean) {
      const frames = Array.from({ length: 33 }, (_, i) => (tau * i) / 32);
      const tracks = bones.map(
        (b, h) =>
          new T.QuaternionKeyframeTrack(
            b.name + ".quaternion",
            frames,
            frames.flatMap((v) => {
              const a = v * (deep ? 2 : 1) - h * (0.55 + 0.48 * f[9]) + marks[j].phase;
              return new T.Quaternion()
                .setFromEuler(
                  new T.Euler(
                    0.07 * cos(a),
                    (0.07 + 0.16 * Number(deep)) * sin(a),
                    (0.06 + 0.13 * Number(deep)) * cos(a + 0.25),
                  ),
                )
                .toArray();
            }),
          ),
      );
      return mixer.clipAction(new T.AnimationClip(deep ? "stroke" : "drift", tau, tracks)).play();
    }
    const a = swim(false),
      b = swim(true);
    cues.push((phase, p) => {
      const w = 0.55 - 0.4 * cos(p * PI);
      a.setEffectiveWeight(1 - w);
      b.setEffectiveWeight(w);
      mixer.setTime(phase);
    });
    clean.push(() => {
      mixer.stopAllAction();
      mixer.uncacheRoot(skin);
      skeleton.dispose();
    });
    return bones;
  }
  function pelagic() {
    const count = [1, n + 1, n - 1, n + 1, Math.ceil(n / 2)][k];
    for (let j = 0; j < count; j++) {
      const h = count > 1 ? j / (count - 1) - 0.5 : 0;
      const a = (j * tau) / count,
        d = marks[j];
      const len = [4.15, 2 + d.r, 3.85 + 0.45 * d.x, 1.55 + d.r, 2.65 + d.r][k];
      const g = group();
      const bones = spine(j, g, len);
      if (k === 0) {
        g.position.x = -1.97;
        for (const sign of [-1, 1]) {
          add("orb", 7, 0.34, 0.063, 0.156 * sign, 0.067, 0.067, 0.067, bones[0]);
          add("orb", 0, 0.34, 0.067, 0.19 * sign, 0.041, 0.041, 0.041, bones[0]);
          add("gem", 2, 0.14, -0.12, 0.31 * sign, 0.42, 0.06, 0.215, bones[2]).rotation.y =
            -sign * 0.44;
        }
        for (let i = 1; i < 6; i++)
          add("gem", 3, 0, 0.32 - 0.04 * i, 0.01, 0.32, 0.21, 0.026, bones[i]).rotation.z = 0.38;
        cues.push((v, p) => {
          g.position.y = 0.24 * sin(v);
          g.rotation.y = 0.25 * cos(v) + 0.48 * p;
        });
      }
      if (k === 1) {
        g.position.set(3.1 * h, -1.53, d.x * 0.57);
        g.rotation.z = PI / 2 - h * 0.54;
        g.rotation.x = 0.31 * d.y;
      }
      if (k === 2) {
        g.position.set(-2, 2.9 * h, d.x * 0.3);
        g.rotation.x = d.x;
        g.rotation.z = lean * 0.3;
      }
      if (k === 3) {
        g.position.set(0.54 * sin(a), 0.65, 0.54 * cos(a));
        g.rotation.order = "YXZ";
        g.rotation.y = a;
        g.rotation.z = -1.28;
      }
      if (k === 4) {
        g.position.y = -1.66;
        g.rotation.z = PI / 2 + 1.92 * h;
        g.rotation.y = d.y;
      }
    }
    if (k === 1) disk(-1.6, 2.1);
    if (k === 2) add("rod", 4, -2.01, 0, 0, 0.04, 3.66, 0.04);
    if (k === 3) {
      const bell = add("orb", 4, 0, 0.93, 0, 1.07, 0.67, 1.07);
      for (let j = 0; j < 5; j++)
        add("torus", j % 2 ? 2 : 6, 0, 0.62 + 0.116 * j, 0, 1.08 - 0.02 * j).rotation.x = PI / 2;
      cues.push((v) => {
        bell.scale.y = 0.79 + 0.19 * sin(v * 2);
        root.position.y = 0.18 * sin(v);
      });
    }
    const bubbles = repeat("bead", 6, 144);
    const stars = Array.from({ length: 144 }, () => [
      rand() * 10 - 5,
      rand() * 7,
      rand() * 5 - 4,
      0.005 + 0.021 * rand(),
    ]);
    cues.push((v, p, t) =>
      stars.forEach(([x, y, z, r], i) =>
        bubbles(i, x + 0.16 * cos(v + y), ((y + (t / tau) * 7) % 7) - 3.5, z, r),
      ),
    );
  }

  // Equal-length analytic elbow, pole projected into a plane normal to hand reach.
  function limb(
    base: T.Vector3,
    length: number,
    sign: number,
    aim: (v: number, p: number) => T.Vector3,
    j: number,
  ) {
    const arm = add("rod", 4, 0, 0, 0, 0.086, 1, 0.086),
      hand = add("rod", 2, 0, 0, 0, 0.056, 1, 0.056);
    add("orb", 3, base.x, base.y, base.z, 0.143);
    const hinge = add("orb", 5, 0, 0, 0, 0.141),
      pin = add("rod", 6, 0, 0, 0, 0.063, 0.34, 0.063);
    pin.rotation.x = PI / 2;
    const tip = add("orb", j % 2 ? 3 : 6, 0, 0, 0, 0.11);
    cues.push((v, p) => {
      const dir = aim(v, p).sub(base);
      const d = T.MathUtils.clamp(dir.length(), 0.001, 2 * length - 0.001);
      if (!dir.lengthSq()) dir.set(0, 1, 0);
      dir.normalize();
      const pole = new V(-sign * dir.y, sign * dir.x, 0.16);
      pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      const elbow = base
        .clone()
        .addScaledVector(dir, d / 2)
        .addScaledVector(pole, sqrt(length ** 2 - d * d * 0.25));
      tip.position.copy(base).addScaledVector(dir, d);
      line(arm, base, elbow);
      line(hand, elbow, tip.position);
      pin.position.copy(elbow);
      hinge.position.copy(elbow);
    });
  }
  function machines() {
    if (k === 5) {
      const curve = (v: number) => {
        const r = 1.45 * cos(v * ((n % 5) + 2));
        return new V(r * cos(v), r * sin(v), 0);
      };
      const path = new T.CatmullRomCurve3(
        Array.from({ length: 512 }, (_, j) => curve((j * tau) / 512)),
        true,
      );
      root.add(new T.Mesh(new T.TubeGeometry(path, 512, 0.015, 6, true), mats[6]));
      limb(new V(-0.64, -0.33, 0.12), 1.24, 1, curve, 0);
      add("torus", 4, 0, 0, -0.08, 1.77);
    } else if (k === 6) {
      add("orb", 1, 0, 1, 0, 0.31);
      add("rod", 4, 0, 0.22, 0, 0.22, 0.82, 0.22);
      add("plate", 2, 0, -0.23, 0, 0.34, 0.21, 0.34);
      add("torus", 3, 0, 0, -0.2, 1.84);
      for (const sign of [-1, 1]) {
        add("orb", 5, 0.135 * sign, 1.03, 0.281, 0.048);
        limb(
          new V(0.21 * sign, 0.55, 0),
          0.69,
          -sign,
          (v) => new V(sign * (1.22 + 0.11 * cos(v)), 0.47 + 0.65 * sign * sin(v), 0.24 * cos(v)),
          0,
        );
        limb(
          new V(0.17 * sign, -0.32, 0),
          0.69,
          sign,
          (v) =>
            new V(sign * (0.66 + 0.4 * sin(v)), -1.19 + sign * 0.24 * cos(v), 0.26 * sign * sin(v)),
          1,
        );
      }
    } else if (k === 7) {
      add("orb", 4, 0, 0, 0, 0.56);
      add("torus", 6, 0, 0, 0, 0.72);
      for (let j = 0; j < n + 3; j++) {
        const a = (j * tau) / (n + 3);
        limb(
          new V(0.58 * cos(a), 0.58 * sin(a), 0),
          0.76,
          1,
          (v, p) => {
            const r = 1.58 + 0.22 * cos(v + 3 * a) + 0.14 * p;
            return new V(r * cos(a), r * sin(a), 0.32 * sin(a + v));
          },
          j,
        );
      }
    } else if (k === 8) {
      const gear = group();
      for (let j = 0; j < 2 * n; j++) {
        const a = (j * PI) / n;
        add("box", 4, 1.49 * cos(a), 1.49 * sin(a), -0.06, 0.28, 0.13, 0.18, gear).rotation.z = a;
      }
      add("torus", 3, 0, 0, -0.06, 1.41);
      add("plate", 5, 0, 0, -0.2, 1.36, 0.13, 1.36).rotation.x = PI / 2;
      cues.push((v) => {
        gear.rotation.z = v;
      });
      for (let j = 0; j < 3; j++)
        limb(
          new V(0.31 * cos(j * 2.1), 0.31 * sin(j * 2.1), 0.21 * j),
          0.87,
          1,
          (v) => new V(1.23 * cos(v + 2.1 * j), 1.23 * sin(v + 2.1 * j), 0.21 * j),
          j,
        );
    } else {
      const ball = add("orb", 2, 0, 0, 0, 0.39);
      const locus = (v: number) => new V(0.54 * cos(v), 0.54 + 0.4 * sin(2 * v), 0.45 * sin(v));
      for (const sign of [-1, 1])
        limb(
          new V(sign * 1.12, -1, 0),
          1.26,
          sign,
          (v) => locus(v).add(new V(sign * 0.46, 0, 0)),
          0,
        );
      cues.push((v) => {
        ball.position.copy(locus(v));
      });
      disk(-1.12, 1.68);
    }
    const ticks = repeat("box", 4, 120);
    for (let j = 0; j < 120; j++) {
      const a = (j * tau) / 120;
      ticks(j, 2.13 * cos(a), 2.13 * sin(a), -0.32, j % 10 ? 0.056 : 0.19, 0.015, 0.014, 0, 0, a);
    }
  }
  function kinetic() {
    const count = [n + 3, n + 2, n + 3, 2 * n + 7, n][k - 10];
    for (let j = 0; j < count; j++) {
      const h = j / (count - 1) - 0.5,
        a = (j * tau) / count;
      const i = [4, 1, 2, 5, 3][j % 5];
      if (k === 10) {
        const r = 0.92 + f[j] * 0.63;
        const plate = add("plate", i, 0, 3 * h, 0, r, 2.62 / count, r);
        cues.push((v, p) => {
          plate.rotation.y = v + j * (lean + p * 0.38);
          plate.position.x = 0.48 * sin(v + a);
          plate.position.z = 0.32 * cos(v + a);
        });
      } else if (k === 11) {
        const bob = group(3.65 * h, 1.38, 0);
        const len = 2.26 + 0.94 * h;
        add("rod", 4, 0, -len / 2, 0, 0.019, len, 0.019, bob);
        add("orb", i, 0, -len, 0, 0.19, 0.19, 0.19, bob);
        cues.push((v, p, t) => {
          bob.rotation.x = 0.87 * sin(t * (s.tempo + j + 3) + p * a);
          bob.rotation.z = 0.16 * cos(v + a);
        });
      } else if (k === 12) {
        const blade = group(1.48 * cos(a), 1.48 * sin(a), 0.02 * j);
        add("box", i, -0.71, 0.08, 0, 1.55, 0.46, 0.022, blade);
        add("orb", 6, 0, 0, 0.03, 0.052, 0.052, 0.052, blade);
        cues.push((v, p) => {
          blade.rotation.z = a + 0.71 + 0.51 * cos(v) + 0.33 * p;
        });
      } else if (k === 13) {
        const g = group(3.6 * h, 0, 0);
        add("box", i, 0, 0, 0, 2.91 / count, 2, 1, g);
        add("box", 6, 0, 0.72, 0.51, 2.91 / count, 0.2, 0.018, g);
        cues.push((v, p) => {
          g.rotation.x = v + 1.25 * sin(a + v + p);
          g.position.y = 0.51 * cos(v + a);
        });
      } else {
        const hoop = group();
        const r = 1.84 - (1.14 * j) / count;
        add("torus", i, 0, 0, 0, r, r, r, hoop);
        add("orb", 6, 0, r, 0, 0.114, 0.114, 0.114, hoop);
        cues.push((v, p) => hoop.rotation.set(v + a + lean, 0.58 * cos(v + a) + a * p, a));
      }
    }
    if (k === 11) add("rod", 5, 0, 1.38, 0, 0.07, 4.16, 0.07).rotation.z = PI / 2;
    if (k === 12) {
      add("torus", 4, 0, 0, 0, 1.58);
      add("orb", 6, 0, 0, -0.71, 0.58);
    }
    if (k === 14) {
      const jewel = add("gem", 2, 0, 0, 0, 0.62);
      cues.push((v) => jewel.rotation.set(v, v * 2, lean));
    }
  }
  function bokehField() {
    const N = k === 19 ? 34 : k === 17 ? 55 : 13 * n + 47;
    const scatter = Array.from({ length: N }, (_, i) => ({
      x: i === 0 ? 0 : (rand() - 0.5) * 8,
      y: i === 0 ? 0 : rand() * 2.72 - 1.36,
      z: i === 0 ? 0 : rand() * 7 - 4,
      a: tau * rand(),
      r: 0.06 + 0.15 * rand(),
    }));
    const stem = repeat(k === 16 ? "box" : "rod", 5, N);
    const bulb = repeat(k === 17 ? "box" : k === 18 ? "gem" : "orb", k === 17 ? 2 : 6, N);
    const ornament = repeat(
      k === 15 ? "bead" : k === 19 ? "torus" : k === 18 ? "orb" : "box",
      k === 19 ? 4 : 2,
      N * (k === 15 || k === 16 ? 6 : 2),
    );
    cues.push((v) =>
      scatter.forEach(({ x, y, z, a, r }, j) => {
        const u = v + a;
        const top = y + 0.28 * sin(u);
        if (k === 15) {
          const X = x + 0.3 * cos(u);
          const len = top + 2.33;
          stem(
            j,
            x + 0.15 * cos(u),
            len / 2 - 2.33,
            z,
            0.012,
            len,
            0.012,
            0,
            0,
            -Math.atan2(0.3 * cos(u), len),
          );
          bulb(j, X, top, z, r * 0.54);
          for (let l = 0; l < 6; l++) {
            const b = a + (l * PI) / 3;
            ornament(
              j * 6 + l,
              X + cos(b) * r,
              top + sin(b) * r,
              z - 0.04,
              r * 0.86,
              r * 0.51,
              r * 0.26,
              0,
              0.27 * sin(u),
              b,
            );
          }
        } else if (k === 16) {
          stem(j, x, y / 2 - 1.18, z, r * 1.31, y + 2.36, r * 1.31);
          bulb(j, x, y + 0.08, z, r * (0.57 + 0.37 * sin(2 * v + x)));
          for (let l = 0; l < 6; l++)
            ornament(6 * j + l, x, y - 0.06 - l * 0.12, z + 0.7 * r, r, 0.036, 0.017);
        } else if (k === 17) {
          stem(j, x, y, z, 0.012, 5, 0.012);
          bulb(j, x, top, z, r * 2, 1.1, 0.034, 0, u, lean);
          for (let l = 0; l < 2; l++)
            ornament(j * 2 + l, x, top + 0.45 * (l - 0.5), z, r * 3, 0.024, 0.077, 0, u, lean);
        } else if (k === 18) {
          stem(j, x, top - 0.24, z, 0.008, 0.48, 0.008);
          bulb(j, x, top, z, r * 0.48, r * 1.23, r * 0.48, 0, a, u);
          for (let l = 0; l < 2; l++)
            ornament(
              j * 2 + l,
              x + (l - 0.5) * r,
              top + 0.04,
              z,
              r * 0.74,
              r * 0.32,
              r * 0.25,
              u,
              a,
            );
        } else {
          stem(j, x, top + 1.52, z, 0.013, 2.75, 0.013);
          bulb(j, x, top, z, r * 1.55, r * 1.93, r * 1.55);
          for (let l = 0; l < 2; l++)
            ornament(
              j * 2 + l,
              x,
              top + (l - 0.5) * r * 2.56,
              z,
              r * 1.49,
              r * 1.49,
              r * 2.4,
              PI / 2,
            );
        }
      }),
    );
    add("box", 5, 0, -2.42, 0, 14, 0.13, 14);
  }

  function islands() {
    disk(-1.11, 2.62);
    const sun = add("orb", 6, 0, 1.12, -1.37, 0.61);
    cues.push((v, p) => sun.position.set(1.12 * cos(v), 1.12 + 0.63 * p, -1.37));
    marks.forEach(({ x, y, r, phase }, j) => {
      const X = 2.05 * sqrt((j + 1) / 28) * cos(phase),
        Z = 2.05 * sqrt((j + 1) / 28) * sin(phase);
      if (k === 20) {
        const h = 1.68 + 1.15 * x - Z * 0.46;
        const s = group(X, -1, Z);
        add("cone", j % 3 ? 4 : 2, 0, h * 0.5, 0, r, h, r, s);
        add("cone", 1, 0, 0.88 * h, 0, 0.246 * r, 0.244 * h, 0.246 * r, s);
        s.rotation.y = phase;
      } else if (k === 21) add("bead", j % 4 ? 4 : 5, X, -1.08, Z, r * 0.72, 0.61 * r, r * 0.76);
      else if (k === 22) {
        if (Math.abs(Z) < 0.32) return;
        add("box", j % 3 ? 5 : 4, X, -1 + r * 0.47, Z, 0.33, r, 0.32);
        add("box", 6, X, -0.91 + r * 0.81, Z + 0.17, 0.25, 0.064, 0.034);
      } else if (k === 23) {
        if (Math.hypot(X, Z) < 0.81) return;
        add("rod", 5, X, -0.6, Z, 0.052, 0.92, 0.052);
        for (let l = 0; l < 3; l++)
          add(
            "cone",
            j % 5 ? 4 : 2,
            X,
            -0.45 + l * r * 0.42,
            Z,
            r * (0.6 - 0.094 * l),
            r * 1.53,
            r * (0.6 - 0.094 * l),
          );
      } else if (j < n) {
        const a = (j * tau) / n;
        const g = group(1.76 * cos(a), 0.41 + y, 1.76 * sin(a));
        add("rod", 1, 0, -0.76 - y * 0.5, 0, 0.061, 1.53 + y, 0.061, g);
        const hub = group(0, 0, 0.06, g);
        add("orb", 2, 0, 0, 0, 0.092, 0.092, 0.092, hub);
        for (let l = 0; l < 4; l++) {
          const blade = group(0, 0, 0, hub);
          blade.rotation.z = (l * PI) / 2;
          add("spike", l % 2 ? 2 : 1, 0, 0.335, 0, 0.078, 0.58, 0.078, blade);
        }
        cues.push((v) => {
          hub.rotation.z = v + phase;
        });
      }
    });
    if (k === 21) {
      for (let j = 0; j < 6; j++)
        add("rod", j % 2 ? 2 : 1, 0, -0.85 + j * 0.32, 0, 0.47 - j * 0.037, 0.32, 0.47 - j * 0.037);
      add("rod", 5, 0, 0.91, 0, 0.4, 0.08, 0.4);
      add("orb", 6, 0, 1.13, 0, 0.21);
      add("cone", 2, 0, 1.44, 0, 0.39, 0.38, 0.39);
      const beam = group(0, 1.13, 0);
      add("cone", 6, 1, 0, 0, 0.14, 1.87, 0.14, beam).rotation.z = PI / 2;
      cues.push((v) => {
        beam.rotation.y = v;
      });
    }
    if (k === 22) {
      for (let i = -3; i <= 3; i++) add("rod", 1, i * 0.68, -0.42, 0, 0.084, 1.28, 0.084);
      add("box", 4, 0, 0.22, 0, 4.71, 0.12, 0.39);
      const train = group();
      for (let i = -2; i <= 2; i++) {
        add("box", 2, i * 0.43, 0, 0, 0.41, 0.28, 0.32, train);
        add("box", 6, i * 0.43, 0.04, 0.17, 0.33, 0.087, 0.02, train);
      }
      cues.push((v) => {
        train.position.set(1.21 * sin(v), 0.43, 0);
      });
    }
  }
  function voyage() {
    const depth = 62;
    const base = group(0, -2, -16);
    if (k <= 34) {
      add("box", 5, 0, 0, 0, 46, 0.07, depth, base);
      for (const sign of [-1, 1])
        add("box", 6, sign * (1.13 + f[6]), 0.045, 0, 0.027, 0.017, depth, base);
    }
    if (k <= 29) {
      const N = 20;
      for (let j = 0; j < N; j++) {
        const { x, r, phase } = marks[j],
          z = 8 - 2.36 * j;
        if (k === 25) {
          add("arch", j % 2 ? 1 : 4, 0, 0.26, z, 2.46);
          add("box", 2, 0.67 * x, 1.56, z, 1.42, 0.51, 0.09);
          add("box", 6, 0.67 * x, 1.56, z + 0.051, 0.92, 0.044, 0.014);
        }
        if (k === 26) {
          for (let i = 0; i < 3; i++) add("arch", i % 2 ? 2 : 4, 1.54 * (i - 1), 1.32, z, 0.78);
          add("rod", 4, 0, 1.22, z, 0.02, 1.55, 0.02);
          add("spike", 3, 0, 0.63, z, 0.16, 0.36, 0.16);
          add("orb", 6, 0, 0.46, z, 0.092);
        }
        for (const sign of [-1, 1]) {
          const X = sign * (2.34 + 0.71 * x);
          if (k === 25 || k === 26)
            add(
              "rod",
              4,
              sign * (k === 25 ? 2.46 : 2.29),
              k === 25 ? -0.84 : -0.31,
              z,
              0.16,
              k === 25 ? 2.31 : 3.36,
              0.16,
            );
          else if (k === 27) {
            const g = group(X, 0.34, z);
            for (let i = 0; i < 5; i++)
              add("box", (i + j) % 3 ? 4 : 2, 0, i - 1.88, 0, 0.084, 0.91, 1.79, g);
            cues.push((v, p) => {
              g.rotation.y = sign * (0.52 * sin(v + phase) + 0.32 * p);
            });
          } else if (k === 28) {
            const g = group(X, -2, z);
            g.rotation.z = sign * x * 0.25;
            add("rod", 4, 0, 3.5, 0, 0.18, 7, 0.18, g);
            for (let i = 0; i < 6; i++) {
              add("rod", 3, 0, 0.92 * i + r, 0, 0.21, 0.094, 0.21, g);
              add("gem", 2, sign * 0.37, 0.92 * i + r, 0, 0.58, 0.11, 0.15, g).rotation.z =
                sign * 0.62;
            }
          } else {
            const spike = add("spike", j % 3 ? 4 : 1, X, 0.54, z, 0.65, 5.4 + 3 * x, 0.65);
            spike.rotation.z = sign * r * 0.47;
            add("gem", 6, X * 0.82, -0.63, z, 0.064, 1.5 * r, 0.064);
          }
        }
      }
    } else if (k <= 34) {
      const N = 680;
      const body = repeat((["rod", "orb", "torus", "box", "plate"] as Form[])[k - 30], 4, N);
      const cap = repeat(k === 32 ? "torus" : k === 33 ? "box" : "bead", k === 31 ? 2 : 6, N);
      const positions = Array.from({ length: N }, (_, j) => {
        const a = (tau * (j % 17)) / 17,
          sign = j % 2 ? 1 : -1;
        const x = k === 34 ? sign * 5 + 3.1 * cos(a) : sign * (0.56 + rand() * 11);
        const z = k === 34 ? 7 - Math.floor(j / 34) * 7 + 3.1 * sin(a) : 10 - 51 * rand();
        return { x, z, r: 0.16 + 0.38 * rand(), a: rand() * tau };
      });
      cues.push((v) =>
        positions.forEach(({ x, z, r, a }, j) => {
          const wave = sin(v + 0.63 * x + 0.48 * z);
          const h = 1.17 + 0.74 * wave;
          if (k === 30) {
            body(j, x, -2 + h * 0.49, z, 0.026, h, 0.026);
            cap(j, x, -2 + h, z, 0.072);
          } else if (k === 31) {
            const y = 1.83 + 0.71 * wave;
            body(j, x, y, z, r, r * 0.84, r);
            cap(j, x, y - r, z, r * 0.52);
          } else if (k === 32) {
            body(j, x, -1.84, z, r * 1.26, r * 1.26, 1.93, PI / 2);
            cap(j, x, -1.81 + 0.056 * wave, z, r, r, 0.84, PI / 2);
          } else if (k === 33) {
            const height = 0.22 + r * Math.abs(x) * 1.42;
            body(j, x, -2 + 0.5 * height, z, r * 1.53, height, r * 1.53);
            cap(j, x, -2 + height, z, r * 1.36, 0.04, r * 1.36);
          } else {
            body(j, x, -0.67, z, r, 3.16 + r, r, 0.13 * cos(a), a, 0.11 * sin(a));
            cap(j, x, 1.24 + r * 0.86, z, 0.043 + 0.042 * h);
          }
        }),
      );
    } else {
      const N = 450;
      const body = repeat((["orb", "gem", "box", "bead", "torus"] as Form[])[k - 35], 4, N);
      const light = repeat(k === 39 ? "orb" : "bead", 6, N);
      const depthStep = 56 / N;
      cues.push((v, p) => {
        for (let j = 0; j < N; j++) {
          const z = 10 - j * depthStep,
            a = j * 0.17 + v + p * PI;
          const d = marks[j % 28],
            r = 2.46 + 0.38 * sin(v + j * 0.14);
          let x = 0,
            y = 0;
          if (k === 35) {
            const b = a + PI * (j % 2);
            x = cos(b) * r;
            y = sin(b) * r;
            body(j, x, y, z, 0.27);
          } else if (k === 36) {
            x = ((j % 11) - 5) * 0.89;
            y = 2 + 0.7 * cos(v + 0.43 * z + 0.56 * x);
            body(j, x, y, z, 0.72, 0.21, 1.73, 0.4 * d.x, 0.3, 0.32 * sin(a));
          } else if (k === 37) {
            const b = (j * tau) / 14 + v * 0.19;
            x = r * cos(b);
            y = r * sin(b);
            body(j, x, y, z, 1.04, 0.19, 0.56, 0, 0, b + 1.95);
          } else if (k === 38) {
            x = (j % 2 ? 1 : -1) * (r + 1.5 * d.r);
            y = 2.54 * d.x + sin(v + 0.43 * z);
            body(j, x, y, z, 0.23, 0.52, 0.06, 0.38, a, d.x);
          } else {
            x = cos(a) * r;
            y = sin(a) * r;
            body(
              j,
              0,
              0,
              z,
              j % 10 ? 0.001 : r,
              j % 10 ? 0.001 : r,
              1,
              0.38 * cos(a),
              0.42 * sin(a),
              a,
            );
          }
          light(j, x * 0.91, y * 0.91, z, k === 39 ? 0.14 : 0.063);
        }
      });
    }
  }
  if (k < 5) pelagic();
  else if (k < 10) machines();
  else if (k < 15) kinetic();
  else if (k < 20) bokehField();
  else if (k < 25) islands();
  else voyage();
  return {
    root,
    cues,
    dispose() {
      clean.forEach((fn) => fn());
      Object.values(geo).forEach((g) => g.dispose());
      mats.forEach((mat) => mat.dispose());
      root.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      scene.remove(root);
    },
  };
}
