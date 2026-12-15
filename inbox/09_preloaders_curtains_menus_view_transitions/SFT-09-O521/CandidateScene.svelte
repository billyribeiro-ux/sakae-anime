<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';

  const labels = ['Sleeper', 'Lounge', 'Diner'];
  const notes = ['A quiet berth', 'An evening drink', 'Breakfast at dawn'];
  let view = $state(0);
</script>

<main>
  <header><h1>Wagon Lit</h1><span>Rail passes</span></header>
  <div aria-hidden="true">
    {#key view}
      <svg viewBox="0 0 800 800">
        {#each Array.from({length:3},(_,k)=>k) as j (j)}
          <g transform={`translate(${20+j*265},${116+80*(j%2)})`}>
            <g class="strand" style:animation-delay={-j*.14+'s'}><rect x="0" width="231" height="490" y="0" rx="103" fill="var(--shade)"/><circle cx="117" cy={133+71*view} r="85" fill="var(--spot)"/><path d="M0 351L117 205L231 287V398Q123 587 0 398Z" fill="var(--ink)"/></g>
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
  <nav aria-label="Rail passes">
    {#each labels as label, k (label)}
      <button aria-pressed={view===k} onclick={()=>view=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(21.8% 0.039 278.3); --ink: oklch(96.9% 0.037 88.5); --spot: oklch(65.9% 0.174 33.4); --shade: oklch(46.6% 0.102 352.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:4dvh 6vw 6dvh; overflow:clip; display:grid; gap:3dvh;grid-template-areas:"head" "art" "nav" "copy"; grid-template-rows:auto 1fr auto auto }
  header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:1em }
  span { font:500 clamp(.78rem,1.2vw,1.3rem) system-ui; text-align:right }
  h1,h2,p { font-weight:inherit; margin:0 }
  h1 { font-size:clamp(1.25rem,2.6vw,3.2rem) }
  h2 { font-size:min(8.9vw,9dvh); letter-spacing:-.045em; line-height:1 }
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
    h2 { font-size:min(5.52vw,14dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:open 1.16s cubic-bezier(.2,.72,.28,1) }
    .strand { transform-origin:center; transform-box:fill-box; animation:sway 2.1s ease-in-out infinite alternate }
    h2,p { animation:shift .76s ease-out }
    button { transition:height .4s, background .4s, color .4s, translate .4s, min-width .45s }
    @keyframes open { from { clip-path:circle(22% at 40% 80%) } }
    @keyframes sway { to { translate:0 20px } }
    @keyframes shift { from { translate:0 .26em; opacity:.3 } }
  }
</style>
