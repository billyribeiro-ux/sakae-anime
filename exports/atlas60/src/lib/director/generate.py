
"""Trace director. Mobile-first 390×844 → 768×1024 → 1440×900.
100dvh, clamp(), 44px controls, @media (hover: hover) and (pointer: fine),
zero horizontal overflow and user motion preferences throughout.
"""
import random

# Five pieces of art direction per body plan. The second axis of each
# chapter changes the performance, model, installation or surface field.
NOTES = {
'rig': (
    'The performer shifts gaze, breathes and shapes a phrase as you move the camera.',
    ['Facial rig','Visemes','Gaze tracking','Expression animation'],
    [
    ('Chorus','Isolde Hero Dido Flora Orfeo'),
    ('Pilot','Vega Sol Altair Helio Astra'),
    ('Dancer','Odile Kitri Coppelia Giselle Aurore'),
    ('Scribe','Enzo Ria Iris Rue Fenn'),
    ('Seafarer','Sailor Captain Diver Scout Skipper'),
    ('Page','Jun Pippin Puck Noa Arlo'),
    ('Monarch','Regent Heir Marquise Prince Queen'),
    ('Traveler','Bard Piper Guide Porter Envoy'),
    ('Keeper','Librarian Astrologer Alchemist Oracle Novice'),
    ('Drummer','Nell Toby Rueben Amaya Mae')]),
'engines': (
    'A signed distance field changes topology as the light crosses its surface.',
    ['GLSL','Ray marching','Signed distance fields','Ambient occlusion'],
    [
    ('Tidal junction','Torus Tension Donut Gyre Vortex'),
    ('Tumbled cube','Block Tablet Bevel Die Brick'),
    ('Spill chamber','Emulsion Amber Droplet Globule Foam'),
    ('Spindle field','Plait Spool Twist Twine Rope'),
    ('Periodic cut','Gyroid Lattice Signal Matrix Bubble'),
    ('Twin arcs','Coupling Lock Chain Link Clasp'),
    ('Crystal fracture','Octahedron Fossil Grain Prism Facet'),
    ('Orbital folds','Rotor Turbine Sail Fan Propeller'),
    ('Pearled limb','Bracelet Pearl Filament Sequence Braid'),
    ('Vessel wall','Cell Cavity Husk Chamber Reservoir')]),
'auto': (
    'Follow a moving vehicle through a tracking shot. Change the angle to inspect its profile.',
    ['Automotive','Coachwork','Procedural body','Tracking shot'],
    [
    ('Berlinetta','Falco Nero Novanta Corsa Arco'),
    ('Rally','Delta Mistral Climb Pass Talus'),
    ('Fastback','Halcyon Torque Tempo Volt Eon'),
    ('Shooting brake','Estate Roma Mare Alps Baltic'),
    ('Barchetta','Pista Monte Strada Enna Imola'),
    ('Urban compact','Metro Midi Porto City Via'),
    ('Endurance','Sport Relay Sprint Circuit Sector'),
    ('Touring','Grande Lago Azure Valley Riviera'),
    ('Utility','Ridge Canyon Ledge Dune Moor'),
    ('Concept','Vector Chord Ion Phase Tessera')]),
'architecture': (
    'Trace the building from its outer structure toward the play of light in the central bays.',
    ['Architecture','Architectural model','Instancing','Camera orbit'],
    [
    ('Colonnade','Agora Portico Stoa Arcade Forum'),
    ('Crest terraces','Terraces Belvedere Heights Bluff Patio'),
    ('Civic hall','Council Hall Assembly Annex Atrium'),
    ('Stepped tower','Summit Ziggurat Apex Pinnacle Spire'),
    ('Cliff residence','Villa Residence Retreat Cottage House'),
    ('Grid library','Stacks Archive Library Vault Reading'),
    ('Shade shelter','Pavilion Folly Shelter Arbor Crossing'),
    ('Watch tower','Beacon Outlook Signalhouse Mast Relayhouse'),
    ('Ceremonial stair','Ascent Stairway Staircase Ramp Landing'),
    ('Reed conservatory','Garden Conservatory Greenhouse Nursery Wintergarden')]),
'product': (
    'A slow turntable study of proportions and finishes. Bring the lens closer for the detailing.',
    ['Product film','Studio lighting','Material study','Turntable'],
    [
    ('Fired clay','Flask Carafe Vessel Vase Amphora'),
    ('Private listening','Cans Headset Monitor Earphones Headphones'),
    ('Record player','Deck Turntable Player Phono Platter'),
    ('Rangefinder','Finder Shutter Camera Aperture Frame'),
    ('Parfumerie','Scent Essence Parfum Extract Cologne'),
    ('Timepiece','Watch Chronograph Dial Timekeeper Chronometer'),
    ('Sound cabinet','Speaker Stereo Woofer Tweeter Driver'),
    ('Task light','Lamp Shade Luminaire Pendant Lantern'),
    ('Writing tools','Nib Marker Stylus Pencil Pen'),
    ('Portable audio','Radio Receiver Cassette Tuner Wave')]),
'character': (
    'A miniature stage performance follows a changing rhythm. Move around the subject to inspect the motion.',
    ['Character animation','Pose choreography','Articulated model'],
    [
    ('Eared visitor','Hare Coney Bunny Leveret Rabbit'),
    ('Meadow cub','Grizzly Teddy Ursus Cub Bear'),
    ('Night flight','Owlet Owl Strix Tyto Bubo'),
    ('Little courier','Droid Robot Rover Bot Automaton'),
    ('Paper theatre','Mime Trouper Playerkin Harlequin Clown'),
    ('Shore bird','Puffin Auk Penguin Chick Guillemot'),
    ('Woodland','Fox Kit Vixen Reynard Fennec'),
    ('Dusk cat','Cat Kitten Tabby Tom Moggy'),
    ('Roving antenna','Moth Firefly Beetle Bug Cicada'),
    ('Interplanetary','Cosmonaut Walker Explorer Cadet Astronaut')]),
'museum': (
    'Orbit a moving installation as its periodic paths form new alignments, then pull in for a closer study.',
    ['Installation','Kinetic art','Instancing','Choreography'],
    [
    ('Counterweights','Mobile Balance Poise Cascade Vectorial'),
    ('Swept paper','Leaf Codex Folio Manuscript Paper'),
    ('Light organ','Organ Choruspipe Pipe Whistle Reed'),
    ('Steel tides','Waveform Current Ripple Undulation Swell'),
    ('Orbital loom','Distaff Weft Warp Shuttle Loom'),
    ('Lantern choir','Nocturne Embers Hearth Candle Lightwell'),
    ('Gallery veil','Veil Drapery Screen Blind Curtain'),
    ('Dancing frames','Portal Plane Outline Border Window'),
    ('Time stack','Column Axis Pillar Totem Spine'),
    ('Spiral stair','Helix Corkscrew Whorl Fibonacci Spiral')])
}

# Each modifier selects a separate expression, warp, studio or material program.
PROGRAMS = {
    'rig': ['Aria','Whisper','Surprise','Reverie','Laughter'],
    'engines':['Carved','Fluted','Twisted','Eroded','Veined'],
    'auto':['Sunset','Trestle','Terminal','Dry lake','Test track'],
    'architecture':['Floating','Crowned','Walled','Twin','Monumental'],
    'product':['Porcelain','Midnight','Brass','Lacquer','Studio'],
    'character':['Dance','Salute','Leap','Bow','March'],
    'museum':['Suspended','Monochord','Phased','Harmonic','Circular']
}

TONES = ('Clay Baltic Juniper Frost Citron Dusk Carmine Sand Copper Spring Ink Azure Ochre Limestone '
         'Satin Mauve Coal Cedar Reef Glass').split()
# Sweep, lettering, lacquer, companion, bright trim, shadow.
COLORS = [
 'dec2a9 311814 a43929 d6854d f5e4d0 482b2b',
 '17273a e6efff 6a96ae db5836 e5c698 2b3c4e',
 '12332d f0eadc 9dae72 cb623f e2c997 315550',
 'd7dee4 111c2c 487695 832d1e efe7d8 333740',
 'e3ca4d 1a190b 223852 af4437 f5efcf 51564a',
 '2c2136 f7e9d2 845e9c c27074 e7c4ab 3a3e6b',
 '871f27 fbe5d3 f05937 2c3645 f8d6b3 431922',
 'e8e4d7 29221e 725849 92342e f9f5eb 333533',
 '211815 fde8ce c87749 4d8290 f8cb9e 553930',
 'd9e4bf 1a2d27 4d6833 c04925 f3e8bb 42524a',
 '090b10 e5ebeb 3d475a 8d9c9e d6e0e7 20252b',
 '243c98 f6f4d8 78b1c7 f08138 ffeb9f 242d58',
 'c09254 20140f 723a26 38494a f4d7a8 392925',
 'efede6 21211c 575a5c 938777 fffdf6 323434',
 '241f20 f5f2ee a49f9c b14020 eae2d5 433f49',
 '574356 f7e9e7 cc9385 352c53 e4c8b5 7a5366',
 '161712 eee9de 757461 a75339 d6d2bf 353a36',
 '47281f f8e6cb bc8a5c 6c3223 edc89f 2e1f1a',
 '054954 e2f4ee 57b49a ff794d f8bf77 144049',
 'ccdcd8 1f2d2d 33717a d5763f f5f4ee 293a3b',
]

def works():
    for index,(category,(description,tags,chapters)) in enumerate(NOTES.items()):
        for model,(subject,names) in enumerate(chapters):
            for program,name in enumerate(names.split()):
                phrase=PROGRAMS[category][program]
                for variant,(tone,colors) in enumerate(zip(TONES,COLORS)):
                    key=1000*index+model*100+program*20+variant
                    rng=random.Random(399571+key*937)
                    # Distinct camera path, timing, scale and construction dimensions.
                    yield dict(title=tone+' '+name,category=category,collection=subject+' · '+phrase,
                        description=description,tags=['WebGL2',*tags,subject,phrase],
                        duration=rng.randint(22,51),seed=rng.randrange(1,2**30),
                        model=model,program=program,layout=(index+program+variant+model)%5,
                        swatches=['#'+v for v in colors.split()],
                        spec=[round(rng.random(),5) for _ in range(22)],
                        cues=[[round(rng.uniform(-1,1),4) for _ in range(3)] for _ in range(6)],
                        cycles=rng.randint(2,6))

