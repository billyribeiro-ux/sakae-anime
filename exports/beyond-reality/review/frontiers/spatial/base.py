from behaviors import *
rnd="""let seed=137;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const {sin,cos,pow,abs,max,min,sqrt,PI}=Math,turn=PI*2;"""
def scene(d,n,name,label,desc,note,bg,setup,move,free,action='Rotate',az='.3+.39*sin(t*.44)+q*2.81+pen.x',el='.34+.42*pen.y',distance='9.5',l=None,fov=39,extra='',mode=None,px=1100):
 if not choice(d,n):return
 engine=f"""import * as T from 'three';
  {extra}
  BODY
    const context=node.getContext('webgl2',{{antialias:true}});
    if(!context){{node.style.opacity='0';return}}
    const gl=context,display=new T.WebGLRenderer({{canvas:node,context:gl}});
    const world=new T.Scene(),camera=new T.PerspectiveCamera({fov},1,.09,130);
    world.background=new T.Color(0x{bg});
    const pen=new T.Vector2();
    {rnd}
    {setup}
    function paint(t:number,q:number){{
      const az={az},el={el};
      camera.position.set(sin(az)*cos(el),sin(el),cos(az)*cos(el))
        .multiplyScalar(({distance})/min(1,camera.aspect*1.045));
      camera.lookAt(0,0,0);
      {move}
      display.render(world,camera);
    }}
"""+loop("display.setSize(w*scale,h*scale,false);camera.aspect=w/h;camera.updateProjectionMatrix();",free+"\n      display.dispose();display.forceContextLoss();",px,True)
 if n>=50:
  d=deptof(n)
  engine=adapt(n,engine)
  if d==10:
   mode=1
   if n//25==7: hook="skin.repeat.setScalar(i+1)"
   if n//25==10: hook="for(const c of coats){c.wireframe=i===1;c.roughness=i===2?1:.36}"
   if n//25==11: hook="for(const c of coats){c.roughness=[.54,.79,.09][i];c.metalness=[.11,.15,.52][i]}"
   if n//25==14: hook="world.traverse(obj=>{if(obj instanceof T.Mesh){obj.material.wireframe=i===2;obj.material.transparent=i===1;obj.material.opacity=i===1?.51:1}})"
   engine=engine.replace('change=value=>', 'revise=i=>{'+hook+';resume()};\n    change=value=>')
  if d==9:action='Change view';mode=0
 emit(d,n,n%10,name,label,desc,note,action,engine,['three'],l,mode)

