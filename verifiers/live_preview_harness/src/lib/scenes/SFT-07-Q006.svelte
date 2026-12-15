<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const PLATES = [
    { id: 'p1', title: 'Torre Piega', year: '1968', sheet: 'FC-011', note: 'Folded tower, Genoa' },
    { id: 'p2', title: 'Sala Volta', year: '1972', sheet: 'FC-024', note: 'Vaulted hall, Modena' },
    { id: 'p3', title: 'Casa Lama', year: '1965', sheet: 'FC-037', note: 'Blade house, Trieste' },
    { id: 'p4', title: 'Pilastro Cavo', year: '1976', sheet: 'FC-052', note: 'Hollow pier, Bari' }
  ];
  const C = { deep: '#221f1b', mid: '#4a453d', lite: '#8a8378', bone: '#c9c2b4', brass: '#b98a3e', brassHi: '#d9a441' };
  let canvases = $state<(HTMLCanvasElement | null)[]>([null, null, null, null]);
  let blocks = $state([1, 1, 1, 1]);
  let pinned = $state([false, false, false, false]);
  let hovering = $state<number | null>(null);
  let queue = $state(14);
  let dpr = $state(1);
  let reduced = false;
  const readout = $derived(hovering !== null ? blocks[hovering] : Math.max(...blocks));
  const offs: HTMLCanvasElement[] = [];
  const proxies = [{ b: 1 }, { b: 1 }, { b: 1 }, { b: 1 }];

  function drawArt(ctx: CanvasRenderingContext2D, w: number, h: number, v: number) {
    ctx.fillStyle = C.deep;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = C.mid;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
    if (v === 0) {
      for (let i = 0; i < 6; i++) {
        const y = h * 0.1 + i * h * 0.11;
        const off = (i % 2 ? 1 : -1) * w * 0.05;
        ctx.fillStyle = i % 2 ? C.lite : C.mid;
        ctx.beginPath();
        ctx.moveTo(w * 0.3 + off, y);
        ctx.lineTo(w * 0.72 + off, y + h * 0.02);
        ctx.lineTo(w * 0.72 + off, y + h * 0.1);
        ctx.lineTo(w * 0.3 + off, y + h * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = C.brass;
        ctx.fillRect(w * 0.34 + off, y + h * 0.055, w * 0.34, h * 0.012);
      }
    } else if (v === 1) {
      for (let i = 0; i < 4; i++) {
        const cx = w * (0.2 + i * 0.2);
        ctx.strokeStyle = i % 2 ? C.lite : C.bone;
        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.beginPath();
        ctx.arc(cx, h * 0.72, w * 0.09, Math.PI, 0);
        ctx.stroke();
        ctx.fillStyle = C.mid;
        ctx.fillRect(cx - w * 0.09, h * 0.72, w * 0.18, h * 0.1);
      }
      ctx.fillStyle = C.brass;
      for (let i = 0; i < 12; i++) ctx.fillRect(w * 0.08 + i * w * 0.075, h * 0.16, w * 0.03, h * 0.03);
    } else if (v === 2) {
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i % 2 ? C.bone : C.lite;
        ctx.fillRect(w * 0.12, h * (0.16 + i * 0.12), w * 0.76, h * 0.045);
      }
      ctx.fillStyle = C.deep;
      for (let i = 0; i < 9; i++) ctx.fillRect(w * (0.16 + i * 0.08), h * 0.16, w * 0.016, h * 0.52);
      ctx.fillStyle = C.brassHi;
      ctx.fillRect(w * 0.12, h * 0.64, w * 0.76, h * 0.014);
    } else {
      const g = ctx.createLinearGradient(w * 0.3, 0, w * 0.7, 0);
      g.addColorStop(0, C.mid);
      g.addColorStop(0.45, C.bone);
      g.addColorStop(1, C.mid);
      ctx.fillStyle = g;
      ctx.fillRect(w * 0.34, h * 0.08, w * 0.32, h * 0.64);
      ctx.fillStyle = C.deep;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.08, w * 0.16, h * 0.035, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.brass;
      ctx.fillRect(w * 0.46, h * 0.2, w * 0.08, h * 0.4);
    }
    ctx.fillStyle = C.brass;
    ctx.fillRect(0, h - Math.max(2, h * 0.012), w, Math.max(2, h * 0.012));
  }

  function paint(i: number) {
    const cv = canvases[i];
    const off = offs[i];
    if (!cv || !off) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const b = Math.max(1, Math.round(proxies[i].b));
    blocks[i] = b;
    ctx.imageSmoothingEnabled = b === 1;
    if (b === 1) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(off, 0, 0);
    } else {
      const sw = Math.max(1, Math.floor(cv.width / b));
      const sh = Math.max(1, Math.floor(cv.height / b));
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(off, 0, 0, sw, sh, 0, 0, cv.width, cv.height);
    }
  }
  function pixel(i: number, on: boolean) {
    const target = on ? 22 : 1;
    if (reduced) { proxies[i].b = target; paint(i); return; }
    gsap.to(proxies[i], { b: target, duration: on ? 0.45 : 0.6, ease: on ? 'power2.in' : 'power2.out', overwrite: 'auto', onUpdate: () => paint(i) });
  }
  function enter(i: number) { hovering = i; if (!pinned[i]) pixel(i, true); }
  function leave(i: number) { if (hovering === i) hovering = null; if (!pinned[i]) pixel(i, false); }
  function tap(i: number) { pinned[i] = !pinned[i]; pixel(i, pinned[i]); }

  const archive: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    dpr = Math.min(devicePixelRatio || 1, 2);
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const i = canvases.indexOf(e.target as HTMLCanvasElement);
        if (i < 0) continue;
        const cv = canvases[i];
        if (!cv) continue;
        const r = e.contentRect;
        cv.width = Math.max(2, Math.round(r.width * dpr));
        cv.height = Math.max(2, Math.round(r.height * dpr));
        if (!offs[i]) offs[i] = document.createElement('canvas');
        offs[i].width = cv.width;
        offs[i].height = cv.height;
        const octx = offs[i].getContext('2d');
        if (octx) drawArt(octx, cv.width, cv.height, i);
        paint(i);
      }
    });
    canvases.forEach((cv) => { if (cv) ro.observe(cv); });
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 22, duration: 0.55, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from('[data-plate]', { y: 26, duration: 0.55, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.to('[data-lamp]', { opacity: 0.45, duration: 2.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => { queue = queue <= 4 ? 18 : queue - 1; }, 1600);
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

<main class="vault" {@attach archive}>
  <header class="head" data-enter>
    <div><strong>FORMWORK&nbsp;ARCHIVE</strong><small>ARCHIVIO DI CEMENTO · 1962–1978 · FONDO CASTELLI</small></div>
    <div class="scan"><i data-lamp aria-hidden="true"></i><span>SCAN QUEUE {queue}</span><span class="res">RES {readout}px</span></div>
  </header>

  <div class="floor">
    <aside class="index" data-enter aria-label="Archive index">
      <h2>FONDO / SHEETS</h2>
      <ol>
        {#each PLATES as p, i (p.id)}
          <li class:hot={hovering === i || pinned[i]}><b>{p.sheet}</b><span>{p.title} · {p.year}</span></li>
        {/each}
      </ol>
      <div class="today">
        <h3>OGGI IN SALA</h3>
        <ol>
          <li><b>10:00</b><span>Studio fondi · 2 posti</span></li>
          <li><b>14:30</b><span>Scansione FC-052</span></li>
          <li><b>17:00</b><span>Lettura aperta</span></li>
        </ol>
      </div>
      <svg class="elev" viewBox="0 0 120 90" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.2">
          <path d="M10 80h100M30 80V28l14-8 14 8v52M58 80V40h26v40M84 80V52h18v28"/>
          <path d="M34 36h20M34 46h20M34 56h20M34 66h20M62 48h18M62 58h18M62 68h18"/>
        </g>
        <circle cx="44" cy="20" r="3" fill="var(--brass)"/>
        <text x="10" y="88" font-size="6" font-family="monospace" fill="currentColor">ALZATO FONDO · 1:200</text>
      </svg>
      <dl>
        <div><dt>Lastre</dt><dd>212</dd></div>
        <div><dt>Scansioni</dt><dd>1'048</dd></div>
        <div><dt>Grana</dt><dd>22px max</dd></div>
      </dl>
      <p class="rule-note">IL PASSAGGIO DEL PUNTATORE GRANULA LA LASTRA: L'ARCHIVIO SI DIFENDE DALLA COPIA. ALLONTANA PER RISOLVERE.</p>
    </aside>

    <section class="plates" aria-label="Archive plates">
      {#each PLATES as p, i (p.id)}
        <button
          type="button"
          class="plate"
          data-plate
          aria-pressed={pinned[i]}
          aria-label={`${p.title}, ${p.year}. Hover or tap to pixelate the scan.`}
          onmouseenter={() => enter(i)}
          onmouseleave={() => leave(i)}
          onfocus={() => enter(i)}
          onblur={() => leave(i)}
          onclick={() => tap(i)}
        >
          <canvas bind:this={canvases[i]}></canvas>
          <span class="cap"><b>{p.sheet}</b><span>{p.title} · {p.year}</span><em>{pinned[i] ? 'GRANULATA ✓' : hovering === i ? `GRANA ${blocks[i]}px` : p.note}</em></span>
        </button>
      {/each}
    </section>
  </div>

  <footer class="foot" data-enter>
    <span>CONSULTAZIONE SU APPUNTAMENTO · SALA LECTURA 2</span>
    <span class="brass-line" aria-hidden="true"></span>
    <span>LASTRA {readout}px · DPR {dpr}</span>
  </footer>
</main>

<style>
  .vault {
    --shadow: oklch(16% 0.012 70);
    --plane: oklch(22% 0.014 70);
    --concrete: oklch(32% 0.014 72);
    --bone: oklch(88% 0.014 82);
    --dim: oklch(64% 0.02 76);
    --brass: oklch(72% 0.12 78);
    --hair: oklch(88% 0.014 82 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(180deg, var(--plane), var(--shadow) 60%);
    color: var(--bone);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
  }
  .head { display: flex; flex-wrap: wrap; gap: 0.4rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 2px solid var(--brass); }
  .head strong { font: 700 clamp(1.1rem, 2vw, 1.6rem) / 1 Arial, sans-serif; letter-spacing: 0.1em; }
  .head small { display: block; font-size: 0.54rem; letter-spacing: 0.24em; color: var(--dim); margin-top: 0.25rem; }
  .scan { display: flex; align-items: center; gap: 0.8rem; font-size: 0.58rem; letter-spacing: 0.2em; color: var(--dim); }
  .scan i { width: 8px; height: 8px; border-radius: 50%; background: var(--brass); box-shadow: 0 0 8px var(--brass); }
  .scan .res { color: var(--brass); }
  .floor { min-height: 0; display: grid; grid-template-columns: 1fr; gap: 0.8rem; padding: 0.8rem; }
  .index { display: none; flex-direction: column; gap: 0.7rem; border: 1px solid var(--hair); background: oklch(20% 0.014 70); padding: 0.9rem; }
  .index h2 { margin: 0; font: 700 0.58rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--brass); }
  .index ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.4rem; }
  .index li { display: grid; grid-template-columns: 3.6rem 1fr; gap: 0.5rem; font-size: 0.66rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.35rem; }
  .index li b { color: var(--dim); }
  .index li.hot b, .index li.hot span { color: var(--brass); }
  .today { border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .today h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .today ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.62rem; }
  .today li { display: grid; grid-template-columns: 2.8rem 1fr; gap: 0.4rem; }
  .today b { color: var(--brass); }
  .elev { margin: auto 0; width: 100%; max-width: 150px; height: auto; color: var(--dim); }
  .index dl { margin: 0; display: grid; gap: 0.35rem; }
  .index dl div { display: flex; justify-content: space-between; border-bottom: 1px solid var(--hair); padding-bottom: 0.3rem; }
  .index dt { font-size: 0.56rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dim); }
  .index dd { margin: 0; font: 700 0.95rem Arial, sans-serif; }
  .rule-note { margin: 0; font-size: 0.56rem; letter-spacing: 0.12em; color: var(--dim); }
  .plates { min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 0.8rem; }
  .plate { position: relative; display: grid; grid-template-rows: 1fr auto; min-height: 0; padding: 0; border: 1px solid var(--hair); background: var(--shadow); color: inherit; font: inherit; cursor: pointer; overflow: hidden; }
  .plate canvas { width: 100%; height: 100%; min-height: 0; display: block; image-rendering: pixelated; }
  .cap { display: grid; grid-template-columns: auto 1fr; gap: 0.1rem 0.6rem; align-items: baseline; padding: 0.45rem 0.6rem; border-top: 1px solid var(--hair); background: oklch(20% 0.014 70); text-align: left; }
  .cap b { color: var(--brass); font-size: 0.6rem; letter-spacing: 0.14em; }
  .cap span { font-size: 0.66rem; }
  .cap em { grid-column: 1 / -1; font-style: normal; font-size: 0.54rem; letter-spacing: 0.16em; color: var(--dim); }
  .plate[aria-pressed='true'] { border-color: var(--brass); }
  .foot { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .brass-line { flex: 1; height: 2px; background: linear-gradient(90deg, var(--brass), oklch(72% 0.12 78 / 0.2)); }
  @media (min-width: 768px) {
    .floor { grid-template-columns: 240px minmax(0, 1fr); }
    .index { display: flex; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: 280px minmax(0, 1fr); padding: 1.1rem; gap: 1.1rem; }
    .plates { gap: 1.1rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .plate:hover { border-color: var(--brass); }
    .plate:hover .cap em { color: var(--brass); }
  }
  @media (prefers-reduced-motion: reduce) {
    .plate { transition: none; }
  }
</style>