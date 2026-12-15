<script lang="ts">
 import type {Site} from '../catalog'
 import {reduced} from '../motion'
 let {s}:{s:Site}=$props()
 let drive=$state(false),gear=$state(2),ready=$state(false),failed=$state(false)
 let update:((power:boolean,ratio:number)=>void)|undefined
 const actions=['Open iris','Pitch blades','Deploy array','Turn dial','Feather blades','Cue record','Switch signal','Cross threads','Test gauge','Fold mirrors']
 const reverse=['Close iris','Reset pitch','Fold array','Return north','Reset blades','Return arm','Reset signal','Release threads','Release gauge','Unfold mirrors']
 function start(node:HTMLCanvasElement){
   const source='/rig/'+(s.style*10+s.variant)+'.riv'
   let alive=true,frame=0,shown=true
   const abort=new AbortController()
   let cleanup:(()=>void)|undefined
   const observer=new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;if(shown)wake()})
   let wake=()=>{}
   function visibility(){if(!document.hidden)wake()}
   async function load(){
     const {RuntimeLoader}=await import('@rive-app/canvas')
     RuntimeLoader.setWasmUrl('/rive.wasm')
     RuntimeLoader.setWasmFallbackUrl('/rive_fallback.wasm')
     const [api,buffer]=await Promise.all([RuntimeLoader.awaitInstance(),fetch(source,{signal:abort.signal}).then(r=>{if(!r.ok)throw Error('Missing mechanism');return r.arrayBuffer()})])
     if(!alive)return
     const file=await api.load(new Uint8Array(buffer),undefined,false)
     if(!alive){file.unref();return}
     const board=file.defaultArtboard(),renderer=api.makeRenderer(node)
     const machine=new api.StateMachineInstance(board.stateMachineByName('Transmission'),board)
     cleanup=()=>{machine.delete();board.delete();renderer.delete();file.unref()}
     const power=machine.input(0).asBool(),ratio=machine.input(1).asNumber()
     const paint=()=>{renderer.clear();renderer.save();board.draw(renderer);renderer.restore();api.resolveAnimationFrame()}
     machine.advanceAndApply(0)
     let last=0,remaining=0
     function tick(t:number){
       frame=0
       if(!alive||!shown||document.hidden)return
       const dt=Math.min(.06,Math.max(0,(t-last)/1000))*(.62+gear*.26)
       remaining-=dt;last=t
       machine.advanceAndApply(dt);paint()
       if(remaining>0)frame=requestAnimationFrame(tick)
     }
     wake=()=>{if(!frame&&remaining>0&&shown&&!document.hidden){last=performance.now();frame=requestAnimationFrame(tick)}}
     update=(motor,index)=>{
       power.value=motor;ratio.value=index
       node.dataset.drive=String(motor);node.dataset.gear=String(index)
       remaining=1.35
       if(reduced()){
         for(let j=0;j<84;j++)machine.advanceAndApply(1/60)
         remaining=0;paint()
       }else wake()
     }
     document.addEventListener('visibilitychange',visibility)
     observer.observe(node)
     update(drive,gear)
     paint();ready=true;node.dataset.ready='ready'
   }
   void load().catch(()=>{if(alive)failed=true})
   return ()=>{alive=false;abort.abort();observer.disconnect();document.removeEventListener('visibilitychange',visibility);cancelAnimationFrame(frame);update=undefined;cleanup?.()}
 }
</script>
<section class="mechanism" class:reverse={s.style%2===1}>
 <canvas data-gl class="bg" aria-label={s.alt}></canvas>
 <header><i></i> Motion works <span> / &nbsp; {s.direction}</span></header>
 <div class="face">
  <canvas data-sim width="640" height="640" aria-label={s.direction+' mechanism'} {@attach start}></canvas>
 </div>
 <div class="caption">
  <small>Series {String(s.style+1).padStart(2,'0')} &nbsp;—&nbsp; {s.direction}</small>
  <h1 style:--size={Math.min(1,5.2/s.name.length)}>{s.name}</h1>
  {#if failed}
   <p>Could not load the animated mechanism.</p>
  {:else}
   <label for="gear">Drive speed <output>{Math.round(62+gear*26)}%</output></label>
   <input id="gear" type="range" min="0" max="4" step="1" value={gear} disabled={!ready} oninput={e=>{gear=e.currentTarget.valueAsNumber;update?.(drive,gear)}}/>
   <button data-action disabled={!ready} aria-pressed={drive} onclick={()=>{drive=!drive;update?.(drive,gear)}}>{drive?reverse[s.style]:actions[s.style]}<span>↗</span></button>
  {/if}
 </div>
</section>
<style>
.mechanism{min-height:max(100dvh,694px);isolation:isolate;position:relative;background:#111313;color:#faf6e8;display:grid;align-content:space-evenly;align-items:center;padding:82px 6vw 32px;gap:2dvh;overflow:clip}
.mechanism:before{content:'';position:absolute;inset:0;background:linear-gradient(#10141381,#0a0d0deb 79%);z-index:-2}
header{position:absolute;left:6vw;top:20px;display:flex;align-items:center;gap:10px;height:44px;letter-spacing:-.04em;font-weight:600;font-size:clamp(17px,1.5vw,26px)}
header span{display:none}
i{width:25px;height:25px;background:repeating-conic-gradient(var(--accent) 0deg 15deg,transparent 15deg 30deg);border-radius:50%;mask:radial-gradient(transparent 25%,#000 26%)}
.face{position:relative;justify-self:center;width:min(82vw,43dvh);aspect-ratio:1;border-radius:50%;background:radial-gradient(ellipse at 40% 20%,#222727,#0c0f10 78%);box-shadow:inset 0 1px 2px #fff9,0 0 0 7px #0005,0 30px 70px #0009}
.face canvas{width:100%;height:100%;display:block}
small,label{display:flex;justify-content:space-between;align-items:center;font:500 clamp(11px,.95vw,17px) Mono;text-transform:uppercase}
.caption{min-width:0}
.mechanism .caption h1{font:650 calc(var(--size)*min(22vw,11dvh))/.99 Bricolage;letter-spacing:-.065em;margin:.12em 0 .32em}
input{width:100%;margin:0 0 10px;accent-color:var(--accent)}
.mechanism .caption button{color:#101010;background:var(--accent);border-radius:2px;justify-content:space-between;padding:0 20px;font-size:clamp(16px,1.3vw,24px);min-height:54px;width:100%}
@media(min-width:768px){.mechanism{grid-template-columns:1fr 1fr;gap:6vw;padding-bottom:84px}.mechanism:before{background:linear-gradient(120deg,#07090977,#080b0bea)}.face{width:min(42vw,68dvh)}.reverse .face{order:1}.reverse:before{transform:scaleX(-1)}.mechanism .caption h1{font-size:calc(var(--size)*10.5vw)}header span{display:inline}}
@media(hover:hover) and (pointer:fine){.mechanism .caption button:hover{background:#fff}}
</style>
