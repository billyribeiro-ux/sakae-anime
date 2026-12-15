<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';

  const labels = ['Dock', 'Deck', 'Signal'];
  const notes = ['Cargo and cranes', 'Working boats', 'Lantern at dusk'];
  let view = $state(0);
</script>

<main>
  <header><h1>Pier Eight</h1><span>Harbour levels</span></header>
  <div aria-hidden="true">
    {#key view}
      <svg viewBox="0 0 800 800">
        {#each Array.from({length:11},(_,k)=>k) as j (j)}
          <g transform={`translate(${j*74-124},${104*Math.sin(j)})`}>
            <g class="strand" style:animation-delay={-j*.14+'s'}><path d="M0 785V120H206L0 304M0 577L94 785" fill="none" stroke={j%2?'var(--shade)':'var(--ink)'} stroke-width="17"/><rect x="173" y="124" width="59" height={51+44*view} fill="var(--spot)"/></g>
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
  <nav aria-label="Harbour levels">
    {#each labels as label, k (label)}
      <button aria-pressed={view===k} onclick={()=>view=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(25.8% 0.004 308.3); --ink: oklch(93.6% 0.015 80.7); --spot: oklch(80.0% 0.073 72.7); --shade: oklch(49.6% 0.095 44.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:4dvh 6vw 6dvh; overflow:clip; display:grid; gap:3dvh;grid-template-areas:"head" "art" "nav" "copy"; grid-template-rows:auto 1fr auto auto }
  header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:1em }
  span { font:500 clamp(.78rem,1.2vw,1.3rem) system-ui; text-align:right }
  h1,h2,p { font-weight:inherit; margin:0 }
  h1 { font-size:clamp(1.25rem,2.6vw,3.2rem) }
  h2 { font-size:min(10.3vw,9dvh); letter-spacing:-.045em; line-height:1 }
  article { grid-area:copy; align-self:center; text-align:left }
  p { font:400 clamp(1rem,1.9vw,2.2rem) system-ui; margin-top:1em }
  div { grid-area:art; position:relative; min-height:0; overflow:hidden; clip-path:polygon(11% 0,100% 0,89% 100%,0 100%) }
  svg { position:absolute; width:100%; height:100%; inset:0; }
  nav { grid-area:nav; display:flex; gap:7px; align-self:end }
  button { padding:.24em; font-size:clamp(.85rem,1.2vw,1.3rem) }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { flex-direction:column; align-items:end } button { min-width:44%; min-height:6.4dvh; font-size:clamp(1rem,1.7vw,2rem); text-align:center; } button[aria-pressed=true]{min-width:100%;letter-spacing:.1em}
  @media (min-width:910px) {
    main { grid-template-areas:"head art" "copy art" "nav art"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; gap:6vw; padding:7dvh 6vw }
    h2 { font-size:min(6.39vw,14dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:open 1.16s cubic-bezier(.2,.72,.28,1) }
    .strand { transform-origin:center; transform-box:fill-box; animation:sway 2.5s ease-in-out infinite alternate }
    h2,p { animation:shift .76s ease-out }
    button { transition:height .4s, background .4s, color .4s, translate .4s, min-width .45s }
    @keyframes open { from { clip-path:polygon(18% 0,28% 0,12% 100%,2% 100%) } }
    @keyframes sway { to { translate:0 20px } }
    @keyframes shift { from { translate:0 .26em; opacity:.3 } }
  }
</style>
