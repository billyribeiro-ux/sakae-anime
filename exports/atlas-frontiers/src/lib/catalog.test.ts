import { expect, test } from "vite-plus/test";
import { areas, groups, sites } from "./catalog";
import legacy from "./legacy.json" with { type: "json" };
import { url, photo, index } from "./site";
test("the two editions share no site names or slugs", () => {
  expect(legacy).toHaveLength(1000);
  expect(sites).toHaveLength(1600);
  expect(new Set([...legacy, ...sites].map((s) => s.slug)).size).toBe(2600);
  expect(new Set(sites.map((s) => s.name)).size).toBe(1600);
  const old = new Set(legacy.map((s) => s.name));
  expect(sites.some((s) => old.has(s.name))).toBe(false);
});
test("disciplines retain the intended counts", () => {
  expect(areas).toHaveLength(20);
  expect(new Set(groups).size).toBe(160);
  for (const [i] of areas.entries()) {
    const set = sites.filter((s) => s.area === i);
    expect(set).toHaveLength(i < 10 ? 60 : 100);
    expect(new Set(set.map((s) => s.style)).size).toBe(i < 10 ? 6 : 10);
    expect(index(i)).toBe("/?area=" + i);
  }
  for (const g of groups) expect(sites.filter((s) => s.group === g)).toHaveLength(10);
});
test("every site and story link resolves and each contact sheet wraps", () => {
  expect(new Set(sites.flatMap((s) => [url(s), url(s, true)])).size).toBe(3200);
  expect(new Set(sites.map((s) => photo(s))).size).toBe(1600);
  for (const [i, s] of sites.entries()) {
    expect(s.seed).toBe(i);
    expect(s.slug).toMatch(/^[a-z]+-[a-z]+$/);
    expect(s.alt.trim()).toBeTruthy();
    expect(url(s, true)).toBe("/?site=" + s.slug + "&page=story");
    expect(photo(s, 1)).toBe(photo(sites[i - s.variant + ((s.variant + 1) % 10)]));
    expect(photo(s, -1)).toBe(photo(s, 9));
  }
});
