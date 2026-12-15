<script lang="ts">
  import '@fontsource-variable/fraunces';
  const names = ["Stem", "Leaf", "Seed", "Bud"];
  import {tick} from 'svelte';
  import {gsap} from 'gsap';
  import {Flip} from 'gsap/Flip';
  import type {Attachment} from 'svelte/attachments';
  let active = $state(-1);
  let change:(index:number)=>void = ()=>{};
  const layout:Attachment<HTMLElement> = node=>{
    gsap.registerPlugin(Flip);
    const ctx=gsap.context(()=>{},node);
    const tiles=Array.from(node.querySelectorAll('button'));
    let alive=true;
    change=async index=>{
      const state=Flip.getState(tiles);
      active=active===index?-1:index;
      await tick();
      if(alive&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        ctx.add(()=>{
          Flip.from(state,{duration:0.6,scale:true,ease:'sine.inOut',absolute:false});
        });
      }
    };
    return ()=>{
      alive=false;
      ctx.revert();
      if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  };
</script>

<main>
  <h1>Grafts</h1>
  <section {@attach layout}>
    {#each names as name,k (name)}
      <button onclick={()=>change(k)} aria-pressed={active===k}>
        <svg viewBox="0 0 240 200" aria-hidden="true">
        {#each Array(9+k*2) as _,j (j)}
          <ellipse rx={21+k*3} ry="45" cx="122" cy="59" transform={'rotate('+(j*(360/(9+k*2)))+' 120 100)'} fill="currentColor" opacity=".55"/>
        {/each}
        <circle cx="120" cy="100" r={12+k*7} fill="var(--wash)"/>
      </svg>
        <span>{name}</span>
      </button>
    {/each}
  </section>
  <header><small>Orange Floor</small><span>Choose a print</span></header>
</main>

<style>
  main {
    --paper:#f2e3ed; --ink:#4a2244; --key:#7f2a5e; --on:#fef2df; --wash:#c68e8c; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4.5vw,78px);display:grid;gap:clamp(22px,3vw,52px);align-content:center;grid-template-columns:minmax(0,1fr)}
  header {display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap}
  small{font:600 clamp(11px,1vw,15px)/1.3 monospace;letter-spacing:.1em;text-transform:uppercase}
  svg{display:block;width:100%}
  @media(min-width:768px){main{padding-inline:6vw}}
  section{display:grid;gap:1rem;grid-template-columns:repeat(2,minmax(0,1fr))}
  button{padding:0;border:0;text-align:left;transition:color .32s}
  button[aria-pressed=true]{grid-column:1/-1;grid-row:1;display:grid;justify-items:center}
  svg{background:var(--soft);height:clamp(128px,22dvh,280px)}
  span{display:block;line-height:2.1;font-weight:650}
  button[aria-pressed=true] svg{height:38dvh;background:var(--key);color:var(--on)}
  @media(min-width:900px){section{grid-template-columns:repeat(4,minmax(0,1fr))}svg{height:36dvh}
  section:has([aria-pressed=true]) {grid-template-columns:2.4fr 1fr}
  button[aria-pressed=true] {grid-column:1;grid-row:1/span 3}
  button[aria-pressed=true] svg{height:58dvh}
  button[aria-pressed=false] svg {height:14dvh}
  section:not(:has([aria-pressed=true])) button svg {height:36dvh}}

  button {background:var(--soft);border-radius:50% 50% 0 0;overflow:hidden;text-align:center}button:nth-child(even) svg{color:var(--key)} h1{font-style:italic}
  svg{animation:open 1.2s cubic-bezier(.17,.66,.2,1) both}
  @keyframes open {from{opacity:.5;transform:scale(.72)}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
