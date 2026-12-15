export type Row = { name: string; position: number; cap: number; y: number[] };
export type Score = {
  title: string;
  collection: string;
  code: string;
  mode: number;
  layout: number;
  seed: number;
  series: Row[];
  place: string;
  item: string;
  metric: string;
  unit: string;
  pal: string[];
  worldIndex: number;
};
export type Args = { score: Score; progress: number; paused: boolean };
