import { test, expect } from "vite-plus/test";
import { overlap, progress, glide } from "./lib/transition";

test("transition timing preserves the Original choice and protects short shots", () => {
  const shot = { name: "Port", seconds: 7, seed: 1, blend: 1.35 };
  expect(overlap(shot)).toBe(1.78);
  expect(overlap(shot, true)).toBe(1.35);
  expect(overlap({ ...shot, seconds: 2 })).toBe(0.72);
});
test("wipe edges progress continuously from zero to one", () => {
  expect(progress(0)).toBe(0);
  expect(progress(0.5)).toBe(0.5);
  expect(progress(1)).toBe(1);
  let prev = 0;
  for (let i = 1; i <= 1000; i++) {
    const now = progress(i / 1000);
    expect(now).toBeGreaterThan(prev);
    expect(now - prev).toBeLessThan(0.00124);
    prev = now;
  }
});
test("scroll steering is independent of refresh rate and settles after a reversal", () => {
  const [end, speed] = glide(1, 8, 0, 0.3);
  for (const hz of [30, 60, 120]) {
    let pos = 1,
      v = 0;
    for (let i = 0; i < hz * 0.3; i++) {
      const [next, velocity] = glide(pos, 8, v, 1 / hz);
      expect(next).toBeGreaterThan(pos);
      expect(next).toBeLessThan(8);
      pos = next;
      v = velocity;
    }
    expect(pos).toBeCloseTo(end, 10);
    expect(v).toBeCloseTo(speed, 10);
    for (let i = 0; i < hz; i++) [pos, v] = glide(pos, 2, v, 1 / hz);
    expect([pos, v]).toEqual([2, 0]);
  }
});
