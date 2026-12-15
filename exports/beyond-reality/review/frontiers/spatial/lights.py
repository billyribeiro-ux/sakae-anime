from surface import *
def light(n,line):
 if not choice(0,n):return
 name,tag,desc,note,pal,amount,formula,dye,view,l=line.split('|')
 bg,a,b=[palette(n)[int(k)] for k in pal]
 if n in [138,139,149]:formula=re.sub(r"\bd\b","span",formula)
 setup=f"""const count={amount},resolution=172;
    const coordinates=new Float32Array(resolution*count*6);
    for(let j=0;j<count;j++){{
      const w=rand();
      for(let i=0;i<resolution;i++)coordinates.set([i/resolution,j/count,w,(i+1)/resolution,j/count,w],6*(resolution*j+i));
    }}
    const wire=new T.BufferGeometry();
    wire.setAttribute('position',new T.BufferAttribute(coordinates,3));
    const signals={{time:{{value:0}},gain:{{value:0}},aim:{{value:pen}},tint:{{value:new T.Color(0x{a})}},foil:{{value:new T.Color(0x{b})}}}};
    const neon=new T.ShaderMaterial({{
      transparent:true,blending:T.{'Additive' if style(n) in [0,3,5,7,9] else 'Normal'}Blending,depthWrite:false,uniforms:signals,
      vertexShader:`
        uniform vec2 aim;
        uniform float time,gain;
        uniform vec3 tint,foil;
        varying vec3 hue;
        varying float power;
        void main(){{
          float u=position.x,v=position.y,w=position.z,t=time,k=gain;
          float a=6.283185*u,b=6.283185*v;
          {formula}
          vec3 p=vec3(x,y,z);
          vec2 d=p.xy-aim*4.;
          p.z+=(.68+k)*exp(-dot(d,d));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          hue=mix(tint,foil,clamp({dye},0.,1.));
          power=.54+.31*cos(9.*u+t*1.77+6.*v);
        }}`,
      fragmentShader:`
        varying vec3 hue;
        varying float power;
        void main(){{
          gl_FragColor=vec4(hue,power);
          #include <colorspace_fragment>
        }}`
    }});
    const installation=new T.LineSegments(wire,neon);
    installation.frustumCulled=false;world.add(installation);"""
 scene(5,n,name,tag,desc,note+" Offset a bank of independent luminous strands in the vertex shader, bowing the local depth near the cursor.",bg,setup,"signals.gain.value=q;signals.time.value=t;","wire.dispose();neon.dispose();",'Depth','.29*sin(t*.37)+pen.x'+('+2*q' if deptof(n)==8 else ''),view+'+.47*pen.y','9.27',int(l))
data="""
Bent ray|Red optics|a sheet of red laser lines refracted through a triangular aperture|Split the projected line slope at a narrow crossing plane.|012|173|float x=5.7*(u-.5),y=(v-.5)*(1.+abs(x)*1.4)+.48*sin(t+4.*u),z=v*2.-1.;|step(.37,u)|.18|6
Arc theatre|Illuminated silk|a copper silk canopy rising from four corners|Bridge opposing corners by a twisted saddle split into fine parallel filaments.|012|219|float x=4.9*(u-.5),z=4.2*(v-.5),y=.37*x*z+.37*sin(5.*x+t)*(1.-z*z*.15);|v|.47|4
Ventana|Gallery light|a luminous wall of pale elliptic arches|Vary arch height from the entry toward the far wall and fade to a warm end point.|021|124|float h=a*.5,r=1.9+.61*cos(2.*b+t),z=4.*(v-.5),x=r*cos(h),y=2.7*sin(h)-1.28;|w|.44|0
Penumbra|Violet spectrum|a bent spectrum of acid and violet rays|Wind parallel curves at a common frequency with a secondary vertical phase offset.|032|182|float x=5.82*(u-.5),y=1.6*sin(a+b*.76+t*.82),z=1.38*cos(a+t*.58)+.5*v;|v|.43|8
Midnight sea|Glow waves|a stack of warm shimmering horizontal waves|Superimpose a slow swell and a fast overtone that falls away at the shoreline.|034|234|float x=5.8*(u-.5),z=4.2*(v-.5),y=.62*sin(a+b+t)+.42*cos(2.*a+z-t)+.16*sin(7.*a+4.*b+t);|.5+.48*y|.56|9
Crown beam|Solar lattice|a silver interwoven crown projected on a circular dais|Turn repeated latitude rings up at five peaks and compress their shared base.|012|158|float r=1.6+.64*v,x=r*cos(a),z=r*sin(a),y=v*(1.8+.89*sin(5.*a+t))-.8;|v|.63|3
Frisson|Optic fan|a rotating cyan and magenta light fan|Open a sinusoidal fan on a diagonal hinge, storing tension in a plume of fluted rays.|012|320|float r=.37+2.6*u,h=b*.56+.41*sin(t)+.77,x=r*cos(h),y=r*sin(h),z=u*sin(9.*b+t);|.5+.5*cos(3.*b)|.18|1
Spectrograph|Light loom|an array of luminous frequency peaks over a slate field|Localize two spectral packets by distance and pass a traveling pulse through the center.|025|196|float x=5.73*(v-.5),g=exp(-pow(abs(x-.96*sin(t)),2.)),y=3.4*u*(g+.12+.39*w)-1.55,z=.81*sin(x+t);|g|.28|11
Meridian|Dawn projection|a miniature sunset reflected in a curved horizon|Chop a sun disc into separated stripes and fold its reflection over a shallow wave.|034|178|float h=v*2.-1.,x=(u*2.-1.)*sqrt(1.-h*h)*2.26,y=2.26*h,z=h>0.?0.:.49*sin(34.*h+x+t);|smoothstep(-.44,.37,h)|.39|13
Cable grove|Warm filaments|a lit forest of pendant looping filaments|Suspend long loops between shifted ceiling points with varying sag under gravity.|051|112|float x=4.65*(v-.5)+.26*cos(a+t),y=2.06-(3.15+w)*sin(3.14159*u),z=cos(3.14159*u)*1.71;|w|.32|10
Laser raft|Interference table|an amber rectangular grid bent around a lens|Interleave two families of straight colored lines over a rising circular perturbation.|032|203|float x=5.*(u-.5),z=5.*(v-.5);if(w>.5){float g=x;x=z;z=g;}float r=length(vec2(x,z)),y=cos(4.*r-t)*exp(-.45*r);|step(.5,w)|.87|2
Oracle gate|Luminous portal|a revolving gallery of silver octagonal openings|Replace circular radius with a faceted polygonal boundary and shear the far frame sideways.|012|123|float h=a+b*.23+.33*t,r=1.9/cos(mod(h,.7854)-.3927),x=r*cos(h)+.38*sin(b),y=r*sin(h),z=4.9*(v-.5);|v|.17|7
Helix loft|Ribbon light|a double ribbon of scarlet and navy optical fibers|Wrap opposite lanes around a vertical cylinder and let the upper and lower ends drift apart.|012|171|float h=2.*a+t+v*.81+step(.5,w)*3.14159,r=1.41+.34*v,x=r*cos(h),y=5.*(u-.5),z=r*sin(h);|step(.5,w)|.39|4
Fountain|Mist studies|a turquoise arch of individual light strands rising from a moving foot|Curve every strand under gravity and index its horizontal endpoint by azimuth.|021|264|float d=(1.91+.87*w)*u,x=d*cos(b),z=d*sin(b),y=12.2*u*(1.-u)-1.66+.36*cos(5.*b+t);|u|.31|0
Vibrato|Light chamber|a warm string instrument of concentric vibrating fibers|Hold both tips in place while the center forms four transverse nodes.|013|176|float x=5.71*(u-.5),d=1.72*sin(a*2.)*sin(t+v*.74),y=d*cos(b),z=d*sin(b);|w|.51|9
Floor nine|Kinetic plane|a luminous checkerboard of cyan steps|Project a matrix of little square outlines and advance a diagonal wave across their heights.|034|196|float h=mod(v*196.,14.),r=.157/max(abs(sin(a)),abs(cos(a))),x=(h-6.5)*.37+r*cos(a),z=(floor(v*14.)-6.5)*.37+r*sin(a),y=.79*cos(x+z+t);|v|.69|6
Copper rain|Fiber array|copper optical fibers cascading around a shadowed cone|Displace a vertical forest radially to make an open bell. Turn its hem with a fast traveling wave.|023|228|float r=.49+1.73*u*u+.18*sin(15.*b+t*2.),x=r*cos(b),z=r*sin(b),y=2.07-4.2*u;|u|.19|12
Quadrille|Dancing paths|a chain of rose and violet Lissajous knots|Lock two loops to different harmonic ratios and offset their phases by strand number.|012|80|float x=2.5*sin(2.*a+t*.67+v*.39),y=1.77*sin(3.*a+.42*v),z=1.1*cos(a+v);|v|.37|5
Wave organ|Sonic field|a fan of gold waveforms radiating from a central slot|Change the pitch of a wave across strands and flare the outer ends like organ pipes.|032|143|float x=(v-.5)*(1.+4.4*u),y=4.63*(u-.5),z=sin(4.*a+b+t)*u*1.37;|.5+.5*sin(3.*b)|.39|11
Straylight|Lens ghost|a skewed pile of liquid spectral circles|Curl nested circles into an offset stack and wobble their common axis with a traveling signal.|031|138|float r=.81+1.07*v,x=r*cos(a)+1.4*(v-.5),y=r*sin(a)+1.4*sin(b+t)*.5,z=2.4*(v-.5);|v|.22|8
Grid fall|Curtain of light|a scarlet curtain of drooping cable loops|Wrap hanging loops along a crossbar and vary the catenary depth in a lateral wave.|024|135|float x=4.72*(v-.5)+.31*sin(a),y=1.57-(1.71+.48*sin(b+t))*(1.-cos(a)),z=1.07*sin(a);|w|.24|2
Beacon rise|Aerial show|a rotating sculpture of bright stacked triangles|Advance the phase of a triangular boundary as a function of height and drift slowly through depth.|032|114|float h=a+b*.24+t*.28,r=1.26/cos(mod(h,2.0944)-1.0472),x=r*cos(h),z=r*sin(h),y=4.08*(v-.5);|v|.59|7
Light spill|Sun showers|a rippling pool of fine amber concentric lines|Spread wave packets from a moving central point and fade the disturbance near the outer edge.|013|197|float r=.07+2.69*v,x=r*cos(a),z=r*sin(a),y=1.49*cos(r*4.-t*2.)*(1.-v)+.31*sin(3.*a+t);|v|.58|3
Garden arc|Canopy path|a sequence of curving leaf-like outlines on a lit walkway|Sweep tall almond outlines along a serpentine axis and fold the tips over the path.|021|112|float x=4.46*(v-.5)+.61*sin(a),y=1.77*cos(a),z=1.4*sin(b+t)+.69*abs(sin(a));|w|.31|10
Ghost stage|Kinetic optics|a hovering enclosure of gold horizontal light bars|Shear alternating horizontal rows around a vertical pole. Extend and retract their ends along the tangent.|032|195|float h=3.*b+t*.61,d=4.79*(u-.5),x=d*cos(h),z=d*sin(h),y=4.12*(v-.5);|v|.27|1
"""
for i,line in enumerate(data.strip().splitlines()):light(i+125,line)

