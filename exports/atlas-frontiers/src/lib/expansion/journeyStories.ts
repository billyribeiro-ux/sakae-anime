type Turn = [prompt: string, first: string, second: string];
type Tale = {
  title: string;
  opening: Turn;
  next: [Turn, Turn];
  endings: [string, string, string, string];
};

export const tales: Tale[] = [
  {
    title: "The far bank",
    opening: [
      "Every summer the lake drops a little lower. This morning the tip of a bell tower broke the surface.",
      "Row out",
      "Walk the shore",
    ],
    next: [
      [
        "A small bronze bell hangs from a beam just below the water. A rope lies coiled in the boat.",
        "Ring the bell",
        "Lower the rope",
      ],
      [
        "A retired postwoman is sorting letters in a biscuit tin. Each envelope bears the name of the drowned village.",
        "Offer to deliver",
        "Ask her to read",
      ],
    ],
    endings: [
      "The sound carries across the valley. One by one the families come down the slope, carrying chairs.",
      "The line comes back knotted with a faded school scarf. Your grandfather recognises the colours before you reach the kitchen.",
      "By nightfall one letter remains. Tucked inside is a drawing of this very shore, with a small boat pencilled in.",
      "Her voice changes with every signature. For one afternoon a whole village speaks again.",
    ],
  },
  {
    title: "The last connection",
    opening: [
      "The departures board has been blank for years. At dusk a brass flap turns over to reveal a single destination.",
      "Buy a ticket",
      "Find the porter",
    ],
    next: [
      [
        "The machine prints a date from thirty years ago and a seat beside the window. A whistle sounds.",
        "Get on board",
        "Pass it on",
      ],
      [
        "The porter unfolds the old timetable. A pencil line leads from the platform to a door marked Parcels.",
        "Open the door",
        "Trace the route",
      ],
    ],
    endings: [
      "You wake on the coast. Inside your coat pocket is a postcard you remember sending as a child.",
      "The violinist on the bench takes your ticket. A concert begins before the train leaves the platform.",
      "An entire station turns on a model railway. At the far end of the board a little brass flap clicks into place.",
      "The line ends in the station café. Someone has set out two cups and a photograph of the very first train.",
    ],
  },
  {
    title: "The winter keep",
    opening: [
      "The castle has an extra window tonight. A candle moves slowly behind the glass.",
      "Climb the tower",
      "Cross the yard",
    ],
    next: [
      [
        "Two doors open off the landing. Behind one, someone is humming a tune from the village fair.",
        "Follow the tune",
        "Try the quiet door",
      ],
      [
        "In the frost you find a glazier’s diamond and a square of glass, still warm to the touch.",
        "Look through it",
        "Call the keeper",
      ],
    ],
    endings: [
      "A choir rehearses in the old nursery. The candle marks the place where a missing singer used to stand.",
      "You step into a room under an open sky. The light you followed is the first star of winter.",
      "The wall disappears. Through your small square of glass you see the masons at work, laying the first stones.",
      "The keeper smiles. Together you carry the last pane upstairs and complete the window before sunrise.",
    ],
  },
  {
    title: "Rain on the wire",
    opening: [
      "At midnight every telephone on the avenue rings at once. Rainwater runs down the glass of the nearest booth.",
      "Pick up",
      "Follow the cables",
    ],
    next: [
      [
        "A voice asks you to describe the colour of the street. A taxi waits with its lights on.",
        "Describe the rain",
        "Hand it to the driver",
      ],
      [
        "The cables vanish inside a closed theatre. One entrance is lit and the stage door stands open.",
        "Take a seat",
        "Go backstage",
      ],
    ],
    endings: [
      "On the building opposite, a painter turns your words into a blue streak of light. Then the line goes quiet.",
      "The driver laughs. The voice belongs to her sister, calling from the radio studio above the street.",
      "A projector clicks on. Tonight’s film shows the avenue at noon, completely dry and impossibly bright.",
      "A hundred telephone bells hang from the fly tower. The conductor hands you a baton for the final chorus.",
    ],
  },
  {
    title: "The red float",
    opening: [
      "The fishing boats return without their nets. In the empty harbour a red float is tapping against the wall.",
      "Pull the line",
      "Visit the market",
    ],
    next: [
      [
        "The line leads to a crate. Inside are a compass and a page from a ship’s log.",
        "Read the log",
        "Take a bearing",
      ],
      [
        "A fishmonger is sewing tiny brass bells into a long strip of blue cloth.",
        "Lend a hand",
        "Ask about the boats",
      ],
    ],
    endings: [
      "The final entry describes a race held here a century ago. On the pier someone is chalking a new starting line.",
      "The needle points to a doorway beneath the quay. A boatbuilder is waiting there with your first set of tools.",
      "At sunset the cloth is hoisted between two masts. Every gust carries a different chord across the water.",
      "She points up the hill. In the schoolyard the nets have become a canopy for a wedding feast.",
    ],
  },
  {
    title: "The lending room",
    opening: [
      "The librarian slides a blank book across the desk. A dozen dates are stamped inside the cover.",
      "Borrow it",
      "Look up the dates",
    ],
    next: [
      [
        "Under the reading lamp a line of handwriting appears. It asks for the name of a place you miss.",
        "Write an answer",
        "Turn the page",
      ],
      [
        "The dates mark nights when the library stayed open until dawn. Tonight is the next one.",
        "Stay until dawn",
        "Find the night clerk",
      ],
    ],
    endings: [
      "The ink spreads into a street plan, right down to the bench outside the bakery. You add a tree from memory.",
      "A dried leaf falls onto the table. Its thin branching veins spell out the name you almost wrote.",
      "At sunrise every desk is occupied. The quiet sound of pens on paper fills the room.",
      "The clerk shows you a shelf of blank books. Each one contains a single memory waiting for the right reader.",
    ],
  },
  {
    title: "The violet hour",
    opening: [
      "A narrow gap has opened in the lavender rows. At the far end a white sheet moves in the breeze.",
      "Walk down the row",
      "Wait by the gate",
    ],
    next: [
      [
        "A photographer is pinning prints to a line. One space at the centre has been left empty.",
        "Take a portrait",
        "Frame the field",
      ],
      [
        "A bicycle arrives with a basket of brown bottles. There is a paper label tied to each one.",
        "Read the labels",
        "Open a bottle",
      ],
    ],
    endings: [
      "The photographer stands in front of the white sheet for the first time in forty summers. You press the shutter.",
      "The last photograph is a single slash of green. By morning the gap has filled with purple shadow.",
      "Each bottle carries the date of a harvest. You find the year you were born and tie a fresh ribbon around it.",
      "A whole summer lifts into the air. Somewhere beyond the field an old wooden door swings open.",
    ],
  },
  {
    title: "The echo chamber",
    opening: [
      "A drop of water falls into a stone basin. A second sound comes back from deep inside the cave.",
      "Listen closely",
      "Study the wall",
    ],
    next: [
      [
        "The echo has a rhythm. Three short notes, a long pause and a low whistle.",
        "Hum along",
        "Record the sound",
      ],
      [
        "In the lamplight you can make out a row of small handprints beside a seam of quartz.",
        "Count the hands",
        "Follow the seam",
      ],
    ],
    endings: [
      "The stone takes the note and holds it. When you stop, the chamber continues singing for six breaths.",
      "Played slowly, the whistle becomes a chord. The cave has turned a single drop into a small orchestra.",
      "There are twelve. A thirteenth appears when you hold your hand near the lamp and your shadow joins the row.",
      "A line of white crystal curves back to the basin. Light travels around it each time the water moves.",
    ],
  },
  {
    title: "The keeper’s log",
    opening: [
      "The light has been out since spring. Tonight a beam sweeps the headland, then stops at your window.",
      "Go to the lamp",
      "Watch the sea",
    ],
    next: [
      [
        "A tiny mirror has been fitted inside the lens. In its reflection a second light flashes from the hill.",
        "Turn the mirror",
        "Climb the hill",
      ],
      [
        "A row of small boats marks a path beyond the rocks. Each boat carries a paper lantern.",
        "Count the lanterns",
        "Draw their course",
      ],
    ],
    endings: [
      "The beam lands on an old sundial in the garden below. Just for tonight it tells the hour by moonlight.",
      "The village children are testing a telescope. They have spent all summer trying to send a message back.",
      "There is one lantern for every year the keeper worked here. The last one is still waiting on the shore.",
      "Your pencil draws a familiar signature across the chart. It matches the last entry in the keeper’s log.",
    ],
  },
  {
    title: "A moving line",
    opening: [
      "Overnight the wind has uncovered a painted stripe in the sand. It runs across the dunes in both directions.",
      "Turn east",
      "Turn west",
    ],
    next: [
      [
        "The stripe winds towards a row of wooden posts. A thin wire sings between them.",
        "Sketch the posts",
        "Listen to the wire",
      ],
      [
        "Under a canvas awning a surveyor is drawing the same dune again and again.",
        "Ask for a map",
        "Sit beside her",
      ],
    ],
    endings: [
      "Back at camp your drawing fits the missing edge of an old panorama. The dunes have moved an entire horizon.",
      "The pitch rises as the air warms. You spend the morning writing a score for a concert only the wind can play.",
      "She hands you a blank sheet. A dusting of sand settles into the folds and reveals the path back.",
      "By evening a dozen drawings lie side by side. Turned quickly, the pages show a mountain walking.",
    ],
  },
];

const firstLines = [
  [
    "The ice gives way at first light. In the narrow channel it leaves behind, a weather vane rises from the drowned church.",
    "Your father drew a circle in the middle of his map. Today the lake is low enough to see what he marked.",
    "The lake has fallen three steps down the landing. A church roof gleams where last summer you watched trout swim.",
    "A postcard turns up in your suitcase. The church in the picture is just visible beneath the morning water.",
    "Every house on this shore has the same view. Only from the attic can you see the village under the lake.",
    "The bells fell silent when the dam was built. Today a narrow tower has come up for air.",
    "A strip of green copper cuts across the lake. Through your grandfather’s binoculars you can see a steeple.",
    "You came to count birds. In the shallows, a swallow has built a nest in the eaves of a drowned chapel.",
    "For the first time since the flood, a stone cross casts a long shadow over the water.",
  ],
  [
    "The town clock has stopped. In the empty station a train is due to arrive in three minutes.",
    "Your name appears on the departures board where the destination should be. Nobody else looks up.",
    "Every train has been cancelled except the midnight local. You watched the tracks being lifted last June.",
    "A small station has appeared at the end of your street. The platform smells of oranges and coal.",
    "The ticket hall is exactly as you remember it. Even the chalkboard still says tomorrow is a holiday.",
    "The last train of the season has a single carriage. Your initials are painted beside the door.",
    "Rain blurs the lettering on the platform sign. You can still make out the name of your childhood street.",
    "At the far end of the station, someone is playing a waltz. The departures board clicks in time.",
    "The railway announces one final service. Its destination is a beach that disappeared into the sea.",
  ],
  [
    "The great hall has been dark for years. Tonight a candle passes a window high in the western wall.",
    "Your guidebook shows six windows in the keep. As the snow begins, a seventh fills with light.",
    "Fresh frost covers the courtyard. A square of warm light falls just short of your boots.",
    "At the stroke of twelve an orange glow appears above the gatehouse. A shutter opens against the wind.",
    "A square of candlelight crosses the frozen moat. Its reflection reveals a window missing from every map.",
    "The last visitor has gone home. On your way to lock the gates you see a flame in the empty tower.",
    "Someone has cleared the snow beneath the tower. High above, a candle flickers behind new glass.",
    "The village children draw a window in the sky. By dusk a light is burning in precisely that spot.",
    "From the castle gate you can count every window in the keep. The highest one was bricked up yesterday.",
  ],
  [
    "The storm takes out the power on every block. A telephone rings under a solitary yellow light.",
    "Water has reached the kerb. The phone outside the theatre starts ringing in the middle of the overture.",
    "Rain turns the avenue silver. A dozen telephone bells begin a slow, uneven chorus.",
    "You’re the last passenger off the bus. Across the road a red booth lights up and starts to ring.",
    "The phone in the square rings only when it rains. Tonight the river has risen to the first step.",
    "A chalk arrow on the pavement points to a ringing phone. The rain is washing away its tail.",
    "Every shop has pulled down its shutters. The only sound above the rain is an old telephone bell.",
    "The taxi rank is empty. Someone has left a bouquet and a ringing telephone under the awning.",
    "At the first clap of thunder a payphone comes back to life. You still have one coin.",
  ],
  [
    "A fishing net lies folded on the quay. Its last red float is moving against the tide.",
    "A line of gulls watches a scarlet buoy. At the market, the morning bell rings twice.",
    "The boats have come home early. A red cork the size of an apple knocks against the pier.",
    "Your uncle’s boat is missing its favourite float. You spot it bobbing beneath the market windows.",
    "A red wooden float turns in the current. A strip of blue cloth has caught on the line.",
    "You arrive before the fish auction. There are no crates on the quay, only a wet rope and a bright red float.",
    "The tide has left a mark on the harbour steps. A long line runs beneath it into the green water.",
    "Nobody is mending nets this morning. At the end of the pier a red float spins in slow circles.",
    "Someone has painted the boats for a celebration. A single red buoy still wears last year’s colours.",
  ],
  [
    "The book waiting on your chair has no title. Its borrowing card runs through three generations.",
    "You ask the librarian for a map. She hands you an empty book stamped with twelve different dates.",
    "The shortest book in the library has no words at all. Its lending slip is almost full.",
    "A blank volume slides down the return chute. Only the dates inside the cover have survived.",
    "The book smells of woodsmoke and pears. Between its empty pages is a list of dates.",
    "Your library card opens a drawer beneath the desk. Inside is a blank journal with a neatly stamped cover.",
    "A book with a white spine has been reserved in your name. The only ink inside records its travels.",
    "The librarian has kept one volume aside for you. There are dates on the binding and nothing on the pages.",
    "Each reader has left a date inside this book. Nobody has written a single word.",
  ],
  [
    "A path of flattened lavender runs from the gate to a white square of cloth. The air smells of honey.",
    "At harvest time a white sheet goes up at the end of the field. This year someone has cut a path to it.",
    "Your bicycle chain slips at the gate. In the distance a white sheet rises above the flowers.",
    "The last bus leaves you beside a lavender field. A line of white cloth catches the evening sun.",
    "At the edge of the field a gate swings in the wind. Beyond it a sheet snaps like a sail.",
    "The harvest has stopped for lunch. There is a way through the purple rows to a screen of white linen.",
    "Bees drift through a gap in the hedge. A white sheet moves in the heat above the lavender.",
    "A line of footprints crosses the field. They begin at the gate and end beneath a piece of stretched cotton.",
    "A storm has bent a row of lavender to the ground. At the far end, white cloth gleams in a shaft of light.",
  ],
  [
    "A thread of water runs down the cave wall. Each drop makes two distinct sounds.",
    "In the guide’s lamp, the wet stone shines like glass. A soft whistle rises from the basin.",
    "A single drop sends a ring across the pool. Far inside the chamber something answers.",
    "The cave is quiet until the first drop falls. Its echo returns from a different direction.",
    "A shallow pool reflects the roof of the cavern. At its edge a faint note repeats every few seconds.",
    "The old map calls this the singing gallery. Water is falling into a bowl of limestone.",
    "You count six seconds between the drop and its echo. The next time you count only five.",
    "The guide holds up a lamp. Along the wall the stone seems to hum with every drop of water.",
    "A mineral spring has hollowed out a basin in the rock. The air above it vibrates like a plucked string.",
  ],
  [
    "The keeper left a week ago. Tonight a narrow beam crosses the water and lights up your ceiling.",
    "A torch flashes on the hillside. Across the bay the disused lighthouse sends a beam back.",
    "The old lantern room begins to turn at dusk. A pencil of light traces the edge of the harbour.",
    "On the anniversary of the keeper’s retirement, a light appears in the tower for the first time in years.",
    "Fog spills over the headland. A bright line cuts through it from the empty lighthouse.",
    "The boats leave the harbour before sunset. High above them a long-dead lamp begins to turn.",
    "The tower has been converted into a museum. Tonight a green flash passes through the glass.",
    "You return the keeper’s keys at noon. By evening the old beacon is painting circles on the water.",
    "The harbour bell rings once. Above it the lighthouse sends a single beam across the rooftops.",
  ],
  [
    "An orange line emerges from the sand. It runs through the shadow of your tent and beyond both horizons.",
    "A canvas ribbon stretches across the dune. Each end is lost behind a ridge of sand.",
    "At first light a strip of red paint shows through the sand. The wind is uncovering more of it.",
    "You came to measure the dunes. Someone before you has left a line of white stones from east to west.",
    "The storm is over. A row of painted markers now divides the camp in two.",
    "An old survey line has surfaced in the night. It is still perfectly straight.",
    "The morning caravan has uncovered a ribbon of blue cloth. It passes under the dunes on either side.",
    "A trail of rust-coloured stones crosses the ridge. Somewhere in the distance a wire hums.",
    "A thin line of yellow paint cuts across the valley floor. Fresh sand is already beginning to cover it.",
  ],
];

export function opening(style: number, variant: number) {
  return variant === 0 ? tales[style].opening[0] : firstLines[style][variant - 1];
}
