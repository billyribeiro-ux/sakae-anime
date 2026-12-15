<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Scout', 'Wide', 'Deep'];
  const readings = ['Local link', 'Regional link', 'Long baseline'];
  let pos = $state(0);
</script>

<main>
  <header><small>Orbital relay</small><h1>West Beacon</h1></header>
  <section aria-label="Orbital relay">
    {#key pos}
      <div in:fly={{y:-175, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <path d="M96 90Q199 472 457 279Z" fill="var(--shade)"/><path d="M223 271L29 558M223 271L348 558M222 278L338 57" fill="none" stroke="var(--ink)" stroke-width="21" /><circle cx="338" cy="57" r="32" fill="var(--spot)"/>{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <path d="M308 119Q389 112 429 209" fill="none" stroke="var(--spot)" stroke-width={6+pos*4} transform={'translate('+(j*29)+' '+(j*22)+')'}/>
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
  main { --paper: oklch(94.4% 0.039 83.8); --ink: oklch(25.4% 0.075 260.2); --spot: oklch(47.2% 0.206 261.1); --shade: oklch(69.3% 0.205 41.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(36deg,var(--shade),transparent 36% 70%,var(--shade));clip-path:polygon(0 0,91% 0,100% 13%,100% 100%,8% 100%,0 88%) }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:left }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav {flex-direction:column; align-items:end; gap:6px} button { display:flex; align-items:center; justify-content:space-between; width:72%; min-height:6dvh; padding:0 1em; font-size:clamp(1.1rem,2vw,2.5rem) } button[aria-pressed=true]{width:100%;background:var(--ink);color:var(--paper)}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "keys screen" "readout screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.5s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { translate:0 19px } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
