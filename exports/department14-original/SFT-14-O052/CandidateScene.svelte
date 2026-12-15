<script lang="ts">
  import '@fontsource-variable/archivo';
  import { page } from '$app/state';
  import { pass } from '#lib/candidate/pass.ts';
  const initial = $derived(page.url.searchParams.get('pass') === '2' ? 1 : 0);
  let flipped = $state(false);
  const active = $derived(flipped ? 1 - initial : initial);
  const labels = pass;
</script>

<main>
  <header><strong>◩　Raster Archive</strong><span>Basel　/　17</span></header>
  <article>
    <figure role="img" aria-label="Wind moving across a shallow bay" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <path d="M-274 -256v-18h18M256 -274h18v18M274 256v18h-18M-256 274h-18v-18" stroke="var(--ink)" fill="none"/>
    <g class="drift">
      <circle cy="-159" cx="-47" r="92" fill="var(--a)"/>
      {#each Array(47) as _, i (i)}
        <ellipse cx={55*Math.sin(i*.126)} cy={i*7-161} rx={25+205*Math.sin(i*.066)} ry={9+i*.6} fill="var(--bg)" stroke="var(--ink)" stroke-width="2.2"/>
      {/each}
    </g>
  </svg></figure>
    <section><h1>Tide</h1><small>Sheet　17　 /　 Offset print</small></section>
    <div class="controls">{#each labels as label, index (label)}
      <button type="button" aria-pressed={index === active} onclick={() => flipped = initial !== index}>{label}</button>
    {/each}</div>
  </article>
  <footer><span>Colour separation</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #f2f0e8 l c h); --ink:oklch(from #14131a l c h); --a:#e9391c; --b:#142abe; --c:#eeaa10;
    color:var(--ink); background:none,var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:850 clamp(2rem,22vw,8rem)/1.03 'Archivo Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:0; cursor:pointer }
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
    h1 { font-size:min(9.1vw,16dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 8s cubic-bezier(.45,0,.25,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.45,0,.25,1) }
  }
  @keyframes drift { to { transform:rotate(23deg) } }
</style>
