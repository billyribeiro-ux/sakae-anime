<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let u=$state(342),v=$state(112);
  let scale=$state(1.9);
  const uid=$props.id();

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      u=Math.round(Math.max(94,Math.min(x,506)));v=Math.round(Math.max(94,Math.min(y,406)));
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
<header><small>Specimen　/　16</small><h1>Pollen</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Pollen">
{#snippet pattern()}
 <rect width="600" height="500" fill="var(--soft)" stroke="none"/>
{#each Array(58) as _,i (i)}
<g transform="translate({i*157%600} {i*i*17%500})"><circle r={18+i%11} fill="var(--light)" stroke-dasharray="3 3" stroke-width="7"/><circle r="11" fill="var(--key)"/></g>
{/each}
{/snippet}
<defs><clipPath id={uid}><circle cx={u} cy={v} r="89"/></clipPath></defs>
{@render pattern()}
<g clip-path={'url(#'+uid+')'}>
 <g transform="translate({u} {v}) scale({scale}) translate({-u} {-v})">{@render pattern()}</g>
</g>
<circle cx={u} cy={v} r="90" stroke="var(--paper)" stroke-width="11"/><circle cx={u} cy={v} r="94" stroke-width="4"/>
</svg>
<figcaption>Pollen grains</figcaption>
</figure>
<section>

<p>Drag the loupe.</p>
<label>Magnification　×{scale.toFixed(1)}<input type="range" min="1.2" max="4" step=".1" bind:value={scale}/></label>
<nav>{#each [[130,168],[300,250],[411,349]] as p,i (i)}
<button aria-pressed={u===p[0]&&v===p[1]} onclick={()=>{[u,v]=p}}>Site {i+1}</button>
{/each}</nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --light:#e9c889;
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
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "f" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:70dvh;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h h" "f c";grid-template-columns:1.6fr minmax(300px,1fr)}}
  header{display:flex;justify-content:space-between;gap:16px;align-items:center;border-bottom:3px solid;padding-bottom:12px}figure{background:var(--soft)}section{border-block:1px solid;padding:18px 0}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  nav button{min-height:66px;border-radius:50%}label{font:600 15px monospace}svg{touch-action:none;cursor:crosshair}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
