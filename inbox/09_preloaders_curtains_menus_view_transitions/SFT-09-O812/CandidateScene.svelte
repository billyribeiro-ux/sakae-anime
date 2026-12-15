<script lang="ts">
  import '@fontsource-variable/archivo';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Blue', 'Red', 'Overprint'];
  const readings = ['Cobalt screen', 'Scarlet screen', 'Both passes'];
  let pos = $state(0);
</script>

<main>
  <header><small>Print alignment</small><h1>Linear Lab</h1></header>
  <section aria-label="Print alignment">
    {#key pos}
      <div in:fly={{x:150, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          {#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(68+j*(pos===2?41:154))+' '+(103+pos*17*j)+')'}><rect width="309" height="355" fill={j?'var(--shade)':'var(--spot)'} opacity={pos===j||pos===2?.83:.19}/><circle cx="152" cy="161" r="115" fill="none" stroke="var(--ink)" stroke-width="4"/></g>
        {/each}<path d="M81 21V96M42 58H126M495 451V539M449 495H544" fill="none" stroke="var(--ink)" stroke-width="9" />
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
  main { --paper: oklch(41.4% 0.188 261.8); --ink: oklch(95.7% 0.027 95.3); --spot: oklch(87.5% 0.170 98.5); --shade: oklch(18.9% 0.019 235.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:repeating-linear-gradient(0deg,transparent 0 11px,color-mix(in oklch,var(--ink) 19%,transparent) 11px 12px);border-inline:1px solid }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:center }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { flex-direction:column; border:1px solid; padding:4px; gap:4px } button {display:flex; justify-content:space-between;align-items:center;min-height:6dvh;font-size:clamp(1rem,2.2vw,2.4rem);border:0;border-radius:0;padding:0 .8em}
  @media (min-width:960px) {
    main { grid-template-areas:"screen title" "screen keys" "screen readout"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 4.5s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { translate:-13px 0 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
