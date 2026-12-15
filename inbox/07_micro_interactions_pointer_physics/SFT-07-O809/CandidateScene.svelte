<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let position=$state(54),depth=$state(1.1),lit=$state(true);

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
<header><span>◉　Metro–09</span><h1>Sky ferry</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Sky ferry">
<g transform="translate({position*.21} 0)">
{#each Array(8) as _,i (i)}
<ellipse cx={i*124%600} cy={i*37+32} rx="58" ry="23" fill="var(--wash)" stroke="none"/>
{/each}
</g>
<g transform="translate({position*.74} 0)" style:--lamp={lit?'var(--light)':'var(--wash)'}>
<path d="M119 213H437V287H119Z" fill="var(--wash)" stroke-width="6"/>
<ellipse cx="300" cy="156" rx="228" ry="89" fill="var(--key)" stroke-width="5"/>
{#each Array(6) as _,i (i)}
<circle cx={150+i*49} cy="262" r="14" fill="var(--lamp)"/>
{/each}
</g>
<g transform="translate({position*depth} 0)">
<path d="M-200 421H820V520H-200Z" fill="var(--ink)"/>{#each Array(7) as _,i (i)}
<rect x={i*146-211} y={334+i%2*49} width="112" height="101" fill="var(--wash)" stroke-width="6"/>
{/each}
</g>
</svg>
</figure>
<aside><h2>Airborne port</h2>

<p>Drag across the skyline.</p>
<label>Rail　{position}<input type="range" min="-100" max="100" bind:value={position}/></label>
<label>Depth　{depth.toFixed(1)}<input type="range" min=".8" max="1.9" step=".1" bind:value={depth}/></label>
<button aria-pressed={lit} onclick={()=>lit=!lit}>City lights</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#ede6fc; --ink:#2a1449; --key:#531fad; --on:#f6f3ff; --wash:#bd80ef; --light:#fd7137;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"x y" "x m";grid-template-columns:1.7fr minmax(300px,1fr)}}
  header{text-align:right}figure{background:radial-gradient(circle,var(--soft) 62%,transparent 62.2%)}aside{border-block:1px solid;padding:15px 0}button{box-shadow:0 3px var(--line)}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}p{margin:0}
  g{transition:transform .22s ease-out}button{background:var(--ink);color:var(--paper)}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
