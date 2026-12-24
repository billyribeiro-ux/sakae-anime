<script lang="ts">
  import gsap from 'gsap';
  import { createChart, AreaSeries, ColorType, type UTCTimestamp } from 'lightweight-charts';
  import type { Attachment } from 'svelte/attachments';

  type Bin = 'pass' | 'rework' | 'scrap';
  type Die = { i: number; bin: Bin; defects: number };
  const BINS: Bin[] = ['pass', 'rework', 'scrap'];

  let dies = $state<Die[]>(
    Array.from({ length: 49 }, (_, i) => {
      const m = (i * 7 + 13) % 11;
      return { i, bin: m <= 8 ? 'pass' : m === 9 ? 'rework' : 'scrap', defects: m <= 8 ? m % 3 : m === 9 ? 4 : 9 };
    })
  );
  let picked = $state(24);
  let yieldPct = $state(94.2);
  let density = $state(0.08);
  let temp = $state(22.6);
  let mapEl!: HTMLElement;
  let trendEl!: HTMLElement;

  const die = $derived(dies[picked]);
  const row = $derived(Math.floor(picked / 7));
  const col = $derived(picked % 7);
  const passRate = $derived(Math.round((dies.filter((d) => d.bin === 'pass').length / 49) * 100));

  function visible(i: number) {
    return Math.hypot(Math.floor(i / 7) - 3, (i % 7) - 3) <= 3.35;
  }
  function reclassify() {
    die.bin = BINS[(BINS.indexOf(die.bin) + 1) % 3];
    die.defects = die.bin === 'pass' ? 1 : die.bin === 'rework' ? 4 : 9;
  }
  function jump(el: HTMLElement) {
    el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function tickKpis() {
    yieldPct = Math.round(Math.min(96.8, Math.max(92.4, yieldPct + (Math.random() * 0.3 - 0.15))) * 10) / 10;
    density = Math.round(Math.min(0.14, Math.max(0.04, density + (Math.random() * 0.02 - 0.01))) * 100) / 100;
    temp = Math.round(Math.min(23.4, Math.max(21.8, temp + (Math.random() * 0.2 - 0.1))) * 10) / 10;
  }

  const chartHost: Attachment<HTMLDivElement> = (el) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const chart = createChart(el, {
      autoSize: true,
      layout: { background: { type: ColorType.Solid, color: '#0e1219' }, textColor: '#8b93a7', attributionLogo: false },
      grid: { vertLines: { color: 'rgba(140,150,175,0.07)' }, horzLines: { color: 'rgba(140,150,175,0.07)' } },
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false, timeVisible: true, secondsVisible: false },
      handleScroll: false,
      handleScale: false,
      crosshair: { horzLine: { visible: false }, vertLine: { visible: false } }
    });
    const series = chart.addSeries(AreaSeries, {
      lineColor: '#7fd4e8', topColor: 'rgba(127,212,232,0.32)', bottomColor: 'rgba(127,212,232,0.02)',
      lineWidth: 2, priceLineVisible: false, lastValueVisible: false,
      priceFormat: { type: 'price', precision: 1, minMove: 0.1 }
    });
    let t = Math.floor(Date.now() / 60000) * 60 - 59 * 60;
    let v = 94;
    const points = Array.from({ length: 60 }, () => {
      v = Math.min(96.5, Math.max(92.5, v + (Math.random() * 0.8 - 0.4)));
      const point = { time: t as UTCTimestamp, value: Math.round(v * 10) / 10 };
      t += 60;
      return point;
    });
    series.setData(points);
    chart.timeScale().fitContent();
    let timer = 0;
    if (!reduce.matches) {
      timer = window.setInterval(() => {
        v = Math.min(96.5, Math.max(92.5, v + (Math.random() * 0.8 - 0.4)));
        series.update({ time: t as UTCTimestamp, value: Math.round(v * 10) / 10 });
        t += 60;
      }, 1500);
    }
    return () => {
      window.clearInterval(timer);
      chart.remove();
    };
  };

  const bench: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 22, opacity: 0, duration: 0.75, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickKpis, 1500);
    return () => {
      window.clearInterval(timer);
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="fab" {@attach bench}>
  <header class="chrome" data-enter>
    <strong class="mark">SPECULAR&nbsp;FAB</strong>
    <span class="sub">FAB 7 · LITHO CELL C · WAFER LOT 88-C</span>
  </header>

  <section class="kpis" aria-label="Process telemetry">
    <div class="kpi" data-enter><b>{yieldPct.toFixed(1)}%</b><span>yield</span></div>
    <div class="kpi" data-enter><b>{density.toFixed(2)}</b><span>defects / cm²</span></div>
    <div class="kpi" data-enter><b>{temp.toFixed(1)}°C</b><span>chamber</span></div>
    <div class="kpi" data-enter><b>{passRate}%</b><span>map pass</span></div>
  </section>

  <div class="stage">
    <section class="map" bind:this={mapEl} aria-label="Wafer die map">
      <h2 data-enter>Wafer map <small>7 × 7 · lot 88-C · {passRate}% pass</small></h2>
      <div class="wafer">
        {#each dies as d (d.i)}
          {#if visible(d.i)}
            <button type="button" class="die {d.bin}" class:picked={picked === d.i} onclick={() => (picked = d.i)}
              aria-label="Die {Math.floor(d.i / 7)},{d.i % 7} — {d.bin}" aria-pressed={picked === d.i}></button>
          {:else}
            <span class="void" aria-hidden="true"></span>
          {/if}
        {/each}
      </div>
      <ul class="legend" data-enter>
        <li><i class="die pass"></i>pass</li>
        <li><i class="die rework"></i>rework</li>
        <li><i class="die scrap"></i>scrap</li>
      </ul>
    </section>

    <section class="trend" bind:this={trendEl} aria-label="Yield trend and inspection">
      <h2 data-enter>Yield trend <small>live stream · 60 min window</small></h2>
      <div class="chart" {@attach chartHost}></div>
      <div class="inspect" data-enter>
        <h3>Die {row},{col} <small class="bin {die.bin}">{die.bin}</small></h3>
        <dl>
          <div><dt>Defects</dt><dd>{die.defects}</dd></div>
          <div><dt>Exposure</dt><dd>13.5 nm EUV</dd></div>
          <div><dt>Shot</dt><dd>{String(picked + 1).padStart(2, '0')} / 49</dd></div>
        </dl>
        <button type="button" class="reclass" onclick={reclassify}>Reclassify die →</button>
      </div>
    </section>
  </div>

  <nav class="tabs" aria-label="Inspection sections">
    <button type="button" onclick={() => jump(mapEl)}>Map</button>
    <button type="button" onclick={() => jump(trendEl)}>Trend</button>
  </nav>
</main>

<style>
  .fab {
    --chrome: oklch(17% 0.02 240);
    --glass: oklch(23% 0.025 240 / 0.72);
    --silver: oklch(88% 0.012 230);
    --dim: oklch(66% 0.02 235);
    --spec: oklch(80% 0.1 215);
    --caustic: oklch(72% 0.12 300);
    --hair: oklch(88% 0.012 230 / 0.14);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto auto 1fr auto;
    grid-template-areas: 'top' 'kpis' 'stage' 'tabs';
    overflow-x: clip;
    background:
      radial-gradient(80% 45% at 85% 0%, oklch(40% 0.08 215 / 0.35), transparent 65%),
      radial-gradient(60% 40% at 10% 100%, oklch(40% 0.09 300 / 0.22), transparent 70%),
      var(--chrome);
    color: var(--silver);
    font: 400 clamp(0.8rem, 0.9vw, 0.95rem) / 1.45 ui-monospace, monospace;
  }
  .chrome { grid-area: top; padding: 0.9rem 1.1rem 0.7rem; border-bottom: 1px solid var(--hair); }
  .mark { position: relative; display: inline-block; overflow: hidden; font: 800 clamp(1.3rem, 2.2vw, 1.9rem) / 1.1 Arial, system-ui, sans-serif; letter-spacing: 0.02em; background: linear-gradient(100deg, oklch(70% 0.02 230), oklch(97% 0.01 220) 45%, oklch(62% 0.03 250) 70%, oklch(90% 0.02 215)); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .mark::after { content: ''; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 30%, oklch(100% 0 0 / 0.55) 50%, transparent 70%); transform: translateX(-110%); animation: sheen 4.5s ease-in-out infinite; }
  @keyframes sheen { 0%, 55% { transform: translateX(-110%); } 85%, 100% { transform: translateX(110%); } }
  .sub { display: block; margin-top: 0.3rem; font-size: 0.6rem; letter-spacing: 0.24em; color: var(--dim); }
  .kpis { grid-area: kpis; display: grid; grid-template-columns: repeat(2, 1fr); border-bottom: 1px solid var(--hair); }
  .kpi { padding: 0.6rem 1.1rem; border-right: 1px solid var(--hair); border-bottom: 1px solid var(--hair); display: grid; }
  .kpi b { font-size: clamp(1.15rem, 1.8vw, 1.5rem); font-weight: 600; color: var(--spec); font-variant-numeric: tabular-nums; }
  .kpi span { font-size: 0.58rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--dim); }
  .stage { grid-area: stage; min-height: 0; overflow-y: auto; padding: 1rem; display: grid; gap: 1.4rem; align-content: start; scroll-behavior: smooth; }
  h2 { margin: 0 0 0.8rem; font: 600 1rem Arial, system-ui, sans-serif; letter-spacing: 0.06em; }
  h2 small { display: block; font: 400 0.62rem ui-monospace, monospace; letter-spacing: 0.16em; text-transform: uppercase; color: var(--dim); margin-top: 0.25rem; }
  .wafer { display: grid; grid-template-columns: repeat(7, minmax(44px, 1fr)); gap: 4px; max-width: 420px; padding: 10px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, oklch(35% 0.03 235), oklch(22% 0.02 240) 75%); border: 1px solid var(--hair); aspect-ratio: 1; }
  .die { min-width: 44px; min-height: 44px; border-radius: 3px; border: 1px solid oklch(12% 0.01 240 / 0.6); cursor: pointer; padding: 0; }
  .die.pass { background: linear-gradient(140deg, oklch(72% 0.08 215), oklch(58% 0.07 230)); }
  .die.rework { background: linear-gradient(140deg, oklch(72% 0.11 300), oklch(56% 0.1 305)); }
  .die.scrap { background: linear-gradient(140deg, oklch(60% 0.14 25), oklch(45% 0.12 28)); }
  .die.picked { outline: 2px solid var(--silver); outline-offset: 1px; }
  .void { min-width: 44px; min-height: 44px; }
  .legend { list-style: none; display: flex; gap: 1.1rem; margin: 0.8rem 0 0; padding: 0; font-size: 0.64rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--dim); }
  .legend li { display: flex; align-items: center; gap: 0.4rem; }
  .legend .die { min-width: 12px; min-height: 12px; width: 12px; height: 12px; cursor: default; }
  .chart { height: 220px; border: 1px solid var(--hair); border-radius: 6px; overflow: hidden; background: oklch(15% 0.02 240); }
  .inspect { margin-top: 1rem; background: var(--glass); backdrop-filter: blur(8px); border: 1px solid var(--hair); border-radius: 8px; padding: 0.9rem 1rem; }
  .inspect h3 { margin: 0 0 0.6rem; font: 600 0.95rem Arial, system-ui, sans-serif; display: flex; align-items: center; gap: 0.6rem; }
  .bin { font: 500 0.58rem ui-monospace, monospace; letter-spacing: 0.16em; text-transform: uppercase; padding: 0.22rem 0.55rem; border-radius: 999px; border: 1px solid currentColor; }
  .bin.pass { color: var(--spec); }
  .bin.rework { color: var(--caustic); }
  .bin.scrap { color: oklch(68% 0.15 25); }
  .inspect dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin: 0 0 0.8rem; }
  .inspect dt { font-size: 0.56rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dim); }
  .inspect dd { margin: 0; font-variant-numeric: tabular-nums; }
  .reclass { width: 100%; min-height: 46px; background: linear-gradient(100deg, oklch(30% 0.04 230), oklch(38% 0.05 215)); border: 1px solid var(--hair); border-radius: 5px; color: var(--silver); font: 600 0.72rem ui-monospace, monospace; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); background: oklch(15% 0.02 240 / 0.95); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; background: none; border: 0; color: var(--dim); font: 600 0.72rem ui-monospace, monospace; letter-spacing: 0.24em; text-transform: uppercase; cursor: pointer; }
  @media (min-width: 768px) {
    .kpis { grid-template-columns: repeat(4, 1fr); }
    .kpi { border-bottom: 0; }
    .stage { padding: 1.4rem 1.8rem; }
    .chart { height: 260px; }
  }
  @media (min-width: 1200px) {
    .fab { grid-template-rows: auto auto 1fr; grid-template-areas: 'top' 'kpis' 'stage'; }
    .tabs { display: none; }
    .stage { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 2.2rem; padding: 1.6rem 2.2rem; align-items: start; }
    .map { position: sticky; top: 0; }
    .wafer { max-width: 460px; }
  }
  @media (hover: hover) and (pointer: fine) {
    .die:hover:not(.picked) { filter: brightness(1.25); }
    .reclass:hover { border-color: var(--spec); color: var(--spec); }
    .tabs button:hover { color: var(--spec); }
  }
  @media (prefers-reduced-motion: reduce) {
    .mark::after { animation: none; transform: none; opacity: 0; }
    .stage { scroll-behavior: auto; }
  }
</style>
