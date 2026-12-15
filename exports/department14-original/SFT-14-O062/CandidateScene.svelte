<script lang="ts">
  import '@fontsource-variable/archivo';
  import type { Plate } from './types.ts';
  const plates: Plate[] = [{ id: 0, title: 'Original' }, { id: 1, title: 'Reverse' }];
  let active = $state<number>(0);
  const options = plates.filter(p => p.title.length > 0);
  function choose(plate: Plate) { active = plate.id; }
</script>

<main>
  <header><strong>◩　Raster Room</strong><span>Basel　/　20</span></header>
  <article>
    <section><small>Sheet　20　 /　 Offset print</small><h1>Orbit</h1></section>
    <figure role="img" aria-label="A necklace of luminous planets" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <radialGradient id="pearl" cx=".3" cy=".25" r=".72">
        <stop stop-color="#fff"/><stop offset=".25" stop-color="var(--a)"/><stop offset=".86" stop-color="var(--b)"/><stop offset="1" stop-color="var(--c)"/>
      </radialGradient>
    </defs>
    <path d="M-274 -256v-18h18M256 -274h18v18M274 256v18h-18M-256 274h-18v-18" stroke="var(--ink)" fill="none"/>
    <g class="drift">
      <circle r="106" fill="url(#pearl)"/>
      {#each Array(24) as _, i (i)}
        <circle transform="rotate({i*360/24})" cx="196" r={9+22*Math.sin(i*.131)**2} fill="url(#pearl)" stroke="var(--bg)"/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls">{#each options as plate (plate.id)}
      <button type="button" aria-pressed={active === plate.id} onclick={() => choose(plate)}>{plate.title}</button>
    {/each}</div>
  </article>
  <footer><span>Colour separation</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #f2f2e8 l c h); --ink:oklch(from #15131a l c h); --a:#e95b1c; --b:#1b14be; --c:#eecf10;
    color:var(--ink); background:none,var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:start }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:850 clamp(2rem,22vw,8rem)/1.03 'Archivo Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:start }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:0; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro art" "controls art"; grid-template-columns:1fr 1.25fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(52vw,72dvh)); grid-area:art }
    h1 { font-size:min(11.4vw,24dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 3s cubic-bezier(.45,0,.25,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.45,0,.25,1) }
  }
  @keyframes drift { to { transform:translateY(17px) } }
</style>
