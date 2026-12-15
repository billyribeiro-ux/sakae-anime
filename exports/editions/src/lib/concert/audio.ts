import type { Work } from "../spec";
// An audio context is created only in response to a Sound button press.
let context: AudioContext | undefined;
let last = "",
  voices = new Set<OscillatorNode>();
export function silence(dispose = false) {
  for (const v of voices) v.stop();
  voices.clear();
  last = "";
  if (dispose && context) {
    void context.close();
    context = undefined;
  }
}
export function toggle(_p: Work, on: boolean) {
  if (!on) {
    silence(true);
    return;
  }
  context ??= new AudioContext();
  void context.resume();
}
export function pulse(p: Work, i: number, time: number, on: boolean) {
  const a = context;
  if (!a || !on) {
    if (voices.size) silence();
    return;
  }
  const s = p.scenes[i],
    tick = Math.min(15, Math.floor((time * 16) / s.seconds));
  const key = i + "-" + tick;
  if (key === last) return;
  last = key;
  const f = 440 * 2 ** ((s.notes[tick] - 69) / 12);
  const tone = (hz: number, amount: number, duration: number, offset = 0) => {
    const v = a.createOscillator(),
      g = a.createGain(),
      t = a.currentTime + 0.006 + offset;
    v.type = "sine";
    v.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(amount, t + 0.019);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    v.connect(g).connect(a.destination);
    voices.add(v);
    v.onended = () => {
      v.disconnect();
      g.disconnect();
      voices.delete(v);
    };
    v.start(t);
    v.stop(t + duration + 0.03);
  };
  tone(f, tick % 4 ? 0.088 : 0.124, 1.17);
  tone(f * [2, 2.004, 3][s.accent], 0.032, 0.55);
  tone(f * [3.02, 4.01, 5][s.accent], 0.014, 0.29);
  if (tick % 4 === 0) {
    const bass = 440 * 2 ** ((p.root - 81) / 12);
    tone(bass, 0.068, 2.21);
    tone(bass * 1.5, 0.049, 1.81, 0.04);
  }
}
