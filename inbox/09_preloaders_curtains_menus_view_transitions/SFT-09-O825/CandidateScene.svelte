<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { scale } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Hold', 'Fill', 'Full'];
  const readings = ['Low reservoir', 'Half capacity', 'Upper mark'];
  let pos = $state(0);
</script>

<main>
  <header><small>Water model</small><h1>Delta Pump</h1></header>
  <section aria-label="Water model">
    {#key pos}
      <div in:scale={{start:1.7, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <rect x="111" y="42" width="373" height="519" rx="65" fill="var(--shade)"/><rect x="136" y={403-pos*141} width="321" height={126+pos*141} rx="12" fill="var(--spot)"/>{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <path d="M359 0H481" transform={'translate(0 '+(108+j*53)+')'} stroke="var(--ink)" stroke-width="11"/>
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
  main { --paper: oklch(90.4% 0.041 214.1); --ink: oklch(27.2% 0.071 281.8); --spot: oklch(45.2% 0.203 307.0); --shade: oklch(54.4% 0.072 257.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(154deg,transparent 0 30%,color-mix(in oklch,var(--spot) 28%,transparent) 30% 65%,transparent 65%);border:4px double }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:left }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { align-items:end; padding:5px; background:var(--shade); border-radius:7px; gap:5px; } button{display:grid; place-items:center; flex:1; border:0; min-height:8dvh; border-radius:6px} button[aria-pressed=true]{min-height:12dvh}
  @media (min-width:960px) {
    main { grid-template-areas:"screen title" "screen readout" "screen keys"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.5s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { scale:1.1 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
