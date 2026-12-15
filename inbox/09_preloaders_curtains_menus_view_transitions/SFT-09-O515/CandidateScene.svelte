<script lang="ts">
  import '@fontsource-variable/space-grotesk';

  const labels = ['Hot', 'Cool', 'Ice'];
  const notes = ['Volcanic stone', 'Still rainwater', 'A bracing rinse'];
  let view = $state(0);
</script>

<main>
  <header><h1>Ripple Bath</h1><span>Thermal circuit</span></header>
  <div aria-hidden="true">
    {#key view}
      <svg viewBox="0 0 800 800">
        {#each Array.from({length:16},(_,k)=>k) as j (j)}
          <g transform={`translate(${56*Math.cos(j+view)},${41+j*49})`}>
            <g class="strand" style:animation-delay={-j*.14+'s'}><path d="M-164 0Q-37 -67 104 0T374 0T644 0T950 0" fill="none" stroke={j%3?'var(--spot)':'var(--shade)'} stroke-width="31"/></g>
          </g>
        {/each}
      </svg>
    {/key}
  </div>
  <article aria-live="polite">
    {#key view}
      <h2>{labels[view]}</h2>
      <p>{notes[view]}</p>
    {/key}
  </article>
  <nav aria-label="Thermal circuit">
    {#each labels as label, k (label)}
      <button aria-pressed={view===k} onclick={()=>view=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(25.7% 0.036 265.6); --ink: oklch(98.3% 0.010 228.9); --spot: oklch(79.3% 0.106 256.6); --shade: oklch(68.2% 0.126 312.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:4dvh 6vw 6dvh; overflow:clip; display:grid; gap:3dvh;grid-template-areas:"head" "art" "nav" "copy"; grid-template-rows:auto 1fr auto auto }
  header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:1em }
  span { font:500 clamp(.78rem,1.2vw,1.3rem) system-ui; text-align:right }
  h1,h2,p { font-weight:inherit; margin:0 }
  h1 { font-size:clamp(1.25rem,2.6vw,3.2rem) }
  h2 { font-size:min(14vw,9dvh); letter-spacing:-.045em; line-height:1 }
  article { grid-area:copy; align-self:center; text-align:right }
  p { font:400 clamp(1rem,1.9vw,2.2rem) system-ui; margin-top:1em }
  div { grid-area:art; position:relative; min-height:0; overflow:hidden; border-radius:50%;background:var(--shade) }
  svg { position:absolute; width:100%; height:100%; inset:0; }
  nav { grid-area:nav; display:flex; gap:7px; align-self:end }
  button { padding:.24em; font-size:clamp(.85rem,1.2vw,1.3rem) }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { justify-content:space-evenly } button { aspect-ratio:1; border-radius:50%; width:min(24vw,13dvh) } button[aria-pressed=true]{translate:0 -12%;box-shadow:0 8px var(--spot)}
  @media (min-width:910px) {
    main { grid-template-areas:"art head" "art copy" "art nav"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; gap:6vw; padding:7dvh 6vw }
    h2 { font-size:min(8.68vw,14dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:open 1.16s cubic-bezier(.2,.72,.28,1) }
    .strand { transform-origin:center; transform-box:fill-box; animation:sway 2.9s ease-in-out infinite alternate }
    h2,p { animation:shift .76s ease-out }
    button { transition:height .4s, background .4s, color .4s, translate .4s, min-width .45s }
    @keyframes open { from { clip-path:circle(22% at 40% 80%) } }
    @keyframes sway { to { scale:1 .88 } }
    @keyframes shift { from { translate:0 .26em; opacity:.3 } }
  }
div { border-radius:55% 5% 55% 5%; background:repeating-linear-gradient(79deg,var(--spot) 0 1px,transparent 1px 12px) } 
 main {background:linear-gradient(162deg,var(--paper) 74%,var(--shade) 74%)}
 button {border-radius:8px;aspect-ratio:auto;height:4rem}
</style>
