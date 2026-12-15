import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { createNoise2D } from "simplex-noise";
import { vec3 } from "gl-matrix";
import { MeshBVH, acceleratedRaycast } from "three-mesh-bvh";
import {
  BloomEffect,
  VignetteEffect,
  EffectComposer,
  EffectPass,
  RenderPass,
} from "postprocessing";
import { Text } from "troika-three-text";
import * as C from "cannon-es";
import { wings } from "./wings";

const { PI, sin, cos, sqrt, pow } = Math,
  tau = 2 * PI;
type Score = {
  title: string;
  colors: string[];
  k: number;
  tempo: number;
  angle: number;
  seed: number;
  form: number[];
  rhythm: number[];
  tags: string[];
  family: number;
  layout: number;
};
type State = { progress: number; paused: boolean; angle: number; pitch: number };
const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export function studio(canvas: HTMLCanvasElement, s: Score, read: () => State, fail: () => void) {
  const { k, form: f, colors: c, family: m, rhythm: r, tags } = s;
  const flight = k >= 10 && k <= 14;
  let seed = s.seed;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const scene = new T.Scene(),
    root = new T.Group(),
    camera = new T.PerspectiveCamera(flight ? 60 : 34, 1, 0.05, 90);
  scene.add(root);
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  let alive = true,
    ready = true,
    visible = true,
    id = 0,
    prev = 0,
    t = 0,
    wide = false;
  const pending: Array<() => void> = [];
  const updates: Array<(u: number, p: number) => void> = [];
  function put<A extends T.Object3D>(a: A, x = 0, y = 0, z = 0, parent: T.Object3D = root) {
    a.position.set(x, y, z);
    parent.add(a);
    return a;
  }
  const lamp = put(new T.DirectionalLight(0xfff1d9, 2.5), 4, 8, 5, scene);
  put(new T.DirectionalLight(c[3], 2), -3, 1, 2, scene);
  put(new T.DirectionalLight(0xffffff, 3), 2, 2, -5, scene);
  put(new T.HemisphereLight(0xfff5e5, c[4], 1.4), 0, 1, 0, scene);
  if (tags.includes("PMREMGenerator")) {
    const gen = new T.PMREMGenerator(renderer),
      room = new RoomEnvironment();
    const map = gen.fromScene(room, 0.03, 0.1, 40, { size: 64 });
    room.dispose();
    gen.dispose();
    scene.environment = map.texture;
    scene.environmentIntensity = 0.65;
    pending.push(() => map.dispose());
  }
  let composer: EffectComposer | undefined;
  if (tags.includes("postprocessing")) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(
      new EffectPass(
        camera,
        new BloomEffect({ intensity: 0.88, luminanceThreshold: 0.35, height: 256 }),
        new VignetteEffect({ darkness: 0.55, offset: 0.32 }),
      ),
    );
    scene.background = new T.Color(c[0]);
  }
  const solid = (i: number) =>
    new T.MeshPhysicalMaterial({
      color: c[i],
      metalness: tags.includes("PMREMGenerator") ? 0.54 : 0.09,
      roughness: 0.16 + 0.2 * f[1],
      clearcoat: 0.6,
      side: T.DoubleSide,
    });
  const raw = (i: number) => new T.MeshBasicMaterial({ color: c[i], side: T.DoubleSide });
  const lit = (i: number) =>
    new T.MeshStandardMaterial({ color: c[i], roughness: 0.47, side: T.DoubleSide });
  const pool = new Map<number, T.MeshStandardMaterial>();
  function paint(i: number) {
    if (!pool.has(i)) pool.set(i, tags.includes("MeshPhysicalMaterial") ? solid(i) : lit(i));
    return pool.get(i)!;
  }
  const ball = new T.SphereGeometry(1, 24, 16);
  const shapes: Array<T.Mesh> = [];
  const mesh = (g: T.BufferGeometry, i: number, x = 0, y = 0, z = 0) =>
    put(new T.Mesh(g, paint(i)), x, y, z);
  const sphere = (d: number, i: number, x = 0, y = 0, z = 0) => {
    const a = mesh(ball, i, x, y, z);
    a.scale.setScalar(d);
    return a;
  };
  const ring = (d: number, w: number, i: number) => mesh(new T.TorusGeometry(d, w, 8, 88), i);
  const matrix = new T.Object3D();
  function batch(geo: T.BufferGeometry, n: number, build: (o: T.Object3D, j: number) => number) {
    const inst = put(
      new T.InstancedMesh(geo, tags.includes("MeshPhysicalMaterial") ? solid(1) : lit(1), n),
    );
    inst.material.color.set(0xffffff);
    for (let j = 0; j < n; j++) {
      matrix.position.set(0, 0, 0);
      matrix.rotation.set(0, 0, 0);
      matrix.scale.setScalar(1);
      const col = build(matrix, j);
      matrix.updateMatrix();
      inst.setMatrixAt(j, matrix.matrix);
      inst.setColorAt(j, new T.Color(c[col]));
    }
    return inst;
  }
  function tube(points: T.Vector3[], rad: number, i: number) {
    return mesh(
      new T.TubeGeometry(new T.CatmullRomCurve3(points), points.length * 2, rad, 6, false),
      i,
    );
  }
  if (k <= 4 || k === 23) {
    let geo: T.BufferGeometry;
    if (k === 0 || k === 1) {
      const profile = [];
      for (let j = 0; j <= 70; j++) {
        const a = j / 70,
          amp = sin(a * PI);
        const radius =
          k === 0
            ? 0.4 +
              0.64 * pow(amp, 0.65) +
              0.24 * sin(a * (3 + m * 0.4) + f[1] * 5) +
              0.22 * cos(9 * a + f[3] * 5) * amp
            : 0.16 + 1.38 * pow(a, 0.45 + f[4]) + 0.07 * sin(a * r[0]);
        profile.push(new T.Vector2(radius, (a - 0.5) * (k === 0 ? 3.35 : 2.56)));
      }
      geo = new T.LatheGeometry(profile, 144);
      const pos = geo.attributes.position,
        col = [];
      for (let j = 0; j < pos.count; j++) {
        const x = pos.getX(j),
          y = pos.getY(j),
          z = pos.getZ(j),
          a = Math.atan2(x, z);
        const sw =
          k === 0
            ? 1 + 0.02 * sin((12 + r[2]) * a + y)
            : 1 + (0.06 + 0.09 * f[0]) * cos(a * (8 + r[1] * 2) + y * (1 + f[7] * 2));
        pos.setXYZ(j, x * sw, y + 0.05 * sin(a * (2 + r[4]) + y * 2), z * sw);
        const stripe = sin((3 + r[3]) * y + sin(a * (1 + r[1]) + y * f[2] * 8) * (0.5 + 2 * f[4]));
        col.push(
          ...new T.Color(
            c[stripe > 0.82 ? 3 : stripe < -0.8 ? 4 : stripe < -0.62 ? 5 : 2],
          ).toArray(),
        );
      }
      geo.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      geo.computeVertexNormals();
    } else if (k === 2) {
      geo = new T.IcosahedronGeometry(1.32, 1 + (m % 4));
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const a = v().fromBufferAttribute(pos, i);
        a.multiplyScalar(1 + 0.12 * sin(a.x * r[2] + a.y * r[4]) * cos(a.z * 5));
        pos.setXYZ(i, a.x, a.y * (0.87 + f[0] * 0.52), a.z);
      }
      geo.computeVertexNormals();
    } else if (k === 3)
      geo = new T.TorusKnotGeometry(
        1,
        0.09 + 0.19 * f[3],
        320,
        18,
        2 + (m % 4),
        3 + 2 * (r[1] % 5),
      );
    else if (k === 4) geo = new T.IcosahedronGeometry(0.79, 6);
    else {
      const pos = [],
        idx = [];
      for (let i = 0; i <= 240; i++)
        for (let j = 0; j <= 16; j++) {
          const a = (i * tau) / 240,
            b = (j / 16 - 0.5) * 1.2,
            h = a * (1 + m) * 0.5,
            rad = 1.22 + b * cos(h);
          pos.push(rad * sin(a), b * sin(h) + 0.27 * sin(a * r[1]), rad * cos(a));
          const n = i * 17 + j;
          if (i && j) idx.push(n - 18, n - 17, n, n, n - 1, n - 18);
        }
      geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
    }
    const work = mesh(geo, 2);
    if (geo.attributes.color) {
      work.material.vertexColors = true;
      work.material.color.set("white");
    }
    if (k === 2) {
      const frame = new T.LineSegments(
        new T.EdgesGeometry(geo, 4),
        new T.LineBasicMaterial({ color: c[1], opacity: 0.6, transparent: true }),
      );
      work.add(frame);
    }
    geo.boundsTree = new MeshBVH(geo);
    work.raycast = acceleratedRaycast;
    shapes.push(work);
    if (k === 4) {
      const n = 300 + 70 * m;
      const spikes = batch(new T.ConeGeometry(0.045, 1, 5), n, (o, i) => {
        const a = i * 2.39996,
          h = (i * 2) / n - 1,
          b = sqrt(1 - h * h);
        const axis = v(b * sin(a), h, b * cos(a)),
          len = 0.19 + rand() * 0.25 + 0.7 * (1 + sin(h * r[0] + a * r[3])) * 0.5;
        o.quaternion.setFromUnitVectors(v(0, 1, 0), axis);
        o.position.copy(axis).multiplyScalar(0.74 + len * 0.5);
        o.scale.y = len;
        return 2 + (i % 4);
      });
      updates.push((u, p) => spikes.scale.setScalar(0.95 + 0.1 * sin(u) + p * 0.13));
    }
    if (k === 23 || k === 3) {
      for (let j = 0; j < 2 + r[3]; j++) {
        const a = (j * tau) / (2 + r[3]),
          bead = sphere(0.04 + 0.12 * rand(), (j % 3) + 3);
        updates.push((u, p) =>
          bead.position.set(
            1.97 * cos(a + u * 0.25),
            0.54 * sin(2 * a + u + p),
            1.97 * sin(a + u * 0.25),
          ),
        );
      }
    }
  }
  if (k === 5) {
    sphere(0.52, 2);
    for (let j = 0; j < 5 + m; j++) {
      const d = 0.71 + (j * 1.16) / (5 + m),
        orbit = ring(d, 0.008 + 0.017 * f[0], 1 + (j % 5));
      const planet = sphere(0.06 + rand() * 0.12, 1 + ((j + 2) % 5));
      orbit.add(planet);
      planet.position.set(d, 0, 0);
      updates.push((u, p) =>
        orbit.rotation.set(j * 0.53 + p, j * 0.27 + p * 2, ((j % 2 ? 1 : -1) * u * 3) / d + j),
      );
    }
  }
  if (k === 6) {
    const n = 7 + m;
    const beam = mesh(new T.BoxGeometry(3.6, 0.06, 0.1), 1, 0, 1.28);
    beam.rotation.y = s.angle;
    for (let j = 0; j < n; j++) {
      const len = 1.25 + (1.4 * j) / n,
        h = put(new T.Group(), (j * 3.25) / n - 1.5, 0, 0, beam);
      const b = sphere(0.082 + 0.12 * f[0], 2 + (j % 4));
      h.add(b);
      b.position.y = -len;
      put(new T.Mesh(new T.CylinderGeometry(0.008, 0.008, len), paint(1)), 0, -len / 2, 0, h);
      updates.push((u, p) => (h.rotation.x = 0.69 * sin(u * (2 + j * 0.12) + (j + 1) * p)));
    }
  }
  if (k === 7 || k === 24 || k === 21) {
    const n = k === 7 ? 12 + m : k === 21 ? 220 + m * 50 : 70 + m * 8;
    const box =
      k === 7
        ? new RoundedBoxGeometry(1.9, 0.105, 1.4, 2, 0.04)
        : k === 21
          ? new T.OctahedronGeometry(0.18)
          : new T.CylinderGeometry(0.045, 0.052, 1, 10);
    const inst = batch(box, n, (o, j) => {
      const a = j / n,
        b = k === 21 ? j * 2.39996 : a * tau;
      if (k === 7) {
        o.rotation.y = b * (0.1 + f[3] * 0.5);
        o.scale.x = 0.65 + 0.41 * sin(a * PI);
        o.position.y = (a - 0.5) * 3.2;
      } else if (k === 21) {
        o.position.set(sin(b) * sin(a * PI), 3.1 * (a - 0.5), cos(b) * sin(a * PI));
        o.lookAt(v(0, 0.5 - a, 0));
        o.scale.z = 1 + 2 * f[0];
        o.rotation.z = b * 0.1;
      } else {
        const d = 0.9 + 0.47 * sin(b * (1 + r[2]));
        o.scale.y = 1.5 + 0.8 * sin(b * r[0]) + 0.5 * cos(b * r[4]);
        o.position.set(d * sin(b), o.scale.y * 0.5 - 1.25, d * cos(b));
      }
      return 1 + ((j % r[3]) % 5);
    });
    updates.push((u, p) => (inst.scale.y = 0.94 + 0.1 * sin(2 * u) + 0.1 * p));
  }
  if (k === 8) {
    const world = new C.World({ gravity: new C.Vec3(0, -8, 0) });
    const floor = new C.Body({ mass: 0, shape: new C.Plane() });
    floor.position.y = -1.43;
    floor.quaternion.setFromEuler(-PI / 2, 0, 0);
    world.addBody(floor);
    mesh(new T.CylinderGeometry(1.8, 1.8, 0.1, 60), 4, 0, -1.48);
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2,
        wall = new C.Body({ mass: 0, shape: new C.Box(new C.Vec3(1.4, 3, 0.1)) });
      wall.position.set(1.27 * sin(a), 0, 1.27 * cos(a));
      wall.quaternion.setFromEuler(0, a, 0);
      world.addBody(wall);
    }
    const tiles = Array.from({ length: 14 + 2 * m }, (_, j) => {
      const w = 0.12 + 0.17 * rand(),
        round = j % 3 === 0;
      const b = new C.Body({
        mass: 1,
        shape: round ? new C.Sphere(w) : new C.Box(new C.Vec3(w, w, w)),
      });
      b.position.set(
        ((j % 3) - 1) * 0.64,
        Math.floor(j / 6) * 0.57 - 0.59,
        ((Math.floor(j / 3) % 2) - 0.5) * 0.88,
      );
      b.velocity.set(rand() * 2 - 1, rand(), rand() * 2 - 1);
      b.angularVelocity.set(rand(), rand() * 4, rand());
      world.addBody(b);
      const obj = round
        ? sphere(w, 1 + (j % 5))
        : mesh(new RoundedBoxGeometry(w * 2, w * 2, w * 2, 2, 0.04), 1 + (j % 5));
      return { obj, b, frames: [] as Array<[T.Vector3, T.Quaternion]> };
    });
    for (let i = 0; i < 60; i++) {
      world.step(1 / 50);
      for (const { b, frames } of tiles) {
        const q = b.quaternion;
        frames.push([
          v(b.position.x, b.position.y, b.position.z),
          new T.Quaternion(q.x, q.y, q.z, q.w),
        ]);
      }
    }
    updates.push((u, p) => {
      const j = 58 * (p * 0.6 + 0.2 + 0.2 * sin(u * 1.3)),
        l = Math.floor(j);
      for (const { obj, frames } of tiles) {
        obj.position.lerpVectors(frames[l][0], frames[l + 1][0], j - l);
        obj.quaternion.slerpQuaternions(frames[l][1], frames[l + 1][1], j - l);
      }
    });
  }
  if (k === 9) {
    const text = new Text();
    text.font = new URL("/depth/instrument.woff", location.href).href;
    text.text = s.title.split(" ")[1];
    text.fontSize = 5.7 / (text.text.length * 0.75 + 1);
    text.color = c[1];
    text.curveRadius = 1.85;
    text.anchorX = "center";
    text.anchorY = "middle";
    text.gpuAccelerateSDF = false;
    put(text, 0, 0, 1.03);
    sphere(0.83, 2);
    for (let j = 0; j < 18 + m; j++) {
      const orbit = ring(1.36 + 0.29 * rand(), 0.007 + 0.013 * f[4], 2 + (j % 4));
      updates.push((u) => orbit.rotation.set(j * 0.32, 0.6 * sin(j + u), u * 0.1));
    }
    ready = false;
    text.sync(() => {
      if (alive) {
        ready = true;
        wake();
      }
    });
    pending.push(() => text.dispose());
  }
  if (flight) {
    scene.fog = new T.FogExp2(c[0], 0.071);
    if (k <= 12) {
      const noise = createNoise2D(rand);
      const land = mesh(new T.PlaneGeometry(55, 80), 4, 0, -2, -20);
      land.rotation.x = -PI / 2;
      const cloud = (x: number, z: number) =>
        noise(x * f[2] * 0.6, z * 0.24) * 0.65 + noise(x * 0.08, z * 0.072) * 0.35;
      const n = k === 10 ? 56 : 26;
      batch(
        k === 12 ? new T.ConeGeometry(0.42, 1, 5) : new T.BoxGeometry(1, 1, 1),
        n * 64,
        (o, i) => {
          const x = (((i % n) - n / 2 + 0.5) * 32) / n,
            z = 10 - Math.floor(i / n) * 0.86;
          const h =
            Math.abs(x) < 1.3
              ? 0.03
              : 0.06 + pow(0.52 + 0.5 * cloud(x, z), 1.7) * (k === 11 ? 14 : 9);
          o.position.set(x, h * 0.5 - 2, z);
          o.scale.set((32 / n) * (k === 11 ? 0.83 : 1), h, k === 10 ? 0.88 : 0.76);
          return h < 0.08
            ? 4
            : k === 11
              ? 2 + Math.floor(rand() * 4)
              : h < 1
                ? 2
                : h < 2
                  ? 4
                  : h < 3
                    ? 5
                    : 3;
        },
      );
      if (k === 11)
        batch(new T.BoxGeometry(0.91, 0.055, 0.76), 340, (o, i) => {
          const x = (((i % 13) - 6 + 0.5) * 32) / n,
            z = 10 - Math.floor(i / 13) * 1.72;
          o.position.set(x, 0, z);
          o.scale.x = 1.15;
          o.position.y = Math.abs(x) < 1.3 ? -2 : 12 * pow(0.52 + 0.5 * cloud(x, z), 1.7) - 2;
          return 1;
        });
    } else {
      const hoop = new T.TorusGeometry(2, 0.067 + 0.08 * f[2], 8, 48);
      const beam = new RoundedBoxGeometry(4.6, 0.29, 0.28, 1, 0.06);
      for (let j = 0; j < 33; j++) {
        const frame = put(new T.Group(), k === 14 ? sin(j * 0.36) * 0.95 : 0, 0, 6 - 1.5 * j);
        if (k === 14) {
          put(new T.Mesh(hoop, raw(1 + (j % 5))), 0, 0, 0, frame);
          frame.rotation.y = cos(j * 0.36) * 0.27;
          frame.scale.y = 0.98 + 0.31 * cos(j * 0.72);
        } else {
          frame.rotation.z = j * f[4] * 0.16;
          for (let i = 0; i < 4; i++) {
            const a = PI * 0.5 * i;
            put(
              new T.Mesh(beam, paint(1 + ((i + j) % 5))),
              2.1 * sin(a),
              2.1 * cos(a),
              0,
              frame,
            ).rotation.z = -a;
          }
        }
      }
    }
  }
  if (k >= 15 && k <= 19) {
    ready = false;
    wings(k, c, f)
      .then((data) => {
        if (!alive) {
          destroy(data.scene);
          return;
        }
        for (let j = 0; j < 1 + (m % 5); j++) {
          const obj = j ? data.scene.clone() : data.scene;
          const mix = new T.AnimationMixer(obj);
          mix.clipAction(data.animations[0]).play();
          put(obj);
          obj.scale.setScalar(j ? 0.19 + 0.13 * rand() : 0.91);
          obj.rotation.x = 0.6;
          updates.push((u, p) => {
            mix.setTime(u * (0.88 + 0.13 * j) + p * 3 + j * 0.38);
            obj.position.set(
              j ? 1.56 * cos(j * 2.4 + u * 0.19) : 0,
              0.17 * sin(u * 3 + j) + (j ? 1.36 * sin(j * 2.4 + u * 0.19) : 0),
              j ? -0.5 : 0,
            );
            obj.rotation.z = 0.17 * sin(u + j + p);
          });
          pending.push(() => {
            mix.stopAllAction();
            mix.uncacheRoot(obj);
          });
        }
        ready = true;
        wake();
      })
      .catch(() => {
        if (alive) fail();
      });
  }
  if (k === 20) {
    const galaxy = batch(new T.OctahedronGeometry(1), 3400, (o, j) => {
      const d = pow(rand(), 0.67) * 2,
        a = (j * tau) / (2 + (m % 6)) + d * (1.3 + 2 * f[2]) + pow(rand(), 2) * 0.55;
      o.position.set(d * sin(a), sin(d * 3 + a) * d * 0.08 + (rand() - 0.5) * 0.14, d * cos(a));
      o.scale.setScalar(0.005 + 0.03 * pow(rand(), 5));
      return d < 0.55 ? 1 : 1 + (j % 5);
    });
    galaxy.rotation.x = 0.46;
    updates.push((u) => (galaxy.rotation.y = u * 0.15));
    if (tags.includes("WebGPU optional"))
      void curl(galaxy, () => alive)
        .then((ok) => {
          if (ok && alive) {
            canvas.dataset.compute = "webgpu";
            wake();
          }
        })
        .catch(() => {});
  }
  if (k === 22) {
    for (let j = 0; j < 7 + m; j++) {
      const points = Array.from({ length: 122 }, (_, l) => {
        const a = (l * tau) / 121;
        const d = 1.26 + 0.31 * cos(a * r[0] + j * 0.14);
        return v(
          d * cos(a * 2 + j * 0.11),
          1.15 * sin(a * (1 + (r[4] % 5)) + j * 0.13),
          d * sin(a * 2 + j * 0.14),
        );
      });
      const tr = tube(points, 0.008 + 0.016 * f[4], 1 + (j % 5));
      updates.push((u, p) =>
        tr.rotation.set(
          j * 0.04 + sin(j * 0.11 + u) * 0.31,
          p + j * 0.034 + u * 0.16,
          j * 0.11 * f[3],
        ),
      );
    }
  }
  const ray = new T.Raycaster(),
    point = new T.Vector2(-2, -2);
  const spot = new T.PointLight(c[3], 0, 1.9);
  scene.add(spot);
  const pick = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    point.set(
      ((e.clientX - rect.x) / rect.width) * 2 - 1,
      1 - (2 * (e.clientY - rect.y)) / rect.height,
    );
    wake();
  };
  const leave = () => {
    point.set(-2, -2);
    wake();
  };
  if (shapes.length) {
    canvas.addEventListener("pointermove", pick);
    canvas.addEventListener("pointerleave", leave);
  }
  let dist = 8;
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    camera.aspect = w / h;
    wide = w > h * 1.22;
    camera.updateProjectionMatrix();
    dist = 7.95 / Math.min(1, camera.aspect);
    renderer.setSize(w, h, false);
    composer?.setSize(w, h, false);
    wake();
  });
  const watch = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    wake();
  });
  function wake() {
    if (alive && !id && !document.hidden && visible) id = requestAnimationFrame(render);
  }
  function render(at: number) {
    id = 0;
    if (!alive || !visible || document.hidden) return;
    const state = read();
    if (!state.paused) t += Math.min(0.04, (at - prev) * 0.001) * s.tempo;
    prev = at;
    const p = state.progress,
      u = t + p * 2.4;
    for (const fn of updates) fn(u, p);
    lamp.position.x = 3 + 2 * sin(u * 0.51);
    const yaw = state.angle;
    if (flight) {
      const z = 3 - p * 25 - 0.83 * sin(t * 0.67);
      const x = k === 14 ? 0.93 * sin((6 - z) * 0.24) : 0.35 * sin(t * 0.53);
      const y = (k <= 12 ? 0.63 + 0.62 * cos(p * PI * 3) : 0) + state.pitch;
      camera.position.set(x, y, z);
      const look = vec3.fromValues(0, (k <= 12 ? -1 : 0) + state.pitch * 2 - y, -6);
      vec3.rotateY(look, look, [0, 0, 0], -yaw * 0.3);
      camera.lookAt(x + look[0], y + look[1], z + look[2]);
      camera.rotation.z = 0.08 * sin(t * 0.4 + p * 10) + 0.12 * yaw;
    } else {
      const a = vec3.fromValues(0, 0, dist * (1 - 0.13 * sin(p * PI)));
      vec3.rotateX(a, a, [0, 0, 0], -0.26 - state.pitch);
      vec3.rotateY(a, a, [0, 0, 0], yaw + p * 2.9);
      camera.position.set(a[0], a[1], a[2]);
      camera.lookAt(0, 0, 0);
      root.rotation.y =
        (k === 9 || (k >= 15 && k <= 19) ? 0.22 * sin(t) : t * 0.18) + s.angle * 0.48;
      root.rotation.z = 0.06 * sin(t * 0.74);
      root.position.y = 0.067 * sin(t * 1.35);
      const shift = s.layout === 0 ? -0.16 : s.layout === 1 ? 0.16 : 0;
      camera.setViewOffset(1000, 1000, wide ? shift * 1000 : 0, 0, 1000, 1000);
      camera.aspect = canvas.clientWidth / (canvas.clientHeight || 1);
      camera.updateProjectionMatrix();
      if (shapes.length && point.x > -2) {
        root.updateMatrixWorld();
        camera.updateMatrixWorld();
        ray.setFromCamera(point, camera);
        const hit = ray.intersectObjects(shapes, false)[0];
        if (hit) {
          spot.position.copy(hit.point).addScaledVector(ray.ray.direction, -0.45);
          spot.intensity = 1.8;
        } else spot.intensity = 0;
      } else spot.intensity = 0;
    }
    if (ready) {
      if (composer) composer.render(0.016);
      else renderer.render(scene, camera);
      canvas.dataset.rendered = "true";
    }
    if (!state.paused) wake();
  }
  const lost = () => {
    if (alive) fail();
  };
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", wake);
  resize.observe(canvas);
  watch.observe(canvas);
  return {
    wake,
    close() {
      alive = false;
      cancelAnimationFrame(id);
      resize.disconnect();
      watch.disconnect();
      canvas.removeEventListener("pointermove", pick);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("webglcontextlost", lost);
      document.removeEventListener("visibilitychange", wake);
      composer?.dispose();
      for (const release of pending) release();
      destroy(scene);
      ball.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
function destroy(root: T.Object3D) {
  const geometries = new Set<T.BufferGeometry>(),
    materials = new Set<T.Material>();
  root.traverse((a) => {
    if (a instanceof T.Mesh || a instanceof T.Line) {
      geometries.add(a.geometry);
      for (const m of [a.material].flat()) materials.add(m);
      if (a instanceof T.InstancedMesh) a.dispose();
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}
async function curl(inst: T.InstancedMesh, alive: () => boolean) {
  if (!navigator.gpu) return false;
  const adapter = await navigator.gpu.requestAdapter();
  if (!adapter || !alive()) return false;
  const device = await adapter.requestDevice();
  try {
    const size = inst.count * 64;
    const input = device.createBuffer({
      size,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
    });
    const result = device.createBuffer({
      size,
      usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST,
    });
    device.queue.writeBuffer(input, 0, new Float32Array(inst.instanceMatrix.array));
    const module = device.createShaderModule({
      code: `
    @group(0) @binding(0) var<storage,read_write> stars:array<mat4x4<f32>>;
    @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) i:vec3u){
      if(i.x>=arrayLength(&stars)){return;}
      let a=stars[i.x][3];
      stars[i.x][3].y+=sin(length(a.xz)*8.0)*.13;
    }`,
    });
    const pipeline = await device.createComputePipelineAsync({
      layout: "auto",
      compute: { module, entryPoint: "main" },
    });
    const encoder = device.createCommandEncoder(),
      pass = encoder.beginComputePass();
    pass.setPipeline(pipeline);
    pass.setBindGroup(
      0,
      device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: input } }],
      }),
    );
    pass.dispatchWorkgroups(Math.ceil(inst.count / 64));
    pass.end();
    encoder.copyBufferToBuffer(input, 0, result, 0, size);
    device.queue.submit([encoder.finish()]);
    await result.mapAsync(GPUMapMode.READ);
    if (alive()) {
      inst.instanceMatrix.array.set(new Float32Array(result.getMappedRange()));
      inst.instanceMatrix.needsUpdate = true;
    }
    result.unmap();
    return true;
  } finally {
    device.destroy();
  }
}
