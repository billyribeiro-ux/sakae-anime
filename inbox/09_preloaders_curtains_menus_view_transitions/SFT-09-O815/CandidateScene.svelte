<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { scale } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Near', 'Street', 'Far'];
  const readings = ['Portrait lens', 'Normal lens', 'Distant detail'];
  let pos = $state(0);
</script>

<main>
  <header><small>Focal study</small><h1>Lens House</h1></header>
  <section aria-label="Focal study">
    {#key pos}
      <div in:scale={{start:1.7, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <rect x="38" y="133" width="198" height="349" rx="31" fill="var(--ink)"/><circle cx="124" cy="198" r="26" fill="var(--spot)"/>{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <ellipse rx="58" ry={125+15*j} cx={216+j*(44+24*pos)} cy="308" fill={j%2?'var(--shade)':'var(--spot)'} stroke="var(--paper)" stroke-width="8"/>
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
  main { --paper: oklch(19.9% 0.043 264.6); --ink: oklch(95.3% 0.022 260.7); --spot: oklch(88.8% 0.150 174.8); --shade: oklch(52.3% 0.140 275.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(154deg,transparent 0 30%,color-mix(in oklch,var(--spot) 28%,transparent) 30% 65%,transparent 65%);border:4px double }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:center }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { align-items:end; padding:5px; background:var(--shade); border-radius:7px; gap:5px; } button{display:grid; place-items:center; flex:1; border:0; min-height:8dvh; border-radius:6px} button[aria-pressed=true]{min-height:12dvh}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "keys screen" "readout screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 3.3s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { scale:1.1 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
