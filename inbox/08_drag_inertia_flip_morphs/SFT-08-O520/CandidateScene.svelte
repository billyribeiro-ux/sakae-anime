<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let angle=$state(7),r=$state(92);
  let count=$state(5), flip=$state(false);

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      angle=Math.round(Math.atan2(y-270,x-270)*180/Math.PI);
      r=Math.min(198,Math.max(45,Math.hypot(y-270,x-270)));
    }
    function start(e:PointerEvent){
      if(active!==-1)return;
      active=e.pointerId;
      el.setPointerCapture(active);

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
<header><small>Pocket wheel</small><h1>Gear garden</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Gear garden">
<g transform="rotate({flip?-angle:angle} 270 270)">
 {#each Array(count) as _,i (i)}
 <g transform="rotate({i*360/count} 270 270)">
<rect x={270+r-34} y="216" width="70" height="108" rx="14" fill={i%2?"var(--wash)":"var(--light)"} stroke-width="5"/><circle cx={270+r} cy="270" r="14" fill="var(--paper)"/>
 </g>
 {/each}
</g>
</svg>
</figure>
<footer>

<p>Drag to turn or stretch.</p>
<label>Copies · {count}<input type="range" min="3" max="23" bind:value={count}/></label>
<nav><button onclick={()=>angle+=17}>Turn ↗</button><button aria-pressed={flip} onclick={()=>flip=!flip}>Mirror</button></nav>
<label>Reach<input type="range" min="45" max="198" bind:value={r}/></label>
</footer>
</article>
</main>

<style>
  main {
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --on:#fbeed4; --wash:#99aba4; --light:#e86943;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "c" "a"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(290px,1fr) minmax(0,1.6fr);grid-template-areas:"h a" "c a"}}
   article{border:1px solid var(--line);padding:clamp(16px,3vw,40px);background:var(--paper);border-radius:24px}main{background:var(--soft)}figure{background:linear-gradient(35deg,var(--soft),transparent);border-radius:48%}button{border-radius:9px}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}
  label{font:600 16px monospace}nav button{min-height:57px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
