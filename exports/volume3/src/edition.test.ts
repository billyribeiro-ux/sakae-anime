import { test, expect } from "vite-plus/test";
import { readFileSync, readdirSync } from "node:fs";
test("all titles and all configurations remain distinct apart from labels and the random seed", () => {
  const entries = JSON.parse(readFileSync("static/index.json", "utf8"));
  const titles = new Set(),
    values = new Set(),
    routes = new Set(),
    groups = new Map();
  expect(entries).toHaveLength(10000);
  expect(
    readdirSync("static/scores").flatMap((k) => readdirSync("static/scores/" + k)),
  ).toHaveLength(10000);
  for (const row of entries) {
    const score = JSON.parse(
      readFileSync("static/scores/" + row.id.slice(1, 3) + "/" + row.id + ".json", "utf8"),
    );
    for (const k of Object.keys(row))
      if (JSON.stringify(row[k]) !== JSON.stringify(score[k]))
        throw Error("catalogue mismatch " + row.id);
    titles.add(row.title);
    routes.add(row.id);
    groups.set(row.collection, (groups.get(row.collection) || 0) + 1);
    for (const k of ["id", "title", "tags", "description", "collection", "seed"]) delete score[k];
    values.add(JSON.stringify(score));
  }
  expect([titles.size, routes.size, values.size]).toEqual([10000, 10000, 10000]);
  expect([...groups.values()]).toEqual(Array(200).fill(50));
});
