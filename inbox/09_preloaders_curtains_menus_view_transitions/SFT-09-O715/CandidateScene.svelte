<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const names = ['Lime', 'Yuzu', 'Rose'];
  const flavours = ['Fresh lime and basil', 'Citrus peel and ginger', 'Rosewater and lychee'];
  const swatches = ['var(--spot)','oklch(61.8% 0.115 55.0)','oklch(71.2% 0.136 89.3)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Jewel Box</h1>
    <span>Fruit jelly</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><ellipse cx="300" cy="493" rx="257" ry="53" fill="var(--ink)"/><path d="M89 451L163 177Q295 17 441 177L512 451Q291 549 89 451Z" fill="var(--tint)"/><ellipse cx="300" cy="176" rx="138" ry="59" fill="var(--shade)"/><path d="M204 225L153 446M406 224L451 450" fill="none" stroke="var(--paper)" stroke-width="19" /><circle cx="300" cy="94" r="62" fill="var(--ink)"/></g>
        {#each Array.from({length:4+flavour},(_,j)=>j) as k (k)}
          <g transform={'rotate('+(k*61+flavour*37)+' 300 300)'}>
            <text x="300" y="-25" fill="var(--ink)" font-size="42">△</text>
          </g>
        {/each}
      </svg>
    {/key}
  </div>
  <article aria-live="polite">
    {#key flavour}
      <h2>{names[flavour]}</h2>
      <p>{flavours[flavour]}</p>
    {/key}
  </article>
  <nav aria-label="Fruit jelly">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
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
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "menu" "plate" "article"; grid-template-rows:auto auto 1fr auto; overflow:clip }
  header { grid-area:head; display:flex; align-items:baseline; justify-content:space-between; gap:1em }
  h1,h2,p { margin:0; line-height:1.05; font-weight:inherit }
  h1 { font-size:clamp(1.5rem,2.8vw,3.2rem) }
  span { font:600 clamp(.75rem,1.1vw,1.32rem) system-ui; text-align:right; text-transform:uppercase }
  div { grid-area:plate; position:relative; min-height:0; background:repeating-linear-gradient(117deg,transparent 0 24px,color-mix(in oklch,var(--ink) 26%,transparent) 24px 25px) }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  article { grid-area:article; align-self:center; text-align:center }
  h2 { font-size:clamp(2.6rem,9.7vw,5.2rem);  }
  p { margin-top:.4em; font:400 clamp(1rem,1.66vw,2.1rem) system-ui }
  nav { grid-area:menu; display:flex; align-self:center }
  button { padding:.25em; font-size:clamp(.86rem,1.4vw,1.6rem) }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  nav { flex-direction:column; align-items:center; gap:6px } button { min-height:6dvh; width:82%; border-radius:7rem } button[aria-pressed=true]{width:100%; font-style:italic}
  @media (min-width:940px) {
    main { grid-template-areas:"head plate" "menu plate" "article plate"; grid-template-columns:48fr 52fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.4s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { scale:.58 1.05 } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { translate:17px -6px } }
  }
</style>
