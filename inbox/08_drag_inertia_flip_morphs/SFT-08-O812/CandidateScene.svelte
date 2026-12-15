<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let u=$state(282),v=$state(92),inverted=$state(false);
  const reach=180;
  let h=$derived(Math.hypot(u-300,v-260));
  let bend=$derived(Math.sqrt(reach**2-h*h/4)*(inverted?-1:1)/Math.max(.01,h));
  let a=$derived(h===0?300+(inverted?-reach:reach):(300+u)/2-(v-260)*bend),b=$derived((260+v)/2+(u-300)*bend);

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      u=Math.min(535,Math.max(65,Math.round(x)));
      v=Math.min(455,Math.max(65,Math.round(y)));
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
<header><span>◉　Kinetic–12</span><h1>Sawyer</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Sawyer">
<path d="M468 48Q308 8 357 195Q411 244 319 338Q269 506 475 481Q635 403 513 283Q459 253 548 153Q568 62 468 48Z" fill="var(--light)"/>{#each Array(4) as _,i (i)}
<path d="M{400+i*18} 29V472" stroke-width="5"/>
{/each}
<path d="M300 260L{a} {b}L{u} {v}" stroke="var(--ink)" stroke-width="39" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M300 260L{a} {b}L{u} {v}" stroke="var(--wash)" stroke-width="26" stroke-linejoin="round"/>
<circle cx="300" cy="260" r="31" fill="var(--paper)" stroke-width="6"/>
<circle cx={a} cy={b} r="24" fill="var(--light)" stroke-width="5"/>
<g transform="translate({u} {v})"><path d="M-62 -46L62 46" stroke="var(--key)" stroke-width="17" stroke-linecap="round"/></g>
</svg>
</figure>
<aside><h2>Cellist</h2>

<p>Drag the end of the arm.</p>
<label>Across<input type="range" min="65" max="535" bind:value={u}/></label>
<label>Lift<input type="range" min="65" max="455" bind:value={v}/></label>
<button aria-pressed={inverted} onclick={()=>inverted=!inverted}>Flip elbow</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#210f36; --ink:#fceeff; --key:#fdaaee; --on:#2c103a; --wash:#6730b3; --light:#73ffdf;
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
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "y" "x"}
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
  @media(min-width:870px){article{grid-template-areas:"m m" "y x";grid-template-columns:minmax(310px,1fr) 2fr}}
  article{gap:12px}header{display:flex;align-items:center;justify-content:space-between;border-block:4px solid;padding:10px 0}figure{background:radial-gradient(var(--line) .85px,transparent 1px);background-size:16px 16px}aside{padding:16px;background:var(--soft)}button[aria-pressed=true]{background:var(--key);color:var(--on)}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}p{margin:0}
  button{min-height:60px;border-radius:32px}svg{cursor:crosshair;touch-action:none}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
