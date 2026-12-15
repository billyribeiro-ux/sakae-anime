<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const bands=['Moss', 'Fibers', 'Peat', 'Clay', 'Shale'];
  const fill=['var(--soft)','var(--wash)','var(--key)','var(--light)','var(--ink)'];
  function edges(x:number){return [84+19*Math.cos(x*.11),125+88*Math.sin(.005*x),257+75*Math.sin(.005*x),411+22*Math.cos(.02*x),500]}
  let x=$state(123),y=$state(221);
  let selected=$derived(edges(x).findIndex(limit=>y<=limit));
  const contours=bands.map((_,i)=>Array.from({length:301},(_,j)=>[2*j,edges(j*2)[i]]).join(' '));

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      xProbe(x,y);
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
  function xProbe(a:number,b:number){
   x=Math.round(Math.max(12,Math.min(a,588)));
   y=Math.round(Math.max(12,Math.min(b,488)));
  }
</script>

<main>
<article>
<header><small>Specimen　/　12</small><h1>Deep bog</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Deep bog">
{#each contours.toReversed() as points,i (i)}
 <polygon points={'0,0 600,0 '+points.split(' ').reverse().join(' ')} fill={fill[4-i]} stroke-width="2"/>
{/each}
{#each Array(29) as _,i (i)}
<path d="M{i*22} 6q-11 41 20 98" stroke-width="4"/>
{/each}
<g transform="translate({x} {y})" stroke-width="4">
 <path d="M0 -500V500M-600 0H600" stroke="var(--paper)" stroke-width="8"/>
 <path d="M0 -500V500M-600 0H600"/>
 <circle r="19" fill="var(--paper)"/><circle r="7" fill="currentColor"/>
</g>
</svg>
<figcaption>Peat layers</figcaption>
</figure>
<section>

<p>Drag to sample the profile.</p>
<output>{bands[selected]} · {y} mm</output>
<label>Station {x}<input type="range" min="12" max="588" bind:value={x}/></label>
<nav><button onclick={()=>xProbe(x,y-45)}>↑ Up</button><button onclick={()=>xProbe(x,y+45)}>↓ Down</button></nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --wash:#2a4c44; --light:#f69e53;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "c" "f";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:none;width:min(100%,84dvh);margin:auto;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h c" "f f";grid-template-columns:1fr 1fr}}
  svg{max-height:none;width:min(100%,61.2dvh);margin:auto}figure{border-block:1px solid}section{border:1px solid var(--line);padding:16px;background:var(--soft);border-radius:20px}article{gap:12px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  output{font:500 clamp(24px,2.8vw,42px) Georgia;border-bottom:1px solid;padding-bottom:10px}svg{touch-action:none;cursor:crosshair}
  section{background:var(--ink);color:var(--paper);border-radius:0 0 24px 24px;padding:18px}
  section button{background:var(--paper);color:var(--ink)}
  output{font-size:26px}
  header{display:flex;align-items:center;gap:15px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
