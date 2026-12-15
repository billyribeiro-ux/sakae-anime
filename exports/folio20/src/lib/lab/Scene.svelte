<script lang="ts">
 import {untrack} from 'svelte'
 import {gsap} from 'gsap'
 import {TextPlugin} from 'gsap/TextPlugin'
 import {field,type Work} from './fields'
 import {lettering,optics} from './optics'
 import {glass,stars} from './lenses'
 let {score:s,progress,paused}:{score:Work;progress:number;paused:boolean}=$props()
 const k=$derived(s.mode)
 let mirror=$state(false),sound=$state(false),drag=$state(0)
 let sea:import('howler').Howl|undefined
 let soundContext:AudioContext|undefined,signal=()=>0
 function silence(){sea?.unload();sea=undefined;void soundContext?.close();soundContext=undefined;signal=()=>0;sound=false}
 async function music(){
   if(sound){silence();return}
   if(k===4){
    sound=true
    const {Howl}=await import('howler')
    if(sound){sea=new Howl({src:['/lab/tide.wav'],html5:true,loop:true,volume:.5});sea.play()}
    return
   }
   const ctx=new AudioContext();soundContext=ctx;sound=true
   const player=await import('./music')
   if(soundContext!==ctx)return
   const read=await player.play(ctx,s.pitch)
   if(soundContext===ctx&&read)signal=read
 }
 function axis(node:HTMLElement){
   if(k!==23||!('ScrollTimeline' in window))return
   const Timeline=window.ScrollTimeline as new(o:object)=>AnimationTimeline
   const a=node.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{timeline:new Timeline({source:document.scrollingElement}),fill:'both'})
   return ()=>a.cancel()
 }
 function type(node:HTMLElement){
  if(k!==24)return
  gsap.registerPlugin(TextPlugin)
  const a=gsap.to(node,{text:s.subject.toUpperCase(),duration:1,paused:true,ease:'none'})
  $effect(()=>{a.progress(progress)})
  return ()=>{a.revert();if(!gsap.globalTimeline.getChildren().length)gsap.ticker.sleep()}
 }
 function mount(node:HTMLElement){
  const score=s,mode=k
  const canvas=node.querySelector('canvas')!,layer=node.querySelector<HTMLElement>('.layer')!
  const c=canvas.getContext('2d',{alpha:false})!
  const film=score.media?.src.endsWith('webm')?document.createElement('video'):null
  const image=film||new Image(),other=new Image()
  let raf=0,then=0,clock=0,w=0,h=0,tx=.5,ty=.5,x=.5,y=.5,alive=true,ready=false
  let survey:ReturnType<typeof import('./survey').route>|undefined
  let lens:{paint:(t:number)=>void;destroy:()=>void}|undefined
  let paint:(ctx:CanvasRenderingContext2D,t:number,p:number,x:number,y:number,a:number)=>void
  function wake(){if(alive&&!raf)raf=requestAnimationFrame(frame)}
  function resize(){
    if(!alive)return
    const z=Math.min(2,devicePixelRatio,1640/Math.max(node.clientWidth,node.clientHeight))
    const a=Math.max(2,Math.floor(node.clientWidth*z)),b=Math.max(2,Math.floor(node.clientHeight*z))
    if(a===w&&b===h)return
    canvas.width=w=a;canvas.height=h=b
    paint=mode<=9?field(score,w,h):mode>22?lettering(score,w,h):optics(score,w,h,image,other)
    wake()
  }
  function frame(now:number){
    raf=0
    if(!alive)return
    if(!paused&&then)clock+=Math.min(.05,(now-then)*.001)
    then=now
    x+=(tx-x)*(paused?1:.16);y+=(ty-y)*(paused?1:.16)
    const p=Math.min(1,progress+drag),t=score.phase+clock*(mode===22?1.15:.54)*score.scale+p*4.2
    paint(c,t,p,x,y,signal());lens?.paint(t);survey?.(c,t,p)
    if(ready)canvas.dataset.lab='true'
    if(!paused)wake()
  }
  function move(e:PointerEvent){
    const r=node.getBoundingClientRect()
    tx=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));ty=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))
    if(e.buttons)drag=tx*.7
    wake()
  }
  node.addEventListener('pointermove',move)
  if(score.media&&score.alternate){
   if(film){film.muted=true;film.loop=true;film.playsInline=true;film.preload='auto'}
   image.src=score.media.src;other.src=score.alternate.src
   const decoded=image instanceof HTMLImageElement?image.decode():new Promise<void>(r=>image.onloadeddata=()=>r())
   void Promise.all([decoded,other.decode()]).then(()=>{if(alive){ready=true;wake()}}).catch(()=>{})
  }else ready=true
  resize()
  const observer=new ResizeObserver(resize);observer.observe(node)
  if(mode===5){
    void import('./survey').then(module=>{if(alive){survey=module.route(score,w,h);node.dataset.survey='yes';wake()}})
  }
  if(mode===18&&film){
    void import('./film').then(module=>{if(alive){lens=module.project(layer,film,(score.layout%5+3)*2);node.dataset.lens='yes';wake()}})
  }
  if(mode===8||mode===11){
   const init=mode===8?stars(layer,score,()=>alive):glass(layer,canvas,()=>alive)
   void init.then(fx=>{if(!alive){fx?.destroy();return}lens=fx;node.dataset.lens=fx?'yes':'fallback';wake()})
  }
  $effect(()=>{
    void progress;void drag
    if(paused){sea?.pause();film?.pause();untrack(()=>{if(soundContext)void soundContext.suspend()})}
    else{if(sea&&!sea.playing())sea.play();if(film)void film.play().catch(()=>{});untrack(()=>{if(soundContext)void soundContext.resume()})}
    wake()
  })
  return ()=>{alive=false;observer.disconnect();node.removeEventListener('pointermove',move);cancelAnimationFrame(raf);lens?.destroy();silence();if(!gsap.globalTimeline.getChildren().length)gsap.ticker.sleep();if(film){film.pause();film.removeAttribute('src');film.load()}}
 }
</script>
<section class={'mount m'+s.layout%3} style:--bg={s.colors[0]} style:--fg={s.colors[1]} style:--hot={s.colors[2]}>
 <div class="scene" class:gpu={k===8||k===11||k===18} class:mirror class:fold={k===20} style:--fold={Math.sin(progress*Math.PI)*-12+'deg'} {@attach mount}>
  <canvas aria-label={s.title}></canvas>
  <div class="layer"></div>
 </div>
 <header><span>Optics / {s.id.slice(1)}</span><span {@attach type}>{s.tags[0]}</span></header>
 <footer>
  {#if k===21}<div class="reference"><enhanced:img src="./wave.jpg" alt="Reference plate by Hokusai" sizes="56px"/></div>{/if}
  <div><small>{s.collection}</small><h1>{s.title}</h1></div>
  {#if k===9||k===4}<button onclick={music}>{sound?'Mute':'Play sound'}</button>
  {:else}<button aria-pressed={mirror} onclick={()=>mirror=!mirror}>{mirror?'Restore':'Reflect'} ↔</button>{/if}
 </footer>
 <i {@attach axis}></i>
</section>
<style>
.mount{position:relative;isolation:isolate;background:var(--bg);color:var(--fg);width:100%;height:100%;display:flex;flex-direction:column;overflow:clip;--pad:clamp(18px,3.6vw,64px)}
header,footer{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:0 var(--pad);flex:none}
header,small{font:500 clamp(10px,1vw,14px)/1.25 ui-monospace,monospace;letter-spacing:.07em;text-transform:uppercase}
header{height:65px;order:-1}header span:last-child{text-align:right}
footer{padding-block:3dvh max(3dvh,env(safe-area-inset-bottom))}
h1{font:400 clamp(40px,min(6vw,9dvh),112px)/.98 Fair,serif;letter-spacing:-.05em;margin:5px 0 0}
button{font:14px Beyond,sans-serif;flex:none;background:var(--fg);color:var(--bg);border:none;border-radius:50px;padding:0 16px;min-height:46px;cursor:pointer}
.scene{flex:1;position:relative;min-height:0;touch-action:pan-y;margin:0 var(--pad);overflow:clip}
.scene.mirror{scale:-1 1}.fold{transform:perspective(1500px) rotateY(var(--fold))}
canvas,.layer,.layer :global(canvas){position:absolute;inset:0;width:100%!important;height:100%!important;pointer-events:none}
i{position:absolute;bottom:0;width:100%;height:4px;transform-origin:left;background:var(--hot)}
.m1 .scene{margin:0;border-radius:45% 45% 0 0}.m1 h1{font-family:Beyond,sans-serif}
.m2 .scene{border-radius:45%}.m2 h1{font-style:italic}
.reference{width:56px;flex:none}.reference :global(img){width:100%;height:56px;object-fit:cover}
@media(min-width:768px){header{height:9dvh}footer{justify-content:start;gap:24px}button{margin-left:auto}}
@media(min-width:1100px){.m1 .scene{border-radius:0}.m2{display:grid;grid-template-columns:38% 62%;grid-template-rows:12% 88%}.m2 header{grid-column:span 2}.m2 .scene{grid-column:2;grid-row:2;margin:0 var(--pad) var(--pad) 0;border-radius:50%}.m2 footer{flex-direction:column;align-items:start;justify-content:center;grid-row:2}.m2 button{margin:0}.m2 h1{font-size:clamp(54px,6.7vw,136px);overflow-wrap:anywhere}}
@media(hover:hover) and (pointer:fine){button:hover{outline:2px solid var(--fg);outline-offset:4px}}
.mount:has(.gpu){display:flex;flex-direction:column}
.mount .scene.gpu{flex:1;min-height:63%;margin:0;border-radius:0}
.mount:has(.gpu) footer{flex-direction:row;align-items:center;justify-content:space-between;padding-block:2dvh}
.mount:has(.gpu) header{height:7dvh}
.mount:has(.gpu) h1{font-size:clamp(30px,6dvh,66px)}
</style>
