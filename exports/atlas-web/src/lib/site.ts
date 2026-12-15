export interface Site {
  series?: number;
  collection?: string;
  cover?: string;
  slug: string;
  group: string;
  direction: string;
  name: string;
  title: string;
  intro: string;
  story: string;
  credit: string;
  light: string;
  dark: string;
  accent: string;
  alt: string;
  variant: number;
}
export const photo = (s: Site, offset = 0) =>
  !offset && s.cover ? s.cover : "/media/" + s.group + "/" + ((s.variant + offset) % 10) + ".jpg";
export const film = (s: Site) => "/motion/" + s.group + ".webm";
export const url = (s: Site, story = false) => "/?site=" + s.slug + (story ? "&page=story" : "");
