// A deterministic three-dimensional point cloud, projected on the GPU after rotation.
import type { Site } from "./site";
export function cloud(gl: WebGLRenderingContext, site: Site, canvas: HTMLCanvasElement) {
  const program = gl.createProgram()!;
  const data = gl.createBuffer();
  const coords = coordinates(site),
    count = coords.length / 3;
  function attach(type: number, source: string) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(
    gl.VERTEX_SHADER,
    `attribute vec3 point;uniform float angle,ratio,burst,tilt;varying float depth;
 void main(){vec3 p=point;p*=1.+burst*(.2+.45*sin(p.y*15.+angle));
 p.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
 p.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz;
 float z=2.9-p.z; depth=clamp(.55+.46*p.z,.18,1.);
 gl_Position=vec4(p.xy*2.1*vec2(min(1.,1./ratio),min(1.,ratio)),0.,z);
 gl_PointSize=1.1+depth*2.7;}`,
  );
  attach(
    gl.FRAGMENT_SHADER,
    `precision mediump float;varying float depth;uniform vec3 hue;
 void main(){float k=max(0.,1.-length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(mix(hue,vec3(1.),depth*.56),k*depth);}`,
  );
  gl.linkProgram(program);
  const coord = gl.getAttribLocation(program, "point");
  gl.bindBuffer(gl.ARRAY_BUFFER, data);
  gl.bufferData(gl.ARRAY_BUFFER, coords, gl.STATIC_DRAW);
  const u = (n: string) => gl.getUniformLocation(program, n);
  const angle = u("angle"),
    ratio = u("ratio"),
    tilt = u("tilt"),
    burst = u("burst"),
    hue = u("hue");
  const color = new Float32Array(
    site.accent
      .slice(1)
      .match(/../g)!
      .map((h) => parseInt(h, 16) / 255),
  );
  return {
    draw(t: number, x: number, y: number) {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, data);
      gl.enableVertexAttribArray(coord);
      gl.vertexAttribPointer(coord, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(angle, t * 0.24 + x * 2 + site.variant);
      gl.uniform1f(tilt, 0.32 + y * 0.82);
      gl.uniform1f(ratio, canvas.width / canvas.height);
      gl.uniform1f(burst, Number(canvas.dataset.burst ?? 0));
      gl.uniform3fv(hue, color);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.disable(gl.BLEND);
    },
    dispose() {
      gl.deleteBuffer(data);
      gl.deleteProgram(program);
    },
  };
}

function coordinates(site: Site) {
  const count = 7000;
  const coords = new Float32Array(count * 3);
  let seed = site.seed + 1;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const { sin, cos, PI } = Math;
  for (let i = 0; i < count; i++) {
    const u = i / count,
      a = u * PI * 2,
      b = random() * PI * 2,
      r = 0.68 + 0.05 * sin(a * (site.variant + 3)),
      h = random() - 0.5;
    const path = [
      [r * cos(a) + 0.28 * cos(b) * cos(a), 0.28 * sin(b), r * sin(a) + 0.28 * cos(b) * sin(a)],
      [cos(b) * (0.47 + 0.2 * sin(6 * a)), u * 1.55 - 0.77, sin(b) * (0.47 + 0.2 * sin(6 * a))],
      [sin(a * 3) * 0.75 + 0.045 * cos(b), cos(a * 2) * 0.71 + 0.04 * sin(b), sin(a * 5) * 0.41],
      [
        cos(3 * a) * (0.5 + 0.24 * cos(b)),
        sin(3 * a) * (0.5 + 0.24 * cos(b)),
        sin(b + 2 * a) * 0.48,
      ],
      [cos(b) * Math.sqrt(1 - 4 * h * h) * 0.8, 1.6 * h, sin(b) * Math.sqrt(1 - 4 * h * h) * 0.8],
      [
        Math.sign(cos(b)) * Math.sqrt(Math.abs(cos(b))) * r,
        1.2 * h,
        Math.sign(sin(b)) * Math.sqrt(Math.abs(sin(b))) * r,
      ],
    ][site.style];
    coords.set(path, i * 3);
  }

  return coords;
}
// Preserve the same seeded geometry when a graphics context isn't available.
export function stillCloud(canvas: HTMLCanvasElement, s: Site) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const points = coordinates(s);
  const angle = s.variant + 1,
    c = Math.cos(angle),
    z = Math.sin(angle);
  function render() {
    if (!ctx) return;
    const w = (canvas.width = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio))),
      h = (canvas.height = Math.round(canvas.clientHeight * Math.min(2, devicePixelRatio)));
    ctx.fillStyle = "rgba(3,6,20,.76)";
    ctx.fillRect(0, 0, w, h);
    const spread = Number(canvas.dataset.burst);
    for (let i = 0; i < points.length; i += 3) {
      const x = points[i],
        y = points[i + 1],
        a = points[i + 2];
      const f = 1 + spread * (0.2 + 0.45 * Math.sin(y * 15 + angle));
      const k = (f * Math.min(w, h) * 1.05) / (2.9 - f * (x * z + a * c));
      ctx.fillStyle = i % 5 ? "#fff9" : s.accent;
      ctx.fillRect(w / 2 + (x * c - a * z) * k, h / 2 + (y * 0.78 - a * 0.32) * k, 1.6, 1.6);
    }
    canvas.dataset.points = "7000";
    canvas.dataset.ready = "static";
  }
  const size = new ResizeObserver(render),
    spread = new MutationObserver(render);
  size.observe(canvas);
  spread.observe(canvas, { attributes: true, attributeFilter: ["data-burst"] });
  render();
  return () => {
    size.disconnect();
    spread.disconnect();
  };
}
