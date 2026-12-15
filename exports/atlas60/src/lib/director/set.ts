import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export type Score = {
  title: string;
  collection: string;
  description: string;
  category: string;
  model: number;
  program: number;
  layout: number;
  duration: number;
  swatches: string[];
  seed: number;
  spec: number[];
  cues: number[][];
  cycles: number;
};
export const pi = Math.PI,
  tau = 2 * pi;
export type Play = (beat: number, scroll: number, cycle: number, emphasis: number) => void;
export const V = T.Vector3;
export function picture(n: number, paint: (g: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = n;
  paint(cv.getContext("2d")!);
  const map = new T.CanvasTexture(cv);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
// Painted studio reflections preserve continuous softbox ribbons across curved surfaces.
function softbox(mirror: boolean) {
  return picture(192, (g) => {
    const gradient = g.createLinearGradient(85, 0, 103, 192);
    const stops: [number, string][] = mirror
      ? [
          [0, "#c6e4ff"],
          [0.22, "#f9ffff"],
          [0.34, "#9da3ac"],
          [0.51, "#2b3039"],
          [0.58, "#131722"],
          [0.6, "#797675"],
          [0.87, "#ddd5cb"],
          [1, "#49494b"],
        ]
      : [
          [0, "#9ec8f2"],
          [0.19, "#eff6fa"],
          [0.44, "#babfc6"],
          [0.77, "#69666c"],
          [1, "#a09993"],
        ];
    stops.forEach(([at, color]) => gradient.addColorStop(at, color));
    g.fillStyle = gradient;
    g.fillRect(0, 0, 192, 192);
    const glow = g.createRadialGradient(56, 52, 4, 56, 52, mirror ? 42 : 94);
    glow.addColorStop(0, "#fffef9");
    glow.addColorStop(1, "#fff5dd00");
    g.fillStyle = glow;
    g.fillRect(0, 0, 192, 192);
    g.translate(96, 96);
    g.rotate(-0.38);
    g.fillStyle = mirror ? "#fffffd" : "#fff9f025";
    g.fillRect(-81, -51, 99, mirror ? 10 : 5);
    g.fillStyle = mirror ? "#f2f4ffb0" : "#caedff24";
    g.fillRect(54, -65, 12, 96);
    const rim = g.createRadialGradient(0, 0, 76, 0, 0, 96);
    rim.addColorStop(0, "#fff0de00");
    rim.addColorStop(1, "#fffbe9db");
    g.fillStyle = rim;
    g.fillRect(-100, -100, 200, 200);
  });
}
export function stage(s: Score, scene: T.Scene) {
  const { spec: f, swatches: c } = s;
  const root = new T.Group();
  scene.add(root);
  const actions: Play[] = [];
  const matte = softbox(false),
    gloss = softbox(true);
  const textures = [matte, gloss];
  const geo = {
    orb: new T.SphereGeometry(1, 28, 18),
    dot: new T.SphereGeometry(1, 12, 8),
    gem: new T.IcosahedronGeometry(1, 0),
    box: new T.BoxGeometry(),
    soft: new RoundedBoxGeometry(1, 1, 1, 2, 0.105),
    disk: new T.CylinderGeometry(1, 1, 1, 52),
    rod: new T.CylinderGeometry(1, 1, 1, 12),
    cone: new T.ConeGeometry(1, 1, 32),
    tor: new T.TorusGeometry(1, 0.087, 8, 48),
    loop: new T.TorusGeometry(1, 0.016, 6, 72),
    bow: new T.TorusGeometry(1, 0.067, 8, 48, pi),
    sheet: new T.PlaneGeometry(),
  };
  const wall = 0x14151b;
  const colors = [
    ...c,
    "#151519",
    "#ede6d8",
    "#d3dae4",
    "#28303b",
    c[2],
    c[3],
    ["#b96e53", "#f3b688", "#9d533c", "#e9ac83", "#7c4735"][Math.floor(f[6] * 5)],
    "#6d3735",
    "#563431",
    "#e08766",
  ];
  const mats: T.Material[] = colors.map(
    (color, i) => new T.MeshMatcapMaterial({ color, matcap: i >= 8 && i <= 11 ? gloss : matte }),
  );
  mats.push(
    new T.MeshBasicMaterial({ color: "#ffedc8" }),
    new T.MeshBasicMaterial({ color: c[3] }),
    new T.MeshBasicMaterial({ color: wall }),
  );
  type Shape = keyof typeof geo | T.BufferGeometry;
  const tracked = new Set<T.BufferGeometry>(Object.values(geo));
  function geometry(form: Shape) {
    const g = typeof form === "string" ? geo[form] : form;
    tracked.add(g);
    return g;
  }
  function group(x = 0, y = 0, z = 0, base: T.Object3D = root) {
    const g = new T.Group();
    g.position.set(x, y, z);
    base.add(g);
    return g;
  }
  function add(
    form: Shape,
    material: number,
    x: number,
    y: number,
    z: number,
    w = 1,
    h = w,
    d = w,
    base: T.Object3D = root,
  ) {
    const obj = new T.Mesh(geometry(form), mats[material]);
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    base.add(obj);
    return obj;
  }
  function many(form: Shape, material: number, count: number, base: T.Object3D = root) {
    const inst = new T.InstancedMesh(geometry(form), mats[material], count);
    inst.frustumCulled = false;
    inst.instanceMatrix.setUsage(T.DynamicDrawUsage);
    base.add(inst);
    const xf = new T.Object3D();
    return (
      j: number,
      x: number,
      y: number,
      z: number,
      w = 1,
      h = w,
      d = w,
      rx = 0,
      ry = 0,
      rz = 0,
    ) => {
      xf.position.set(x, y, z);
      xf.scale.set(w, h, d);
      xf.rotation.set(rx, ry, rz, "YXZ");
      xf.updateMatrix();
      inst.setMatrixAt(j, xf.matrix);
      if (j === 0) inst.instanceMatrix.needsUpdate = true;
    };
  }
  function path(points: number[][], r: number, i: number, base: T.Object3D = root) {
    const line = new T.CatmullRomCurve3(points.map(([x, y, z]) => new V(x, y, z)));
    return add(
      new T.TubeGeometry(line, Math.max(12, 5 * points.length), r, 8, false),
      i,
      0,
      0,
      0,
      1,
      1,
      1,
      base,
    );
  }
  function turned(points: number[][], i: number, base: T.Object3D = root) {
    const outline = new T.SplineCurve(points.map(([x, y]) => new T.Vector2(x, y)));
    return add(new T.LatheGeometry(outline.getPoints(72), 52), i, 0, 0, 0, 1, 1, 1, base);
  }
  const shadow = picture(128, (g) => {
    const shade = g.createRadialGradient(64, 64, 3, 64, 64, 64);
    shade.addColorStop(0, "#211715dd");
    shade.addColorStop(0.44, "#160f105c");
    shade.addColorStop(1, "#16113100");
    g.fillStyle = shade;
    g.fillRect(0, 0, 128, 128);
  });
  textures.push(shadow);
  const material = new T.MeshBasicMaterial({
    map: shadow,
    transparent: true,
    opacity: 0.76,
    depthWrite: false,
  });
  mats.push(material);
  function pool(x: number, y: number, z: number, w: number, d: number, parent: T.Object3D = root) {
    const plane = add("sheet", 19, x, y, z, w, d, 1, parent);
    plane.rotation.x = -pi / 2;
  }
  function clean() {
    root.traverse((o) => {
      if (o instanceof T.InstancedMesh) o.dispose();
    });
    scene.remove(root);
    tracked.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    textures.forEach((m) => m.dispose());
  }
  return { s, root, group, add, many, path, turned, actions, clean, mats, pool, textures };
}
export type Set3 = ReturnType<typeof stage>;
