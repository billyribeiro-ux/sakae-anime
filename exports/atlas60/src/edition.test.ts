import { test, expect } from "vite-plus/test";
import { readFileSync } from "node:fs";
type Entry = {
  id: string;
  title: string;
  volume: number;
  category: string;
  collection: string;
  duration: number;
};
const read = (file: string) => JSON.parse(readFileSync("build/" + file + ".json", "utf8"));
const current: Entry[] = read("current"),
  prior: Entry[] = read("prior");
test("One link per work across all six volumes", () => {
  const all = [...prior, ...current];
  expect(new Set(all.map((x) => x.id)).size).toBe(60000);
  for (let v = 1; v <= 6; v++) expect(all.filter((x) => x.volume === v).length).toBe(10000);
});
test("30,000 distinct scores with 20 works per collection", () => {
  const titles = new Set(),
    signatures = new Set();
  const subjects = new Map(),
    disciplines = new Map();
  for (const e of current) {
    const score = read("scores/" + e.id.slice(1, 3) + "/" + e.id);
    if (e.id !== "A" + (30001 + titles.size) || e.duration < 15 || e.duration > 60)
      throw Error(e.id);
    for (const [k, v] of Object.entries(e)) {
      if (JSON.stringify(v) !== JSON.stringify(score[k])) throw Error(e.id + " " + k);
    }
    subjects.set(e.collection, (subjects.get(e.collection) || 0) + 1);
    disciplines.set(e.category, (disciplines.get(e.category) || 0) + 1);
    titles.add(e.title.toLowerCase());
    for (const key of [
      "id",
      "title",
      "seed",
      "description",
      "tags",
      "collection",
      "name",
      "subject",
      "theme",
    ])
      delete score[key];
    signatures.add(JSON.stringify(score));
  }
  expect([titles.size, signatures.size]).toEqual([30000, 30000]);
  expect([...subjects.values()]).toEqual(Array(1500).fill(20));
  expect([...disciplines.values()]).toEqual(Array(30).fill(1000));
}, 90000);
