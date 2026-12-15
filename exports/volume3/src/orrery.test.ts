import { test, expect } from "vite-plus/test";
import { pose, reach, radius, cup } from "./lib/kinema/orrery";
import { readFileSync } from "node:fs";
const score = JSON.parse(readFileSync("static/scores/21/V21970.json", "utf8"));
test("Umber Conductor uses the machined linkage", () => {
  expect(score.finish).toBe("orrery");
  expect(score.duration).toBe(44);
});
test("Rigid links, positive clearances and periodic pose across time and scroll", () => {
  let worst = 0,
    elbowGap = Infinity,
    wristGap = Infinity,
    low = Infinity,
    step = 0;
  const frames = score.duration * 60;
  for (let i = 0; i <= 10; i++) {
    const p = i / 10;
    const start = pose(0, p);
    let prev = start;
    for (let j = 0; j <= frames; j++) {
      const q = pose((j * 2 * Math.PI) / frames, p);
      elbowGap = Math.min(elbowGap, q.right.ex - q.left.ex - 2 * 0.162);
      for (const key of ["left", "right"] as const) {
        const a = q[key],
          b = prev[key];
        const first = Math.hypot(a.ex - a.bx, a.ey - a.by);
        const last = Math.hypot(a.wx - a.ex, a.wy - a.ey);
        worst = Math.max(worst, Math.abs(first - reach), Math.abs(last - reach));
        low = Math.min(low, a.ey - 0.162 + 1.005);
        wristGap = Math.min(wristGap, Math.hypot(a.wx - q.x, a.wy - q.y) - radius - 0.118);
        step = Math.max(
          step,
          Math.hypot(a.ex - b.ex, a.ey - b.ey),
          Math.hypot(a.wx - b.wx, a.wy - b.wy),
        );
        if (j === frames) {
          for (const k of Object.keys(a) as (keyof typeof a)[])
            expect(a[k]).toBeCloseTo(start[key][k], 10);
        }
      }
      prev = q;
    }
  }
  console.log({
    samples: frames * 11,
    elbowGap,
    wristGap,
    low,
    step,
    worst,
    cupGap: cup - 0.002 - radius,
  });
  expect(elbowGap).toBeGreaterThan(0);
  expect(wristGap).toBeGreaterThan(0);
  expect(low).toBeGreaterThan(0);
  expect(cup - 0.002 - radius).toBeGreaterThan(0.07);
  expect(step).toBeLessThan(0.035);
  expect(worst).toBeLessThan(1e-12);
});
