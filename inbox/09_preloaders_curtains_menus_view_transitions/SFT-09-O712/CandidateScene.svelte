<script lang="ts">
  import '@fontsource-variable/archivo';
  const names = ['Plain', 'Dill', 'Honey'];
  const flavours = ['Sesame and cream cheese', 'Cucumber and dill', 'Whipped honey butter'];
  const swatches = ['var(--spot)','oklch(55.8% 0.176 274.0)','oklch(61.8% 0.115 55.0)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Daily Ring</h1>
    <span>Bagels</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><circle cx="300" cy="300" r="241" fill="var(--tint)"/><circle cx="300" cy="300" r="91" fill="var(--paper)"/>{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(16.364*j-0)+' 300 300)'}><ellipse cx="300" cy="103" rx="27" ry="8" fill="var(--ink)"/></g>
        {/each}{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(24.0*j-0)+' 300 300)'}><ellipse cx="300" cy="193" rx="12" ry="7" fill="var(--paper)"/></g>
        {/each}</g>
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
  <nav aria-label="Bagels">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
