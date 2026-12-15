<script lang="ts">
  import '@fontsource-variable/fraunces';
  const names = ['Clover', 'Lime', 'Forest'];
  const flavours = ['Soft grassy sweetness', 'Light citrus blossom', 'Dark malt and pine'];
  const swatches = ['var(--spot)','oklch(53.8% 0.099 316.9)','oklch(58.5% 0.102 121.6)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Honey Hive</h1>
    <span>Orchard jars</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><rect x="149" y="148" width="304" height="391" rx="72" fill="var(--shade)"/><rect x="174" y="201" width="254" height="303" rx="54" fill="var(--tint)"/><rect x="171" y="84" width="259" height="82" rx="21" fill="var(--ink)"/><path d="M100 272H491V426H100Z" fill="var(--paper)"/><path d="M299 286L353 318V379L299 409L238 379V318Z" fill="var(--tint)"/></g>
        {#each Array.from({length:4+flavour},(_,j)=>j) as k (k)}
          <g transform={'rotate('+(k*61+flavour*37)+' 300 300)'}>
            <text x="300" y="-25" fill="var(--ink)" font-size="42">＋</text>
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
  <nav aria-label="Orchard jars">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(90.7% 0.015 33.1); --ink: oklch(28.3% 0.046 341.6); --spot: oklch(45.4% 0.150 8.1); --shade: oklch(69.1% 0.088 35.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "article" "plate" "menu"; grid-template-rows:auto auto 1fr auto; overflow:clip }
  header { grid-area:head; display:flex; align-items:baseline; justify-content:space-between; gap:1em }
  h1,h2,p { margin:0; line-height:1.05; font-weight:inherit }
  h1 { font-size:clamp(1.5rem,2.8vw,3.2rem) }
  span { font:600 clamp(.75rem,1.1vw,1.32rem) system-ui; text-align:right; text-transform:uppercase }
  div { grid-area:plate; position:relative; min-height:0; border:1px solid;box-shadow:.6em .6em var(--shade); rotate:-4deg }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  article { grid-area:article; align-self:center; text-align:left }
  h2 { font-size:clamp(2.6rem,9.7vw,5.2rem);  }
  p { margin-top:.4em; font:400 clamp(1rem,1.66vw,2.1rem) system-ui }
  nav { grid-area:menu; display:flex; align-self:center }
  button { padding:.25em; font-size:clamp(.86rem,1.4vw,1.6rem) }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  nav{align-items:end;gap:7px} button {width:33%; border-radius:55% 55% 0 0; height:8dvh} button[aria-pressed=true]{height:14dvh}
  @media (min-width:940px) {
    main { grid-template-areas:"plate head" "plate menu" "plate article"; grid-template-columns:52fr 48fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.8s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { rotate:-12deg; scale:.7 } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { translate:0 -14px } }
  }
</style>
