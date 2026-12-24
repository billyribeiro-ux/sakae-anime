<script lang="ts">
  import gsap from 'gsap';
  import { Flip } from 'gsap/Flip';
  import { Draggable } from 'gsap/Draggable';
  import { tick } from 'svelte';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Flip, Draggable);

  type Cue = { id: string; name: string; h: number; c: number; int: number; focus: number };
  let cues = $state<Cue[]>([
    { id: 'c1', name: 'AMBER WASH', h: 72, c: 0.14, int: 82, focus: 58 },
    { id: 'c2', name: 'CYC BLUE', h: 232, c: 0.13, int: 64, focus: 74 },
    { id: 'c3', name: 'MAGENTA SPLIT', h: 330, c: 0.15, int: 71, focus: 40 },
    { id: 'c4', name: 'GREEN LASER', h: 142, c: 0.16, int: 55, focus: 22 },
    { id: 'c5', name: 'UV HAZE', h: 282, c: 0.12, int: 47, focus: 86 },
    { id: 'c6', name: 'WHITE KEY', h: 92, c: 0.03, int: 90, focus: 50 }
  ]);
  let cardEls = $state<(HTMLDivElement | null)[]>([null, null, null, null, null, null]);
  let list: HTMLDivElement | null = $state(null);
  let sel = $state(0);
  let active = $state(0);
  let running = $state(false);
  let saved = $state(false);
  let stored = $state(false);
  let frames = $state(0);
  let reduced = false;
  const selected = $derived(cues[sel]);
  let drags: Draggable[] = [];
  let runTimer = 0;
  let dmxTimer = 0;

  function reorder(from: number, to: number, dragged: HTMLDivElement) {
    const els = cardEls.filter(Boolean) as HTMLDivElement[];
    const state = Flip.getState(els);
    const next = [...cues];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    cues = next;
    sel = to;
    tick().then(() => {
      Flip.from(state, { duration: 0.3, ease: 'power2.out', targets: els.filter((el) => el !== dragged) });
    });
  }

  const rig: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const els = cardEls.filter(Boolean) as HTMLDivElement[];
    drags = els.map((el) =>
      Draggable.create(el, {
        type: 'y',
        bounds: list ?? undefined,
        zIndexBoost: false,
        onPress() {
          gsap.set(el, { zIndex: 12, scale: 1.02 });
          sel = cues.findIndex((c) => c.id === el.dataset.cue);
        },
        onDrag() {
          const myIdx = cues.findIndex((c) => c.id === el.dataset.cue);
          for (const other of els) {
            if (other === el) continue;
            if (this.hitTest(other, '50%')) {
              const otherIdx = cues.findIndex((c) => c.id === other.dataset.cue);
              if (otherIdx !== myIdx) reorder(myIdx, otherIdx, el);
              break;
            }
          }
        },
        onRelease() {
          gsap.to(el, { y: 0, scale: 1, zIndex: 1, duration: 0.35, ease: 'power3.out' });
        }
      })[0]
    );
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 22, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from('[data-beam]', { scaleY: 0.6, opacity: 0.6, transformOrigin: '50% 0%', duration: 0.7, ease: 'power3.out', stagger: 0.05, clearProps: 'transform,opacity' });
      gsap.to('[data-beam]', { rotation: 1.6, transformOrigin: '50% 0%', duration: 3.6, ease: 'sine.inOut', stagger: { each: 0.3, repeat: -1, yoyo: true } });
    }, root);
    if (!reduce.matches) dmxTimer = window.setInterval(() => { frames += 44; }, 500);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearInterval(runTimer);
      window.clearInterval(dmxTimer);
      events.abort();
      drags.forEach((d) => d.kill());
      drags = [];
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };

  function toggleRun() {
    running = !running;
    window.clearInterval(runTimer);
    if (running) runTimer = window.setInterval(() => { active = (active + 1) % cues.length; }, 2400);
  }
</script>

<main class="stagehouse" {@attach rig}>
  <header class="bar" data-enter>
    <strong>PRISMATICA&nbsp;STAGE</strong>
    <span>CUE STACK · SHOW A · HOUSE LEFT</span>
    <span class="dmx" role="status">DMX {frames} fr</span>
  </header>

  <div class="floor">
    <section class="stack" aria-label="Draggable cue stack">
      <h2 data-enter>CUE STACK · TRASCINA PER RIORDINARE</h2>
      <div class="list" bind:this={list}>
        {#each cues as cue, i (cue.id)}
          <div
            class="card"
            class:sel={sel === i}
            class:live={active === i && running}
            bind:this={cardEls[i]}
            data-cue={cue.id}
            role="button"
            tabindex="0"
            aria-label={`Cue {i + 1}: {cue.name}. Drag to reorder.`}
            onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sel = i; } }}
            onclick={() => (sel = i)}
          >
            <i class="edge" style:background={`oklch(75% ${cue.c} ${cue.h})`} aria-hidden="true"></i>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <span class="name">{cue.name}<em>INT {cue.int} · FOC {cue.focus}</em></span>
            <span class="grip" aria-hidden="true">⠿</span>
          </div>
        {/each}
      </div>
      <p class="stack-note" data-enter>LA PILA È IL PROGRAMMA: L'ORDINE DELLE GELATINE DECIDE LA SEQUENZA DELLO SHOW.</p>
      <div class="timeline" data-enter aria-label="Current cue order">
        <h3>ORDER / LIVE</h3>
        <div class="chips">
          {#each cues as c, i (c.id)}
            <i style:background={`oklch(75% ${c.c} ${c.h})`} title={c.name}></i>
          {/each}
        </div>
        <span>{cues.map((c) => c.name.split(' ')[0]).join(' → ')}</span>
      </div>
      <button type="button" class="save" aria-pressed={saved} onclick={() => (saved = !saved)}>{saved ? 'STACK SAVED ✓' : 'SAVE STACK'}</button>
    </section>

    <section class="preview" aria-label="Stage beam preview">
      <div class="beams">
        {#each cues as cue, i (cue.id)}
          <div
            class="beam"
            data-beam
            class:live={active === i && running}
            style:left={`${((i + 0.5) / cues.length) * 100}%`}
            style:width={`${6 + cue.focus * 0.16}%`}
            style:opacity={active === i && running ? 0.95 : 0.3 + cue.int / 250}
            aria-hidden="true"
          >
            <i style:background={`linear-gradient(180deg, oklch(78% ${cue.c} ${cue.h - 16}) 0%, oklch(78% ${cue.c} ${cue.h - 16} / 0) 92%)`} style:left="-14%"></i>
            <i style:background={`linear-gradient(180deg, oklch(82% ${cue.c} ${cue.h}) 0%, oklch(82% ${cue.c} ${cue.h} / 0) 94%)`} style:left="18%"></i>
            <i style:background={`linear-gradient(180deg, oklch(78% ${cue.c} ${cue.h + 16}) 0%, oklch(78% ${cue.c} ${cue.h + 16} / 0) 92%)`} style:left="52%"></i>
          </div>
        {/each}
        <i class="floorline" aria-hidden="true"></i>
      </div>
      <div class="preview-foot" data-enter>
        <span>{running ? `RUNNING · CUE {String(active + 1).padStart(2, '0')}` : 'STANDBY'}</span>
        <button type="button" class="run" aria-pressed={running} onclick={toggleRun}>{running ? 'STOP SHOW' : 'RUN SHOW'}</button>
        <span>6 FIXTURES · UNIVERSE 2</span>
      </div>
    </section>

    <aside class="inspector" aria-label="Cue inspector">
      <h2 data-enter>INSPECTOR · {String(sel + 1).padStart(2, '0')}</h2>
      <h3 data-enter>{selected.name}</h3>
      <div class="swatch" data-enter style:background={`oklch(75% ${selected.c} ${selected.h})`} aria-hidden="true"></div>
      <dl data-enter>
        <div><dt>HUE</dt><dd>{selected.h}°</dd></div>
        <div><dt>CHROMA</dt><dd>{selected.c.toFixed(2)}</dd></div>
        <div><dt>POSIZIONE</dt><dd>{sel + 1} / 6</dd></div>
      </dl>
      <label class="slider" data-enter>INTENSITY
        <input type="range" min="0" max="100" bind:value={selected.int} aria-label="Cue intensity" />
      </label>
      <label class="slider" data-enter>FOCUS / BEAM WIDTH
        <input type="range" min="10" max="100" bind:value={selected.focus} aria-label="Cue focus" />
      </label>
      <p class="insp-note" data-enter>Ogni cue è una gelatina dichroica: il fascio si sdoppia in tre righe spettrali, come luce attraverso un prisma di scena.</p>
      <div class="patchlist" data-enter aria-label="Fixture patch">
        <h3>PATCH / ADDRESS</h3>
        <ol>
          {#each cues as c, i (c.id)}
            <li><b>POS {i + 1}</b><span>{c.name}</span><em>2.{String(i * 8 + 1).padStart(3, '0')}</em></li>
          {/each}
        </ol>
      </div>
      <button type="button" class="store" aria-pressed={stored} onclick={() => (stored = !stored)}>{stored ? 'CUE STORED ✓' : 'STORE CUE'}</button>
    </aside>
  </div>

  <footer class="patch" data-enter>
    <span>PATCH 12/512 · UNIVERSE 2</span>
    <span class="spectrum" aria-hidden="true"></span>
    <span>PRISMATICA · TORINO · SHOW A 21:00</span>
  </footer>
</main>

<style>
  .stagehouse {
    --ink: oklch(12% 0.02 280);
    --panel: oklch(17% 0.025 280);
    --bone: oklch(94% 0.01 280);
    --dim: oklch(70% 0.02 280);
    --hair: oklch(94% 0.01 280 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: var(--ink);
    color: var(--bone);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
  }
  .bar { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 1px solid var(--hair); }
  .bar strong { font: 700 clamp(1rem, 1.8vw, 1.4rem) / 1 ui-monospace, monospace; letter-spacing: 0.2em; }
  .bar span { font-size: 0.56rem; letter-spacing: 0.24em; color: var(--dim); }
  .bar .dmx { color: oklch(82% 0.1 330); }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.8rem; }
  .stack { flex: none; display: flex; flex-direction: column; gap: 0.5rem; min-height: 0; }
  .stack h2, .inspector h2 { margin: 0; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.28em; color: oklch(82% 0.1 330); }
  .list { display: flex; flex-direction: column; gap: 0.45rem; }
  .card { position: relative; display: grid; grid-template-columns: 2rem 1fr auto; gap: 0.6rem; align-items: center; min-height: 52px; padding: 0.45rem 0.7rem 0.45rem 0.9rem; border: 1px solid var(--hair); background: var(--panel); cursor: grab; touch-action: none; }
  .card:active { cursor: grabbing; }
  .card .edge { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; }
  .card b { font: 700 1rem ui-monospace, monospace; color: var(--dim); }
  .card .name { font: 700 0.78rem ui-monospace, monospace; letter-spacing: 0.12em; }
  .card .name em { display: block; font-style: normal; font-weight: 400; font-size: 0.54rem; letter-spacing: 0.16em; color: var(--dim); margin-top: 0.15rem; }
  .card .grip { color: var(--dim); font-size: 0.9rem; }
  .card.sel { border-color: oklch(82% 0.1 330); }
  .card.live { box-shadow: 0 0 22px oklch(82% 0.1 330 / 0.25); }
  .stack-note { margin: 0; padding-bottom: 0.3rem; font-size: 0.54rem; letter-spacing: 0.14em; color: var(--dim); }
  .timeline { border-top: 1px solid var(--hair); padding-top: 0.6rem; display: grid; gap: 0.35rem; }
  .timeline h3, .patchlist h3 { margin: 0; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .chips { display: flex; gap: 3px; }
  .chips i { flex: 1; height: 8px; }
  .timeline span { font-size: 0.52rem; letter-spacing: 0.1em; color: var(--dim); }
  .save, .store { min-height: 46px; margin-top: auto; border: 1px solid oklch(82% 0.1 330); background: none; color: oklch(82% 0.1 330); font: 700 0.62rem ui-monospace, monospace; letter-spacing: 0.24em; cursor: pointer; }
  .save[aria-pressed='true'], .store[aria-pressed='true'] { background: oklch(82% 0.1 330); color: var(--ink); }
  .patchlist { border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .patchlist ol { list-style: none; margin: 0.4rem 0 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.56rem; }
  .patchlist li { display: grid; grid-template-columns: 2.6rem 1fr auto; gap: 0.5rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .patchlist b { color: oklch(82% 0.1 330); }
  .patchlist span { color: var(--dim); }
  .patchlist em { font-style: normal; color: var(--dim); }
  .preview { flex: none; height: 34dvh; min-height: 220px; display: grid; grid-template-rows: 1fr auto; border: 1px solid var(--hair); background: oklch(9% 0.015 280); }
  .beams { position: relative; overflow: hidden; }
  .beam { position: absolute; top: 0; bottom: 12%; transform-origin: 50% 0%; }
  .beam i { position: absolute; top: 0; bottom: 0; width: 62%; clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%); }
  .beam.live i { filter: brightness(1.35); }
  .floorline { position: absolute; left: 4%; right: 4%; bottom: 10%; height: 2px; background: linear-gradient(90deg, transparent, oklch(94% 0.01 280 / 0.5), transparent); }
  .preview-foot { display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; align-items: center; justify-content: space-between; padding: 0.5rem 0.7rem; border-top: 1px solid var(--hair); font-size: 0.56rem; letter-spacing: 0.2em; color: var(--dim); }
  .run { min-height: 44px; padding: 0 1.1rem; border: 1px solid oklch(82% 0.1 330); background: none; color: oklch(82% 0.1 330); font: 700 0.62rem ui-monospace, monospace; letter-spacing: 0.24em; cursor: pointer; }
  .run[aria-pressed='true'] { background: oklch(82% 0.1 330); color: var(--ink); }
  .inspector { flex: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .inspector h3 { margin: 0; font: 700 1.2rem ui-monospace, monospace; letter-spacing: 0.1em; }
  .swatch { height: 10px; width: 100%; }
  .inspector dl { margin: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
  .inspector dl div { border: 1px solid var(--hair); padding: 0.4rem 0.5rem; display: grid; gap: 0.1rem; }
  .inspector dt { font-size: 0.5rem; letter-spacing: 0.22em; color: var(--dim); }
  .inspector dd { margin: 0; font: 700 0.9rem ui-monospace, monospace; }
  .slider { display: grid; gap: 0.2rem; font-size: 0.54rem; letter-spacing: 0.22em; color: var(--dim); }
  .slider input { height: 44px; accent-color: oklch(82% 0.1 330); }
  .insp-note { margin: 0; font-size: 0.6rem; color: var(--dim); }
  .patch { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .spectrum { flex: 1; height: 3px; background: linear-gradient(90deg, oklch(75% 0.14 20), oklch(75% 0.14 72), oklch(75% 0.14 142), oklch(75% 0.14 232), oklch(75% 0.14 282), oklch(75% 0.14 330)); }
  @media (max-width: 767px) {
    .patch { flex-wrap: wrap; }
    .spectrum { order: 3; flex-basis: 100%; }
  }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); grid-template-rows: 1fr auto; }
    .stack { grid-row: 1 / 3; overflow-y: auto; }
    .list { flex: 1; min-height: 0; }
    .card { flex: 1; }
    .preview { height: auto; min-height: 0; }
    .inspector { grid-column: 2; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: 340px minmax(0, 1fr) 300px; grid-template-rows: 1fr; padding: 1.1rem; gap: 1.1rem; }
    .stack { grid-row: 1; }
    .preview { grid-column: 2; grid-row: 1; }
    .inspector { grid-column: 3; grid-row: 1; overflow-y: auto; }
    .inspector dl { grid-template-columns: 1fr; }
  }
  @media (hover: hover) and (pointer: fine) {
    .card:hover:not(.sel) { border-color: oklch(94% 0.01 280 / 0.4); }
    .run:hover:not([aria-pressed='true']) { background: oklch(82% 0.1 330 / 0.15); }
  }
  @media (prefers-reduced-motion: reduce) {
    .card, .beam { transition: none; }
  }
</style>