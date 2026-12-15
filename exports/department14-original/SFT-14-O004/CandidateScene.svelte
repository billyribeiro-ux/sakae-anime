<script lang="ts">
  import '@fontsource-variable/archivo';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived(labels[active]);
</script>

<main>
  <header><strong>✳　Knuckle Editions</strong><span>Berlin　/　04</span></header>
  <article>
    <figure role="img" aria-label="A folded accordion of scored sheets" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <g class="drift">
      {#each Array(20) as _, i (i)}
        <path d="M-74 -210 L72 -178 96 156 -78 215Z" transform="translate({i*17-162} {52*Math.cos(i*.29)}) skewY({26*Math.sin(i*.33)})" fill={i%2?"var(--a)":"var(--ink)"} stroke="var(--bg)" stroke-width="4"/>
      {/each}
    </g>
  </svg></figure>
    <section><small>Track　04　 /　 Sound poster</small><h1>Impact</h1></section>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip plate　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Stereo pressing</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #161515 l c h); --ink:oklch(from #fcf8eb l c h); --a:#d5fe19; --b:#ff5231; --c:#fbf8e9;
    color:var(--ink); background:none,var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:end }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:850 clamp(2rem,19.3vw,8rem)/1.03 'Archivo Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere; text-transform:uppercase }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:end }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:0; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"art intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(54vw,76dvh)); grid-area:art }
    h1 { font-size:min(9.0vw,24dvh) }
    section { align-self:center }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 3s cubic-bezier(.7,0,.3,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.7,0,.3,1) }
  }
  @keyframes drift { to { transform:rotate(14deg) } }
</style>
