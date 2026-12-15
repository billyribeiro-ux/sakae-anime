<script lang="ts">
  import '@fontsource-variable/archivo';
  const names = ["Drone", "Drums", "Phase", "Click"];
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
          Flip.from(state,{duration:0.48,scale:true,ease:'back.out(1.1)',absolute:false});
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
  <header><small>Noon Service</small><span>Choose a print</span></header>
  <h1>Beats</h1>
  <section {@attach layout}>
    {#each names as name,k (name)}
      <button onclick={()=>change(k)} aria-pressed={active===k}>
        <svg viewBox="0 0 240 200" aria-hidden="true">
        {#each Array(37) as _,j (j)}
          <rect x={j*7-7} y={80+60*Math.sin(k+j*.42)} width="6" height={40+26*Math.cos(k*.17+j*.44)} fill="currentColor"/>
        {/each}
      </svg>
        <span>{name}</span>
      </button>
    {/each}
  </section>
</main>

<style>
  main {
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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

  h1 {font-weight:940;font-size:clamp(4.5rem,12vw,12rem)}svg {border:2px solid currentColor}button:nth-child(2n){color:var(--key)}
  svg{animation:open 1.2s cubic-bezier(.17,.66,.2,1) both}
  @keyframes open {from{opacity:.5;transform:translateX(-23px)}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
