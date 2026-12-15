<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { blur } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Foyer', 'Gallery', 'Sky bar'];
  const readings = ['Ground floor', 'Level two', 'Roof terrace'];
  let pos = $state(0);
</script>

<main>
  <header><small>Museum lift</small><h1>Great Hall</h1></header>
  <section aria-label="Museum lift">
    {#key pos}
      <div in:blur={{amount:14, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <rect x="137" y="19" width="328" height="565" rx="31" fill="var(--ink)"/><rect x="172" y="48" width="260" height="493" rx="18" fill="var(--paper)"/>{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <rect x="183" y={65+j*157} width="237" height="141" fill={pos===2-j?'var(--spot)':'var(--shade)'}/>
        {/each}<path d="M249 0H342V112H249Z" fill="var(--ink)" transform={'translate(0 '+(393-pos*157)+')'}/>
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
  main { --paper: oklch(90.0% 0.029 84.6); --ink: oklch(29.8% 0.023 49.8); --spot: oklch(51.3% 0.108 50.5); --shade: oklch(74.7% 0.072 85.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; border-radius:50%; background:repeating-radial-gradient(circle,transparent 0 21px,color-mix(in oklch,var(--shade) 31%,transparent) 21px 24px) }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:center }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { justify-content:center; gap:3% } button { display:grid; place-items:center; align-content:center; gap:.6em; width:min(28vw,15dvh); aspect-ratio:1; border-radius:50% } button[aria-pressed=true]{box-shadow:0 0 0 4px var(--paper),0 0 0 6px var(--shade)}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "keys screen" "readout screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 3.3s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { rotate:4deg } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
