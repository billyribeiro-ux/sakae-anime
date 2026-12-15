import type { Entry } from "./art";
export const modules: Record<string, string[]> = {
  cash: [
    "Open invoices",
    "Delay simulator",
    "Projected balance",
    "Choose the invoice that may arrive late. The original schedule stays visible.",
    "Delay in days",
  ],
  race: [
    "Select a run",
    "Timing desk",
    "Split comparison",
    "Watch the gap to the reference line, especially in the final third.",
    "Pit lap",
  ],
  shade: [
    "Collection",
    "Color room",
    "Palette proof",
    "Choose a starting point and test a finish against the photographed surface.",
    "Pigment",
  ],
  compare: [
    "Select a study",
    "Side by side",
    "Comparison sheet",
    "Move the divider to isolate a detail. The untouched frame stays on the right.",
    "Reveal",
  ],
  book: [
    "Select an option",
    "Visit planner",
    "Itinerary",
    "Set a local date and arrival time. This is a rehearsal, with no live reservation.",
    "Start time",
  ],
  film: [
    "Select a cue",
    "Frame finder",
    "Saved frame",
    "Pause at a point of interest. Add a note and preserve the timecode with your selection.",
    "Position",
  ],
  track: [
    "Select a stop",
    "Trace the path",
    "Route card",
    "Arrange the stops, then move along the line to inspect each leg.",
    "Progress",
  ],
  arrange: [
    "Select an object",
    "Layout table",
    "Scale drawing",
    "Move the selected piece on the grid. You can place each item separately.",
    "Horizontal",
  ],
  sort: [
    "First choice",
    "Running order",
    "Final sequence",
    "Place the most important element first. Edit the order or leave an item out.",
    "Order",
  ],
  audio: [
    "Sound sources",
    "Pattern editor",
    "Loop sheet",
    "Switch layers on and off, then tap a step to change the rhythm. Audio starts on request.",
    "Tempo",
  ],
  tile: [
    "Select a motif",
    "Pattern table",
    "Pattern proof",
    "Turn the pieces until their colored marks form a continuous row.",
    "Turns",
  ],
  light: [
    "Choose a view",
    "Light study",
    "Lighting sheet",
    "Move from morning to evening and watch the shadows move across the study.",
    "Time of day",
  ],
  story: [
    "Choose a thread",
    "Story editor",
    "Selected passage",
    "Select an opening and decide which scene should follow. Trace how the order changes your reading.",
    "Sequence",
  ],
  chart: [
    "Select a series",
    "Chart reader",
    "Pinned sample",
    "Read across the sample observations and pin a point for comparison.",
    "Observation",
  ],
  allocate: [
    "Select a category",
    "Allocation",
    "Distribution",
    "Move the three amounts within a fixed total. Adjusting one redistributes the remainder.",
    "Share",
  ],
  split: [
    "Choose an item",
    "Split table",
    "Breakdown",
    "Change the size of the group and compare each share.",
    "People",
  ],
  card: [
    "Sample purchase",
    "Travel limit",
    "Sample decision",
    "Set a daily limit and check the sample purchase against it.",
    "Limit",
  ],
  exchange: [
    "Select a purchase",
    "Transfer comparison",
    "Estimate",
    "Change the sample amount to compare two fictional quotes including fees.",
    "Amount",
  ],
  ledger: [
    "Register",
    "Reconciliation",
    "Closing balance",
    "Compare a counted balance to the register and inspect the difference.",
    "Counted",
  ],
  poster: [
    "Pick a layout",
    "Type studio",
    "Poster proof",
    "Set a title and adjust its scale. The selected image carries through to the exported poster.",
    "Type size",
  ],
};
export const notes: Record<string, string> = {
  FIN: "All balances, dates and transactions are examples. Work with fictional details only.",
  MOT: "Follow the sector markers. They break a single run into decisions you can compare at a glance.",
  AUT: "Start with an everyday journey. Notice where the body meets a surface, where light falls and what needs to fit.",
  ARC: "Read from the outside in. Look for the threshold where a public space becomes a private one.",
  FAS: "Follow the edge of the silhouette. Weight and drape often say more than the first impression of color.",
  HOS: "Imagine the first ten minutes after arrival. Plan the pace around the moment when guests can settle in.",
  MUS: "Start with one sound. Listen for the space it leaves before adding another part.",
  FIL: "Look at the edge of the shot just before the cut. It can tell you where your eye will land next.",
  TEC: "Pick one action and follow its consequences. Every change here stays in this browser.",
  AER: "Start at landscape scale, then look for the smallest visible detail. These are illustrative studies.",
  GAM: "Try one move at a time. Every arrangement can be reset, so take a different path on a second play.",
  SPO: "Read the interval between movements. The moment before a change of pace is often the most revealing.",
  PHO: "Check the margins before the center. A small change in the crop can shift the balance of the whole frame.",
  BEA: "Use a consistent light when comparing colors. A screen preview is an interpretation of a physical finish.",
  FOO: "Look for contrast in texture, color and scale. A quieter element can make the most intense one stand out.",
  TRA: "Choose one place worth lingering in. Leave room between stops for a slower detour.",
  INT: "Begin with the path through a room. Keep space around the pieces that people use most.",
  JEW: "Follow a highlight as it breaks across the surface. A sharp edge and a soft curve catch light differently.",
  ART: "Let a small detail guide the next selection. A repeated form can connect works made decades apart.",
  AGE: "Start from the question in the brief. Keep the choices that make the intended audience clearer.",
  SUS: "Compare the baseline with the proposed change. These illustrative scenarios use sample observations.",
};
export function flow(s: Entry) {
  const m = modules[s.mode];
  const pieces = ["hero", "pick", "work", "film", "end"];
  if (s.length >= 6) pieces.splice(2, 0, "detail");
  if (s.length >= 7) pieces.splice(3, 0, "edit");
  if (s.length === 8) pieces.splice(-1, 0, "proof");
  if (s.number === 1) {
    const patterns: Record<string, string> = {
      FIN: "pick detail edit work film proof",
      MOT: "detail film pick work edit proof",
      AUT: "detail edit pick work film proof",
      ARC: "detail film pick edit work proof",
      FAS: "film pick detail work edit proof",
      HOS: "detail pick film edit work proof",
      MUS: "film pick work detail edit proof",
      FIL: "detail pick edit film work proof",
      TEC: "detail pick edit work film proof",
      AER: "detail edit pick work film proof",
      GAM: "pick detail edit film work proof",
      SPO: "detail film pick work edit proof",
      PHO: "detail film pick work edit proof",
      BEA: "detail film pick work edit proof",
      FOO: "detail film pick edit work proof",
      TRA: "detail pick work film edit proof",
      INT: "detail edit work film pick proof",
      JEW: "detail film edit pick work proof",
      ART: "detail edit pick film work proof",
      AGE: "detail film pick work edit proof",
      SUS: "detail film pick work edit proof",
    };
    pieces.splice(1, 6, ...patterns[s.code].split(" "));
  } else if (s.design % 4 === 1 || s.design % 4 === 3) {
    pieces.splice(pieces.indexOf("film"), 1);
    pieces.splice(s.design % 4 === 1 ? 1 : 2, 0, "film");
  } else if (s.design % 4 === 2 && s.length > 5) {
    pieces.splice(pieces.indexOf("detail"), 1);
    pieces.splice(1, 0, "detail");
  }
  const titles: Record<string, string> = {
    hero: s.name,
    pick: m[0],
    work: m[1],
    film: ["In motion", "Short film", "On location", "The moving image"][s.i % 4],
    detail: ["Closer look", "Field notes", "A second look", "Point of view"][s.design % 4],
    edit: ["Annotations", "Your notes", "Personal notes"][s.i % 3],
    proof: m[2],
    end: ["Keep a copy", "Save your work", "Take it with you", "Your edition"][s.design % 4],
  };
  return pieces.map((kind, i) => ({ kind, title: s.headings[i] || titles[kind] }));
}
export const accents = ["#ba492e", "#efac58", "#485f85", "#376654", "#d4a6c3", "#897457"];
export function forecast(sel: number, delay: number) {
  return Array.from(
    { length: 30 },
    (_, day) =>
      [1200, 880, 1450].reduce(
        (a, v, i) => a + (day >= 4 + i * 7 + (sel === i ? delay : 0) ? v : 0),
        1800,
      ) -
      (day >= 6 ? 1400 : 0) -
      (day >= 14 ? 950 : 0) -
      (day >= 20 ? 500 : 0),
  );
}
export function series(s: Entry, sel: number, v: number) {
  if (s.mode === "cash") return forecast(sel, v);
  return Array.from({ length: 30 }, (_, i) =>
    Math.round(
      100 +
        25 * Math.sin((i + s.number) * 0.28 + sel) +
        ((i * 17 + s.i * 13) % 15) +
        i * (sel + 1) * 0.8 +
        (s.mode === "race" && i === v ? 23 : 0),
    ),
  );
}
export function curve(values: number[], min: number, max: number) {
  return values
    .map(
      (v, i) =>
        (i ? "L" : "M") +
        ((i * 580) / (values.length - 1) + 10).toFixed(1) +
        " " +
        (185 - ((v - min) * 165) / Math.max(1, max - min)).toFixed(1),
    )
    .join(" ");
}
