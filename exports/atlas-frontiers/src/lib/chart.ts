import type { Site } from "./catalog";
const { sin, cos, PI, round, hypot } = Math;
type Pos = [number, number];
function trace(fn: (u: number) => Pos, end = 1) {
  return Array.from({ length: 161 }, (_, j) => {
    const [x, y] = fn((j / 160) * end);
    return (j ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
  }).join("");
}
export function chart({ variant: v, style: k }: Site) {
  const paths: string[] = [],
    ticks: string[] = [];
  const seed = v * 0.62;
  const polar = (radius: number, angle: number): Pos => [
    300 + radius * cos(angle),
    180 + radius * sin(angle),
  ];
  const ridge = (u: number) =>
    212 - 88 * u + 30 * cos(9 * u + seed) + 11 * sin(23 * u - seed) + 5 * sin(u * 65 + seed);
  const tide = (u: number) => 178 + 64 * sin(u * PI * 4 + seed) + 16 * sin(PI * 2 * u - seed);
  const rock = (u: number) => 16 * cos(9 * u + seed) + 8 * sin(23 * u - seed);
  const section = (u: number) => 150 + 80 * sin(u * 4.3 + seed);
  const path = (u: number): Pos => {
    switch (k) {
      case 0:
        return [38 + 524 * u, ridge(u)];
      case 1:
        return [38 + 524 * u, tide(u)];
      case 2:
        return polar(128 - 20 * sin(PI * u), seed + u * 4.5);
      case 3:
        return [52 + 496 * u, section(u) + 34 * sin(u * 12 + seed)];
      case 4:
        return [300 + rock(u) * 2, 52 + 250 * u];
      default:
        return polar(30 + u * 110, seed - 0.85 + 0.24 * sin(u * 4));
    }
  };
  for (let j = 0; j < 28; j++) {
    const z = j / 27;
    if (k === 0)
      paths.push(
        trace((u) => [38 + 524 * u, ridge(u) + z * 132 * (0.6 + 0.35 * sin(5 * u + z * 3 + seed))]),
      );
    if (k === 1)
      paths.push(
        trace((u) => [
          38 + 524 * u,
          178 + (tide(u) - 178) * (1 - z) + 130 * z + sin(u * 30 + z * 9) * z * 8,
        ]),
      );
    if (k === 2) {
      if (j % 4 === 0) paths.push(trace((u) => polar(23 + j * 5.5, 2 * PI * u)));
      const [x, y] = polar((j * 82 + v * 7) % 144, seed + j * 2.4);
      ticks.push("M" + (x - 2) + " " + y + "h4m-2 -2v4");
    }
    if (k === 3) {
      for (const side of [-1, 1]) {
        const cx = side < 0 ? 136 : 462;
        const cy = side < 0 ? 60 : 298;
        if (j % 2 === 0)
          paths.push(
            trace((u) => {
              const a = u * PI * 2;
              const r = 15 + z * 46 + 6 * cos(a * 4 + seed) + 3 * sin(8 * a);
              return [cx + 1.75 * r * cos(a), cy + r * sin(a)];
            }),
          );
      }
    }
    if (k === 4)
      paths.push(trace((u) => [38 + 524 * u, 55 + 239 * z + rock(u) * sin(z * 7 + u * 4)]));
    if (k === 5)
      paths.push(
        trace((u) =>
          polar(
            14 +
              z * 128 +
              sin(2 * PI * u * 5 + seed) * z * 10 +
              sin(u * PI * 22 + z * 2) * 3 +
              cos(u * PI * 4 + seed) * z * 7,
            u * PI * 2,
          ),
        ),
      );
  }
  if (k === 2 || k === 5)
    for (let j = 0; j < 96; j++) {
      const a = (j * PI) / 48;
      ticks.push("M" + polar(162, a).join(" ") + "L" + polar(j % 8 ? 158 : 150, a).join(" "));
    }
  else
    for (let j = 0; j < 51; j++)
      ticks.push("M" + (38 + (524 * j) / 50) + " 330v-" + (j % 5 === 0 ? 12 : 5));
  const labels = [
    ["Approach", "Tree line", "North col", "Shoulder", "High camp"],
    ["Midnight", "First light", "Noon", "Evening", "Nightfall"],
    ["Dusk", "Blue hour", "Transit", "Moonset", "Dawn"],
    ["Harbour", "Channel", "Headland", "Passage", "Anchorage"],
    ["Rim", "Upper beds", "Fault line", "Lower beds", "River floor"],
    ["Heartwood", "Early growth", "Closed canopy", "Maturity", "Outer ring"],
  ];
  let length = 0;
  const stops = labels[k].map((name, i) => {
    const u = i / 4,
      [x, y] = path(u);
    if (i)
      for (let j = 1; j <= 40; j++) {
        const a = path(u + (j - 40) / 160),
          b = path(u + (j - 41) / 160);
        length += hypot(a[0] - b[0], a[1] - b[1]);
      }
    const value = [
      round(4800 - y * 9) + " m",
      (4 - y * 0.014).toFixed(2) + " m",
      ((round(((seed + u * 4.5) * 180) / PI) + 90) % 360) + "°",
      (length * 0.029).toFixed(1) + " nm",
      round((y - 52) * (1.6 + v * 0.09)) + " m",
      round(8 + u * (85 + v * 6)) + " yr",
    ][k];
    return { x, y, name, value, segment: trace(path, u) };
  });
  return {
    lines: paths.join(""),
    ticks: ticks.join(""),
    line: trace(path),
    stops,
    unit: ["Elevation", "Water level", "Dial angle", "Distance", "Depth", "Growth"][k],
  };
}
