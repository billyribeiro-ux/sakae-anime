from patch import tweak
from atlas import *
for n in (204,207,208,216,218,220,224):
 def lift(s):return s.replace('<figure>','<figure>\n      <div>').replace('<figcaption>','</div>\n      <figcaption>').replace('figure {grid-area:image;margin:0;position:relative;overflow:hidden;', 'figure {grid-area:image;margin:0;position:relative}\n  div {position:absolute;inset:0;overflow:hidden;')
 tweak(2,n,'',lift)
def circle(s):return s.replace('preserveAspectRatio="none"','preserveAspectRatio="xMidYMid meet"')
tweak(2,219,'figure{background:repeating-linear-gradient(11deg,@b 0 25px,@a 25px 34px)}svg{rotate:-13deg}',circle)
