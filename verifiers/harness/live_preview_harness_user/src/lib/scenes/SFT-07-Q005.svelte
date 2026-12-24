<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const LAYERS = [
    { id: 'barrel', name: 'BARREL / CANOTTO', depth: 6 },
    { id: 'glass', name: 'FRONT ELEMENT', depth: 14 },
    { id: 'iris', name: 'IRIS · 9 BLADES', depth: 26 },
    { id: 'ring', name: 'ENGRAVED RING', depth: 40 },
    { id: 'spec', name: 'SPECULAR COAT', depth: 56 }
  ];
  const MOUNTS = ['RF', 'EF', 'E', 'X', 'Z'];
  let stage: HTMLDivElement | null = $state(null);
  let layers = $state<(HTMLDivElement | null)[]>([null, null, null, null, null]);
  let tilt: HTMLDivElement | null = $state(null);
  let isolate = $state<number | null>(null);
  let pinned = $state<number | null>(null);
  let mount = $state(0);
  let added = $state(false);
  let reflect = $state(0.42);
  let transmit = $state(550);
  let reduced = false;
  const shownIso = $derived(pinned ?? isolate);

  const optics: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const movers = layers.map((el, i) => ({
      x: el ? gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' }) : null,
      y: el ? gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' }) : null,
      d: LAYERS[i].depth
    }));
    const tx = tilt ? gsap.quickTo(tilt, 'rotationY', { duration: 0.7, ease: 'power3.out' }) : null;
    const ty = tilt ? gsap.quickTo(tilt, 'rotationX', { duration: 0.7, ease: 'power3.out' }) : null;
    let pressing = false;
    function aim(e: PointerEvent) {
      if (!stage || reduced) return;
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      for (const m of movers) { m.x?.(nx * m.d); m.y?.(ny * m.d); }
      tx?.(nx * 5);
      ty?.(-ny * 5);
    }
    function rest() {
      for (const m of movers) { m.x?.(0); m.y?.(0); }
      tx?.(0);
      ty?.(0);
    }
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    stage?.addEventListener('pointermove', (e) => { if (fine.matches || pressing) aim(e); }, { signal: events.signal });
    stage?.addEventListener('pointerdown', (e) => { pressing = true; aim(e); }, { signal: events.signal });
    window.addEventListener('pointerup', () => { pressing = false; if (!fine.matches) rest(); }, { signal: events.signal });
    stage?.addEventListener('pointerleave', () => { if (fine.matches) rest(); }, { signal: events.signal });
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 24, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from(layers.filter(Boolean) as HTMLDivElement[], { scale: 0.92, duration: 0.6, ease: 'power3.out', stagger: 0.05, clearProps: 'transform' });
      gsap.to('[data-iris]', { rotation: 24, transformOrigin: '50% 50%', duration: 5, ease: 'sine.inOut', repeat: -1, yoyo: true });
      gsap.to('[data-ring]', { rotation: -360, transformOrigin: '50% 50%', duration: 60, ease: 'none', repeat: -1 });
      gsap.to('[data-caustic]', { rotation: 360, transformOrigin: '50% 50%', duration: 40, ease: 'none', repeat: -1 });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => {
      reflect = Number((0.38 + Math.random() * 0.09).toFixed(2));
      transmit = 540 + Math.round(Math.random() * 24);
    }, 1200);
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

<main class="bench" {@attach optics}>
  <header class="bar" data-enter>
    <strong>ARGENTO&nbsp;OPTICAL</strong>
    <span>LIQUID CHROME SERIES · BANCO 04</span>
    <span class="live">COATING LIVE · {transmit} NM</span>
  </header>

  <section class="stage" bind:this={stage} aria-label="N.50 lens, move the pointer to shift inner layers">
    <div class="tilt" bind:this={tilt}>
      <div class="layer barrel" bind:this={layers[0]} class:dim={shownIso !== null && shownIso !== 0} aria-hidden="true"></div>
      <div class="layer glass" bind:this={layers[1]} class:dim={shownIso !== null && shownIso !== 1} aria-hidden="true"></div>
      <div class="layer iris" bind:this={layers[2]} class:dim={shownIso !== null && shownIso !== 2} aria-hidden="true">
        <svg data-iris viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="2">{#each Array(9) as _, b}<path d="M100 26 L142 50 L116 86 L92 72 Z" transform={`rotate(${b * 40} 100 100)`}/>{/each}</g><circle cx="100" cy="100" r="26" fill="oklch(12% 0.02 250)"/></svg>
      </div>
      <div class="layer ring" bind:this={layers[3]} class:dim={shownIso !== null && shownIso !== 3} aria-hidden="true">
        <svg data-ring viewBox="0 0 200 200"><defs><path id="eng" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs><text font-size="10.5" letter-spacing="2.6" fill="currentColor" font-family="monospace"><textPath href="#eng">ARGENTO OPTICAL · N.50 · LIQUID CHROME · 1:1.4 · f=50MM · </textPath></text></svg>
      </div>
      <div class="layer spec" bind:this={layers[4]} class:dim={shownIso !== null && shownIso !== 4} aria-hidden="true"><i class="caustic" data-caustic></i><i class="streak"></i><i class="dot"></i></div>
    </div>
    <span class="bench-label">BANCO 04 · LUCE RADENTE 45°</span>
    <span class="scale-label">SCALA 1:1 · Ø 77 MM</span>
    <p class="stage-hint">{shownIso !== null ? `ISOLATED: {LAYERS[shownIso].name}` : 'MUOVI IL PUNTATORE · LE LENTI INTERNE SLITTANO A PROFONDITÀ DIVERSE · TOUCH: TRASCINA'}</p>
  </section>

  <aside class="dossier" aria-label="Lens dossier">
    <h2 data-enter>N.50 <em>LIQUID CHROME</em></h2>
    <p class="price" data-enter>€ 2'480 <span>IVA INCLUSA · PEZZO 047/200</span></p>
    <dl data-enter>
      <div><dt>Lenti / gruppi</dt><dd>11 / 8</dd></div>
      <div><dt>Apertura</dt><dd>f/1.4 – f/16 · 9 lame</dd></div>
      <div><dt>Coating</dt><dd>Argento LC · {reflect}% riflesso</dd></div>
      <div><dt>Trasmissione</dt><dd>{transmit} nm picco</dd></div>
      <div><dt>Messa a fuoco</dt><dd>0.45 m · lineare</dd></div>
    </dl>
    <div class="legend" data-enter aria-label="Layer stack">
      <h3>STACK / PROFONDITÀ</h3>
      {#each LAYERS as l, i (l.id)}
        <button
          type="button"
          class:sel={shownIso === i}
          aria-pressed={pinned === i}
          onmouseenter={() => (isolate = i)}
          onmouseleave={() => (isolate = null)}
          onclick={() => (pinned = pinned === i ? null : i)}
        >
          <b>0{i + 1}</b><span>{l.name}</span><em>{l.depth}px</em>
        </button>
      {/each}
    </div>
    <div class="cta" data-enter>
      <button type="button" class="add" disabled={added} onclick={() => (added = true)}>{added ? 'AL BANCO ✓' : 'AGGIUNGI AL BANCO'}</button>
      <button type="button" class="mount" onclick={() => (mount = (mount + 1) % MOUNTS.length)}>MONTATURA: {MOUNTS[mount]} ⟳</button>
    </div>
    <p class="warranty">GARANZIA 5 ANNI · CERTIFICATO DI COLATA N. 047 · LUCIDATURA A MANO IN TORINO</p>
  </aside>

  <footer class="telemetry" data-enter>
    <div><span>RIFLESSO</span><b>{reflect}%</b></div>
    <div><span>PICCO</span><b>{transmit} nm</b></div>
    <div><span>TEMP BANCO</span><b>21.4 °C</b></div>
    <div><span>UMIDITÀ</span><b>38%</b></div>
    <div class="foot-note"><span>ARGENTO OPTICAL · TORINO · OGNI LENTE È COLATA, NON STAMPATA</span></div>
  </footer>
</main>

<style>
  .bench {
    --chrome-hi: oklch(94% 0.008 240);
    --chrome-mid: oklch(72% 0.014 240);
    --chrome-lo: oklch(38% 0.02 250);
    --ink: oklch(16% 0.02 250);
    --cyan: oklch(82% 0.09 210);
    --hair: oklch(94% 0.008 240 / 0.16);
    min-height: 100dvh;
    display: grid;
    grid-template-rows: auto auto auto auto;
    grid-template-areas: 'bar' 'stage' 'dossier' 'tele';
    overflow-x: clip;
    background: linear-gradient(180deg, oklch(20% 0.02 250), var(--ink) 45%);
    color: var(--chrome-hi);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
  }
  .bar { grid-area: bar; display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 1px solid var(--hair); }
  .bar strong { font: 700 clamp(1rem, 1.7vw, 1.4rem) / 1 Georgia, serif; letter-spacing: 0.14em; }
  .bar span { font-size: 0.56rem; letter-spacing: 0.24em; color: oklch(72% 0.014 240); }
  .bar .live { color: var(--cyan); }
  .stage { grid-area: stage; position: relative; height: 52dvh; min-height: 320px; display: grid; place-items: center; perspective: 1100px; overflow: hidden; border-bottom: 1px solid var(--hair); touch-action: none; }
  .tilt { position: relative; width: min(72%, 440px); aspect-ratio: 1; transform-style: preserve-3d; }
  .layer { position: absolute; inset: 0; border-radius: 50%; transition: opacity 0.3s linear; }
  .layer.dim { opacity: 0.18; }
  .barrel { background: conic-gradient(from 210deg, var(--chrome-hi) 0 14deg, var(--chrome-lo) 14deg 40deg, var(--chrome-mid) 40deg 78deg, var(--chrome-lo) 78deg 120deg, var(--chrome-hi) 120deg 150deg, var(--chrome-lo) 150deg 210deg, var(--chrome-mid) 210deg 260deg, var(--chrome-lo) 260deg 300deg, var(--chrome-hi) 300deg 330deg, var(--chrome-lo) 330deg 360deg); box-shadow: inset 0 0 0 10px oklch(12% 0.02 250), inset 0 0 0 12px var(--chrome-mid); }
  .glass { inset: 9%; background: radial-gradient(circle at 38% 32%, oklch(88% 0.02 220) 0 6%, oklch(52% 0.03 235) 22%, oklch(24% 0.03 250) 58%, oklch(14% 0.02 250) 100%); box-shadow: inset 0 0 0 2px oklch(94% 0.008 240 / 0.5); }
  .iris { inset: 20%; color: oklch(80% 0.02 230); display: grid; place-items: center; }
  .iris svg { width: 100%; height: 100%; }
  .ring { inset: 2%; color: oklch(90% 0.01 240); }
  .ring svg { width: 100%; height: 100%; }
  .spec { inset: 9%; overflow: hidden; }
  .caustic { position: absolute; inset: -20%; background: conic-gradient(from 0deg, transparent 0 24deg, oklch(82% 0.09 210 / 0.2) 24deg 30deg, transparent 30deg 96deg, oklch(95% 0.03 90 / 0.16) 96deg 101deg, transparent 101deg 210deg, oklch(82% 0.09 210 / 0.14) 210deg 216deg, transparent 216deg 360deg); }
  .streak { position: absolute; left: 12%; top: 16%; width: 52%; height: 9%; background: linear-gradient(90deg, transparent, oklch(97% 0.02 90 / 0.75), transparent); transform: rotate(-24deg); }
  .dot { position: absolute; left: 30%; top: 24%; width: 7%; aspect-ratio: 1; border-radius: 50%; background: oklch(98% 0.01 90); }
  .stage-hint { position: absolute; left: 0.8rem; right: 0.8rem; bottom: 0.6rem; margin: 0; text-align: center; font-size: 0.52rem; letter-spacing: 0.2em; color: oklch(72% 0.014 240); pointer-events: none; }
  .stage::before { content: ''; position: absolute; inset: 0.7rem; pointer-events: none; background: linear-gradient(var(--cyan), var(--cyan)) 0 0 / 18px 1px, linear-gradient(var(--cyan), var(--cyan)) 0 0 / 1px 18px, linear-gradient(var(--cyan), var(--cyan)) 100% 0 / 18px 1px, linear-gradient(var(--cyan), var(--cyan)) 100% 0 / 1px 18px, linear-gradient(var(--cyan), var(--cyan)) 0 100% / 18px 1px, linear-gradient(var(--cyan), var(--cyan)) 0 100% / 1px 18px, linear-gradient(var(--cyan), var(--cyan)) 100% 100% / 18px 1px, linear-gradient(var(--cyan), var(--cyan)) 100% 100% / 1px 18px; background-repeat: no-repeat; opacity: 0.55; }
  .bench-label { position: absolute; top: 1rem; left: 1.1rem; font-size: 0.52rem; letter-spacing: 0.24em; color: oklch(72% 0.014 240); pointer-events: none; }
  .scale-label { position: absolute; right: 1.1rem; bottom: 2rem; font-size: 0.52rem; letter-spacing: 0.24em; color: oklch(72% 0.014 240); pointer-events: none; }
  .warranty { margin: 0; font-size: 0.56rem; letter-spacing: 0.14em; color: oklch(72% 0.014 240); border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .dossier { grid-area: dossier; padding: 1rem; display: grid; gap: 0.8rem; align-content: start; border-bottom: 1px solid var(--hair); }
  .dossier h2 { margin: 0; font: 400 clamp(1.6rem, 3vw, 2.4rem) / 1 Georgia, serif; letter-spacing: 0.04em; }
  .dossier h2 em { display: block; font: 400 0.6rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--cyan); font-style: normal; margin-top: 0.3rem; }
  .price { margin: 0; font: 700 1.3rem Georgia, serif; }
  .price span { display: block; font: 400 0.54rem ui-monospace, monospace; letter-spacing: 0.2em; color: oklch(72% 0.014 240); margin-top: 0.2rem; }
  .dossier dl { margin: 0; display: grid; gap: 0.35rem; }
  .dossier dl div { display: grid; grid-template-columns: 8.4rem 1fr; gap: 0.6rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.3rem; }
  .dossier dt { font-size: 0.56rem; letter-spacing: 0.18em; text-transform: uppercase; color: oklch(72% 0.014 240); padding-top: 0.15rem; }
  .dossier dd { margin: 0; font-size: 0.74rem; }
  .legend h3 { margin: 0 0 0.4rem; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.28em; color: var(--cyan); }
  .legend button { display: grid; grid-template-columns: 1.8rem 1fr auto; gap: 0.6rem; align-items: center; width: 100%; min-height: 44px; padding: 0.3rem 0.5rem; border: 1px solid var(--hair); border-bottom: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .legend button:last-child { border-bottom: 1px solid var(--hair); }
  .legend b { color: var(--cyan); }
  .legend em { font-style: normal; font-size: 0.56rem; color: oklch(72% 0.014 240); }
  .legend button.sel { background: oklch(82% 0.09 210 / 0.14); border-color: var(--cyan); }
  .cta { display: grid; gap: 0.5rem; }
  .cta button { min-height: 48px; border: 1px solid var(--chrome-hi); background: none; color: var(--chrome-hi); font: 700 0.66rem ui-monospace, monospace; letter-spacing: 0.24em; cursor: pointer; }
  .cta .add { background: var(--chrome-hi); color: var(--ink); }
  .cta .add:disabled { background: var(--cyan); border-color: var(--cyan); cursor: default; }
  .telemetry { grid-area: tele; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.6rem 1rem; padding: 0.7rem 1rem calc(0.7rem + env(safe-area-inset-bottom)); }
  .telemetry div { display: grid; gap: 0.1rem; border-left: 2px solid var(--cyan); padding-left: 0.6rem; }
  .telemetry span { font-size: 0.52rem; letter-spacing: 0.24em; color: oklch(72% 0.014 240); }
  .telemetry b { font: 700 1.05rem Georgia, serif; }
  .telemetry .foot-note { grid-column: 1 / -1; border-left: 0; padding-left: 0; }
  .telemetry .foot-note span { font-size: 0.54rem; }
  @media (min-width: 768px) {
    .bench { grid-template-columns: minmax(0, 1fr) 360px; grid-template-rows: auto 1fr auto; grid-template-areas: 'bar bar' 'stage dossier' 'tele tele'; }
    .stage { height: auto; min-height: 0; border-bottom: 0; border-right: 1px solid var(--hair); }
    .dossier { border-bottom: 0; overflow-y: auto; }
    .telemetry { grid-template-columns: repeat(4, 1fr) auto; align-items: center; }
    .telemetry .foot-note { grid-column: auto; }
  }
  @media (min-width: 1200px) {
    .bench { grid-template-columns: minmax(0, 1fr) 420px; height: 100dvh; }
    .tilt { width: min(62%, 520px); }
    .dossier { padding: 1.3rem; gap: 1rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .legend button:hover:not(.sel) { background: oklch(94% 0.008 240 / 0.07); }
    .cta .mount:hover { background: oklch(94% 0.008 240 / 0.12); }
  }
  @media (prefers-reduced-motion: reduce) {
    .layer { transition: none; }
  }
</style>