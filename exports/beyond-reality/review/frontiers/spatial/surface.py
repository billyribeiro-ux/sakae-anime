from base import *
forms=['new T.BoxGeometry()','new T.SphereGeometry(.5,12,10)','new T.CylinderGeometry(.5,.5,1,16)','new T.ConeGeometry(.5,1,12)','new T.OctahedronGeometry(.61)','new T.TorusGeometry(.44,.06,8,36)','new T.CapsuleGeometry(.28,.54,4,10)','new T.IcosahedronGeometry(.5,1)','new T.TetrahedronGeometry(.65)','new T.TorusGeometry(.495,.005,6,64)']
def palette(n):
 w=style(n)
 bg,a,b,c,d,e=colors(w,n)
 return [bg,a,b,c,d,e]
def field(n,row):
 name,label,desc,note,counts,shape,col,path,eye,l=row.split('|')
 if not choice(0,n):return
 pal=palette(n)
 bg,a,b,c=[pal[int(k)] for k in col]
 setup=f"""const count={counts},matrix=new T.Object3D();
    const shape={forms[int(shape)]};
    const finish=new T.MeshStandardMaterial({{roughness:.38,metalness:.29,emissive:0x{c},emissiveIntensity:.024}});
    const batch=new T.InstancedMesh(shape,finish,count);
    batch.frustumCulled=false;
    const lamp=new T.DirectionalLight(0xfff1d7,3.8),edge=new T.DirectionalLight(0x{c},2.3);
    lamp.position.set(-4,6,5);edge.position.set(2,2,-4);
    world.add(batch,lamp,edge,new T.HemisphereLight(0xf0f7ff,0x876e74,1.71));
    const colors=[0x{a},0x{b},0x{c}].map(c=>new T.Color(c));
    const seeds=Array.from({{length:count}},(_,i)=>{{
      batch.setColorAt(i,colors[{["i%3","i%7===0?2:i%2","floor(i*3/count)","i%11===0?2:i%4?0:1"][n%4].replace("floor","Math.floor")}]);
      return [rand(),rand(),rand()]
    }});"""
 move=f"""const px=pen.x*5,py=pen.y*5;
      for(let i=0;i<count;i++){{
        const [u,v,w]=seeds[i],f=i/count,a=turn*f,b=turn*u;
        {path}
        matrix.updateMatrix();batch.setMatrixAt(i,matrix.matrix);
      }}
      batch.instanceMatrix.needsUpdate=true;"""
 move=move.replace('P(','matrix.position.set(').replace('R(','matrix.rotation.set(').replace('S(','matrix.scale.set(').replace('U(','matrix.scale.setScalar(')
 scene(0,n,name,label,desc,note+" Reuse one instanced geometry and update its transform field from a persistent seed.",bg,setup,move,"batch.dispose();shape.dispose();finish.dispose();",'Strength','.31*sin(t*.39)+pen.x'+('*0.23' if deptof(n)==7 else '+q*2'),eye+'+.31*pen.y','9.48',int(l))

