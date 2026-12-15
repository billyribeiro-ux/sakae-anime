from surface import *
def relief(n,row):
 if not choice(0,n):return
 name,tag,desc,note,pal,profile,color,camera,l=row.split('|')
 bg,a,b,c,d=[palette(n)[int(k)] for k in pal]
 setting=f"""const surface=new T.PlaneGeometry(5.28,5.28,134,134);
    surface.rotateX(-PI/2);
    const points=surface.attributes.position,values=new Float32Array(points.count*3);
    const low=new T.Color(0x{a}),mid=new T.Color(0x{b}),high=new T.Color(0x{c}),ice=new T.Color(0x{d});
    const brush=new T.Color();
    const ridge=(x:number,z:number)=>.48*sin(3*x+cos(z*2))+.26*cos(5*z+3*x)+.11*sin(11*x-6*z)+.046*cos(x*27+z*13);
    for(let i=0;i<points.count;i++){{
      const x=points.getX(i),z=points.getZ(i),r=Math.hypot(x,z),a=Math.atan2(z,x),f=ridge(x,z);
      {profile}
      points.setY(i,y);
      {color}
      brush.toArray(values,i*3);
    }}
    surface.setAttribute('color',new T.BufferAttribute(values,3));surface.computeVertexNormals();
    const coat=new T.MeshStandardMaterial({{vertexColors:true,roughness:.54,side:T.DoubleSide}});
    const terrain=new T.Mesh(surface,coat);
    const sun=new T.DirectionalLight(0xfff3da,3.37);
    world.add(terrain,sun,new T.HemisphereLight(0xc8dcff,0x846e64,1.51));"""
 scene(5,n,name,tag,desc,note+" Displace a horizontal grid, recompute its vertex normals and orbit a hard grazing key light.",bg,setting,"sun.position.set(6*cos(t*.43),4.31+q*3,6*sin(.43*t));","surface.dispose();coat.dispose();",'Survey',camera+'+.42*sin(.43*t)+pen.x+q*2.46','.69+.51*pen.y','10.67',int(l))
D=[
 'brush.copy(low).lerp(mid,min(1,max(0,y+.53))).lerp(ice,min(1,max(0,y-.71)));',
 'brush.copy(y<-.29?low:y>.86?ice:y>.15?high:mid);',
 'brush.copy(low).lerp(mid,.55+.45*cos(y*23)).lerp(high,min(1,max(0,y)));',
 'brush.copy(y<-.49?mid:high).lerp(ice,.5+.43*sin(y*7+f));',
 'brush.copy(low).lerp(high,.5+.5*cos(18*y+a*.38)).lerp(ice,.21);']
hills="""
Badlands|Dry canyon|a meandering slot canyon in a striped escarpment|Cut a deep narrow gorge along a sine path before laying sediment bands across the walls.|05231|const v=abs(x-.81*sin(z*2));const y=-1.25+min(1,v*v*3.3)*(2+.54*f);|4|.41|11
Sundial peak|Volcanic cones|a conical summit with a circular caldera and fine erosion cuts|Subtract a narrow peak from the main cone and tune the slope roughness by radial angle.|02134|const y=max(-.86,2.06-r*1.18-.97*Math.exp(-r*r*8)+f*.21+.11*sin(a*18));|0|.37|0
Flood basin|Reservoir|a shallow blue reservoir surrounded by jagged peaks|Truncate a rolling noise field with a flat water level and tint the steep shoreline.|01534|const y=max(-.46,.51*r+.74*f-.81);|1|.82|6
Tidal cut|Basalt terraces|a stepped geological staircase cut into a delta|Round a slanted erosion field into a set of perfectly level terraces and outline the rims.|02413|const y=Math.floor(3*(.41*x+.34*z+.61*f))*.33;|2|-.41|4
Solar crater|Impact site|concentric ripples radiating from an off-center impact|Distort the impact radius with low hills and attenuate the rings outward from the depression.|02431|const d=Math.hypot(x+.31,z-.37)+f*.073;const y=-cos(7*d)*Math.exp(-d*.64)+.22*f;|4|.55|3
Fault line|Geologic shear|two hills pulled apart by an exposed mineral seam|Slide contrasting sides of the plateau vertically along an angular trace.|01234|const d=x-.32*z+.17*sin(z*5);const y=.57*Math.tanh(d*12)+.72*f;|1|.53|9
Spines|Fold mountains|a wide valley of parallel knife-edge ridges|Raise narrow folds out of a slanted field with a displaced crest on every ridge.|02143|const y=.26*f+1.29*pow(abs(sin(3*x+1.3*z+.47*f)),5)-.63;|0|.17|12
Strata map|Uplift|a folded uplift map with densely marked contour lines|Terrace the radial fold and trace its contour phase with alternating mineral bands.|01342|const y=.74*cos(2.3*r+sin(a*4)*r*.39)+.24*f;|2|.73|2
Dune field|Wind erosion|a sand table of repeating asymmetric ripples|Compress windward faces and round the lee side with two harmonics of one drifting coordinate.|04315|const h=x*4.8+z*.61+1.41*sin(z*1.7);const y=.48*sin(h)+.18*sin(2*h)+f*.31;|3|.59|8
Salt pans|Mineral pools|a fractured array of shallow pans between crystalline boundaries|Measure first and second nearest seeded cell centers. Raise a thin continuous rim along their bisector.|01234|let p=17,h=18;for(let j=0;j<31;j++){const d=Math.hypot(x-2.84*cos(52*j),z-2.72*sin(j*4.1));h=min(h,max(p,d));p=min(p,d)}const y=.74*Math.exp(-8*(h-p))-.31+.27*f;|1|.47|10
Twin peaks|Glacial range|a pair of snowy peaks separated by a wide glacial pass|Maximize two roughened ridge envelopes and apply an altitude threshold for the snow pack.|05213|const y=max(-.99,1.78-1.07*Math.hypot(abs(x)-1.34,z-.38*x)+.41*f);|0|.52|1
Sunken city|Sea stacks|a patch of flat-topped rock stacks rising from still water|Gate folded ridges into an archipelago and preserve small shoulder terraces at the edge of each island.|01234|const y=max(-.62,min(1.25,5*(f-.08))+.13*cos(z*11));|1|.81|13
Ribbon lake|Riverbed|a winding lake flanked by striped sediment banks|Clamp a displaced distance to a continuous water plane and tint narrow height bands above it.|03214|const d=abs(z-.86*sin(x*1.71));const y=max(-.63,min(.61+.38*f,2.31*d-1.57));|3|.21|7
"""
for i,row in enumerate(hills.strip().splitlines()):
 f=row.split('|');f[6]=D[int(f[6])];relief(150+i,'|'.join(f))
def mineral(n,row):
 name,tag,desc,note,pal,die,offset,pattern,l=row.split('|')
 if not choice(5,n):return
 bg,a,b,c=[palette(n)[int(k)] for k in pal]
 setup=f"""const sample={die};
    const input={{clock:{{value:0}},blend:{{value:0}},base:{{value:new T.Color(0x{a})}},vein:{{value:new T.Color(0x{b})}},edge:{{value:new T.Color(0x{c})}}}};
    const mineral=new T.ShaderMaterial({{uniforms:input,side:T.DoubleSide,
      vertexShader:`
        uniform float clock,blend;
        varying vec3 local,view;
        void main(){{
          vec3 p=position;
          float x=p.x,y=p.y,z=p.z,r=length(p.xz),a=atan(p.z,p.x),t=clock,k=blend;
          {offset}
          local=p;
          vec4 eye=modelViewMatrix*vec4(p,1.);
          view=eye.xyz;
          gl_Position=projectionMatrix*eye;
        }}`,
      fragmentShader:`
        uniform vec3 base,vein,edge;
        varying vec3 local,view;
        void main(){{
          vec3 n=normalize(cross(dFdx(view),dFdy(view)));
          float x=local.x,y=local.y,z=local.z,r=length(local.xz),a=atan(z,x);
          float h={pattern};
          vec3 dye=mix(base,vein,smoothstep(.12,.91,h));
          dye=mix(dye,edge,smoothstep(.88,.96,h));
          float spec=pow(max(0.,dot(n,normalize(vec3(-.51,.67,1.)))),28.);
          gl_FragColor=vec4(dye*(.57+.51*dot(n,vec3(-.4,.66,.47)))+.37*spec,1.);
          #include <colorspace_fragment>
        }}`
    }});
    world.add(new T.Mesh(sample,mineral));"""
 scene(5,n,name,tag,desc,note+" Resolve surface light from neighboring fragment derivatives and retain the mineral grain in object space.",bg,setup,"input.clock.value=t;input.blend.value=q;","sample.dispose();mineral.dispose();",'Section','.31+pen.x+.34*sin(t*.52)+q*2.61','.38+.49*pen.y','9.5',int(l))
minerals="""
Olivine|Meteorite|a faceted meteorite cut by luminous olivine veins|Push the irregular silhouette outward by layered angular harmonics.|0123|new T.IcosahedronGeometry(2.04,4)|p*=1.+.11*sin(x*3.+z+t)+.16*cos(3.*y+x);|pow(abs(sin(8.*x+4.*y+cos(z*6.+x))),6.)|7
Agate|Stone slice|an organic agate slice wrapped in concentric bands|Wave its irregular edge in three lobes. Accumulate the color rings from an off-center seed.|0213|new T.CylinderGeometry(2.2,2.1,.65,128).rotateX(1.571)|p.xy*=1.+.087*cos(5.*atan(y,x)+t)+.051*sin(3.*x);|.5+.5*sin(24.*length(vec2(x-.31,y))+.97*cos(x*5.)+sin(y*8.))|3
Glacier|Ice core|a long spiraling core of translucent ice strata|Offset the center of each sample layer by a partial turn and rip the outer edge into small facets.|0214|new T.CylinderGeometry(.86,1.17,4.66,19,56)|p.x+=.45*cos(y*1.56+t);p.z+=.36*sin(y*1.4);|.5+.5*cos(27.*y+3.*x+sin(3.*z))|11
Lava rope|Molten knot|a curl of hot lava wrapped in solidifying crust|Displace an intertwined rock tube along its outer normals and thin the veins toward the edge.|0531|new T.TorusKnotGeometry(1.34,.44,190,28,2,3)|p+=normal*.11*sin(8.*x+4.*z+t);|pow(abs(cos(7.*x+sin(y*8.)+sin(z*7.))),9.)|12
Fault stack|Stacked shale|a square sample of warped layers of shale|Buck the individual sediment layers while keeping the lateral faces on a rectangular cut.|0312|new T.BoxGeometry(3.7,2.71,3.41,54,28,52)|p.y+=.38*sin(x*2.1+t)+.23*cos(z*3.);|fract(4.*y+sin(x*1.9)-.43*z)|4
Pearl cave|Cave portal|a hollow stone portal edged with pearlescent inclusions|Fold the toroidal wall into mineral cusps and stipple it with high-contrast specks.|0234|new T.TorusGeometry(1.66,.65,66,128)|p+=normal*.12*cos(7.*x+2.*y+t);|.5+.5*sin(x*21.+cos(11.*y))*cos(y*23.+sin(z*8.))|8
Sun shard|Gold seam|a long sharply pointed crystal with a dense golden core|Stretch an irregular eight-sided crystal toward its top pole and cleave thin seams along its length.|0523|new T.OctahedronGeometry(1.91,3)|p.y*=1.45;p.z+=.17*sin(x*3.+t);|.5+.5*cos(23.*x+4.*y+sin(6.*z))|0
Desert rose|Gypsum rose|a rose of tightly folded gypsum scales|Drive a wide sphere into overlapping meridian petals. Trace highlight veins across the resulting folds.|0213|new T.SphereGeometry(1.88,180,90)|p*=1.+.29*cos(13.*a+3.*y+t*.51)*r*.49;p.y*=.72;|.5+.5*sin(8.*r+4.*y+cos(11.*a))|2
Tektite|Glass splash|a lobed stone formed from twisted glassy droplets|Taper the central glass stem with a traveling wave while winding deep mineral colors around the surface.|0312|new T.SphereGeometry(1.94,92,86)|p.xz*=.42+.66*y*y*.47;p.x+=.43*sin(2.*y+t*.48);p.y*=1.26;|.5+.5*sin(3.*a+5.*y+sin(4.*x))|10
Bismuth|Mineral helix|a square spiral of crystallized metallic terraces|Rotate the section of a four-sided column at discrete heights and modulate its surface by the band index.|0213|new T.CylinderGeometry(2.13,2.13,3.66,4,140)|float h=floor(y*5.)*.19+t*.38;p.xz=mat2(cos(h),sin(h),-sin(h),cos(h))*p.xz;|fract(y*2.5+.17*x)|6
Magma lens|Planet fragment|a volcanic sphere opened by narrow orange cracks|Crack the shell with a thresholded three-dimensional interference pattern. Lift its crust into uneven scales.|0512|new T.IcosahedronGeometry(2.21,21)|p*=1.+.049*sin(6.*x+t)*sin(5.*z+8.*y);|exp(-4.3*abs(sin(6.*x)+sin(y*4.+2.*z)+cos(7.*z)))|1
Meteor lens|Basalt inclusion|a stone lens with a deep circular depression|Push the center of a disc inward then wrap its edges with a fine radial grain.|0214|new T.SphereGeometry(2.29,96,64)|p.xz*=1.+.073*sin(7.*a+t);p.y=.25*y-.61*cos(2.*r);|.5+.5*sin(24.*r+.78*sin(6.*a)+3.*y)|9
"""
for i,row in enumerate(minerals.strip().splitlines()):mineral(i+163,row)

