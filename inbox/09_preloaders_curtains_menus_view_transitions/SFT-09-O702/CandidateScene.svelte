<script lang="ts">
  import '@fontsource-variable/archivo';
  const names = ['Berry', 'Citrus', 'Sesame'];
  const flavours = ['Berry cream and almond sponge', 'Lemon curd and vanilla', 'Roasted sesame and pear'];
  const swatches = ['var(--spot)','oklch(71.2% 0.136 89.3)','oklch(63.2% 0.207 359.4)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Soft Slice</h1>
    <span>Layer cakes</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><path d="M69 211L427 88L538 203V441L63 527Z" fill="var(--shade)"/><path d="M69 211L427 88L538 203L65 292Z" fill="var(--tint)"/><path d="M67 339L530 249M66 421L530 335" fill="none" stroke="var(--ink)" stroke-width="34" /><circle cx="366" cy="124" r="57" fill="var(--tint)"/><path d="M362 115Q388 26 455 42" fill="none" stroke="var(--ink)" stroke-width="9" /></g>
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
  <nav aria-label="Layer cakes">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(94.0% 0.041 108.7); --ink: oklch(20.9% 0.008 95.4); --spot: oklch(50.5% 0.116 157.8); --shade: oklch(77.7% 0.147 51.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
    main { grid-template-areas:"head plate" "article plate" "menu plate"; grid-template-columns:48fr 52fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.0s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { rotate:-12deg; scale:.7 } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { translate:0 -14px } }
  }
</style>
