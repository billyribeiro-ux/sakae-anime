<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let position=$state(16),depth=$state(1.1),lit=$state(true);

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      position=Math.round(Math.max(-100,Math.min(100,(300-x)/3)));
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
<header><span>◉　Metro–07</span><h1>Solar gate</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Solar gate">
<g transform="translate({position*.21} 0)">
<circle cx="372" cy="176" r="137" fill="var(--light)" stroke="none"/>
</g>
<g transform="translate({position*.74} 0)" style:--lamp={lit?'var(--light)':'var(--wash)'}>
{#each Array(13) as _,i (i)}
<g transform="translate({-80+i*61} {226-i*23%126})"><rect width="58" height="322" fill="var(--wash)" stroke-width="4"/><path d="M12 20H46M12 35H46M12 50H46" stroke="var(--lamp)" stroke-width="6"/></g>
{/each}
</g>
<g transform="translate({position*depth} 0)">
<path d="M-200 361H800M142 521V247M487 521V247" stroke-width="21"/><path d="M-177 288Q0 461 142 257Q271 423 487 257Q620 399 802 281" stroke-width="8"/>
</g>
</svg>
</figure>
<aside><h2>Sunset bridge</h2>

<p>Drag across the skyline.</p>
<label>Rail　{position}<input type="range" min="-100" max="100" bind:value={position}/></label>
<label>Depth　{depth.toFixed(1)}<input type="range" min=".8" max="1.9" step=".1" bind:value={depth}/></label>
<button aria-pressed={lit} onclick={()=>lit=!lit}>City lights</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#f2e6ce; --ink:#292725; --key:#7c471f; --on:#f6f1e0; --wash:#948c75; --light:#b86f45;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"x" "m" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.6fr minmax(318px,1fr)}}
  article{padding:clamp(15px,2.5vw,32px);border-radius:20px;background:var(--paper);box-shadow:0 9px 0 var(--line),0 25px 55px #0003}main{background:var(--soft)}figure{background:var(--soft);border-radius:17px}button{border-radius:6px}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}p{margin:0}
  g{transition:transform .22s ease-out}button{background:var(--ink);color:var(--paper)}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
