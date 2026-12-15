<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  let modal: HTMLDialogElement;
  function connect(node: HTMLDialogElement) { modal = node; }
  const noise = (i: number) => Math.abs(Math.sin(i * 109.31) * 31712.9) % 1;
  function ridge(k: number) {
    const points = Array.from({ length: 161 }, (_, i) => {
      const x = i * 10 - 80;
      const h = Math.sin(i * .083 + k * 1.7) * 78 + Math.cos(i * .22 + k) * 24;
      return x + ',' + (382 + 56*k + h + noise(i+k*47)*18);
    });
    return 'M-80 910 L' + points.join(' ') + ' L1520 910Z';
  }
</script>

<main>
  <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class={{ alternate:active === 1 }}>
    <defs>
      <radialGradient id="sky" cx=".5" cy=".46" r=".63">
        <stop stop-color="var(--c)"/><stop offset=".29" stop-color="var(--a)"/>
        <stop offset=".6" stop-color="var(--b)"/><stop offset="1" stop-color="var(--bg)"/>
      </radialGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#sky)"/>
    {#each Array(182) as _, i (i)}
      <circle cx={noise(i)*1440} cy={noise(i+500)*540} r={noise(i+88)*1.6} fill="var(--ink)"/>
    {/each}
    <circle cx="732" cy="365" r="136" fill="var(--c)"/>
    <g class="parallax">
      {#each Array(7) as _, k (k)}
        <path d={ridge(k)} fill="var(--bg)" opacity={.33+k*.11}/>
      {/each}
    </g>
  </svg>
  <header><strong>Ash Reed Assembly</strong><span>Ink on rice paper</span></header>
  <section>
    <div>
      <small>High country　 /　 07</small>
      <h1>Still Air</h1>
    </div>
    <aside><button type="button" onclick={() => modal.showModal()}>Change study　↗</button>
    <span aria-live="polite">{labels[active]}</span>
    <dialog {@attach connect} aria-label="Confirm change">
      <form method="dialog">
        <p>Switch to {labels[1 - active]}?</p>
        <button value="cancel">Cancel</button>
        <button value="apply" onclick={() => active = 1 - active}>Apply</button>
      </form>
    </dialog></aside>
  </section>
</main>

<style>
  main {
    --bg:#f2e8d9; --ink:oklch(from #292724 l c h); --a:#ce2e24; --b:#585c59; --c:#231d1b;
    min-height:100dvh; color:var(--ink); background:var(--bg); position:relative; isolation:isolate;
    padding:6vw 6vw 9vw; display:flex; flex-direction:column; justify-content:space-between;
    font:clamp(11px,1vw,16px)/1.4 ui-monospace,monospace
  }
  svg,main::before { position:absolute; inset:0; width:100%; height:100%; z-index:-2 }
  .alternate { transform:scaleX(-1); filter:hue-rotate(151deg) }
  main::before {
    content:''; z-index:-1;
    background:linear-gradient(var(--bg),transparent 23% 49%,var(--bg) 85%),
      repeating-linear-gradient(transparent 0 3px,#1111 3px 4px)
  }
  header,aside,section { display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap }
  section { flex-direction:column; align-items:start; gap:2rem }
  header,small { text-transform:uppercase; letter-spacing:.11em }
  h1 { margin:.05em 0; font:400 clamp(2rem,17.2vw,10rem)/1 'Instrument Serif',serif; letter-spacing:-.05em }
  button { font:inherit; cursor:pointer; color:var(--ink); background:var(--bg); padding:0 1.4em; min-width:44px; min-height:50px; border:1px solid; border-radius:30px }
  dialog { color:var(--ink); background:var(--bg); padding:2em; border:1px solid } dialog::backdrop { background:#0008 }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:5px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:inset 0 -4px var(--a) } }
  @media (min-width:768px) { main { padding:5vw } }
  @media (min-width:1200px) {
    section { flex-direction:row; align-items:end }
    h1 { font-size:min(14.2vw,22dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    .parallax { animation:float 6.7s ease-in-out infinite alternate }
  }
  @keyframes float { to { transform:translate(24px,-10px) } }
</style>
