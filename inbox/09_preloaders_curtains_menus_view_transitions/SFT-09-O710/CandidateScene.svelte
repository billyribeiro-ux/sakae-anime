<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const names = ['Fizz', 'Spritz', 'Cloud'];
  const flavours = ['Vanilla and ginger soda', 'Cherry and lemon ice', 'Coconut and peach soda'];
  const swatches = ['var(--spot)','oklch(71.2% 0.136 89.3)','oklch(63.2% 0.207 359.4)'];
  let flavour = $state(0);
</script>

<main>
  <header>
    <h1>Float Club</h1>
    <span>Ice cream floats</span>
  </header>
  <div style:--tint={swatches[flavour]}>
    {#key flavour}
      <svg viewBox="-100 -100 800 800" aria-hidden="true">
        <g class="dish"><circle cx="300" cy="300" r="345" fill="var(--paper)"/><path d="M234 364L177 47L45 28" fill="none" stroke="var(--ink)" stroke-width="17" /><path d="M109 216L193 509H416L484 215Z" fill="var(--shade)"/><rect x="174" y="496" width="264" height="49" rx="22" fill="var(--ink)"/><circle cx="199" cy="201" r="96" fill="var(--tint)"/><circle cx="375" cy="199" r="119" fill="var(--tint)"/><circle cx="278" cy="111" r="82" fill="var(--ink)"/><path d="M147 219H452L374 448H228Z" fill="var(--tint)"/></g>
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
  <nav aria-label="Ice cream floats">
    {#each names as item, k (item)}
      <button onclick={()=>flavour=k} aria-pressed={flavour===k}>{item}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(24.2% 0.042 231.4); --ink: oklch(95.0% 0.034 314.1); --spot: oklch(75.1% 0.174 340.8); --shade: oklch(61.1% 0.186 279.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
    main { grid-template-areas:"head plate" "article plate" "menu plate"; grid-template-columns:48fr 52fr; grid-template-rows:auto 1fr auto; padding:8dvh 6vw; column-gap:6vw }
    h2 { font-size:7.75vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:unveil .84s cubic-bezier(.18,.85,.22,1) }
    .dish { transform-origin:300px 300px; animation:drift 3.0s ease-in-out alternate infinite }
    h2,p { animation:taste .54s ease-out }
    @keyframes unveil { from { transform:perspective(780px) rotateY(72deg) } }
    @keyframes taste { from { translate:0 .47em; opacity:.36 } }
    @keyframes drift { to { rotate:-5deg } }
  }
</style>
