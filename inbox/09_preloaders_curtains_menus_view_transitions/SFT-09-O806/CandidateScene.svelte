<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { scale } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Left', 'Middle', 'Right'];
  const readings = ['Dock one', 'Dock two', 'Dock three'];
  let pos = $state(0);
</script>

<main>
  <header><small>Harbour display</small><h1>Rig Eleven</h1></header>
  <section aria-label="Harbour display">
    {#key pos}
      <div in:scale={{start:.42, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <path d="M57 557L130 90H491L552 557M116 94L312 207L493 89M130 90L312 30L493 90" fill="none" stroke="var(--ink)" stroke-width="31" /><g transform={'translate('+(151+pos*148)+' 0)'}><path d="M0 91V373" stroke="var(--shade)" stroke-width="13"/><rect x="-53" y="364" width="111" height="121" fill="var(--spot)"/><path stroke="var(--paper)" stroke-width="9" d="M-28 381V474M0 381V474M28 381V474"/></g>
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
  main { --paper: oklch(21.1% 0.004 164.7); --ink: oklch(94.4% 0.017 99.6); --spot: oklch(58.6% 0.141 37.8); --shade: oklch(67.6% 0.022 145.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; overflow:clip; height:100dvh; display:grid; gap:3dvh; padding:5dvh 6vw; grid-template-areas:"title" "keys" "screen" "readout"; grid-template-rows:auto auto 1fr auto }
  header { grid-area:title; text-align:center }
  small,span { font:600 clamp(.77rem,1.05vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.13em }
  h1,h2 { font-weight:inherit; line-height:1.02; margin:.18em 0 0 }
  h1 { font-size:clamp(1.8rem,9vw,5.5rem) }
  h2 { font-size:clamp(1.4rem,3.6vw,4.9rem) }
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(0deg,color-mix(in oklch,var(--ink) 16%,transparent),transparent 76%);border-radius:24px; border:1px solid }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:center }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { gap:7px; justify-content:space-between; } button { flex:1; display:grid; place-items:center; min-height:9dvh; border-radius:15px; box-shadow:0 7px var(--shade) } button[aria-pressed=true]{box-shadow:0 1px var(--shade);translate:0 6px}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "readout screen" "keys screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 4.5s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { scale:.91 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
