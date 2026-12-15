<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';

  const labels = ['Mulberry', 'Bamboo', 'Rice'];
  const notes = ['Long ivory fibres', 'Warm and stiff', 'Almost transparent'];
  let view = $state(0);
</script>

<main>
  <header><h1>The Paper Sea</h1><span>Paper stocks</span></header>
  <div aria-hidden="true">
    {#key view}
      <svg viewBox="0 0 800 800">
        {#each Array.from({length:19},(_,k)=>k) as j (j)}
          <g transform={`translate(${269+j*14},${324+j*10}) rotate(${(view+1)*j})`}>
            <g class="strand" style:animation-delay={-j*.14+'s'}><path d="M-177 -222Q32 -282 178 -182V244L-21 180L-177 220Z" fill={j%3?'var(--spot)':'var(--shade)'} stroke="var(--paper)" stroke-width="4" fill-rule="evenodd"/></g>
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
  <nav aria-label="Paper stocks">
    {#each labels as label, k (label)}
      <button aria-pressed={view===k} onclick={()=>view=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(30.0% 0.051 20.5); --ink: oklch(94.2% 0.028 86.6); --spot: oklch(73.8% 0.137 37.6); --shade: oklch(59.8% 0.033 142.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:4dvh 6vw 6dvh; overflow:clip; display:grid; gap:3dvh;grid-template-areas:"head" "copy" "art" "nav"; grid-template-rows:auto auto 1fr auto }
  header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:1em }
  span { font:500 clamp(.78rem,1.2vw,1.3rem) system-ui; text-align:right }
  h1,h2,p { font-weight:inherit; margin:0 }
  h1 { font-size:clamp(1.25rem,2.6vw,3.2rem) }
  h2 { font-size:min(7.8vw,9dvh); letter-spacing:-.045em; line-height:1 }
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
    h2 { font-size:min(4.84vw,14dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:open 1.16s cubic-bezier(.2,.72,.28,1) }
    .strand { transform-origin:center; transform-box:fill-box; animation:sway 2.1s ease-in-out infinite alternate }
    h2,p { animation:shift .76s ease-out }
    button { transition:height .4s, background .4s, color .4s, translate .4s, min-width .45s }
    @keyframes open { from { translate:0 -50%;scale:1 .41 } }
    @keyframes sway { to { scale:.86 } }
    @keyframes shift { from { translate:0 .26em; opacity:.3 } }
  }
</style>
