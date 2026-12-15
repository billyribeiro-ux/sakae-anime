import type { Site } from "./catalog";
export type { Site };
export const photo = (s: Site, shift = 0) =>
  "/media/" + s.group + "/" + ((s.variant + shift + 10) % 10) + ".jpg";
export const url = (s: Site, story = false) => "/?site=" + s.slug + (story ? "&page=story" : "");
export const index = (area: number) => "/?area=" + area;
