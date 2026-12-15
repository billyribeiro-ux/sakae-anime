import data from "./directions.json" with { type: "json" };
export const areas = [
  "Racing & sport",
  "WebGL worlds",
  "Scroll cinema",
  "Luxury objects",
  "Kinetic type",
  "Rive gardens",
  "Spatial galleries",
  "Reactive sound",
  "Field guides",
  "Print studios",
  "3D products",
  "Camera journeys",
  "Athletes",
  "Physics",
  "Rive machines",
  "Documentaries",
  "Architecture",
  "Portals",
  "Branching stories",
  "Shop & book",
];
export const groups = data.map((d) => d.group);
const accents = [
  "ff562d",
  "ccfc36",
  "ffd22f",
  "8cd7ff",
  "ffc89f",
  "ff92c6",
  "7de2bd",
  "e3e0fb",
  "ff8553",
  "c9adff",
];
const inks = [
  "101113",
  "0e1329",
  "102525",
  "242119",
  "190e11",
  "14291e",
  "211e1e",
  "121123",
  "0d201d",
  "191818",
];
const papers = [
  "f6f4e9",
  "eaeef7",
  "ebece4",
  "f2ecdf",
  "efebdf",
  "f6f2e5",
  "f7f3ee",
  "edecff",
  "faf4de",
  "f2eee3",
];
const prompts = [
  "Follow the run",
  "Change the orbit",
  "Scroll through the cut",
  "Choose the finish",
  "Compose the letters",
  "Open the bloom",
  "Move between rooms",
  "Play the soundscape",
  "Read the chart",
  "Make a print",
];
const story = [
  "The replay follows an illustrative pace curve. Use the slider to compare the opening push, the middle section and the finish. Watch where the line steepens and where the pace eases off.",
  "An array of points follows a path in three dimensions. Pull the field apart to see depth emerge between the layers. The photograph stays behind the moving points as a fixed reference.",
  "The scroll position sets the playhead. Stop halfway to hold the film on a single frame, or reverse the direction to move back towards the opening shot.",
  "Start with the object and work outwards. Compare the presentation finishes, then save a combination to the local collection. The swatches describe the packaging in this concept store.",
  "The original word is a starting point. Enter a different one, then change the spacing and the weight. The motion follows the number of letters on the page.",
  "The petals open from the outside in. A single control switches the specimen between its two states. Try changing direction while the outer ring is still unfolding.",
  "Ten photographs share a continuous track. A drag moves the nearest frame into view. Select an image to see the complete view before returning to the collection.",
  "Two oscillators share a filter and a soft envelope. Change the tone to move energy between bands. The spectrum is measured from the sound playing in your browser.",
];
const notes = [
  "Each marker is a stop on an imagined climb. Compare elevations and look for the descent that breaks up the ascent. The lines are a study of relief, with a different profile in each edition.",
  "The five readings span one imagined day. The high and low points drift with each edition. These illustrative tide levels are unsuitable for navigation.",
  "Step between five moments in an imagined night. The dial plots a star’s apparent movement around the pole, with a different constellation drawn in each edition.",
  "Trace a fictional passage from the outer islands to shelter. The log measures distance along the plotted line. The chart is for illustration only.",
  "Move down through the cut. Each marker finds another layer, with the simulated depth measured below the rim. Follow each seam sideways to see the folds.",
  "The rings mark a fictional growth record. Wider spaces suggest faster growth. Step from the oldest visible wood towards the most recent season.",
  "A regular screen translates shadow into dots. Increase the spacing to make the concrete grain give way to the pattern. Step away from the print and the wall becomes solid again.",
  "A pair of inks takes the place of the photograph’s original colours. Move the threshold across the print to pick out the smallest veins or let them disappear into a silhouette.",
  "Two colour plates slide away from the black plate along a single axis. Keep them close for a thin vibrating edge or separate them until a second silhouette appears.",
  "Every light brighter than the chosen threshold turns back towards darkness. Find the setting where a shop window becomes a sheet of coloured glass.",
  "A moving vertical fold reflects half the façade. Shift the seam across a row of windows to create new proportions in the building.",
  "Parallel strokes deepen as the original image gets darker. Turn the screen to set the angle of the marks against the direction of flight.",
];
const arcNotes = [
  "Look for the seams where the materials meet. Pull the assembly apart, then turn it sideways to see how the pieces fit. The finish control changes the way light moves across the surface.",
  "The camera follows a continuous path between three positions. Reverse the scroll to retrace the route. The bends in the foreground pass faster than the horizon.",
  "The athlete and the race are fictional. Compare the split times and switch between the opening and closing efforts to see where the advantage changes hands.",
  "Disturb the system and watch the energy travel away from the starting point. Change one control at a time to see how the motion settles.",
  "The mechanism has two independent inputs. Set the selector, engage the drive, then change the selector again to see how the two layers interact.",
  "Three still photographs form a short visual essay. The first sets the scale, the next changes the point of view and the last leaves a detail to remember. The score is synthesized for the sequence.",
  "The camera moves between four viewpoints. Watch the space between the columns and the walls as the angle changes. Compare the feeling of enclosure from different positions.",
  "Each gesture changes which photograph sits at the centre of the sequence. Move in reverse to see the construction of the transition from the opposite direction.",
  "The story splits twice. Revisit the first choice after reaching the end. A different path changes the meaning of the opening scene.",
  "This is a local demonstration. Explore the choices and review the summary. The site does not process payments or send a reservation.",
];
export const sites = data.flatMap((d, i) =>
  d.names.map((name, v) => {
    const area = i < 60 ? Math.floor(i / 6) : 10 + Math.floor((i - 60) / 10);
    const style = i < 60 ? i % 6 : i % 10;
    const seed = i * 10 + v;
    const slug =
      d.group +
      "-" +
      name
        .normalize("NFD")
        .replace(/[^a-zA-Z]/g, "")
        .toLowerCase();
    return {
      slug,
      name,
      group: d.group,
      direction: d.direction,
      area,
      style,
      seed,
      variant: v,
      alt: d.alts[v],
      intro: d.intro,
      story: area >= 10 ? arcNotes[area - 10] : area < 8 ? story[area] : notes[i - 48],
      action: prompts[area % 10],
      accent: "#" + accents[(v * 3 + i) % 10],
      dark: "#" + inks[area % 10],
      light: "#" + papers[area % 10],
      number: String(v + 1).padStart(2, "0"),
      film: "/motion/" + d.group + ".webm",
    };
  }),
);
export type Site = (typeof sites)[number];
