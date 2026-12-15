<script lang="ts">
  import '@fontsource-variable/newsreader';
  const names = ['Early', 'Late', 'Wild'];
  const flavours = ['Green almond and herbs', 'Ripe apple and pepper', 'Thyme and bitter leaf'];
  const swatches = ['var(--spot)','oklch(63.2% 0.207 359.4)','oklch(53.8% 0.099 316.9)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Olive Yard</h1>
    <span>Pressed oils</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><rect x="175" y="216" width="250" height="335" rx="46" fill="var(--shade)"/><rect x="251" y="57" width="98" height="208" rx="0" fill="var(--shade)"/><rect x="237" y="36" width="126" height="67" rx="14" fill="var(--ink)"/><rect x="164" y="324" width="272" height="128" rx="0" fill="var(--paper)"/><ellipse cx="289" cy="390" rx="42" ry="53" fill="var(--tint)"/><path d="M288 370Q285 296 374 342Q332 392 288 370Z" fill="var(--ink)"/></g>
        {#each Array.from({length:4+flavour},(_,j)=>j) as k (k)}
          <g transform={'rotate('+(k*61+flavour*37)+' 300 300)'}>
            <text x="300" y="-25" fill="var(--ink)" font-size="42">✦</text>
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
  <nav aria-label="Pressed oils">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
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
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "plate" "article" "menu"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  header { grid-area:head; display:flex; align-items:baseline; justify-content:space-between; gap:1em }
  h1,h2,p { margin:0; line-height:1.05; font-weight:inherit }
  h1 { font-size:clamp(1.5rem,2.8vw,3.2rem) }
  span { font:600 clamp(.75rem,1.1vw,1.32rem) system-ui; text-align:right; text-transform:uppercase }
  div { grid-area:plate; position:relative; min-height:0; border-radius:50% 50% 0 0;background:linear-gradient(0deg,color-mix(in oklch,var(--spot) 35%,transparent),transparent) }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  article { grid-area:article; align-self:center; text-align:center }
  h2 { font-size:clamp(2.6rem,9.7vw,5.2rem); font-style:italic }
  p { margin-top:.4em; font:400 clamp(1rem,1.66vw,2.1rem) system-ui }
  nav { grid-area:menu; display:flex; align-self:center }
  button { padding:.25em; font-size:clamp(.86rem,1.4vw,1.6rem) }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  nav { flex-direction:column; align-items:stretch; gap:7px } button {border-width:0 0 1px; text-align:left; font:inherit;font-size:clamp(1.2rem,2.6vw,2.9rem);border-radius:0} button[aria-pressed=true] {text-align:right}
  @media (min-width:940px) {
    main { grid-template-areas:"plate head" "plate article" "plate menu"; grid-template-columns:52fr 48fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 2.6s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { translate:-33% 0; rotate:-9deg } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { scale:1.08 } }
  }
</style>
