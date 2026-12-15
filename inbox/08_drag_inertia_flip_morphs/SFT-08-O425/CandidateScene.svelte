<script lang="ts">
  import '@fontsource-variable/fraunces';
  const names=["Fern", "Oak", "Willow", "Pear", "Reed", "Elm"];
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
          Flip.from(state,{duration:0.92,scale:true,ease:'power2.out',absolute:false});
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
  <header><h1>Leaves</h1><small>Willow Days</small></header>
  <p aria-live="polite">{active<0?"Select a plate to move it to the front.":names[active]+" · Select again to restore."}</p>
  <section {@attach layout}>
    {#each names as name,k (name)}
      <button aria-pressed={k===active} onclick={()=>change(k)}>
        <svg aria-hidden="true" viewBox="0 0 240 200">
          {#each Array(k+5) as _,j (j)}
  <path d="M120 100Q80 40 120 17Q160 40 120 100" fill="currentColor" transform={'rotate('+360/(k+5)*j+' 120 100)'}/>
{/each}
        </svg>
        <strong>{name}</strong>
      </button>
    {/each}
  </section>
</main>

<style>
  main {
    --paper:#f2e3ed; --ink:#4a2244; --key:#7f2a5e; --on:#fef2df; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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

  section {display:flex;flex-wrap:wrap;gap:.56rem}
  button {flex:1 1 28%;padding:.5em;min-width:0;background:var(--soft);border:0}
  button:nth-child(odd){background:var(--key);color:var(--on)}
  button[aria-pressed=true] {order:-1;flex-basis:100%}
  button[aria-pressed=true] svg{height:32dvh}
  svg {height:18dvh;animation:fan 1.25s ease both}
  p {margin:0}
  @keyframes fan {from{transform:scale(.7) rotate(-22deg);opacity:.25}}
  @media(min-width:900px){section{flex-wrap:nowrap}button{flex:1 1 0}svg{height:39dvh}button[aria-pressed=true]{flex:3 1 0}button[aria-pressed=true] svg {height:39dvh}}
  button{border-radius:2em}button:nth-child(odd){background:var(--ink);color:var(--paper)}h1{font-style:italic}@media(min-width:900px){section {display:grid;grid-template-columns:repeat(3,1fr)}button[aria-pressed=true]{grid-column:span 2}button svg,button[aria-pressed=true] svg{height:19dvh}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
