<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Plate } from './types.ts';
  const plates: Plate[] = [{ id: 0, title: 'Original' }, { id: 1, title: 'Reverse' }];
  let active = $state<number>(0);
  const options = plates.filter(p => p.title.length > 0);
  function choose(plate: Plate) { active = plate.id; }
</script>

<main>
  <header><strong>◌　Silvered Studio</strong><span>Milano　/　14</span></header>
  <article>
    <figure role="img" aria-label="A frozen waveform cut into a vinyl plate" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <circle r="278" stroke="var(--a)" stroke-dasharray="1 8" stroke-width="10" opacity=".57" fill="none"/>
    <g class="drift">
      <circle r="52" fill="var(--c)"/>
      {#each Array(96) as _, i (i)}
        <path d="M0 -75V{-155-94*Math.sin(i*.27)**2}" transform="rotate({360*i/96})" stroke={i%8?"var(--a)":"var(--c)"} stroke-width="6"/>
      {/each}
    </g>
  </svg></figure>
    <section><h1>Pulse</h1><small>Lens　14　 /　 Optical study</small></section>
    <div class="controls">{#each options as plate (plate.id)}
      <button type="button" aria-pressed={active === plate.id} onclick={() => choose(plate)}>{plate.title}</button>
    {/each}</div>
  </article>
  <footer><span>Reflection series</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #110d20 l c h); --ink:oklch(from #fbdfff l c h); --a:#bdbbff; --b:#5844a0; --c:#eae5ff;
    color:var(--ink); background:radial-gradient(ellipse at center, #598aff24, transparent 65%),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:end }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:end }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:5px; cursor:pointer }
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
    h1 { font-size:min(11.4vw,24dvh) }
    section { align-self:center }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 6s ease-in-out infinite alternate }
    figure { transition: transform .55s ease-in-out }
  }
  @keyframes drift { to { transform:rotate(-18deg) } }
</style>
