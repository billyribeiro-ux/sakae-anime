<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const names = ['Shiso', 'Tofu', 'Miso'];
  const flavours = ['Cucumber and herb', 'Crisp tofu with ginger', 'Miso aubergine'];
  const swatches = ['var(--spot)','oklch(62.1% 0.145 32.3)','oklch(55.8% 0.176 274.0)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Nori Fold</h1>
    <span>Hand rolls</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><circle cx="214" cy="205" r="116" fill="var(--shade)"/><circle cx="391" cy="217" r="108" fill="var(--tint)"/><path d="M80 162L527 228L334 566Z" fill="var(--ink)"/><path d="M80 162L347 312L334 566Z" fill="var(--shade)"/><rect x="174" y="201" width="123" height="44" rx="22" fill="var(--paper)"/></g>
        {#each Array.from({length:4+flavour},(_,j)=>j) as k (k)}
          <g transform={'rotate('+(k*61+flavour*37)+' 300 300)'}>
            <text x="300" y="-25" fill="var(--ink)" font-size="42">✳</text>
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
  <nav aria-label="Hand rolls">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(91.7% 0.032 73.5); --ink: oklch(27.9% 0.021 196.0); --spot: oklch(47.9% 0.184 30.5); --shade: oklch(59.4% 0.038 170.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "article" "plate" "menu"; grid-template-rows:auto auto 1fr auto; overflow:clip }
  header { grid-area:head; display:flex; align-items:baseline; justify-content:space-between; gap:1em }
  h1,h2,p { margin:0; line-height:1.05; font-weight:inherit }
  h1 { font-size:clamp(1.5rem,2.8vw,3.2rem) }
  span { font:600 clamp(.75rem,1.1vw,1.32rem) system-ui; text-align:right; text-transform:uppercase }
  div { grid-area:plate; position:relative; min-height:0; border-radius:50%; background:repeating-radial-gradient(circle,transparent 0 7%,color-mix(in oklch,var(--shade) 27%,transparent) 7.1% 7.4%) }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  article { grid-area:article; align-self:center; text-align:center }
  h2 { font-size:clamp(2.6rem,9.7vw,5.2rem); font-style:italic }
  p { margin-top:.4em; font:400 clamp(1rem,1.66vw,2.1rem) system-ui }
  nav { grid-area:menu; display:flex; align-self:center }
  button { padding:.25em; font-size:clamp(.86rem,1.4vw,1.6rem) }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  nav {border-block:1px solid; padding:8px 0} button{border:0;flex:1;font-size:clamp(1rem,1.9vw,2.1rem)}
  @media (min-width:940px) {
    main { grid-template-areas:"plate head" "plate article" "plate menu"; grid-template-columns:52fr 48fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 2.6s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { translate:0 -13%; rotate:4deg } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { rotate:4deg } }
  }
</style>
