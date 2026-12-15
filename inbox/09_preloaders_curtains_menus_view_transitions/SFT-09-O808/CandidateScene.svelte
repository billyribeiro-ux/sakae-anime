<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { blur } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Mist', 'Shower', 'Sun'];
  const readings = ['Fine droplets', 'Water cycle', 'Warm leaves'];
  let pos = $state(0);
</script>

<main>
  <header><small>Climate model</small><h1>Canopy One</h1></header>
  <section aria-label="Climate model">
    {#key pos}
      <div in:blur={{amount:14, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <circle cx="301" cy="177" r="112" fill="var(--spot)"/>{#each Array.from({length:31},(_,index)=>index) as j (j)}
          <path d="M0 0L-18 38" stroke={pos===2?'var(--paper)':'var(--ink)'} stroke-width={pos?7:2} transform={'translate('+(j*89%560+38)+' '+(j*73%344)+')'}/>
        {/each}<path d="M23 310Q284 281 310 519Q323 369 585 318Q555 531 292 544Q79 541 23 310" fill="var(--shade)"/>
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
  main { --paper: oklch(27.0% 0.051 144.9); --ink: oklch(94.7% 0.104 105.3); --spot: oklch(83.5% 0.138 73.3); --shade: oklch(57.9% 0.090 149.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
    main { grid-template-areas:"screen title" "screen keys" "screen readout"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.9s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { rotate:4deg } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
