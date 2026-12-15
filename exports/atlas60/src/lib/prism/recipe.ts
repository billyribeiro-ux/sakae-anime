export type Recipe = {
  title: string;
  category: string;
  collection: string;
  description: string;
  duration: number;
  form: number;
  mode: number;
  layout: number;
  traits: number[];
  inks: string[];
  cuts: number[];
  sources: number[][];
  seed: number;
};
export type Input = { t: number; p: number; x: number; y: number };
export type Paint = { draw: (frame: Input) => void; close?: () => void };
export const TAU = Math.PI * 2;
export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let n = Math.imul(seed ^ (seed >>> 15), seed | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}
export const colors = (r: Recipe) =>
  r.inks.map((q) =>
    q
      .slice(1)
      .match(/../g)!
      .map((c) => parseInt(c, 16)),
  );
export function lookup(r: Recipe) {
  const rows = colors(r);
  return Uint32Array.from({ length: 256 }, (_, i) => {
    const j = i >> 6,
      f = (i % 64) / 64;
    let n = 0xff000000;
    for (let b = 0; b < 3; b++)
      n |= Math.round(rows[j][b] * (1 - f) + rows[j + 1][b] * f) << (8 * b);
    return n;
  });
}
