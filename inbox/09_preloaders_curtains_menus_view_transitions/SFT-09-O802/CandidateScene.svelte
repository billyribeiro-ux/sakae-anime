<script lang="ts">
  import '@fontsource-variable/archivo';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Loop', 'East', 'North'];
  const readings = ['City centre', 'River crossing', 'Museum spur'];
  let pos = $state(0);
</script>

<main>
  <header><small>Tram model</small><h1>Rail Router</h1></header>
  <section aria-label="Tram model">
    {#key pos}
      <div in:fly={{x:150, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <path d="M153 154V435H448V146H155M305 154V27M447 293H561" fill="none" stroke="var(--shade)" stroke-width="58" /><circle cx="153" cy="435" r="39" fill="var(--ink)"/><circle cx="448" cy="435" r="39" fill="var(--ink)"/><circle cx="153" cy="154" r="39" fill="var(--ink)"/><circle cx="448" cy="146" r="39" fill="var(--ink)"/><path d={["M153 154V435H448V146H155","M153 154V435H448V293H560","M153 435V154H305V27"][pos]} stroke="var(--spot)" fill="none" stroke-width="23"/>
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
  main { --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:repeating-linear-gradient(0deg,transparent 0 11px,color-mix(in oklch,var(--ink) 19%,transparent) 11px 12px);border-inline:1px solid }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:right }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { flex-direction:column; border:1px solid; padding:4px; gap:4px } button {display:flex; justify-content:space-between;align-items:center;min-height:6dvh;font-size:clamp(1rem,2.2vw,2.4rem);border:0;border-radius:0;padding:0 .8em}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "readout screen" "keys screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.9s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { translate:-13px 0 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
