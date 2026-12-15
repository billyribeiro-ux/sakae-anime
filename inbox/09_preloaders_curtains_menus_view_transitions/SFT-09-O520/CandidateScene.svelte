<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';

  const labels = ['Arch', 'Tunnel', 'Pool'];
  const notes = ['Spinning mirrors', 'Pink and cobalt', 'Reflections at play'];
  let view = $state(0);
</script>

<main>
  <header><h1>Chromatic Park</h1><span>Light walk</span></header>
  <div aria-hidden="true">
    {#key view}
      <svg viewBox="0 0 800 800">
        {#each Array.from({length:21},(_,k)=>k) as j (j)}
          <g transform={`translate(${400},${390}) scale(${1.31-j*.061})`}>
            <g class="strand" style:animation-delay={-j*.14+'s'}><path d="M-220 374V-48A220 220 0 0 1 220 -48V374" stroke={'oklch(72% .19 '+(201+j*7+view*58)+')'} stroke-width="18" fill="none"/></g>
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
  <nav aria-label="Light walk">
    {#each labels as label, k (label)}
      <button aria-pressed={view===k} onclick={()=>view=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(24.2% 0.042 231.4); --ink: oklch(95.0% 0.034 314.1); --spot: oklch(75.1% 0.174 340.8); --shade: oklch(61.1% 0.186 279.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
  article { grid-area:copy; align-self:center; text-align:left }
  p { font:400 clamp(1rem,1.9vw,2.2rem) system-ui; margin-top:1em }
  div { grid-area:art; position:relative; min-height:0; overflow:hidden; box-shadow:1.4vw 1.4vw var(--shade) }
  svg { position:absolute; width:100%; height:100%; inset:0; }
  nav { grid-area:nav; display:flex; gap:7px; align-self:end }
  button { padding:.24em; font-size:clamp(.85rem,1.2vw,1.3rem) }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav {gap:0; border:2px solid; box-shadow:6px 6px var(--shade) } button { flex:1; border:0; border-radius:0; min-height:8dvh }
  @media (min-width:910px) {
    main { grid-template-areas:"head art" "copy art" "nav art"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; gap:6vw; padding:7dvh 6vw }
    h2 { font-size:min(6.39vw,14dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:open 1.16s cubic-bezier(.2,.72,.28,1) }
    .strand { transform-origin:center; transform-box:fill-box; animation:sway 3.3s ease-in-out infinite alternate }
    h2,p { animation:shift .76s ease-out }
    button { transition:height .4s, background .4s, color .4s, translate .4s, min-width .45s }
    @keyframes open { from { transform:perspective(850px) rotateY(-76deg) translateZ(155px) } }
    @keyframes sway { to { scale:1 .88 } }
    @keyframes shift { from { translate:0 .26em; opacity:.3 } }
  }
</style>
