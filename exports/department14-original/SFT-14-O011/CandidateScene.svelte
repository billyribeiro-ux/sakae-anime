<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let active = $state(0);
  const labels = ['Front', 'Back'];
  const caption = $derived(labels[active]);
</script>

<main>
  <header><strong>◒　Nightjar Bureau</strong><span>Kobe　/　04</span></header>
  <article>
    <figure role="img" aria-label="A folded accordion of scored sheets" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <circle r="278" stroke="var(--ink)" stroke-opacity=".35" fill="none" stroke-dasharray="1 6"/>
    <g class="drift">
      {#each Array(20) as _, i (i)}
        <path d="M-74 -210 L72 -178 96 156 -78 215Z" transform="translate({i*17-162} {52*Math.cos(i*.29)}) skewY({26*Math.sin(i*.33)})" fill={i%2?"var(--a)":"var(--ink)"} stroke="var(--bg)" stroke-width="4"/>
      {/each}
    </g>
  </svg></figure>
    <section><h1>Impact</h1><small>Reel　04　 /　 Film negative</small></section>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip frame　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>A study in shadow</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #170e15 l c h); --ink:oklch(from #fff0ce l c h); --a:#ff8c32; --b:#902828; --c:#ffd97f;
    color:var(--ink); background:radial-gradient(ellipse at 60% 42%, #ff5c211c, transparent 65%),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:400 clamp(2rem,22vw,8rem)/1.03 'Instrument Serif',serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:50px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"art" "intro" "controls"; grid-template-columns:1fr; grid-template-rows:1fr auto auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(67vw,46dvh)); grid-area:art }
    h1 { font-size:min(11.2vw,16dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 4s ease-in-out infinite alternate }
    figure { transition: transform .55s ease-in-out }
  }
  @keyframes drift { to { transform:scale(.91) rotate(-8deg) } }
</style>
