<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { page } from '$app/state';
  import { plate } from '#lib/candidate/plate.ts';
  const initial = $derived(page.url.searchParams.get('plate') === '2' ? 1 : 0);
  let flipped = $state(false);
  const active = $derived(flipped ? 1 - initial : initial);
  const labels = plate;
  const caption = $derived(labels[active]);
</script>

<main>
  <header><strong>◉　Ash Reed Editions</strong><span>Nara　/　07</span></header>
  <article>
    <section><small>Leaf　07　 /　 Ink on rice paper</small><h1>Ember</h1></section>
    <figure role="img" aria-label="Dry brush marks beneath a vermilion sun" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <rect x="212" y="209" width="31" height="42" rx="2" fill="var(--a)"/><path d="M219 219h16v8h-16v14h16v-8h-7" fill="none" stroke="var(--bg)" stroke-width="2"/>
    <g class="drift">
      <circle cx="53" cy="-88" r="140" fill="var(--a)"/>
      {#each Array(80) as _, i (i)}
        <path d="M{-264+23*Math.sin(i)} {34+i*2.4} q135 {-128*Math.sin(i*.019)} 250 -50 t{246+22*Math.cos(i)} -32" stroke="var(--ink)" opacity={.3+.6*Math.abs(Math.sin(i*4))} fill="none" stroke-width={1+i%4}/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => flipped = !flipped}>Flip plate　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Brush study</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #f2ead9 l c h); --ink:oklch(from #292724 l c h); --a:#ce3d24; --b:#585c59; --c:#231e1b;
    color:var(--ink); background:linear-gradient(60deg,#9560110b,transparent 65%),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:400 clamp(2rem,22vw,8rem)/1.03 'Instrument Serif',serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:2px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro" "art" "controls"; grid-template-columns:1fr; grid-template-rows:auto 1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(63vw,46dvh)); grid-area:art }
    h1 { font-size:min(11.2vw,16dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 3s cubic-bezier(.35,0,.65,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.35,0,.65,1) }
  }
  @keyframes drift { to { transform:rotate(14deg) } }
</style>
