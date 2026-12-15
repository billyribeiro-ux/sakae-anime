from surface import *
def textile(n,row):
 if not choice(4,n):return
 name,label,desc,note,pattern,cut,angle,l=row.split('|')
 bg,*pigment=palette(n)
 setup=f"""const colors=[{','.join('0x'+k for k in pigment)}].map(h=>new T.Color(h).convertLinearToSRGB());
    const raw=new Uint8Array(256*256*4);
    for(let i=0;i<65536;i++){{
      const x=(i%256)/256,y=Math.floor(i/256)/256,a=turn*x,b=turn*y;
      const h={pattern};
      const c=colors[h],f=224+17*sin((x+y)*turn*85)+13*rand();
      raw.set([c.r*f,c.g*f,c.b*f,255],4*i);
    }}
    const skin=new T.DataTexture(raw,256,256);
    skin.wrapS=skin.wrapT=T.RepeatWrapping;
    skin.magFilter=skin.minFilter=T.LinearFilter;
    skin.colorSpace=T.SRGBColorSpace;skin.needsUpdate=true;
    const fabric=new T.PlaneGeometry(1,1,102,69),p=fabric.attributes.position;
    const mat=new T.MeshStandardMaterial({{map:skin,side:T.DoubleSide,roughness:.55,metalness:.09}});
    const sample=new T.Mesh(fabric,mat);
    const key=new T.DirectionalLight(0xfff1da,3.51);
    key.position.set(-4,5,4);
    world.add(sample,key,new T.HemisphereLight(0xf6fdff,0x978075,1.54));"""
 move=f"""for(let i=0;i<p.count;i++){{
        const u=i%103/102,v=Math.floor(i/103)/69,x=u-.5,y=.5-v,a=turn*u,b=turn*v;
        {cut}
        p.setXYZ(i,X,Y,Z);
      }}
      p.needsUpdate=true;fabric.computeVertexNormals();"""
 scene(4,n,name,label,desc,note+" Weave a repeat into a typed color buffer and recompute cloth normals after deforming each row.",bg,setup,move,"skin.dispose();mat.dispose();fabric.dispose();",'Turn','.31*sin(t*.47)+pen.x+q*2.5',angle+'+.47*pen.y','9.68',int(l))
data="""
Quilted air|Patch cloth|a puffed quilt in alternating pinwheel blocks|Inflate every block separately while keeping the common stitched borders anchored.|(Math.floor(x*6)+Math.floor(y*6))%2?(x*6%1>y*6%1?1:3):0|const X=4.87*x,Y=4.81*y,Z=.45*abs(sin(a*3)*sin(b*3))+.37*cos(a+t);|.27|11
Rill|River scarf|a long indigo scarf woven with rippling lines|Send a curved hem along a horizontal wave and fold the upper edge over its neighbor.|sin(13*b+2*cos(4*a))>.52?3:1|const X=5.58*x,Y=2.35*y+.61*sin(a+t),Z=.76*cos(a+t)+.23*cos(3*b+a);|.35|9
Cabaret|Fan pleats|an open fan covered in rays and alternating chevrons|Flute a polar sheet along its radiating creases and vary the opening angle under the moving light.|sin(a*18+cos(b*4))>.11?0:2|const h=x*(2.63+.41*cos(t)),r=1+v*1.93,X=r*sin(h),Y=r*cos(h)-1.32,Z=.11*r*sin(a*23);|.14|4
Pavilion|Woven tent|an open striped canopy swinging over an empty stage|Offset the lower rim of a conical sheet by a traveling wind and hang a scalloped fringe from its edge.|cos(a*15)>0?0:3|const r=.36+2.02*v,X=r*cos(a)+.19*sin(t)*v,Y=1.6-v*3.3+.21*v*cos(a*15),Z=r*sin(a);|.13|1
Spiral silk|Wrapped drape|a floating three-turn spiral with a contrasting silk border|Map the long strand around a vertical spiral while rolling both selvages slightly inward.|min(y,1-y)<.09?2:sin(a*31)>0?1:0|const h=a*3+.31*t,r=1.47+.18*cos(b),X=r*cos(h),Y=4.16*x+1.38*y,Z=r*sin(h);|.29|0
Reed|Twill sail|a triangular sail bearing crosshatched stripes|Lock the narrow tip and let the outer seam billow along a moving diagonal.|(x*19+y*14)%1>.61?4:2|const X=x*v*5.21,Y=y*4.31,Z=v*.79*sin(a+t+b*.4);|.32|12
Prism knit|Tubular sample|a long knitted sock of changing diamond scales|Vary the tubular radius using a central constriction and tip the foot away from the vertical spine.|sin(9*a)*cos(11*b)>.22?3:1|const r=.81+.28*cos(b+t*.67),X=r*sin(a)+1.21*pow(v,6)-.42,Y=y*4.61,Z=r*cos(a);|.48|3
Sailcloth|Wind load|a square cloth lifted diagonally at two opposing corners|Raise alternate corners to form a shifting saddle and let each seam pulse near its midpoint.|sin(12*a)>.7?4:sin(5*b)>.3?3:0|const X=4.39*x,Y=6*x*y+.37*sin(2*b+t),Z=4.23*y;|.61|7
Cravat|Looped tie|a striped satin bow wound into a horizontal infinity loop|Sweep a narrow patterned strip along a figure eight with a vertical opening through each turn.|(x*19+3*y)%1>.75?3:0|const X=2.51*cos(a),Y=1.12*sin(2*a)+.78*y,Z=1.48*sin(a)+.47*y*sin(t+a);|.31|6
Suncloak|Radial pleat|a luminous circular cloak edged with tiny gingham squares|Stretch a pleated annulus outward as it descends and alter the spacing below the shoulder.|(Math.floor(x*40)+Math.floor(y*14))%2?1:2|const r=1.1+1.3*v+.24*cos(19*a+t),X=r*cos(a),Y=1.42-3.31*v+.37*cos(a*3+t),Z=r*sin(a);|.71|8
Helix|Yarn sleeve|a twisted tube carrying a double spiral stripe|Compress one side of a cylindrical sleeve and twist the stripe around its waist.|cos(4*a+3*b)>.39?0:sin(5*b)>.81?2:3|const h=a+3*v+.45*t,r=1.27+.49*sin(a*4+3*b),X=r*cos(h),Y=4.43*y,Z=r*sin(h);|.32|2
Tile jacquard|Woven panel|a suspended panel with small tiled rosettes|Curve a panel on two perpendicular waves and scale its repeat from the preview desk.|cos(5*a)+sin(5*b)>.73?1:cos(5*a)+sin(5*b)<-.31?2:3|const X=x*4.62,Y=y*4.33,Z=.59*sin(2*a+t)+.25*cos(b*3+t);|.11|9
Orbit|Ruffled ring|an accordion rosette with a contrasting inner band|Alternate the rise of each pleat and roll up the edge of the inner circle.|y>.83?0:abs(cos(a*18))>.75?1:3|const r=.67+1.72*v,X=r*sin(a),Y=r*cos(a),Z=v*.61*sin(18*a+t)+.47*cos(2*b);|.39|4
Gable|Fold wall|a wall of vertical textile folds wrapped in a print of offset tiles|Fold a single broad textile like an accordion and lean the hem toward the observer.|(Math.floor(x*11)+Math.floor(y*7+x*2))%3|const X=5.12*x,Y=4*y,Z=.49*Math.asin(.93*sin(a*5+sin(t)))+.71*v;|.3|10
Meander|Bias cut|a long printed ribbon undulating above a table|Roll one edge upward and carry a narrow transverse twist from left to right.|cos(b*11+sin(a*7))>.41?2:0|const h=a*2+t*.31,X=x*5.43,Y=1.22*sin(h)+y*cos(h),Z=1.31*y*sin(h);|.43|9
Jubilee|Rosette trim|a curling circle of fabric with a repeating set of dot motifs|Bend the fabric toward its center like a bowl. Pin the edge with a subtle running fold.|Math.hypot(x*18%1-.5,y*6%1-.5)<.31?3:1|const r=.29+2.34*v,X=r*cos(a),Y=2.13*v*v-1+.26*v*cos(7*a+t),Z=r*sin(a);|.71|7
Palm print|Canopy sample|a vaulted strip of cloth decorated with palm-like diagonals|Roll paired outer edges down toward a central ridge and lift the front with an asymmetric wave.|sin(11*b+3*abs(cos(3*a)))>.11?1:2|const h=3.14*x,X=2.23*sin(h),Y=2.26*cos(h)-.85+.19*cos(t+b),Z=4.41*y;|.52|3
Eclipse wrap|Loop silk|a twisting circular scarf with a sine border|Twist a narrow strip by half a turn around its loop and move its inner edge in and out.|y>.74+.12*sin(a*5)?2:0|const h=a*.5+t*.27,r=1.81+1.4*y*cos(h),X=r*cos(a),Y=r*sin(a),Z=1.4*y*sin(h);|.52|1
Clover|Repeat test|a quatrefoil of padded fabric petals in tiny checks|Swell the outline in four angular sectors and arch the center of each petal.|signbit(cos(10*a)*cos(6*b))?0:3|const r=.26+v*(1.62+.69*cos(4*a)),X=r*cos(a),Y=r*sin(a),Z=sin(PI*v)*(.51+.37*sin(t+4*a));|.23|11
Crimp|Selvage test|a broad crinkled band carrying parallel pinstripes|Pin both ends and let the center move through several harmonics of the same fold.|sin(31*b)>.63?2:1|const X=5.51*x,Y=2.54*y+.31*sin(a*3+t),Z=1.01*cos(a+t)*sin(PI*v);|.61|7
Cradle|Pocket sample|a low folded hammock with checkerboard edges|Lift both ends above a central sag and twist them in opposite directions.|min(y,1-y)<.17?((Math.floor(x*34)+Math.floor(y*13))%2?0:2):3|const X=4.82*x,Y=7*x*x+2.17*y*y-.86+.16*sin(a+t),Z=3.7*y;|.68|2
Rib|Seam proof|a striped tapered hood with a curving opening|Taper the narrow top and separate the two front edges of the hood.|x<.09?0:cos(a*15)>.21?1:3|const h=a*.81-.98,r=.41+1.54*v,X=r*sin(h)+.38*cos(t+b),Y=4.33*y,Z=r*cos(h);|.38|13
Cove wrap|Bias weave|a long band folded around a square path|Project a circle onto a square with softened corners and push the upper edge back and forth.|(x*21+y*3)%1>.51?0:1|const r=1.53/max(abs(cos(a)),abs(sin(a))),X=r*cos(a),Y=y*2.19+.71*sin(a*3+t),Z=r*sin(a);|.59|9
Cinder scarf|Cross stitch|a curving scarf with fine stitched crosses and a shaded outer seam|Rotate a long stripe field around its horizontal axis, easing the ends downward.|min(abs((x*21)%1-.5),abs((y*9)%1-.5))<.11?3:0|const h=2.5*x+t*.39,X=x*5.35,Y=2.51*y*cos(h)-2.41*x*x+.29,Z=2.51*y*sin(h);|.39|11
Folded rose|Spiral sample|a rolled floral textile winding into itself|Tighten the radius by turn and add taller ridges near the outermost fold.|cos(a*21)+sin(3*b)>.21?1:2|const h=3*a+t*.29,r=.33+1.93*u,X=r*cos(h),Y=2.39*y+.47*sin(5*h),Z=r*sin(h);|.81|0
"""
for i,row in enumerate(data.strip().splitlines()):textile(175+i,row.replace("signbit(cos(10*a)*cos(6*b))","cos(10*a)*cos(6*b)<0"))

