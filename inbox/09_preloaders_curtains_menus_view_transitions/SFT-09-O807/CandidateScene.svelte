<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Clear', 'Reed', 'Dusk'];
  const readings = ['Open shutters', 'Afternoon shade', 'Evening screen'];
  let pos = $state(0);
</script>

<main>
  <header><small>Shade controls</small><h1>Screen House</h1></header>
  <section aria-label="Shade controls">
    {#key pos}
      <div in:fly={{x:150, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <circle cx="300" cy="300" r="235" fill="var(--spot)"/><path d="M45 544V51H555V544M53 542H555" fill="none" stroke="var(--ink)" stroke-width="21" />{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <rect x="55" y={64+j*47} width="491" height={8+pos*18} fill="var(--shade)"/>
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
  main { --paper: oklch(91.7% 0.032 73.5); --ink: oklch(27.9% 0.021 196.0); --spot: oklch(47.9% 0.184 30.5); --shade: oklch(59.4% 0.038 170.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; overflow:clip; height:100dvh; display:grid; gap:3dvh; padding:5dvh 6vw; grid-template-areas:"title" "screen" "readout" "keys"; grid-template-rows:auto 1fr auto auto }
  header { grid-area:title; text-align:left }
  small,span { font:600 clamp(.77rem,1.05vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.13em }
  h1,h2 { font-weight:inherit; line-height:1.02; margin:.18em 0 0 }
  h1 { font-size:clamp(1.8rem,9vw,5.5rem) }
  h2 { font-size:clamp(1.4rem,3.6vw,4.9rem) }
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:repeating-linear-gradient(0deg,transparent 0 11px,color-mix(in oklch,var(--ink) 19%,transparent) 11px 12px);border-inline:1px solid }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:left }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { flex-direction:column; border:1px solid; padding:4px; gap:4px } button {display:flex; justify-content:space-between;align-items:center;min-height:6dvh;font-size:clamp(1rem,2.2vw,2.4rem);border:0;border-radius:0;padding:0 .8em}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "keys screen" "readout screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.5s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { translate:-13px 0 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
