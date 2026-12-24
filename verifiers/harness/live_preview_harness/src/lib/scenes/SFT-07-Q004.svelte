<script lang="ts">
  import gsap from 'gsap';
  import Lenis from 'lenis';
  import type { Attachment } from 'svelte/attachments';

  const WEIGHTS = [
    { w: '100', name: 'THIN', px: '100' },
    { w: '400', name: 'REGULAR', px: '400' },
    { w: '700', name: 'BOLD', px: '700' },
    { w: '900', name: 'BLACK', px: '900' }
  ];
  const LICENSES = [
    { id: 'desk', name: 'DESKTOP', scope: '2 POSTI · STAMPA', price: 120 },
    { id: 'web', name: 'WEB', scope: '500K VISITE / MESE', price: 90 },
    { id: 'app', name: 'APP', scope: '1 TITOLO · iOS / ANDROID', price: 240 },
    { id: 'bcast', name: 'BROADCAST', scope: '1 STAGIONE · VIDEO', price: 400 }
  ];
  let cart = $state<string[]>([]);
  let toast = $state('');
  let testText = $state('GETTA PESANTE');
  let weight = $state(900);
  const AXIS = [100, 200, 300, 400, 500, 600, 700, 800, 900];
  let bandA: HTMLDivElement | null = $state(null);
  let bandB: HTMLDivElement | null = $state(null);
  let trackA: HTMLSpanElement | null = $state(null);
  let trackB: HTMLSpanElement | null = $state(null);
  let reduced = false;
  let toastTimer = 0;
  const total = $derived(cart.reduce((n, id) => n + (LICENSES.find((l) => l.id === id)?.price ?? 0), 0));

  function add(id: string, name: string) {
    if (cart.includes(id)) return;
    cart = [...cart, id];
    toast = `${name} → CARRELLO`;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => (toast = ''), 2200);
  }

  const foundry: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    const lenis = reduce.matches ? null : new Lenis({ autoRaf: false, lerp: 0.12 });
    let xA = 0;
    let xB = 0;
    let halfA = 1;
    let halfB = 1;
    const measure = () => {
      halfA = (trackA?.offsetWidth ?? 2) / 2;
      halfB = (trackB?.offsetWidth ?? 2) / 2;
    };
    measure();
    const tick = (_t: number, dt: number) => {
      const v = lenis?.velocity ?? 0;
      const boost = Math.min(Math.abs(v) * 2.2, 260);
      const d = Math.min(dt, 64) / 1000;
      xA = (xA - (70 + boost) * d) % halfA;
      xB = ((xB + (55 + boost) * d) % halfB) - halfB;
      const skew = Math.max(-16, Math.min(16, v * 0.35));
      const stretch = 1 + Math.min(Math.abs(v) * 0.0016, 0.22);
      if (bandA) bandA.style.transform = `translate3d(${xA}px,0,0) skewX(${skew}deg) scaleY(${stretch})`;
      if (bandB) bandB.style.transform = `translate3d(${xB}px,0,0) skewX(${-skew}deg) scaleY(${stretch})`;
    };
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-slab]', { y: 40, duration: 0.5, ease: 'power4.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from('[data-glyph]', { scale: 0.86, duration: 0.55, ease: 'back.out(2.2)', stagger: 0.07, clearProps: 'transform' });
      gsap.to('[data-ast]', { rotation: 360, transformOrigin: '50% 50%', duration: 14, ease: 'none', repeat: -1 });
      gsap.to('[data-bob]', { y: 8, duration: 0.7, ease: 'sine.inOut', repeat: -1, yoyo: true });
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }, root);
    const raf = (time: number) => lenis?.raf(time * 1000);
    if (lenis) gsap.ticker.add(raf);
    const ro = new ResizeObserver(measure);
    if (trackA) ro.observe(trackA);
    if (trackB) ro.observe(trackB);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearTimeout(toastTimer);
      ro.disconnect();
      events.abort();
      gsap.ticker.remove(tick);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="bloc" {@attach foundry}>
  <header class="top">
    <strong>CINDER&nbsp;BLOC</strong>
    <span>TYPE FOUNDRY · TORINO · EST. 2019</span>
    <span class="cart" role="status">CARRELLO {cart.length} · €{total}</span>
  </header>

  <section class="mast" aria-label="Cinder Bloc concrete series">
    <div class="mast-type">
      <h1 data-slab>CINDER</h1>
      <h1 data-slab class="outline">BLOC</h1>
      <p data-slab class="lede">A grotesque cast in concrete. Nine weights, one variable axis, zero ornament. Set it heavy or set it home.</p>
      <div class="axis" data-slab aria-label={`Weight axis, current ${weight}`}>
        {#each AXIS as w}
          <div class:hot={weight === w}><i style:height={`${(w / 900) * 100}%`}></i><span>{w}</span></div>
        {/each}
      </div>
    </div>
    <aside class="spec" data-slab aria-label="Type specification">
      <dl>
        <div><dt>PESI / WEIGHTS</dt><dd>9 + VAR</dd></div>
        <div><dt>GLIFI / GLYPHS</dt><dd>240</dd></div>
        <div><dt>ASSE / AXIS</dt><dd>WGHT 100–900</dd></div>
        <div><dt>LINGUE</dt><dd>LAT EXT · CYR</dd></div>
        <div><dt>RILASCIO</dt><dd>12 / 2026</dd></div>
      </dl>
      <div class="tester">
        <h3>PROVA / TYPE TEST</h3>
        <input type="text" bind:value={testText} maxlength="26" aria-label="Test string" />
        <input type="range" min="100" max="900" step="100" bind:value={weight} aria-label="Weight axis" />
        <div class="preview" style:font-weight={weight}>{testText || 'CINDER BLOC'}</div>
      </div>
      <svg data-ast viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4v92M4 50h92M17 17l66 66M83 17L17 83" stroke="currentColor" stroke-width="10"/></svg>
    </aside>
    <footer class="mast-foot" data-slab>
      <span>SCORRI PER IL CAMPIONE</span>
      <span data-bob class="arrow" aria-hidden="true">↓</span>
      <span>01 / 03</span>
    </footer>
  </section>

  <div class="band red" aria-hidden="true">
    <div class="track" bind:this={bandA}><span bind:this={trackA}>{#each Array(2) as _}<em>CONCRETE SERIES ✳ 9 WEIGHTS ✳ VARIABLE ✳ LATIN EXT ✳ CYRILLIC ✳ </em>{/each}</span></div>
  </div>

  <section class="specimen" aria-label="Weight specimen">
    <header data-slab><h2>SPECIMEN / CAMPIONE</h2><span>02 / 03 · WGHT AXIS</span></header>
    <div class="glyphs">
      {#each WEIGHTS as g (g.w)}
        <article class="glyph" data-glyph>
          <span class="aa" style:font-weight={g.px}>Aa</span>
          <span class="meta"><b>{g.w}</b>{g.name}</span>
          <i class="chip" aria-hidden="true"></i>
        </article>
      {/each}
    </div>
    <p class="spec-note" data-slab>Ogni peso è gettato nello stesso stampo: stesse giunzioni, stesso respiro, stessa polvere. Passa il puntatore per vedere il blocco reagire.</p>
  </section>

  <div class="band ink" aria-hidden="true">
    <div class="track" bind:this={bandB}><span bind:this={trackB}>{#each Array(2) as _}<em>DESKTOP €120 — WEB €90 — APP €240 — BROADCAST €400 — </em>{/each}</span></div>
  </div>

  <section class="order" aria-label="Licences">
    <header data-slab><h2>LICENZE / LICENCES</h2><span>03 / 03 · IVA ESCLUSA</span></header>
    <div class="rows">
      {#each LICENSES as l (l.id)}
        <div class="row" data-slab>
          <b>{l.name}</b>
          <span>{l.scope}</span>
          <span class="price">€{l.price}</span>
          <button type="button" disabled={cart.includes(l.id)} onclick={() => add(l.id, l.name)}>{cart.includes(l.id) ? 'NEL CARRELLO ✓' : 'AGGIUNGI +'}</button>
        </div>
      {/each}
    </div>
    <footer class="colophon" data-slab>
      <span>CINDER BLOC SRL · VIA CEMENTO 9 · TORINO</span>
      <span>SET IN CINDER BLOC BLACK · PRINTED ON SCREEN</span>
    </footer>
  </section>

  {#if toast}<p class="toast" role="status">{toast}</p>{/if}
</main>

<style>
  .bloc {
    --concrete: oklch(88% 0.008 95);
    --slab: oklch(82% 0.01 95);
    --ink: oklch(16% 0.01 260);
    --red: oklch(56% 0.22 28);
    --hair: oklch(16% 0.01 260 / 0.3);
    overflow-x: clip;
    background: var(--concrete);
    background-image: repeating-linear-gradient(0deg, oklch(16% 0.01 260 / 0.035) 0 2px, transparent 2px 7px), repeating-linear-gradient(90deg, oklch(16% 0.01 260 / 0.03) 0 3px, transparent 3px 11px);
    color: var(--ink);
    font: 700 clamp(0.74rem, 0.9vw, 0.9rem) / 1.4 Arial, Helvetica, sans-serif;
  }
  .top { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 0.3rem 1.2rem; align-items: center; justify-content: space-between; min-height: 56px; padding: 0.5rem 1rem; background: var(--ink); color: var(--concrete); font-size: 0.62rem; letter-spacing: 0.22em; }
  .top strong { font-size: 0.95rem; letter-spacing: 0.06em; }
  .cart { color: oklch(80% 0.15 28); }
  .mast { display: grid; grid-template-columns: 1fr; grid-template-rows: 1fr auto; gap: 1rem; padding: 1rem; }
  .mast-type { display: flex; flex-direction: column; }
  .axis { margin-top: auto; padding-top: 1.2rem; display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 4px; align-items: end; height: 76px; }
  .axis div { display: grid; gap: 0.25rem; align-items: end; height: 100%; }
  .axis i { display: block; width: 100%; background: var(--ink); }
  .axis span { font-size: 0.5rem; letter-spacing: 0.08em; color: oklch(35% 0.01 260); }
  .axis .hot i { background: var(--red); }
  .axis .hot span { color: var(--red); font-weight: 900; }
  .mast-type h1 { margin: 0; font: 900 clamp(4rem, 17vw, 15rem) / 0.86 Arial, Helvetica, sans-serif; letter-spacing: -0.045em; text-transform: uppercase; }
  .mast-type h1.outline { color: transparent; -webkit-text-stroke: 3px var(--ink); }
  .lede { max-width: 34rem; margin: 1rem 0 0; font-size: clamp(0.86rem, 1.2vw, 1.05rem); font-weight: 700; }
  .spec { display: none; }
  .mast-foot { display: flex; align-items: center; justify-content: space-between; gap: 1rem; border-top: 3px solid var(--ink); padding-top: 0.6rem; font-size: 0.62rem; letter-spacing: 0.26em; }
  .arrow { font-size: 1.3rem; color: var(--red); }
  .band { overflow: hidden; border-block: 3px solid var(--ink); height: 96px; display: flex; align-items: center; }
  .band.red { background: var(--red); color: var(--concrete); }
  .band.ink { background: var(--ink); color: var(--concrete); }
  .track { white-space: nowrap; will-change: transform; }
  .track span { display: inline-block; }
  .track em { font: 900 clamp(1.6rem, 3.4vw, 3rem) / 1 Arial, Helvetica, sans-serif; font-style: normal; letter-spacing: -0.01em; text-transform: uppercase; }
  .specimen { padding: 1.2rem 1rem 1.6rem; display: grid; gap: 1rem; }
  .specimen header, .order header { display: flex; flex-wrap: wrap; gap: 0.3rem 1rem; align-items: baseline; justify-content: space-between; border-bottom: 3px solid var(--ink); padding-bottom: 0.5rem; }
  .specimen h2, .order h2 { margin: 0; font: 900 clamp(1.5rem, 3.4vw, 2.8rem) / 1 Arial, sans-serif; letter-spacing: -0.02em; }
  .specimen header span, .order header span { font-size: 0.6rem; letter-spacing: 0.24em; color: var(--red); }
  .glyphs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.8rem; }
  .glyph { position: relative; border: 3px solid var(--ink); background: var(--slab); padding: 0.7rem; display: grid; gap: 0.4rem; overflow: hidden; }
  .aa { font: 400 clamp(3.4rem, 9vw, 8rem) / 1 Arial, sans-serif; letter-spacing: -0.03em; }
  .meta { display: flex; justify-content: space-between; font-size: 0.62rem; letter-spacing: 0.22em; border-top: 2px solid var(--ink); padding-top: 0.4rem; }
  .meta b { color: var(--red); }
  .chip { position: absolute; right: 0; top: 0; width: 26px; height: 26px; background: var(--red); transform: translateY(-100%); transition: transform 0.3s cubic-bezier(0.2, 1.4, 0.4, 1); }
  .spec-note { margin: 0; max-width: 46rem; font-size: 0.78rem; }
  .order { padding: 1.2rem 1rem 1.4rem; display: grid; gap: 1rem; }
  .rows { display: grid; gap: 0.6rem; }
  .row { display: grid; grid-template-columns: 1fr auto; grid-template-areas: 'name price' 'scope price' 'btn btn'; gap: 0.2rem 0.8rem; align-items: center; border: 3px solid var(--ink); background: var(--concrete); padding: 0.6rem 0.7rem; }
  .row b { grid-area: name; font: 900 1.15rem / 1 Arial, sans-serif; letter-spacing: 0.02em; }
  .row span { grid-area: scope; font-size: 0.6rem; letter-spacing: 0.18em; color: oklch(35% 0.01 260); }
  .row .price { grid-area: price; font: 900 1.5rem / 1 Arial, sans-serif; color: var(--red); }
  .row button { grid-area: btn; min-height: 46px; border: 0; background: var(--ink); color: var(--concrete); font: 900 0.68rem Arial, sans-serif; letter-spacing: 0.22em; cursor: pointer; }
  .row button:disabled { background: var(--red); cursor: default; }
  .colophon { display: flex; flex-wrap: wrap; gap: 0.3rem 1.2rem; justify-content: space-between; border-top: 3px solid var(--ink); padding-top: 0.6rem; font-size: 0.56rem; letter-spacing: 0.2em; }
  .toast { position: fixed; left: 50%; bottom: calc(1rem + env(safe-area-inset-bottom)); transform: translateX(-50%); margin: 0; z-index: 9; background: var(--red); color: var(--concrete); border: 3px solid var(--ink); padding: 0.7rem 1.1rem; font: 900 0.72rem Arial, sans-serif; letter-spacing: 0.2em; animation: slam 0.3s cubic-bezier(0.2, 1.5, 0.4, 1) both; }
  @keyframes slam { from { opacity: 0; transform: translateX(-50%) translateY(24px) scale(0.9); } }
  @media (min-width: 768px) {
    .glyphs { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .row { grid-template-columns: 1fr auto auto auto; grid-template-areas: 'name scope price btn'; }
    .row button { min-width: 150px; }
  }
  @media (min-width: 1200px) {
    .mast { grid-template-columns: minmax(0, 1fr) 320px; grid-template-rows: 1fr auto; padding: 1.4rem; }
    .mast-type { grid-column: 1; grid-row: 1; }
    .spec { grid-column: 2; grid-row: 1; display: flex; flex-direction: column; gap: 1rem; border-left: 3px solid var(--ink); padding-left: 1.2rem; }
    .spec dl { margin: 0; display: grid; gap: 0.5rem; }
    .spec dl div { display: flex; justify-content: space-between; gap: 0.8rem; border-bottom: 2px solid var(--hair); padding-bottom: 0.4rem; }
    .spec dt { font-size: 0.58rem; letter-spacing: 0.2em; color: oklch(35% 0.01 260); }
    .spec dd { margin: 0; font: 900 0.95rem Arial, sans-serif; }
    .spec svg { width: clamp(70px, 7vw, 110px); height: auto; margin-top: auto; color: var(--red); }
    .tester { display: grid; gap: 0.5rem; border-top: 3px solid var(--ink); padding-top: 0.8rem; }
    .tester h3 { margin: 0; font: 900 0.62rem Arial, sans-serif; letter-spacing: 0.26em; color: var(--red); }
    .tester input[type='text'] { min-height: 46px; border: 3px solid var(--ink); background: var(--concrete); color: var(--ink); font: 900 0.8rem Arial, sans-serif; letter-spacing: 0.08em; padding: 0 0.6rem; }
    .tester input[type='range'] { height: 44px; accent-color: var(--red); }
    .preview { border: 3px solid var(--ink); background: var(--slab); padding: 0.5rem 0.6rem; min-height: 64px; display: flex; align-items: center; font-size: clamp(1.3rem, 1.9vw, 1.9rem); letter-spacing: -0.02em; white-space: nowrap; overflow: hidden; }
    .mast { min-height: calc(100dvh - 152px); }
    .mast-foot { grid-column: 1 / -1; }
    .specimen, .order { padding: 1.6rem 1.4rem 2rem; }
  }
  @media (hover: hover) and (pointer: fine) {
    .glyph:hover { background: var(--ink); color: var(--concrete); }
    .glyph:hover .chip { transform: translateY(0); }
    .glyph:hover .meta b { color: oklch(80% 0.15 28); }
    .row button:hover:not(:disabled) { background: var(--red); }
  }
  @media (prefers-reduced-motion: reduce) {
    .chip, .toast { transition: none; animation: none; }
  }
</style>