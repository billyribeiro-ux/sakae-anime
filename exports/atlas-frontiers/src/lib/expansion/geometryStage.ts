import * as T from "three";
import { kit } from "./geometryModels";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Site } from "../catalog";
import { photo } from "../site";

type Visit = { open: boolean; finish: number; step: number; spin: number; tilt: number };
export function mountMesh(
  canvas: HTMLCanvasElement,
  s: Site,
  read: () => Visit,
  pin: HTMLElement,
  failed: () => void,
) {
  const spatial = s.area === 16;
  const g = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  if (!g) throw Error("WebGL2 unavailable");
  const renderer = new T.WebGLRenderer({
    canvas,
    context: g,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const world = new T.Scene();
  const camera = new T.PerspectiveCamera(39, 1, 0.075, 95);
  const { root, segments, materials, grainMap, woodMap, enamel, trim, bronze, metal } = kit(s);
  world.add(root);
  const image = new T.TextureLoader().load(
    photo(s),
    () => wake(),
    undefined,
    () => {},
  );
  image.colorSpace = T.SRGBColorSpace;
  const back = new T.MeshBasicMaterial({ map: image });
  materials.push(back);
  const white = new T.HemisphereLight(0xfff9f0, 0xc8c1cc, 1.49);
  const sun = new T.DirectionalLight(0xffebd2, spatial ? 3.1 : 2.65);
  sun.position.set(spatial ? -6.68 : 4.5, 8, spatial ? 2.88 : 3);
  sun.castShadow = true;
  const edge = spatial ? 14 : 5;
  Object.assign(sun.shadow.camera, {
    near: 0.1,
    far: 38,
    top: edge,
    bottom: -edge,
    left: -edge,
    right: edge,
  });
  sun.shadow.mapSize.set(spatial ? 768 : 512, spatial ? 768 : 512);
  sun.shadow.normalBias = 0.019;
  sun.shadow.bias = -0.00023;
  const rim = new T.DirectionalLight(0xd2e4ff, spatial ? 0.8 : 2.14);
  rim.position.set(-4, 2, -3.44);
  const fill = new T.DirectionalLight(0xfff6ed, spatial ? 0.7 : 0.512);
  fill.position.set(-3, 2, 4);
  world.add(sun, white, rim, fill);
  const original = [
    trim.color.clone(),
    enamel.color.clone(),
    bronze.color.clone(),
    metal.color.clone(),
  ];
  const palettes = [
    original,
    [
      new T.Color("#e37848"),
      new T.Color("#a24529"),
      new T.Color("#ae6847"),
      new T.Color("#d69e82"),
    ],
    [
      new T.Color("#a7c9be"),
      new T.Color("#42605e"),
      new T.Color("#8baf98"),
      new T.Color("#629d90"),
    ],
  ];
  let floor: T.Mesh | undefined;
  const extent = new T.Box3();
  let center = new T.Vector3(),
    radius = 1;
  if (spatial) {
    world.fog = new T.FogExp2(0xf5e7d7, 0.036);
    world.background = new T.Color("#eadfc9");
    const hour = s.variant / 9;
    sun.position.set(-7.8 + 3 * hour, 4.9 + 5.5 * hour, 2.88 - 6.1 * hour);
    sun.color.set("#ffd4a3").lerp(new T.Color("#fff8e9"), hour);
    white.color.set("#d6d6ff").lerp(new T.Color("#fffbe8"), hour);
    const frame = new T.Mesh(new T.PlaneGeometry(4.54, 3.37), back);
    frame.position.set(0, 2.12, -11.521);
    if ([0, 3, 8, 9].includes(s.style)) {
      frame.position.set(0, 7.5, -20);
      frame.scale.set(12, 7, 1);
    }
    root.add(frame);
    const soft = new T.PointLight(0xffcd8e, 16, 12);
    soft.position.set(0.38, 2.95, -1.55);
    world.add(soft);
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    // Bake the stationary architectural surfaces into one draw per material.
    const batches = new Map<T.Material, T.BufferGeometry[]>();
    for (const child of root.children) {
      if (!(child instanceof T.Mesh)) continue;
      child.updateMatrix();
      const base = child.geometry;
      const shape = base.index ? base.toNonIndexed() : base;
      shape.applyMatrix4(child.matrix);
      if (shape !== base) base.dispose();
      if (!batches.has(child.material)) batches.set(child.material, []);
      batches.get(child.material)!.push(shape);
    }
    root.clear();
    for (const [material, parts] of batches) {
      const combined = mergeGeometries(parts, false);
      const object = new T.Mesh(combined, material);
      object.receiveShadow = true;
      object.castShadow = material !== back;
      root.add(object);
      for (const part of parts) part.dispose();
    }
  } else {
    root.scale.set(1 + (s.variant - 4.5) * 0.018, 1, 1.036 - 0.014 * s.variant);
    const bounds = new T.Box3().setFromObject(root);
    const sphere = bounds.getBoundingSphere(new T.Sphere());
    center = sphere.center;
    radius = sphere.radius;
    for (const segment of segments) segment.group.position.sub(center);
    const groundMat = new T.ShadowMaterial({ opacity: 0.147 });
    materials.push(groundMat);
    floor = new T.Mesh(new T.PlaneGeometry(20, 20), groundMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -radius * 0.98;
    floor.receiveShadow = true;
    world.add(floor);
  }
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let yaw = 0,
    pitch = 0,
    burst = 0,
    last = 0,
    time = 0;
  let frame = 0,
    ended = false,
    visible = true,
    initial = true;
  const focus = new T.Vector3();
  const stations = [
    [0, 2.17, 6.6],
    [1.31, 1.69, 2.57],
    [-1.15, 2.18, -0.79],
    [0.41, 1.54, -3.12],
  ];
  const names = ["Threshold", "Aisle", "Interior", "Detail"];
  const clock = [0.11, 0.06, 0.04, 0.05, 0.62, 0.04, 0.062, 0.044, 0.11, 0.73];
  function paint(now: number) {
    frame = 0;
    if (ended || !visible || document.hidden) return;
    const state = read();
    const dt = last ? Math.min(0.083, (now - last) / 1000) : 1 / 30;
    last = now;
    if (!quiet) time += dt;
    const alpha = quiet || initial ? 1 : 1 - Math.exp(-dt * 5.4);
    yaw += (state.spin - yaw) * alpha;
    pitch += (state.tilt - pitch) * alpha;
    burst += (Number(state.open) - burst) * alpha;
    const wide = camera.aspect > 1.03;
    if (spatial) {
      const dest = (state.step + (state.open ? 1 : 0)) % 4;
      const station = stations[dest];
      const drift = quiet ? 0 : Math.sin(time * 0.36 + s.variant) * 0.32;

      const position = new T.Vector3(
        station[0] + drift + (s.variant - 4.5) * 0.105,
        station[1] + 0.094 * Math.sin(time * 0.51),
        station[2],
      );
      if (initial || quiet) camera.position.copy(position);
      else camera.position.lerp(position, alpha * 0.67);
      camera.fov = wide ? 54 : 68;
      camera.lookAt(
        camera.position.x * 0.15 + 5 * Math.sin(yaw),
        1.53 + pitch * 3,
        camera.position.z - 5 * Math.cos(yaw),
      );
      canvas.dataset.station = names[dest];
    } else {
      const item = segments[state.step % segments.length];
      const color = palettes[state.finish % 3];
      trim.color.lerp(color[0], alpha);
      enamel.color.lerp(color[1], alpha);
      bronze.color.lerp(color[2], alpha);
      metal.color.lerp(color[3], alpha);
      root.rotation.order = "YXZ";
      root.rotation.y =
        yaw -
        0.57 +
        0.032 * s.variant +
        (quiet ? 0 : 0.19 * Math.sin(time * 0.66 + s.variant * 0.83));
      root.rotation.x = clock[s.style] + 0.19 + pitch + (quiet ? 0 : 0.036 * Math.cos(time * 0.63));
      root.rotation.z = -0.083 + 0.016 * s.variant;
      for (const seg of segments)
        seg.group.position.copy(center).negate().addScaledVector(seg.offset, burst);
      const fit = Math.min(wide ? 0.748 : 0.493, camera.aspect * (wide ? 0.55 : 0.845));
      const distance = (radius * (1 + 0.338 * burst)) / (Math.tan((39 * Math.PI) / 360) * fit);
      camera.position.set(0, 0, distance);
      camera.lookAt(0, 0, 0);
      camera.setViewOffset(
        canvas.width,
        canvas.height,
        wide ? -0.158 * canvas.width : 0,
        wide ? 0 : -0.019 * canvas.height,
        canvas.width,
        canvas.height,
      );
      root.updateMatrixWorld(true);
      if (floor) floor.position.y = extent.setFromObject(root).min.y - 0.028;
      camera.updateMatrixWorld();
      new T.Box3().setFromObject(item.group).getCenter(focus).project(camera);
      pin.style.transform =
        "translate(" +
        Math.round((focus.x * 0.5 + 0.5) * canvas.clientWidth - 22) +
        "px," +
        Math.round((0.5 - focus.y * 0.5) * canvas.clientHeight - 22) +
        "px)";
      canvas.dataset.part = item.name;
    }
    camera.updateProjectionMatrix();
    renderer.render(world, camera);
    canvas.dataset.ready = "mesh";
    initial = false;
    if (!quiet) wake();
  }
  function wake() {
    if (!frame && !ended && visible && !document.hidden) frame = requestAnimationFrame(paint);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(1.7, devicePixelRatio, Math.sqrt(1350000 / (w * h)));
    renderer.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wake();
  }
  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  function lost() {
    visible = false;
    failed();
  }
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", wake);
  io.observe(canvas);
  ro.observe(canvas);
  resize();
  return {
    wake,
    parts: spatial ? names : segments.map((i) => i.name),
    dispose() {
      ended = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      document.removeEventListener("visibilitychange", wake);
      world.traverse((o) => {
        if (o instanceof T.Mesh) o.geometry.dispose();
      });
      for (const material of materials) material.dispose();
      grainMap.dispose();
      woodMap.dispose();
      image.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
