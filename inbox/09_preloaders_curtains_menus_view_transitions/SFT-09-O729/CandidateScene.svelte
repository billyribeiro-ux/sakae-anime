<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const names = ['Jade', 'Copper', 'Smoke'];
  const flavours = ['Spring green leaf', 'Oxidised autumn leaf', 'Pine smoked black tea'];
  const swatches = ['var(--spot)','oklch(63.2% 0.207 359.4)','oklch(53.8% 0.099 316.9)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Flight Deck</h1>
    <span>Tea flight</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><ellipse cx="309" cy="314" rx="196" ry="181" fill="var(--tint)"/><path d="M399 196C628 143 572 432 388 408" fill="none" stroke="var(--ink)" stroke-width="31" /><path d="M128 377L13 176L87 167L205 273Z" fill="var(--shade)"/><ellipse cx="305" cy="149" rx="122" ry="43" fill="var(--ink)"/><circle cx="303" cy="98" r="37" fill="var(--ink)"/></g>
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
  <nav aria-label="Tea flight">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(94.4% 0.039 83.8); --ink: oklch(25.4% 0.075 260.2); --spot: oklch(47.2% 0.206 261.1); --shade: oklch(69.3% 0.205 41.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "article" "plate" "menu"; grid-template-rows:auto auto 1fr auto; overflow:clip }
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
