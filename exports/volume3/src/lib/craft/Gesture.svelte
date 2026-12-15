<script module lang="ts">
 import {gsap} from 'gsap'
 import {Observer} from 'gsap/Observer'
 import {CustomEase} from 'gsap/CustomEase'
 import {CustomWiggle} from 'gsap/CustomWiggle'
 import {CustomBounce} from 'gsap/CustomBounce'
 gsap.registerPlugin(CustomEase,Observer,CustomWiggle,CustomBounce)
 const bounce=CustomBounce.create('craftDrop',{strength:.7})
 const wiggle=CustomWiggle.create('craftPluck',{wiggles:5})
 function idle(){
    if(gsap.globalTimeline.getChildren().every(t=>!t.isActive()))gsap.ticker.sleep()
 }
 idle()
</script>
<script lang="ts">
 import {untrack} from 'svelte'
 import {paint,disc,line,box,clamp,TAU,type Input,type C} from './draw'
 let {score,time,progress,paused}:Input=$props()
 const s=untrack(()=>score), f=s.family,k=s.kind,{sin,cos,hypot}=Math
 const [paper,ink,...inks]=s.colors
 let point=$state([.5,.55]),at=$state(-100),alt=$state(false),holding=$state(false),replay=$state(true)
 let trace=$state(s.strokes.map(([x,y])=>[.1+x*.8,.1+y*.8]))
 function excite(){
    if(f===4)point=[(point[0]+.31)%.8+.1,(point[1]+.4)%.78+.11]
    if(f===6)replay=true
    at=time
 }
 function track(node:HTMLCanvasElement){
    function update(o:Observer){
      const r=node.getBoundingClientRect()
      point=[clamp((o.x-r.x)/r.width),clamp((o.y-r.y)/r.height)]
      at=time
      if(f===6){
        trace.push(point)
        if(trace.length>400)trace.shift()
      }
    }
    // Observer allocates a paused debounce call even with synchronous input.
    const scope=gsap.context(()=>{
      const observer=Observer.create({target:node,type:'pointer,touch',debounce:false,
      onPress:o=>{holding=true;replay=false;trace=[];update(o)},
      onDrag:update,onRelease:()=>{holding=false;at=time}
      })
      return ()=>observer.kill()
    })
    idle()
    function redraw(){paint(node,art)}
    $effect(redraw)
    const ro=new ResizeObserver(redraw)
    ro.observe(node)
    return ()=>{scope.revert();ro.disconnect();idle()}
 }
 function art(c:C,w:number,h:number){
    const t=time/s.duration,L=TAU*t,p=progress,u=Math.min(w,h)
    const dt=(time-at+s.duration)%s.duration,life=at<0?1:holding?0:clamp(dt/2.7)
    const impulse=wiggle(life), force=1-bounce(life)
    const x=(.5+.31*sin(s.angle+L*3+p*5))*(1-force)+point[0]*force
    const y=(.5+.26*cos(s.angle+L*4+p*3))*(1-force)+point[1]*force
    const count=s.density+(s.form*2)
    if(f===4){
       c.translate(w/2,h/2)
       const spin=.35*sin(L+s.angle)+p*Math.PI*.6
       c.rotate(spin)
       for(let i=0;i<count;i++){
          const a=i/count,v=(a-.5),freq=2+s.form
          const delay=clamp(life*1.6-a*.5), kick=wiggle(delay)+.2*impulse
          const wave=Math.sin(L*freq+v*5+s.angle+p*5)
          const dx=(x-.5+.18*wave+kick*.35)*w, dy=(y-.5+wave*.1+kick*.16)*h
          const gap=u/count
          c.save()
          if(k===3)c.rotate(v*2+.18*wave)
          c.beginPath()
          if(k===0){
             c.moveTo(w*v,-h*.7);c.bezierCurveTo(dx,dy,w*v+dx,dy+h*.08,w*v,h*.75)
          }
          if(k===1){
             c.moveTo(w*v,-h*.7);c.bezierCurveTo(dx+u*wave,dy-h*.18,-dx-u*wave,-dy+h*.18,-w*v,h*.7)
          }
          if(k===2){
             c.moveTo(w*v,-h*.7);c.lineTo(w*v*.74+dx,dy-u*.22);c.lineTo(w*v+wave*gap,dy);c.lineTo(w*v*.7-dx,dy+u*.23);c.lineTo(w*v,h*.7)
          }
          if(k===3){
             c.moveTo(0,u*.34);c.quadraticCurveTo(dx,dy,w*v,-u*(.4+.08*wave))
          }
          if(k===4){
             c.moveTo(-w*.8,v*h);c.bezierCurveTo(dx+w*.48,dy+u*.7,-w*.45,dy-u*.7,w*.8,v*h)
          }
          const g=c.createLinearGradient(-w*.2,-h*.35,dx+h*.13,h*.35)
          g.addColorStop(0,inks[i%4]);g.addColorStop(.43,alt?paper:inks[(i+1)%4]);g.addColorStop(1,ink)
          c.lineCap='round';c.lineWidth=gap*(alt?.36:1.15);c.strokeStyle=ink;c.stroke()
          c.strokeStyle=g;c.lineWidth*=.94;c.stroke()
          c.strokeStyle=paper+'83';c.lineWidth*=.11;c.stroke();c.restore()
       }
    }
    if(f===5){
       const gap=Math.max(u/(count+3),Math.max(w,h)/44)
       const pull=(alt?-1:1)*(.62+.3*impulse)
       for(let i=-1;i<=w/gap+1;i++) for(let j=-1;j<=h/gap+1;j++){
          const dx=x*w-i*gap,dy=y*h-j*gap,len=hypot(dx,dy),r=len/u
          const ang=Math.atan2(dy,dx)+p*2+s.angle*.15
          const wave=sin(r*(8+s.density)-4*L+p*4)
          const power=pull*Math.exp(-r*r*8)
          c.save()
          c.translate(i*gap+power*dx,j*gap+power*dy+gap*wave*(k===4?.76:.19))
          c.rotate(ang+.25*wave+impulse)
          c.scale(gap,gap)
          c.fillStyle=inks[Math.floor(4+4*r+wave+2*p)%4];c.strokeStyle=ink;c.lineWidth=.022
          const size=clamp(.3+.13*wave+.22*power+.09*r,.04,.83)
          if(k===0)box(c,-size,-size,size*1.75,size*2,.08)
          if(k===1){c.beginPath();c.arc(0,0,size,0,Math.PI*1.5);c.lineTo(0,0);c.fill()}
          if(k===2)box(c,-size,-.2,size*2.75,.44,.24)
          if(k===3){c.lineWidth=.1;c.strokeStyle=c.fillStyle;line(c,-size,0,size,0);c.fillStyle=ink;disc(c,size,0,.085)}
          if(k===4){
            const g=c.createRadialGradient(-.12,-.12,.04,0,0,size)
            g.addColorStop(0,paper);g.addColorStop(.35,c.fillStyle);g.addColorStop(1,ink)
            c.fillStyle=g;disc(c,0,0,size)
          }
          c.stroke();c.restore()
       }
    }
    if(f===6){
       const n=trace.length, steps=Math.max(128,n),end=replay&&!paused?at<0?1:clamp(dt/2.8):1
       const copies=(alt?1:3+s.form)
       for(let j=0;j<copies;j++){
         c.save()
         c.translate(w/2,h/2)
         if(k===4)c.rotate(TAU*j/copies+L+p*5)
         const sc=1-j*.09
         c.scale(sc,sc)
         let ox=0,oy=0
         for(let i=0;i<=steps*end;i++){
            const a=i/steps,index=a*(n-1),start=Math.floor(index),u0=index-start
            const [x0,y0]=trace[start], [x1,y1]=trace[Math.min(n-1,start+1)]
            const wave=sin(L*5+s.angle+a*TAU*(2+s.form)+p*5+j)
            const x=w*(x0+(x1-x0)*u0-.5)+u*.04*wave*(j+force)
            const y=h*(y0+(y1-y0)*u0-.5)+u*.06*(impulse+wave*force)
            const r=u*.026*(1.6+wave)
            c.fillStyle=inks[(Math.floor(a*6+4*L/TAU)+j)%4];c.strokeStyle=ink;c.lineWidth=1
            if(k===0){box(c,x-r,y-r,r*1.5,r*3,3);c.stroke()}
            if(k===1&&i){line(c,ox,oy,x,y);disc(c,x,y,r*.29)}
            if(k===2){c.strokeStyle=c.fillStyle;c.beginPath();c.arc(x,y,r*2.2,0,TAU);c.stroke()}
            if(k===3||k===4){disc(c,x,y,r);c.stroke()}
            ox=x;oy=y
         }
         c.restore()
       }
    }
 }
</script>
<div class="sheet" class:offset={s.form%2}>
 <header><span class="tag">{s.collection}　+　{String(s.edition+1).padStart(2,'0')}</span>{s.title}</header>
 <canvas {@attach track} aria-label={s.description}></canvas>
 <footer>
    <span class="tag">{f===5?'Guide the field':f===4?'Drag to pluck':'Draw a stroke'}</span>
    <button class="active" onclick={excite}>{f===4?'Pluck':f===5?'Pulse':'Replay'}</button>
    <button aria-pressed={alt} onclick={()=>alt=!alt}>{f===4?'Fine':f===5?'Repel':'Solo'}</button>
 </footer>
</div>
<style>
.sheet{display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:100%;padding:var(--gap) 0}
header{display:flex;flex-direction:column;gap:8px;padding:0 var(--gap);font:clamp(36px,9cqw,14cqh)/.99 Fair,serif;letter-spacing:-.045em}
.offset header{font-family:Beyond,sans-serif;text-align:right}
footer{display:flex;align-items:center;padding:12px var(--gap) 0;gap:8px}
footer span{margin-right:auto}
footer button{border-radius:50px;padding:0 20px}
button[aria-pressed=true]{background:var(--a);color:var(--p)}
canvas{cursor:crosshair;touch-action:pan-y}
@container(min-width:900px){header{flex-direction:row-reverse;justify-content:space-between;align-items:center}.offset header{flex-direction:row}footer button{padding:0 4cqw}}
</style>
