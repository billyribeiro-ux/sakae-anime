<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { scale } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Rose', 'Sea', 'Split'];
  const readings = ['Red light', 'Blue light', 'Two channels'];
  let pos = $state(0);
</script>

<main>
  <header><small>Spectrum control</small><h1>Iris Desk</h1></header>
  <section aria-label="Spectrum control">
    {#key pos}
      <div in:scale={{start:1.7, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          {#each Array.from({length:32},(_,index)=>index) as j (j)}
          <path d="M-59 -257H49L161 0L6 -42Z" fill={'oklch(68% .22 '+(pos===0?319+j:pos===1?178+j:129+j*6)+')'} transform={'translate(300 300) rotate('+(j*11.25)+')'}/>
        {/each}<circle cx="300" cy="300" r="93" fill="var(--ink)"/>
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
  main { --paper: oklch(91.2% 0.050 300.6); --ink: oklch(23.6% 0.064 299.1); --spot: oklch(55.0% 0.209 326.9); --shade: oklch(52.6% 0.185 275.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
    main { grid-template-areas:"screen title" "screen keys" "screen readout"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.9s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { scale:1.1 } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
</style>
