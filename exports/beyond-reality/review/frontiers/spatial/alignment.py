from edition import *
labels={
 61:'a square of blue and copper cones aiming at a suspended target',
 67:'a group of green and gold suspended hoops forming an arch',
 68:'a bright multicolored pinwheel with a rotating inner flower',
 70:'three tilted tracks of enamel planets circling a soft attractor',
 71:'a printed field of purple and blue irises breathing independently',
 72:'a crown of amber and teal crystal tips around a circular opening',
 78:'a rounded amber incense burner on three feet with a dotted lid',
 80:'a terraced earthenware pot with eight rising bands of teal glaze',
 81:'a metal spindle wound with pale loops of thread',
 82:'a barrel-shaped bronze hand drum with winding tension cords',
 97:'a turquoise scarab with raised gold feet and oval wing cases',
 101:'a miniature ring of firs sheltering a luminous spring',
 102:'a low glazed basin with three barrel cacti and terracotta flowers',
 104:'a canvas tent and wind flag above an ochre dune',
 106:'a violet lake floating over a cutaway of a red volcanic island',
 112:'a miniature pale dome with a signal mast and a descending landing pod',
 116:'a reef bristling with long sea plants and pink coral tips',
 122:'a magenta treehouse reached by a narrow turquoise ladder',
 128:'a bent spectrum of amber and orange rays',
 130:'an interwoven crown of contrasting rays projected on a circular dais',
 136:'a revolving gallery of blue and violet octagonal openings',
 137:'a double ribbon of scarlet and amber optical fibers',
 140:'a luminous checkerboard of golden steps',
 141:'gold and jade optical fibers cascading around a shadowed cone',
 169:'a long sharply pointed crystal cut with deep blue seams',
 176:'a long violet scarf woven with bright rippling lines',
 224:'a polished sculpture balancing two circulating crescents',
 284:'a polished low urn with stepped yellow bands',
 383:'a small satellite knitting rows of orbiting yarn around a teal moon'
}
def adjust(n,name,desc,note):
 if n==78:name='Ember coffer';note=note.replace('perforated radial crown','beaded radial crown')
 if n==80:note=note.replace('glaze','glaze')
 if n==114:note=note.replace('on a slight incline','between twin masts')
 return name,labels.get(n,desc),note
if __name__=='__main__':
 import tension,relics,habitats,lights,geology,fabric,kinetics,moulds,hybrids

