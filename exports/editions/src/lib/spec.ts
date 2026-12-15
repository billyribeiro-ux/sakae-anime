export interface Shot {
  name: string;
  seconds: number;
  seed: number;
  [key: string]: any;
}
export interface Work {
  title: string;
  series: string;
  brief: string;
  colors: string[];
  scenes: Shot[];
  seed: number;
  id: string;
  division: string;
  [key: string]: any;
}
export type Draw = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  project: Work,
  shot: Shot,
  u: number,
  x: number,
  y: number,
  action: number,
  incoming?: number,
) => void;
// u is shot time 0..1. x,y are normalized pointer coordinates 0..1 starting centered.
// action is an eased 0..1 toggle, persists across shots; project.action is the short label.
// full-bleed canvas in CSS pixel units. No embedded titles/UI needed; external player controls.
