<script lang="ts">
 import {onDestroy} from 'svelte'
 import {type Site,url} from './site'
 let {s}:{s:Site}=$props()
 let position=$state(0.24),running=$state(false)
 const units=['km/h','km/h','m/s','km/h','km/h','km/h']
 const maximum=[307,182,11,41,74,325]
 function sample(x:number){return .62+.22*Math.sin(x*14+s.variant*.63)+.14*Math.cos(x*24+s.style)}
 let pace=$derived(maximum[s.style]*sample(position))
 function point(x:number){return [770*x, 180-170*sample(x)]}
 let points=$derived(Array.from({length:111},(_,i)=>point(i/110)))
 let played=$derived([...points.slice(0,Math.ceil(position*110)),point(position)])
 let frame=0,last=0
 function stop(){running=false;cancelAnimationFrame(frame)}
 function draw(t:number){
 if(!running)return
 position=Math.min(1,position+(t-last)/10000);last=t
 if(position>=1)stop()
 else frame=requestAnimationFrame(draw)
 }
 function toggle(){
 if(running){stop();return}
 if(position>=.999)position=0
 running=true;last=performance.now();frame=requestAnimationFrame(draw)
 }
 onDestroy(stop)
 import {retain} from './retain'
 retain(()=>s.slug,()=>({position}),v=>{({position}=v)})
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<section class="stage track" class:flip={s.style%2===1} class:inset={s.style===1||s.style===4}>
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 <header class="mast"><b>{s.direction}</b><span class="micro">Timing booth &nbsp; / &nbsp; Run {s.number}</span></header>
 <div class="word">
 <div class="micro">Replay &nbsp; / &nbsp; {String(Math.floor(position*100)).padStart(3,'0')}%</div>
 <h1>{s.name}</h1>
 <a href={url(s,true)}>Run notes ↗</a>
 </div>
 <div class="console">
 <div><span class="micro">Simulated pace</span><output>{pace.toFixed(1)} <small>{units[s.style]}</small></output></div>
 <div class="chart">
 <svg viewBox="0 0 770 180" preserveAspectRatio="none" aria-label="Pace curve">
 <polyline points={points.map(p=>p.join(',')).join(' ')} stroke="#ffffff60" stroke-width="3" fill="none"/>
 <polyline points={played.map(p=>p.join(',')).join(' ')} stroke="var(--accent)" stroke-width="5" fill="none"/>
 </svg>
 <input aria-label="Run position" type="range" min="0" max="1" step=".001" value={position} oninput={e=>{stop();position=e.currentTarget.valueAsNumber}}/>
 </div>
 <button data-action class="solid" onclick={toggle}>{running?'Ⅱ Pause':position>=.999?'↻ Replay':'▶ Run'}</button>
 </div>
</section>
<style>
:global(.feature) .track{display:flex;align-items:center;padding-bottom:192px;min-height:max(100dvh,660px)}
.track:after{position:absolute;inset:0;background:linear-gradient(#08090ae0,transparent 27%,#08090a30 46%,#08090afd 94%),linear-gradient(90deg,#030304a1,transparent 85%);content:'';z-index:-1}
.track .word{width:100%}
.track h1{font-family:Archivo;font-weight:900;text-transform:uppercase;font-style:italic;letter-spacing:-.075em;margin:.1em 0 .04em;text-shadow:0 6px 54px #0003}
.word .micro{display:inline-flex;gap:14px;align-items:center}
.word .micro:before{content:'';display:block;width:78px;height:11px;background:repeating-linear-gradient(110deg,var(--accent) 0 5px,transparent 5px 8px)}
.flip .word{text-align:right}
.flip:after{transform:scaleX(-1)}
.inset canvas{top:13%;height:63%;width:94%;left:3%}
.console{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;width:auto;position:absolute;bottom:4dvh;left:var(--gap);right:var(--gap);border-top:1px solid #fffa;padding-top:15px}
output{display:block;font-size:clamp(36px,5vw,92px);letter-spacing:-.06em;font-weight:670;font-variant-numeric:tabular-nums}
small{font-size:.35em;letter-spacing:0}
.chart{grid-area:2/1/3/3}
svg{width:100%;height:60px;display:block}
input{width:100%;margin:0}
@media(min-width:768px){.console{grid-template-columns:1fr 2fr auto;gap:6vw}.chart{grid-area:auto}.track h1{font-size:calc(var(--cap)*min(19vw,25dvh))}.track .solid{padding:12px 30px}.inset canvas{width:72%;left:5%;height:70%}}
</style>
