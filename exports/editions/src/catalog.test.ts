import { test, expect } from "vite-plus/test";
import { readFileSync } from "node:fs";
import type { Work } from "./lib/spec";
const rows: Work[] = JSON.parse(readFileSync("audit/works.json", "utf8"));
test("every project has a unique title, brief, and opening-to-ending program", () => {
  expect(rows.length).toBe(60000);
  for (const values of [
    rows.map((x) => x.id),
    rows.map((x) => x.title.toLowerCase()),
    rows.map((x) => x.brief),
    rows.map((x) => JSON.stringify(x.scenes)),
  ])
    expect(new Set(values).size).toBe(rows.length);
  for (const d of [
    "cinema",
    "illustration",
    "spatial",
    "interactive",
    "mechanics",
    "theatre",
    "geology",
    "print",
    "kitchen",
    "athletics",
    "charts",
    "puzzles",
    "textiles",
    "couture",
    "interiors",
    "concert",
    "rail",
    "ocean",
    "botany",
    "orbit",
    "metropolis",
    "kites",
    "aviary",
    "regatta",
  ])
    expect(rows.filter((r) => r.division === d)).toHaveLength(2500);
});
test("every cut has room to complete and total running times match", () => {
  let total = 0;
  for (const r of rows) {
    if (
      r.scenes.length < 4 ||
      r.scenes.length > 6 ||
      r.scenes.some((s) => s.seconds <= s.blend || !s.name || !s.cut) ||
      r.scenes.reduce((t, s) => t + s.seconds, 0) !== r.duration
    )
      throw Error(r.id);
    total += r.scenes.length;
  }
  expect(total).toBe(301613);
});
test("each interactive habitat sequence is different", () => {
  const routes = rows
    .filter((x) => x.division === "interactive")
    .map((x) => x.scenes.map((s) => s.region).join(","));
  expect(new Set(routes).size).toBe(2500);
});

test("concert playback and interactive puzzle targets are valid", () => {
  const melodies = new Set<string>();
  for (const r of rows) {
    if (r.division === "concert") {
      const notes = r.scenes.flatMap((s) => s.notes);
      if (notes.length !== 80 || !notes.every((n) => Number.isInteger(n) && n >= 36 && n <= 84))
        throw Error(r.id);
      melodies.add(notes.join(","));
    }
    if (
      r.division === "puzzles" &&
      r.scenes.some((s) => !Number.isInteger(s.odd) || s.odd < 0 || s.odd >= s.total)
    )
      throw Error(r.id);
    if (
      r.division === "charts" &&
      (r.records.length !== 2 ||
        r.records.some(
          (year: number[][]) =>
            year.length !== 12 ||
            year.some(
              (month) => month.length !== 3 || month.some((n) => n < 1 || !Number.isInteger(n)),
            ),
        ))
    )
      throw Error(r.id);
  }
  expect(melodies.size).toBe(2500);
});
