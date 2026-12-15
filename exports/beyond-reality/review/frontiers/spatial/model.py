from surface import *
def sculpture(n,name,label,desc,note,build,anim="",az=.36,el=.31,dist=9.4,l=None,control="Turn",tex='',pal=None):
 if not choice(0,n):return
 bg,*p=pal.split() if pal else palette(n)
 lamps=f"""const sun=new T.DirectionalLight(0xffefdc,3.37),edge=new T.DirectionalLight(0x{p[3]},2.54);
    sun.position.set(-5,8,5);edge.position.set(4,3,-6);
    world.add(sun,edge,new T.HemisphereLight(0xf8faff,0x9d9281,1.62));
    const pigment=[{','.join('0x'+k for k in p)}];
    const coats=pigment.map((color,i)=>new T.MeshStandardMaterial({{color,roughness:i===2?.29:.56,metalness:i===2?.56:.11,side:T.DoubleSide}}));
    const dies:T.BufferGeometry[]=[{','.join(forms)}];
    function part(k:number,c:number,x:number,y:number,z:number,w:number,h=w,d=w,root:T.Object3D=world){{
      const m=new T.Mesh(dies[k],coats[c]);m.position.set(x,y,z);
      m.scale.set(w,h,d);root.add(m);return m
    }}
    """
 helper=''
 if 'sweep(' in build:
  helper+="""function sweep(c:number,r:number,path:number[][]){
      const curve=new T.CatmullRomCurve3(path.map(([x,y,z])=>new T.Vector3(x,y,z)));
      return part(dies.push(new T.TubeGeometry(curve,44,r,7))-1,c,0,0,0,1)
    }
    """
 if 'lathe(' in build:
  helper+="""function lathe(c:number,profile:number[][]){
      const rim=profile.map(([r,y])=>new T.Vector2(r,y));
      return part(dies.push(new T.LatheGeometry(rim,64))-1,c,0,0,0,1)
    }
    """
 if 'facet(' in build:
  helper+="""function facet(c:number,d:number,path:number[][]){
      const contour=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)));
      const piece=new T.ExtrudeGeometry(contour,{depth:d,bevelSize:.045,bevelThickness:.068,bevelSegments:3});
      return part(dies.push(piece)-1,c,0,0,-d/2,1)
    }
    """
 resource="for(const thing of [...dies,...coats])thing.dispose();"
 if tex:
  helper+="""
    const pixels=new Uint8Array(256*128*4);
    for(let i=0;i<32768;i++){
      const x=(i%256)/256,y=Math.floor(i/256)/128,a=turn*x,b=turn*y;
      const m="""+tex+""";
      const c=new T.Color(pigment[m]).multiplyScalar(.78+.31*rand()).convertLinearToSRGB();
      pixels.set([min(255,255*c.r),min(255,255*c.g),min(255,255*c.b),255],i*4);
    }
    const skin=new T.DataTexture(pixels,256,128);
    skin.wrapS=skin.wrapT=T.RepeatWrapping;skin.magFilter=T.LinearFilter;
    skin.colorSpace=T.SRGBColorSpace;skin.needsUpdate=true;
    coats[0].map=skin;coats[0].color.set(0xffffff);
    """
  resource+='skin.dispose();'
 if 'castShadow' in build:
  helper+="""display.shadowMap.enabled=sun.castShadow=true;
    sun.shadow.normalBias=.024;
    Object.assign(sun.shadow.camera,{left:-5,right:5,bottom:-5,top:5});
    """
  resource+='sun.shadow.dispose();'
 if not anim:anim='world.rotation.z=.04*sin(t*.82);'
 scene(4,n,name,label,desc,note,bg,lamps+helper+build,anim,resource,control,str(az)+'+.35*sin(.53*t)+q*2.5+pen.x',str(el)+'+.57*pen.y',str(dist),l)
def series(n,rows):
 for i,line in enumerate(rows.strip().splitlines()):
  name,label,desc,note,build,motion,angle,l=line.split('|')
  sculpture(n+i,name,label,desc,note,build.replace(' OR ','||'),motion,*map(float,angle.split(',')),l=int(l))

