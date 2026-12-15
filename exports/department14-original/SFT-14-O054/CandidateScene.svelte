<script lang="ts">
  import '@fontsource-variable/archivo';
  let active = $state(0);
  const labels = ['Primary', 'Mirror'];
  let modal: HTMLDialogElement;
  function connect(node: HTMLDialogElement) { modal = node; }
</script>

<main>
  <header><strong>✳　Knuckle Archive</strong><span>Berlin　/　19</span></header>
  <article>
    <figure role="img" aria-label="An array of compass needles" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <g class="drift">
      {#each Array(289) as _, i (i)}
        <path d="M-13 0L9 -4 16 0 9 4Z" transform="translate({(i%17-8)*30} {(Math.floor(i/17)-8)*30}) rotate({Math.atan2(Math.floor(i/17)-8,i%17-8)*57.3+i*1.5})" fill={i%7?"var(--a)":"var(--c)"}/>
      {/each}
    </g>
  </svg></figure>
    <section><h1>Vector</h1><small>Track　19　 /　 Sound poster</small></section>
    <div class="controls"><button type="button" onclick={() => modal.showModal()}>Change pass　↗</button>
    <span aria-live="polite">{labels[active]}</span>
    <dialog {@attach connect} aria-label="Confirm change">
      <form method="dialog">
        <p>Switch to {labels[1 - active]}?</p>
        <button value="cancel">Cancel</button>
        <button value="apply" onclick={() => active = 1 - active}>Apply</button>
      </form>
    </dialog></div>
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
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"art" "intro" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:850 clamp(2rem,19.3vw,8rem)/1.03 'Archivo Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere; text-transform:uppercase }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:0; cursor:pointer }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"art intro" "art controls"; grid-template-columns:1.25fr 1fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(54vw,74dvh)); grid-area:art }
    h1 { font-size:min(9.0vw,24dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 8s cubic-bezier(.7,0,.3,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.7,0,.3,1) }
  }
  @keyframes drift { to { transform:rotate(23deg) } }
  dialog { background:var(--bg); color:var(--ink); border:1px solid; padding:2rem } dialog::backdrop { background:#0009 }
</style>
