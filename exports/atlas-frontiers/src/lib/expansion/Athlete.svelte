<script lang="ts">
 import {type Site,url} from '../site'
 import {onDestroy} from 'svelte'
 let {s}:{s:Site}=$props()
 let running=$state(false),t=$state(.28), best=$state(false)
 let number=$derived(String(10+(s.variant*13+s.style*7)%89))
 let duration=$derived(45+s.style*4+s.variant*.42)
 function profile(x:number,other:boolean){return .49+.21*Math.sin(x*14+s.variant)+.13*Math.cos(x*32+s.style)+.11*Math.sin(x*53+s.seed)+ (other?.08*Math.sin(x*18)+.06:0)}
 let lines=$derived([false,true].map(other=>Array.from({length:171},(_,i)=>i*5+','+(102-profile(i/170,other)*95)).join(' ')))
 let frame=0,prev=0
 function stop(){cancelAnimationFrame(frame);running=false}
 function play(){if(running){stop();return}
 if(t>=1)t=0
 running=true;prev=performance.now()
 function draw(now:number){t=Math.min(1,t+(now-prev)/11000);prev=now;if(t<1)frame=requestAnimationFrame(draw);else stop()}
 frame=requestAnimationFrame(draw)
 }
 onDestroy(stop)
 import {retain} from '../retain'
 retain(()=>s.slug,()=>({t,best}),v=>{({t,best}=v)})
</script>
<section class="athlete" class:right={s.style%2!==0} class:framed={s.style%3===1} style:--size={Math.min(.215,1.10/s.name.length)}>
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 <header><i></i>{s.direction}<a href={url(s,true)}>Profile ↗</a></header>
 <div class="kicker"><div class="micro">Athlete &nbsp; / &nbsp; {number} &nbsp; — &nbsp; season highlights</div>
 <h1>{s.name}</h1>
 <button class="compare" aria-pressed={best} onclick={()=>best=!best}>{best?'− Hide best run':'+ Compare best run'}</button></div>
 <div class="timing">
 <div class="clock"><small class="micro">Simulated run</small><output>{(t*duration).toFixed(2)}s</output></div>
 <div class="curve"><svg viewBox="0 0 850 110" preserveAspectRatio="none" fill="none" aria-label="Effort">
 <polyline points={lines[0]} stroke="white" stroke-width="2"/>
 {#if best}<polyline points={lines[1]} stroke="var(--accent)" stroke-width="3" stroke-dasharray="7 4"/>{/if}
 <path d={'M'+t*850+' 0v110'} stroke="var(--accent)" stroke-width="4"/>
 </svg><input type="range" min="0" max="1" step="0.001" aria-label="Replay position" value={t} oninput={e=>{stop();t=e.currentTarget.valueAsNumber}}/></div>
 <button class="play" data-action aria-pressed={running} onclick={play}>{running?'Ⅱ Pause':t>=1?'↻ Replay':'▶ Run'}</button>
 </div>
</section>
<style>
.athlete{isolation:isolate;position:relative;min-height:max(100dvh,580px);background:#101112;color:white;display:grid;grid-template-rows:auto 1fr auto;align-items:center;padding:18px 5vw 3dvh;overflow:clip}
.athlete::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(#000b,transparent 34%,#05080c66 60%,#060909ee)}
header{display:flex;align-items:center;gap:10px;padding-right:60px;font-weight:720;text-transform:uppercase;font-size:clamp(12px,1.2vw,21px)}
header a{margin-left:auto}
i{height:1.1em;width:1.6em;transform:skewX(-25deg);background:repeating-linear-gradient(90deg,var(--accent) 0 24%,transparent 24% 35%)}
.kicker{filter:drop-shadow(0 5px 16px #0007)}
.athlete h1{font:900 min(calc(var(--size)*100vw),26dvh)/.99 Archivo;letter-spacing:-.085em;text-transform:uppercase;transform:skew(-11deg);margin:6px 0;color:var(--accent)}
.right .kicker{text-align:right}
.right h1{color:white}
.athlete .compare{font-size:15px;padding:0;border-bottom:1px solid}
.timing{border-top:1px solid #fff6;padding-top:18px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:16px}
output{font:700 clamp(36px,5vw,82px)/1 Archivo;display:block;letter-spacing:-.06em;font-variant-numeric:tabular-nums}
.curve{grid-column:1/-1;grid-row:2}
svg{width:100%;height:65px}
input{width:100%}
.athlete .play{background:var(--accent);color:#111;font-weight:720;border-radius:38px;min-width:106px}
@media(min-width:768px){.framed .bg{inset:9% 4%;width:92%;height:82%;clip-path:polygon(14% 0,100% 0,86% 100%,0 100%)}.timing{grid-template-columns:24% 1fr auto;gap:4vw}.curve{grid-column:2;grid-row:1}.athlete .play{min-width:135px;height:58px}}
</style>
