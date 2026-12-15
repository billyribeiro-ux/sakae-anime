from base import *
# body fragments: geometry, tint, center, scale, rotation
fish="""[orb,0,0,0,0,1,.44,.32],[fin,1,-.55,0,0,.5,.58,.047],[orb,2,.27,.07,.141,.08,.08,.074]"""
ray="""[diamond,0,0,0,0,.82,.21,1.69],[orb,1,-.56,0,0,1.23,.053,.053],[orb,2,.27,0,0,.39,.27,.29]"""
moth="""[orb,2,0,0,0,.88,.16,.15],[orb,0,.08,0,.36,.7,.09,.84],[orb,1,.08,0,-.36,.7,.09,.84]"""
bird="""[fin,0,0,0,0,.97,.27,.25],[diamond,1,-.11,.04,.49,.43,.11,1.14],[diamond,1,-.11,.04,-.49,.43,.11,1.14]"""
jelly="""[orb,0,0,.16,0,.95,.72,.95],[orb,1,0,-.21,0,.26,1.34,.26],[orb,2,.21,-.26,0,.12,1.07,.12],[orb,2,-.21,-.26,0,.12,1.07,.12]"""
bee="""[orb,0,0,0,0,1,.66,.65],[orb,2,.32,0,0,.55,.54,.55],[orb,1,-.14,.33,.23,.62,.12,.53],[orb,1,-.14,.33,-.23,.62,.12,.53]"""
leaf="""[diamond,0,0,0,0,1.34,.68,.24],[orb,1,-.27,0,.09,1.13,.038,.038]"""
shrimp="""[orb,0,0,0,0,.86,.43,.39],[orb,1,-.45,-.14,0,.42,.33,.31],[fin,1,-.56,-.29,0,.46,.33,.14],[orb,2,.24,.09,.16,.12,.11,.08]"""
turtle="""[orb,0,0,0,0,1,.51,.83],[orb,1,.51,.02,0,.36,.32,.29],[orb,2,.13,0,0,.32,.15,1.35],[orb,2,-.29,0,0,.23,.14,.99]"""
beetle="""[orb,0,0,0,0,.92,.56,.71],[orb,1,.41,0,0,.36,.44,.44],[orb,2,0,.22,0,.78,.14,.081]"""
species=[fish,ray,moth,bird,jelly,bee,leaf,shrimp,turtle,beetle]
def flock(n,row):
 name,label,desc,note,pal,animal,pop,size,path,angle,l=row.split('|')
 bg,a,b,c=pal.split()
 animal=int(animal)
 setup=f"""const total={pop},dummy=new T.Object3D(),joint=new T.Object3D();
    const orb=new T.SphereGeometry(.5,10,7),fin=new T.ConeGeometry(.5,1,5).rotateZ(-PI/2),diamond=new T.OctahedronGeometry(.57);
    const pieces:[T.BufferGeometry,number,number,number,number,number,number,number][]=[
      {species[animal]}
    ];
    const flock=pieces.map(([shape,i])=>{{
      const coat=new T.MeshStandardMaterial({{color:[0x{a},0x{b},0x{c}][i],roughness:.46,metalness:.16}});
      const group=new T.InstancedMesh(shape,coat,total);
      group.frustumCulled=false;world.add(group);return group
    }});
    const data=Array.from({{length:total}},()=>[rand(),rand(),rand()]);
    const key=new T.DirectionalLight(0xfff5dc,3.14);key.position.set(-3,5,4);
    world.add(key,new T.HemisphereLight(0xeef3ff,0x716579,1.93));
    world.fog=new T.FogExp2(0x{bg},.043);"""
 flap={1:'j===0?.19*sin(phase):0',2:'j>0?Math.sign(z)*sin(phase)*.87:0',3:'j>0?Math.sign(z)*sin(phase)*.65:0',5:'j>1?Math.sign(z)*sin(phase*2)*.76:0',8:'j>1?.27*sin(phase):0'}.get(animal,'0')
 tail='j===1?.52*sin(phase):0' if animal in (0,7) else '0'
 move=f"""for(let i=0;i<total;i++){{
        const [u,v,w]=data[i],f=i/total,a=u*turn,b=v*turn,phase=t*5.1+i*2.3;
        {path}
        dummy.position.set(X,Y,Z);
        dummy.scale.setScalar(({size})*(.66+.42*w));
        dummy.rotation.set(.11*sin(phase),yaw,pitch);dummy.updateMatrix();
        pieces.forEach(([,color,x,y,z,l,h,d],j)=>{{
          joint.position.set(x,y,z);
          joint.rotation.set({flap},{tail},0);
          joint.scale.set(l,h,d);joint.updateMatrix();
          flock[j].setMatrixAt(i,joint.matrix.premultiply(dummy.matrix));
        }});
      }}
      for(const mesh of flock)mesh.instanceMatrix.needsUpdate=true;"""
 scene(4,n,name,label,desc,note+" Batch matching body parts into independent instance buffers and update their local transforms around each root.",bg,setup,move,"for(const mesh of flock){mesh.dispose();mesh.material.dispose()}orb.dispose();fin.dispose();diamond.dispose();",'Orbit','.23*sin(t*.51)+q*2.37+pen.x',angle+'+.53*pen.y','9.08',int(l))
rows="""
Sardine run|Bait ball|a dense silver school coiling around a bright circular opening|Layer the outer fish into a compact vortex and align each nose with its tangent.|0a2432 b5d5de e8bc71 102537|0|560|.327|const h=a+t*.49,r=1.16+1.51*v,X=r*cos(h),Y=r*sin(h),Z=(w-.5)*1.84,yaw=.19*cos(b),pitch=h+PI/2;|.23|1
Honey run|Orchard flight|a line of tiny golden bees following a loose figure eight|Advance each bee along a sinusoidal crossing and stagger its wing beat.|ffeeb4 f79913 fffdf5 1e1c28|5|98|.43|const h=a+t*.44,X=2.34*cos(h),Y=1.41*sin(2*h)+.5*v,Z=1.57*sin(h)+w-.5,yaw=-h-1.57,pitch=cos(2*h);|.34|11
Sienna|Maple cloud|a cascade of terracotta leaves on paper|Drop leaves at a shared velocity with independent flutter, yaw and curl.|f5e5cb c84420 ffc95c 333333|6|149|.42|const X=4.9*(u-.5)+.43*sin(t+a),Y=5.83*(.5-(v+.12*t)%1),Z=3*(w-.5),yaw=b+t*.76,pitch=a+sin(t+b);|.05|4
Manta noir|Deep wing|a diagonal fleet of lime and violet manta rays|Advance loose rows of gliding rays across a rolling underwater swell.|1a102a 9160fc ddff5a f8dbea|1|52|.89|const X=7*((u+t*.084)%1-.5),Z=4.6*(v-.5),Y=.7*sin(X+Z+t)+w-.4,yaw=.3,pitch=.36*cos(t+X);|.79|8
Moon bells|Pelagic drift|a luminous column of floating blue bell jellies|Launch each bell vertically through a stream whose width swells toward the surface.|d9e2ff 697dd6 d2707c 394873|4|75|.59|const Y=5.9*((u+t*.074)%1-.5),r=.89+.45*Y+.45*w,X=r*cos(b)+.37*sin(t+Y),Z=r*sin(b),yaw=b,pitch=.27*sin(phase*.41);|.09|0
Canopy|Monarch passage|a wave of luminous amber moths over a pine-green field|Place wide paired wings around a spindle and lead one loose wave from low to high.|0c2425 fda83e d64c18 141a1c|2|125|.52|const X=6*((u+.13*t)%1-.5),Y=1.19*sin(X*.87+t*.71)+1.52*(v-.5),Z=3*(w-.5),yaw=.49*sin(b+t),pitch=.54*cos(X+t);|.69|2
Tern|Coastal migration|a precise white and navy flying wedge|Sweep both sides of a formation back from the leading tern and lag wingbeats by rank.|d6e7ed 072d4a fffffd e17533|3|29|.59|const h=(i+1)>>1,X=2.6-.36*h,Y=.34*sin(h*.51+t)+.14*v,Z=(i%2?1:-1)*.25*h,yaw=.13*sin(t),pitch=.11*sin(phase);|.84|10
Reef drift|Coral inlet|a floating cloud of bright coral shrimp above a dark reef|Pack the shrimp on a tapering helix and curl their tails in independent phases.|0b262c ff9859 d7452c 192529|7|170|.46|const h=f*31+t*.6,r=1.61+.61*cos(h*3),X=r*cos(h)+v-.5,Y=4.92*(f-.5),Z=r*sin(h)+w-.5,yaw=-h-1.57,pitch=.27;|.35|7
Shell cove|Hatchlings|a procession of blue sea turtles paddling toward open water|Thread paired flipper beats along an undulating current viewed from above.|bce3ed 0a8379 145491 367d6f|8|44|.78|const X=6*((u+.081*t)%1-.5),Z=3*(v-.5)+sin(1.8*X+t),Y=1.73*(w-.5),yaw=-.66*cos(X*1.8+t),pitch=.18*sin(phase);|1.08|6
Fluor|Firefly vessel|electric pink beetles rolling around an invisible luminous vessel|Distribute beetles along height bands on a flared revolving vase.|150c2c e62f96 36eecd ffd95f|9|371|.34|const h=a+.5*t,Y=4.51*(v-.5),r=1.37+.53*cos(Y*1.84+.62),X=r*cos(h),Z=r*sin(h),yaw=-h-PI/2,pitch=.2*sin(b);|.41|3
Ibis|Bird veil|a sunset curtain of distant orange birds|Form a flock along a moving horizon with displaced depth layers and banking wings.|30172a f7df9a e37234 edb940|3|391|.29|const X=7.1*((u+t*.077)%1-.5),Y=1.17*cos(.94*X+t)+1.7*(v-.5),Z=(w-.5)*4.42,yaw=.34*cos(b),pitch=-.5*sin(X+t);|.58|5
Kohaku|Pond dance|two clusters of koi circling an ivory pool in opposite directions|Reverse the direction of alternate koi and shift the focal center toward their respective ponds.|fff3d8 e93418 1b2037 131329|0|47|.69|const j=i%2?1:-1,h=a+j*t*.51,r=.71+.7*v,X=r*cos(h)+1.29*j,Y=r*sin(h)+.55*j,Z=w-.5,yaw=.12*sin(a),pitch=h+j*PI/2;|.08|9
Vine line|Canopy chain|a twisting leaf garland ascending through space|Alternate leaf direction along a helical vine, letting each pair fan away from the same node.|ebddbd 42784d c48825 493324|6|70|.62|const h=f*turn*3,Y=5*(f-.5),X=1.09*cos(h+t*.46)+(i%2?1:-1)*.37,Z=1.34*sin(h+t*.46),yaw=h,pitch=i%2?.67:-.67;|.22|13
Tidal pulse|Manta bloom|an expanding fluorescent radial bloom of stingrays|Release angular spokes of rays from a common origin and renew their radius continuously.|210832 ec4a3f 7b41e3 fbe74a|1|93|.52|const h=i%15*turn/15+.31*t,r=.52+2.26*((v+t*.18)%1),X=r*cos(h),Y=.53*sin(t*2+r),Z=r*sin(h),yaw=-h,pitch=.12;|1.21|12
Forage|Lantern bugs|bands of scarlet beetles following a blue trail|Preserve lane separation while shooting the tiny insects around a steep switchback.|e0def4 b12238 24154a ffad43|9|130|.43|const h=5.4*((u+.11*t)%1-.5),X=h,Y=1.28*sin(h*1.94)+.39*(i%3-1),Z=(w-.5)*.98,yaw=.19,pitch=Math.atan(2.4*cos(h*1.94));|.07|11
Sea bloom|Aurelia|a huge green sphere made of translucent-looking young jellyfish|Seed the sphere uniformly in vertical position, rotating the bells with the tide.|102422 55b69b c6dc55 f6b757|4|286|.37|const h=a+.29*t,Y=4.39*(v-.5),r=sqrt(5-Y*Y),X=r*sin(h),Z=r*cos(h),yaw=h,pitch=.45*sin(t+a);|.31|4
Skippers|Paper wings|a nearly flat array of red paper butterflies opening in sequence|Lay the butterflies in staggered rows and propagate a banked flight wave from corner to corner.|f7ead3 e44120 e8a134 152437|2|45|.62|const X=(i%9-4)*.62,Z=(Math.floor(i/9)-2)*1.08,Y=.66*sin(t*2+X+Z),yaw=.16*sin(t+f*6),pitch=.21*cos(X+t);|1.18|2
Eelgrass|Current marker|a braid of gold and blue fish splitting at a reef|Send a school along three paths split by the current and merge the branches again beyond the frame.|092c31 56c4bb f4ae26 281234|0|235|.36|const X=6*((u+.15*t)%1-.5),Y=(i%3-1)*1.86*cos(.64*X)+v-.5,Z=2*sin(t+.74*X)+w,yaw=-.62*cos(X+t),pitch=-.91*(i%3-1)*sin(.64*X);|.19|1
Flatland|Delta flight|a spiral formation of copper and ivory birds spiraling upward|Lead widely spaced bird pairs up a climbing circular path and follow from an oblique angle.|9bc2da f3832d fffcea ebc89d|3|60|.54|const h=t*.53+f*12.56,X=2*cos(h),Y=f*4.3-2+v*.36,Z=2*sin(h),yaw=-h-1.57,pitch=.21;|.51|0
Citron|Bee planet|a glowing yellow hive of bees throwing off a spiral arm|Set most of the hive on a narrow torus and peel the final ranks away into a high spiral.|200c36 fbd92f ff7aa6 461757|5|134|.45|const h=t*.71+a,r=1.61+.43*sin(b),X=r*cos(h),Y=.47*cos(b)+pow(f,8)*2.4-.52,Z=r*sin(h),yaw=-h-1.57,pitch=.3*cos(b);|.32|8
Harvest|Autumn gyre|a giant copper leaf tornado in dark plum air|Increase the orbit radius with height and drive individual leaves along a turbulent outward ribbon.|201727 de7636 f0e0a3 ffd18b|6|302|.39|const h=a+t*(1+u),r=.42+1.9*v,X=r*cos(h)+w-.5,Y=4.51*(v-.5),Z=r*sin(h),yaw=-h,pitch=sin(a+t);|.27|10
Pelican|Flying arch|a soaring arc of dark red birds on a golden evening|Stagger birds along a high parabolic arch with a slow crest of motion traveling overhead.|f9dea2 331832 df391c 123438|3|118|.35|const X=5.4*(u-.5),Y=1.59-.46*X*X+.66*(v-.5)+.35*sin(X+t),Z=2.1*(w-.5),yaw=.31,pitch=Math.atan(-X);|.42|6
Terrapins|River delta|a family of olive turtles drifting apart at a fork in the delta|Fan two flat groups from a narrow river mouth with independent paddle cycles.|e0d6b8 8a5a29 3e562f 466e54|8|38|.71|const X=5.55*((u+.09*t)%1-.5),Y=v-.5,Z=(i%2?1:-1)*(.53+2.11*(X+2.77)/5.54)+w-.5,yaw=i%2?-.49:.49,pitch=.13;|.91|9
Flight map|Night crossing|a spectral torus of purple butterflies around an open eye|Drive butterflies outward in inclined elliptical lanes and stagger the wing pulses.|130e25 9a45fc f63d9b e7ff74|2|116|.48|const h=a+t*.34,r=2.12+.55*sin(b),X=r*cos(h),Y=1.41*sin(3*h),Z=r*sin(h),yaw=-h-1.57,pitch=.51*cos(3*h);|.81|7
Kelp rose|Silver tide|a star-shaped school of blue anchovies|Set a five-lobed radial boundary for a dense current and align individual fish around the star.|d9edfb 165399 41a7aa 062339|0|291|.33|const h=a+t*.37,r=1.71+.6*cos(h*5-t)+.55*w,X=r*cos(h),Y=r*sin(h),Z=v-.5,yaw=.14,pitch=h+1.571;|.14|3
"""
for i,row in enumerate(rows.strip().splitlines()):flock(i,row)

