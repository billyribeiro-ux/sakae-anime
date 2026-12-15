<script lang="ts">
  import '@fontsource-variable/newsreader';
  const names=["Gesso", "Wax", "Ochre", "Sand", "Chalk", "Slate"];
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
          Flip.from(state,{duration:0.64,scale:true,ease:'sine.inOut',absolute:false});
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
  <header><h1>Library</h1><small>Shelf Eleven</small></header>
  <p aria-live="polite">{active<0?"Select a plate to move it to the front.":names[active]+" · Select again to restore."}</p>
  <section {@attach layout}>
    {#each names as name,k (name)}
      <button aria-pressed={k===active} onclick={()=>change(k)}>
        <svg aria-hidden="true" viewBox="0 0 240 200">
          {#each Array(5) as _,j (j)}
  <circle cx={65+j*25} cy={69+12*k} r={46-3*j} fill="currentColor" opacity=".34"/>
{/each}
        </svg>
        <strong>{name}</strong>
      </button>
    {/each}
  </section>
</main>

<style>
  main {
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h1{font-style:italic}button{border-radius:8rem 8rem 0 0}strong{font-family:"Newsreader Variable",serif;font-size:1.2em}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
