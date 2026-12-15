from model import *
surfaces="""
Mobius crest|Endless strip|a wide half-twisted band with a polished rim|Rotate each radial cross section by half the path angle so the surface returns flipped.|const r=1.71+1.63*y*cos(a*.5),X=r*cos(a),Y=1.63*y*sin(a*.5),Z=r*sin(a);|2|11
Calligraphy|Ink gesture|a thick sculptural brushstroke folded into a figure eight|Advance two orthogonal oscillators at a two-to-one ratio and push the crossing points apart.|const X=2.29*sin(a),Y=1.49*sin(a*2)+1.12*y,Z=1.14*cos(a)+y*sin(3*a);|1|6
Enoki|Fold sculpture|a crown of fluted overlapping petals in polished stone|Drive a wavy radial sheet into steep folds and roll its hollow outer edge upward.|const r=.21+2.16*v+.34*v*sin(13*a),X=r*cos(a),Y=2.46*v*v-1.13+.68*cos(13*a)*v,Z=r*sin(a);|0|4
Infinite step|Parametric stairs|a helix of softly corrugated steps with a hollow center|Convert a corrugated circular band into a vertical helical ramp of two complete turns.|const r=.61+v*1.33,X=r*sin(2*a),Y=4.17*x+.073*cos(a*37),Z=r*cos(2*a);|2|12
Flow stone|Polished study|a faceted stone whose opposite corners taper into each other|Round a cubic parameterization by exponentiating each signed spherical coordinate.|const f=(p:number)=>Math.sign(p)*pow(abs(p),.39),X=1.65*f(cos(a)*sin(v*PI)),Y=1.87*f(cos(v*PI)),Z=1.51*f(sin(a)*sin(v*PI))+.36*sin(4*X+2*Y);|1|3
Mermaid|Twisted fin|a curving sculptural tail unfurling into a wave|Widen the twisting band from the narrow tip upward and curl each edge to catch highlights.|const r=(1.09+3*v)*x,X=r*cos(b*.61),Y=4.71*y+.52*cos(4*a)*v,Z=r*sin(b*.61)+.71*sin(b);|2|10
Labyrinth|Spiral wall|a single thin slab rolled into an eccentric maze|Wind the wall around a common core, then control its height with a wavelike oscillation.|const r=.21+2.14*u,X=r*cos(3*a),Y=y*(2.67+.83*cos(11*a)),Z=r*sin(3*a);|0|8
Klein study|Surface loop|an open tube turning back through itself|Bend a tubular loop through an intersecting neck with a continuous secondary twist.|const r=.53+.21*cos(a*3),X=2.21*cos(a)+r*cos(b),Y=1.28*sin(a*2)+r*sin(b),Z=1.21*sin(a)+.31*cos(a+b);|1|7
Turbine petal|Open flutes|a rotational bloom of seven deep swept flutes|Sweep a changing lobed cross section around an inclined central axis.|const r=1.53+.67*cos(a*7+2*b),X=r*cos(a),Y=y*3.19,Z=r*sin(a);|0|0
Compression|Warp block|a square pillar whose middle twists nearly free|Project a square section onto a waist, then turn upper faces through an acute angle.|const r=(1.1+.28*cos(b))/max(abs(sin(a)),abs(cos(a))),h=a+v*2.14,X=r*cos(h),Y=y*4.63,Z=r*sin(h);|2|2
Sea urchin|Thorned orb|an orb of radiating spikes cut from one continuous shell|Concentrate sharp relief in a grid of angular peaks over a smooth spherical envelope.|const r=1.68+.87*pow(abs(cos(13*a)*sin(6*b)),5),X=r*sin(v*PI)*cos(a),Y=r*cos(v*PI),Z=r*sin(v*PI)*sin(a);|1|11
Corkscrew shell|Whorl study|a logarithmic shell in polished alloy|Sweep a thickening tube around a rising axis and curl the opening into a broad flute.|const r=.19+1.11*u,d=r*(1.1+.87*cos(b)),X=d*cos(3*a),Y=2.91*x+r*.73*sin(b),Z=d*sin(3*a);|2|13
Pearl torus|Four-lobe study|a scalloped ring cresting in four directions|Displace a narrow toroidal section along a sinusoidal stack of saddles.|const r=1.81+.58*cos(b),X=r*cos(a),Y=.63*sin(b)+.92*cos(4*a),Z=r*sin(a);|0|5
Ridge cross|Wavy plate|a warped metal square arched at its four corners|Impose a broad quadratic saddle and a smaller checkerboard wave on a thin plate.|const X=4.22*x,Y=5.71*x*y+.28*cos(3*a)*sin(3*b),Z=4.22*y;|2|9
Flare column|Concave tower|a trumpet of fine vertically fluted ribs|Compress the cylinder at its center then stretch the base and lip to wide trumpet bells.|const r=.36+1.71*pow(2*y,2)+.11*sin(a*26),X=r*sin(a),Y=4.31*y,Z=r*cos(a);|1|4
"""
for i,line in enumerate(surfaces.strip().splitlines()):
 name,label,desc,note,formula,c,l=line.split('|')
 build="""const sheet=new T.PlaneGeometry(1,1,166,72),p=sheet.attributes.position;
    for(let i=0;i<p.count;i++){
      const u=i%167/166,v=Math.floor(i/167)/72,x=u-.5,y=v-.5,a=u*turn,b=v*turn;
      """+formula+"""
      p.setXYZ(i,X,Y,Z)
    }
    sheet.computeVertexNormals();
    part(dies.push(sheet)-1,"""+c+",0,0,0,1);"
 sculpture(i+250,name,label,desc,note,build,"world.rotation.y=.31*t;",.41,.48,10.17,int(l))
series(265,"""
Cantilever|Mass balance|a teetering stack of asymmetric cantilevered stones|Rest a slab over a spherical bearing, then balance a narrow post and small ball on opposite sides.|part(2,4,0,-1.89,0,3.83,.36,3.83);part(1,2,0,-.84,0,1.73);part(0,0,.21,.14,0,4.66,.36,1.29);part(0,1,-1.62,1.21,0,.81,1.9,.83);part(1,2,1.81,.93,0,1.17);||.47,.29,10.37|2
Totemic|Study in thirds|a three-section stone totem of carved rings and cubes|Keep the stack centered on an unseen rod and tilt the openings away from the main axis.|part(0,1,0,-1.77,0,2.09,1.34,2.08);part(5,2,0,-.13,0,2.38,2.38,4.78);part(4,0,0,1.96,0,2.31,1.87,1.87);||.37,.28,10.17|11
Crooked|Wire model|an angular drawing of a seat bent from one continuous rod|Follow a sequence of box corners over the front and rear planes and leave a narrow opening between the ends.|sweep(0,.14,[[-1.67,-1.84,1.48],[-1.67,.14,1.48],[1.67,.14,1.48],[1.67,-1.84,1.48],[1.67,-1.84,-1.48],[1.67,1.93,-1.48],[-1.67,1.93,-1.48],[-1.67,-1.84,-1.48],[-1.67,-1.84,.71]]);||.61,.36,10.17|8
Lens stack|Oval weights|a tall stack of polished lenticular stones|Taper the polished ovals and alternate their centers, accounting for the contact at each overlap.|for(let i=0;i<7;i++){const r=3.51-i*.32;part(1,i%3,.21*sin(i*4),i*.63-1.89,0,r,.74,.87*r).rotation.y=i*.79;}||.43,.17,9.41|9
Vane bank|Folded plate|a sweep of nested metallic sails|Rotate a series of tall diamond plates around a foot point and shift their heights in a gradient.|for(let i=0;i<17;i++){const h=turn*i/17,s=3+1.41*sin(h);part(4,i%3,1.29*cos(h),s*.41-1.61,1.29*sin(h),.57,s,1.61).rotation.y=-h;}part(2,4,0,-1.91,0,4.39,.47,4.39);||.54,.47,10.61|5
Crescendo|Stacked arcs|a fan of upright circular arcs with colored tips|Build half circles of successively larger radius and slide their common center across the floor.|for(let i=0;i<9;i++){const r=.64+i*.224;part(dies.push(new T.TorusGeometry(r,.081,8,44,PI))-1,i%3,0,-.84,(i-4)*.34,1);for(const j of [-1,1])part(1,2,r*j,-.84,(i-4)*.34,.24);}||.68,.38,10.47|13
Divide|Opposing forms|two carved abstract profiles facing a thin central thread|Mirror a beveled silhouette to outline a negative space between two independently shaded pieces.|for(const j of [-1,1]){const slab=facet(j>0?0:1,1.29,[[.33,-1.83],[1.81,-1.83],[2.17,1.71],[.41,2.21],[.74,.41],[.29,.11],[.87,-.81]]);slab.scale.x=j;}part(2,2,0,0,0,.063,4.71,.063);||.21,.23,10.39|1
Gypsum|Aperture study|a block with an irregular central aperture|Cut a winding oval hole into a heavy slab using an explicitly closed inside path.|const block=new T.Shape();block.moveTo(-1.74,-2);block.lineTo(1.74,-2);block.lineTo(1.74,2);block.lineTo(-1.74,2);const hole=new T.Path();hole.absellipse(0,0,1.04,1.41,0,turn,true,.38);block.holes.push(hole);part(dies.push(new T.ExtrudeGeometry(block,{depth:1.49,bevelThickness:.16,bevelSize:.17}))-1,3,0,0,-.73,1);||.47,.38,10.23|6
Hex weight|Stack test|an interlocking pile of polished hexagonal rods|Nest barrel faces in a triangular formation, offsetting their ends to expose the section.|const id=dies.push(new T.CylinderGeometry(.54,.54,1,6))-1;for(let j=-2;j<=2;j++)for(let i=0;i<5-abs(j);i++)part(id,i%3,(i-2+abs(j)*.5)*.95,j*.83,0,1,1.72+rand()*1.94,1).rotation.x=1.57;||.56,.41,10.24|2
Aerial loop|Wire balance|an undulating continuous bend with a sphere on each side|Sweep a closed two-frequency tube using a full repeated endpoint and pin a contrasting ball on each crest.|sweep(2,.157,Array.from({length:129},(_,j)=>{const a=j*turn/128;return[2.1*cos(a),1.54*sin(2*a),1.23*sin(a)]}));for(const j of [-1,1])part(1,j>0?1:0,j*2.1,0,0,.99);||.42,.39,9.61|4
""")

