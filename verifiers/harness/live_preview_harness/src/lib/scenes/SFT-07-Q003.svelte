<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  type Work = { title: string; year: string; material: string; dim: string; prov: string; acc: string };
  const WORKS: Work[] = [
    { title: 'Testa Velata', year: '1742', material: 'Alabastro di Volterra', dim: '41 × 26 × 22 cm', prov: 'Collezione Bianchi, 1911', acc: 'CB-114' },
    { title: 'Torso di Luna', year: '1758', material: 'Alabastro traslucido', dim: '63 × 30 × 18 cm', prov: 'Dono Fondazione Sala, 1964', acc: 'CB-207' },
    { title: 'Colonna Spezzata', year: '1731', material: 'Alabastro venato', dim: '118 × 34 × 34 cm', prov: 'Scavo Cortile, 1898', acc: 'CB-032' },
    { title: "Rilievo d'Onda", year: '1766', material: 'Alabastro calcinato', dim: '52 × 74 × 9 cm', prov: 'Acquisto Comune, 1902', acc: 'CB-288' },
    { title: 'Vaso Silente', year: '1749', material: 'Alabastro rosa', dim: '47 × 24 × 24 cm', prov: 'Legato Ottavi, 1937', acc: 'CB-161' }
  ];
  let cards = $state<(HTMLButtonElement | null)[]>([null, null, null, null, null]);
  let stage: HTMLDivElement | null = $state(null);
  let fanned = $state(false);
  let selected = $state(0);
  let requested = $state(false);
  let booked = $state(false);
  let lux = $state(182);
  let reduced = false;
  const work = $derived(WORKS[selected]);
  const baseY = [0, 0, 0, 0, 0];

  function layout(fan: boolean, instant = false) {
    if (!stage) return;
    const w = stage.clientWidth;
    const cardW = cards[0]?.offsetWidth ?? 200;
    const step = Math.min(120, Math.max(52, (w - cardW) / 4.6));
    cards.forEach((el, i) => {
      if (!el) return;
      const o = i - 2;
      const vars = fan
        ? { x: o * step, y: -Math.abs(o) * 12 - 20, rotation: o * 13, scale: 1 }
        : { x: o * 7, y: Math.abs(o) * 5, rotation: o * 2.4, scale: 1 };
      baseY[i] = vars.y;
      if (instant || reduced) gsap.set(el, vars);
      else gsap.to(el, { ...vars, duration: 0.8, ease: 'power3.out', stagger: 0, overwrite: 'auto', delay: Math.abs(o) * 0.03 });
    });
  }
  function openFan() { fanned = true; layout(true); }
  function closeFan() { fanned = false; layout(false); }
  function lift(i: number, on: boolean) {
    const el = cards[i];
    if (!el || !fanned) return;
    if (reduced) return;
    gsap.to(el, { y: on ? baseY[i] - 26 : baseY[i], scale: on ? 1.05 : 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
  }
  function choose(i: number) { selected = i; requested = false; if (!fanned) openFan(); }

  const sala: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const ctx = gsap.context(() => {
      layout(false, true);
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 24, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from(cards.filter(Boolean) as HTMLButtonElement[], { y: '+=46', duration: 0.7, ease: 'power3.out', stagger: 0.05 });
      gsap.to('[data-light]', { opacity: 0.55, duration: 3.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, root);
    const ro = new ResizeObserver(() => layout(fanned, true));
    if (stage) ro.observe(stage);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => { lux = 176 + Math.round(Math.random() * 14); }, 1500);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      ro.disconnect();
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="sala" {@attach sala}>
  <header class="wall" data-enter>
    <div><strong>CORTILE&nbsp;BIANCO</strong><small>MUSEO DI SCULTURA · SALA III · STUDI IN ALABASTRO</small></div>
    <div class="hours"><span>MAR–DOM 10–18</span><span class="lux">LUCE {lux} LX</span></div>
  </header>

  <aside class="dossier" data-enter aria-label="Selected work dossier">
    <h2>SCHEDA {work.acc}</h2>
    <h3>{work.title}</h3>
    <dl>
      <div><dt>Data</dt><dd>{work.year}</dd></div>
      <div><dt>Materia</dt><dd>{work.material}</dd></div>
      <div><dt>Misure</dt><dd>{work.dim}</dd></div>
      <div><dt>Provenienza</dt><dd>{work.prov}</dd></div>
    </dl>
    <p class="note">La sala conserva cinque studi preparatori: il ventaglio si apre al passaggio del visitatore.</p>
    <div class="cons">
      <h4>CONSERVAZIONE</h4>
      <p>18.5 °C · 45% UR · {lux} LX</p>
      <h4>BIBLIOGRAFIA</h4>
      <p>Bianchi 1911, tav. IV · Sala 1964, p. 88</p>
    </div>
    <div class="hist">
      <h4>MOSTRE</h4>
      <ol>
        <li>1911 · Collezione Bianchi, sala II</li>
        <li>1964 · Rassegna dell'alabastro</li>
        <li>2019 · Riapertura del Cortile</li>
      </ol>
    </div>
    <svg class="barcode" viewBox="0 0 120 28" aria-hidden="true"><g fill="currentColor">{#each Array(24) as _, b}<rect x={b * 5} y="0" width={b % 3 === 0 ? 3 : 1.4} height="22"/>{/each}</g><text x="0" y="27" font-size="6" font-family="monospace" fill="currentColor">{work.acc} · SALA III</text></svg>
    {#if requested}
      <p class="stamp" role="status">RICHIESTA INVIATA ✓</p>
    {:else}
      <button type="button" class="request" onclick={() => (requested = true)}>RICHIEDI STUDIO</button>
    {/if}
  </aside>

  <section
    class="stage"
    bind:this={stage}
    aria-label="Fan of study postcards"
    onmouseenter={openFan}
    onmouseleave={closeFan}
  >
    <i class="light" data-light aria-hidden="true"></i>
    <div class="walltext">
      <h3>SALA III · VENTAGLIO DI STUDI</h3>
      <p>Cinque tavolette in alabastro, consultabili su richiesta. Il ventaglio si apre al visitatore come una mano di carte offerta al tavolo.</p>
    </div>
    <div class="table" aria-hidden="true"><span>TAVOLO DI CONSULTAZIONE · QUERCIA</span></div>
    <div class="scale" aria-hidden="true"><i></i><span>0 — 10 CM</span></div>
    {#each WORKS as w, i (w.acc)}
      <button
        type="button"
        class="card"
        class:sel={selected === i}
        bind:this={cards[i]}
        style:z-index={selected === i ? 8 : i + 1}
        aria-pressed={selected === i}
        aria-label={`Study {w.title}, {w.year}`}
        onmouseenter={() => lift(i, true)}
        onmouseleave={() => lift(i, false)}
        onfocus={() => { openFan(); lift(i, true); }}
        onblur={() => lift(i, false)}
        onclick={() => choose(i)}
      >
        <svg viewBox="0 0 200 240" aria-hidden="true">
          {#if i === 0}
            <ellipse cx="100" cy="92" rx="42" ry="52" fill="none" stroke="currentColor" stroke-width="2"/>
            <path d="M58 92q42 26 84 0M62 70q38 22 76 0M66 116q34 20 68 0" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 144q30 26 60 0l8 44H62z" fill="currentColor" opacity="0.16"/>
          {:else if i === 1}
            <path d="M84 40q16-10 32 0l10 44q-6 30-26 30t-26-30z" fill="currentColor" opacity="0.16"/>
            <path d="M84 40q16-10 32 0l10 44q-6 30-26 30t-26-30zM74 114q26 18 52 0l6 66H68z" fill="none" stroke="currentColor" stroke-width="2"/>
          {:else if i === 2}
            <path d="M78 60l10-14 12 10 12-12 10 16v120H78z" fill="currentColor" opacity="0.16"/>
            <path d="M78 60l10-14 12 10 12-12 10 16v120H78zM90 66v114M100 62v118M110 66v114" fill="none" stroke="currentColor" stroke-width="1.6"/>
          {:else if i === 3}
            <g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M40 80q30-24 60 0t60 0M40 104q30-24 60 0t60 0M40 128q30-24 60 0t60 0M40 152q30-24 60 0t60 0"/></g>
            <rect x="36" y="60" width="128" height="116" fill="none" stroke="currentColor" stroke-width="2"/>
          {:else}
            <path d="M86 44h28l-6 18q26 10 26 44t-34 62q-34-28-34-62t26-44z" fill="currentColor" opacity="0.16"/>
            <path d="M86 44h28l-6 18q26 10 26 44t-34 62q-34-28-34-62t26-44zM74 186h52" fill="none" stroke="currentColor" stroke-width="2"/>
          {/if}
        </svg>
        <span class="plate">{w.acc} · {w.year}</span>
        <span class="name">{w.title}</span>
      </button>
    {/each}
    <p class="stage-hint">{fanned ? 'SCEGLI UNO STUDIO · CLICK = SCHEDA' : 'AVVICINA IL PUNTATORE PER APRIRE IL VENTAGLIO · TOUCH: TOCCA'}</p>
  </section>

  <nav class="labels" data-enter aria-label="Wall labels">
    <h2>CARTELLINI</h2>
    {#each WORKS as w, i (w.acc)}
      <button type="button" class="label" class:sel={selected === i} onclick={() => choose(i)} onmouseenter={() => lift(i, true)} onmouseleave={() => lift(i, false)}>
        <b>{String(i + 1).padStart(2, '0')}</b>
        <span>{w.title}<em>{w.year} · {w.acc}</em></span>
      </button>
    {/each}
    <div class="visit">
      <h4>VISITA GUIDATA</h4>
      <p>SAB 11:00 · DOM 15:00 · MAX 12 PERSONE</p>
      <p>INTERO 12 · RIDOTTO 8 · UNDER 18 GRATIS</p>
      <button type="button" class="book" aria-pressed={booked} onclick={() => (booked = !booked)}>{booked ? 'PRENOTATA ✓' : 'PRENOTA VISITA'}</button>
    </div>
    <svg class="plan" viewBox="0 0 120 70" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="4" y="4" width="34" height="28"/><rect x="42" y="4" width="40" height="28"/><rect x="86" y="4" width="30" height="28"/><rect x="4" y="36" width="52" height="30"/><rect x="60" y="36" width="56" height="30"/></g>
      <rect x="42" y="4" width="40" height="28" fill="currentColor" opacity="0.18"/>
      <circle cx="62" cy="18" r="3" fill="var(--brass)"/>
      <text x="4" y="69" font-size="6" font-family="monospace" fill="currentColor">PIANO TERRA · SALA III</text>
    </svg>
  </nav>

  <footer class="floor" data-enter>
    <span>PIANO TERRA · LUCE NATURALE DA NORD</span>
    <span class="line" aria-hidden="true"></span>
    <span>SALA III · {lux} LX</span>
  </footer>
</main>

<style>
  .sala {
    --stone: oklch(94% 0.014 82);
    --ivory: oklch(97% 0.01 88);
    --sepia: oklch(32% 0.035 68);
    --dim: oklch(52% 0.03 70);
    --brass: oklch(68% 0.1 78);
    --hair: oklch(32% 0.035 68 / 0.22);
    min-height: 100dvh;
    display: grid;
    grid-template-rows: auto auto auto auto auto;
    grid-template-areas: 'wall' 'stage' 'dossier' 'labels' 'floor';
    overflow-x: clip;
    background: linear-gradient(180deg, var(--ivory), var(--stone) 60%);
    color: var(--sepia);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 Georgia, 'Times New Roman', serif;
  }
  .wall { grid-area: wall; display: flex; flex-wrap: wrap; gap: 0.4rem 1.4rem; align-items: baseline; justify-content: space-between; padding: 0.9rem 1rem 0.7rem; border-bottom: 1px solid var(--hair); }
  .wall strong { font: 400 clamp(1.4rem, 2.6vw, 2.2rem) / 1 Georgia, serif; letter-spacing: 0.12em; }
  .wall small { display: block; font: 400 0.54rem / 1.4 ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); margin-top: 0.3rem; }
  .hours { display: flex; gap: 1rem; font: 400 0.58rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); }
  .lux { color: var(--brass); }
  .dossier { grid-area: dossier; padding: 0.9rem 1rem; border-bottom: 1px solid var(--hair); display: flex; flex-direction: column; gap: 0.5rem; }
  .dossier h2 { margin: 0; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--brass); }
  .dossier h3 { margin: 0; font: 400 clamp(1.3rem, 2vw, 1.8rem) / 1.1 Georgia, serif; font-style: italic; }
  .dossier dl { margin: 0; display: grid; gap: 0.35rem; }
  .dossier dl div { display: grid; grid-template-columns: 6.2rem 1fr; gap: 0.6rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.3rem; }
  .dossier dt { font: 400 0.56rem ui-monospace, monospace; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dim); padding-top: 0.15rem; }
  .dossier dd { margin: 0; font-size: 0.74rem; }
  .note { margin: 0; font-size: 0.68rem; font-style: italic; color: var(--dim); }
  .cons { border-top: 1px solid var(--hair); padding-top: 0.5rem; display: grid; gap: 0.2rem; }
  .cons h4, .visit h4 { margin: 0.3rem 0 0.1rem; font: 700 0.52rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--brass); }
  .cons p, .visit p { margin: 0; font: 400 0.62rem ui-monospace, monospace; letter-spacing: 0.08em; color: var(--dim); }
  .hist { border-top: 1px solid var(--hair); padding-top: 0.5rem; }
  .hist h4 { margin: 0 0 0.3rem; font: 700 0.52rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--brass); }
  .hist ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.25rem; font-size: 0.66rem; color: var(--dim); }
  .barcode { margin-top: auto; width: 120px; height: 28px; color: var(--sepia); opacity: 0.75; }
  .request { min-height: 46px; border: 1px solid var(--sepia); background: none; color: var(--sepia); font: 700 0.62rem ui-monospace, monospace; letter-spacing: 0.24em; cursor: pointer; }
  .stamp { margin: 0; min-height: 46px; display: grid; place-items: center; border: 2px solid var(--brass); color: var(--brass); font: 700 0.72rem ui-monospace, monospace; letter-spacing: 0.26em; transform: rotate(-1.5deg); animation: stamp 0.35s cubic-bezier(0.2, 1.5, 0.4, 1) both; }
  @keyframes stamp { from { opacity: 0; transform: rotate(-1.5deg) scale(1.6); } }
  .stage { grid-area: stage; position: relative; height: 46dvh; min-height: 300px; overflow: hidden; border-bottom: 1px solid var(--hair); }
  .light { position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, oklch(100% 0.005 90 / 0.5) 46%, oklch(100% 0.005 90 / 0.5) 54%, transparent 70%); pointer-events: none; }
  .card { position: absolute; left: 50%; top: 50%; width: clamp(150px, 24%, 230px); aspect-ratio: 5 / 6; margin-left: calc(clamp(150px, 24%, 230px) / -2); margin-top: calc(clamp(150px, 24%, 230px) * -0.6); transform-origin: 50% 100%; display: grid; grid-template-rows: 1fr auto auto; gap: 0.2rem; padding: 0.6rem; border: 1px solid var(--hair); background: var(--ivory); color: var(--sepia); box-shadow: 0 14px 30px oklch(32% 0.035 68 / 0.18); cursor: pointer; font: inherit; text-align: left; }
  .card svg { width: 100%; height: 100%; min-height: 0; }
  .card .plate { font: 400 0.5rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); }
  .card .name { font: 400 italic 0.82rem / 1.2 Georgia, serif; }
  .card.sel { border: 2px solid var(--brass); box-shadow: 0 18px 38px oklch(32% 0.035 68 / 0.26); }
  .stage-hint { position: absolute; left: 0; right: 0; bottom: 0.5rem; margin: 0; text-align: center; font: 400 0.52rem ui-monospace, monospace; letter-spacing: 0.22em; color: var(--dim); pointer-events: none; }
  .walltext { position: absolute; top: 1rem; left: 1.1rem; max-width: 250px; pointer-events: none; }
  .walltext h3 { margin: 0 0 0.35rem; font: 700 0.6rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--brass); }
  .walltext p { margin: 0; font-size: 0.7rem; font-style: italic; line-height: 1.55; color: var(--dim); }
  .table { position: absolute; left: 12%; right: 12%; bottom: 16%; border-top: 2px solid var(--hair); pointer-events: none; }
  .table span { position: absolute; right: 0; top: 0.3rem; font: 400 0.5rem ui-monospace, monospace; letter-spacing: 0.22em; color: var(--dim); }
  .scale { position: absolute; left: 1.1rem; bottom: 1rem; display: grid; gap: 0.25rem; pointer-events: none; }
  .scale i { width: 72px; height: 5px; background: repeating-linear-gradient(90deg, var(--sepia) 0 9px, transparent 9px 18px); border: 1px solid var(--sepia); }
  .scale span { font: 400 0.5rem ui-monospace, monospace; letter-spacing: 0.18em; color: var(--dim); }
  .labels { grid-area: labels; padding: 0.8rem 1rem; display: flex; flex-direction: column; gap: 0.4rem; border-bottom: 1px solid var(--hair); }
  .labels h2 { margin: 0 0 0.2rem; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--brass); }
  .label { display: grid; grid-template-columns: 2rem 1fr; gap: 0.6rem; align-items: center; min-height: 48px; padding: 0.3rem 0.5rem; border: 1px solid var(--hair); background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .label b { font: 400 1rem Georgia, serif; color: var(--brass); }
  .label span { font-size: 0.76rem; }
  .label em { display: block; font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.16em; color: var(--dim); font-style: normal; margin-top: 0.1rem; }
  .label.sel { background: var(--sepia); color: var(--ivory); border-color: var(--sepia); }
  .label.sel em { color: oklch(97% 0.01 88 / 0.7); }
  .visit { border-top: 1px solid var(--hair); margin-top: 0.5rem; padding-top: 0.5rem; display: grid; gap: 0.35rem; }
  .book { min-height: 46px; border: 1px solid var(--sepia); background: none; color: var(--sepia); font: 700 0.6rem ui-monospace, monospace; letter-spacing: 0.22em; cursor: pointer; }
  .book[aria-pressed='true'] { background: var(--brass); border-color: var(--brass); color: var(--ivory); }
  .plan { margin-top: auto; width: 100%; max-width: 150px; height: auto; color: var(--sepia); opacity: 0.8; }
  .floor { grid-area: floor; display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); }
  .floor .line { flex: 1; height: 1px; background: var(--hair); }
  @media (max-width: 767px) {
    .walltext { max-width: 200px; }
    .walltext p { display: none; }
    .scale { display: none; }
  }
  @media (min-width: 768px) {
    .sala { height: 100dvh; grid-template-columns: minmax(0, 1fr) 330px; grid-template-rows: auto 1fr auto auto; grid-template-areas: 'wall wall' 'stage dossier' 'stage labels' 'floor floor'; }
    .stage { height: auto; min-height: 0; border-bottom: 0; border-right: 1px solid var(--hair); }
    .dossier { overflow-y: auto; }
    .labels { overflow-y: auto; border-bottom: 0; }
  }
  @media (min-width: 1200px) {
    .sala { grid-template-columns: 300px minmax(0, 1fr) 280px; grid-template-rows: auto 1fr auto; grid-template-areas: 'wall wall wall' 'dossier stage labels' 'floor floor floor'; }
    .dossier { border-bottom: 0; border-right: 1px solid var(--hair); }
    .stage { border-right: 1px solid var(--hair); }
    .labels { align-self: stretch; }
    .card { width: clamp(190px, 24%, 290px); margin-left: calc(clamp(190px, 24%, 290px) / -2); margin-top: calc(clamp(190px, 24%, 290px) * -0.6); }
    .walltext { max-width: 280px; }
  }
  @media (hover: hover) and (pointer: fine) {
    .request:hover { background: var(--sepia); color: var(--ivory); }
    .book:hover:not([aria-pressed='true']) { background: var(--sepia); color: var(--ivory); }
    .label:hover:not(.sel) { border-color: var(--brass); }
  }
  @media (prefers-reduced-motion: reduce) {
    .stamp { animation: none; }
  }
</style>