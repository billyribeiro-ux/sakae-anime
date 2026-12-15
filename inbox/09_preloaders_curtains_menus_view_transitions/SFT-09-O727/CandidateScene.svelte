<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const names = ['Soba', 'Udon', 'Somen'];
  const flavours = ['Buckwheat with spring onion', 'Mushroom and kombu', 'Ginger and cucumber'];
  const swatches = ['var(--spot)','oklch(58.5% 0.102 121.6)','oklch(57.1% 0.088 201.0)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Bowl Room</h1>
    <span>Noodles</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><path d="M156 136L521 48M171 154L545 107" fill="none" stroke="var(--ink)" stroke-width="17" />{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <path d="M0 0Q-59 92 0 168T0 305" transform={'translate('+(231+j*26)+' '+(129-j*5)+')'} stroke="var(--shade)" fill="none" stroke-width="13"/>
        {/each}<path d="M46 307H556Q526 506 385 509V541H220V509Q71 489 46 307" fill="var(--tint)"/><path d="M74 348H528" fill="none" stroke="var(--paper)" stroke-width="23" /></g>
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
  <nav aria-label="Noodles">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(24.6% 0.018 214.9); --ink: oklch(88.8% 0.035 112.5); --spot: oklch(72.0% 0.175 30.9); --shade: oklch(63.9% 0.039 151.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; height:100dvh; padding:5dvh 6vw; display:grid; gap:3.5dvh; grid-template-areas:"head" "menu" "plate" "article"; grid-template-rows:auto auto 1fr auto; overflow:clip }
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
    main { grid-template-areas:"head plate" "menu plate" "article plate"; grid-template-columns:48fr 52fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.4s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { translate:0 -13%; rotate:4deg } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { rotate:4deg } }
  }
</style>
