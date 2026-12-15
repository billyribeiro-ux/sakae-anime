<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { scale } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Thin', 'Soft', 'Veil'];
  const readings = ['Narrow band', 'Wide scatter', 'Full diffuser'];
  let pos = $state(0);
</script>

<main>
  <header><small>Beam mixer</small><h1>Cold Light</h1></header>
  <section aria-label="Beam mixer">
    {#key pos}
      <div in:scale={{start:1.7, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <path d="M18 267H238M18 301H238M18 335H238" fill="none" stroke="var(--ink)" stroke-width="9" />{#each Array.from({length:23},(_,index)=>index) as j (j)}
          <path d="M278 300H674" stroke={'oklch(72% .22 '+(174+j*6)+')'} stroke-width="8" transform={'rotate('+((j-11)*(pos*2+1))+' 278 300)'}/>
        {/each}<ellipse cx="267" cy="300" rx="42" ry="227" fill="var(--shade)"/>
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
  main { --paper: oklch(92.3% 0.027 281.3); --ink: oklch(20.2% 0.045 283.5); --spot: oklch(55.5% 0.184 263.7); --shade: oklch(79.0% 0.054 301.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(154deg,transparent 0 30%,color-mix(in oklch,var(--spot) 28%,transparent) 30% 65%,transparent 65%);border:4px double }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:right }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { align-items:end; padding:5px; background:var(--shade); border-radius:7px; gap:5px; } button{display:grid; place-items:center; flex:1; border:0; min-height:8dvh; border-radius:6px} button[aria-pressed=true]{min-height:12dvh}
  @media (min-width:960px) {
    main { grid-template-areas:"screen title" "screen readout" "screen keys"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 4.1s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { scale:1.1 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
