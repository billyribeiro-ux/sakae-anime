<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { blur } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Dry', 'Fire', 'Cool'];
  const readings = ['Surface air', 'Kiln heat', 'Resting stage'];
  let pos = $state(0);
</script>

<main>
  <header><small>Kiln model</small><h1>Ceramic Lab</h1></header>
  <section aria-label="Kiln model">
    {#key pos}
      <div in:blur={{amount:14, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <path d="M84 523V246C84 -55 516 -55 516 246V523Z" fill="var(--ink)"/><path d="M143 484V266C151 16 447 16 457 266V484Z" fill="var(--shade)"/><g transform={'translate(300 417) scale('+(pos===1?1.1:.64)+')'}><path d="M-59 0Q-158 -201 -54 -124L26 -307L87 -47L51 0Z" fill={pos===2?'var(--paper)':'var(--spot)'}/></g>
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
  main { --paper: oklch(22.3% 0.029 60.8); --ink: oklch(93.7% 0.040 80.9); --spot: oklch(78.9% 0.112 69.2); --shade: oklch(57.7% 0.149 40.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; border-radius:50%; background:repeating-radial-gradient(circle,transparent 0 21px,color-mix(in oklch,var(--shade) 31%,transparent) 21px 24px) }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:right }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { justify-content:center; gap:3% } button { display:grid; place-items:center; align-content:center; gap:.6em; width:min(28vw,15dvh); aspect-ratio:1; border-radius:50% } button[aria-pressed=true]{box-shadow:0 0 0 4px var(--paper),0 0 0 6px var(--shade)}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "keys screen" "readout screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 4.1s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { rotate:4deg } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
