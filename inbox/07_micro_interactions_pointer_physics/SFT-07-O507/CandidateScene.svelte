<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let u=$state(151),v=$state(33),guides=$state(true);
  function limit(p:number){return Math.max(32,Math.min(508,Math.round(p)))}

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      u=limit(x);v=limit(y);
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
<header><small>Woodcut</small><h1>Ridge line</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Ridge line">
<circle cx="334" cy="155" r="102" fill="var(--key)" stroke="none"/>{#each Array(9) as _,i (i)}
<path d="M-10 {177+i*39}Q{u} {v+i*37} 550 {277+i*25}V560H-10Z" stroke-width="4" fill={i%2?"var(--wash)":"var(--paper)"}/>
{/each}
{#if guides}
 <path d="M0 {v}H540M{u} 0V540" stroke-dasharray="5 7" stroke-width="2"/>
 <circle cx={u} cy={v} r="17" stroke-width="5" fill="var(--paper)"/>
{/if}
</svg>
</figure>
<footer>

<p>Drag the handle to shape the ridge.</p>
<label>X　{u}<input type="range" min="32" max="508" bind:value={u}/></label>
<label>Y　{v}<input type="range" min="32" max="508" bind:value={v}/></label>
<nav><button aria-pressed={guides} onclick={()=>guides=!guides}>Guides</button><button onclick={()=>u=540-u}>Flip ↔</button></nav>
</footer>
</article>
</main>

<style>
  main {
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --on:#f2f2e6; --wash:#c84e32; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "a" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:1fr minmax(280px,.6fr);grid-template-areas:"a a" "h c"}}
   figure svg{max-height:60dvh}figure{border:1px solid var(--line);background:var(--soft)}header{border-bottom:1px solid;padding-bottom:16px}button{border-radius:40px}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  label{font:650 clamp(15px,1.25vw,19px) monospace}nav button{min-height:56px}
  svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
