<script lang="ts">
  import '@fontsource-variable/newsreader';

  const labels = ['Wheel', 'Kiln', 'Finish'];
  const notes = ['Throwing vessels', 'A slow firing', 'Hand painted details'];
  let view = $state(0);
</script>

<main>
  <header><h1>Valley Studio</h1><span>Ceramics</span></header>
  <div aria-hidden="true">
    {#key view}
      <svg viewBox="0 0 800 800">
        {#each Array.from({length:7},(_,k)=>k) as j (j)}
          <g transform={`translate(${122+j*95},${290+j%2*247}) scale(${.73+view*.09})`}>
            <g class="strand" style:animation-delay={-j*.14+'s'}><path d="M-72 -262H72V-174C77 -71 181 -96 185 74Q199 128 91 204H-91Q-260 11 -111 -84Q-72 -126 -72 -189Z" fill={j%3?'var(--spot)':'var(--shade)'} stroke="var(--paper)" stroke-width="4" fill-rule="evenodd"/></g>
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
  <nav aria-label="Ceramics">
    {#each labels as label, k (label)}
      <button aria-pressed={view===k} onclick={()=>view=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(90.0% 0.029 84.6); --ink: oklch(29.8% 0.023 49.8); --spot: oklch(51.3% 0.108 50.5); --shade: oklch(74.7% 0.072 85.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:4dvh 6vw 6dvh; overflow:clip; display:grid; gap:3dvh;grid-template-areas:"head" "copy" "art" "nav"; grid-template-rows:auto auto 1fr auto }
  header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:1em }
  span { font:500 clamp(.78rem,1.2vw,1.3rem) system-ui; text-align:right }
  h1,h2,p { font-weight:inherit; margin:0 }
  h1 { font-size:clamp(1.25rem,2.6vw,3.2rem) }
  h2 { font-size:min(10.3vw,9dvh); letter-spacing:-.045em; line-height:1 }
  article { grid-area:copy; align-self:center; text-align:right }
  p { font:400 clamp(1rem,1.9vw,2.2rem) system-ui; margin-top:1em }
  div { grid-area:art; position:relative; min-height:0; overflow:hidden; mask-image:linear-gradient(0deg,transparent,black 12% 88%,transparent) }
  svg { position:absolute; width:100%; height:100%; inset:0; }
  nav { grid-area:nav; display:flex; gap:7px; align-self:end }
  button { padding:.24em; font-size:clamp(.85rem,1.2vw,1.3rem) }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { gap:0; border-radius:8rem; padding:6px; border:1px solid } button { border:0; flex:1; border-radius:8rem; min-height:6.8dvh }
  @media (min-width:910px) {
    main { grid-template-areas:"art head" "art copy" "art nav"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; gap:6vw; padding:7dvh 6vw }
    h2 { font-size:min(6.39vw,14dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:open 1.16s cubic-bezier(.2,.72,.28,1) }
    .strand { transform-origin:center; transform-box:fill-box; animation:sway 2.9s ease-in-out infinite alternate }
    h2,p { animation:shift .76s ease-out }
    button { transition:height .4s, background .4s, color .4s, translate .4s, min-width .45s }
    @keyframes open { from { translate:0 -50%;scale:1 .41 } }
    @keyframes sway { to { rotate:5deg } }
    @keyframes shift { from { translate:0 .26em; opacity:.3 } }
  }
</style>
