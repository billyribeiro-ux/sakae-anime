<script lang="ts">
 import {untrack} from 'svelte'
 import {type Score,D,random} from './tools'
 import {journey} from './country'
 import {paper} from './paper'
 import {projector} from './film'
 let {score,time,progress,paused}:{score:Score;time:number;progress:number;paused:boolean}=$props()
 let clean=$state(false),pin=$state<number|null>(null),x=$state(0),y=$state(0)
 const p=$derived(pin===null?progress:score.cuts[pin]+.04)
 const act=$derived(p<score.cuts[1]?0:p<score.cuts[2]?1:2)
 const words=$derived(score.title.split(' · ')[0].split(' '))
 function move(e:PointerEvent){
   const r=(e.currentTarget as HTMLElement).getBoundingClientRect()
   x=((e.clientX-r.left)/r.width-.5)*2
   y=((e.clientY-r.top)/r.height-.5)*2
 }
 function grain(el:HTMLDivElement){
   const tile=document.createElement('canvas')
   tile.width=tile.height=180
   const g=tile.getContext('2d')!,data=g.createImageData(180,180),rng=random(score.seed)
   for(let i=0;i<data.data.length;i+=4){
    data.data[i]=data.data[i+1]=data.data[i+2]=rng()*255;data.data[i+3]=255
   }
   g.putImageData(data,0,0)
   el.style.backgroundImage='url('+tile.toDataURL()+')'
 }
 function mount(el:HTMLCanvasElement){
  const s=score,g=el.getContext('2d',{alpha:false})!
  let w=0,h=0,aimX=0,aimY=0
  function paint(){
   if(!w||!h)return
   const gain=paused?1:.135
   aimX+=(x-aimX)*gain;aimY+=(y-aimY)*gain
   const lens={t:time*D/s.duration+p*1.65,p,x:aimX,y:aimY}
   g.save()
   let ok=true
   if(movie)ok=movie.draw(g,w,h,lens,paused,time)
   else if(s.category==='scroll')journey(g,w,h,s,lens)
   else paper(g,w,h,s,lens)
   g.restore()
   if(ok)el.dataset.ready='yes'
  }
  const movie=s.film?projector(s,paint,()=>{el.dataset.ready='fallback'}):null
  const size=()=>{
    w=el.clientWidth;h=el.clientHeight
    const d=Math.min(2,Math.max(1,devicePixelRatio),1720/Math.max(w,h))
    el.width=Math.round(w*d);el.height=Math.round(h*d)
    g.setTransform(d,0,0,d,0,0);paint()
  }
  const ro=new ResizeObserver(size)
  untrack(size);ro.observe(el)
  $effect(()=>{void time;void paused;void p;void x;void y;untrack(paint)})
  return ()=>{ro.disconnect();movie?.close()}
 }
</script>
<section class={'style'+score.layout} class:clean aria-label={score.title}>
 <canvas {@attach mount} aria-label={score.description} onpointermove={move}></canvas>
 <div class="grain" {@attach grain}></div>
 {#if !clean}
 <header>
 <small>{score.category==='art'?'Paper theatre':score.category==='scroll'?'Passages':'Film lab'} &nbsp; / &nbsp; {score.collection}</small>
 <h1 class:long={score.title.length>15}>{words.slice(0,-1).join(' ')} <em>{words.at(-1)}</em></h1>
 </header>
 <footer>
 {#each score.acts as label,i (label)}
  <button onclick={()=>pin=pin===i?null:i} class:live={i===act} aria-pressed={i===pin}><span>0{i+1}</span>{label}</button>
 {/each}
 </footer>
 {#if pin!==null}<button class="release" onclick={()=>pin=null}>Return to scroll ↕</button>{/if}
 {/if}
 <button class="hide" aria-label={clean?'Restore labels':'Hide labels'} onclick={()=>clean=!clean}>{clean?'+':'−'}</button>
</section>
<style>
section,canvas,.grain,section:not(.clean)::after{position:absolute;inset:0;width:100%;height:100%}
section{--pad:clamp(19px,4.3vw,100px);color:#fffcf5;background:#151518}
canvas{touch-action:pan-y;cursor:crosshair}
.grain{mix-blend-mode:overlay;opacity:.28;pointer-events:none}
section:not(.clean)::after{content:'';background:linear-gradient(180deg,#0b0a13ad,transparent 41%,transparent 75%,#07070c80);pointer-events:none}
button{min-width:44px;min-height:44px;color:inherit;background:#101014a8;border:0;cursor:pointer;border-radius:30px;font:inherit;position:relative;z-index:2}
.hide{position:absolute;right:var(--pad);top:var(--pad);font-size:21px}
.release{position:absolute;left:50%;transform:translateX(-50%);bottom:96px;padding:0 17px;font-size:13px}
header,footer{position:absolute;z-index:1;left:var(--pad);right:var(--pad)}
header{pointer-events:none;top:var(--pad);text-shadow:0 2px 12px #05030a88,0 1px 3px #03030655}
small{display:block;font:10px/1.6 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.13em;margin:7px 54px 20px 0}
h1{margin:0;font:400 clamp(42px,10vw,118px)/.96 Fair,serif;letter-spacing:-.045em}
.style1 h1,.style3 h1{font-family:Beyond,sans-serif;letter-spacing:-.065em}
.style2 h1{text-transform:uppercase;font-size:clamp(30px,7.6vw,92px)}
.style4 h1{font-style:italic}h1.long{font-size:clamp(34px,min(6.5vw,11vh),100px)}
em{font-family:Fair,serif}
footer{bottom:clamp(20px,4vh,42px);display:flex;width:fit-content;margin:auto;border-radius:40px;overflow:hidden;background:#0d0d10ad}
footer button{font-size:12px;padding:4px clamp(9px,2.5vw,26px);background:transparent}
footer span{display:none}
button.live{color:#16161b;background:#fffdf1}
button[aria-pressed=true]{box-shadow:inset 0 0 0 3px #ef6826}
@media(hover:hover) and (pointer:fine){button:hover{color:#101014;background:#fcd9ab}}
@media(min-width:730px){
  footer span{display:inline;margin-right:12px;font:11px monospace}
  footer button{font-size:15px;min-height:49px}
  small{font-size:12px}
  h1{font-size:clamp(64px,min(8.3vw,14vh),148px)}
  .style0 em,.style1 em,.style4 em{display:block}
  .style1 header{top:auto;bottom:16%}
  .style2 header,.style3 header{text-align:center}
  .style2 small,.style3 small{margin-right:0}
  .style4 header{top:19%}
  .style4 small{writing-mode:vertical-lr;float:left;margin:0 24px 0 0}
}
</style>
