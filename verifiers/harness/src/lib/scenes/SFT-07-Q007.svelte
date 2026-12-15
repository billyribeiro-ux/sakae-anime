<script lang="ts">
  import gsap from 'gsap';
  import Matter from 'matter-js';
  import type { Attachment } from 'svelte/attachments';

  const TEAS = [
    { name: 'SENCHA', temp: '70°C', secs: 60 },
    { name: 'HOJICHA', temp: '90°C', secs: 30 },
    { name: 'GENMAICHA', temp: '80°C', secs: 45 }
  ];
  const LEAF_COLORS = ['var(--moss)', 'var(--rust)', 'var(--moss)', 'var(--sumi)', 'var(--rust)', 'var(--moss)'];
  let basin: HTMLDivElement | null = $state(null);
  let leafEls = $state<(HTMLSpanElement | null)[]>([null, null, null, null, null, null]);
  let clicks = $state(0);
  let rings = $state(0);
  let tea = $state(0);
  let brew = $state(0);
  let brewing = $state(false);
  let reduced = false;
  let log = $state(['07:12 · prima acqua', '07:40 · foglia mossa', '08:05 · ospite seduto']);
  let seeded = false;
  let engine: Matter.Engine | null = null;
  let bodies: Matter.Body[] = [];
  let walls: Matter.Body[] = [];
  let step: ((t: number, dt: number) => void) | null = null;

  function ripple(x: number, y: number) {
    if (!basin) return;
    clicks += 1;
    rings += 3;
    log = [`${new Date().toLocaleTimeString('en-GB', { hour12: false })} · onda ${clicks} · ${Math.round(x)},${Math.round(y)}`, ...log].slice(0, 4);
    for (const b of bodies) {
      const dx = b.position.x - x;
      const dy = b.position.y - y;
      const d = Math.hypot(dx, dy);
      if (d < 190 && d > 0.01) {
        const f = (0.0016 * (190 - d)) / 190;
        Matter.Body.applyForce(b, b.position, { x: (dx / d) * f, y: (dy / d) * f });
      }
    }
    if (reduced) {
      const mark = document.createElement('i');
      mark.className = 'ring settled';
      mark.style.left = `${x}px`;
      mark.style.top = `${y}px`;
      basin.appendChild(mark);
      return;
    }
    for (let k = 0; k < 3; k++) {
      const el = document.createElement('i');
      el.className = 'ring';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      basin.appendChild(el);
      gsap.fromTo(el, { scale: 0.06, opacity: 0.55 - k * 0.12 }, {
        scale: 1 + k * 0.45,
        opacity: 0,
        duration: 1.7 + k * 0.25,
        delay: k * 0.13,
        ease: 'power2.out',
        onComplete: () => el.remove()
      });
    }
    const dot = document.createElement('i');
    dot.className = 'drop';
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    basin.appendChild(dot);
    gsap.fromTo(dot, { scale: 1, opacity: 0.5 }, { scale: 0.2, opacity: 0, duration: 0.9, ease: 'power3.out', onComplete: () => dot.remove() });
  }

  function pour(e: MouseEvent) {
    if (!basin) return;
    const r = basin.getBoundingClientRect();
    ripple(e.clientX - r.left - basin.clientLeft, e.clientY - r.top - basin.clientTop);
  }
  function startBrew() {
    brewing = true;
    brew = TEAS[tea].secs;
  }

  const room: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    engine = Matter.Engine.create({ gravity: { x: 0, y: 0 } });
    bodies = LEAF_COLORS.map((_, i) =>
      Matter.Bodies.circle(60 + i * 40, 60 + (i % 3) * 50, 9 + (i % 3) * 3, { frictionAir: 0.02, restitution: 0.6 })
    );
    Matter.Composite.add(engine.world, bodies);
    const buildWalls = () => {
      if (!basin || !engine) return;
      const w = basin.clientWidth;
      const h = basin.clientHeight;
      Matter.Composite.remove(engine.world, walls);
      const t = 60;
      walls = [
        Matter.Bodies.rectangle(w / 2, -t / 2, w + t * 2, t, { isStatic: true }),
        Matter.Bodies.rectangle(w / 2, h + t / 2, w + t * 2, t, { isStatic: true }),
        Matter.Bodies.rectangle(-t / 2, h / 2, t, h + t * 2, { isStatic: true }),
        Matter.Bodies.rectangle(w + t / 2, h / 2, t, h + t * 2, { isStatic: true })
      ];
      Matter.Composite.add(engine.world, walls);
      const spots = [[0.25, 0.3], [0.62, 0.24], [0.4, 0.58], [0.76, 0.52], [0.28, 0.76], [0.64, 0.8]];
      bodies.forEach((b, i) => {
        if (!seeded) Matter.Body.setPosition(b, { x: w * spots[i][0], y: h * spots[i][1] });
        else if (b.position.x > w - 20 || b.position.y > h - 20) Matter.Body.setPosition(b, { x: w * spots[i][0], y: h * spots[i][1] });
      });
      seeded = true;
    };
    buildWalls();
    const ro = new ResizeObserver(buildWalls);
    if (basin) ro.observe(basin);
    step = (_t, dt) => {
      if (!engine || document.hidden) return;
      Matter.Engine.update(engine, Math.min(dt, 32));
      bodies.forEach((b, i) => {
        const el = leafEls[i];
        if (el) el.style.transform = `translate(${b.position.x}px, ${b.position.y}px) rotate(${b.angle}rad)`;
      });
    };
    const ctx = gsap.context(() => {
      if (reduce.matches) {
        bodies.forEach((b, i) => {
          const el = leafEls[i];
          if (el) el.style.transform = `translate(${b.position.x}px, ${b.position.y}px) rotate(0rad)`;
        });
        return;
      }
      bodies.forEach((b) => Matter.Body.setVelocity(b, { x: (Math.random() - 0.5) * 1.4, y: (Math.random() - 0.5) * 1.4 }));
      gsap.ticker.add(step!);
      gsap.from('[data-enter]', { y: 20, duration: 0.7, ease: 'power2.out', stagger: 0.08, clearProps: 'transform' });
      gsap.to('[data-stain]', { opacity: 0.1, duration: 4.5, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, root);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    const brewTimer = window.setInterval(() => {
      if (!brewing) return;
      brew -= 1;
      if (brew <= 0) { brewing = false; brew = 0; }
    }, 1000);
    const driftTimer = reduce.matches ? 0 : window.setInterval(() => {
      for (const b of bodies) Matter.Body.applyForce(b, b.position, { x: (Math.random() - 0.5) * 0.0004, y: (Math.random() - 0.5) * 0.0004 });
    }, 2400);
    return () => {
      window.clearInterval(brewTimer);
      window.clearInterval(driftTimer);
      ro.disconnect();
      events.abort();
      if (step) gsap.ticker.remove(step);
      if (engine) {
        Matter.Composite.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
      engine = null;
      bodies = [];
      walls = [];
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="room" {@attach room}>
  <header class="lintel" data-enter>
    <div><strong>HOLLOW&nbsp;REED</strong><small>TEA ROOM · BASIN STUDY · AUTUMN 2026</small></div>
    <span class="season">TSUYU NO ATO · 露の後</span>
  </header>

  <div class="floor">
    <section class="basin-wrap" aria-label="Water basin, click to ripple">
      <div class="basin tea-{tea}" bind:this={basin} onclick={pour} role="button" tabindex="0" aria-label="Stone water basin. Click or press to send ripples." onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ripple(e.currentTarget.clientWidth / 2, e.currentTarget.clientHeight / 2); } }}>
        <i class="stain s1" data-stain aria-hidden="true"></i>
        <i class="stain s2" data-stain aria-hidden="true"></i>
        {#each LEAF_COLORS as c, i (i)}
          <span class="leaf" bind:this={leafEls[i]} style:color={c} aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 2q8 6 8 12t-8 8q-8-2-8-8t8-12z" fill="currentColor" opacity="0.8"/><path d="M12 4v16" stroke="oklch(93% 0.018 85)" stroke-width="0.8"/></svg>
          </span>
        {/each}
        <span class="basin-hint">TOCCA L'ACQUA · CLICK = ONDE · LE FOGLIE SEGUONO LA CORRENTE</span>
      </div>
      <p class="basin-foot" data-enter><span>{clicks} tocchi · {rings} anelli</span><span>PIETRA DI KAMO · ACQUA DI SORGENTE</span></p>
    </section>

    <aside class="alcove" aria-label="Tea alcove">
      <div class="haiku" data-enter>
        <p>after the rain</p>
        <p>the basin holds a sky</p>
        <p>no one disturbs</p>
      </div>
      <div class="menu" data-enter aria-label="Tea selection">
        <h2>OGGI / TODAY</h2>
        {#each TEAS as t, i (t.name)}
          <button type="button" class:sel={tea === i} aria-pressed={tea === i} onclick={() => { tea = i; brewing = false; brew = 0; }}>
            <b>{t.name}</b><span>{t.temp} · {t.secs}s</span>
          </button>
        {/each}
      </div>
      <div class="brew" data-enter>
        {#if brewing}
          <p class="timer" role="status">INFUSIONE · {brew}s</p>
        {:else if brew === 0 && clicks > 0}
          <p class="ready" role="status">PRONTO / READY ✓</p>
        {:else}
          <button type="button" class="pour-btn" onclick={startBrew}>PREPARA LA CIOTOLA</button>
        {/if}
        <p class="note">L'acqua risponde al tocco: ogni click è un sasso gettato piano. Gli anelli si allargano e muoiono; le foglie di tè derivano con fisica reale.</p>
      </div>
      <div class="log" data-enter aria-label="Basin log">
        <h2>DIARIO / LOG</h2>
        <ol>
          {#each log as entry (entry)}
            <li>{entry}</li>
          {/each}
        </ol>
      </div>
      <svg class="enso" data-enter viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-dasharray="196 18" transform="rotate(-64 50 50)"/>
        <text x="50" y="54" text-anchor="middle" font-size="9" font-family="monospace" fill="currentColor">HOLLOW REED</text>
      </svg>
    </aside>
  </div>

  <footer class="threshold" data-enter>
    <span>INGRESSO DA NORD · SCARPE AI LATI</span>
    <span class="ink-line" aria-hidden="true"></span>
    <span>SILENZIO · 静</span>
  </footer>
</main>

<style>
  .room {
    --paper: oklch(93% 0.018 85);
    --water: oklch(88% 0.02 82);
    --sumi: oklch(26% 0.02 60);
    --dim: oklch(48% 0.02 70);
    --moss: oklch(52% 0.07 135);
    --rust: oklch(56% 0.12 42);
    --hair: oklch(26% 0.02 60 / 0.22);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: var(--paper);
    color: var(--sumi);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.6 Georgia, serif;
  }
  .lintel { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: baseline; justify-content: space-between; padding: 0.8rem 1rem 0.6rem; border-bottom: 1px solid var(--hair); }
  .lintel strong { font: 400 clamp(1.3rem, 2.4vw, 2rem) / 1 Georgia, serif; letter-spacing: 0.18em; }
  .lintel small { display: block; font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); margin-top: 0.3rem; }
  .season { font-size: 0.62rem; letter-spacing: 0.2em; color: var(--rust); }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.9rem; padding: 0.9rem 1rem; }
  .basin-wrap { flex: none; display: flex; flex-direction: column; gap: 0.5rem; }
  .basin { position: relative; height: 46dvh; min-height: 300px; flex: none; overflow: hidden; cursor: pointer; background: var(--water); border: 10px solid oklch(72% 0.02 78); border-radius: 46% 54% 52% 48% / 44% 46% 54% 56%; box-shadow: inset 0 0 0 1px var(--hair), 0 16px 40px oklch(26% 0.02 60 / 0.16); transition: background 0.8s ease; }
  .basin.tea-1 { background: oklch(86% 0.035 70); }
  .basin.tea-2 { background: oklch(87% 0.03 110); }
  .stain { position: absolute; background: var(--sumi); opacity: 0.06; pointer-events: none; }
  .s1 { left: 12%; top: 18%; width: 34%; height: 40%; clip-path: polygon(20% 0, 78% 12%, 100% 52%, 72% 96%, 18% 84%, 0 42%); }
  .s2 { right: 10%; bottom: 14%; width: 26%; height: 30%; clip-path: polygon(40% 0, 100% 30%, 82% 100%, 12% 88%, 0 34%); }
  .leaf { position: absolute; left: 0; top: 0; width: 26px; height: 26px; margin: -13px 0 0 -13px; pointer-events: none; will-change: transform; }
  .leaf svg { width: 100%; height: 100%; display: block; }
  .ring { position: absolute; width: 340px; height: 340px; margin: -170px 0 0 -170px; border: 1.5px solid var(--sumi); border-radius: 50%; pointer-events: none; will-change: transform, opacity; }
  .ring.settled { transform: scale(0.5); opacity: 0.22; }
  .drop { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--sumi); pointer-events: none; }
  .basin-hint { position: absolute; left: 8%; right: 8%; bottom: 6%; text-align: center; font: 400 0.52rem ui-monospace, monospace; letter-spacing: 0.22em; color: var(--dim); pointer-events: none; }
  .basin-foot { display: flex; flex-wrap: wrap; gap: 0.2rem 1rem; justify-content: space-between; margin: 0; font: 400 0.56rem ui-monospace, monospace; letter-spacing: 0.18em; color: var(--dim); }
  .alcove { flex: none; display: grid; gap: 0.9rem; align-content: start; }
  .haiku { border-left: 2px solid var(--rust); padding-left: 0.9rem; display: grid; gap: 0.15rem; }
  .haiku p { margin: 0; font-style: italic; font-size: clamp(0.95rem, 1.5vw, 1.25rem); }
  .menu h2 { margin: 0 0 0.4rem; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--dim); }
  .menu button { display: flex; justify-content: space-between; gap: 0.8rem; align-items: baseline; width: 100%; min-height: 46px; padding: 0.4rem 0.6rem; border: 1px solid var(--hair); border-bottom: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
  .menu button:last-child { border-bottom: 1px solid var(--hair); }
  .menu b { font: 700 0.72rem ui-monospace, monospace; letter-spacing: 0.18em; }
  .menu span { font: 400 0.58rem ui-monospace, monospace; color: var(--dim); }
  .menu button.sel { background: var(--sumi); color: var(--paper); }
  .menu button.sel span { color: oklch(93% 0.018 85 / 0.7); }
  .brew { display: grid; gap: 0.6rem; }
  .pour-btn { min-height: 48px; border: 1px solid var(--sumi); background: none; color: var(--sumi); font: 700 0.64rem ui-monospace, monospace; letter-spacing: 0.26em; cursor: pointer; }
  .timer { margin: 0; min-height: 48px; display: grid; place-items: center; border: 1px solid var(--moss); color: var(--moss); font: 700 0.8rem ui-monospace, monospace; letter-spacing: 0.24em; }
  .ready { margin: 0; min-height: 48px; display: grid; place-items: center; border: 2px solid var(--rust); color: var(--rust); font: 700 0.74rem ui-monospace, monospace; letter-spacing: 0.26em; transform: rotate(-1deg); }
  .note { margin: 0; font-size: 0.68rem; font-style: italic; color: var(--dim); }
  .log { border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .log h2 { margin: 0 0 0.4rem; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--dim); }
  .log ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font: 400 0.6rem ui-monospace, monospace; letter-spacing: 0.06em; color: var(--dim); }
  .log li:first-child { color: var(--rust); }
  .enso { margin-top: auto; width: clamp(70px, 8vw, 104px); height: auto; color: var(--sumi); opacity: 0.8; justify-self: center; }
  .threshold { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.2em; color: var(--dim); }
  .ink-line { flex: 1; height: 1px; background: linear-gradient(90deg, var(--sumi), transparent); }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: minmax(0, 1fr) 300px; }
    .basin-wrap { min-height: 0; }
    .basin { flex: 1; height: auto; min-height: 0; }
    .alcove { overflow-y: auto; min-height: 0; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: minmax(0, 1fr) 340px; padding: 1.2rem 1.4rem; gap: 1.4rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .menu button:hover:not(.sel) { background: oklch(26% 0.02 60 / 0.07); }
    .pour-btn:hover { background: var(--sumi); color: var(--paper); }
  }
  @media (prefers-reduced-motion: reduce) {
    .basin { transition: none; }
  }
</style>