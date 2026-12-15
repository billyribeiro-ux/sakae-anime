const categories = [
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
];
const themes = [
  [
    "ca",
    "Grand prix",
    "Apex Rivet Ignition Slipstream Tempo Grid Torque Swerve Chicane Lapline",
    "Trace the racing line through a string of tight corners.",
  ],
  [
    "cc",
    "Mountain stage",
    "Peloton Cadence Saddle Switchback Crest Climb Crank Ascent Freewheel Spoke",
    "Watch the gradient change the speed of the pack.",
  ],
  [
    "ci",
    "Velodrome",
    "Relay Flight Sprint Keirin Vector Lean Bank Loop Pace Draft",
    "Set the pace on a banked track and watch the inside lane.",
  ],
  [
    "cf",
    "Ridge run",
    "Summit Talus Traverse Ridge Bluffs Trace Alpine Scree Trail Divide",
    "Follow a winding trail across the contour lines.",
  ],
  [
    "bj",
    "Ring systems",
    "Vesta Lyra Cygnus Dione Nereid Atlas Elara Umbra Selene Miranda",
    "Turn a debris ring from edge-on to face-on.",
  ],
  [
    "dc",
    "Binary orbit",
    "Pulsar Aster Ceres Fission Nova Lumen Deneb Cosmos Gale Binary",
    "Bring two wandering bodies into a tight orbit.",
  ],
  [
    "di",
    "Magnetic skies",
    "Aurora Corona Flare Drift Polar Arc Current Pulse Radiant Ion",
    "Draw a curtain of light across the polar sky.",
  ],
  [
    "bh",
    "Lunar horizon",
    "Mare Silt Alba Terminus Dust Halo Crater Solstice Shadow Zenith",
    "Lower the viewpoint until the crater rims touch the horizon.",
  ],
  [
    "bg",
    "Highland crossing",
    "Platform Fare Summitline Local Signal Tunnel Sleeper Junction Railcar Outbound",
    "Run along a mountain line through dusk and rising mist.",
  ],
  [
    "bf",
    "Outer coast",
    "Spindrift Beacon Shoal Kelp Foam Breaker Sounding Spray Sound Wake",
    "Move from the deep-water swell into sheltered shallows.",
  ],
  [
    "bb",
    "Red canyon",
    "Ochre Mesa Arch Strata Span Arroyo Basin Terra Gulch Ridgeway",
    "Sweep between layers of wind-cut stone.",
  ],
  [
    "bc",
    "Evergreen",
    "Pine Fern Fog Grove Dusk Lichen Needle Sylvan Morrow Still",
    "Slip past a forest as the distant ridges fade to blue.",
  ],
  [
    "ac",
    "Mechanical hours",
    "Minute Meridian Balance Crown Chronos Offset Reserve Rotor Pivot Spring",
    "Turn the minute hand across the engraved indices.",
  ],
  [
    "ae",
    "Analog decks",
    "Groove Replay Stylus Velvet Wax Spindle Needlepoint Record Rotation Sidecar",
    "Change the platter speed and follow the spiral groove.",
  ],
  [
    "aa",
    "Optical glass",
    "Focus Helix Iris Aperture Grain Prism Frame Ghost Flareline Depth",
    "Adjust the blades of a photographic diaphragm.",
  ],
  [
    "ad",
    "Light objects",
    "Milk Opal Brass Lantern Globe Lacquer Orbit Glow Fold Lucent",
    "Open the shade and let the pool of light spread.",
  ],
  [
    "ej",
    "Letter mirrors",
    "Glint Echo Hush Split Shift Refract Reflect Tangent Mirror Axis",
    "Break a word into radial reflections.",
  ],
  [
    "ah",
    "Film titles",
    "Cut Main Rush Noir Fade Stillness Flicker Silent Scene Take",
    "Scrub a title through a moving strip of film.",
  ],
  [
    "ef",
    "Club posters",
    "Tempoid Bounce Phase Wave Strobe Beats Rhythm Disc Velvetine Dance",
    "Build a poster from interlocking waves of type.",
  ],
  [
    "aj",
    "Letterpress",
    "Type Ink Form Case Mono Index Line Set Bold Proof",
    "Move a block of type across its registration marks.",
  ],
  [
    "fc",
    "Rain garden",
    "Mist Canopy Sprout Foliage Rain Dew Puddle Bloom Shade Drop",
    "Change the light falling on a rain-soaked garden.",
  ],
  [
    "ig",
    "Lavender field",
    "Violet Honey Herb Purple Aube Nectar Petal Pollen Stem Bract",
    "Follow the curve of the flower heads as the light changes.",
  ],
  [
    "ff",
    "Tea terraces",
    "Leaf Misty Rainfall Vale Garden Hills Harvest Bud Jade Steep",
    "Raise the sun above the bands of a tea garden.",
  ],
  [
    "fj",
    "Meadow light",
    "Amber Rye Seed Oat Meadow Sway Wheat Breeze Gold Summer",
    "Let a field of seed heads open into warm light.",
  ],
  [
    "ga",
    "Column court",
    "Atrium Arco Portico Marble Order Vault Forum Doric Plaza Peristyle",
    "Walk between stone columns and their shifting shadows.",
  ],
  [
    "gb",
    "Print gallery",
    "Plinth Salon Room Exhibit White Hanging Passage Wall Study Public",
    "Move through an exhibition of large abstract prints.",
  ],
  [
    "gj",
    "Pool pavilion",
    "Azure Blue Ripple Mosaic Tile Lagoon Surface Oasis Water Swim",
    "Trace a pool edge toward the far side of a pavilion.",
  ],
  [
    "gh",
    "Concert hall",
    "Encore House Balcony Stage Grand Opera Chamber Audience Reverb Rows",
    "Look toward the stage from between the balconies.",
  ],
  [
    "ab",
    "Speaker cabinet",
    "Bass Cone Air Volume Timbre Centre Driver Damping Voice Chambered",
    "Sequence a low pulse and watch it move the cone.",
  ],
  [
    "af",
    "Wave monitor",
    "Carrier Driftwood Sweep Hiss Chord Harmonic Modem Width Frequency Signalbox",
    "Layer a melody over a moving oscilloscope trace.",
  ],
  [
    "eg",
    "Level meters",
    "Meter Gain Channel Stereo Headroom Amplitude Tape Dial Level Master",
    "Build a pattern and compare the motion of the meters.",
  ],
  [
    "jj",
    "Vinyl studio",
    "Flip Label Recordist Mixer Bridge Vinyl Loops Verse Coda Rhythmline",
    "Cut a changing pattern into concentric sound rings.",
  ],
  [
    "fd",
    "Reef atlas",
    "Coral Anemone Shoals Bluefin Reef Tidepool Plume Seaweed Reefline Salt",
    "Inspect branches of an imagined reef from the root outward.",
  ],
  [
    "fg",
    "Hive atlas",
    "Comb Worker Brood Cell Swarm Hexagon Apiary Waxwing Dancer Honeycomb",
    "Follow the geometry of a colony spreading across a comb.",
  ],
  [
    "fe",
    "Ice atlas",
    "Calving Fjord Frost Glacier Meltwater Floe Shelf Snow Crevasse Rime",
    "Zoom into the branching seams of an ice sheet.",
  ],
  [
    "fi",
    "Mineral atlas",
    "Agate Mica Shale Quartz Flint Basalt Onyx Feldspar Geode Calcite",
    "Inspect the bands inside a polished mineral section.",
  ],
  [
    "hf",
    "Tile workshop",
    "Terrazzo Tessera Kiln Gridline Inlay Chalk Pattern Enamel Motif Glaze",
    "Vary the spacing between the tiles of a printed mosaic.",
  ],
  [
    "he",
    "Fold workshop",
    "Crease Pleat Origami Edge Paper Mountain Valley Kite Fan Spine",
    "Unfold a fan of overlapping papers into a poster.",
  ],
  [
    "da",
    "Textile workshop",
    "Loom Linen Weft Warp Thread Shuttle Knot Felt Satin Cloth",
    "Interleave strands and change the density of the weave.",
  ],
  [
    "dh",
    "Dune workshop",
    "Sahara Bronze Desert Silica Wind Curve Sand Mirage Dune Sun",
    "Print a landscape using overlapping bands of colour.",
  ],
];
const schemes = [
  "0a0d13 1d2e43 f74925 f5bd65 fff1ce",
  "201024 5a215d ef5068 ffad66 ffe8db",
  "111934 203a7a 287dca 60d6fc fcf3de",
  "0d2524 206054 e1b54f b1e7b8 fffbd6",
  "171717 353635 828682 d9fa52 f4f2ea",
  "280f13 742331 c25539 d7967a fceccb",
  "081e30 155d6a da8a54 7ce5dd f8eab4",
  "211c35 4c377c ac65bc ff9fac fff2df",
  "202017 584628 ba5b1a ebb947 f7ebd4",
  "100c15 292952 5663e3 b399fc fdfcfa",
];
const chapters = [
  ["Grid", "Chase", "Finish"],
  ["Occultation", "Revolve", "Align"],
  ["Departure", "Crossing", "Arrival"],
  ["Profile", "Mechanism", "Detail"],
  ["Compose", "Refract", "Repeat"],
  ["First light", "Bloom", "Afterglow"],
  ["Threshold", "Interior", "Beyond"],
  ["Intro", "Chorus", "Outro"],
  ["Habitat", "Section", "Detail"],
  ["Plate one", "Overprint", "Final proof"],
];
const controls = [
  "Pace",
  "Inclination",
  "Travel",
  "Adjustment",
  "Distortion",
  "Daylight",
  "Viewpoint",
  "Tempo",
  "Magnification",
  "Scale",
];
export function editions(arc, media) {
  const all = [];
  for (let i = 0; i < 400; i++) {
    const g = Math.floor(i / 10),
      family = Math.floor(g / 4),
      v = i % 10;
    const [tag, theme, words, description] = themes[g];
    const names = words.split(" ");
    if (names.length !== 10) throw Error(theme);
    const group = "arc" + tag;
    const photo = arc.find((r) => r.group === group && r.variant === v);
    const id = "W" + String(1001 + i).padStart(5, "0");
    const colors = schemes[(v * 7 + g * 3 + family) % 10].split(" ").map((t) => "#" + t);
    all.push({
      id,
      i,
      g,
      v,
      seed: (i + 23) * 104729,
      name: names[v],
      theme,
      family,
      area: categories[family],
      url: "/records/" + id + ".html",
      img: "/thumb/" + id + ".jpg",
      batch: "Folio",
      group,
      colors,
      description,
      alt: photo.alt,
      image: "/media/" + group + "/" + v + ".jpg",
      film: "/motion/" + group + ".webm",
      source: media.find((m) => m.slug === photo.slug).source,
      chapters: chapters[family],
      control: controls[family],
      a: 21 + ((i * 29 + g * 7) % 56),
      speed: 59 + ((i * 13) % 47),
      seconds: 21 + ((g * 7 + v * 5) % 26),
    });
  }
  return all;
}
