import {
  type C,
  type Lens,
  type Score,
  D,
  sin,
  max,
  min,
  floor,
  abs,
  line,
  box,
  dot,
  route,
} from "./tools";
const N = 512;
function plane(w = N) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = w;
  return canvas.getContext("2d", { willReadFrequently: w === 256 })!;
}
function print(c: C, s: Score) {
  const [ink, mid, light, cream, hot] = s.palette.map((f) =>
    [1, 3, 5].map((i) => parseInt(f.slice(i, i + 2), 16)),
  );
  const k = s.mode,
    src = c.getImageData(0, 0, 256, 256),
    out = c.createImageData(256, 256);
  const a = src.data,
    b = out.data;
  for (let i = 0; i < a.length; i += 4) {
    const u = a[i],
      v = a[i + 1],
      w = a[i + 2],
      l = (u + 2 * v + w) / 4;
    const dx = abs(v - a[i + 5]),
      dy = abs(v - a[i + 1025]);
    const edge = min(1, (dx + dy) * 0.05);
    const col = [ink, mid, light, hot, cream][floor(l / 52)];
    for (let j = 0; j < 3; j++) {
      let f = col[j];
      if (k === 4) f = ink[j] + edge * (cream[j] - ink[j]) + l * 0.24;
      if (k === 5) f = cream[j] * (1 - edge) * (l * 0.0025 + 0.4) + ink[j] * edge;
      if (k === 15) f = col[j] * (1 - edge) + hot[j] * edge;
      if (k === 19) f = a[i + j] > 115 ? 255 - a[i + j] : a[i + j] * 1.83;
      b[i + j] = f;
    }
    b[i + 3] = 255;
  }
  c.putImageData(out, 0, 0);
}
export function projector(s: Score, refresh: () => void, fail: () => void) {
  const film = s.film!,
    k = s.mode,
    player = document.createElement("video");
  const [ink, mid, haze, cream, hot] = s.palette;
  const control = new AbortController();
  const filmstrip = Array.from({ length: 7 }, () => plane()),
    work = plane(),
    tiny = plane(256);
  let head = 0,
    mark = -1,
    vectors: Int8Array | undefined,
    alive = true,
    playing = false;
  player.playsInline = player.loop = player.muted = true;
  player.preload = "auto";
  player.onloadeddata = () => refresh();
  player.onseeked = () => refresh();
  player.onerror = fail;
  player.src = film.file;
  void fetch(film.vectors, { signal: control.signal })
    .then((r) => r.arrayBuffer())
    .then((bytes) => {
      if (alive) {
        vectors = new Int8Array(bytes);
        refresh();
      }
    })
    .catch(() => {
      if (alive) fail();
    });
  function close() {
    alive = false;
    control.abort();
    player.pause();
    player.onerror = player.onseeked = player.onloadeddata = null;
    player.removeAttribute("src");
    player.load();
  }
  function draw(
    c: C,
    w: number,
    h: number,
    { t, p, x, y }: Lens,
    paused: boolean,
    seconds: number,
  ) {
    if (!vectors || player.readyState < 2) return false;
    if (paused && playing) {
      playing = false;
      player.pause();
    }
    if (paused && !player.seeking && abs(player.currentTime - (seconds % 4)) > 0.08)
      player.currentTime = seconds % 4;
    if (!paused && !playing) {
      playing = true;
      void player.play().catch(() => {
        playing = false;
      });
    }
    const frame = floor(player.currentTime * 8) % film.frames;
    if (mark < 0) {
      for (const f of filmstrip) f.drawImage(player, 0, 0, N, N);
    }
    if (mark !== frame) {
      head = (head + 1) % 7;
      filmstrip[head].drawImage(player, 0, 0, N, N);
      mark = frame;
    }
    const back = (i = 0) => filmstrip[(head + 7 - i) % 7].canvas;
    const src = back(),
      f = work,
      [a, b, z] = route(s, p);
    const u = sin(t * 3) * 0.5 + 0.5,
      amount = 0.3 + 0.65 * u + p * 1.6 + 0.43 * x;
    f.save();
    f.drawImage(src, 0, 0);
    if ([0, 1, 13].includes(k)) {
      for (let j = 0; j < 16; j++)
        for (let i = 0; i < 16; i++) {
          const offset = frame * 512 + (j * 16 + i) * 2,
            v = vectors[offset],
            l = vectors[offset + 1],
            X = i * 32,
            Y = j * 32;
          const dx = amount * v * 4,
            dy = amount * l * 4;
          if (k === 0) {
            dot(f, hot, X + 16, Y + 16, 2);
            line(f, cream, X + 16, Y + 16, X + 16 + dx, Y + 16 + dy, 1);
          } else if (k === 1) {
            if (abs(v) + abs(l) > 1)
              f.drawImage(back(((j + frame) % 6) + 1), X, Y, 32, 32, X + dx, Y + dy, 33, 33);
          } else f.drawImage(src, X, Y, 32, 32, X + dx * 0.53, Y + dy * 0.53, 35, 35);
        }
    } else if ([4, 5, 12, 15, 19].includes(k)) {
      tiny.drawImage(src, 0, 0, 256, 256);
      print(tiny, s);
      f.drawImage(tiny.canvas, 0, 0, N, N);
    } else if (k === 3) {
      f.translate(256, 256);
      const count = 8 + 2 * s.style;
      for (let j = 0; j < count; j++) {
        f.rotate(D / count);
        f.save();
        f.beginPath();
        f.moveTo(0, 0);
        f.arc(0, 0, 370, 0, D / count + 0.005);
        f.closePath();
        f.clip();
        f.scale(1, j % 2 ? 1 : -1);
        f.rotate(t + p * D);
        f.drawImage(src, -380 + 56 * x, -380, 820, 820);
        f.restore();
      }
    } else if ([7, 17, 18].includes(k)) {
      const size = k === 17 ? 64 : k === 7 ? 8 : 2;
      for (let i = 0; i < N; i += size) {
        const l = floor(i / size + frame) % 7;
        const q = sin(i * 0.034 + t * 6) * amount * 31 + 32 * y;
        if (k === 7) f.drawImage(back(l), i, 0, size, N, i, q, size, N);
        else f.drawImage(back(k === 17 ? l : 0), 0, i, N, size, q, i, N, size);
      }
    } else if (k === 8) {
      f.save();
      f.beginPath();
      f.arc(256 + 130 * x, 256 + 130 * y, 112 + amount * 33, 0, D);
      f.clip();
      f.drawImage(src, -164, -164, 840, 840);
      f.restore();
      f.lineWidth = 2;
      f.strokeStyle = cream;
      f.stroke();
    } else if (k === 9 || k === 14) {
      const count = k === 9 ? 3 : 2;
      box(f, ink, 0, 0, N, N);
      for (let j = 0; j < count; j++)
        for (let i = 0; i < count; i++) {
          const width = N / count;
          f.drawImage(
            back((i + j * count) % 7),
            i * width + 4,
            j * width + 4,
            width - 8,
            width - 8,
          );
        }
      if (k === 14)
        for (let i = 0; i < 32; i++) {
          box(f, cream, 2, i * 16, 9, 10);
          box(f, cream, 501, i * 16, 9, 10);
        }
    } else {
      f.globalCompositeOperation = "screen";
      const n = k === 11 ? 6 : k === 16 ? 4 : 2;
      for (let j = 1; j <= n; j++) {
        const q = j * amount * (k === 16 ? 2 : 12);
        f.globalAlpha = k === 16 ? 0.21 : 0.51 / j;
        f.drawImage(back(j), -q + q * x, -q + q * y, N + 2 * q, N + 2 * q);
      }
      if (k === 6 || k === 10) {
        const g = f.createLinearGradient(0, 0, k === 6 ? 0 : N, k === 6 ? N : 0);
        g.addColorStop(0, haze + "11");
        g.addColorStop(0.25 + 0.5 * u, hot);
        g.addColorStop(1, mid + "11");
        f.globalAlpha = 0.72;
        f.fillStyle = g;
        f.fillRect(0, 0, N, N);
      }
    }
    f.restore();
    const side = min(w, h) * (0.95 + 0.24 * z + u * 0.13);
    const X = w * (0.5 + a * 0.17 + x * 0.09),
      Y = h * (0.5 + b * 0.16 + y * 0.07);
    box(c, ink, 0, 0, w, h);
    c.globalAlpha = 0.47;
    c.drawImage(work.canvas, 0, 0, w, h);
    c.globalAlpha = 1;
    if (s.layout === 0) {
      const z = max(w, h) * (1.12 + 0.13 * u);
      c.drawImage(work.canvas, X - z / 2, Y - z / 2, z, z);
    } else if (s.layout === 1 || s.layout === 2) {
      const hor = s.layout === 1;
      for (let i = -1; i <= 1; i++) {
        const d = min(side, hor ? w * 0.51 : h * 0.6),
          l = X + (hor ? i * (d + 8) : 0),
          v = Y + (!hor ? i * (d + 8) : 0);
        c.save();
        c.translate(l, v);
        c.scale(i && hor ? -1 : 1, i && !hor ? -1 : 1);
        c.drawImage(work.canvas, -d / 2, -d / 2, d, d);
        c.restore();
      }
    } else {
      c.save();
      c.translate(X, Y);
      c.rotate(0.07 * sin(t) + p * 0.35);
      if (s.layout === 3) {
        c.beginPath();
        c.arc(0, 0, side * 0.37, 0, D);
        c.clip();
      } else {
        box(c, cream, -side * 0.39 - 5, -side * 0.39 - 5, side * 0.78 + 10, side * 0.78 + 10);
      }
      c.drawImage(work.canvas, -side * 0.39, -side * 0.39, side * 0.78, side * 0.78);
      c.restore();
    }
    return true;
  }
  return { close, draw };
}
