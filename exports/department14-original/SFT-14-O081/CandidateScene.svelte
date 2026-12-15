<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let active = $state(0);
  const labels = ['East', 'West'];
  let modal: HTMLDialogElement;
  function connect(node: HTMLDialogElement) { modal = node; }
</script>

<main>
  <header><strong>◒　Nightjar Project</strong><span>Kobe　/　05</span></header>
  <article>
    <section><small>Reel　05　 /　 Film negative</small><h1>Halo</h1></section>
    <figure role="img" aria-label="A polished annular mirror" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="278" stroke="var(--ink)" stroke-opacity=".35" fill="none" stroke-dasharray="1 6"/>
    <g class="drift">
      {#each Array(8) as _, i (i)}
        <circle r={251-i*30} fill="none" stroke="url(#foil)" stroke-width="28" stroke-dasharray="{280+i*8} {32+i*2}" transform="rotate({i*26})"/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" onclick={() => modal.showModal()}>Change print　↗</button>
    <span aria-live="polite">{labels[active]}</span>
    <dialog {@attach connect} aria-label="Confirm change">
      <form method="dialog">
        <p>Switch to {labels[1 - active]}?</p>
        <button value="cancel">Cancel</button>
        <button value="apply" onclick={() => active = 1 - active}>Apply</button>
      </form>
    </dialog></div>
  </article>
  <footer><span>A study in shadow</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #170e12 l c h); --ink:oklch(from #fcffce l c h); --a:#ffd932; --b:#904f28; --c:#f6ff7f;
    color:var(--ink); background:radial-gradient(ellipse at 60% 42%, #ff5c211c, transparent 65%),var(--bg);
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
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:50px; cursor:pointer }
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
    .drift { animation: drift 5s ease-in-out infinite alternate }
    figure { transition: transform .55s ease-in-out }
  }
  @keyframes drift { to { transform:rotate(14deg) } }
  dialog { background:var(--bg); color:var(--ink); border:1px solid; padding:2rem } dialog::backdrop { background:#0009 }
</style>
