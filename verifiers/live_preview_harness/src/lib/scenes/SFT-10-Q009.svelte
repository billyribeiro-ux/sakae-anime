<script lang="ts">
  import gsap from 'gsap';
  import { Draggable } from 'gsap/Draggable';
  import { createChart, AreaSeries, ColorType, type UTCTimestamp } from 'lightweight-charts';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Draggable);

  type Node = { id: string; name: string; rate: number; bypassed: boolean };
  type Alert = { id: number; sev: 'crit' | 'warn' | 'info'; text: string };
  const BASE_X = [0.02, 0.22, 0.42, 0.62, 0.82];
  const BASE_Y = [0.06, 0.24, 0.42, 0.6, 0.78];

  let nodes = $state<Node[]>([
    { id: 'ingest', name: 'INGEST', rate: 412, bypassed: false },
    { id: 'calibrate', name: 'CALIBRATE', rate: 396, bypassed: false },
    { id: 'task', name: 'TASK', rate: 188, bypassed: false },
    { id: 'downlink', name: 'DOWNLINK', rate: 366, bypassed: false },
    { id: 'archive', name: 'ARCHIVE', rate: 341, bypassed: false }
  ]);
  let offs = $state(BASE_X.map(() => ({ x: 0, y: 0 })));
  let sats = $state([
    { name: 'APG-1 · KIRUNA', alt: 512, batt: 87, signal: 4, phase: 120 },
    { name: 'APG-2 · SVALBARD', alt: 548, batt: 73, signal: 3, phase: 410 },
    { name: 'APG-3 · TROLL', alt: 601, batt: 91, signal: 4, phase: 660 },
    { name: 'APG-4 · FAIRBANKS', alt: 489, batt: 58, signal: 2, phase: 820 }
  ]);
  let health = $state([
    { sys: 'ADCS', unit: '° err', val: 0.02, dec: 2 },
    { sys: 'EPS', unit: 'V bus', val: 28.4, dec: 1 },
    { sys: 'Thermal', unit: '°C', val: 19.8, dec: 1 },
    { sys: 'Comms', unit: 'dBm', val: -92.4, dec: 1 },
    { sys: 'Payload', unit: '% duty', val: 87, dec: 0 },
    { sys: 'OBC', unit: '% cpu', val: 41, dec: 0 },
    { sys: 'GNSS', unit: 'm fix', val: 1.8, dec: 1 },
    { sys: 'Wheel', unit: 'rpm', val: 2140, dec: 0 }
  ]);
  let alerts = $state<Alert[]>([
    { id: 1, sev: 'warn', text: 'APG-4 battery 58% — eclipse season margin' },
    { id: 2, sev: 'info', text: 'KIRUNA pass 4412 acquired · S-band lock' }
  ]);
  let running = $state(true);
  let selectedId = $state('ingest');
  let tab = $state<'pipeline' | 'telemetry' | 'fleet'>('pipeline');
  let wide = $state(typeof window !== 'undefined' && matchMedia('(min-width: 1200px)').matches);
  let met = $state(3661);
  let downlink = $state(366);
  let tickCount = 0;
  let alertSeq = 3;
  let canvasEl!: HTMLDivElement;
  let canvasSize = $state({ w: 0, h: 0 });
  let paletteOpen = $state(false);
  let query = $state('');
  let cursor = $state(0);
  const timers = new Map<number, number>();
  const meta = new Map<number, { left: number; at: number }>();

  const selected = $derived(nodes.find((n) => n.id === selectedId) ?? nodes[0]);
  const clock = $derived(`T+ ${String(Math.floor(met / 3600)).padStart(2, '0')}:${String(Math.floor((met % 3600) / 60)).padStart(2, '0')}:${String(met % 60).padStart(2, '0')}`);
  const anchors = $derived(
    nodes.map((_, i) => {
      const bw = wide ? canvasSize.w * 0.16 : canvasSize.w * 0.84;
      const bx = (wide ? BASE_X[i] : 0.08) * canvasSize.w;
      const by = (wide ? 0.3 : BASE_Y[i]) * canvasSize.h;
      return { x: bx + offs[i].x + bw / 2, y: by + offs[i].y + 34 };
    })
  );
  const paths = $derived(
    anchors.slice(0, -1).map((a, i) => {
      const b = anchors[i + 1];
      const dx = (b.x - a.x) * 0.45;
      return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
    })
  );
  const commands = [
    { label: 'Select INGEST node', hint: 'pipeline', run: () => { selectedId = 'ingest'; tab = 'pipeline'; } },
    { label: 'Select DOWNLINK node', hint: 'pipeline', run: () => { selectedId = 'downlink'; tab = 'pipeline'; } },
    { label: 'Toggle pipeline run / hold', hint: 'ops', run: () => (running = !running) },
    { label: 'Bypass selected stage', hint: 'ops', run: () => (selected.bypassed = !selected.bypassed) },
    { label: 'Reset node layout', hint: 'pipeline', run: resetLayout },
    { label: 'View: telemetry split', hint: 'nav', run: () => (tab = 'telemetry') },
    { label: 'View: fleet rail', hint: 'nav', run: () => (tab = 'fleet') },
    { label: 'Reset mission clock', hint: 'ops', run: () => (met = 0) }
  ];
  const filtered = $derived(commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase())));

  function resetLayout() {
    if (canvasEl) gsap.set(canvasEl.querySelectorAll('[data-node]'), { x: 0, y: 0 });
    offs = BASE_X.map(() => ({ x: 0, y: 0 }));
  }
  function dismiss(id: number) {
    alerts = alerts.filter((a) => a.id !== id);
    const t = timers.get(id);
    if (t) window.clearTimeout(t);
    timers.delete(id);
    meta.delete(id);
  }
  function schedule(id: number, ms: number) {
    timers.set(id, window.setTimeout(() => dismiss(id), ms));
  }
  function pushAlert(sev: Alert['sev'], text: string) {
    const id = alertSeq++;
    alerts = [...alerts, { id, sev, text }].slice(-4);
    meta.set(id, { left: 6500, at: Date.now() });
    schedule(id, 6500);
  }
  function pause(id: number) {
    const t = timers.get(id);
    if (t) window.clearTimeout(t);
    timers.delete(id);
    const m = meta.get(id);
    if (m) m.left = Math.max(600, m.left - (Date.now() - m.at));
  }
  function resume(id: number) {
    const m = meta.get(id);
    if (!m || timers.has(id)) return;
    m.at = Date.now();
    schedule(id, m.left);
  }
  function passClock(phase: number) {
    const s = (met + phase) % 900;
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  function healthStatus(sys: string, val: number) {
    if (sys === 'Comms') return val < -95 ? 'watch' : 'nominal';
    if (sys === 'EPS') return val < 27 ? 'watch' : 'nominal';
    return 'nominal';
  }
  function tickOps() {
    met += 1;
    tickCount += 1;
    downlink = Math.min(440, Math.max(280, downlink + Math.round(Math.random() * 14 - 7)));
    if (running) for (const n of nodes) if (!n.bypassed) n.rate = Math.min(460, Math.max(120, n.rate + Math.round(Math.random() * 10 - 5)));
    for (const h of health) {
      const step = h.dec === 2 ? 0.004 : h.dec === 1 ? 0.12 : 1;
      h.val = Math.round((h.val + (Math.random() * step * 2 - step)) * 100) / 100;
    }
    if (tickCount % 7 === 0) {
      pushAlert(tickCount % 14 === 0 ? 'warn' : 'info', tickCount % 14 === 0 ? 'Comms margin dip · S-band rain fade at TROLL' : `Archive checksum verified · block ${4400 + tickCount}`);
    }
  }
  function closePalette() {
    paletteOpen = false;
    query = '';
    cursor = 0;
  }
  function execute(i: number) {
    const cmd = filtered[i];
    if (!cmd) return;
    cmd.run();
    closePalette();
  }
  function paletteKeys(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') { e.preventDefault(); cursor = Math.min(filtered.length - 1, cursor + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cursor = Math.max(0, cursor - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); execute(cursor); }
  }

  const focusInput: Attachment<HTMLInputElement> = (el) => el.focus();

  const nodeDrag = (i: number): Attachment<HTMLDivElement> => (el) => {
    const d = Draggable.create(el, {
      type: 'x,y',
      bounds: canvasEl,
      edgeResistance: 0.8,
      onDrag() { offs[i] = { x: this.x, y: this.y }; },
      onDragEnd() { offs[i] = { x: this.x, y: this.y }; }
    })[0];
    return () => d.kill();
  };

  const canvasMeasure: Attachment<HTMLDivElement> = (el) => {
    const ro = new ResizeObserver(() => { canvasSize = { w: el.clientWidth, h: el.clientHeight }; });
    ro.observe(el);
    return () => ro.disconnect();
  };

  const chartHost: Attachment<HTMLDivElement> = (el) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const chart = createChart(el, {
      autoSize: true,
      layout: { background: { type: ColorType.Solid, color: '#0d1420' }, textColor: '#7d8ba1', attributionLogo: false },
      grid: { vertLines: { color: 'rgba(125,139,161,0.07)' }, horzLines: { color: 'rgba(125,139,161,0.07)' } },
      rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.15, bottom: 0.15 } },
      timeScale: { borderVisible: false, timeVisible: true, secondsVisible: false },
      handleScroll: false, handleScale: false,
      crosshair: { horzLine: { visible: false }, vertLine: { visible: false } }
    });
    const series = chart.addSeries(AreaSeries, {
      lineColor: '#69d2e7', topColor: 'rgba(105,210,231,0.3)', bottomColor: 'rgba(105,210,231,0.02)',
      lineWidth: 2, priceLineVisible: false, lastValueVisible: false,
      priceFormat: { type: 'price', precision: 0, minMove: 1 }
    });
    let t = Math.floor(Date.now() / 60000) * 60 - 59 * 60;
    let v = 360;
    const data = Array.from({ length: 60 }, () => {
      v = Math.min(440, Math.max(280, v + (Math.random() * 16 - 8)));
      const p = { time: t as UTCTimestamp, value: Math.round(v) };
      t += 60;
      return p;
    });
    series.setData(data);
    chart.timeScale().fitContent();
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => {
      v = Math.min(440, Math.max(280, v + (Math.random() * 16 - 8)));
      series.update({ time: t as UTCTimestamp, value: Math.round(v) });
      t += 60;
    }, 1000);
    return () => { window.clearInterval(timer); chart.remove(); };
  };

  const ops: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const mq = matchMedia('(min-width: 1200px)');
    wide = mq.matches;
    mq.addEventListener('change', (e) => (wide = e.matches), { signal: events.signal });
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 14, duration: 0.5, ease: 'power2.out', stagger: 0.04, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickOps, 1000);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); paletteOpen = !paletteOpen; query = ''; cursor = 0; }
      else if (e.key === 'Escape' && paletteOpen) closePalette();
    };
    window.addEventListener('keydown', onKey, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      for (const t of timers.values()) window.clearTimeout(t);
      timers.clear();
      meta.clear();
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="hud" {@attach ops}>
  <header class="top" data-enter>
    <div class="brand">
      <strong>APOGEE&nbsp;WORKS</strong>
      <small>MISSION OPS · DESK 02</small>
    </div>
    <dl class="kpis">
      <div><dt>MET</dt><dd class="green">{clock}</dd></div>
      <div><dt>Downlink</dt><dd>{downlink} Mb/s</dd></div>
      <div><dt>Pass</dt><dd>4412</dd></div>
      <div><dt>Alerts</dt><dd class="hot">{alerts.length}</dd></div>
    </dl>
    <button type="button" class="cmdk" onclick={() => { paletteOpen = true; query = ''; cursor = 0; }} aria-label="Open command palette">⌘K</button>
  </header>

  <div class="body">
    <div class="main">
      <section class="canvas-wrap" class:hide-m={tab !== 'pipeline'} aria-label="Ground pipeline builder">
        <div class="canvas-head" data-enter>
          <h1>Ground pipeline <small>{running ? 'RUNNING' : 'HELD'} · drag nodes to re-route · {selected.name} selected</small></h1>
          <div class="ops-row">
            <button type="button" onclick={() => (running = !running)}>{running ? 'Hold' : 'Run'}</button>
            <button type="button" onclick={() => (selected.bypassed = !selected.bypassed)}>{selected.bypassed ? 'Re-engage' : 'Bypass'}</button>
            <button type="button" onclick={resetLayout}>Reset layout</button>
          </div>
        </div>
        <div class="canvas" bind:this={canvasEl} {@attach canvasMeasure}>
          <svg class="wires" width={canvasSize.w} height={canvasSize.h} viewBox={`0 0 ${canvasSize.w} ${canvasSize.h}`} aria-hidden="true">
            {#each paths as d, i}
              <path class="wire" class:off={!running || nodes[i].bypassed || nodes[i + 1].bypassed} {d} />
              <circle class="pulse" class:off={!running || nodes[i].bypassed || nodes[i + 1].bypassed} r="3" style:offset-path={`path('${d}')`} />
            {/each}
          </svg>
          {#each nodes as node, i}
            <div class="node n{i}" data-node class:picked={selectedId === node.id} class:bypassed={node.bypassed} {@attach nodeDrag(i)} onclick={() => (selectedId = node.id)}>
              <span class="idx">{String(i + 1).padStart(2, '0')}</span>
              <b>{node.name}</b>
              <span class="chip">{node.bypassed ? 'BYPASS' : running ? 'RUN' : 'HOLD'}</span>
              <i>{node.bypassed ? '—' : node.rate} Mb/s</i>
            </div>
          {/each}
          <div class="canvas-top">S-BAND 2.245 GHz · X-BAND 8.42 GHz · LOCK 3/3</div>
          <div class="canvas-foot">
            <span>KIRUNA · lock · el 34°</span>
            <span>SVALBARD · lock · el 61°</span>
            <span>TROLL · standby · el 12°</span>
          </div>
        </div>
      </section>

      <div class="split" class:hide-m={tab !== 'telemetry'}>
        <section class="chartpane" aria-label="S-band downlink throughput">
          <h2 data-enter>S-band downlink <small>Mb/s · 60 min</small></h2>
          <div class="chart" {@attach chartHost}></div>
        </section>
        <section class="health" aria-label="Spacecraft health telemetry">
          <h2 data-enter>Spacecraft health <small>APG-1 · live</small></h2>
          <table>
            <thead><tr><th>Sys</th><th>Value</th><th>State</th></tr></thead>
            <tbody>
              {#each health as row}
                <tr>
                  <td>{row.sys}</td>
                  <td class="num">{row.val.toFixed(row.dec)} <span>{row.unit}</span></td>
                  <td><span class="chip {healthStatus(row.sys, row.val)}">{healthStatus(row.sys, row.val)}</span></td>
                </tr>
              {/each}
            </tbody>
          </table>
          <div class="tc">
            <h2>Last telecommands</h2>
            <div><span>TC-2211 · wheel bias trim</span><b>00:41:12</b></div>
            <div><span>TC-2212 · payload duty 88%</span><b>00:36:48</b></div>
            <div><span>TC-2213 · heater setpoint +0.4</span><b>00:22:05</b></div>
          </div>
          <footer class="health-foot"><span>Bus margin +1.4 V</span><span>Eclipse in 00:12</span></footer>
        </section>
      </div>
    </div>

    <aside class="fleet" class:hide-m={tab !== 'fleet'} aria-label="Fleet status and alerts">
      <h2 data-enter>Fleet <small>4 birds · LEO</small></h2>
      <ul class="birds">
        {#each sats as sat (sat.name)}
          <li data-enter>
            <b>{sat.name}</b>
            <span class="nums">{sat.alt} km · next pass {passClock(sat.phase)}</span>
            <span class="batt"><i style:transform={`scaleX(${sat.batt / 100})`}></i></span>
            <span class="row2">
              <span class="nums">{sat.batt}% batt</span>
              <span class="bars" aria-label="Signal {sat.signal} of 4">
                {#each [0, 1, 2, 3] as n}
                  <i class="bar" class:on={n < sat.signal}></i>
                {/each}
              </span>
            </span>
          </li>
        {/each}
      </ul>
      <h2>Ground stations</h2>
      <div class="stations">
        <div><b>KIRUNA</b><span>lock · el 34°</span></div>
        <div><b>SVALBARD</b><span>lock · el 61°</span></div>
        <div><b>TROLL</b><span class="standby">standby · el 12°</span></div>
      </div>
      <h2>Pass schedule</h2>
      <div class="stations passes">
        <div><b>4413 · KIRUNA</b><span>in 00:14</span></div>
        <div><b>4414 · SVALBARD</b><span>in 00:31</span></div>
        <div><b>4415 · TROLL</b><span>in 00:52</span></div>
      </div>
      <div class="alerts" role="status" aria-live="polite">
        <h2>Alerts <small>hover to hold</small></h2>
        {#each alerts as alert (alert.id)}
          <div class="toast {alert.sev}" onpointerenter={() => pause(alert.id)} onpointerleave={() => resume(alert.id)}>
            <b>{alert.sev.toUpperCase()}</b>
            <span>{alert.text}</span>
          </div>
        {/each}
      </div>
    </aside>
  </div>

  <nav class="tabs" aria-label="Ops views">
    <button type="button" class:active={tab === 'pipeline'} onclick={() => (tab = 'pipeline')}>Pipeline</button>
    <button type="button" class:active={tab === 'telemetry'} onclick={() => (tab = 'telemetry')}>Telemetry</button>
    <button type="button" class:active={tab === 'fleet'} onclick={() => (tab = 'fleet')}>Fleet</button>
  </nav>

  {#if paletteOpen}
    <div class="scrim" onclick={closePalette} aria-hidden="true"></div>
    <div class="palette" role="dialog" aria-modal="true" aria-label="Command palette">
      <input {@attach focusInput} type="text" bind:value={query} onkeydown={paletteKeys} oninput={() => (cursor = 0)} placeholder="Type a command…" aria-label="Command search" autocomplete="off" />
      <ul role="listbox" aria-label="Commands">
        {#each filtered as cmd, i (cmd.label)}
          <li role="option" aria-selected={i === cursor}>
            <button type="button" class:cursor={i === cursor} onclick={() => execute(i)}><span>{cmd.label}</span><em>{cmd.hint}</em></button>
          </li>
        {/each}
      </ul>
      {#if filtered.length === 0}<p class="empty">No matching command.</p>{/if}
      <footer>↑↓ navigate · ↵ run · esc close</footer>
    </div>
  {/if}
</main>

<style>
  .hud {
    --vacuum: oklch(15% 0.03 250);
    --panel: oklch(20% 0.035 250);
    --cyan: oklch(80% 0.11 205);
    --green: oklch(76% 0.14 150);
    --amber: oklch(78% 0.13 80);
    --red: oklch(64% 0.19 25);
    --dim: oklch(64% 0.03 230);
    --hair: oklch(80% 0.11 205 / 0.2);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    grid-template-areas: 'top' 'body' 'tabs';
    overflow-x: clip;
    background:
      repeating-linear-gradient(0deg, transparent 0 39px, oklch(80% 0.11 205 / 0.04) 39px 40px),
      repeating-linear-gradient(90deg, transparent 0 39px, oklch(80% 0.11 205 / 0.04) 39px 40px),
      var(--vacuum);
    color: var(--cyan);
    font: 400 clamp(0.72rem, 0.8vw, 0.86rem) / 1.4 ui-monospace, monospace;
    font-variant-numeric: tabular-nums;
  }
  .top { grid-area: top; display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.2rem; padding: 0.6rem 0.9rem; border-bottom: 1px solid var(--hair); }
  .brand strong { font-size: clamp(0.95rem, 1.5vw, 1.3rem); letter-spacing: 0.14em; }
  .brand small { display: block; font-size: 0.52rem; letter-spacing: 0.3em; color: var(--dim); }
  .kpis { display: flex; flex-wrap: wrap; gap: 0.4rem 1.2rem; margin: 0 0 0 auto; }
  .kpis dt { font-size: 0.5rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--dim); }
  .kpis dd { margin: 0; font-weight: 600; font-size: 0.95rem; }
  .kpis dd.green { color: var(--green); }
  .kpis dd.hot { color: var(--amber); }
  .cmdk { min-width: 48px; min-height: 48px; border: 1px solid var(--hair); background: var(--panel); color: var(--cyan); font: inherit; cursor: pointer; }
  .body { grid-area: body; min-height: 0; display: grid; grid-template-columns: 1fr; }
  .main { display: flex; flex-direction: column; min-height: 0; min-width: 0; gap: 0.8rem; padding: 0.8rem; }
  h1, h2 { margin: 0; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; font-size: clamp(0.85rem, 1.2vw, 1.05rem); }
  h1 small, h2 small { display: block; font-size: 0.56rem; color: var(--dim); letter-spacing: 0.18em; margin-top: 0.2rem; }
  h2 { font-size: 0.72rem; margin-bottom: 0.5rem; }
  .canvas-wrap { display: flex; flex-direction: column; flex: 1; min-height: 0; }
  .canvas-head { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; align-items: flex-end; justify-content: space-between; margin-bottom: 0.6rem; }
  .ops-row { display: flex; gap: 0.4rem; }
  .ops-row button { min-height: 44px; padding: 0 0.8rem; border: 1px solid var(--hair); background: none; color: var(--cyan); font: inherit; font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; }
  .canvas { position: relative; flex: 1; min-height: 400px; border: 1px solid var(--hair); background: oklch(18% 0.03 250 / 0.6); overflow: hidden; }
  .canvas-top { position: absolute; top: 7px; left: 24px; font-size: 0.54rem; letter-spacing: 0.18em; color: var(--dim); }
  .canvas-foot { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.3rem 0.8rem; padding: 0.4rem 0.7rem; border-top: 1px solid var(--hair); background: oklch(16% 0.03 250 / 0.85); font-size: 0.56rem; letter-spacing: 0.1em; color: var(--dim); }
  .canvas::before, .canvas::after { content: ''; position: absolute; width: 14px; height: 14px; border: 1px solid var(--cyan); z-index: 2; }
  .canvas::before { top: 4px; left: 4px; border-right: 0; border-bottom: 0; }
  .canvas::after { bottom: 4px; right: 4px; border-left: 0; border-top: 0; }
  .wires { position: absolute; inset: 0; }
  .wire { fill: none; stroke: var(--green); stroke-width: 1.5; stroke-dasharray: 4 4; animation: stream 1s linear infinite; }
  .wire.off { animation-play-state: paused; opacity: 0.25; }
  @keyframes stream { to { stroke-dashoffset: -8; } }
  .pulse { fill: var(--cyan); offset-rotate: 0deg; animation: travel 2.2s linear infinite; }
  .pulse.off { animation-play-state: paused; opacity: 0.2; }
  @keyframes travel { from { offset-distance: 0%; } to { offset-distance: 100%; } }
  .node { position: absolute; left: 8%; width: 84%; min-height: 68px; display: grid; grid-template-columns: auto 1fr auto; grid-template-rows: auto auto; gap: 0.1rem 0.6rem; align-items: center; background: var(--panel); border: 1px solid var(--hair); padding: 0.45rem 0.7rem; cursor: grab; touch-action: none; }
  .node:active { cursor: grabbing; }
  .node .idx { grid-row: 1 / 3; color: var(--dim); font-size: 0.85rem; }
  .node b { letter-spacing: 0.16em; font-weight: 500; font-size: 0.78rem; }
  .node .chip { font-size: 0.52rem; letter-spacing: 0.16em; color: var(--green); border: 1px solid currentColor; padding: 0.12rem 0.4rem; }
  .node i { grid-column: 2 / 4; font-style: normal; font-size: 0.62rem; color: var(--dim); }
  .node.picked { border-color: var(--cyan); box-shadow: 0 0 16px oklch(80% 0.11 205 / 0.25); }
  .node.bypassed { opacity: 0.55; }
  .node.bypassed .chip { color: var(--amber); }
  .n0 { top: 6%; } .n1 { top: 24%; } .n2 { top: 42%; } .n3 { top: 60%; } .n4 { top: 78%; }
  .split { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr; gap: 0.8rem; }
  .chartpane, .health { display: flex; flex-direction: column; min-height: 0; border: 1px solid var(--hair); background: oklch(18% 0.03 250 / 0.5); padding: 0.7rem; }
  .chart { flex: 1; min-height: 150px; }
  .health table { width: 100%; border-collapse: collapse; font-size: 0.7rem; }
  .health th { text-align: left; font-size: 0.52rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--dim); border-bottom: 1px solid var(--hair); padding: 0.3rem 0.4rem; }
  .health td { border-bottom: 1px solid oklch(80% 0.11 205 / 0.1); padding: 0.42rem 0.4rem; }
  .health .num { color: var(--cyan); }
  .health .num span { color: var(--dim); font-size: 0.58rem; }
  .chip.nominal { color: var(--green); }
  .chip.watch { color: var(--amber); }
  .health .chip { font-size: 0.52rem; letter-spacing: 0.14em; text-transform: uppercase; border: 1px solid currentColor; padding: 0.12rem 0.4rem; }
  .tc { margin-top: 0.7rem; display: grid; gap: 0.3rem; }
  .tc h2 { margin: 0; }
  .tc div { display: flex; justify-content: space-between; gap: 0.6rem; border-bottom: 1px solid oklch(80% 0.11 205 / 0.1); padding-bottom: 0.25rem; font-size: 0.62rem; color: var(--dim); }
  .tc b { color: var(--cyan); font-weight: 400; }
  .health-foot { margin-top: auto; display: flex; justify-content: space-between; gap: 0.8rem; padding-top: 0.5rem; border-top: 1px solid var(--hair); font-size: 0.58rem; letter-spacing: 0.12em; color: var(--dim); }
  .stations { display: grid; gap: 0.35rem; }
  .stations div { display: flex; justify-content: space-between; gap: 0.6rem; border: 1px solid var(--hair); background: var(--panel); padding: 0.4rem 0.6rem; font-size: 0.62rem; }
  .stations b { font-weight: 500; letter-spacing: 0.12em; }
  .stations span { color: var(--green); }
  .stations span.standby { color: var(--amber); }
  .fleet { display: flex; flex-direction: column; min-height: 0; gap: 0.6rem; padding: 0.8rem; border-left: 1px solid var(--hair); overflow-y: auto; }
  .birds { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.5rem; }
  .birds li { display: grid; gap: 0.25rem; border: 1px solid var(--hair); background: var(--panel); padding: 0.55rem 0.7rem; }
  .birds b { font-weight: 500; letter-spacing: 0.1em; font-size: 0.72rem; }
  .nums { font-size: 0.6rem; color: var(--dim); }
  .batt { display: block; height: 3px; background: oklch(80% 0.11 205 / 0.15); }
  .batt > i { display: block; height: 100%; background: var(--green); transform-origin: left; }
  .row2 { display: flex; justify-content: space-between; align-items: flex-end; }
  .bars { display: flex; align-items: flex-end; gap: 3px; }
  .bar { width: 5px; background: oklch(80% 0.11 205 / 0.15); }
  .bar:nth-child(1) { height: 6px; } .bar:nth-child(2) { height: 10px; } .bar:nth-child(3) { height: 14px; } .bar:nth-child(4) { height: 18px; }
  .bar.on { background: var(--green); }
  .alerts { margin-top: auto; display: grid; gap: 0.45rem; }
  .alerts h2 { margin: 0; }
  .toast { border: 1px solid var(--hair); border-left-width: 3px; background: var(--panel); padding: 0.45rem 0.6rem; display: grid; gap: 0.1rem; animation: toastIn 0.3s cubic-bezier(0.2, 1.3, 0.4, 1) both; }
  .toast b { font-size: 0.56rem; letter-spacing: 0.2em; }
  .toast span { font-size: 0.62rem; color: var(--dim); }
  .toast.crit { border-left-color: var(--red); } .toast.crit b { color: var(--red); }
  .toast.warn { border-left-color: var(--amber); } .toast.warn b { color: var(--amber); }
  .toast.info { border-left-color: var(--cyan); } .toast.info b { color: var(--cyan); }
  @keyframes toastIn { from { opacity: 0.3; transform: translateY(10px); } }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: none; color: var(--dim); font: inherit; font-size: 0.66rem; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer; }
  .tabs button.active { color: var(--cyan); box-shadow: inset 0 2px 0 var(--cyan); }
  .hide-m { display: none; }
  .scrim { position: fixed; inset: 0; z-index: 40; background: oklch(10% 0.02 250 / 0.74); }
  .palette { position: fixed; z-index: 50; top: 12dvh; left: 50%; transform: translateX(-50%); width: min(560px, calc(100vw - 2rem)); background: var(--panel); border: 1px solid var(--cyan); box-shadow: 0 30px 70px oklch(8% 0.02 250 / 0.7); animation: pop 0.22s cubic-bezier(0.2, 1.2, 0.4, 1) both; }
  @keyframes pop { from { opacity: 0; transform: translateX(-50%) translateY(-10px); } }
  .palette input { width: 100%; min-height: 50px; background: none; border: 0; border-bottom: 1px solid var(--hair); color: var(--cyan); font: inherit; padding: 0 0.9rem; outline: none; }
  .palette input::placeholder { color: var(--dim); }
  .palette ul { list-style: none; margin: 0; padding: 0.3rem; max-height: 40dvh; overflow-y: auto; }
  .palette li button { display: flex; justify-content: space-between; gap: 0.8rem; width: 100%; min-height: 46px; background: none; border: 0; color: var(--cyan); font: inherit; padding: 0 0.7rem; cursor: pointer; text-align: left; }
  .palette li button.cursor { background: oklch(80% 0.11 205 / 0.14); box-shadow: inset 2px 0 0 var(--cyan); }
  .palette em { font-style: normal; font-size: 0.56rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dim); align-self: center; }
  .palette .empty { margin: 0; padding: 0.9rem; color: var(--dim); font-size: 0.7rem; }
  .palette footer { border-top: 1px solid var(--hair); padding: 0.5rem 0.9rem; font-size: 0.56rem; letter-spacing: 0.14em; color: var(--dim); }
  @media (min-width: 768px) {
    .split { grid-template-columns: 1fr 1fr; }
    .canvas { min-height: 300px; }
    .node { width: 16%; left: 2%; top: 30%; min-height: 76px; }
    .n0 { left: 2%; } .n1 { left: 22%; } .n2 { left: 42%; } .n3 { left: 62%; } .n4 { left: 82%; }
  }
  @media (min-width: 1200px) {
    .hud { grid-template-rows: auto 1fr; grid-template-areas: 'top' 'body'; }
    .tabs { display: none; }
    .body { grid-template-columns: minmax(0, 1fr) 300px; }
    .canvas-wrap.hide-m, .split.hide-m, .fleet.hide-m { display: flex; }
    .split.hide-m { display: grid; }
    .canvas-wrap { flex: none; }
    .canvas { flex: none; height: 250px; min-height: 0; }
  }
  @media (hover: hover) and (pointer: fine) {
    .node:hover { border-color: var(--cyan); }
    .ops-row button:hover, .cmdk:hover { background: oklch(80% 0.11 205 / 0.12); }
    .tabs button:hover:not(.active) { color: var(--cyan); }
    .palette li button:hover { background: oklch(80% 0.11 205 / 0.1); }
    .toast:hover { border-color: var(--cyan); }
  }
  @media (prefers-reduced-motion: reduce) {
    .wire, .pulse, .toast, .palette { animation: none; }
    .pulse { display: none; }
  }
</style>
