<script lang="ts">
  import gsap from 'gsap';
  import { Draggable } from 'gsap/Draggable';
  import { InertiaPlugin } from 'gsap/InertiaPlugin';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Draggable, InertiaPlugin);

  const SPECIES = [
    { name: 'Filix spiralis', family: 'Dryopteridaceae', origin: 'Java · 1’200 m', fronds: 12, tone: 'var(--moss)', path: 'M50 4q13 22 13 46t-13 46q-13-22-13-46t13-46z' },
    { name: 'Cyathea umbra', family: 'Cyatheaceae', origin: 'Borneo · 900 m', fronds: 8, tone: 'var(--deep)', path: 'M50 2q17 30 15 52t-15 44q-13-22-15-44t15-52z' },
    { name: 'Osmunda regalis', family: 'Osmundaceae', origin: 'Wales · 200 m', fronds: 16, tone: 'var(--sage)', path: 'M50 6q9 26 9 44t-9 44q-9-26-9-44t9-44z' },
    { name: 'Dicksonia antarctica', family: 'Dicksoniaceae', origin: 'Tasmania · 600 m', fronds: 10, tone: 'var(--olive)', path: 'M50 2q20 26 18 50t-18 46q-16-22-18-46t18-50z' }
  ];
  let pod: HTMLDivElement | null = $state(null);
  let stage: HTMLDivElement | null = $state(null);
  let proxy: HTMLDivElement | null = $state(null);
  let species = $state(0);
  let rx = $state(-12);
  let ry = $state(24);
  let humidity = $state(78);
  let reduced = false;
  const view = { rx: -12, ry: 24 };
  const spec = $derived(SPECIES[species]);
  let drag: Draggable | null = null;
  let spin: ((t: number, dt: number) => void) | null = null;

  function apply() {
    if (pod) gsap.set(pod, { rotationX: view.rx, rotationY: view.ry });
    rx = Math.round(view.rx);
    ry = Math.round(((view.ry % 360) + 360) % 360);
  }
  function pick(i: number) {
    species = i;
    if (!reduced && pod) gsap.fromTo(pod, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
  }
  function preset(rxT: number, ryT: number) {
    if (reduced) { view.rx = rxT; view.ry = ryT; apply(); return; }
    gsap.to(view, { rx: rxT, ry: ryT, duration: 1, ease: 'power3.inOut', overwrite: 'auto', onUpdate: apply });
  }

  const hall: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    apply();
    let last = { x: 0, y: 0 };
    let holding = false;
    if (proxy && stage) {
      drag = Draggable.create(proxy, {
        type: 'x,y',
        trigger: stage,
        inertia: !reduce.matches,
        onPress() { holding = true; last = { x: this.x, y: this.y }; },
        onDrag() {
          const dx = this.x - last.x;
          const dy = this.y - last.y;
          last = { x: this.x, y: this.y };
          view.ry += dx * 0.4;
          view.rx = Math.max(-72, Math.min(72, view.rx - dy * 0.3));
          apply();
        },
        onThrowUpdate() {
          const dx = this.x - last.x;
          const dy = this.y - last.y;
          last = { x: this.x, y: this.y };
          view.ry += dx * 0.4;
          view.rx = Math.max(-72, Math.min(72, view.rx - dy * 0.3));
          apply();
        },
        onRelease() { holding = false; }
      })[0];
    }
    spin = (_t, dt) => {
      if (holding || reduced || document.hidden) return;
      view.ry += Math.min(dt, 64) * 0.006;
      apply();
    };
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.ticker.add(spin!);
      gsap.from('[data-enter]', { y: 22, duration: 0.65, ease: 'power2.out', stagger: 0.07, clearProps: 'transform' });
      gsap.from(pod!, { scale: 0.8, duration: 1.1, ease: 'power3.out', clearProps: 'scale' });
      gsap.to('[data-spore]', { y: -14, x: 6, duration: 3.4, ease: 'sine.inOut', stagger: { each: 0.4, repeat: -1, yoyo: true } });
      gsap.to('[data-shadow]', { scaleX: 1.08, opacity: 0.16, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => { humidity = 74 + Math.round(Math.random() * 9); }, 1800);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      events.abort();
      drag?.kill();
      drag = null;
      if (spin) gsap.ticker.remove(spin);
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="hall" {@attach hall}>
  <header class="ridge" data-enter>
    <div><strong>FERNAXIS&nbsp;CONSERVATORY</strong><small>SPECIMEN HALL · GLASSHOUSE 4 · MIST ON</small></div>
    <span class="climate">UR {humidity}% · 22.6°C</span>
  </header>

  <div class="floor">
    <section class="stage" bind:this={stage} aria-label="Specimen viewer, drag to rotate">
      <div class="pod" bind:this={pod}>
        {#each Array(spec.fronds) as _, i (i)}
          <div class="frond" style:transform={`rotateY(${(360 / spec.fronds) * i}deg)`} style:color={spec.tone}>
            <svg viewBox="0 0 100 100" aria-hidden="true"><path d={spec.path} fill="currentColor" opacity="0.34"/><path d={spec.path} fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M50 8v84" stroke="currentColor" stroke-width="1"/></svg>
          </div>
        {/each}
        <i class="hoop h1" aria-hidden="true"></i>
        <i class="hoop h2" aria-hidden="true"></i>
        <i class="hoop h3" aria-hidden="true"></i>
        <i class="core" aria-hidden="true"></i>
      </div>
      <i class="shadow" data-shadow aria-hidden="true"></i>
      <span class="spore s1" data-spore aria-hidden="true"></span>
      <span class="spore s2" data-spore aria-hidden="true"></span>
      <span class="spore s3" data-spore aria-hidden="true"></span>
      <span class="spore s4" data-spore aria-hidden="true"></span>
      <div class="proxy" bind:this={proxy} aria-hidden="true"></div>
      <p class="stage-hint">TRASCINA PER RUOTARE · LANCIA PER INERZIA · DRAG TO ROTATE</p>
    </section>

    <aside class="dossier" aria-label="Specimen dossier">
      <h2 data-enter>{spec.name}</h2>
      <p class="fam" data-enter>{spec.family} · {spec.origin}</p>
      <div class="readout" data-enter aria-label="Rotation readout">
        <div><span>RX</span><b>{rx}°</b></div>
        <div><span>RY</span><b>{ry}°</b></div>
        <div><span>FRONDS</span><b>{spec.fronds}</b></div>
      </div>
      <div class="views" data-enter aria-label="View presets">
        <button type="button" onclick={() => preset(-12, 24)}>VISTA LIBERA</button>
        <button type="button" onclick={() => preset(-90, 0)}>DALL'ALTO</button>
        <button type="button" onclick={() => preset(0, 0)}>DI PROFILO</button>
      </div>
      <p class="note" data-enter>La spirale è una felce arborea essiccata e riumidificata: dodici fronde montate su un asse di ottone. Ruotala come si ruota un erbario tra le dita.</p>
      <svg class="anatomy" data-enter viewBox="0 0 200 90" aria-label="Frond anatomy diagram">
        <path d="M60 8q22 20 22 38t-22 38q-22-20-22-38t22-38z" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <path d="M60 10v72M42 30h36M40 46h40M42 62h36" stroke="currentColor" stroke-width="0.8"/>
        <g stroke="currentColor" stroke-width="0.8"><path d="M82 24h44M80 46h46M82 66h44"/></g>
        <circle cx="70" cy="58" r="2.4" fill="var(--earth)"/>
        <g font-size="7" font-family="monospace" fill="currentColor"><text x="130" y="26">RACHIS</text><text x="130" y="48">PINNA</text><text x="130" y="68">SORUS</text></g>
        <text x="8" y="86" font-size="6.5" font-family="monospace" fill="currentColor">TAV. IV · FRONDA SEZIONATA</text>
      </svg>
      <div class="species" data-enter aria-label="Species switch">
        <h3>CAMBIA SPECIMEN</h3>
        {#each SPECIES as s, i (s.name)}
          <button type="button" class:sel={species === i} aria-pressed={species === i} onclick={() => pick(i)}>
            <b>0{i + 1}</b><span>{s.name}</span>
          </button>
        {/each}
      </div>
    </aside>
  </div>

  <footer class="glass" data-enter>
    <span>VETRO 4 · NEBBIA 06:00–19:00</span>
    <span class="vine" aria-hidden="true"></span>
    <span>ERBARIO VIVO · {spec.fronds} FRONDE</span>
  </footer>
</main>

<style>
  .hall {
    --paper: oklch(94% 0.022 125);
    --ink: oklch(28% 0.04 150);
    --dim: oklch(48% 0.035 140);
    --moss: oklch(48% 0.09 150);
    --deep: oklch(38% 0.07 160);
    --sage: oklch(62% 0.08 140);
    --olive: oklch(55% 0.07 110);
    --earth: oklch(55% 0.07 70);
    --hair: oklch(28% 0.04 150 / 0.2);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(180deg, var(--paper), oklch(90% 0.03 120) 70%);
    color: var(--ink);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.55 Georgia, serif;
  }
  .ridge { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: baseline; justify-content: space-between; padding: 0.8rem 1rem 0.6rem; border-bottom: 1px solid var(--hair); }
  .ridge strong { font: 400 clamp(1.2rem, 2.2vw, 1.9rem) / 1 Georgia, serif; letter-spacing: 0.14em; }
  .ridge small { display: block; font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); margin-top: 0.3rem; }
  .climate { font: 400 0.6rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--moss); }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.9rem; padding: 0.9rem 1rem; }
  .stage { position: relative; flex: none; height: 48dvh; min-height: 300px; display: grid; place-items: center; perspective: 1200px; overflow: hidden; border: 1px solid var(--hair); background: oklch(96% 0.018 125 / 0.6); touch-action: none; cursor: grab; }
  .stage:active { cursor: grabbing; }
  .pod { position: relative; width: min(58%, 340px); aspect-ratio: 1; transform-style: preserve-3d; }
  .frond { position: absolute; inset: 10% 0; transform-style: preserve-3d; backface-visibility: visible; }
  .frond svg { width: 100%; height: 100%; display: block; }
  .hoop { position: absolute; left: 6%; right: 6%; aspect-ratio: 1; border: 1.5px solid var(--earth); border-radius: 50%; opacity: 0.7; }
  .h1 { top: -19%; transform: rotateX(90deg); }
  .h2 { top: 6%; transform: rotateX(90deg); }
  .h3 { top: 31%; transform: rotateX(90deg); }
  .core { position: absolute; left: 42%; top: 42%; width: 16%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 36% 32%, oklch(80% 0.06 120) 0 18%, var(--moss) 60%, var(--deep) 100%); }
  .shadow { position: absolute; left: 26%; right: 26%; bottom: 9%; height: 5%; border-radius: 50%; background: var(--ink); opacity: 0.12; }
  .spore { position: absolute; width: 5px; height: 5px; border-radius: 50%; background: var(--sage); opacity: 0.7; }
  .s1 { left: 18%; top: 26%; }
  .s2 { left: 76%; top: 34%; }
  .s3 { left: 30%; top: 70%; }
  .s4 { left: 68%; top: 76%; }
  .proxy { position: absolute; left: 0; top: 0; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
  .stage-hint { position: absolute; left: 0.8rem; right: 0.8rem; bottom: 0.5rem; margin: 0; text-align: center; font: 400 0.52rem ui-monospace, monospace; letter-spacing: 0.22em; color: var(--dim); pointer-events: none; }
  .dossier { flex: none; display: flex; flex-direction: column; gap: 0.7rem; }
  .dossier h2 { margin: 0; font: 400 italic clamp(1.4rem, 2.4vw, 2rem) / 1.1 Georgia, serif; }
  .fam { margin: 0; font: 400 0.6rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); }
  .readout { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; }
  .readout div { border: 1px solid var(--hair); padding: 0.45rem 0.6rem; display: grid; gap: 0.1rem; background: oklch(96% 0.018 125 / 0.7); }
  .readout span { font: 400 0.5rem ui-monospace, monospace; letter-spacing: 0.24em; color: var(--dim); }
  .readout b { font: 700 1.1rem ui-monospace, monospace; color: var(--moss); }
  .views { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
  .views button { min-height: 46px; border: 1px solid var(--ink); background: none; color: var(--ink); font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.16em; cursor: pointer; }
  .note { margin: 0; font-size: 0.7rem; font-style: italic; color: var(--dim); }
  .anatomy { margin-top: 0.4rem; width: 100%; max-width: 240px; height: auto; color: var(--dim); }
  .species { display: flex; flex-direction: column; margin-top: auto; }
  .species h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.28em; color: var(--earth); }
  .species button { display: grid; grid-template-columns: 1.8rem 1fr; gap: 0.5rem; align-items: center; width: 100%; min-height: 44px; padding: 0.3rem 0.5rem; border: 1px solid var(--hair); border-bottom: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .species button:last-child { border-bottom: 1px solid var(--hair); }
  .species b { color: var(--earth); font: 700 0.7rem ui-monospace, monospace; }
  .species span { font-size: 0.74rem; font-style: italic; }
  .species button.sel { background: var(--ink); color: var(--paper); }
  .species button.sel b { color: var(--sage); }
  .glass { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); }
  .vine { flex: 1; height: 1px; background: linear-gradient(90deg, var(--moss), transparent); }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: minmax(0, 1fr) 320px; }
    .stage { height: auto; min-height: 0; }
    .dossier { overflow-y: auto; min-height: 0; }
    .species button { flex: 1; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: minmax(0, 1fr) 380px; padding: 1.2rem 1.4rem; gap: 1.4rem; }
    .pod { width: min(52%, 420px); }
  }
  @media (hover: hover) and (pointer: fine) {
    .views button:hover { background: var(--ink); color: var(--paper); }
    .species button:hover:not(.sel) { background: oklch(28% 0.04 150 / 0.07); }
  }
  @media (prefers-reduced-motion: reduce) {
    .stage { cursor: default; }
  }
</style>