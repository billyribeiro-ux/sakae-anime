import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Cue } from "./atelier";

const { sin, cos, PI, atan2, sqrt, hypot } = Math;
const tau = 2 * PI;
export const reach = 1.19,
  radius = 0.445,
  cup = 0.525;
export function pose(t: number, p: number) {
  // Work in the plane of the rotating carriage. Every harmonic closes on the 44 s seam.
  const u = 4 * t + 1.5 * p + 0.34 * sin(t * 2);
  const x = 0.375 * sin(u) + 0.052 * sin(2 * t + 0.8),
    y = 0.69 + 0.226 * sin(2 * u - 0.62) + 0.087 * cos(3 * t);
  const tilt = 0.21 * sin(u - 0.53) + 0.079 * sin(3 * t + 0.2);
  const bearing = 0.85 + 0.035 * cos(2 * u);
  const side = (s: number) => {
    const bx = s * 1.035,
      by = -0.78,
      wx = x + s * bearing * cos(tilt),
      wy = y + s * bearing * sin(tilt);
    const dx = wx - bx,
      dy = wy - by,
      d = hypot(dx, dy);
    const h = sqrt(reach * reach - (d * d) / 4) / d;
    const ex = bx + dx * 0.5 + s * dy * h,
      ey = by + dy * 0.5 - s * dx * h;
    return {
      bx,
      by,
      ex,
      ey,
      wx,
      wy,
      lower: atan2(ey - by, ex - bx),
      upper: atan2(wy - ey, wx - ex),
    };
  };
  return {
    x,
    y,
    tilt,
    bearing,
    turn: 0.21 * sin(t * 2 + 0.8) + 0.07 * sin(t * 3),
    left: side(-1),
    right: side(1),
  };
}

export function orrery(
  scene: T.Scene,
  renderer: T.WebGLRenderer,
  key: T.DirectionalLight,
  rim: T.DirectionalLight,
  edge: T.DirectionalLight,
  lamp: T.PointLight,
) {
  const root = new T.Group(),
    carriage = new T.Group();
  scene.add(root);
  root.add(carriage);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  scene.fog = null;
  const env = new RoomEnvironment(),
    pmrem = new T.PMREMGenerator(renderer);
  const softboxes = pmrem.fromScene(env, 0.018);
  env.dispose();
  pmrem.dispose();
  scene.environment = softboxes.texture;
  scene.environmentIntensity = 0.69;
  scene.environmentRotation.y = 0.62;
  key.position.set(-3.6, 6, 3.8);
  key.intensity = 2.65;
  key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  Object.assign(key.shadow.camera, {
    left: -3.65,
    right: 3.65,
    bottom: -3.65,
    top: 3.65,
    near: 0.4,
    far: 16,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.006;
  key.shadow.bias = -0.00012;
  key.shadow.radius = 4;
  rim.position.set(3, 3, -4);
  rim.color.set(0xffdbb0);
  rim.intensity = 2.15;
  edge.position.set(-3, 1, -3);
  edge.intensity = 1.4;
  lamp.color.set(0xff8426);
  lamp.distance = 3.7;
  lamp.intensity = 4.8;
  const material = (color: number, metalness: number, roughness: number) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const brass = material(0xd69552, 0.93, 0.255),
    gold = material(0xf5c788, 0.94, 0.185),
    graphite = material(0x302825, 0.74, 0.34),
    black = material(0x171416, 0.62, 0.28),
    copper = material(0xb55b30, 0.9, 0.24),
    steel = material(0xc8c2bb, 0.95, 0.23),
    ivory = material(0xfde3ad, 0.22, 0.31);
  const indicator = new T.MeshBasicMaterial({ color: 0xffbe63 });
  const add = (g: T.Object3D, geo: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) => {
    const a = new T.Mesh(geo, m);
    a.castShadow = true;
    a.receiveShadow = true;
    a.position.set(x, y, z);
    g.add(a);
    return a;
  };
  const cyl = (
    g: T.Object3D,
    m: T.Material,
    r: number,
    h: number,
    x: number,
    y: number,
    z = 0,
    top = r,
    n = 48,
  ) => add(g, new T.CylinderGeometry(top, r, h, n), m, x, y, z);
  const ring = (g: T.Object3D, m: T.Material, r: number, tube: number, y: number) => {
    const a = add(g, new T.TorusGeometry(r, tube, 10, 144), m, 0, y);
    a.rotation.x = PI / 2;
  };
  const slab = (
    g: T.Object3D,
    m: T.Material,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
  ) => add(g, new T.BoxGeometry(w, h, d), m, x, y, z);
  // Merge the rigid parts of each moving assembly once, keeping their pivots independent.
  function batch(g: T.Group) {
    const groups = new Map<T.Material, T.BufferGeometry[]>();
    for (const a of g.children.slice()) {
      if (!(a instanceof T.Mesh)) continue;
      a.updateMatrix();
      const b = a.geometry.index ? a.geometry.toNonIndexed() : a.geometry;
      b.applyMatrix4(a.matrix);
      if (!groups.has(a.material)) groups.set(a.material, []);
      groups.get(a.material)?.push(b);
      g.remove(a);
      a.geometry.dispose();
    }
    for (const [m, list] of groups) {
      add(g, mergeGeometries(list), m);
      list.forEach((b) => b.dispose());
    }
  }
  const group = (g: T.Group) => {
    const part = new T.Group();
    g.add(part);
    return part;
  };
  const pedestal = group(root);
  // Turned layers, a calibrated bezel and an inset rotating table.
  for (const [r, y, h, top, m] of [
    [1.64, -1.302, 0.076, 1.7, black],
    [1.7, -1.25, 0.028, 1.74, gold],
    [1.74, -1.179, 0.114, 1.74, graphite],
    [1.74, -1.108, 0.028, 1.71, brass],
    [1.71, -1.071, 0.046, 1.66, black],
    [1.51, -1.045, 0.04, 1.49, copper],
    [1.48, -1.03, 0.05, 1.45, graphite],
  ] as const)
    cyl(pedestal, m, r, h, 0, y, 0, top, 144);
  ring(pedestal, gold, 1.676, 0.009, -1.052);
  ring(pedestal, gold, 1.528, 0.006, -1.047);
  ring(pedestal, brass, 1.39, 0.006, -1.005);
  ring(pedestal, brass, 0.49, 0.005, -1.005);
  for (let i = 0; i < 180; i++) {
    const a = (tau * i) / 180;
    slab(
      pedestal,
      i % 15 ? brass : ivory,
      i % 15 ? 0.008 : 0.021,
      0.004,
      i % 5 ? 0.042 : 0.098,
      1.603 * sin(a),
      -1.047,
      1.603 * cos(a),
    ).rotation.y = a;
  }
  batch(pedestal);
  // A warm seamless sweep with a soft contact footprint at the foot.
  const floor = add(
    root,
    new T.PlaneGeometry(140, 140),
    new T.ShaderMaterial({
      vertexShader: `varying vec3 pos;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
      fragmentShader: `varying vec3 pos;
 void main(){
  float r=length(pos.xz);
  float v=smoothstep(1.5,8.,r);
  vec3 c=mix(vec3(.94,.841,.74),vec3(.898,.824,.749),v);
  float foot=max(0.,r-1.58);
  c*=1.-.52*exp(-9.*foot)-.14*exp(-1.7*foot);
  c-=.095*exp(-.6*length((pos.xz-vec2(1.1,-.7))*vec2(.8,1.)));
  float n=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  gl_FragColor=vec4(c+(n-.5)*.009,1.);
 }`,
    }),
    0,
    -1.343,
  );
  floor.rotation.x = -PI / 2;
  floor.castShadow = false;
  floor.receiveShadow = false;
  const shadow = add(
    root,
    new T.PlaneGeometry(12, 12),
    new T.ShadowMaterial({ color: 0x422519, opacity: 0.255 }),
    0,
    -1.341,
  );
  shadow.rotation.x = -PI / 2;
  shadow.castShadow = false;
  const joint = (g: T.Group, r: number) => {
    const hub = (m: T.Material, size: number, d: number, z: number, n = 48) => {
      cyl(g, m, size * r, d, 0, 0, z, size * r, n).rotation.x = PI / 2;
    };
    hub(black, 1, 0.328, 0);
    for (const s of [-1, 1]) {
      hub(brass, 0.96, 0.044, s * 0.178);
      hub(graphite, 0.842, 0.031, s * 0.204);
      hub(gold, 0.696, 0.016, s * 0.221);
      hub(copper, 0.58, 0.02, s * 0.23);
      hub(black, 0.46, 0.023, s * 0.241);
      hub(steel, 0.31, 0.023, s * 0.254, 6);
      hub(black, 0.155, 0.007, s * 0.268, 6);
      for (let j = 0; j < 6; j++) {
        const a = (j * tau) / 6;
        cyl(
          g,
          gold,
          r * 0.048,
          0.009,
          0.774 * r * cos(a),
          0.774 * r * sin(a),
          s * 0.222,
          r * 0.048,
          10,
        ).rotation.x = PI / 2;
      }
    }
  };
  const link = (upper: boolean) => {
    const part = group(carriage);
    const h = upper ? 0.086 : 0.121;
    for (const s of [-1, 1]) {
      const bar = new T.Shape();
      bar.moveTo(0, h);
      bar.lineTo(reach, h * 0.68);
      bar.lineTo(reach, -h * 0.68);
      bar.lineTo(0, -h);
      bar.closePath();
      const slot = new T.Path();
      const a = 0.26,
        b = reach - 0.224,
        r = h * 0.346;
      slot.absarc(a, 0, r, PI / 2, PI * 1.5);
      slot.lineTo(b, -r);
      slot.absarc(b, 0, r, -PI / 2, PI / 2);
      slot.closePath();
      bar.holes.push(slot);
      add(
        part,
        new T.ExtrudeGeometry(bar, {
          depth: 0.055,
          bevelThickness: 0.009,
          bevelSize: 0.009,
          bevelSegments: 3,
          curveSegments: 8,
        }),
        upper ? brass : graphite,
        0,
        0,
        s * (upper ? 0.056 : 0.119) - 0.0275,
      );
      for (const edge of [-1, 1]) {
        const strip = slab(
          part,
          upper ? gold : brass,
          0.844,
          0.009,
          0.006,
          0.603,
          edge * h * 0.684,
          s * (upper ? 0.093 : 0.156),
        );
        strip.rotation.z = (-edge * 0.32 * h) / reach;
      }
    }
    cyl(part, upper ? steel : copper, 0.023, reach - 0.16, reach * 0.5, 0).rotation.z = PI / 2;
    batch(part);
    return part;
  };
  const arms = [-1, 1].map((s) => {
    const base = group(carriage);
    base.position.set(s * 1.035, -0.78, 0);
    cyl(base, brass, 0.285, 0.058, 0, -0.2, 0, 0.245);
    cyl(base, black, 0.236, 0.12, 0, -0.135, 0, 0.169);
    joint(base, 0.198);
    batch(base);
    const lower = link(false),
      upper = link(true),
      elbow = group(carriage),
      wrist = group(carriage);
    joint(elbow, 0.162);
    batch(elbow);
    joint(wrist, 0.118);
    // Facing spindle runs along local +X toward the orb.
    for (const [r, h, x, top, m] of [
      [0.086, 0.09, 0.115, 0.079, black],
      [0.075, 0.066, 0.182, 0.074, brass],
      [0.064, 0.056, 0.24, 0.064, steel],
    ] as const) {
      cyl(wrist, m, r, h, x, 0, 0, top).rotation.z = -PI / 2;
    }
    batch(wrist);
    const pad = group(carriage);
    for (const [r, h, x, top, m] of [
      [0.074, 0.097, -0.105, 0.1, black],
      [0.096, 0.052, -0.058, 0.159, copper],
      [0.162, 0.024, -0.025, 0.165, gold],
      [0.139, 0.013, -0.0065, 0.14, graphite],
      [0.087, 0.004, 0, 0.087, indicator],
    ] as const) {
      cyl(pad, m, r, h, x, 0, 0, top).rotation.z = -PI / 2;
    }
    batch(pad);
    return { s, lower, upper, elbow, wrist, pad };
  });
  // Integrate the amber volume along the refracted ray. Internal seams rotate in object space.
  const amber = new T.ShaderMaterial({
    uniforms: { phase: { value: 0 } },
    vertexShader: `varying vec3 local;
    varying vec3 normalW;
    varying vec3 eye;
    varying vec3 viewLocal;
    void main(){
     local=position;
     normalW=mat3(modelMatrix)*normal;
     eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
     viewLocal=eye*mat3(modelMatrix);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
   varying vec3 local,normalW,eye,viewLocal;
   uniform float phase;
   float panel(vec3 d,vec3 axis,float w,float h) {
      vec3 front=normalize(axis),right=normalize(cross(front,vec3(0.,1.,0.)));
      vec2 xy=vec2(dot(d,right),dot(d,cross(right,front)));
      vec2 a=abs(xy)/vec2(w,h);
      return step(0.,dot(d,front))*(1.-smoothstep(.86,1.,pow(pow(a.x,6.)+pow(a.y,6.),1./6.)));
   }
   void main(){
      vec3 l=normalize(local),n=normalize(normalW),v=normalize(eye);
      vec3 r=reflect(-v,n);
      vec3 dir=refract(-normalize(viewLocal),l,1./1.47);
      float travel=-2.*dot(dir,l);
      float rim=1.-clamp(dot(n,v),0.,1.);
      vec3 col=vec3(.134,.016,.002);
      for(int i=0;i<18;i++){
         vec3 p=l+dir*((float(i)+.5)/18.*travel);
         float rr=length(p);
         float f=sin(p.x*5.+1.2*sin(p.z*4.+phase))+sin(p.z*5.5+sin(p.y*5.))+cos(p.y*7.-.58*sin(phase));
         float vein=.037/(.037+abs(f));
         float fire=exp(-5.8*rr*rr);
         col+=vec3(1.,.205,.019)*fire*(.235+.54*vein);
         col+=vec3(1.,.19,.023)*vein*.235;
         col+=vec3(.98,.67,.29)*exp(-28.*rr*rr)*.92;
      }
      col+=vec3(.54,.135,.01)*exp(-pow(abs(rim-.56)*7.,2.));
      col=mix(col,vec3(.068,.021,.014),smoothstep(.55,.94,rim));
      col+=vec3(.96,.725,.49)*pow(rim,5.);
      col+=vec3(1.,.92,.82)*(3.1*panel(r,vec3(-.68,.96,.7),.42,.165)+.96*panel(r,vec3(-.68,.52,.7),.39,.024));
      col+=vec3(1.,.75,.51)*panel(r,vec3(.92,.5,-.48),.16,.78)*3.;
      col+=vec3(.28,.141,.05)*smoothstep(.35,.95,-r.y);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
   }`,
  });
  const ball = add(carriage, new T.SphereGeometry(radius, 96, 64), amber);
  const cues: Cue[] = [
    (_, p, t) => {
      const q = pose(t, p);
      carriage.rotation.y = q.turn;
      ball.position.set(q.x, q.y, 0);
      ball.rotation.set(0.25 * sin(2 * t), 2 * t + p, q.tilt);
      amber.uniforms.phase.value = 2 * t;
      lamp.position.copy(ball.position).applyQuaternion(carriage.quaternion);
      for (const { s, lower, upper, elbow, wrist, pad } of arms) {
        const a = s < 0 ? q.left : q.right;
        lower.position.set(a.bx, a.by, 0);
        lower.rotation.z = a.lower;
        upper.position.set(a.ex, a.ey, 0);
        upper.rotation.z = a.upper;
        elbow.position.copy(upper.position);
        elbow.rotation.z = a.lower;
        wrist.position.set(a.wx, a.wy, 0);
        wrist.rotation.z = q.tilt + (s > 0 ? PI : 0);
        pad.position.set(q.x + s * cup * cos(q.tilt), q.y + s * cup * sin(q.tilt), 0);
        pad.rotation.z = wrist.rotation.z;
      }
    },
  ];
  return {
    cues,
    dispose() {
      root.traverse((a) => {
        if (a instanceof T.Mesh) a.geometry.dispose();
      });
      for (const m of [
        brass,
        gold,
        graphite,
        black,
        copper,
        steel,
        ivory,
        indicator,
        amber,
        floor.material,
        shadow.material,
      ])
        m.dispose();
      scene.environment = null;
      softboxes.dispose();
      key.shadow.dispose();
      scene.remove(root);
    },
  };
}
