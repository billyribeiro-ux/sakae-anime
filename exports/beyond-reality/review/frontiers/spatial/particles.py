from base import *
def spray(n,row):
 name,tag,desc,note,pal,shape,color,angle,l=row.split('|')
 bg,a,b=pal.split()
 code=f"""const total=34360;
    const xyz=new Float32Array(total*3);
    for(let i=0;i<total;i++)xyz.set([rand(),rand(),rand()],i*3);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(xyz,3));
    const signals={{time:{{value:0}},dial:{{value:0}},size:{{value:1}},first:{{value:new T.Color(0x{a})}},last:{{value:new T.Color(0x{b})}}}};
    const material=new T.ShaderMaterial({{
      transparent:true,depthWrite:false,blending:T.{'Additive' if n%10 in [0,3,5,7,9] else 'Normal'}Blending,uniforms:signals,
      vertexShader:`
        uniform float time,dial,size;
        uniform vec3 first,last;
        varying vec3 dye;
        void main(){{
          float u=position.x,v=position.y,w=position.z,t=time,k=dial;
          float a=6.283185*u,b=6.283185*v,j=float(gl_VertexID);
          {shape}
          vec4 eye=modelViewMatrix*vec4(x,y,z,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(size*(.04+.074*w*w)/max(1.,-eye.z),1.4,12.);
          dye=mix(first,last,clamp({color},0.,1.));
        }}`,
      fragmentShader:`
        varying vec3 dye;
        void main(){{
          float d=length(gl_PointCoord-.5);
          gl_FragColor=vec4(dye,.82*(1.-smoothstep(.0,.49,d)));
          #include <colorspace_fragment>
        }}`
    }});
    const stars=new T.Points(geometry,material);stars.frustumCulled=false;world.add(stars);"""
 scene(5,n,name,tag,desc,note+" Animate seeded star positions in the vertex shader and soften their projected discs.",bg,code,"signals.time.value=t;signals.dial.value=q;signals.size.value=min(node.width,node.height);","geometry.dispose();material.dispose();",'Phase','.29*sin(.44*t)+pen.x+q*.5',angle+'+.61*pen.y','8.75',int(l))
if __name__=='__main__':
 rows="""
Kepler|Swarm engine|a cluster of luminous orbital bands tracing a solar system|Precess discrete ellipses around a shared central star.|181223 fa9744 7d438c|float m=mod(j,12.),r=.28+.21*m,h=a+t/(r+.2),g=.24*m+k+sin(t*.2);float x=r*cos(h),y=r*sin(h)*sin(g),z=r*sin(h)*cos(g)+.029*w;|m*.082|.47|1
Quanta|Cascade|a geometric red particle waterfall threaded through a black wave|Offset each cascading column by its own wrap phase and draw a harmonic shelf near the foot.|fff4d7 df3b14 171323|float y=5.*fract(u+.24*t)-2.5,x=4.*(v-.5),z=.61*sin(x*3.+t+k*4.)+.4*cos(3.*y+x)+.2*w;x+=.41*cos(2.*y+t);|step(.0,y+.55*sin(5.*x+t))|.26|6
Fossil sky|Cosmic shell|a curving nautilus of russet debris|Advance a logarithmic spiral and thicken its tube in proportion to shell growth.|f2e0cd 733a28 d08329|float m=17.*u+t*.26,r=2.2*exp(-2.7*u),g=r*.33*w;float x=(r+g*cos(b))*cos(m),y=(r+g*cos(b))*sin(m),z=g*sin(b)+u*(1.3+k)-.61;|w|.35|3
Pulsar X|Waveform|a green shock wave breaking into violet grains|Propagate a sharply localized Gaussian pulse through a wide fan of phase-offset strings.|160c25 7221cf a6f24c|float x=5.35*(u-.5),z=2.*(v-.5);float h=x+1.37*sin(.72*t+z);float y=1.83*sin(9.*h+2.*z)*exp(-h*h*(1.2+k))+.39*z+.32*w;|smoothstep(.21,1.51,abs(y))|.14|8
Twin nova|Dust burst|two colliding blue and saffron waves of solar wind|Send expanding fronts from opposite poles and warp their intersection into a moving lens.|e6edff 184ca2 d48211|float s=sign(v-.5),r=fract(w+.14*t),h=r*1.86,y=h*cos(a),z=h*sin(a);float x=s*(1.4-r*(1.15+k)+.36*sin(5.*r+v));|step(.0,s)|.29|13
Cinder jet|Stellar nursery|a rising ember plume of coral sparks|Wrap the vertical phase and curl its radius around a narrowing central current.|140d17 b42b16 ffd363|float g=fract(u+.13*t),y=5.*g-2.5,r=w*(.15+g*1.66),h=b+4.*g+t;float x=r*cos(h)+.42*sin(6.*g+t),z=r*sin(h)+.67*sin(8.*g+k*3.);|1.-g|.21|0
Eon|Roche limit|a ring of cyan star islands circling a warm nucleus|Form discrete satellites by quantizing orbital angle and give their dust a smaller secondary orbit.|f4ebd9 0c5e76 f54c12|float m=mod(j,9.),h=m*.785398+t*.33,r=m<.5?0.:1.97,d=(m<.5?.84:.36)*w;float x=r*cos(h)+d*cos(a),y=r*sin(h)+d*sin(a)*cos(b),z=d*sin(a)*sin(b)+.54*sin(2.*h+k);|step(m,.5)|.47|11
Nova net|Folded continuum|a breathing sea-green wire globe with luminous latitude seams|Undulate the spherical radius along longitude while each band drifts toward the poles.|09252b 197e76 fbd079|float m=mod(j,45.),h=(m-22.)*.069,r=2.+.28*cos(a*7.+t+6.*h)+.23*sin(7.*h+k*5.);float x=r*cos(h)*cos(a),y=r*sin(h),z=r*cos(h)*sin(a);|.5+.5*sin(m*.31+t)|.33|4
Ion storm|Magnetic field|a cobalt and amber arch of charged grains|Bridge two poles with looped semiellipses and vary the field-line height over time.|dce8f6 1a3f82 ef511a|float h=fract(u+t*.13)*3.14159,r=1.25+1.26*v;float x=r*cos(h),y=(r+.62*k)*sin(h)-1.08,z=(w-.5)*sin(h)*2.+.31*cos(9.*h+t);|step(.74,v)|.64|9
Chromosphere|Cold flame|a brilliant pink star torn into luminous radial streams|Quantize direction into angular bins and taper the density toward each ray tip.|0b0b26 6436ea ff367e|float h=floor(u*96.)*.0654498+.017*w+t*.23,r=pow(v,.64)*(2.22+.58*sin(h*12.-t));float x=r*cos(h),y=r*sin(h),z=(w-.5)*r*.44+sin(4.*h+t)*k;|1.-v|.13|12
"""
 for i,row in enumerate(rows.strip().splitlines()):spray(i+40,row)

