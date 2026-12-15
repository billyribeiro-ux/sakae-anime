<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';

  const labels = ['Crew', 'Cargo', 'Path'];
  const notes = ['Flight assignments', 'Research payloads', 'Orbital parameters'];
  let view = $state(0);
</script>

<main>
  <header><h1>Orbit Desk</h1><span>Mission notes</span></header>
  <div aria-hidden="true">
    {#key view}
      <svg viewBox="0 0 800 800">
        <path d="M-15 425L785 261L-15 673Z" fill="var(--spot)"/>
        <circle cx="407" cy="384" r="184" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/>
        {#each Array.from({length:8},(_,k)=>k) as j (j)}
          <g transform={`translate(${400},${400}) rotate(${j*37})`}>
            <g class="strand" style:animation-delay={-j*.14+'s'}><ellipse rx="343" ry={127+view*55} fill="none" stroke="var(--shade)" stroke-width="4"/><circle cx="343" r="24" fill={j%2?'var(--spot)':'var(--ink)'}/></g>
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
  <nav aria-label="Mission notes">
    {#each labels as label, k (label)}
      <button aria-pressed={view===k} onclick={()=>view=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(19.1% 0.060 286.7); --ink: oklch(96.6% 0.003 128.5); --spot: oklch(87.8% 0.189 127.4); --shade: oklch(54.1% 0.132 272.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:4dvh 6vw 6dvh; overflow:clip; display:grid; gap:3dvh;grid-template-areas:"head" "copy" "art" "nav"; grid-template-rows:auto auto 1fr auto }
  header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:1em }
  span { font:500 clamp(.78rem,1.2vw,1.3rem) system-ui; text-align:right }
  h1,h2,p { font-weight:inherit; margin:0 }
  h1 { font-size:clamp(1.25rem,2.6vw,3.2rem) }
  h2 { font-size:min(12.4vw,9dvh); letter-spacing:-.045em; line-height:1 }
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
    h2 { font-size:min(7.69vw,14dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:open 1.16s cubic-bezier(.2,.72,.28,1) }
    .strand { transform-origin:center; transform-box:fill-box; animation:sway 2.1s ease-in-out infinite alternate }
    h2,p { animation:shift .76s ease-out }
    button { transition:height .4s, background .4s, color .4s, translate .4s, min-width .45s }
    @keyframes open { from { translate:0 -50%;scale:1 .41 } }
    @keyframes sway { to { translate:12px 0 } }
    @keyframes shift { from { translate:0 .26em; opacity:.3 } }
  }
div {mask-image:none;background:linear-gradient(30deg,var(--shade),transparent),repeating-linear-gradient(0deg,transparent 0 31px,var(--shade) 31px 32px),repeating-linear-gradient(90deg,transparent 0 31px,var(--shade) 31px 32px);border-radius:36% 0 0; border:2px solid var(--ink)}
 svg {scale:1.3} ellipse {stroke:var(--ink);stroke-width:2px} nav{border-radius:0} button {border-radius:2px}
 h2 {color:var(--spot);letter-spacing:.06em;text-transform:uppercase}
div {border-radius:0; clip-path:polygon(1% 19%,95% 0,100% 91%,2% 77%); background:var(--shade)}
 h2 {font-style:italic}
</style>
