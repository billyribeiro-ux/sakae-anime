<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Plate } from './types.ts';
  const plates: Plate[] = [{ id: 0, title: 'Original' }, { id: 1, title: 'Reverse' }];
  let active = $state<number>(0);
  const options = plates.filter(p => p.title.length > 0);
  function choose(plate: Plate) { active = plate.id; }
</script>

<main>
  <header><strong>◫　Portico House</strong><span>Kyoto　/　12</span></header>
  <article>
    <figure role="img" aria-label="A staircase of folded paper" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <path d="M-280 0H280M0 -280V280M-260 -260H260V260H-260Z" fill="none" stroke="var(--a)" opacity=".35"/>
    <g class="drift">
      {#each Array(13) as _, i (i)}
        <g transform="translate({i*19-114} {i*30-180})"><path d="M-145 0L-36 -55 145 0 32 55Z" fill="var(--c)"/><path d="M-145 0L32 55V82L-145 27Z" fill="var(--a)"/><path d="M32 55L145 0V27L32 82Z" fill="var(--b)"/></g>
      {/each}
    </g>
  </svg></figure>
    <section><small>Plan　12　 /　 Spatial model</small><h1>Fold</h1></section>
    <div class="controls">{#each options as plate (plate.id)}
      <button type="button" aria-pressed={active === plate.id} onclick={() => choose(plate)}>{plate.title}</button>
    {/each}</div>
  </article>
  <footer><span>Section drawing</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #252522 l c h); --ink:oklch(from #eadfcc l c h); --a:#d8a774; --b:#785f4c; --c:#b4aea2;
    color:var(--ink); background:repeating-linear-gradient(90deg, transparent 0 12.4vw,#ffffff0a 12.4vw 12.5vw),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:1px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"art intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(54vw,74dvh)); grid-area:art }
    h1 { font-size:min(11.4vw,24dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 5s cubic-bezier(.45,0,.25,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.45,0,.25,1) }
  }
  @keyframes drift { to { transform:translateY(-14px) scale(.965) } }
</style>
