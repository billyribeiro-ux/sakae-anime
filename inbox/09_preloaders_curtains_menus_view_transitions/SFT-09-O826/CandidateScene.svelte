<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { scale } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Pairs', 'Rows', 'Round'];
  const readings = ['Conversations', 'Lecture', 'Discussion'];
  let pos = $state(0);
</script>

<main>
  <header><small>Seat planner</small><h1>Plank Hall</h1></header>
  <section aria-label="Seat planner">
    {#key pos}
      <div in:scale={{start:.42, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <rect x="-41" y="-35" width="82" height="70" rx="13" fill={j%3?'var(--shade)':'var(--spot)'} transform={'translate('+(pos===2?299+216*Math.cos(j*.5236):99+j%4*128)+' '+(pos===2?299+216*Math.sin(j*.5236):103+Math.floor(j/4)*173+(pos===0?j%2*54:0))+')'}/>
        {/each}
        </svg>
      </div>
    {/key}
  </section>
  <article aria-live="polite">
    <span>{controls[pos]}</span>
    {#key pos}
      <h2>{readings[pos]}</h2>
    {/key}
  </article>
  <nav aria-label="Display setting">
    {#each controls as label, j (label)}
      <button aria-pressed={j===pos} onclick={()=>pos=j}>
        <small>0{j+1}</small> {label}
      </button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(25.8% 0.004 308.3); --ink: oklch(93.6% 0.015 80.7); --spot: oklch(80.0% 0.073 72.7); --shade: oklch(49.6% 0.095 44.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; overflow:clip; height:100dvh; display:grid; gap:3dvh; padding:5dvh 6vw; grid-template-areas:"title" "readout" "screen" "keys"; grid-template-rows:auto auto 1fr auto }
  header { grid-area:title; text-align:right }
  small,span { font:600 clamp(.77rem,1.05vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.13em }
  h1,h2 { font-weight:inherit; line-height:1.02; margin:.18em 0 0 }
  h1 { font-size:clamp(1.8rem,9vw,5.5rem) }
  h2 { font-size:clamp(1.4rem,3.6vw,4.9rem) }
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(0deg,color-mix(in oklch,var(--ink) 16%,transparent),transparent 76%);border-radius:24px; border:1px solid }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:right }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { gap:7px; justify-content:space-between; } button { flex:1; display:grid; place-items:center; min-height:9dvh; border-radius:15px; box-shadow:0 7px var(--shade) } button[aria-pressed=true]{box-shadow:0 1px var(--shade);translate:0 6px}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "readout screen" "keys screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.9s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { scale:.91 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
