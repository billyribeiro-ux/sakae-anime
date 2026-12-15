<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const bearings=[194, 45, 112];
  let mark=$state(0),heading=$state(38);
  let error=$derived((bearings[mark]-heading+540)%360-180);

  import type {Attachment} from 'svelte/attachments';
  const track:Attachment<SVGSVGElement> = el=>{
    let active=-1;
    function move(e:PointerEvent){
      if(active!==e.pointerId)return;
      const matrix=el.getScreenCTM();
      if(!matrix)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      heading=(360+Math.round(Math.atan2(x-300,250-y)*180/Math.PI))%360;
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
<header><small>Pathfinder　/　08</small><h1>Leaf vane</h1></header>
<figure>
<svg {@attach track} viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Leaf vane">
{#each Array(5) as _,i (i)}
<circle cx="300" cy="250" r={49+i*42} stroke-width="13" stroke="var(--wash)" opacity=".6"/>
{/each}
<g transform="translate(300 250)">
{#each Array(36) as _,i (i)}
<path transform="rotate({10*i})" d="M0 -223v{i%3?9:21}" stroke-width={i%3?2:6}/>
{/each}
<path transform="rotate({bearings[mark]})" d="M-22 -244H22L0 -207Z" fill="var(--light)" stroke-width="3"/>
<g transform="rotate({heading})"><path d="M0 -200Q-134 -85 0 44Q134 -85 0 -200Z" fill="var(--key)" stroke-width="4"/><path d="M0 -164V121" stroke-width="7" stroke="var(--light)"/></g>
<circle r="16" fill="var(--ink)" stroke="var(--paper)" stroke-width="4"/>
</g>
</svg>
<figcaption>Woodland path</figcaption>
</figure>
<section>

<p>Drag the pointer to the flag.</p>
<output>{Math.abs(error)<=4?'Arrived':(error<0?'↶ ':'↷ ')+Math.abs(error)+'°'}</output>
<label>Heading · {heading}°<input type="range" min="0" max="359" bind:value={heading}/></label>
<button onclick={()=>mark=(mark+1)%bearings.length}>Next bearing →</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --wash:#99aba4; --light:#e86943;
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
  @media(min-width:870px){article{grid-template-areas:"f h" "f c";grid-template-columns:1.6fr minmax(300px,1fr)}}
  header{border-top:13px solid var(--key);padding-top:16px}figure{background:linear-gradient(155deg,var(--soft) 50%,transparent 50%);border:1px solid var(--line)}section{padding-bottom:20px;border-bottom:1px solid}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}p{margin:0}
  output{font:500 clamp(32px,4vw,65px) Georgia}button{border-radius:60px}svg{touch-action:none;cursor:crosshair}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
