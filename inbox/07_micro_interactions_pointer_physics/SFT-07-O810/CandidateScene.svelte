<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let position=$state(-41),depth=$state(1.1),lit=$state(true);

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
<header><span>◉　Metro–10</span><h1>Frost pier</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Frost pier">
<g transform="translate({position*.21} 0)">
<circle cx="162" cy="145" r="92" fill="var(--light)"/><path d="M-40 231L166 161L326 301L593 86L640 171V520H-40Z" fill="var(--soft)"/>
</g>
<g transform="translate({position*.74} 0)" style:--lamp={lit?'var(--light)':'var(--wash)'}>
{#each Array(5) as _,i (i)}
<g transform="translate({-22+i*161} {322-i%2*46})"><path d="M-99 30Q0 -218 99 30Z" fill="var(--wash)" stroke-width="5"/><rect x="-25" y="-47" width="50" height="77" fill="var(--lamp)"/></g>
{/each}
</g>
<g transform="translate({position*depth} 0)">
{#each Array(3) as _,i (i)}
<path d="M-194 {407+i*45}H797" stroke-width="24" stroke="var(--wash)"/>
{/each}
</g>
</svg>
</figure>
<aside><h2>Polar station</h2>

<p>Drag across the skyline.</p>
<label>Rail　{position}<input type="range" min="-100" max="100" bind:value={position}/></label>
<label>Depth　{depth.toFixed(1)}<input type="range" min=".8" max="1.9" step=".1" bind:value={depth}/></label>
<button aria-pressed={lit} onclick={()=>lit=!lit}>City lights</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --on:#f2f2e6; --wash:#c84e32; --light:#f1eed1;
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
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "x" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:58dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"m m" "x y";grid-template-columns:1.85fr minmax(305px,1fr)}}
  header{display:flex;align-items:center;gap:24px;justify-content:center}article{gap:8px}figure{background:linear-gradient(130deg,var(--soft),transparent);clip-path:polygon(8% 0,100% 0,100% 92%,92% 100%,0 100%,0 8%)}aside{padding:18px}button{border-radius:34px}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}p{margin:0}
  g{transition:transform .22s ease-out}button{background:var(--ink);color:var(--paper)}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
