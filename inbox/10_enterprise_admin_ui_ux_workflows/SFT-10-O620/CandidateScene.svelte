<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let u=$state(190),v=$state(142);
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
<header><small>Specimen　/　20</small><h1>Snowfield</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Snowfield">
{#snippet pattern()}
 <rect width="600" height="500" fill="var(--soft)" stroke="none"/>
{#each Array(24) as _,i (i)}
<g transform="translate({47+i*143%512} {35+i*107%439})">{#each Array(6) as _,j (j)}
<path transform="rotate({j*60})" d="M0 0V-72M-14 -51L0 -36L14 -51M-14 -34L0 -19L14 -34" stroke-width="3" stroke={i%2?"var(--key)":"currentColor"}/>
{/each}</g>
{/each}
{/snippet}
<defs><clipPath id={uid}><circle cx={u} cy={v} r="89"/></clipPath></defs>
{@render pattern()}
<g clip-path={'url(#'+uid+')'}>
 <g transform="translate({u} {v}) scale({scale}) translate({-u} {-v})">{@render pattern()}</g>
</g>
<circle cx={u} cy={v} r="90" stroke="var(--paper)" stroke-width="11"/><circle cx={u} cy={v} r="94" stroke-width="4"/>
</svg>
<figcaption>Ice crystals</figcaption>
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
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --on:#f3f7ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"h h" "c f";grid-template-columns:minmax(300px,1fr) 1.8fr}}
  header{text-align:center}article{gap:20px}header{padding:12px;border-block:3px double}figcaption{color:var(--key)}button{border-radius:35px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  nav button{min-height:66px;border-radius:50%}label{font:600 15px monospace}svg{touch-action:none;cursor:crosshair}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
