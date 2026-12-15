<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const DURATION = 180;
  const SHOWS = [
    { name: 'COLATA MATTUTINA', from: 0, to: 45 },
    { name: 'FERRO BATTUTO LIVE', from: 45, to: 96 },
    { name: 'NOTTURNO IN BRONZO', from: 96, to: 141 },
    { name: 'SILENZIO DI FONDERIA', from: 141, to: 180 }
  ];
  const AMP = Array.from({ length: 240 }, (_, i) => {
    const pause = i % 47 < 4 ? 0.08 : 1;
    return pause * (0.22 + Math.abs(Math.sin(i * 0.31) * 0.5 + Math.sin(i * 0.07) * 0.34));
  });
  let canvas: HTMLCanvasElement | null = $state(null);
  let panel: HTMLDivElement | null = $state(null);
  let head = $state(0.12);
  let playing = $state(true);
  let volume = $state(72);
  let hoverX = $state<number | null>(null);
  let vuL = $state(0.4);
  let vuR = $state(0.5);
  let reduced = false;
  const intro = { k: 1 };
  const secs = $derived(Math.floor(head * DURATION));
  const clock = $derived(`${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`);
  const activeShow = $derived(SHOWS.findIndex((s) => secs >= s.from && secs < s.to));
  let loop: ((t: number, dt: number) => void) | null = null;
  let paint: (() => void) | null = null;
  let scrubbing = false;
  let wasPlaying = false;

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const desk: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    if (reduce.matches) playing = false;
    const events = new AbortController();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    paint = () => {
      const cv = canvas;
      if (!cv) return;
      const ctx = cv.getContext('2d');
      if (!ctx) return;
      const w = cv.width;
      const h = cv.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#191512';
      ctx.fillRect(0, 0, w, h);
      const bw = w / AMP.length;
      for (let i = 0; i < AMP.length; i++) {
        const a = AMP[i] * intro.k;
        const bh = Math.max(2, a * h * 0.44);
        const x = i * bw;
        ctx.fillStyle = i / AMP.length <= head ? '#c99a4b' : '#57504a';
        ctx.fillRect(x + bw * 0.15, h / 2 - bh, bw * 0.7, bh * 2);
      }
      ctx.fillStyle = 'rgba(201,154,75,0.25)';
      ctx.fillRect(0, h / 2 - 1, head * w, 2);
      if (hoverX !== null) {
        ctx.fillStyle = 'rgba(233,226,214,0.5)';
        ctx.fillRect(hoverX * dpr - 1, 0, 2, h);
      }
      const hx = head * w;
      ctx.fillStyle = '#e9e2d6';
      ctx.fillRect(hx - 1.5, 0, 3, h);
      ctx.beginPath();
      ctx.arc(hx, h / 2, 7 * dpr, 0, 7);
      ctx.fillStyle = '#c99a4b';
      ctx.fill();
      ctx.strokeStyle = '#e9e2d6';
      ctx.lineWidth = 2;
      ctx.stroke();
    };
    const ro = new ResizeObserver(() => {
      if (!canvas || !panel) return;
      const r = panel.getBoundingClientRect();
      canvas.width = Math.max(2, Math.round(r.width * dpr));
      canvas.height = Math.max(2, Math.round(r.height * dpr));
      paint?.();
    });
    if (panel) ro.observe(panel);
    const xOf = (e: PointerEvent) => {
      if (!canvas) return 0;
      const r = canvas.getBoundingClientRect();
      return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    };
    canvas?.addEventListener('pointerdown', (e) => {
      scrubbing = true;
      wasPlaying = playing;
      playing = false;
      head = xOf(e);
      paint?.();
    }, { signal: events.signal });
    window.addEventListener('pointermove', (e) => {
      if (!scrubbing) return;
      head = xOf(e);
      paint?.();
    }, { signal: events.signal });
    window.addEventListener('pointerup', () => {
      if (!scrubbing) return;
      scrubbing = false;
      playing = wasPlaying && !reduced;
    }, { signal: events.signal });
    canvas?.addEventListener('pointermove', (e) => {
      hoverX = xOf(e);
      if (!scrubbing) paint?.();
    }, { signal: events.signal });
    canvas?.addEventListener('pointerleave', () => { hoverX = null; paint?.(); }, { signal: events.signal });
    loop = (_t, dt) => {
      if (!playing || document.hidden) return;
      head = (head + Math.min(dt, 64) / 1000 / DURATION) % 1;
      paint?.();
    };
    const ctx = gsap.context(() => {
      if (reduce.matches) { paint?.(); return; }
      gsap.from('[data-enter]', { y: 22, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      intro.k = 0;
      gsap.to(intro, { k: 1, duration: 0.9, ease: 'power3.out', onUpdate: () => paint?.() });
      gsap.ticker.add(loop!);
      gsap.to('[data-lamp]', { opacity: 0.45, duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, root);
    let vuTimer = 0;
    if (!reduce.matches) vuTimer = window.setInterval(() => {
      const a = AMP[Math.floor(head * AMP.length) % AMP.length];
      vuL = Math.min(1, a * (0.7 + Math.random() * 0.5) * (volume / 100));
      vuR = Math.min(1, a * (0.7 + Math.random() * 0.5) * (volume / 100));
    }, 280);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearInterval(vuTimer);
      events.abort();
      ro.disconnect();
      if (loop) gsap.ticker.remove(loop);
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="station" {@attach desk}>
  <header class="mast" data-enter>
    <div><strong>FOUNDRY&nbsp;FM</strong><small>RADIO DI FONDERIA · 94.2 MHZ · MILANO</small></div>
    <span class="onair"><i data-lamp aria-hidden="true"></i>ON AIR</span>
  </header>

  <div class="floor">
    <section class="deck" aria-label="Waveform scrub deck">
      <div class="wave" bind:this={panel}>
        <canvas bind:this={canvas} aria-label="Broadcast waveform. Drag to scrub." role="slider" aria-valuemin={0} aria-valuemax={DURATION} aria-valuenow={secs} tabindex="0"
          onkeydown={(e) => {
            if (e.key === 'ArrowRight') { head = Math.min(1, head + 5 / DURATION); paint?.(); }
            if (e.key === 'ArrowLeft') { head = Math.max(0, head - 5 / DURATION); paint?.(); }
          }}></canvas>
      </div>
      <div class="transport" data-enter>
        <button type="button" class="play" aria-pressed={playing} onclick={() => (playing = !playing)}>{playing ? 'PAUSE ❚❚' : 'PLAY ▶'}</button>
        <span class="time" role="status">{clock} / {fmt(DURATION)}</span>
        <label class="vol">VOL {volume}
          <input type="range" min="0" max="100" bind:value={volume} aria-label="Volume" />
        </label>
      </div>
      <div class="chapters" data-enter aria-label="Show chapters">
        {#each SHOWS as s, i (s.name)}
          <button type="button" class:sel={activeShow === i} onclick={() => { head = s.from / DURATION; paint?.(); }}>
            <b>{fmt(s.from)}</b><span>{s.name}</span>
          </button>
        {/each}
      </div>
      <p class="deck-note" data-enter>TRASCINA LA FORMA D'ONDA PER CERCARE: LA TESTINA DI BRONZO SEGUE IL DITO. FRECCE ← → = ±5 S.</p>
    </section>

    <aside class="rack" aria-label="Schedule and meters">
      <h2 data-enter>PALINSESTO / OGGI</h2>
      <div class="shows">
        {#each SHOWS as s, i (s.name)}
          <button type="button" class:live={activeShow === i} data-enter onclick={() => { head = s.from / DURATION; paint?.(); }}>
            <b>{fmt(s.from)}–{fmt(s.to)}</b><span>{s.name}</span><em>{activeShow === i ? 'IN ONDA' : 'IN CODA'}</em>
          </button>
        {/each}
      </div>
      <div class="vu" data-enter aria-label="Output meters">
        <div><i style:transform={`scaleY(${vuL})`}></i><span>L</span></div>
        <div><i style:transform={`scaleY(${vuR})`}></i><span>R</span></div>
        <p>USCITA {volume}% · LIMITATORE -1 dB</p>
      </div>
      <p class="rack-note" data-enter>La forma d'onda è il nastro della colata: pause di silenzio tra getti di metallo fuso. Cerca e ascolta il punto giusto.</p>
      <div class="patch" data-enter>
        <h3>PATCH / TX</h3>
        <ol>
          <li>EXCITER A · 94.2</li>
          <li>ANTENNA · TORRE 2</li>
          <li>LINK STL · OK</li>
        </ol>
      </div>
    </aside>
  </div>

  <footer class="tx" data-enter>
    <span>TX 2 kW · ERP 5 kW</span>
    <span class="brass" aria-hidden="true"></span>
    <span>FOUNDRY FM · MILANO · NOTTE</span>
  </footer>
</main>

<style>
  .station {
    --shadow: oklch(15% 0.012 70);
    --plane: oklch(21% 0.014 70);
    --bone: oklch(90% 0.014 82);
    --dim: oklch(64% 0.02 76);
    --brass: oklch(72% 0.12 78);
    --hair: oklch(90% 0.014 82 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(180deg, var(--plane), var(--shadow) 55%);
    color: var(--bone);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
  }
  .mast { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 2px solid var(--brass); }
  .mast strong { font: 700 clamp(1.1rem, 2vw, 1.6rem) / 1 Arial, sans-serif; letter-spacing: 0.12em; }
  .mast small { display: block; font-size: 0.54rem; letter-spacing: 0.24em; color: var(--dim); margin-top: 0.25rem; }
  .onair { display: flex; align-items: center; gap: 0.5rem; color: var(--brass); font-size: 0.62rem; letter-spacing: 0.26em; }
  .onair i { width: 9px; height: 9px; border-radius: 50%; background: var(--brass); box-shadow: 0 0 10px var(--brass); }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.8rem; }
  .deck { flex: none; display: flex; flex-direction: column; gap: 0.6rem; min-height: 0; }
  .wave { flex: none; height: 26dvh; min-height: 150px; border: 1px solid var(--hair); background: oklch(12% 0.01 70); }
  .wave canvas { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }
  .transport { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; align-items: center; justify-content: space-between; }
  .play { min-height: 46px; padding: 0 1.2rem; border: 1px solid var(--brass); background: none; color: var(--brass); font: 700 0.66rem ui-monospace, monospace; letter-spacing: 0.22em; cursor: pointer; }
  .play[aria-pressed='true'] { background: var(--brass); color: var(--shadow); }
  .time { font: 700 1rem ui-monospace, monospace; letter-spacing: 0.12em; color: var(--bone); }
  .vol { display: flex; align-items: center; gap: 0.6rem; font-size: 0.56rem; letter-spacing: 0.2em; color: var(--dim); }
  .vol input { width: 110px; height: 44px; accent-color: var(--brass); }
  .chapters { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem; }
  .chapters button { display: grid; grid-template-columns: auto 1fr; gap: 0.6rem; align-items: center; min-height: 44px; padding: 0.3rem 0.6rem; border: 1px solid var(--hair); background: oklch(18% 0.014 70); color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .chapters b { color: var(--brass); font-size: 0.62rem; }
  .chapters span { font-size: 0.6rem; letter-spacing: 0.1em; }
  .chapters button.sel { border-color: var(--brass); background: oklch(72% 0.12 78 / 0.14); }
  .deck-note { margin: 0; font-size: 0.54rem; letter-spacing: 0.14em; color: var(--dim); }
  .rack { flex: none; display: flex; flex-direction: column; gap: 0.6rem; min-height: 0; }
  .rack h2 { margin: 0; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--brass); }
  .shows { display: flex; flex-direction: column; gap: 0.4rem; }
  .shows button { display: grid; grid-template-columns: auto 1fr auto; gap: 0.6rem; align-items: center; min-height: 48px; padding: 0.35rem 0.6rem; border: 1px solid var(--hair); background: oklch(18% 0.014 70); color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .shows b { color: var(--dim); font-size: 0.58rem; }
  .shows span { font-size: 0.64rem; letter-spacing: 0.08em; }
  .shows em { font-style: normal; font-size: 0.5rem; letter-spacing: 0.2em; color: var(--dim); }
  .shows button.live { border-color: var(--brass); background: oklch(72% 0.12 78 / 0.14); }
  .shows button.live em { color: var(--brass); }
  .vu { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; border: 1px solid var(--hair); padding: 0.6rem; }
  .vu div { position: relative; height: 74px; background: oklch(12% 0.01 70); overflow: hidden; }
  .vu i { position: absolute; inset: 0; background: linear-gradient(0deg, var(--brass) 0 70%, oklch(62% 0.17 35) 70% 100%); transform-origin: bottom; }
  .vu span { position: absolute; right: 0.3rem; bottom: 0.2rem; font-size: 0.5rem; color: var(--bone); }
  .vu p { grid-column: 1 / -1; margin: 0; font-size: 0.52rem; letter-spacing: 0.18em; color: var(--dim); }
  .rack-note { margin: 0; font-size: 0.6rem; color: var(--dim); }
  .patch { margin-top: auto; border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .patch h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .patch ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.58rem; letter-spacing: 0.1em; color: var(--dim); }
  .tx { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .brass { flex: 1; height: 2px; background: linear-gradient(90deg, var(--brass), transparent); }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: minmax(0, 1fr) 300px; }
    .wave { flex: 1; height: auto; min-height: 0; }
    .chapters { grid-template-columns: repeat(4, 1fr); }
    .rack { overflow-y: auto; }
    .shows button { flex: 1; }
    .shows { flex: 1; min-height: 0; }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: minmax(0, 1fr) 340px; padding: 1.1rem; gap: 1.1rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .chapters button:hover:not(.sel), .shows button:hover:not(.live) { border-color: var(--brass); }
    .play:hover:not([aria-pressed='true']) { background: oklch(72% 0.12 78 / 0.15); }
  }
  @media (prefers-reduced-motion: reduce) {
    .vu i { transition: none; }
  }
</style>