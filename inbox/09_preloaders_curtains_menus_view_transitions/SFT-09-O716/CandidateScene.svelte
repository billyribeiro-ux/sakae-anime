<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const names = ['Bean', 'Roots', 'Tomato'];
  const flavours = ['Cannellini and rosemary', 'Roast carrot and cumin', 'Basil and sourdough'];
  const swatches = ['var(--spot)','oklch(53.8% 0.099 316.9)','oklch(58.5% 0.102 121.6)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Iron Pot</h1>
    <span>Seasonal soups</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><path d="M132 237C-24 185 -9 353 134 316M475 233C616 187 612 356 491 326" fill="none" stroke="var(--ink)" stroke-width="37" /><rect x="90" y="219" width="422" height="268" rx="77" fill="var(--ink)"/><ellipse cx="301" cy="219" rx="211" ry="59" fill="var(--tint)"/><ellipse cx="301" cy="207" rx="159" ry="42" fill="var(--shade)"/><path d="M227 151L203 75M301 134V47M387 141L419 77" fill="none" stroke="var(--shade)" stroke-width="17" /></g>
        {#each Array.from({length:4+flavour},(_,j)=>j) as k (k)}
          <g transform={'rotate('+(k*61+flavour*37)+' 300 300)'}>
            <text x="300" y="-25" fill="var(--ink)" font-size="42">◎</text>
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
  <nav aria-label="Seasonal soups">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(21.1% 0.004 164.7); --ink: oklch(94.4% 0.017 99.6); --spot: oklch(58.6% 0.141 37.8); --shade: oklch(67.6% 0.022 145.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "plate" "article" "menu"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  header { grid-area:head; display:flex; align-items:baseline; justify-content:space-between; gap:1em }
  h1,h2,p { margin:0; line-height:1.05; font-weight:inherit }
  h1 { font-size:clamp(1.5rem,2.8vw,3.2rem) }
  span { font:600 clamp(.75rem,1.1vw,1.32rem) system-ui; text-align:right; text-transform:uppercase }
  div { grid-area:plate; position:relative; min-height:0; background:linear-gradient(130deg,var(--shade),transparent 30% 70%,var(--shade)); border-radius:1rem 6rem 1rem 6rem; }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  article { grid-area:article; align-self:center; text-align:left }
  h2 { font-size:clamp(2.6rem,9.7vw,5.2rem);  }
  p { margin-top:.4em; font:400 clamp(1rem,1.66vw,2.1rem) system-ui }
  nav { grid-area:menu; display:flex; align-self:center }
  button { padding:.25em; font-size:clamp(.86rem,1.4vw,1.6rem) }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  nav { gap:6px; rotate:-3deg } button{width:33%;border-radius:0; min-height:8dvh;box-shadow:.3em .3em var(--shade)}
  @media (min-width:940px) {
    main { grid-template-areas:"plate head" "plate menu" "plate article"; grid-template-columns:52fr 48fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.8s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { clip-path:inset(0 73% 0 0) } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { scale:1 .93 } }
  }
</style>
