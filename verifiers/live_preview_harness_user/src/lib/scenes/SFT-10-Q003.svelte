<script lang="ts">
  import gsap from 'gsap';
  import { createChart, LineSeries, ColorType, type UTCTimestamp } from 'lightweight-charts';
  import * as v from 'valibot';
  import type { Attachment } from 'svelte/attachments';

  type Grade = 'stable' | 'watch' | 'urgent';
  type Object_ = {
    id: string; acc: string; title: string; artist: string; century: string; grade: Grade;
    provenance: { year: string; event: string }[];
    bench: { varnish: number; craquelure: number; support: number; tension: number };
  };
  const signoffSchema = v.object({
    conservator: v.pipe(v.string(), v.minLength(3, 'Name needs at least 3 characters.')),
    code: v.picklist(['CONS-01 · Consolidation', 'CONS-02 · Varnish reduction', 'CONS-03 · Structural repair']),
    notes: v.pipe(v.string(), v.minLength(12, 'Method notes need at least 12 characters.'))
  });

  let objects = $state<Object_[]>([
    {
      id: 'o1', acc: '1962.114', title: 'Woman with a Letter', artist: 'Attr. C. van der Meer', century: 'c. 1668', grade: 'watch',
      provenance: [
        { year: '1668', event: 'Studio inventory, Delft — “brieflezende vrouw”.' },
        { year: '1841', event: 'Amsterdam auction; banker J. van Ruysdael.' },
        { year: '1962', event: 'Bequest to Vellum Hall; 19th-c. varnish noted.' }
      ],
      bench: { varnish: 62, craquelure: 38, support: 71, tension: 54 }
    },
    {
      id: 'o2', acc: '1978.032', title: 'Alabaster Still Life', artist: 'F. van der Heyden', century: '1702', grade: 'stable',
      provenance: [
        { year: '1702', event: 'Haarlem guild hall commission.' },
        { year: '1911', event: 'Vienna private collection; photographed in situ.' },
        { year: '1978', event: 'Auction acquisition; cradled 1980.' }
      ],
      bench: { varnish: 24, craquelure: 18, support: 88, tension: 81 }
    },
    {
      id: 'o3', acc: '2003.007', title: 'Study in Warm Stone', artist: 'Unknown, Flemish', century: 'c. 1620', grade: 'urgent',
      provenance: [
        { year: 'c. 1620', event: 'Antwerp workshop study; chalk ground.' },
        { year: '1954', event: 'Flooded depot recovery; tide lines recorded.' },
        { year: '2003', event: 'Donation; consolidation pending council.' }
      ],
      bench: { varnish: 81, craquelure: 74, support: 34, tension: 29 }
    },
    {
      id: 'o4', acc: '1990.051', title: 'The Gilt Frame', artist: 'Workshop della Porta', century: '1583', grade: 'stable',
      provenance: [
        { year: '1583', event: 'Roman altarpiece carving; original gilding.' },
        { year: '1870', event: 'Separated from panel during export.' },
        { year: '1990', event: 'Hall purchase; bole layer stable.' }
      ],
      bench: { varnish: 12, craquelure: 9, support: 93, tension: 90 }
    }
  ]);
  let query = $state('');
  let selectedId = $state('o1');
  let mode = $state<'strata' | 'xray'>('strata');
  let tab = $state<'index' | 'studio' | 'dossier'>('studio');
  let wide = $state(typeof window !== 'undefined' && matchMedia('(min-width: 1200px)').matches);
  let form = $state({ conservator: '', code: 'CONS-01 · Consolidation', notes: '' });
  let errors = $state<Record<string, string[] | undefined>>({});
  let signed = $state(false);
  let audit = $state<string[]>(['2026-11-02 · Survey logged · A. Mori']);
  let lux = $state(52);
  let rh = $state(48);
  let temp = $state(21.2);

  const selected = $derived(objects.find((o) => o.id === selectedId) ?? objects[0]);
  const filtered = $derived(
    objects.filter((o) => (o.title + o.artist + o.acc).toLowerCase().includes(query.trim().toLowerCase()))
  );
  const deviation = $derived((Math.abs(rh - 50) + Math.abs(temp - 21) * 4 + Math.abs(lux - 50) / 6).toFixed(1));

  function open(id: string) {
    selectedId = id;
    signed = false;
    errors = {};
    if (!wide) tab = 'studio';
  }
  function submit() {
    const result = v.safeParse(signoffSchema, form);
    if (result.success) {
      signed = true;
      errors = {};
      audit = [`2026-12-11 · ${form.code.split(' · ')[0]} approved · ${form.conservator}`, ...audit].slice(0, 4);
    } else {
      errors = v.flatten(result.issues).nested ?? {};
    }
  }
  function tickRoom() {
    lux = Math.min(58, Math.max(44, lux + Math.round(Math.random() * 4 - 2)));
    rh = Math.min(53, Math.max(44, rh + Math.round(Math.random() * 2 - 1)));
    temp = Math.round(Math.min(21.8, Math.max(20.6, temp + (Math.random() * 0.3 - 0.15))) * 10) / 10;
  }

  const chartHost: Attachment<HTMLDivElement> = (el) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const chart = createChart(el, {
      autoSize: true,
      layout: { background: { type: ColorType.Solid, color: '#fbf8f1' }, textColor: '#6b6257', attributionLogo: false },
      grid: { vertLines: { color: 'rgba(60,50,40,0.06)' }, horzLines: { color: 'rgba(60,50,40,0.06)' } },
      rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.12, bottom: 0.12 } },
      timeScale: { borderVisible: false, timeVisible: true, secondsVisible: false },
      handleScroll: false, handleScale: false,
      crosshair: { horzLine: { visible: false }, vertLine: { visible: false } }
    });
    const rhSeries = chart.addSeries(LineSeries, { color: '#4f8f7b', lineWidth: 2, priceLineVisible: false, lastValueVisible: false, priceFormat: { type: 'price', precision: 1, minMove: 0.1 } });
    const luxSeries = chart.addSeries(LineSeries, { color: '#c08a3e', lineWidth: 2, priceLineVisible: false, lastValueVisible: false, priceFormat: { type: 'price', precision: 1, minMove: 0.1 } });
    let t = Math.floor(Date.now() / 60000) * 60 - 59 * 60;
    let r = 48, l = 52;
    const rhData: { time: UTCTimestamp; value: number }[] = [];
    const luxData: { time: UTCTimestamp; value: number }[] = [];
    for (let i = 0; i < 60; i++) {
      r = Math.min(53, Math.max(44, r + (Math.random() * 1.6 - 0.8)));
      l = Math.min(58, Math.max(44, l + (Math.random() * 2.4 - 1.2)));
      rhData.push({ time: t as UTCTimestamp, value: Math.round(r * 10) / 10 });
      luxData.push({ time: t as UTCTimestamp, value: Math.round(l * 10) / 10 });
      t += 60;
    }
    rhSeries.setData(rhData);
    luxSeries.setData(luxData);
    chart.timeScale().fitContent();
    let timer = 0;
    if (!reduce.matches) {
      timer = window.setInterval(() => {
        r = Math.min(53, Math.max(44, r + (Math.random() * 1.6 - 0.8)));
        l = Math.min(58, Math.max(44, l + (Math.random() * 2.4 - 1.2)));
        rhSeries.update({ time: t as UTCTimestamp, value: Math.round(r * 10) / 10 });
        luxSeries.update({ time: t as UTCTimestamp, value: Math.round(l * 10) / 10 });
        t += 60;
      }, 1600);
    }
    return () => {
      window.clearInterval(timer);
      chart.remove();
    };
  };

  const hall: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const mq = matchMedia('(min-width: 1200px)');
    wide = mq.matches;
    mq.addEventListener('change', (e) => (wide = e.matches), { signal: events.signal });
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 16, duration: 0.45, ease: 'power2.out', stagger: 0.03, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickRoom, 1600);
    return () => {
      window.clearInterval(timer);
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="hall" {@attach hall}>
  <header class="top" data-enter>
    <div class="brand">
      <strong>Vellum&nbsp;Hall</strong>
      <small>CONSERVATION COMMAND · STUDIO II</small>
    </div>
    <div class="object-line">
      <b>{selected.acc}</b>
      <span>{selected.title} · {selected.artist} · {selected.century}</span>
    </div>
  </header>

  <div class="body">
    {#if wide || tab === 'index'}
      <nav class="index" aria-label="Collection index">
        <h2>Collection index</h2>
        <input type="search" bind:value={query} placeholder="Search title, artist, acc…" aria-label="Search collection" />
        <ul class="rows">
          {#each filtered as obj (obj.id)}
            <li>
              <button type="button" class="row" class:open={selectedId === obj.id} onclick={() => open(obj.id)} aria-pressed={selectedId === obj.id}>
                <span class="acc">{obj.acc}</span>
                <span class="t">{obj.title}</span>
                <span class="by">{obj.artist} · {obj.century}</span>
                <span class="grade {obj.grade}">{obj.grade}</span>
              </button>
            </li>
          {/each}
        </ul>
        <div class="index-foot">
          <h3>Storage</h3>
          <dl>
            <div><dt>Vault</dt><dd>B-2 · north light</dd></div>
            <div><dt>Case</dt><dd>Low-reflect laminate</dd></div>
            <div><dt>Handler</dt><dd>A. Mori · gloves nitrile</dd></div>
          </dl>
        </div>
      </nav>
    {/if}

    {#if wide || tab === 'studio'}
      <section class="studio" aria-label="Conservation bench">
        <div class="bench-head" data-enter>
          <h1>{selected.title} <small>technical bench · {mode === 'strata' ? 'stratigraphy section' : 'X-ray transmission'}</small></h1>
          <div class="modes" role="group" aria-label="Schematic mode">
            <button type="button" class:active={mode === 'strata'} onclick={() => (mode = 'strata')}>Stratigraphy</button>
            <button type="button" class:active={mode === 'xray'} onclick={() => (mode = 'xray')}>X-ray</button>
          </div>
        </div>
        {#key `${selectedId}-${mode}`}
          <svg class="schema" viewBox="0 0 640 300" role="img" aria-label="Conservation schematic of {selected.title}">
            <defs>
              <pattern id="hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="oklch(45% 0.04 60 / 0.5)" stroke-width="1.4" />
              </pattern>
              <pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M0 4 H8 M4 0 V8" stroke="oklch(45% 0.04 60 / 0.4)" stroke-width="1" />
              </pattern>
            </defs>
            {#if mode === 'strata'}
              <g class="draw">
                <rect x="60" y="36" width="420" height="16" fill="oklch(78% 0.09 80 / {0.25 + selected.bench.varnish / 160})" stroke="oklch(60% 0.1 75)" />
                <rect x="60" y="52" width="420" height="26" fill="oklch(58% 0.09 40 / 0.55)" stroke="oklch(45% 0.05 45)" />
                <rect x="60" y="78" width="420" height="48" fill="oklch(48% 0.07 250 / 0.6)" stroke="oklch(38% 0.05 250)" />
                <rect x="60" y="126" width="420" height="34" fill="url(#hatch)" stroke="oklch(45% 0.04 60)" />
                <rect x="60" y="160" width="420" height="42" fill="url(#weave)" stroke="oklch(45% 0.04 60)" />
                <g stroke="oklch(25% 0.03 50)" stroke-width="1.1" fill="none" opacity={selected.bench.craquelure / 100}>
                  <path d="M92 52 l14 26 -8 22 16 26" />
                  <path d="M180 52 l-10 30 14 20 -6 24" />
                  <path d="M268 52 l12 24 -14 26 10 24" />
                  <path d="M352 52 l-8 28 16 22 -10 24" />
                  <path d="M430 52 l10 26 -12 24 8 24" />
                </g>
                <g class="labels" font-size="11">
                  <text x="500" y="48">Varnish · {selected.bench.varnish}% yellowed</text>
                  <text x="500" y="70">Glaze layer</text>
                  <text x="500" y="104">Paint · craquelure {selected.bench.craquelure}</text>
                  <text x="500" y="146">Chalk ground</text>
                  <text x="500" y="184">Linen support · {selected.bench.support}%</text>
                  <line x1="480" y1="44" x2="496" y2="44" /><line x1="480" y1="66" x2="496" y2="66" />
                  <line x1="480" y1="100" x2="496" y2="100" /><line x1="480" y1="142" x2="496" y2="142" />
                  <line x1="480" y1="180" x2="496" y2="180" />
                </g>
                <text x="60" y="230" font-size="11" class="dim">Section A–A′ · raking light 12° · scale 4:1</text>
                <path d="M60 244 H480" stroke="oklch(45% 0.04 60)" stroke-width="1" />
                <path d="M60 240 V248 M480 240 V248" stroke="oklch(45% 0.04 60)" stroke-width="1" />
              </g>
            {:else}
              <g class="draw">
                <rect x="60" y="30" width="420" height="180" fill="oklch(22% 0.02 60)" />
                <rect x="76" y="46" width="388" height="148" fill="none" stroke="oklch(80% 0.03 80 / 0.8)" stroke-width="10" />
                <line x1="270" y1="46" x2="270" y2="194" stroke="oklch(80% 0.03 80 / 0.8)" stroke-width="10" />
                <line x1="76" y1="120" x2="464" y2="120" stroke="oklch(80% 0.03 80 / 0.6)" stroke-width="8" />
                {#each Array(9) as _, i}
                  <circle cx={92 + i * 45} cy="46" r="3" fill="oklch(92% 0.02 80)" />
                  <circle cx={92 + i * 45} cy="194" r="3" fill="oklch(92% 0.02 80)" />
                {/each}
                <g stroke="oklch(92% 0.02 80 / {0.2 + selected.bench.craquelure / 130})" stroke-width="1" fill="none">
                  <path d="M110 60 l16 40 -10 34 18 40" />
                  <path d="M210 60 l-12 44 16 30 -8 40" />
                  <path d="M330 60 l14 38 -16 36 12 40" />
                  <path d="M420 60 l-10 42 14 32 -8 40" />
                </g>
                <text x="60" y="230" font-size="11" class="dim">X-ray · 18 kV · 4 mA · stretcher + tack map</text>
                <text x="500" y="60" font-size="11">Tack count 18</text>
                <text x="500" y="82" font-size="11">Bar warp {100 - selected.bench.tension}%</text>
                <text x="500" y="104" font-size="11">Weave density 14/cm</text>
              </g>
            {/if}
          </svg>
        {/key}
        <div class="chart-block" data-enter>
          <div class="chart-head">
            <h2>Environment stability <small>60 min · streaming</small></h2>
            <span class="key"><i class="rh"></i>RH %</span>
            <span class="key"><i class="lx"></i>Lux</span>
          </div>
          <div class="chart" {@attach chartHost}></div>
        </div>
      </section>
    {/if}

    {#if wide || tab === 'dossier'}
      <aside class="dossier" aria-label="Provenance and sign-off">
        <h2>Provenance</h2>
        <ol class="timeline">
          {#each selected.provenance as entry}
            <li><b>{entry.year}</b><span>{entry.event}</span></li>
          {/each}
        </ol>
        <h2>Condition telemetry</h2>
        <div class="sliders">
          <label><span>Varnish</span><input type="range" min="0" max="100" bind:value={selected.bench.varnish} /><output>{selected.bench.varnish}</output></label>
          <label><span>Craquelure</span><input type="range" min="0" max="100" bind:value={selected.bench.craquelure} /><output>{selected.bench.craquelure}</output></label>
          <label><span>Support</span><input type="range" min="0" max="100" bind:value={selected.bench.support} /><output>{selected.bench.support}</output></label>
          <label><span>Tension</span><input type="range" min="0" max="100" bind:value={selected.bench.tension} /><output>{selected.bench.tension}</output></label>
        </div>
        <h2>Treatment sign-off</h2>
        <form class="signoff" onsubmit={(e) => { e.preventDefault(); submit(); }}>
          <label>
            <span>Conservator</span>
            <input type="text" bind:value={form.conservator} placeholder="Full name" />
            {#if errors.conservator}<em>{errors.conservator[0]}</em>{/if}
          </label>
          <label>
            <span>Treatment code</span>
            <select bind:value={form.code}>
              <option>CONS-01 · Consolidation</option>
              <option>CONS-02 · Varnish reduction</option>
              <option>CONS-03 · Structural repair</option>
            </select>
          </label>
          <label>
            <span>Method notes</span>
            <textarea rows="2" bind:value={form.notes} placeholder="Solvent, concentration, dwell…"></textarea>
            {#if errors.notes}<em>{errors.notes[0]}</em>{/if}
          </label>
          <button type="submit" disabled={signed}>{signed ? 'Signed ✓' : 'Validate & sign'}</button>
        </form>
        <ul class="audit">
          {#each audit as line}
            <li>{line}</li>
          {/each}
        </ul>
      </aside>
    {/if}
  </div>

  <dl class="strip" aria-label="Gallery environment">
    <div><dt>Light</dt><dd>{lux} lx</dd></div>
    <div><dt>RH</dt><dd>{rh}%</dd></div>
    <div><dt>Temp</dt><dd>{temp.toFixed(1)}°C</dd></div>
    <div><dt>Setpoint dev</dt><dd>±{deviation}</dd></div>
    <div class="hide-m"><dt>UV</dt><dd>filtered &lt; 10 µW/lm</dd></div>
    <div class="hide-m"><dt>Treatment</dt><dd>{signed ? 'approved' : 'pending council'}</dd></div>
  </dl>

  <nav class="tabs" aria-label="Studio views">
    <button type="button" class:active={tab === 'index'} onclick={() => (tab = 'index')}>Index</button>
    <button type="button" class:active={tab === 'studio'} onclick={() => (tab = 'studio')}>Studio</button>
    <button type="button" class:active={tab === 'dossier'} onclick={() => (tab = 'dossier')}>Dossier</button>
  </nav>
</main>

<style>
  .hall {
    --alabaster: oklch(96% 0.012 85);
    --panel: oklch(98.5% 0.008 85);
    --stone: oklch(91% 0.016 80);
    --umber: oklch(32% 0.035 60);
    --soft: oklch(52% 0.03 65);
    --gilt: oklch(64% 0.1 78);
    --hair: oklch(32% 0.035 60 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto auto;
    grid-template-areas: 'top' 'body' 'strip' 'tabs';
    overflow-x: clip;
    background: var(--alabaster);
    color: var(--umber);
    font: 400 clamp(0.78rem, 0.85vw, 0.9rem) / 1.5 Georgia, 'Times New Roman', serif;
    font-variant-numeric: tabular-nums;
  }
  .top { grid-area: top; display: flex; flex-wrap: wrap; gap: 0.3rem 1.6rem; align-items: baseline; justify-content: space-between; padding: 0.7rem 1.1rem; border-bottom: 1px solid var(--hair); background: var(--panel); }
  .brand strong { font-size: clamp(1.2rem, 1.8vw, 1.6rem); font-weight: 400; letter-spacing: 0.04em; }
  .brand small { display: block; font: 500 0.56rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--soft); }
  .object-line { text-align: right; font-size: 0.76rem; color: var(--soft); }
  .object-line b { color: var(--gilt); font: 600 0.72rem ui-monospace, monospace; letter-spacing: 0.12em; margin-right: 0.5rem; }
  .body { grid-area: body; min-height: 0; display: grid; grid-template-columns: 1fr; }
  h2 { margin: 0 0 0.6rem; font: 600 0.62rem ui-monospace, monospace; letter-spacing: 0.24em; text-transform: uppercase; color: var(--soft); }
  .index { display: flex; flex-direction: column; min-height: 0; gap: 0.6rem; padding: 0.9rem 0.8rem; border-right: 1px solid var(--hair); background: var(--stone); overflow-y: auto; }
  .index input { min-height: 44px; border: 1px solid var(--hair); background: var(--panel); padding: 0 0.7rem; font: inherit; color: inherit; }
  .rows { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.45rem; }
  .row { position: relative; display: grid; gap: 0.1rem; width: 100%; min-height: 76px; text-align: left; background: var(--panel); border: 1px solid var(--hair); padding: 0.5rem 0.7rem; font: inherit; color: inherit; cursor: pointer; }
  .row.open { border-color: var(--gilt); box-shadow: inset 3px 0 0 var(--gilt); }
  .row .acc { font: 600 0.6rem ui-monospace, monospace; letter-spacing: 0.16em; color: var(--soft); }
  .row .t { font-style: italic; font-size: 0.95rem; }
  .row .by { font-size: 0.68rem; color: var(--soft); }
  .grade { position: absolute; top: 0.5rem; right: 0.6rem; font: 600 0.52rem ui-monospace, monospace; letter-spacing: 0.14em; text-transform: uppercase; padding: 0.16rem 0.45rem; border-radius: 999px; border: 1px solid currentColor; }
  .grade.stable { color: oklch(52% 0.09 150); }
  .grade.watch { color: oklch(58% 0.11 78); }
  .grade.urgent { color: oklch(52% 0.16 30); }
  .index-foot { margin-top: auto; padding-top: 0.8rem; border-top: 1px solid var(--hair); }
  .index-foot h3 { margin: 0 0 0.4rem; font: 600 0.6rem ui-monospace, monospace; letter-spacing: 0.22em; text-transform: uppercase; color: var(--soft); }
  .index-foot dl { margin: 0; display: grid; gap: 0.3rem; }
  .index-foot dl div { display: flex; justify-content: space-between; gap: 0.6rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .index-foot dt { font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--soft); }
  .index-foot dd { margin: 0; font-size: 0.7rem; }
  .studio { display: flex; flex-direction: column; min-height: 0; min-width: 0; gap: 0.7rem; padding: 0.9rem 1.1rem; overflow-y: auto; }
  .bench-head { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; align-items: flex-end; justify-content: space-between; }
  h1 { margin: 0; font-weight: 400; font-style: italic; font-size: clamp(1.15rem, 1.7vw, 1.5rem); }
  h1 small { display: block; font: 500 0.6rem ui-monospace, monospace; font-style: normal; letter-spacing: 0.2em; text-transform: uppercase; color: var(--soft); margin-top: 0.25rem; }
  .modes { display: flex; border: 1px solid var(--hair); }
  .modes button { min-height: 44px; padding: 0 0.9rem; border: 0; background: var(--panel); font: 600 0.64rem ui-monospace, monospace; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft); cursor: pointer; }
  .modes button.active { background: var(--umber); color: var(--alabaster); }
  .schema { width: 100%; height: auto; background: var(--panel); border: 1px solid var(--hair); }
  .schema .labels text, .schema text { fill: var(--umber); font-family: ui-monospace, monospace; }
  .schema .labels line { stroke: var(--soft); stroke-width: 0.8; }
  .schema .dim { fill: var(--soft); }
  .schema .draw { animation: draw 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
  @keyframes draw { from { opacity: 0.2; } }
  .chart-block { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 0.4rem; }
  .chart-head { display: flex; align-items: baseline; gap: 0.9rem; }
  .chart-head h2 { margin: 0; }
  .chart-head h2 small { letter-spacing: 0.14em; }
  .key { display: inline-flex; align-items: center; gap: 0.35rem; font: 500 0.62rem ui-monospace, monospace; color: var(--soft); }
  .key i { width: 14px; height: 2px; }
  .key .rh { background: #4f8f7b; }
  .key .lx { background: #c08a3e; }
  .chart { flex: 1; min-height: 170px; border: 1px solid var(--hair); background: #fbf8f1; }
  .dossier { display: flex; flex-direction: column; min-height: 0; gap: 0.55rem; padding: 0.9rem; border-left: 1px solid var(--hair); background: var(--stone); overflow-y: auto; }
  .timeline { list-style: none; margin: 0 0 0.4rem; padding: 0 0 0 0.9rem; border-left: 1px solid var(--hair); display: grid; gap: 0.55rem; }
  .timeline li { position: relative; display: grid; gap: 0.05rem; }
  .timeline li::before { content: ''; position: absolute; left: calc(-0.9rem - 3px); top: 0.4rem; width: 5px; height: 5px; border-radius: 50%; background: var(--gilt); }
  .timeline b { font-style: italic; font-weight: 400; color: var(--gilt); font-size: 0.82rem; }
  .timeline span { font-size: 0.74rem; }
  .sliders { display: grid; gap: 0.3rem; margin-bottom: 0.4rem; }
  .sliders label { display: grid; grid-template-columns: 5.4rem 1fr 2.4rem; gap: 0.5rem; align-items: center; font: 500 0.64rem ui-monospace, monospace; letter-spacing: 0.1em; text-transform: uppercase; color: var(--soft); }
  .sliders input { width: 100%; min-height: 44px; accent-color: var(--gilt); }
  .sliders output { text-align: right; color: var(--umber); }
  .signoff { display: grid; gap: 0.45rem; }
  .signoff label { display: grid; gap: 0.2rem; font: 500 0.6rem ui-monospace, monospace; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft); }
  .signoff input, .signoff select, .signoff textarea { min-height: 44px; border: 1px solid var(--hair); background: var(--panel); padding: 0.4rem 0.6rem; font: 400 0.8rem Georgia, serif; color: var(--umber); }
  .signoff textarea { resize: vertical; }
  .signoff em { font: 400 0.66rem Georgia, serif; font-style: italic; color: oklch(52% 0.16 30); text-transform: none; letter-spacing: 0; }
  .signoff button { min-height: 48px; border: 0; background: var(--umber); color: var(--alabaster); font: 600 0.68rem ui-monospace, monospace; letter-spacing: 0.2em; text-transform: uppercase; cursor: pointer; }
  .signoff button:disabled { background: var(--gilt); cursor: default; }
  .audit { list-style: none; margin: 0.4rem 0 0; padding: 0.6rem 0 0; border-top: 1px solid var(--hair); display: grid; gap: 0.3rem; font: 400 0.64rem ui-monospace, monospace; color: var(--soft); }
  .strip { grid-area: strip; margin: 0; display: grid; grid-template-columns: repeat(4, auto); gap: 0.3rem 1.4rem; justify-content: space-between; padding: 0.5rem 1.1rem; border-top: 1px solid var(--hair); background: var(--panel); }
  .strip dt { font: 500 0.54rem ui-monospace, monospace; letter-spacing: 0.2em; text-transform: uppercase; color: var(--soft); }
  .strip dd { margin: 0; font-weight: 600; font-size: 0.92rem; }
  .strip .hide-m { display: none; }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); background: var(--panel); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: none; font: 600 0.66rem ui-monospace, monospace; letter-spacing: 0.22em; text-transform: uppercase; color: var(--soft); cursor: pointer; }
  .tabs button.active { color: var(--umber); box-shadow: inset 0 2px 0 var(--gilt); }
  @media (min-width: 768px) {
    .strip { grid-template-columns: repeat(6, auto); }
    .strip .hide-m { display: block; }
  }
  @media (min-width: 1200px) {
    .hall { grid-template-rows: auto 1fr auto; grid-template-areas: 'top' 'body' 'strip'; }
    .tabs { display: none; }
    .body { grid-template-columns: 280px minmax(0, 1fr) 340px; }
  }
  @media (hover: hover) and (pointer: fine) {
    .row:hover { border-color: var(--gilt); }
    .modes button:hover:not(.active) { color: var(--umber); }
    .signoff button:hover:not(:disabled) { background: oklch(42% 0.045 60); }
    .tabs button:hover:not(.active) { color: var(--gilt); }
  }
  @media (prefers-reduced-motion: reduce) {
    .schema .draw { animation: none; }
  }
</style>
