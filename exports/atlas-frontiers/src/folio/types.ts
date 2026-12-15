export type Card = {
  id: string;
  name: string;
  area: string;
  theme: string;
  url: string;
  img: string;
  batch: string;
};
export type Edition = Card & {
  i: number;
  g: number;
  v: number;
  family: number;
  seed: number;
  colors: string[];
  alt: string;
  group: string;
  image: string;
  film: string;
  source: string;
  description: string;
  control: string;
  chapters: string[];
  a: number;
  speed: number;
  seconds: number;
};
