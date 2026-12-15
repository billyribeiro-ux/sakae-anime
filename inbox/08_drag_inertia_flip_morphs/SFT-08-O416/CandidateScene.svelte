<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {flushSync} from 'svelte';
  import type {Attachment} from 'svelte/attachments';
  const names=["Rise", "Shift", "Cast", "Fall"];
  let active=$state(0);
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
        running.push(tile.animate([{transform:invert},{transform:'none'}],{duration:530,easing:'cubic-bezier(.2,.8,.25,1)'}));
      });
    };
    return stop;
  };
</script>

<main>
  <header><small>Waterwall</small><h1>Prismatic</h1></header>
  <div {@attach rail}>
    {#each names as name,k (name)}
      <button aria-pressed={active===k} onclick={()=>swap(k)}>
        <svg viewBox="0 0 240 200" aria-hidden="true">
          {#each Array(27) as _,j (j)}
  <path d={'M120 100L'+(j*11-12)+' 0L'+(258-j*11)+' 200Z'} fill={'hsl('+(230+80*k+j*4)+' 72% 66%)'} opacity=".68" transform={'rotate('+k*23+' 120 100)'}/>
{/each}
        </svg>
        {name}
      </button>
    {/each}
  </div>
</main>

<style>
  main {
    --paper:#210f36; --ink:#fceeff; --key:#fdaaee; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  button{border-radius:50% 50% 0 0;background:none}h1{font-size:clamp(3.1rem,9vw,8rem)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
