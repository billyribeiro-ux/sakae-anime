<script lang="ts">
  import '@fontsource-variable/unbounded';
  const names = ['Classic', 'Heat', 'Green'];
  const flavours = ['Crisp lettuce and house relish', 'Smoked pepper and onions', 'Pea patty and mint'];
  const swatches = ['var(--spot)','oklch(55.8% 0.176 274.0)','oklch(61.8% 0.115 55.0)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Big Bun</h1>
    <span>Burger stand</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><circle cx="300" cy="300" r="345" fill="var(--paper)"/><path d="M32 245C47 -22 530 -36 568 245Z" fill="var(--tint)"/><rect x="32" y="276" width="536" height="64" rx="31" fill="var(--shade)"/><rect x="26" y="353" width="544" height="88" rx="44" fill="var(--ink)"/><path d="M39 469H562Q534 568 443 554H135Q32 543 39 469Z" fill="var(--tint)"/><path d="M98 318L324 408L393 319Z" fill="var(--paper)"/>{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <ellipse cx={143+j*257%306} cy={111+j*111%102} rx="13" ry="6" fill="var(--paper)"/>
        {/each}</g>
        {#each Array.from({length:4+flavour},(_,j)=>j) as k (k)}
          <g transform={'rotate('+(k*61+flavour*37)+' 300 300)'}>
            <text x="300" y="-25" fill="var(--ink)" font-size="42">×</text>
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
  <nav aria-label="Burger stand">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(67.3% 0.217 34.5); --ink: oklch(18.5% 0.020 293.5); --spot: oklch(96.6% 0.032 87.3); --shade: oklch(30.1% 0.104 313.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  div { grid-area:plate; position:relative; min-height:0; background:repeating-conic-gradient(var(--shade) 0 3deg,transparent 3deg 14deg); border-radius:50%; }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  article { grid-area:article; align-self:center; text-align:left }
  h2 { font-size:clamp(2.6rem,9.7vw,5.2rem);  }
  p { margin-top:.4em; font:400 clamp(1rem,1.66vw,2.1rem) system-ui }
  nav { grid-area:menu; display:flex; align-self:center }
  button { padding:.25em; font-size:clamp(.86rem,1.4vw,1.6rem) }
  button[aria-pressed=true] { color:var(--paper); background:var(--ink) }
  nav { justify-content:space-evenly } button{width:min(23vw,13dvh);aspect-ratio:1;border-radius:50%} button[aria-pressed=true]{box-shadow:0 .47em var(--shade);translate:0 -.55em}
  @media (min-width:940px) {
    main { grid-template-areas:"plate head" "plate menu" "plate article"; grid-template-columns:52fr 48fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:5.7vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.8s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { transform:perspective(780px) rotateY(72deg) } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { rotate:-5deg } }
  }
</style>
