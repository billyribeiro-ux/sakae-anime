import type { Site } from "../site";
import artists from "./artists.json" with { type: "json" };
import series from "./series.json" with { type: "json" };
export type Artist = {
  name: string;
  role: string;
  base: string;
  accent: string;
  bpm: number;
  bio: string;
  links: { label: string; url: string }[];
  cover: string;
};
export const originals: Record<string, Artist> = artists;
export const storageKey = "motion-atlas-musicians-v1";
export function stored(): Record<string, Artist> {
  if (typeof window === "undefined") return {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
    const safe: Record<string, Artist> = {};
    for (const key of Object.keys(originals)) {
      const a = saved?.[key];
      if (
        !a ||
        !["name", "role", "base", "accent", "bio", "cover"].every(
          (field) => typeof a[field] === "string",
        ) ||
        !a.name.trim() ||
        !/^#[0-9a-f]{6}$/i.test(a.accent) ||
        !Number.isInteger(a.bpm) ||
        a.bpm < 54 ||
        a.bpm > 174 ||
        !Array.isArray(a.links)
      )
        continue;
      if (
        a.cover &&
        !/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(a.cover) &&
        !/^\/media\/[a-z0-9_./-]+$/i.test(a.cover)
      )
        continue;
      safe[key] = {
        ...a,
        links: a.links.filter(
          (l: { url: string; label: string }) =>
            l &&
            typeof l.label === "string" &&
            typeof l.url === "string" &&
            /^https:\/\//i.test(l.url),
        ),
      };
    }
    return safe;
  } catch {
    return {};
  }
}
export const roster: Record<string, Artist> = { ...originals, ...stored() };
export const departments = [
  "Drummers",
  "Sound",
  "Sport",
  "Materials",
  "Wild places",
  "Objects",
  "Atmosphere",
  "Botany",
  "Built world",
];
export const section = (i: number) => (i < 5 ? 0 : i < 14 ? 1 : 2 + Math.floor((i - 14) / 10));
const colors = [
  "151310 f7f3e7 ff5b26",
  "1a2220 edeee6 b4d98b",
  "141334 f7f4ee ffa956",
  "161513 f1eee6 d4f259",
  "322316 f9e7cd f99a43",
  "172d28 f4f0e0 f59979",
  "272427 fbece9 e7a4c1",
  "0d273e e3f4f8 7ce0ed",
  "18151a efebe5 f97956",
  "341732 f6e5dd e6c585",
  "112151 f1f1ec c8dc6c",
  "3b1e19 f7edda f98e59",
  "183126 f1eee9 bbd296",
  "220f13 f6ebde eb8a82",
  "192e2b f7eee0 edb8bd",
  "0f1926 eceff8 8fd0ff",
  "281545 f8ecdc ef93c2",
];
const studies = [
  "Try looking through a narrow opening. The smallest change at the edge can be easier to see when the centre stays still.",
  "The eye goes to the brightest spot first. Take the colour away and see if the same part of the picture still holds your attention.",
  "Look for a second horizon inside the frame. A repeated edge can hold the picture together even when the balance shifts.",
  "Move the two frames past each other slowly. There is a brief point where the lines on either side of the join seem to belong together.",
  "Start with a small detail. Pull back until you can see where it fits in the wider picture, then try to find it again.",
  "A warm print brings the light closer. Move towards the cooler end of the scale and watch what happens in the shadows.",
  "The shape of the opening changes how far the image seems to extend. Compare the same subject through a circle and a square.",
  "Look at the frame as a sheet of paper. The smallest tilt turns the edges into diagonal lines that lead your eye back towards the centre.",
  "An image and its reflection share a hidden seam. Move that seam until two shapes touch, then take it just a little further.",
  "Hold the image still and let the field around it expand. A little extra space can change the scale of everything in the picture.",
];
export const instruments = ["Kick", "Snare", "Hat"];
export const sites: Site[] = series.flatMap((entry, i) =>
  entry.words.map((word, variant) => {
    const { group, direction, label, intro, alts } = entry;
    const a = roster[group],
      name = a ? a.name + " · " + word : word + " " + label;
    const [dark, light, accent] = colors[(i * 7 + variant * 3) % colors.length]
      .split(" ")
      .map((c) => "#" + c);
    const title = a ? a.name : name;
    const story = a
      ? a.bio +
        " “" +
        word +
        "” is a rhythm sketch for three voices. Start with the kick and bring the other parts in one at a time."
      : name +
        " is part " +
        (variant + 1) +
        " of a ten-part study of " +
        direction.toLowerCase() +
        ". " +
        studies[variant];
    return {
      slug: group + "-" + word.toLowerCase(),
      group,
      direction: a?.name ?? direction,
      name,
      title,
      story,
      intro,
      variant,
      credit: a?.role ?? direction,
      alt: alts[variant],
      dark,
      light,
      accent: a?.accent ?? accent,
      collection: departments[section(i)],
      series: i,
      cover: a?.cover,
    };
  }),
);
