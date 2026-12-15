import {
  type Plate,
  type Score,
  tau,
  segment,
  disk,
  panel,
  tone,
  ring,
  glyph,
  label,
} from "./plate";
const { sin, cos, min, max } = Math;
export const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
export const stations = ["North", "East", "South", "West"];
export function rain(s: Score, index: number, month: number) {
  const season = cos(((month + s.shape) * tau) / 12 + s.phase + index * 0.7);
  return Math.round(34 + season * 25 + s.wave[(index * 5 + month) % 16] * 1.18 + index * 6);
}
export function data({ c, w, h, s, t, p, pick, value }: Plate) {
  const [paper, ink, ...colors] = s.colors,
    L = t * tau + s.phase;
  const u = min(w, h),
    j = Math.round(value),
    radius = u * 0.355;
  const sample = (month: number, i = pick) => rain(s, i, month) / 200;
  const W = w * 0.92,
    H = h * 0.79;
  const gap = W / 12;
  if ([0, 2, 3].includes(s.mode)) {
    for (let i = 0; i < 6; i++) {
      const y = H * (0.5 - i / 5);
      segment(c, -W / 2, y, W / 2, y, ink + "36");
      if (s.mode === 0) label(c, String(i * 40), -W / 2, y - 7, "10px monospace", ink, "left");
    }
    for (let i = 0; i < 12; i++) {
      const x = W * ((i + 0.5) / 12 - 0.5);
      label(c, w < 540 ? months[i].slice(0, 1) : months[i], x, H * 0.55, "12px monospace", ink);
      if (j === i) panel(c, x - gap * 0.49, -H / 2, gap * 0.98, H, ink + "0F");
      if (s.mode !== 0) continue;
      const y = H * (0.5 - sample(i)),
        g = tone(c, 0, y, 0, H / 2, colors[(pick + 1) % 4], colors[pick]);
      c.fillStyle = g;
      c.fillRect(x - gap * 0.34, y, gap * 0.68, H * sample(i));
      const band = 0.43 + 0.37 * sin(L * 2 + i + p * 6);
      panel(
        c,
        x - gap * 0.34,
        y + band * H * sample(i),
        gap * 0.68,
        H * 0.086 * sample(i),
        paper + "AC",
      );
      if (j === i) {
        disk(c, x, y, gap * 0.17, ink);
        ring(c, x, y, gap * 0.24, ink);
      }
    }
    if (s.mode === 0) return;
    for (const row of [3, 2, 1, 0]) {
      const idx = (pick + row) % 4;
      const points = months.map((_, i) => {
        const x = W * ((i + 0.5) / 12 - 0.5);
        const y =
          s.mode === 2
            ? H * (0.5 - 0.155 * row - 0.51 * sample(i, idx))
            : H * (0.5 - sample(i, idx));
        return { x, y };
      });
      c.beginPath();
      for (const { x, y } of points) c.lineTo(x, y);
      c.lineWidth = row === 0 ? 4 : 1.5;
      c.strokeStyle = row === 0 ? ink : colors[idx];
      c.stroke();
      if (s.mode === 2) {
        c.lineTo(points[11].x, 0.5 * H);
        c.lineTo(points[0].x, 0.5 * H);
        c.closePath();
        c.fillStyle = colors[idx] + "C9";
        c.fill();
      }
      const phase = ((t * 3 + idx * 0.14 + p * 0.6) % 1) * 11;
      const k = Math.floor(phase);
      disk(
        c,
        points[k].x + gap * (phase - k),
        points[k].y + (points[k + 1].y - points[k].y) * (phase - k),
        gap * 0.19,
        ink,
      );
      for (let i = 0; i < points.length; i++) {
        const { x, y } = points[i];
        const pulse = 0.5 + 0.5 * sin(L * 2 + p * 5 - i * 0.61);
        disk(c, x, y, min(gap * 0.24, 4 + pulse * 4), row === 0 ? ink : colors[idx]);
        if (i === j && row === 0) ring(c, x, y, gap * 0.26, ink);
      }
    }
    return;
  }
  for (let i = 0; i < 12; i++) {
    const A = (i * tau) / 12 - tau / 4,
      delta = tau / 12,
      v = sample(i),
      pulse = 0.5 + 0.5 * cos(L * 2 + i + p * 5);
    const col = colors[pick];
    if (s.mode === 1) {
      const radius0 = radius * (0.25 + v * 0.78);
      ring(
        c,
        0,
        0,
        radius0 * 0.5 + radius * 0.122,
        i === j ? ink : col,
        max(1, radius0 - radius * 0.244),
        A - delta * 0.46,
        A + delta * 0.46,
      );
      ring(
        c,
        0,
        0,
        radius0 + 6 + pulse * radius * 0.111,
        ink,
        u * 0.007,
        A - delta * 0.43,
        A + delta * 0.43,
      );
      label(c, months[i], radius * 1.19 * cos(A), radius * 1.19 * sin(A), "12px monospace", ink);
    } else {
      const x = (((i % 4) + 0.5) / 4 - 0.5) * W,
        y = ((Math.floor(i / 4) + 0.5) / 3 - 0.5) * H;
      const r = min(W * 0.094, H * 0.126);
      disk(c, x, y, r * 0.85, colors[(i + pick) % 5] + "41");
      ring(c, x, y, r, ink + "33", r * 0.16);
      ring(c, x, y, r, i === j ? ink : col, r * 0.16, -tau / 4, tau * (v - 0.25));
      const angle = L * 2 + i + p * 5;
      ring(c, x, y, r * 0.716, ink, r * 0.063, angle, angle + 2.1);
      disk(c, x + cos(angle) * r * 0.716, y + sin(angle) * r * 0.716, r * 0.094, ink);
      label(c, months[i], x, y, "12px monospace", ink);
    }
  }
  if (s.mode === 1) glyph(c, s.shape, 0, 0, u * 0.13, L + p, ink, paper);
}

function pitch(s: Score, n: number, chord: number, i: number) {
  const key = [0, 3, 5, 7, 10, 12, 15, 19];
  return (
    110 *
    2 **
      (((s.seed % 10) +
        key[s.steps[n % 16]] +
        [
          [0, 4, 7],
          [0, 3, 7],
          [0, 5, 9],
          [0, 7, 12],
        ][chord][i]) /
        12)
  );
}
export function voices() {
  const ctx = new AudioContext(),
    meter = ctx.createAnalyser();
  meter.fftSize = 512;
  meter.connect(ctx.destination);
  const bins = new Uint8Array(meter.frequencyBinCount);
  let last = -1;
  return {
    ready: ctx.resume(),
    close() {
      void ctx.close();
    },
    sample(s: Score, t: number, pick: number, value: number) {
      const n = Math.floor(t * 32);
      if (n !== last) {
        last = n;
        const clock = ctx.currentTime;
        for (let i = 0; i < 3; i++) {
          const wave = ctx.createOscillator(),
            amp = ctx.createGain(),
            pan = ctx.createStereoPanner();
          const hz = pitch(s, n, pick, i),
            length = (60 / s.bpm) * (1.05 + value * 0.74);
          const timbres: OscillatorType[] = ["sine", "triangle", "sine", "triangle", "sine"];
          wave.type = timbres[(s.mode + i) % 5];
          wave.frequency.value = hz;
          if (s.mode === 4) wave.frequency.exponentialRampToValueAtTime(hz * 0.87, clock + length);
          pan.pan.value = (i - 1) * 0.68;
          amp.gain.setValueAtTime(0.0001, clock);
          amp.gain.linearRampToValueAtTime(0.045 * (0.45 + value), clock + 0.02 + i * 0.026);
          amp.gain.exponentialRampToValueAtTime(0.0001, clock + length);
          wave.connect(amp).connect(pan).connect(meter);
          wave.onended = () => {
            wave.disconnect();
            amp.disconnect();
            pan.disconnect();
          };
          wave.start(clock);
          wave.stop(clock + length + 0.05);
        }
      }
      meter.getByteFrequencyData(bins);
      return bins;
    },
  };
}
export function audio({ c, w, h, s, t, p, pick, value, fft }: Plate) {
  const [paper, ink, ...colors] = s.colors,
    u = min(w, h),
    L = t * tau + s.phase,
    N = 36 + s.count * 2;
  const beat = t * 32,
    pulse = 1 - (beat % 1);
  const intensity = (i: number) =>
    fft ? fft[1 + (i % 44)] / 255 : (0.35 + (0.65 * s.wave[i % 16]) / 100) * (0.35 + pulse * 0.65);
  const span = w * 0.91;
  for (let i = 0; i < N; i++) {
    const a = i / N,
      A = L + a * tau,
      amp = intensity(i),
      color = colors[(Math.floor(a * 5) + pick) % 5];
    const wave = sin(A * (2 + pick) + p * 6),
      r = u * (0.12 + 0.18 * amp + 0.07 * wave + 0.06 * value);
    const x = (a - 0.5) * span,
      y = h * 0.16 * wave;
    if (s.mode === 0) {
      const R = u * (0.064 + 0.372 * a);
      c.save();
      c.rotate(L + pick);
      c.scale(1, 0.72 + 0.23 * sin(A + p * 2));
      ring(c, u * 0.091 * cos(A), r * 0.22, R, color, 1.4 + amp * 3, A * 0.24, A * 0.24 + 5.45);
      c.restore();
    } else if (s.mode === 1) {
      c.fillStyle = tone(c, 0, y - r, 0, y + r, color, ink, color);
      c.beginPath();
      c.roundRect(x, y - r, (span / N) * 0.76, r * 2, (span / N) * 0.37);
      c.fill();
      disk(c, x + (span / N) * 0.38, y - r, (span / N) * 0.38, paper);
    } else if (s.mode === 2) {
      c.beginPath();
      c.moveTo(-w * 0.5, h * (a - 0.5));
      c.bezierCurveTo(
        -r,
        sin(A + L * 3) * h * 0.68,
        r,
        wave * h * (0.37 + amp),
        w * 0.5,
        h * (0.5 - a),
      );
      c.strokeStyle = color;
      c.lineWidth = 1.5 + amp * 3;
      c.stroke();
    } else if (s.mode === 3) {
      c.save();
      c.translate(0, y);
      c.rotate(A);
      panel(c, -r * 0.86, x * 0.11, r * 1.72, r * 0.12, color, r * 0.06);
      c.restore();
    } else {
      const R = u * (0.29 + 0.18 * amp);
      segment(c, 0, 0, cos(A) * R, sin(A) * R, ink + "51");
      disk(c, cos(A) * R, sin(A) * R, r * 0.15, color);
      if (i % 6 === 0) glyph(c, s.shape, cos(A) * R, sin(A) * R, r * 0.36, L, ink, paper);
    }
  }
  const r = u * (0.098 + 0.024 * intensity(4));
  disk(c, 0, 0, r, paper);
  ring(c, 0, 0, r, ink);
  label(
    c,
    Math.round(pitch(s, Math.floor(beat), pick, 0)) + " Hz",
    0,
    0,
    min(18, u * 0.034) + "px monospace",
    ink,
  );
}
