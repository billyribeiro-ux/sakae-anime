<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let width=$state(22),angle=$state(0);
  let trace=$state([[36, 316], [151, 157], [218, 297], [309, 71], [410, 282], [460, 209]]);
  let points=$derived(trace.map(p=>p.join(',')).join(' '));
  function sample(){
   trace=Array.from({length:90},(_,i)=>[60+i*4.6,270+107*Math.sin(i*.16)]);
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      const last=trace.at(-1);
      if(trace.length<400&&(!last||Math.hypot(last[0]-x,last[1]-y)>4))trace.push([x,y]);
    }
    function start(e:PointerEvent){
      if(active!==-1)return;
      active=e.pointerId;
      el.setPointerCapture(active);
      trace=[];
      move(e);
    }
    function end(e:PointerEvent){
      if(e.pointerId!==active)return;
      active=-1;
    }
    el.addEventListener('pointerdown',start);
    el.addEventListener('pointermove',move);
    el.addEventListener('lostpointercapture',end);
    return ()=>{
      el.removeEventListener('pointerdown',start);
      el.removeEventListener('pointermove',move);
      el.removeEventListener('lostpointercapture',end);
    };
  };
</script>

<main>
<article>
<header><small>Parallel strokes</small><h1>Echo lane</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Echo lane">
<g transform="rotate({angle} 270 270)" stroke-linejoin="round" stroke-linecap="round">
{#each Array(5) as _,i (i)}
<polyline {points} transform="translate({10*i} {23*i})" stroke={i%2?"var(--key)":"currentColor"} stroke-width={width}/>
{/each}
</g>
{#if trace.length===1}<circle cx={trace[0][0]} cy={trace[0][1]} r={width/2} fill="var(--key)"/>{/if}
</svg>
</figure>
<footer>

<p>Drag to draw a new brush stroke.</p>
<label>Width · {width}<input type="range" min="2" max="32" bind:value={width}/></label>
<nav><button onclick={()=>angle=(angle+15)%360}>Rotate</button><button onclick={sample}>Wave</button></nav>
</footer>
</article>
</main>

<style>
  main {
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"a" "h" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(316px,1fr) minmax(0,1.5fr);grid-template-areas:"h a" "c a"}}
   main{background:linear-gradient(130deg,var(--paper) 60%,var(--soft) 60%)}figure{border:2px solid;border-radius:48% 48% 0 0}footer{padding-top:18px;border-top:2px solid}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  label{display:grid;gap:8px;font-weight:650}nav button{min-height:62px}
  svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
