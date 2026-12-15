<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const STUDIES = [
    { id: 's1', name: 'Testa di fanciulla', mat: 'Gesso · 1911', treat: 'Consolidamento' },
    { id: 's2', name: 'Torso acefalo', mat: 'Gesso · 1908', treat: 'Pulitura a solvente' },
    { id: 's3', name: 'Mano di studio', mat: 'Gesso · 1913', treat: 'Reintegrazione' },
    { id: 's4', name: 'Capitello ionico', mat: 'Gesso · 1902', treat: 'Distacco sali' }
  ];
  let stage: HTMLDivElement | null = $state(null);
  let traced = $state([0, 0, 0, 0]);
  let sel = $state(0);
  let tracing = $state(true);
  let humidity = $state(52);
  let reduced = false;
  const study = $derived(STUDIES[sel]);
  let last = { x: -999, y: -999 };
  let seq = 0;

  function spawn(x: number, y: number) {
    if (!stage || !tracing || reduced) return;
    const i = seq++ % STUDIES.length;
    traced[i] += 1;
    const el = document.createElement('div');
    el.className = 'trail';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.innerHTML = `<svg viewBox="0 0 60 76" aria-hidden="true">${
      i === 0
        ? '<ellipse cx="30" cy="26" rx="14" ry="17" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M18 44q12 10 24 0l4 22H14z" fill="currentColor" opacity="0.2"/><path d="M22 22q8 6 16 0" fill="none" stroke="currentColor" stroke-width="0.8"/>'
        : i === 1
          ? '<path d="M24 10q6-4 12 0l4 16q-2 12-10 12t-10-12z" fill="currentColor" opacity="0.2"/><path d="M24 10q6-4 12 0l4 16q-2 12-10 12t-10-12zM20 40q10 8 20 0l3 26H17z" fill="none" stroke="currentColor" stroke-width="1.6"/>'
          : i === 2
            ? '<path d="M26 12v22M32 10v24M38 14v20M22 34q10 14 20 0l2 26H20z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M22 34q10 14 20 0l2 26H20z" fill="currentColor" opacity="0.15"/>'
            : '<path d="M14 20q16-12 32 0M14 20q4 8 8 8M46 20q-4 8-8 8M22 28v26M38 28v26M18 54h24" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="18" cy="22" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="42" cy="22" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/>'
    }</svg><span>${STUDIES[i].name.split(' ')[0].toUpperCase()}</span>`;
    stage.appendChild(el);
    const rot = (Math.random() - 0.5) * 18;
    gsap.fromTo(el, { scale: 0.6, opacity: 0.95, rotation: rot, y: 0 }, {
      scale: 0.92,
      opacity: 0,
      y: 26,
      rotation: rot * 1.4,
      duration: 1.5,
      ease: 'power2.out',
      onComplete: () => el.remove()
    });
    const live = stage.querySelectorAll('.trail');
    if (live.length > 14) live[0].remove();
  }

  const studio: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    let pressing = false;
    const at = (e: PointerEvent) => {
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - last.x, y - last.y) < 52) return;
      last = { x, y };
      spawn(x, y);
    };
    stage?.addEventListener('pointermove', (e) => { if (fine.matches || pressing) at(e); }, { signal: events.signal });
    stage?.addEventListener('pointerdown', (e) => { pressing = true; at(e); }, { signal: events.signal });
    window.addEventListener('pointerup', () => { pressing = false; }, { signal: events.signal });
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 22, duration: 0.65, ease: 'power2.out', stagger: 0.07, clearProps: 'transform' });
      gsap.to('[data-mote]', { y: -18, x: 10, duration: 4, ease: 'sine.inOut', stagger: { each: 0.6, repeat: -1, yoyo: true } });
      gsap.to('[data-lamp]', { opacity: 0.5, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => { humidity = 48 + Math.round(Math.random() * 9); }, 1700);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="atelier" {@attach studio}>
  <header class="lintel" data-enter>
    <div><strong>ATELIER&nbsp;GESSO</strong><small>STUDIO DI RESTAURO · SALA STUDI · FIRENZE</small></div>
    <span class="climate">UR {humidity}% · 19.8°C</span>
  </header>

  <div class="floor">
    <aside class="index" data-enter aria-label="Study index">
      <h2>STUDI / TRACCIATI</h2>
      {#each STUDIES as s, i (s.id)}
        <button type="button" class:sel={sel === i} aria-pressed={sel === i} onclick={() => (sel = i)}>
          <b>0{i + 1}</b><span>{s.name}<em>{s.mat}</em></span><em class="count">{traced[i]}</em>
        </button>
      {/each}
      <p class="index-note">OGNI PASSAGGIO DEL PUNTATORE LASCIA UNA CARTA DI STUDIO: LA MEMORIA DEL GESTO.</p>
      <div class="sala">
        <h3>OGGI IN SALA</h3>
        <ol>
          <li><b>09:00</b><span>Consolidamento testa</span></li>
          <li><b>13:30</b><span>Pulitura torso</span></li>
          <li><b>16:00</b><span>Calco capitello</span></li>
        </ol>
      </div>
      <div class="controls">
        <button type="button" class="mode" aria-pressed={tracing} onclick={() => (tracing = !tracing)}>{tracing ? 'TRACCIATURA ON' : 'TRACCIATURA OFF'}</button>
      </div>
    </aside>

    <section class="wall" bind:this={stage} aria-label="Plaster wall, move the pointer to leave study cards">
      <svg class="chalk" viewBox="0 0 200 200" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.4">
          <ellipse cx="100" cy="70" rx="34" ry="42"/>
          <path d="M66 70q34 22 68 0M70 46q30 18 60 0M74 96q26 16 52 0"/>
          <path d="M72 112q28 24 56 0l10 52H62z"/>
          <path d="M62 164h76"/>
        </g>
      </svg>
      <div class="pinned p1" data-enter>
        <i class="tape" aria-hidden="true"></i>
        <svg viewBox="0 0 60 76" aria-hidden="true"><ellipse cx="30" cy="26" rx="14" ry="17" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M18 44q12 10 24 0l4 22H14z" fill="currentColor" opacity="0.2"/></svg>
        <span>TESTA · 1911</span>
      </div>
      <div class="pinned p2" data-enter>
        <i class="tape" aria-hidden="true"></i>
        <svg viewBox="0 0 60 76" aria-hidden="true"><path d="M24 10q6-4 12 0l4 16q-2 12-10 12t-10-12zM20 40q10 8 20 0l3 26H17z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
        <span>TORSO · 1908</span>
      </div>
      <div class="pinned p3" data-enter>
        <i class="tape" aria-hidden="true"></i>
        <svg viewBox="0 0 60 76" aria-hidden="true"><path d="M14 20q16-12 32 0M22 28v26M38 28v26M18 54h24" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="18" cy="22" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="42" cy="22" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
        <span>CAPITELLO · 1902</span>
      </div>
      <i class="gridline g1" aria-hidden="true"></i>
      <i class="gridline g2" aria-hidden="true"></i>
      <i class="pedestal" aria-hidden="true"></i>
      <span class="mote m1" data-mote aria-hidden="true"></span>
      <span class="mote m2" data-mote aria-hidden="true"></span>
      <span class="mote m3" data-mote aria-hidden="true"></span>
      <i class="lamp" data-lamp aria-hidden="true"></i>
      <p class="wall-hint">MUOVI IL PUNTATORE SUL MURO · TOUCH: TRASCINA · LE CARTE SVANISCONO COME POLVERE DI GESSO</p>
    </section>

    <aside class="dossier" data-enter aria-label="Restoration dossier">
      <h2>SCHEDA DI RESTAURO</h2>
      <h3>{study.name}</h3>
      <dl>
        <div><dt>Materia</dt><dd>{study.mat}</dd></div>
        <div><dt>Trattamento</dt><dd>{study.treat}</dd></div>
        <div><dt>Tracciati</dt><dd>{traced[sel]}</dd></div>
        <div><dt>Stato</dt><dd>IN CORSO</dd></div>
      </dl>
      <p class="note">Il gesso ricorda ogni tocco: le carte che lasci sul muro sono calchi leggeri del tuo percorso, archiviati per quattro studi.</p>
      <div class="diary">
        <h3>DIARIO / LOG</h3>
        <ol>
          <li>08:40 · UR stabile 52%</li>
          <li>09:15 · testa consolidata</li>
          <li>10:02 · sala aperta</li>
        </ol>
      </div>
      <div class="tools">
        <h3>FERREZZA / TOOLS</h3>
        <ol>
          <li>SPATOLA 12 MM</li>
          <li>PENNELLO VAIO</li>
          <li>SOLVENTE LENTO</li>
          <li>CALCO IN SILICONE</li>
        </ol>
      </div>
    </aside>
  </div>

  <footer class="threshold" data-enter>
    <span>SALA STUDI · LUCE DA NORD</span>
    <span class="chalk" aria-hidden="true"></span>
    <span>ATELIER GESSO · FIRENZE · 1902</span>
  </footer>
</main>

<style>
  .atelier {
    --stone: oklch(94% 0.014 82);
    --ivory: oklch(97% 0.01 88);
    --sepia: oklch(32% 0.035 68);
    --dim: oklch(52% 0.03 70);
    --brass: oklch(68% 0.1 78);
    --hair: oklch(32% 0.035 68 / 0.22);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(180deg, var(--ivory), var(--stone) 65%);
    color: var(--sepia);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.55 Georgia, serif;
  }
  .lintel { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: baseline; justify-content: space-between; padding: 0.8rem 1rem 0.6rem; border-bottom: 1px solid var(--hair); }
  .lintel strong { font: 400 clamp(1.3rem, 2.4vw, 2rem) / 1 Georgia, serif; letter-spacing: 0.16em; }
  .lintel small { display: block; font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); margin-top: 0.3rem; }
  .climate { font: 400 0.6rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--brass); }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.8rem; }
  .index { flex: none; display: flex; flex-direction: column; gap: 0.5rem; }
  .index h2, .dossier h2 { margin: 0; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--brass); }
  .index button { display: grid; grid-template-columns: 1.8rem 1fr auto; gap: 0.6rem; align-items: center; min-height: 52px; padding: 0.35rem 0.5rem; border: 1px solid var(--hair); border-bottom: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .index button:last-of-type { border-bottom: 1px solid var(--hair); }
  .index b { color: var(--brass); font: 700 0.8rem ui-monospace, monospace; }
  .index span { font-size: 0.76rem; }
  .index span em { display: block; font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.14em; color: var(--dim); font-style: normal; margin-top: 0.1rem; }
  .index .count { font: 700 0.9rem ui-monospace, monospace; color: var(--sepia); font-style: normal; }
  .index button.sel { background: var(--sepia); color: var(--ivory); }
  .index button.sel span em { color: oklch(97% 0.01 88 / 0.7); }
  .index button.sel .count, .index button.sel b { color: var(--brass); }
  .index-note { margin: 0.2rem 0 0; font-size: 0.6rem; font-style: italic; color: var(--dim); }
  .controls { margin-top: auto; }
  .mode { width: 100%; min-height: 46px; border: 1px solid var(--sepia); background: none; color: var(--sepia); font: 700 0.6rem ui-monospace, monospace; letter-spacing: 0.24em; cursor: pointer; }
  .mode[aria-pressed='true'] { background: var(--sepia); color: var(--ivory); }
  .wall { position: relative; flex: none; height: 46dvh; min-height: 280px; overflow: hidden; border: 1px solid var(--hair); background: oklch(96% 0.012 84); cursor: crosshair; touch-action: none; }
  .chalk { position: absolute; left: 30%; top: 4%; width: 40%; height: auto; color: var(--sepia); opacity: 0.1; pointer-events: none; }
  .pinned { position: absolute; bottom: 13%; width: 92px; padding: 0.35rem; background: var(--ivory); border: 1px solid var(--hair); box-shadow: 0 10px 22px oklch(32% 0.035 68 / 0.16); color: var(--sepia); display: grid; gap: 0.2rem; pointer-events: none; }
  .pinned svg { width: 100%; height: 66px; display: block; }
  .pinned span { font: 400 0.46rem ui-monospace, monospace; letter-spacing: 0.16em; color: var(--dim); text-align: center; }
  .pinned .tape { position: absolute; left: 50%; top: -7px; width: 34px; height: 12px; margin-left: -17px; background: oklch(88% 0.03 82 / 0.8); transform: rotate(-2deg); }
  .p1 { left: 16%; transform: rotate(-3deg); }
  .p2 { left: 45%; transform: rotate(2deg); }
  .p3 { left: 72%; transform: rotate(-2deg); }
  .sala, .diary { border-top: 1px solid var(--hair); margin-top: 0.6rem; padding-top: 0.6rem; }
  .sala h3, .dossier .diary h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .sala ol, .diary ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.6rem; }
  .sala li { display: grid; grid-template-columns: 2.8rem 1fr; gap: 0.4rem; color: var(--dim); }
  .sala b { color: var(--brass); }
  .diary ol { font: 400 0.58rem ui-monospace, monospace; letter-spacing: 0.06em; color: var(--dim); }
  .diary li:first-child { color: var(--brass); }
  .gridline { position: absolute; background: var(--hair); }
  .g1 { left: 0; right: 0; top: 33%; height: 1px; }
  .g2 { left: 0; right: 0; top: 66%; height: 1px; }
  .pedestal { position: absolute; left: 14%; right: 14%; bottom: 12%; height: 2px; background: var(--sepia); opacity: 0.35; }
  .mote { position: absolute; width: 4px; height: 4px; border-radius: 50%; background: var(--brass); opacity: 0.5; }
  .m1 { left: 22%; top: 30%; }
  .m2 { left: 64%; top: 44%; }
  .m3 { left: 44%; top: 70%; }
  .lamp { position: absolute; right: 6%; top: 8%; width: 10px; height: 10px; border-radius: 50%; background: var(--brass); box-shadow: 0 0 12px var(--brass); }
  .wall-hint { position: absolute; left: 6%; right: 6%; bottom: 4%; margin: 0; text-align: center; font: 400 0.52rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); pointer-events: none; }
  .trail { position: absolute; width: 64px; margin: -40px 0 0 -32px; padding: 0.3rem; background: var(--ivory); border: 1px solid var(--hair); box-shadow: 0 8px 18px oklch(32% 0.035 68 / 0.18); color: var(--sepia); pointer-events: none; display: grid; gap: 0.15rem; will-change: transform, opacity; }
  .trail svg { width: 100%; height: 58px; display: block; }
  .trail span { font: 400 0.44rem ui-monospace, monospace; letter-spacing: 0.18em; color: var(--dim); text-align: center; }
  .dossier { flex: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .dossier h3 { margin: 0; font: 400 italic clamp(1.2rem, 2vw, 1.7rem) / 1.1 Georgia, serif; }
  .dossier dl { margin: 0; flex: 1; min-height: 0; display: grid; gap: 0.35rem; align-content: space-between; }
  .dossier dl div { display: grid; grid-template-columns: 6.4rem 1fr; gap: 0.6rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.3rem; }
  .dossier dt { font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dim); padding-top: 0.15rem; }
  .dossier dd { margin: 0; font-size: 0.72rem; }
  .note { margin: 0; font-size: 0.66rem; font-style: italic; color: var(--dim); }
  .tools { margin-top: auto; border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .tools h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--brass); }
  .tools ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font: 400 0.58rem ui-monospace, monospace; letter-spacing: 0.12em; color: var(--dim); }
  .threshold { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); }
  .chalk { flex: 1; height: 1px; background: linear-gradient(90deg, var(--sepia), transparent); }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: 260px minmax(0, 1fr); grid-template-rows: 1fr auto; }
    .index { grid-row: 1 / 3; overflow-y: auto; min-height: 0; }
    .index button { flex: 1; }
    .wall { height: auto; min-height: 0; }
    .dossier { grid-column: 2; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: 280px minmax(0, 1fr) 300px; grid-template-rows: 1fr; padding: 1.1rem; gap: 1.1rem; }
    .index { grid-row: 1; }
    .wall { grid-column: 2; grid-row: 1; }
    .dossier { grid-column: 3; grid-row: 1; overflow-y: auto; }
  }
  @media (hover: hover) and (pointer: fine) {
    .index button:hover:not(.sel) { background: oklch(32% 0.035 68 / 0.07); }
    .mode:hover:not([aria-pressed='true']) { background: oklch(32% 0.035 68 / 0.1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .trail { display: none; }
  }
</style>