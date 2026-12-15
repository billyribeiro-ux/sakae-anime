<script lang="ts">
  import gsap from 'gsap';
  import { animate } from 'motion';
  import type { Attachment } from 'svelte/attachments';

  const WORD = ['V', 'A', 'P', 'O', 'R'];
  let stage: HTMLDivElement | null = $state(null);
  let canvas: HTMLCanvasElement | null = $state(null);
  let ring: HTMLDivElement | null = $state(null);
  let letters = $state<(HTMLSpanElement | null)[]>([null, null, null, null, null]);
  let stiffness = $state(180);
  let life = $state(900);
  let bead = $state(9);
  let mirror = $state(false);
  let cx = $state(0);
  let cy = $state(0);
  let beadCount = $state(0);
  let seen = $state(false);
  let passes = $state(0);
  let laid = $state(0);
  let reduced = false;
  let ringX: ((v: number) => void) | null = null;
  let ringY: ((v: number) => void) | null = null;
  let loop: ((t: number, dt: number) => void) | null = null;
  let points: { x: number; y: number; t: number }[] = [];
  const springs: { stop: () => void }[] = [];

  function makeRing() {
    if (!ring) return;
    const dur = Math.max(0.12, 0.78 - stiffness / 600);
    ringX = gsap.quickTo(ring, 'x', { duration: dur, ease: 'power3.out' });
    ringY = gsap.quickTo(ring, 'y', { duration: dur, ease: 'power3.out' });
  }

  const bath: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    makeRing();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const paint = (now: number) => {
      const cv = canvas;
      if (!cv) return;
      const ctx = cv.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      points = points.filter((p) => now - p.t < life);
      if (points.length !== beadCount) beadCount = points.length;
      for (const p of points) {
        const age = (now - p.t) / life;
        const r = Math.max(0.5, bead * dpr * (1 - age * 0.85));
        const alpha = 1 - age;
        const draw = (x: number) => {
          const g = ctx.createRadialGradient(x - r * 0.35, p.y - r * 0.35, r * 0.1, x, p.y, r);
          g.addColorStop(0, `rgba(240,246,250,${alpha})`);
          g.addColorStop(0.35, `rgba(150,168,182,${alpha})`);
          g.addColorStop(0.75, `rgba(52,64,76,${alpha})`);
          g.addColorStop(1, `rgba(18,24,30,${alpha * 0.9})`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, p.y, r, 0, 7);
          ctx.fill();
          ctx.fillStyle = `rgba(255,255,255,${alpha * 0.85})`;
          ctx.beginPath();
          ctx.arc(x - r * 0.35, p.y - r * 0.4, r * 0.18, 0, 7);
          ctx.fill();
        };
        draw(p.x);
        if (mirror) draw(cv.width - p.x);
      }
    };
    const ro = new ResizeObserver(() => {
      if (!canvas || !stage) return;
      const r = stage.getBoundingClientRect();
      canvas.width = Math.max(2, Math.round(r.width * dpr));
      canvas.height = Math.max(2, Math.round(r.height * dpr));
    });
    if (stage) ro.observe(stage);
    let pressing = false;
    let lastP = { x: -99, y: -99 };
    const move = (e: PointerEvent) => {
      if (!stage || reduced) return;
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) * dpr;
      const y = (e.clientY - r.top) * dpr;
      cx = Math.round(e.clientX - r.left);
      cy = Math.round(e.clientY - r.top);
      if (fine.matches || pressing) {
        seen = true;
        passes += 1;
        ringX?.(e.clientX - r.left - 18);
        ringY?.(e.clientY - r.top - 18);
        if (Math.hypot(x - lastP.x, y - lastP.y) > 6 * dpr) {
          lastP = { x, y };
          points.push({ x, y, t: performance.now() });
          laid += 1;
          if (points.length > 70) points.shift();
        }
      }
    };
    stage?.addEventListener('pointermove', move, { signal: events.signal });
    stage?.addEventListener('pointerdown', (e) => { pressing = true; move(e); }, { signal: events.signal });
    window.addEventListener('pointerup', () => { pressing = false; }, { signal: events.signal });
    loop = () => paint(performance.now());
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.ticker.add(loop!);
      gsap.from('[data-enter]', { y: 20, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.fromTo('[data-sheen]', { xPercent: -120 }, { xPercent: 120, duration: 4.2, ease: 'sine.inOut', repeat: -1 });
      letters.forEach((el, i) => {
        if (!el) return;
        springs.push(animate(el, { y: [46, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 170, damping: 15, delay: 0.15 + i * 0.07 }));
      });
    }, root);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      events.abort();
      ro.disconnect();
      springs.forEach((s) => s.stop());
      springs.length = 0;
      if (loop) gsap.ticker.remove(loop);
      points = [];
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="studio" {@attach bath}>
  <header class="bar" data-enter>
    <strong>VAPORWELL&nbsp;STUDIO</strong>
    <span>CHROME TYPE FOUNDRY · BATH 03</span>
    <span class="pos" role="status">X {cx} · Y {cy}</span>
  </header>

  <div class="floor">
    <section class="stage" bind:this={stage} aria-label="Chrome bath, move the pointer to leave a mercury trail">
      <div class="word" aria-label="VAPOR">
        {#each WORD as ch, i (ch)}
          <span bind:this={letters[i]}>{ch}</span>
        {/each}
        <i class="sheen" data-sheen aria-hidden="true"></i>
      </div>
      <canvas bind:this={canvas} aria-hidden="true"></canvas>
      <i class="pool" aria-hidden="true"></i>
      <span class="bath-label">BATH 03 · MERCURIO FRESCO</span>
      <span class="depth">PROF. 40 MM</span>
      <div class="ring" bind:this={ring} style:opacity={seen ? 1 : 0} aria-hidden="true"><i></i></div>
      <p class="stage-hint">MUOVI IL PUNTATORE · LA SCIA È MERCURIO FRESCO · TOUCH: TRASCINA</p>
    </section>

    <aside class="rail" aria-label="Cursor physics">
      <h2 data-enter>FISICA / CURSOR</h2>
      <label class="slider" data-enter>SPRING STIFFNESS {stiffness}
        <input type="range" min="60" max="400" step="10" bind:value={stiffness} oninput={makeRing} aria-label="Spring stiffness" />
      </label>
      <label class="slider" data-enter>TRAIL LIFE {life} MS
        <input type="range" min="400" max="1600" step="50" bind:value={life} aria-label="Trail life" />
      </label>
      <label class="slider" data-enter>BEAD SIZE {bead} PX
        <input type="range" min="4" max="14" bind:value={bead} aria-label="Bead size" />
      </label>
      <button type="button" class="mirror" aria-pressed={mirror} data-enter onclick={() => (mirror = !mirror)}>{mirror ? 'MIRROR ON ✓' : 'MIRROR OFF'}</button>
      <div class="read" data-enter aria-label="Bath readout">
        <div><span>BEADS</span><b>{beadCount}</b></div>
        <div><span>DPR</span><b>2 MAX</b></div>
        <div><span>BATH</span><span class="ok">STABLE</span></div>
      </div>
      <p class="note" data-enter>Il cursore è un anello cromato su molla: la scia di gocce si raffredda e svanisce in {life} ms. Lo specchio raddoppia il bagno.</p>
      <div class="session" data-enter aria-label="Session counters">
        <h3>SESSIONE / LIVE</h3>
        <div><span>PASSI</span><b>{passes}</b></div>
        <div><span>GOCCE DEPOSTE</span><b>{laid}</b></div>
        <div><span>SPECCHIO</span><b>{mirror ? 'ON' : 'OFF'}</b></div>
      </div>
      <div class="alloy" data-enter>
        <h3>LEGA / ALLOY</h3>
        <ol>
          <li>Hg 88%</li>
          <li>Cr 9%</li>
          <li>Ag 3%</li>
        </ol>
      </div>
    </aside>
  </div>

  <footer class="drain" data-enter>
    <span>BATH 03 · TEMP 21.2°C</span>
    <span class="pipe" aria-hidden="true"></span>
    <span>VAPORWELL · MILANO · LUCIDATURA A MANO</span>
  </footer>
</main>

<style>
  .studio {
    --ink: oklch(14% 0.015 240);
    --panel: oklch(19% 0.018 240);
    --hi: oklch(94% 0.008 220);
    --mid: oklch(70% 0.015 230);
    --dim: oklch(66% 0.02 230);
    --cyan: oklch(84% 0.08 210);
    --hair: oklch(94% 0.008 220 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(180deg, oklch(18% 0.018 240), var(--ink) 50%);
    color: var(--hi);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
  }
  .bar { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 1px solid var(--hair); }
  .bar strong { font: 700 clamp(1rem, 1.8vw, 1.4rem) / 1 Georgia, serif; letter-spacing: 0.16em; }
  .bar span { font-size: 0.56rem; letter-spacing: 0.24em; color: var(--dim); }
  .bar .pos { color: var(--cyan); }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.8rem; }
  .stage { position: relative; flex: none; height: 52dvh; min-height: 300px; overflow: hidden; border: 1px solid var(--hair); background: oklch(11% 0.012 240); touch-action: none; }
  .word { position: absolute; left: 50%; top: 42%; transform: translate(-50%, -50%); display: flex; overflow: hidden; }
  .word span { font: 700 clamp(3.4rem, 12vw, 9.5rem) / 1 Georgia, serif; letter-spacing: -0.02em; background: linear-gradient(180deg, oklch(96% 0.006 220) 0 14%, oklch(58% 0.02 230) 14% 32%, oklch(90% 0.01 220) 32% 47%, oklch(34% 0.02 240) 47% 63%, oklch(78% 0.015 225) 63% 81%, oklch(24% 0.02 240) 81% 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .sheen { position: absolute; top: 0; bottom: 0; width: 34%; background: linear-gradient(100deg, transparent, oklch(100% 0 0 / 0.35), transparent); mix-blend-mode: overlay; pointer-events: none; }
  .stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .ring { position: absolute; left: 0; top: 0; width: 36px; height: 36px; border: 2px solid var(--hi); border-radius: 50%; pointer-events: none; opacity: 0; box-shadow: 0 0 12px oklch(94% 0.008 220 / 0.35); }
  .ring i { position: absolute; left: 50%; top: 50%; width: 4px; height: 4px; margin: -2px; border-radius: 50%; background: var(--cyan); }
  .pool { position: absolute; left: 0; right: 0; bottom: 0; height: 9%; background: linear-gradient(180deg, oklch(88% 0.01 220) 0 6%, oklch(52% 0.02 230) 6% 34%, oklch(28% 0.02 240) 34% 68%, oklch(16% 0.015 240) 68% 100%); opacity: 0.8; pointer-events: none; }
  .bath-label { position: absolute; left: 1rem; top: 0.8rem; font-size: 0.52rem; letter-spacing: 0.24em; color: var(--dim); pointer-events: none; }
  .depth { position: absolute; right: 1rem; bottom: 12%; font-size: 0.52rem; letter-spacing: 0.24em; color: var(--dim); pointer-events: none; }
  .stage::before { content: ''; position: absolute; inset: 0.6rem; pointer-events: none; background: linear-gradient(var(--cyan), var(--cyan)) 0 0 / 16px 1px, linear-gradient(var(--cyan), var(--cyan)) 0 0 / 1px 16px, linear-gradient(var(--cyan), var(--cyan)) 100% 0 / 16px 1px, linear-gradient(var(--cyan), var(--cyan)) 100% 0 / 1px 16px, linear-gradient(var(--cyan), var(--cyan)) 0 100% / 16px 1px, linear-gradient(var(--cyan), var(--cyan)) 0 100% / 1px 16px, linear-gradient(var(--cyan), var(--cyan)) 100% 100% / 16px 1px, linear-gradient(var(--cyan), var(--cyan)) 100% 100% / 1px 16px; background-repeat: no-repeat; opacity: 0.5; }
  .session { border-top: 1px solid var(--hair); padding-top: 0.6rem; display: grid; gap: 0.35rem; }
  .session h3 { margin: 0 0 0.2rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .session div { display: flex; justify-content: space-between; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; font-size: 0.58rem; }
  .session span { letter-spacing: 0.18em; color: var(--dim); }
  .session b { color: var(--cyan); }
  .stage-hint { position: absolute; left: 6%; right: 6%; bottom: 11%; margin: 0; text-align: center; font-size: 0.52rem; letter-spacing: 0.22em; color: var(--dim); pointer-events: none; }
  .rail { flex: none; display: flex; flex-direction: column; gap: 0.7rem; }
  .rail h2 { margin: 0; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--cyan); }
  .slider { display: grid; gap: 0.2rem; font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .slider input { height: 44px; accent-color: var(--cyan); }
  .mirror { min-height: 46px; border: 1px solid var(--cyan); background: none; color: var(--cyan); font: 700 0.62rem ui-monospace, monospace; letter-spacing: 0.24em; cursor: pointer; }
  .mirror[aria-pressed='true'] { background: var(--cyan); color: var(--ink); }
  .read { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
  .read div { border: 1px solid var(--hair); padding: 0.4rem 0.5rem; display: grid; gap: 0.1rem; }
  .read span { font-size: 0.5rem; letter-spacing: 0.22em; color: var(--dim); }
  .read b { font: 700 0.95rem ui-monospace, monospace; }
  .read .ok { color: var(--cyan); font-size: 0.62rem; }
  .note { margin: 0; font-size: 0.6rem; color: var(--dim); }
  .alloy { margin-top: auto; border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .alloy h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .alloy ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.6rem; color: var(--dim); }
  .drain { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .pipe { flex: 1; height: 2px; background: linear-gradient(90deg, var(--mid), transparent); }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: minmax(0, 1fr) 300px; }
    .stage { height: auto; min-height: 0; }
    .rail { overflow-y: auto; min-height: 0; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: minmax(0, 1fr) 340px; padding: 1.1rem; gap: 1.1rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .stage { cursor: none; }
    .ring { opacity: 1; }
    .mirror:hover:not([aria-pressed='true']) { background: oklch(84% 0.08 210 / 0.15); }
  }
  @media (prefers-reduced-motion: reduce) {
    .ring, .stage canvas { display: none; }
    .stage { cursor: default; }
  }
</style>