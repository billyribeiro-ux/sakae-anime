<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {Spring,prefersReducedMotion} from 'svelte/motion';
  let count=$state(7);
  const center=new Spring({a:300,b:251},{stiffness:.14,damping:.66});
  let spread=$state(1);
  function lead(x:number,y:number){
   void center.set({a:Math.min(490,Math.max(110,x)),b:Math.min(390,Math.max(110,y))},{instant:prefersReducedMotion.current});
  }

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      lead(x,y);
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
<header><small>Sanctuary　/　10</small><h1>Golden hour</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Golden hour">
<path d="M0 0H600V500H0Z" fill="var(--soft)"/>{#each Array(7) as _,i (i)}
<path d="M{16+i*93} 0q49 256 -18 510" stroke="var(--wash)" stroke-width="27"/>
{/each}
<g transform="translate({center.current.a} {center.current.b})">
{#each Array(count) as _,i (i)}
 <g transform="translate({Math.cos(i*2.4)*spread*Math.sqrt(i)*57} {Math.sin(i*2.4)*spread*Math.sqrt(i)*53})">
 <circle r="28" fill="var(--light)" opacity=".36" stroke="none"/><circle r="11" fill="var(--key)"/>
 </g>
{/each}
</g>
</svg>
<figcaption>Fireflies</figcaption>
</figure>
<section>

<p>Drag the group.</p>
<label>Count　{count}<input type="range" min="3" max="19" bind:value={count}/></label>
<nav>{#each [[150,175],[300,250],[440,310]] as p,i (i)}
<button onclick={()=>lead(p[0],p[1])}>{['West','Center','East'][i]}</button>
{/each}</nav>
<button onclick={()=>spread=spread===1?.56:1}>{spread===1?'Gather':'Spread out'}</button>
</section>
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
  header{display:flex;justify-content:space-between;gap:16px;align-items:center;border-bottom:3px solid;padding-bottom:12px}figure{background:var(--soft)}section{border-block:1px solid;padding:18px 0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  section>button{background:var(--key);color:var(--on);min-height:60px}svg{touch-action:none;cursor:crosshair}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
