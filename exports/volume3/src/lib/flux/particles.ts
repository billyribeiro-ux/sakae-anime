import type { Score } from "./stage";
const kernel = `
struct State { phase:f32, travel:f32, x:f32, y:f32 }
@group(0) @binding(0) var<storage,read_write> stars:array<vec4f>;
@group(0) @binding(1) var<uniform> state:State;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id:vec3u) {
 let i=id.x;
 let q=stars[i];
 var v=q.xy;
 let f=4.+4.*q.z;
 let time=state.phase+q.w*6.;
 let center=vec2f(state.x,state.y)-.5;
 for(var j=0; j<11; j++) {
   let d=v-center;
   let force=vec2f(sin(f*v.y+time),cos(f*v.x-time));
   v+=.0017*force+(.0006+state.travel*.001)*vec2f(-d.y,d.x)/(.04+dot(d,d));
 }
 stars[i]=vec4f(v,q.zw);
}`;
type Kernel = {
  step: (
    points: Float32Array<ArrayBuffer>,
    uniforms: Float32Array<ArrayBuffer>,
  ) => Promise<Float32Array>;
  close: () => void;
};
async function accelerate(size: number, alive: () => boolean): Promise<Kernel | undefined> {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter || !alive()) return;
  const device = await adapter.requestDevice();
  if (!alive()) {
    device.destroy();
    return;
  }
  try {
    const data = device.createBuffer({
      size,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
    });
    const config = device.createBuffer({
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    });
    const result = device.createBuffer({
      size,
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
    });
    const pipeline = await device.createComputePipelineAsync({
      layout: "auto",
      compute: { module: device.createShaderModule({ code: kernel }), entryPoint: "main" },
    });
    const group = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: { buffer: data } },
        { binding: 1, resource: { buffer: config } },
      ],
    });
    return {
      async step(points, uniforms) {
        device.queue.writeBuffer(data, 0, points);
        device.queue.writeBuffer(config, 0, uniforms);
        const encoder = device.createCommandEncoder(),
          pass = encoder.beginComputePass();
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, group);
        pass.dispatchWorkgroups(points.length / 256);
        pass.end();
        encoder.copyBufferToBuffer(data, 0, result, 0, size);
        device.queue.submit([encoder.finish()]);
        await result.mapAsync(GPUMapMode.READ);
        const displaced = new Float32Array(result.getMappedRange()).slice();
        result.unmap();
        return displaced;
      },
      close() {
        device.destroy();
      },
    };
  } catch (error) {
    device.destroy();
    throw error;
  }
}
const { PI, sin, cos } = Math;
export function particles(ctx: CanvasRenderingContext2D, s: Score, random: () => number) {
  const canvas = ctx.canvas,
    N = 5120;
  const seeds = Array.from({ length: N }, () => [
    random(),
    random(),
    random(),
    random() + random() - 1,
  ]);
  const points = new Float32Array(N * 4);
  const [a, b, c, d, e, f] = s.shape;
  let closed = false,
    compute: Kernel | undefined,
    busy = false,
    shift: Float32Array | undefined;
  canvas.dataset.gpu = "cpu";
  accelerate(points.byteLength, () => !closed)
    .then((gpu) => {
      if (closed) gpu?.close();
      else compute = gpu;
    })
    .catch(() => {});
  function paint(data: Float32Array) {
    const w = canvas.width,
      h = canvas.height,
      u = Math.min(w, h);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let layer = 0; layer < 8; layer++) {
      ctx.fillStyle = s.color[1 + Math.floor(layer / 2)];
      ctx.globalAlpha = 0.33 + layer * 0.069;
      const radius = (0.0018 + 0.00056 * (layer % 3)) * u;
      ctx.beginPath();
      for (let i = layer; i < N; i += 8) {
        const x = w * 0.5 + data[i * 4] * u,
          y = h * 0.5 + data[i * 4 + 1] * u;
        const r = radius * (0.32 + data[i * 4 + 2]);
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, 2 * PI);
        if (layer === 7 && i % 16 === 7) {
          ctx.fillRect(x - 5 * r, y - r * 0.25, r * 10, r * 0.5);
          ctx.fillRect(x - 0.25 * r, y - 4 * r, r * 0.5, r * 8);
        }
      }
      ctx.fill();
    }
    ctx.restore();
  }
  return {
    close() {
      closed = true;
      compute?.close();
    },
    draw(t: number, p: number, mx: number, my: number) {
      for (let i = 0; i < N; i++) {
        const [u, v, z, l] = seeds[i],
          j = i % s.sources.length,
          [ox, oy, power] = s.sources[j];
        const q = 2 * PI * u + t,
          r = 0.12 + 0.34 * v;
        let x = 0,
          y = 0;
        switch (s.style) {
          case 0: {
            const h = q + 0.18 * sin(t + v * 6) + 0.21 * j;
            x = 0.43 * cos(h) + 0.112 * l + 0.23 * (ox - 0.5);
            y = 0.18 * sin(h * (1 + Math.floor(a * 3))) + 0.46 * (oy - 0.5) + (0.12 + d * 0.08) * l;
            break;
          }
          case 1: {
            const h = (u + 1 + t / (2 * PI)) % 1;
            x = (ox - 0.5) * 0.84 + 0.14 * sin(7 * h + t * 2 + j) + l * h * 0.19;
            y = 0.52 - h * 1.07 + 0.04 * sin(z * 17);
            break;
          }
          case 2: {
            const h = (u + 1 + t / PI) % 1;
            x = (h - 0.5) * (0.5 + power) * (0.9 + 0.13 * l);
            y = 0.32 - 4 * h * (1 - h) * (0.23 + 0.51 * power + 0.09 * z) + 0.04 * l;
            break;
          }
          case 3: {
            const h = (j * PI) / s.sources.length + 0.62 * sin(t + 3 * oy);
            const u = (0.23 + 0.25 * power + 0.026 * l) * sin(q),
              v = (0.062 + 0.13 * e) * cos(q) + 0.04 * l;
            x = cos(h) * u - sin(h) * v;
            y = sin(h) * u + cos(h) * v;
            break;
          }
          default: {
            const h = t + (j * PI * 2) / s.sources.length + r * (3 + c * 5) + l * (0.22 + b);
            x = r * cos(h);
            y = r * sin(h);
          }
        }
        const angle = p * 2.1 + 0.14 * sin(t) + f - 0.48;
        const scale = 0.84 + 0.36 * p + 0.18 * v;
        points[i * 4] = (x * cos(angle) + y * sin(angle)) * scale + 0.23 * (mx - 0.5);
        points[i * 4 + 1] = (y * cos(angle) - x * sin(angle)) * scale + 0.23 * (my - 0.5);
        points[i * 4 + 2] = z;
        points[i * 4 + 3] = v;
      }
      if (compute && !busy) {
        busy = true;
        const gpu = compute;
        const original = points.slice();
        gpu
          .step(points, new Float32Array([t, p, mx, my]))
          .then((data) => {
            if (!closed) {
              canvas.dataset.gpu = "webgpu";
              for (let i = 0; i < data.length; i++) data[i] -= original[i];
              shift = data;
            }
          })
          .catch(() => {
            if (!closed) {
              gpu.close();
              compute = undefined;
              canvas.dataset.gpu = "cpu";
              shift = undefined;
            }
          })
          .finally(() => {
            busy = false;
          });
      }
      // Apply the last complete displacement field to the current positions.
      if (shift) {
        for (let i = 0; i < points.length; i++) points[i] += shift[i];
        paint(points);
      } else {
        for (let i = 0; i < points.length; i += 4) {
          let x = points[i],
            y = points[i + 1];
          const f = 4 + 4 * points[i + 2],
            time = t + 6 * points[i + 3];
          for (let j = 0; j < 11; j++) {
            const dx = x + 0.5 - mx,
              dy = y + 0.5 - my,
              k = (0.0006 + 0.001 * p) / (0.04 + dx * dx + dy * dy);
            const nx = x + 0.0017 * sin(f * y + time) - k * dy;
            y += 0.0017 * cos(f * x - time) + k * dx;
            x = nx;
          }
          points[i] = x;
          points[i + 1] = y;
        }
        paint(points);
      }
    },
  };
}
