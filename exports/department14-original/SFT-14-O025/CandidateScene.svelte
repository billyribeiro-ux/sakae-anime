<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { page } from '$app/state';
  import { cut } from '#lib/candidate/cut.ts';
  const initial = $derived(page.url.searchParams.get('cut') === '2' ? 1 : 0);
  let flipped = $state(false);
  const active = $derived(flipped ? 1 - initial : initial);
  const labels = cut;
</script>

<main>
  <header><strong>◌　Silvered House</strong><span>Milano　/　11</span></header>
  <article>
    <section><small>Lens　11　 /　 Optical study</small><h1>Eclipse</h1></section>
    <figure role="img" aria-label="A moon dissolving into scan lines" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="278" stroke="var(--a)" stroke-dasharray="1 8" stroke-width="10" opacity=".57" fill="none"/>
    <g class="drift">
      {#each Array(50) as _, i (i)}
        <rect x={-Math.sqrt(250**2-(i*10-245)**2)+15*Math.sin(i*.4)} y={i*10-245} width={2*Math.sqrt(250**2-(i*10-245)**2)} height={9-i*.13} fill="url(#foil)"/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><span aria-live="polite">0{active + 1} / 02</span>
    <button type="button" onclick={() => flipped = !flipped}>Show {labels[1-active]}　→</button></div>
  </article>
  <footer><span>Reflection series</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #0d1820 l c h); --ink:oklch(from #e1dfff l c h); --a:#bbf1ff; --b:#447ba0; --c:#e5f5ff;
    color:var(--ink); background:radial-gradient(ellipse at center, #598aff24, transparent 65%),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,18.9vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:5px; cursor:pointer }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro" "art" "controls"; grid-template-columns:1fr; grid-template-rows:auto 1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(63vw,46dvh)); grid-area:art }
    h1 { font-size:min(7.5vw,16dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 5s ease-in-out infinite alternate }
    figure { transition: transform .55s ease-in-out }
  }
  @keyframes drift { to { transform:translateY(-14px) scale(.965) } }
</style>
