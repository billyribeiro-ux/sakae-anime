<script lang="ts">
 import {untrack} from 'svelte'
 import {studio} from './studio'
 let {score,progress,paused}:{score:any;progress:number;paused:boolean}=$props()
 let error=$state(false)
 let roll=$state(0)
 let pitch=$state(0)
 let down:number|undefined
 let x=0,y=0
 let wake=()=>{}
 const flight=$derived(score.k>=10&&score.k<=14)
 const words=$derived(score.title.split(' '))
 const src=$derived('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">'+Array.from({length:40},(_,j)=>'<ellipse cx="250" cy="250" rx="'+(60+j*3)+'" ry="'+(200-j*3)+'" fill="none" stroke-width="3" stroke="'+score.colors[1+j%5]+'" transform="rotate('+(j*(3+score.family))+' 250 250)"/>').join('')+'</svg>'))
 function mount(node:HTMLCanvasElement){
   const take=score
   error=false
   try{
     if(!node.getContext("webgl2",{antialias:true,alpha:true})){error=true;return}
     const control=untrack(()=>studio(node,take,()=>({progress,paused,angle:roll,pitch}),()=>error=true))
     wake=control.wake
     return ()=>{control.close();wake=()=>{}}
   }catch(cause){console.error(cause);error=true}
 }
 $effect(()=>{void progress;void paused;void roll;void pitch;wake()})
 function begin(e:PointerEvent){
   if(!e.isPrimary)return
   down=e.pointerId;x=e.clientX;y=e.clientY
   ;(e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId)
 }
 function move(e:PointerEvent){
    if(e.pointerId!==down)return
    roll=Math.max(-Math.PI,Math.min(Math.PI,roll+(x-e.clientX)*.012))
    pitch=Math.max(-.83,Math.min(.83,pitch+(e.clientY-y)*.008))
    x=e.clientX;y=e.clientY
 }
 function end(){down=undefined}
</script>
<section class:flight class={'layout'+score.layout} style:--paper={score.colors[0]} style:--ink={score.colors[1]} style:--accent={score.colors[2]} aria-label={score.collection}>
 <canvas {@attach mount} aria-label={score.title} onpointerdown={begin} onpointermove={move} onpointercancel={end} onpointerup={end}></canvas>
 {#if error}<img alt={'Line study of '+score.title} src={src}/>{/if}
 <header>
    <div class="label"><i></i>{score.collection}</div>
    <h1>{words[0]} <em>{words.slice(1).join(' ')}</em></h1>
 </header>
 <footer>
  {#if !error}
  <label><span>{flight?'Heading':'Orbit'}</span><input type="range" bind:value={roll} min="-3.142" max="3.142" step="0.001"/><span>{Math.round(roll*180/Math.PI)}°</span></label>
  <button onclick={()=>{roll=0;pitch=0}}>Reset</button>
  {:else}Wire study · 3D unavailable{/if}
 </footer>
</section>
<style>
 section{isolation:isolate;position:relative;background:radial-gradient(ellipse at 44% 35%,color-mix(in oklch,var(--accent) 14%,var(--paper)),var(--paper) 75%);height:100%;width:100%;overflow:hidden;color:var(--ink);font:15px 'Beyond',sans-serif;container-type:size}
 section:after{position:absolute;inset:0;z-index:0;pointer-events:none;content:"";background:linear-gradient(var(--paper),transparent 22%,transparent 75%,color-mix(in oklch,var(--paper) 92%,transparent))}
 canvas,img{position:absolute;inset:0;width:100%;height:100%;z-index:-1;touch-action:pan-y;cursor:grab}
 canvas:active{cursor:grabbing}
 img{object-fit:contain}
 header{position:absolute;pointer-events:none;z-index:1;top:5%;left:6%;right:6%}
 .flight header,.flight label{color:var(--ink);text-shadow:0 1px 6px var(--paper),0 0 16px var(--paper)}
 .flight:after{background:linear-gradient(var(--paper),transparent 36%,transparent 74%,var(--paper))}
 .label,footer,label{display:flex;align-items:center;gap:12px}
 .label,label{font:500 11px/1.3 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em}
 i{display:block;border-radius:50%;width:13px;height:13px;background:var(--accent);box-shadow:6px 0 var(--ink);margin-right:5px}
 h1{font:500 clamp(34px,min(14cqw,8cqh),118px)/.93 'Fair',Georgia,serif;letter-spacing:-.045em;margin:18px 0 0;text-wrap:balance}
 .layout2 h1,.layout1 h1{font-family:'Beyond',sans-serif;font-weight:700;letter-spacing:-.055em}
 .layout2 h1 em,.layout1 h1 em{font-style:normal}
 .layout3 header{text-align:center}
 .layout3 .label{justify-content:center}
 footer{position:absolute;bottom:max(4%,env(safe-area-inset-bottom));left:6%;right:6%;z-index:1;justify-content:space-between}
 label{flex:1;gap:8px;max-width:340px}
 input{width:100%;height:44px;min-width:60px;margin:0;accent-color:var(--ink);cursor:pointer}
 label span:last-child{width:45px;text-align:right}
 button{background:var(--paper);color:var(--ink);border:1px solid currentColor;min-height:44px;min-width:75px;font:inherit;border-radius:99px;cursor:pointer}
 @media (hover:hover) and (pointer:fine){button:hover{background:var(--ink);color:var(--paper)}}
 @container (min-aspect-ratio:1.23) {
  .layout0:not(.flight) header,.layout1:not(.flight) header{top:45%;transform:translateY(-50%);width:32%;right:auto;left:5%}
  .layout1:not(.flight) header{right:5%;left:auto;text-align:right}
  .layout1 .label{justify-content:flex-end}
  .layout0:not(.flight) h1,.layout1:not(.flight) h1{font-size:min(6cqw,12cqh)}
  h1{font-size:clamp(40px,8cqh,108px)}
 }
 @container (max-height:510px){
  header{top:3%}h1{font-size:clamp(24px,6cqh,36px);margin-top:5px}
  footer{bottom:2%}
 }
</style>
