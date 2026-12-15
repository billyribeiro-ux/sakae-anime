<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const names = ['White', 'Rye', 'Malt'];
  const flavours = ['Sour starter and sea salt', 'Dark rye with caraway', 'Toasted grain and molasses'];
  const swatches = ['var(--spot)','oklch(57.1% 0.088 201.0)','oklch(62.1% 0.145 32.3)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Oven Door</h1>
    <span>Loaves</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><path d="M117 508C136 301 -33 182 148 99Q371 -21 480 126Q532 161 490 293L462 508Z" fill="var(--shade)"/><path d="M141 487C156 274 41 179 165 127Q334 12 445 143Q489 206 449 279L441 489Z" fill="var(--tint)"/><path d="M188 174L228 237M254 107L317 195M352 106L420 177" fill="none" stroke="var(--paper)" stroke-width="22" /></g>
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
  <nav aria-label="Loaves">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(86.0% 0.032 86.5); --ink: oklch(23.9% 0.006 91.6); --spot: oklch(45.3% 0.128 35.7); --shade: oklch(67.9% 0.077 92.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "menu" "plate" "article"; grid-template-rows:auto auto 1fr auto; overflow:clip }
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
    main { grid-template-areas:"head plate" "article plate" "menu plate"; grid-template-columns:48fr 52fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.0s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { clip-path:inset(0 73% 0 0) } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { scale:1 .93 } }
  }
</style>
