import { lookup, type Recipe, type Input } from "./recipe";
const kernel = `
struct Frame {
 size:vec2f,origin:vec2f,center:vec2f,angle:f32,scale:f32,
 shape:vec2f,trap:f32,phase:f32
}
@group(0) @binding(0) var<uniform> f:Frame;
@group(0) @binding(1) var<storage,read> palette:array<u32>;
@group(0) @binding(2) var<storage,read_write> pixels:array<u32>;
@compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id) id:vec3u){
 let cell=vec2f(id.xy);
 if(any(cell>=f.size)){return;}
 let q=(cell-f.size*.5)*f.scale;
 let c=cos(f.angle);let s=sin(f.angle);
 var z=vec2f(c*q.x-s*q.y,s*q.x+c*q.y)+f.origin;
 var dist=10.;
 var k=0.;
 for(var i=0;i<16;i++){
  let a=abs(z.x*z.x+z.y*z.y-f.trap);
  let b=abs(z.x+.36*z.y-f.phase*.1);
  dist=min(dist,min(a,b));
  if(dot(z,z)>6.){break;}
  let d=z.x*z.x-z.y*z.y;
  let h=z.x*z.y*2.;
  z=vec2f(mix(d,abs(d),f.shape.x),mix(h,abs(h),f.shape.y))+f.center;
  k+=1.;
 }
 let level=.064+.2*sqrt(k/16.)+.55*exp(-dist*12.)+.14*sin(21.*sqrt(dist)+f.phase+k*.3);
 pixels[id.y*u32(f.size.x)+id.x]=palette[u32(clamp(255.*level,0.,255.))];
}`;
async function setup(palette: Uint32Array<ArrayBuffer>, alive: () => boolean) {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter || !alive()) return;
  const device = await adapter.requestDevice();
  if (!alive()) {
    device.destroy();
    return;
  }
  try {
    const pipeline = await device.createComputePipelineAsync({
      layout: "auto",
      compute: { module: device.createShaderModule({ code: kernel }), entryPoint: "main" },
    });
    const frame = device.createBuffer({
      size: 48,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    });
    const ramp = device.createBuffer({
      size: 1024,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
    });
    device.queue.writeBuffer(ramp, 0, palette);
    const size = 4 * 840 * 840;
    const cells = device.createBuffer({
      size,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC,
    });
    const display = device.createBuffer({
      size,
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
    });
    const group = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [frame, ramp, cells].map((buffer, binding) => ({ binding, resource: { buffer } })),
    });
    return {
      close: () => device.destroy(),
      async calculate(params: Float32Array<ArrayBuffer>) {
        const [w, h] = params;
        device.queue.writeBuffer(frame, 0, params);
        const encoder = device.createCommandEncoder(),
          pass = encoder.beginComputePass();
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, group);
        pass.dispatchWorkgroups(Math.ceil(w / 8), Math.ceil(h / 8));
        pass.end();
        encoder.copyBufferToBuffer(cells, 0, display, 0, w * h * 4);
        device.queue.submit([encoder.finish()]);
        await display.mapAsync(GPUMapMode.READ);
        const data = new Uint8ClampedArray(display.getMappedRange(0, w * h * 4)).slice();
        display.unmap();
        return new ImageData(data, w, h);
      },
    };
  } catch (error) {
    device.destroy();
    throw error;
  }
}
function software(params: Float32Array, palette: Uint32Array) {
  const [w, h, ox, oy, u, v, angle, scale, f, g, trap, t] = params,
    c = Math.cos(angle),
    s = Math.sin(angle);
  const image = new ImageData(w, h),
    data = new Uint32Array(image.data.buffer);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const dx = (i - w * 0.5) * scale,
        dy = (j - h * 0.5) * scale;
      let x = c * dx - s * dy + ox,
        y = s * dx + c * dy + oy,
        k = 0,
        dist = 10;
      for (; k < 16; k++) {
        const r = x * x + y * y;
        dist = Math.min(dist, Math.abs(r - trap), Math.abs(x + 0.36 * y - t * 0.1));
        if (r > 6) break;
        const d = x * x - y * y,
          a = x * y * 2;
        x = d * (1 - f) + Math.abs(d) * f + u;
        y = a * (1 - g) + Math.abs(a) * g + v;
      }
      const level =
        0.064 +
        0.2 * Math.sqrt(k / 16) +
        0.55 * Math.exp(-dist * 12) +
        0.14 * Math.sin(21 * Math.sqrt(dist) + t + k * 0.3);
      data[j * w + i] = palette[Math.min(255, Math.max(0, (level * 255) | 0))];
    }
  }
  return image;
}
export function compute(canvas: HTMLCanvasElement, r: Recipe) {
  const ctx = canvas.getContext("2d", { alpha: false })!,
    palette = lookup(r);
  const out = document.createElement("canvas"),
    inner = out.getContext("2d")!;
  let active = true,
    busy = false,
    gpu: Awaited<ReturnType<typeof setup>>,
    next: Input | undefined;
  canvas.dataset.compute = "cpu";
  setup(palette, () => active)
    .then((k) => {
      if (active) gpu = k;
      else k?.close();
    })
    .catch(() => {});
  function paint(image: ImageData) {
    if (out.width !== image.width || out.height !== image.height) {
      out.width = image.width;
      out.height = image.height;
    }
    inner.putImageData(image, 0, 0);
    ctx.drawImage(out, 0, 0, canvas.width, canvas.height);
  }
  function draw(frame: Input) {
    if (busy) {
      next = frame;
      return;
    }
    const { t, p, x, y } = frame,
      [a, b, c, d, e, f, g, h] = r.traits;
    const ratio = (gpu ? 840 : 360) / Math.max(canvas.width, canvas.height);
    const w = Math.max(1, Math.round(canvas.width * ratio)),
      height = Math.max(1, Math.round(canvas.height * ratio));
    const origins = [
      [-0.72, 0.21],
      [-0.54, 0.54],
      [-0.1, 0.79],
      [-0.4, -0.49],
      [-0.06, -0.68],
      [-0.79, -0.11],
      [-0.28, 0.45],
      [-0.64, 0.34],
      [0.3, -0.45],
      [-0.14, 0.68],
    ];
    const [u, v] = origins[r.form];
    const params = new Float32Array([
      w,
      height,
      (x - 0.5) * 0.96 + (a - 0.5) * 0.3,
      (y - 0.5) * 0.87 + (b - 0.5) * 0.25,
      u + 0.13 * Math.sin(t + c * 6),
      v + 0.11 * Math.cos(t + 6 * d),
      6 * e + 0.35 * Math.sin(t) + p * 1.5,
      (2.78 - 0.78 * f - 1.09 * p) / Math.min(w, height),
      [0, 0.72, 0, 1, 0.5][r.mode],
      [0, 0, 0.94, 0.42, 1][r.mode],
      0.11 + g * 0.9,
      1.7 * Math.sin(t) + 3 * h,
    ]);
    if (!gpu) {
      paint(software(params, palette));
      return;
    }
    busy = true;
    const driver = gpu;
    driver
      .calculate(params)
      .then((image) => {
        if (active) {
          canvas.dataset.compute = "webgpu";
          paint(image);
        }
      })
      .catch(() => {
        if (active) {
          driver.close();
          gpu = undefined;
          canvas.dataset.compute = "cpu";
          drawLater(frame);
        }
      })
      .finally(() => {
        busy = false;
        const pending = next;
        next = undefined;
        if (active && pending) draw(pending);
      });
  }
  function drawLater(frame: Input) {
    next ??= frame;
  }
  return {
    draw,
    close() {
      active = false;
      gpu?.close();
    },
  };
}
