<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {flushSync} from 'svelte';
  import type {Attachment} from 'svelte/attachments';
  const names=["Frost", "Branch", "Wind", "Rain"];
  let active=$state(1);
  let swap:(index:number)=>void=()=>{};
  const rail:Attachment<HTMLDivElement>=node=>{
    const tiles=Array.from(node.querySelectorAll('button'));
    const running:Animation[]=[];
    function stop(){
      for(const animation of running) animation.cancel();
      running.length=0;
    }
    swap=index=>{
      const before=tiles.map(tile=>tile.getBoundingClientRect());
      stop();
      flushSync(()=>{active=index});
      if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const after=tiles.map(tile=>tile.getBoundingClientRect());
      tiles.forEach((tile,k)=>{
        const a=before[k],b=after[k];
        const invert='translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+','+a.height/b.height+')';
        running.push(tile.animate([{transform:invert},{transform:'none'}],{duration:598,easing:'cubic-bezier(.2,.8,.25,1)'}));
      });
    };
    return stop;
  };
</script>

<main>
  <div {@attach rail}>
    {#each names as name,k (name)}
      <button aria-pressed={active===k} onclick={()=>swap(k)}>
        <svg viewBox="0 0 240 200" aria-hidden="true">
          <circle cx={80+k*28} cy="84" r="46" fill="var(--key)"/>
{#each Array(37) as _,j (j)}
  <path d={'M0 '+(80+j*4)+' Q'+(35+k*31)+' '+(270-j*3)+' 240 '+(110+j*2)} fill="none" stroke="currentColor" stroke-width="1.9"/>
{/each}
        </svg>
        {name}
      </button>
    {/each}
  </div>
  <header><small>Tada Studio</small><h1>Woodcuts</h1></header>
</main>

<style>
  main {
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4.5vw,78px);display:grid;gap:clamp(22px,3vw,52px);align-content:center;grid-template-columns:minmax(0,1fr)}
  header {display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap}
  small{font:600 clamp(11px,1vw,15px)/1.3 monospace;letter-spacing:.1em;text-transform:uppercase}
  svg{display:block;width:100%}
  @media(min-width:768px){main{padding-inline:6vw}}

  div{display:grid;gap:1rem;grid-template-columns:repeat(3,1fr)}
  button{transform-origin:top left;padding:.5em;background:var(--soft);border:0}
  svg{height:12dvh;animation:reveal 1.25s ease both}
  button[aria-pressed=true] {grid-column:1/-1;grid-row:1;font-size:1.4rem}
  button[aria-pressed=true] svg{height:44dvh}
  @keyframes reveal {from{transform:translateY(-16px);opacity:.4}}
  @media(min-width:900px){div{grid-template-columns:1fr 2fr}button[aria-pressed=true]{grid-column:2;grid-row:1/4}button[aria-pressed=true] svg{height:58dvh}button svg{height:14dvh}}
  button{border-block:1px solid var(--line);background:none}header{flex-direction:row-reverse}h1{font-style:italic} @media(min-width:900px){div{grid-template-columns:2fr 1fr}button[aria-pressed=true]{grid-column:1}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
