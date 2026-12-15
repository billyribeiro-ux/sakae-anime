<script lang="ts">
 import type {Site} from '../catalog'
 import {simulate} from './physics'
 let {s}:{s:Site}=$props()
 const labels=['Wind','Amplitude','Gravity','Tilt','Drive','Sway','Cohesion','Flow','Field','Torque']
 let energy=$state(58),boost=$state(false)
 let engine:ReturnType<typeof simulate>|undefined
 function init(canvas:HTMLCanvasElement){
   engine=simulate(canvas,s.style,s.variant,s.accent)
   engine.update(boost,energy)
   return ()=>{engine?.dispose();engine=undefined}
 }
</script>
<section class="forces" class:inverted={s.style%2===1}>
 <canvas data-gl class="bg" aria-label={s.alt}></canvas>
 <header><i></i> Applied motion</header>
 <div class="identity">
  <small>Experiment {String(s.style+1).padStart(2,'0')} &nbsp; / &nbsp; {s.direction}</small>
  <h1 style:--scale={Math.min(1,5/s.name.length)}>{s.name}</h1>
 </div>
 <canvas class="model" data-sim width="900" height="640" aria-label={s.direction+' simulation'} {@attach init}></canvas>
 <div class="panel">
  <label for="energy">{labels[s.style]} <output>{energy}%</output></label>
  <input id="energy" type="range" min="0" max="100" value={energy} oninput={e=>{energy=e.currentTarget.valueAsNumber;engine?.update(boost,energy)}}/>
  <button data-action aria-pressed={boost} onclick={()=>{boost=!boost;engine?.update(boost,energy)}}>{boost?'Release':'Boost'} <span>{boost?'−':'+'}</span></button>
 </div>
</section>
<style>
.forces{isolation:isolate;overflow:clip;background:#141416;color:#fffdf7;position:relative;min-height:max(100dvh,655px);display:grid;align-items:center;align-content:space-around;padding:84px 5vw 28px}
.forces:before{content:'';position:absolute;inset:0;background:linear-gradient(130deg,#0b0c0efa,#100e169d);z-index:-1}
.forces .bg{filter:saturate(.65)}
header{display:flex;align-items:center;position:absolute;top:26px;left:5vw;gap:10px;font:680 clamp(18px,1.5vw,32px) Archivo;letter-spacing:-.045em}
i{height:25px;width:25px;background:repeating-linear-gradient(-45deg,var(--accent) 0 3px,transparent 3px 6px);border-radius:50%}
small,label{font:500 clamp(11px,.95vw,17px) Mono;text-transform:uppercase}
.forces .identity h1{font:var(--weight) calc(var(--scale)*min(23vw,12dvh))/.97 var(--display);letter-spacing:-.06em;margin:.12em 0}
.model{width:100%;aspect-ratio:900/640;touch-action:pan-y;display:block;cursor:crosshair;filter:drop-shadow(0 2px 6px #0c0e1333)}
.panel{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 22px;align-items:center;padding-top:18px;border-top:1px solid #ffffff75}
label{display:flex;justify-content:space-between;gap:12px}
input{width:100%;margin:0}
.forces .panel button{grid-area:1/2/3/3;background:var(--accent);padding:0 22px;min-height:52px;color:#101010;border-radius:100px;gap:14px}
button span{font-size:20px}
@media(min-width:768px){.forces{grid-template-columns:37% 59%;grid-template-rows:1fr auto;align-content:normal;gap:3vh 4%;padding-bottom:6dvh}.model{width:100%;grid-row:1;grid-column:2}.inverted .identity{grid-column:2}.inverted .model{grid-column:1}.inverted{grid-template-columns:59% 37%}.inverted:before{transform:scaleX(-1)}.panel{grid-column:1/-1;grid-template-columns:22% minmax(0,1fr) auto;gap:5vw}.forces .panel button{grid-area:auto;min-width:160px}.forces .identity h1{font-size:calc(var(--scale)*9.45vw)}}
@media(hover:hover) and (pointer:fine){.forces .panel button:hover{background:white}}
</style>
