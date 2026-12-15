<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { blur } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Tray', 'Reach', 'Drop'];
  const readings = ['Select a row', 'Lower the arm', 'Plant a seed'];
  let pos = $state(0);
</script>

<main>
  <header><small>Nursery robot</small><h1>Seed Drone</h1></header>
  <section aria-label="Nursery robot">
    {#key pos}
      <div in:blur={{amount:14, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <rect x="41" y="465" width="505" height="74" rx="21" fill="var(--shade)"/>{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <circle cx={97+j*79} cy="451" r="26" fill="var(--spot)"/>
        {/each}<g transform={'translate('+(149+pos*123)+' '+(91+pos*94)+')'}><path d="M0 -389V0L-56 79L-22 112M0 0L53 79L21 113" stroke="var(--ink)" stroke-width="31" fill="none"/></g>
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
  main { --paper: oklch(19.8% 0.055 295.8); --ink: oklch(92.5% 0.020 40.5); --spot: oklch(74.8% 0.120 359.4); --shade: oklch(67.0% 0.119 285.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; border-radius:50%; background:repeating-radial-gradient(circle,transparent 0 21px,color-mix(in oklch,var(--shade) 31%,transparent) 21px 24px) }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:left }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { justify-content:center; gap:3% } button { display:grid; place-items:center; align-content:center; gap:.6em; width:min(28vw,15dvh); aspect-ratio:1; border-radius:50% } button[aria-pressed=true]{box-shadow:0 0 0 4px var(--paper),0 0 0 6px var(--shade)}
  @media (min-width:960px) {
    main { grid-template-areas:"screen title" "screen keys" "screen readout"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 3.7s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { rotate:4deg } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
