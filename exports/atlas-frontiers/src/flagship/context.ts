import type { Entry } from "./art";
const paths: Record<string, string> = {
  FIN: "Budget cycle|Weekly|Monthly|Quarterly|The balance can fall in the middle of the month even when the final total stays the same. Move a payment across a debit to see the gap.",
  MOT: "Race conditions|Dry asphalt|Light rain|Heavy rain|From the braking zone to the last straight, the quickest lap rarely tells the whole story. Compare a short opening stint with a later stop.",
  AUT: "Driving context|Town|Long distance|Weekend|The cabin changes character after dusk. Hold the upholstery constant and compare a warm, low interior light with daylight.",
  ARC: "Construction|Warm brick|Stone|Oak|A narrow opening gives the courtyard a sharp edge. A longer return wall holds the shadow later into the afternoon.",
  FAS: "Fitting|Close cut|Regular|Relaxed|Follow the grain line through the shoulder. A wider cut lets the cloth turn on the body and gathers volume at the hem.",
  HOS: "Evening table|Garden supper|Catch of the day|Shared plates|The eastern rooms catch the first light. Paths from the garden meet at the bathhouse before winding back to the water.",
  MUS: "Practice length|4 bars|8 bars|16 bars|The kick anchors the first beat. Muting the other two lines makes the distance between the two low notes easier to hear.",
  FIL: "Lighting setup|Side light|Window|Silhouette|A line drawn on the storyboard becomes the far edge of the set. Cut while the gesture is still moving to carry the eye across the join.",
  TEC: "Review state|Draft|Changes requested|Approved|Start with the mark on the left. Leave a comment on the part that should survive the next revision, then compare both versions.",
  AER: "Observation season|Spring|Summer|Autumn|Water catches the light differently on each pass. A seasonal pair makes the changing boundary between land and water easier to recognize.",
  GAM: "Board design|Orchard|Ember|Midnight|Each tile turns a quarter circle. Keep the stripe near the top of the first piece, then bring the other eight into alignment.",
  SPO: "Training block|Speed|Endurance|Recovery|The first few strides set the cadence. Compare early pace against the closing stretch to see how much speed remains for the finish.",
  PHO: "Print format|Square|Portrait|Landscape|The opening frame sets the scale. Cut to a close detail, then place the portrait where it changes the meaning of the first picture.",
  BEA: "Lighting|Daylight|Cloud|Tungsten|Hold one pigment against a warm and a cool field. The same swatch takes on a different weight near the edge of each surface.",
  FOO: "Menu pairing|Fresh herbs|Citrus|Toasted grain|The first harvest sets the rhythm of the menu. A crisp garnish lifts the soft center of a dish, while a toasted finish adds depth.",
  TRA: "Stopover|Two hours|One night|Two nights|The valley opens just after the first tunnel. Step off near the lakeside path for the shortest walk back to the platform.",
  INT: "Room dimensions|3 × 4 m|4 × 5 m|5 × 6 m|Keep a clear line between the entry and the window. Try the desk near the light before placing the larger pieces.",
  JEW: "Strap|Calfskin|Woven|Steel|The balance turns beneath the face. Look along the rim where the polished metal catches light against the matte dial.",
  ART: "Hanging order|By date|By color|By form|Start with the large work near the threshold. Carry one shape across the room and see where it turns up at a different scale.",
  AGE: "Client audience|First visit|Returning|Partners|A mark must survive both the largest poster and the smallest label. Follow the same idea through a change of scale.",
  SUS: "Field session|Morning|Midday|Afternoon|The river edge changes with each season. Revisit the same stretch of bank after the water recedes and compare the marks left behind.",
};
export function context(s: Entry) {
  const [title, a, b, c, lead] = paths[s.code].split("|");
  return { title, options: [a, b, c], lead };
}
export function prompt(s: Entry) {
  const [a, b, c] = s.options;
  const copy: Record<string, string> = {
    sort:
      "Begin with " +
      a +
      " or choose another opening. Rearrange the sequence and remove anything that interrupts it.",
    track:
      "Travel through " +
      a +
      ", " +
      b +
      " and " +
      c +
      ". Set the order first, then follow your route through each stop.",
    audio:
      "Try " +
      a +
      " alone before adding " +
      b +
      " and " +
      c +
      ". The eight-step loop can change while it plays.",
    film:
      "Choose a marker for " +
      a +
      ", " +
      b +
      " or " +
      c +
      ". Scrub the film and keep a still from the selected moment.",
    compare:
      "Start with " +
      a +
      ". Pull the divider across the frame to compare it with the adjacent view.",
    arrange:
      "Place " +
      a +
      " first and move " +
      b +
      " and " +
      c +
      " around it. Each piece has its own position.",
    book:
      "Choose between " + a + ", " + b + " and " + c + ". A time and date will complete your plan.",
    light:
      "Follow " +
      a +
      " from the first light of day through evening. Compare the same hour on a second view.",
    shade:
      "Begin with " +
      a +
      ", " +
      b +
      " or " +
      c +
      ". Sample a hue, then decide how much of the surface to change.",
    poster:
      "Select a treatment for " +
      a +
      ", " +
      b +
      " or " +
      c +
      ". Set the words and scale before printing your image.",
    story:
      "Each point of view gives the story a different opening. Start with " +
      a +
      " and decide what comes next.",
    tile: "Choose a color family, then turn each tile until the stripe lines up across all three rows.",
  };
  return copy[s.mode] || s.task + ".";
}
