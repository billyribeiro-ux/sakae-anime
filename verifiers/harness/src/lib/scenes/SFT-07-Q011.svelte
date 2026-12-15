<script lang="ts">
  import gsap from 'gsap';
  import { Flip } from 'gsap/Flip';
  import { Draggable } from 'gsap/Draggable';
  import { tick } from 'svelte';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Flip, Draggable);

  const SOUND = Array.from({ length: 60 }, (_, i) => 6 + Math.abs(Math.sin(i * 0.7) * 10 + Math.sin(i * 0.23) * 6));
  type Reel = { id: string; name: string; secs: number; stock: string };
  let reels = $state<Reel[]>([
    { id: 'r1', name: 'LOWWATER', secs: 760, stock: '35MM · 2.39' },
    { id: 'r2', name: 'NIGHT FERRY', secs: 555, stock: '35MM · 1.85' },
    { id: 'r3', name: 'EMBER LINE', secs: 842, stock: '70MM · 2.20' },
    { id: 'r4', name: 'STAIRWELL', secs: 408, stock: '16MM · 1.37' },
    { id: 'r5', name: 'RAIN WINDOW', secs: 510, stock: '35MM · 1.85' },
    { id: 'r6', name: 'BOOTH', secs: 355, stock: '35MM · 2.39' }
  ]);
  let rowEls = $state<(HTMLDivElement | null)[]>([null, null, null, null, null, null]);
  let list: HTMLDivElement | null = $state(null);
  let strip: HTMLCanvasElement | null = $state(null);
  let playing = $state(true);
  let head = $state(0);
  let edl = $state(['21:02:11 · conform passed', '21:03:40 · reel 3 graded', '21:05:02 · bench ready']);
  let reduced = false;
  const total = $derived(reels.reduce((n, r) => n + r.secs, 0));
  const nowIdx = $derived(Math.min(reels.length - 1, Math.floor(head * reels.length)));
  const nowFrame = $derived(String.fromCharCode(65 + (Math.floor(head * reels.length * 3) % 3)));
  const runtime = $derived(`${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`);
  const tc = $derived.by(() => {
    const s = Math.floor(head * total);
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  });
  let drags: Draggable[] = [];
  let draw: (() => void) | null = null;
  let loop: ((t: number, dt: number) => void) | null = null;

  function stamp(msg: string) {
    edl = [`${new Date().toLocaleTimeString('en-GB', { hour12: false })} · ${msg}`, ...edl].slice(0, 6);
  }
  function move(from: number, to: number, dragged?: HTMLDivElement) {
    if (to < 0 || to >= reels.length || from === to) return;
    const els = rowEls.filter(Boolean) as HTMLDivElement[];
    const state = Flip.getState(els);
    const next = [...reels];
    const [m] = next.splice(from, 1);
    next.splice(to, 0, m);
    reels = next;
    stamp(`${m.name} → POS ${to + 1}`);
    tick().then(() => {
      Flip.from(state, { duration: 0.35, ease: 'power3.inOut', targets: dragged ? els.filter((el) => el !== dragged) : els });
      draw?.();
    });
  }

  const bench: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const els = rowEls.filter(Boolean) as HTMLDivElement[];
    drags = els.map((el) =>
      Draggable.create(el, {
        type: 'y',
        bounds: list ?? undefined,
        zIndexBoost: false,
        onPress() { gsap.set(el, { zIndex: 12, scale: 1.015 }); },
        onDrag() {
          const my = reels.findIndex((r) => r.id === el.dataset.reel);
          for (const other of els) {
            if (other === el) continue;
            if (this.hitTest(other, '50%')) {
              const oi = reels.findIndex((r) => r.id === other.dataset.reel);
              if (oi !== my) move(my, oi, el);
              break;
            }
          }
        },
        onRelease() { gsap.to(el, { y: 0, scale: 1, zIndex: 1, duration: 0.35, ease: 'power3.out' }); }
      })[0]
    );
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const paintStrip = () => {
      const cv = strip;
      if (!cv) return;
      const ctx = cv.getContext('2d');
      if (!ctx) return;
      const w = cv.width;
      const h = cv.height;
      ctx.fillStyle = '#14100c';
      ctx.fillRect(0, 0, w, h);
      const cells = reels.length * 3;
      const cw = w / cells;
      reels.forEach((r, ri) => {
        for (let f = 0; f < 3; f++) {
          const x = (ri * 3 + f) * cw;
          const v = (ri * 3 + f) % 6;
          const g = ctx.createLinearGradient(0, 0, 0, h);
          if (v === 0) { g.addColorStop(0, '#2b3a42'); g.addColorStop(0.55, '#101820'); g.addColorStop(1, '#0a0d10'); }
          else if (v === 1) { g.addColorStop(0, '#1a2430'); g.addColorStop(0.6, '#0d1218'); g.addColorStop(1, '#080a0c'); }
          else if (v === 2) { g.addColorStop(0, '#241a12'); g.addColorStop(0.5, '#4a2c14'); g.addColorStop(1, '#120c08'); }
          else if (v === 3) { g.addColorStop(0, '#20201c'); g.addColorStop(1, '#0c0c0a'); }
          else if (v === 4) { g.addColorStop(0, '#1c2226'); g.addColorStop(1, '#0a0e10'); }
          else { g.addColorStop(0, '#2e2418'); g.addColorStop(1, '#100c08'); }
          ctx.fillStyle = g;
          ctx.fillRect(x + 1, h * 0.14, cw - 2, h * 0.72);
          ctx.fillStyle = 'rgba(230,180,110,0.75)';
          if (v === 0) ctx.fillRect(x + cw * 0.62, h * 0.2, cw * 0.06, h * 0.3);
          else if (v === 1) { ctx.beginPath(); ctx.arc(x + cw * 0.7, h * 0.3, cw * 0.09, 0, 7); ctx.fill(); }
          else if (v === 2) ctx.fillRect(x + cw * 0.15, h * 0.62, cw * 0.7, h * 0.03);
          else if (v === 3) { for (let s = 0; s < 4; s++) ctx.fillRect(x + cw * (0.2 + s * 0.16), h * (0.3 + s * 0.1), cw * 0.14, h * 0.02); }
          else if (v === 4) { for (let s = 0; s < 5; s++) ctx.fillRect(x + cw * (0.15 + s * 0.15), h * 0.2, 1.5, h * 0.5); }
          else { ctx.beginPath(); ctx.arc(x + cw * 0.5, h * 0.45, cw * 0.16, 0, 7); ctx.fill(); }
          ctx.fillStyle = 'rgba(240,230,210,0.5)';
          ctx.font = `${Math.max(7, Math.min(h * 0.07, cw * 0.3))}px monospace`;
          ctx.fillText(`${ri + 1}${String.fromCharCode(65 + f)}`, x + cw * 0.08, h * 0.88);
        }
      });
      ctx.fillStyle = '#0a0806';
      for (let x = 0; x < w; x += cw / 2) {
        ctx.fillRect(x + cw * 0.1, h * 0.03, cw * 0.16, h * 0.06);
        ctx.fillRect(x + cw * 0.1, h * 0.91, cw * 0.16, h * 0.06);
      }
      const hx = head * w;
      ctx.fillStyle = 'rgba(230,170,90,0.95)';
      ctx.fillRect(hx - 1, 0, 2, h);
      ctx.fillStyle = 'rgba(230,170,90,0.25)';
      ctx.fillRect(hx - 6, 0, 12, h);
    };
    draw = paintStrip;
    const ro = new ResizeObserver(() => {
      if (!strip) return;
      const r = strip.getBoundingClientRect();
      strip.width = Math.max(2, Math.round(r.width * dpr));
      strip.height = Math.max(2, Math.round(r.height * dpr));
      paintStrip();
    });
    if (strip) ro.observe(strip);
    loop = (_t, dt) => {
      if (!playing || document.hidden) return;
      head = (head + Math.min(dt, 64) / 1000 / 24) % 1;
      paintStrip();
    };
    const ctx = gsap.context(() => {
      if (reduce.matches) { playing = false; paintStrip(); return; }
      gsap.from('[data-enter]', { y: 22, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.ticker.add(loop!);
      gsap.to('[data-lamp]', { opacity: 0.5, duration: 2.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, root);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      events.abort();
      ro.disconnect();
      drags.forEach((d) => d.kill());
      drags = [];
      if (loop) gsap.ticker.remove(loop);
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="cutroom" {@attach bench}>
  <header class="slate" data-enter>
    <div><strong>SPLICEWORKS&nbsp;EDITORIAL</strong><small>CUT ROOM 2 · REEL ORDER · NEGATIVE CONFORM</small></div>
    <span class="tc" role="status">{tc} · {runtime} TRT</span>
  </header>

  <div class="floor">
    <section class="rack" aria-label="Sortable reel rack">
      <h2 data-enter>REEL RACK · TRASCINA O ↑↓</h2>
      <div class="list" bind:this={list}>
        {#each reels as r, i (r.id)}
          <div class="row" bind:this={rowEls[i]} data-reel={r.id}>
            <i class="sprockets" aria-hidden="true"></i>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <span class="meta">{r.name}<em>{r.stock} · {Math.floor(r.secs / 60)}:{String(r.secs % 60).padStart(2, '0')}</em></span>
            <span class="keys">
              <button type="button" aria-label={`Move ${r.name} up`} onclick={() => move(i, i - 1)}>↑</button>
              <button type="button" aria-label={`Move ${r.name} down`} onclick={() => move(i, i + 1)}>↓</button>
            </span>
          </div>
        {/each}
      </div>
      <p class="rack-note" data-enter>IL BANCO È FISICO: OGNI RIORDINO È UN TAGLIO DI NASTRO. LA TESTINA RILEGGE L'ORDINE.</p>
    </section>

    <section class="benchview" aria-label="Splice bench filmstrip">
      <canvas bind:this={strip}></canvas>
      <div class="table" data-enter>
        <p class="now" role="status">REEL {nowIdx + 1} · FRAME {nowFrame} · {reels[nowIdx].name}</p>
        <div class="durs" aria-label="Reel durations">
          {#each reels as r, i (r.id)}
            <div class:hot={i === nowIdx}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <i class="bar" aria-hidden="true"><i style:transform={`scaleX(${r.secs / 842})`}></i></i>
              <span>{Math.floor(r.secs / 60)}:{String(r.secs % 60).padStart(2, '0')}</span>
            </div>
          {/each}
        </div>
        <div class="sound" aria-label="Optical soundtrack">
          <svg viewBox="0 0 600 60" preserveAspectRatio="none">
            <polygon points={SOUND.map((a, i) => `${i * 10},${30 - a}`).join(' ') + ' ' + SOUND.map((a, i) => `${(59 - i) * 10},${30 + a}`).join(' ')} fill="oklch(93% 0.02 85 / 0.75)"/>
            <line x1="0" y1="30" x2="600" y2="30" stroke="oklch(10% 0.015 55)" stroke-width="1"/>
          </svg>
          <span>OPTICAL SOUND · MONO · 24 FPS</span>
        </div>
        <p class="table-note">TAVOLO DI MONTAGGIO: LE BARRE SONO LA DURATA NEGATIVA DI OGNI RULLO; LA TESTINA LEGGE L'ORDINE CORRENTE DEL RACK.</p>
      </div>
      <div class="bench-foot" data-enter>
        <span>TESTINA / PLAYHEAD</span>
        <button type="button" class="play" aria-pressed={playing} onclick={() => (playing = !playing)}>{playing ? 'PAUSE' : 'PLAY ORDER'}</button>
        <span>{reels.length} REELS · {reels.length * 3} FRAMES</span>
      </div>
    </section>

    <aside class="edl" aria-label="Edit decision list">
      <h2 data-enter>EDL / DIARIO</h2>
      <ol data-enter>
        {#each edl as e (e)}
          <li>{e}</li>
        {/each}
      </ol>
      <dl data-enter>
        <div><dt>TRT</dt><dd>{runtime}</dd></div>
        <div><dt>REELS</dt><dd>{reels.length}</dd></div>
        <div><dt>SPLICES</dt><dd>{reels.length - 1}</dd></div>
        <div><dt>STOCK</dt><dd>MIXED</dd></div>
      </dl>
      <p class="edl-note" data-enter>La testina scorre a 24 fps sull'ordine corrente: cambia il rack e il montaggio cambia sotto i tuoi occhi.</p>
      <div class="checks" data-enter aria-label="Conform checks">
        <h3>CONFORM CHECKS</h3>
        <ol>
          <li>EDGE CODE MATCH ✓</li>
          <li>KEYKODE SYNC ✓</li>
          <li>SOUND ROLL 24 FPS ✓</li>
          <li>GRADE LUT v4 ✓</li>
        </ol>
      </div>
      <div class="inv" data-enter aria-label="Stock inventory">
        <h3>STOCK / MAGAZZINO</h3>
        <ol>
          <li><b>35MM</b><span>2'120 ft</span></li>
          <li><b>70MM</b><span>860 ft</span></li>
          <li><b>16MM</b><span>430 ft</span></li>
          <li><b>TAPE</b><span>12 rolls</span></li>
        </ol>
      </div>
      <i class="lamp" data-lamp aria-hidden="true"></i>
    </aside>
  </div>

  <footer class="benchline" data-enter>
    <span>BANCO 2 · LUCE TUNGSTENO</span>
    <span class="rail" aria-hidden="true"></span>
    <span>SPLICEWORKS · MILANO · NOTTE</span>
  </footer>
</main>

<style>
  .cutroom {
    --ink: oklch(13% 0.018 55);
    --panel: oklch(18% 0.02 55);
    --bone: oklch(93% 0.02 85);
    --dim: oklch(68% 0.025 70);
    --tungsten: oklch(80% 0.13 72);
    --ember: oklch(62% 0.17 35);
    --hair: oklch(93% 0.02 85 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(180deg, oklch(17% 0.022 58), var(--ink) 40%);
    color: var(--bone);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
  }
  .slate { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 1px solid var(--hair); }
  .slate strong { font: 700 clamp(1rem, 1.8vw, 1.4rem) / 1 Georgia, serif; letter-spacing: 0.14em; }
  .slate small { display: block; font-size: 0.54rem; letter-spacing: 0.24em; color: var(--dim); margin-top: 0.25rem; }
  .tc { color: var(--tungsten); font-size: 0.72rem; letter-spacing: 0.14em; }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.8rem; }
  .rack { flex: none; display: flex; flex-direction: column; gap: 0.5rem; min-height: 0; }
  .rack h2, .edl h2 { margin: 0; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.28em; color: var(--tungsten); }
  .list { display: flex; flex-direction: column; gap: 0.4rem; }
  .row { position: relative; display: grid; grid-template-columns: 2rem 1fr auto; gap: 0.6rem; align-items: center; min-height: 54px; padding: 0.4rem 0.6rem 0.4rem 1.1rem; border: 1px solid var(--hair); background: var(--panel); cursor: grab; touch-action: none; }
  .row:active { cursor: grabbing; }
  .sprockets { position: absolute; left: 0.3rem; top: 0.4rem; bottom: 0.4rem; width: 6px; background: repeating-linear-gradient(180deg, var(--hair) 0 5px, transparent 5px 10px); }
  .row b { font: 700 1rem ui-monospace, monospace; color: var(--ember); }
  .row .meta { font: 700 0.78rem ui-monospace, monospace; letter-spacing: 0.12em; }
  .row .meta em { display: block; font-style: normal; font-weight: 400; font-size: 0.54rem; letter-spacing: 0.16em; color: var(--dim); margin-top: 0.15rem; }
  .keys { display: flex; gap: 0.3rem; }
  .keys button { width: 44px; height: 44px; border: 1px solid var(--hair); background: none; color: var(--bone); font-size: 0.9rem; cursor: pointer; }
  .rack-note { margin: 0; padding-bottom: 0.3rem; font-size: 0.54rem; letter-spacing: 0.14em; color: var(--dim); }
  .benchview { flex: none; display: flex; flex-direction: column; border: 1px solid var(--hair); background: oklch(10% 0.015 55); }
  .benchview canvas { flex: none; width: 100%; height: 22dvh; min-height: 130px; display: block; }
  .table { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 0.6rem; padding: 0.7rem; border-top: 1px solid var(--hair); }
  .now { margin: 0; font: 700 0.86rem ui-monospace, monospace; letter-spacing: 0.14em; color: var(--tungsten); }
  .durs { flex: 1; min-height: 0; display: grid; gap: 0.35rem; align-content: space-between; }
  .sound { border: 1px solid var(--hair); padding: 0.4rem 0.5rem; display: grid; gap: 0.25rem; }
  .sound svg { width: 100%; height: 52px; display: block; }
  .sound span { font-size: 0.5rem; letter-spacing: 0.22em; color: var(--dim); }
  .durs div { display: grid; grid-template-columns: 1.8rem 1fr 3rem; gap: 0.6rem; align-items: center; font-size: 0.58rem; color: var(--dim); }
  .durs b { color: var(--dim); }
  .durs .bar { height: 6px; background: oklch(93% 0.02 85 / 0.12); }
  .durs .bar > i { display: block; height: 100%; background: var(--dim); transform-origin: left; }
  .durs .hot b, .durs .hot span { color: var(--tungsten); }
  .durs .hot .bar > i { background: var(--tungsten); }
  .table-note { margin: auto 0 0; font-size: 0.54rem; letter-spacing: 0.14em; color: var(--dim); }
  .bench-foot { display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; align-items: center; justify-content: space-between; padding: 0.5rem 0.7rem; border-top: 1px solid var(--hair); font-size: 0.56rem; letter-spacing: 0.2em; color: var(--dim); }
  .play { min-height: 44px; padding: 0 1.1rem; border: 1px solid var(--tungsten); background: none; color: var(--tungsten); font: 700 0.62rem ui-monospace, monospace; letter-spacing: 0.24em; cursor: pointer; }
  .play[aria-pressed='true'] { background: var(--tungsten); color: var(--ink); }
  .edl { flex: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .edl ol { list-style: none; margin: 0; padding: 0; flex: 1; min-height: 0; display: grid; gap: 0.3rem; align-content: space-between; font-size: 0.58rem; letter-spacing: 0.06em; color: var(--dim); }
  .edl li:first-child { color: var(--tungsten); }
  .edl dl { margin: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; }
  .edl dl div { border: 1px solid var(--hair); padding: 0.4rem 0.5rem; display: grid; gap: 0.1rem; }
  .edl dt { font-size: 0.5rem; letter-spacing: 0.22em; color: var(--dim); }
  .edl dd { margin: 0; font: 700 0.95rem ui-monospace, monospace; color: var(--bone); }
  .edl-note { margin: 0; font-size: 0.6rem; color: var(--dim); }
  .checks { border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .checks h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .checks ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.58rem; letter-spacing: 0.1em; color: var(--tungsten); }
  .inv { border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .inv h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .inv ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.58rem; }
  .inv li { display: flex; justify-content: space-between; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .inv b { color: var(--ember); }
  .inv span { color: var(--dim); }
  .lamp { margin-top: auto; width: 10px; height: 10px; border-radius: 50%; background: var(--ember); box-shadow: 0 0 10px var(--ember); align-self: center; }
  .benchline { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .rail { flex: 1; height: 8px; background: repeating-linear-gradient(90deg, var(--hair) 0 10px, transparent 10px 22px); }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); grid-template-rows: 1fr auto; }
    .rack { grid-row: 1 / 3; overflow-y: auto; }
    .list { flex: 1; min-height: 0; }
    .row { flex: 1; }
    .benchview { min-height: 0; }
    .benchview canvas { height: 24dvh; }
    .edl { grid-column: 2; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: 360px minmax(0, 1fr) 290px; grid-template-rows: 1fr; padding: 1.1rem; gap: 1.1rem; }
    .rack { grid-row: 1; }
    .benchview { grid-column: 2; grid-row: 1; }
    .edl { grid-column: 3; grid-row: 1; overflow-y: auto; }
  }
  @media (hover: hover) and (pointer: fine) {
    .row:hover { border-color: var(--tungsten); }
    .keys button:hover { background: var(--tungsten); color: var(--ink); }
    .play:hover:not([aria-pressed='true']) { background: oklch(80% 0.13 72 / 0.15); }
  }
  @media (prefers-reduced-motion: reduce) {
    .row { transition: none; }
  }
</style>