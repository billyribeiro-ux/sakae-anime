// Each byte is a bar of eight eighth notes, most significant bit first.
// The three bytes encode kick, snare and hi-hat respectively.
const chart = [
  [
    0x8822aa, 0x8a22aa, 0x9822ff, 0x8922ab, 0xa822fa, 0x9226aa, 0x8c23ee, 0x9922af, 0x9422ab,
    0x9a26ef,
  ],
  [
    0x8024aa, 0x8222ba, 0x8426ae, 0x9023ea, 0x8126ba, 0x9226ea, 0x8123ee, 0x8422ab, 0x8122ae,
    0x8826ba,
  ],
  [
    0x9522ef, 0x8b32af, 0x9233bb, 0xa522ff, 0x9832da, 0x9626fa, 0x9126db, 0x8923fb, 0x8d22dd,
    0x9326eb,
  ],
  [
    0xcc22ff, 0xee22aa, 0x9922ff, 0x9b22ee, 0xdb22ff, 0xcd26ff, 0xdd22af, 0x8f23fe, 0x9e22ff,
    0xeb26ee,
  ],
  [
    0x922492, 0x942952, 0x912596, 0x924992, 0x944ab6, 0x9225da, 0x894a96, 0xa452b5, 0x9452da,
    0x9225b6,
  ],
];
export const scoreFor = (style: number, variant: number) =>
  Array.from({ length: 24 }, (_, index) => Boolean(chart[style][variant] & (1 << (23 - index))));
export const feel = ["Straight", "Swing", "Broken", "Double kick", "Cross rhythm"];
const swing = [0, 0.28, 0.1, 0, 0.13];
export function interval(style: number, bpm: number, step: number) {
  return (30 / bpm) * (1 + swing[style] * (step % 2 === 0 ? 1 : -1));
}
const textures = new WeakMap<BaseAudioContext, AudioBuffer>();
function noise(ac: BaseAudioContext) {
  const found = textures.get(ac);
  if (found) return found;
  const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * 0.5), ac.sampleRate);
  const data = b.getChannelData(0);
  let state = 83657;
  for (let k = 0; k < data.length; k++) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    data[k] = state / 2147483648 - 1;
  }
  textures.set(ac, b);
  return b;
}
export function strike(ac: BaseAudioContext, style: number, row: number, time: number, k: number) {
  const amp = ac.createGain();
  const v = [0.36, 0.16, 0.055][row] * (k % 2 ? 0.74 : 1);
  const tail = [
    [0.35, 0.2, 0.08],
    [0.24, 0.33, 0.19],
    [0.17, 0.11, 0.065],
    [0.22, 0.26, 0.13],
    [0.19, 0.12, 0.075],
  ][style][row];
  amp.gain.setValueAtTime(0.0001, time);
  amp.gain.exponentialRampToValueAtTime(v, time + 0.002);
  amp.gain.exponentialRampToValueAtTime(0.0001, time + tail);
  amp.connect(ac.destination);
  if (row === 0 || (style === 4 && row === 1)) {
    const osc = ac.createOscillator();
    const base = row === 1 ? 186 : [46, 65, 54, 41, 90][style];
    osc.frequency.setValueAtTime(base * 2.8, time);
    osc.frequency.exponentialRampToValueAtTime(base, time + 0.07);
    osc.connect(amp);
    osc.start(time);
    osc.stop(time + tail + 0.01);
  } else {
    const src = ac.createBufferSource(),
      f = ac.createBiquadFilter();
    src.buffer = noise(ac);
    f.type = row === 1 ? "bandpass" : "highpass";
    f.frequency.value = row === 1 ? [1450, 2600, 1880, 900, 1270][style] : 5300 + style * 460;
    src.connect(f).connect(amp);
    src.start(time, k * 0.012);
    src.stop(time + tail + 0.01);
  }
}
// Render a warm-up bar first, then wrap its tails into the exported loop.
export async function wave(style: number, steps: boolean[], bpm: number) {
  const rate = 44100,
    count = Math.round((rate * 240) / bpm);
  const ac = new OfflineAudioContext(1, count * 2, rate);
  let time = 0;
  for (let n = 0; n < 16; n++) {
    const k = n % 8;
    for (let row = 0; row < 3; row++) if (steps[8 * row + k]) strike(ac, style, row, time, k);
    time += interval(style, bpm, k);
  }
  const data = (await ac.startRendering()).getChannelData(0);
  const bytes = new ArrayBuffer(44 + 2 * count),
    view = new DataView(bytes);
  const word = (start: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(start + i, s.charCodeAt(i));
  };
  word(0, "RIFF");
  view.setUint32(4, 36 + count * 2, true);
  word(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  word(36, "data");
  view.setUint32(40, count * 2, true);
  for (let i = 0; i < count; i++)
    view.setInt16(44 + i * 2, Math.round(32767 * Math.min(1, Math.max(-1, data[count + i]))), true);
  return new Blob([bytes], { type: "audio/wav" });
}
