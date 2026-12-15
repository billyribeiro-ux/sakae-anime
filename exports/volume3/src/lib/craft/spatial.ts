import { disc, box, line, TAU, type C, type Score } from "./draw";
const { cos, sin, pow } = Math;
type Event = { row: number; note: number; x: number; z: number; energy: number };
export function voices(
  s: Score,
  t: number,
  p: number,
  amount: number,
  transpose: number,
  pattern: number[][],
) {
  const playhead = t * 32;
  const beats = s.family === 7 ? playhead / 2 : playhead,
    step = Math.floor(beats);
  const v: Event[] = [];
  for (let i = 0; i < 4; i++) {
    const phase = s.angle + TAU * (t * (s.family === 8 ? 2 + amount * 3 : 1) + i * 0.25) + p * TAU;
    const x =
      s.family === 7
        ? (amount - 0.5) * 5 + 0.6 * cos(phase)
        : cos(phase) * (s.family === 8 ? 1.9 : 1);
    const z = sin(phase);
    const trigger =
      s.family === 7
        ? i === step % 4 || i === 0
        : s.family === 8
          ? (step + i) % 3 === 0
          : !!pattern[i][step % 8];
    const note =
      s.chord[i] +
      s.shift +
      transpose +
      (s.family === 9 ? 0 : [0, 5, -2, 3][Math.floor(t * 4) % 4]);
    const energy = trigger ? pow(1 - (beats - step), 2) : 0;
    v.push({ row: i, note, x, z, energy });
  }
  return { v, step };
}
export function synth() {
  const ctx = new AudioContext();
  const meter = ctx.createAnalyser();
  meter.fftSize = 512;
  meter.smoothingTimeConstant = 0.68;
  meter.connect(ctx.destination);
  const data = new Uint8Array(meter.frequencyBinCount);
  let last = -1;
  const space = [0, 1, 2, 3].map(() => {
    const pan = ctx.createPanner();
    pan.panningModel = "equalpower";
    pan.distanceModel = "inverse";
    pan.rolloffFactor = 0.45;
    pan.connect(meter);
    return pan;
  });
  return {
    ready: ctx.resume(),
    stop() {
      void ctx.close();
    },
    sample(s: Score, mix: ReturnType<typeof voices>) {
      const now = ctx.currentTime;
      for (const { x, z, row, note, energy } of mix.v) {
        const pan = space[row];
        pan.positionX.setTargetAtTime(x, now, 0.022);
        pan.positionZ.setTargetAtTime(-1.7 + z, now, 0.022);
        if (mix.step === last || energy === 0) continue;
        const drum = s.family === 9 && s.kind === 2;
        const length = ((s.family === 7 ? 2.9 : s.family === 8 ? 1.76 : 0.86) * 60) / s.bpm;
        const freq = drum
          ? [65, 150, 660, 1320][row]
          : (s.family === 7 && s.kind === 2 ? 65.41 : 130.81) * pow(2, note / 12);
        const types: OscillatorType[] = ["sine", "triangle", "sine", "triangle", "sine"];
        for (let harmonic = 0; harmonic < 2; harmonic++) {
          const osc = ctx.createOscillator(),
            gain = ctx.createGain();
          osc.type = types[(s.kind + harmonic) % 5];
          const hz = freq * (harmonic ? [3.01, 2, 1.01, 1.5, 2.98][s.kind] : 1);
          osc.frequency.setValueAtTime(hz, now);
          if (drum) osc.frequency.exponentialRampToValueAtTime(0.53 * hz, now + 0.06);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(
            harmonic ? 0.02 : 0.08,
            now + (s.kind === 3 ? 0.06 : 0.009),
          );
          gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
          osc.connect(gain).connect(pan);
          osc.onended = () => {
            osc.disconnect();
            gain.disconnect();
          };
          osc.start(now);
          osc.stop(now + length + 0.05);
        }
      }
      last = mix.step;
      meter.getByteFrequencyData(data);
      return data;
    },
  };
}
export function spectrum(
  c: C,
  w: number,
  h: number,
  s: Score,
  t: number,
  p: number,
  mix: ReturnType<typeof voices>,
  bands?: Uint8Array,
) {
  const [paper, ink, ...colors] = s.colors,
    k = s.kind,
    L = t * TAU;
  const u = Math.min(w, h),
    n = 12 + s.density * 2;
  const level = (i: number) => (bands ? bands[1 + (i % 72)] / 255 : mix.v[i % 4].energy);
  c.translate(w / 2, h / 2);
  const count = s.family === 8 ? n * 3 : n;
  if (s.family === 7) {
    for (let i = 0; i < 4; i++) {
      const v = mix.v[i],
        color = colors[i];
      c.save();
      c.translate(0.09 * v.x * w, v.z * h * 0.12);
      c.rotate((i * TAU) / 4 + s.angle + L + p * 2);
      const r = 0.208 * u * (1 + 0.36 * v.energy);
      const gradient = c.createLinearGradient(-r, -r, r, r);
      gradient.addColorStop(0, ink);
      gradient.addColorStop(0.5, color);
      gradient.addColorStop(1, paper);
      c.fillStyle = gradient;
      c.strokeStyle = ink;
      c.lineWidth = Math.max(1, u * 0.002);
      if (k === 0) {
        disc(c, 0, 0, r);
        c.stroke();
      }
      if (k === 1) {
        box(c, -r, -r * 1.24, r * 2, 2 * r, r * 0.8);
        c.stroke();
      }
      if (k === 2) {
        c.beginPath();
        c.ellipse(0, 0, r * 0.48, r * 1.6, 0, 0, TAU);
        c.fill();
        c.stroke();
      }
      if (k === 3) {
        c.beginPath();
        c.moveTo(-r, 0);
        c.bezierCurveTo(0, r * 2, 0, -r * 2, r, 0);
        c.closePath();
        c.fill();
        c.stroke();
      }
      if (k === 4) {
        box(c, -r, -r, r * 2, r * 2, 0.22 * r);
        c.stroke();
      }
      for (let j = 0; j < 12; j++) {
        c.rotate(TAU / 12);
        c.fillStyle = paper;
        disc(c, 0, -r * (0.58 + level(i + j) * 0.27), u * 0.004);
      }
      c.restore();
    }
    for (let i = 0; i < 100; i++) {
      const a = (i / 100) * TAU;
      c.strokeStyle = i % 10 === 0 ? ink : ink + "91";
      const len = u * (0.43 + 0.05 * level(i));
      line(c, cos(a) * u * 0.405, sin(a) * u * 0.405, cos(a) * len, sin(a) * len);
    }
  }
  if (s.family === 8) {
    for (let i = 0; i < count; i++) {
      const f = i / count,
        a = TAU * f + L + s.angle;
      const pulse = 0.45 + 0.18 * sin(a * 5 + L * 3 + p * 6) + 0.33 * level(i);
      const radius = u * (0.14 + 0.34 * pulse);
      c.save();
      c.rotate(a);
      c.fillStyle = colors[Math.floor(f * 4)];
      c.strokeStyle = c.fillStyle;
      if (k === 0) box(c, -0.004 * u, 0.15 * u, 0.008 * u, radius * 0.72, 2);
      if (k === 1) {
        for (let j = 0; j < 16; j++)
          disc(c, 0, radius * (0.4 + j / 18), u * 0.004 * (0.55 + 0.45 * sin(a + j + L * 6)));
      }
      if (k === 2) {
        c.beginPath();
        c.ellipse(0, radius * 0.8, u * 0.23, radius * 0.4, a + p * 2, 0, TAU);
        c.stroke();
      }
      if (k === 3) {
        const g = c.createRadialGradient(0, radius, u * 0.005, 0, radius, u * 0.092);
        g.addColorStop(0, ink);
        g.addColorStop(0.63, c.fillStyle);
        g.addColorStop(1, paper);
        c.fillStyle = g;
        disc(c, 0, radius, u * 0.084);
      }
      if (k === 4) {
        c.beginPath();
        c.moveTo(0, u * 0.12);
        c.quadraticCurveTo(-u * pulse * 0.6, radius * 1.38, 0, radius);
        c.stroke();
      }
      c.restore();
    }
    c.fillStyle = ink;
    disc(c, 0, 0, u * 0.089);
    c.fillStyle = paper;
    c.font = u * 0.04 + "px monospace";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(String(mix.step + 1).padStart(2, "0"), 0, 0);
  }
  if (s.family === 9) {
    const columns = 40 + s.density;
    for (let j = 0; j < 4; j++) {
      c.beginPath();
      const color = colors[j];
      c.lineWidth = u * 0.014;
      c.strokeStyle = color;
      c.fillStyle = color;
      const gap = w / columns;
      for (let i = 0; i <= columns; i++) {
        const a = (i / columns) * TAU;
        const val = sin(a * (s.form + 1) + L * 5 + p * 4 + j + s.angle);
        const y =
          ((j - 1.5) * h) / 5 + val * (h * (0.075 + mix.v[j].energy * 0.06) + level(i) * 0.09 * h);
        const x = (i - columns / 2) * gap;
        if (k === 0) box(c, x, y, gap * 0.7, u * 0.12, 2);
        if (k === 1) c.lineTo(x, y);
        if (k === 2) disc(c, x, y, gap * (0.25 + 0.42 * level(i)));
        if (k === 3) {
          c.lineWidth = gap * 0.28;
          line(c, x, y, x + val * gap, -y);
        }
        if (k === 4) {
          c.beginPath();
          c.arc(x, y, gap * (1.7 + val * 0.3), 0, TAU);
          c.stroke();
        }
      }
      if (k === 1) c.stroke();
    }
  }
}
