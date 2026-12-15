from edition import *
def adapt(n,engine):
 d=deptof(n)
 if d==7:
  stiffness=[70,100,140,180,225][n%5]
  drag=[10,12,15,17,19][n%5]
  engine=engine.replace('function advance','const aim=new T.Vector2(),velocity=new T.Vector2();\n    function advance').replace('paint(t,amount);',f"""if(policy.matches){{pen.copy(aim);velocity.set(0,0)}}
      else{{
        velocity.x+=(aim.x-pen.x)*{stiffness}*dt;
        velocity.y+=(aim.y-pen.y)*{stiffness}*dt;
        velocity.multiplyScalar(Math.exp(-{drag}*dt));
        pen.addScaledVector(velocity,dt);
      }}
      paint(t,amount);""").replace('if(!policy.matches){pen.x=e.offsetX/node.clientWidth-.5;pen.y=.5-e.offsetY/node.clientHeight}',"""aim.set(e.offsetX/node.clientWidth-.5,.5-e.offsetY/node.clientHeight);
      if(policy.matches)resume()""").replace('()=>{pen.x=pen.y=0}', '()=>{aim.set(0,0);if(policy.matches)resume()}')
 if d==8:
  engine=engine.replace('function advance','let grip=-1,mx=0,my=0,spin=0;\n    function advance').replace('paint(t,amount);',f"""if(grip<0&&!policy.matches){{pen.x+=spin*dt;spin*=Math.exp(-{4+n%6}*dt)}}
      paint(t,amount);""")
  engine=engine[:engine.index("    node.addEventListener('pointermove'")]+"""    node.style.touchAction='none';node.style.cursor='grab';
    node.addEventListener('pointerdown',e=>{
      if(grip>=0)return;
      grip=e.pointerId;node.setPointerCapture(grip);
      mx=e.clientX;my=e.clientY;spin=0;node.style.cursor='grabbing';
    },options);
    node.addEventListener('pointermove',e=>{
      if(grip!==e.pointerId)return;
      const dx=(e.clientX-mx)*5/node.clientWidth;
      pen.x+=dx;pen.y=max(-1,min(1,pen.y+(my-e.clientY)*3/node.clientHeight));
      spin=policy.matches?0:max(-9,min(9,spin*.41+dx*29));
      mx=e.clientX;my=e.clientY;
      if(policy.matches)resume();
    },options);
    node.addEventListener('lostpointercapture',e=>{
      if(e.pointerId===grip){grip=-1;node.style.cursor='grab'}
    },options);
"""+engine[engine.index("    return ()=>{"):]
 if d==9:
  masks=[('inset(0 100% 0 0)','inset(0 0 0 100%)','inset(0)'),('circle(0 at 50% 80%)','circle(0 at 50% 20%)','circle(145% at 50% 50%)'),('inset(50% 0)','inset(0 50%)','inset(0)'),('inset(0 0 100%)','inset(100% 0 0)','inset(0)'),('polygon(0 0,0 0,0 0,0 0)','polygon(100% 100%,100% 100%,100% 100%,100% 100%)','polygon(0 0,100% 0,100% 100%,0 100%)')]
  first,last,open=masks[n%5]
  engine=engine.replace('change=value=>{goal=+value;resume()};',f"""let curtain:Animation|undefined;
    function reveal(reverse:boolean){{
      curtain?.cancel();
      if(!policy.matches)curtain=node.animate([
        {{clipPath:reverse?'{first}':'{last}'}},
        {{clipPath:'{open}'}}
      ],{{duration:{460+n%8*14},easing:'cubic-bezier(.2,.8,.29,1)'}});
    }}
    reveal(false);
    change=value=>{{goal=+value;reveal(!!goal);resume()}};""").replace('controller.abort();','controller.abort();curtain?.cancel();')
 return engine

