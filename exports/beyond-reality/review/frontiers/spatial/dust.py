from base import *
def points(i,row):
 name,tag,desc,note,pal,shape,col,anim,angle,l=row.split('|')
 bg,a,b=pal.split()
 setting=f"""const count=28700;
    const coords=new Float32Array(3*count),tints=new Float32Array(3*count);
    const warm=new T.Color(0x{a}),cool=new T.Color(0x{b});
    for(let i=0;i<count;i++){{
      const u=rand(),v=rand(),w=rand(),f=i/count,a=u*turn,b=v*turn,j=(rand()+rand()-1)*.12;
      {shape}
      coords.set([x,y,z],i*3);
      warm.clone().lerp(cool,Math.min(1,{col})).toArray(tints,3*i);
    }}
    const cloud=new T.BufferGeometry();
    cloud.setAttribute('position',new T.BufferAttribute(coords,3));
    cloud.setAttribute('color',new T.BufferAttribute(tints,3));
    const pixels=new Uint8Array(16*16*4);
    for(let i=0;i<256;i++){{
      const d=Math.hypot(i%16-7.5,(i>>4)-7.5)/8;
      pixels.set([255,255,255,255*pow(max(0,1-d),1.21)],i*4);
    }}
    const star=new T.DataTexture(pixels,16,16);star.magFilter=T.LinearFilter;star.needsUpdate=true;
    const dust=new T.PointsMaterial({{map:star,size:.082,vertexColors:true,transparent:true,opacity:.84,depthWrite:false,blending:T.{'Additive' if i%10 in [0,3,5,7,9] else 'Normal'}Blending}});
    const model=new T.Points(cloud,dust);world.add(model);"""
 scene(5,i+25,name,tag,desc,note+" Populate a seeded buffer and attenuate individual stars with a radial opacity texture.",bg,setting,anim,"star.dispose();cloud.dispose();dust.dispose();",'Precess','.18*sin(t*.43)+q*2.34+pen.x',angle+'+.61*pen.y','8.8',int(l))
rows="""
Helion|Galactic arms|a luminous triple spiral of teal and amber stars|Curl the arms by radius and bias the star density toward a hot core.|081b20 d88431 3dd4ae|const r=2.77*u,h=r*1.94+i%3*turn/3+j*(.44+r*.78),x=r*cos(h),y=.34*j+j*(2.73-r),z=r*sin(h);|u|model.rotation.y=t*.23;model.rotation.z=.31;|.64|1
Transit|Solar sail|a scarlet star sail on a pale sky|Stretch a two-lobed sail between opposite corners and lower its central seam.|fff2da cf1308 262648|const x=4.2*(u-.5),z=3.98*(v-.5),y=x*z*.46+j;|v>.53?.11:.88|model.rotation.y=t*.28;|.33|4
Satella|Ring planet|an ochre star globe encircled by a pale blue ring|Distribute the globe uniformly in latitude and scatter an oblique ring in three narrow bands.|ebdfc6 b1421d 014a65|const ring=i%3!==1,r=ring?1.91+.26*(i%4)+.087*w:1.53*sqrt(1-pow(v*2-1,2)),x=r*cos(a),y=ring?.21*j:1.53*(v*2-1),z=r*sin(a);|ring?.86:.09|model.rotation.z=.37*sin(t*.8);model.rotation.y=t*.33;|.27|11
Night pulse|Radio source|a twin jet pulsar condensing from ultraviolet grains|Accelerate the particles out of a central throat. Curl both jets around a narrow magnetic field.|110c29 4523cb fd4abd|const y=(u-.5)*5,r=.21+.84*w*abs(y),h=b+4*y,x=r*sin(h)+j,z=r*cos(h)+j;|abs(y)*.38|model.rotation.set(.11,t*.38,-.53);|.22|8
Orbis|Equatorial lens|a hollow ice-blue orbital shell cut into longitude ribbons|Mask the latitudes in narrow bands and turn them about the equatorial axis.|e6e5ff 142464 0295ca|const h=PI*(v-.5),r=2.32*cos(h),m=(i%28+.28*w)*turn/28,x=r*cos(m),y=2.32*sin(h),z=r*sin(m);|.5+.47*cos(h*6)|model.rotation.set(.63,.44*t,.41);|.23|7
Core burn|Plasma ring|a luminous stellar torus with a bright interior filament|Sweep a toroidal cross section through dense radial clumps and offset its central filament.|1e0d18 f2420d f8b036|const d=pow(w,3)*.78,r=1.94+d*cos(b),x=r*cos(a),z=r*sin(a),y=d*sin(b)+.17*cos(5*a);|w|model.rotation.z=.42*sin(t*.65);model.rotation.y=t*.26;|.69|12
Libration|Binary orbit|two opposing stellar condensations connected by a twisting bridge|Use a pair of offset ellipsoids and a small fraction of bridge stars stretched between them.|fff3d7 d7291e 162e44|const k=i%2?1:-1,r=i%6>1?pow(w,.61):.21,x=i%6>1?k*1.21+cos(b)*r:(u-.5)*2.64,y=sin(b)*r*cos(a)+.38*sin(2*x),z=sin(b)*r*sin(a)+j;|x>0?.08:.91|model.rotation.set(t*.2,.39*sin(t*.64),.33*cos(t*.8));|.14|2
Fold space|Gravity well|a turquoise lattice falling into a dark throat|Slide a regularly sampled spherical grid onto a logarithmic well and allow its edges to fray.|071b20 279779 92da98|const r=.23+2.48*u,m=i%2?a:turn/64*(i%127),x=r*cos(m),z=r*sin(m),y=.39-1.05/(r+.13)+j*.32;|.5+.44*cos(59*r)|model.rotation.set(.15,t*.24,-.25);|.47|0
Knot eight|Particle braid|a cobalt figure-eight knot traced in enamel dust|Run the centerline through a double harmonic, then wind local particles around its tangent.|dbe9f0 0f48ad ef440a|const r=1.64+.67*cos(3*a)+.17*cos(b),x=r*cos(2*a)+j,y=r*sin(2*a)+j,z=sin(3*a)+.17*sin(b);|.5+.5*sin(3*a)|model.rotation.set(.47*sin(t*.54),t*.18,t*.21);|.09|9
Vapor trail|Perihelion|a gold comet stretching into a weightless pink tail|Disperse the particles more widely as they trail away from the dense head of the comet.|190d33 ed9c43 b022af|const d=pow(u,2.45),r=.31*w+1.3*d*v,x=1.82-4.45*d+r*cos(b),y=r*sin(a)+.42*sin(5*d),z=r*cos(a);|u|model.rotation.set(t*.68,.21,.53);|.26|6
Eventide|Twilight arc|an eclipsed red giant with a thin solar corona|Bias particles toward the limb, leaving a black center. Extend rare filaments into the scattered corona.|130e18 f34318 feac30|const r=1.62+pow(v,5)*1.13*w+j,x=r*sin(a),y=r*cos(a),z=.38*j+.21*sin(a*21)*v;|v*.72|model.rotation.z=t*.31;model.rotation.y=.33*sin(t);|.21|3
Tesseract|Dust geometry|a blue cube of starlight with an inner red cube|Select edges from three orthogonal axis families and split them between two nested frames.|fff3e3 203ccc e83115|const m=i%3,n=i%7<2?.7:1.67,c=(u-.5)*2*n,d=(v>.5?n:-n)+j,e=(w>.5?n:-n)+.41*j,x=m===0?c:d,y=m===1?c:e,z=m===2?c:m===1?e:d;|n<1?.98:.02|model.rotation.set(.55,t*.44,.28);|.11|10
Lumen tide|Dust valleys|a copper sea of star grains swept into a rolling wave|Sweep alternating ribbons from a slowly varying field and let the viewer examine their edge-on profile.|ede7db 7f3421 157776|const x=5.1*(u-.5),z=3.9*((i%113)/112-.5),y=.68*sin(x*2+z*1.68)+.25*sin(x*3-z*2)+.16*j;|.5+.42*sin(x+z)|model.rotation.y=.45*sin(t*.74);model.rotation.z=.18;|.41|13
Reflector|Polar aurora|a spectral veil of violet and acid green particles|Lift a rippled curtain from a looping path with sharply separated luminous columns.|120e24 4818bb aae437|const m=(i%151)*turn/151,x=1.97*cos(m)+j,y=(v-.5)*2.6+.53*sin(m*5),z=1.33*sin(m)+.62*cos(3*m)+j;|pow(v,3)|model.rotation.y=t*.37;model.rotation.x=.21*cos(t*.68);|.39|5
Pinwheel|Dwarf nursery|a six-lobed flower of mauve and copper stardust|Wind each petal toward its neighbor and collect blue grains along the central crease.|edebfa 442289 c66331|const r=2.57*sin(PI*v),h=i%6*PI/3+.41*cos(PI*v)+.24*v+j,x=r*cos(h),y=r*sin(h),z=.78*sin(b)*v;|.5+.45*cos(6*h)|model.rotation.z=.27*t;model.rotation.x=.24;|.26|4
"""
for i,row in enumerate(rows.strip().splitlines()):points(i,row)

