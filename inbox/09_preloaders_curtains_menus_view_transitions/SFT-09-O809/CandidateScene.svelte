<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Base', 'Rise', 'Orbit'];
  const readings = ['At platform', 'Climbing', 'Above the plateau'];
  let pos = $state(0);
</script>

<main>
  <header><small>Rover flight</small><h1>Vector Dock</h1></header>
  <section aria-label="Rover flight">
    {#key pos}
      <div in:fly={{y:-175, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <path d="M0 474L155 397L379 498L552 398L604 504V593H0Z" fill="var(--shade)"/><g transform={'translate('+(161+pos*131)+' '+(341-pos*107)+')'}><path d="M-114 -26H105L73 27H-79Z" fill="var(--spot)"/><circle r="33" fill="var(--ink)"/><path d="M76 -37V-71M-79 -37V-71M-116 -70H-39M43 -70H117" stroke="var(--ink)" stroke-width="14"/></g><ellipse cx="300" cy="516" rx="144" ry="26" fill="var(--ink)"/>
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
  main { --paper: oklch(19.1% 0.060 286.7); --ink: oklch(96.6% 0.003 128.5); --spot: oklch(87.8% 0.189 127.4); --shade: oklch(54.1% 0.132 272.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(36deg,var(--shade),transparent 36% 70%,var(--shade));clip-path:polygon(0 0,91% 0,100% 13%,100% 100%,8% 100%,0 88%) }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:center }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav {flex-direction:column; align-items:end; gap:6px} button { display:flex; align-items:center; justify-content:space-between; width:72%; min-height:6dvh; padding:0 1em; font-size:clamp(1.1rem,2vw,2.5rem) } button[aria-pressed=true]{width:100%;background:var(--ink);color:var(--paper)}
  @media (min-width:960px) {
    main { grid-template-areas:"screen title" "screen readout" "screen keys"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 3.3s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { translate:0 19px } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
