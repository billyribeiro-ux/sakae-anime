import { Frequency } from "tone";
export async function play(ctx: AudioContext, key: number) {
  const bus = ctx.createGain(),
    meter = ctx.createAnalyser();
  meter.fftSize = 512;
  const data = new Uint8Array(meter.frequencyBinCount);
  if (ctx.audioWorklet) {
    await ctx.audioWorklet.addModule("/lab/air.js");
    if (ctx.state === "closed") return;
    bus.connect(new AudioWorkletNode(ctx, "air")).connect(meter);
  } else bus.connect(meter);
  meter.connect(ctx.destination);
  const start = ctx.currentTime;
  bus.gain.setValueAtTime(0, start);
  bus.gain.linearRampToValueAtTime(0.084, start + 0.4);
  for (const [i, interval] of [0, 7, 12, 16, 23].entries()) {
    const wave = ctx.createOscillator(),
      v = ctx.createGain(),
      mod = ctx.createOscillator(),
      volume = ctx.createGain();
    wave.frequency.value = Frequency(41 + interval + key, "midi").toFrequency();
    mod.frequency.value = 0.13 + i * 0.093;
    volume.gain.value = 0.24;
    v.gain.value = 0.3;
    mod.connect(volume).connect(v.gain);
    wave.connect(v).connect(bus);
    mod.start();
    wave.start();
  }
  return () => {
    meter.getByteFrequencyData(data);
    return data.slice(0, 22).reduce((a, n) => a + n, 0) / 680;
  };
}
