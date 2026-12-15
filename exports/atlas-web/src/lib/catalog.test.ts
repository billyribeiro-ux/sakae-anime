import { expect, test } from "vite-plus/test";
import { sites, groups } from "./catalog";
import { film, photo, url } from "./site";
test("one hundred collections with ten individually addressable variations each", () => {
  expect(groups).toHaveLength(100);
  expect(sites).toHaveLength(1000);
  for (const g of groups) {
    const group = sites.filter((s) => s.group === g);
    expect(group.map((s) => s.variant)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(new Set(group.map(film)).size).toBe(1);
  }
  expect(new Set(sites.map(film)).size).toBe(100);
  expect(new Set(sites.map((s) => photo(s))).size).toBe(1000);
  expect(new Set(sites.map((s) => s.story)).size).toBe(1000);
  expect(new Set(sites.flatMap((s) => [url(s), url(s, true)])).size).toBe(2000);
});
test("stable URLs, valid swatches and photo cycling", () => {
  for (const s of sites) {
    expect(s.slug).toMatch(/^[a-z0-9-]+$/);
    for (const color of [s.light, s.dark, s.accent]) expect(color).toMatch(/^#[0-9a-f]{6}$/i);
    expect(photo(s, 10)).toBe(photo(s));
    expect(s.alt.length).toBeGreaterThan(3);
  }
});
import { scoreFor, interval } from "./encore/rhythm";
test("all fifty drummer grooves differ and fill exactly four beats", () => {
  const patterns = new Set<string>();
  for (let style = 0; style < 5; style++)
    for (let variant = 0; variant < 10; variant++) {
      const ticks = scoreFor(style, variant);
      expect(ticks.length).toBe(24);
      patterns.add(ticks.map(Number).join(""));
      for (const bpm of [54, 120, 192])
        expect(
          Array.from({ length: 8 }, (_, i) => interval(style, bpm, i)).reduce((a, b) => a + b, 0),
        ).toBeCloseTo(240 / bpm);
    }
  expect(patterns.size).toBe(50);
});
