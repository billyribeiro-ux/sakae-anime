<script lang="ts">
  import gsap from 'gsap';
  import { Flip } from 'gsap/Flip';
  import { tick } from 'svelte';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Flip);

  const LANES = ['STAGED', 'LOADED', 'IN TRANSIT', 'DELIVERED'];
  const VERBS = ['DISPATCH →', 'DEPART →', 'ARRIVE →', 'POD ✓'];
  type Load = { id: string; code: string; route: string; tons: number; driver: string; lane: number; prog: number; seal: string };
  type Entry = { id: number; at: string; text: string; kind: 'move' | 'scan' };

  let loads = $state<Load[]>([
    { id: 'm01', code: 'GW-4471', route: 'YARD 9 → ROTTERDAM', tons: 26, driver: 'A. Okonkwo', lane: 0, prog: 0, seal: 'SL-88121' },
    { id: 'm02', code: 'GW-4472', route: 'YARD 9 → ANTWERP', tons: 21, driver: 'R. Voss', lane: 0, prog: 0, seal: 'SL-88122' },
    { id: 'm03', code: 'GW-4473', route: 'YARD 6 → HAMBURG', tons: 29, driver: 'M. Diallo', lane: 0, prog: 0, seal: 'SL-88123' },
    { id: 'm04', code: 'GW-4474', route: 'YARD 6 → BREMERHAVEN', tons: 24, driver: 'S. Brandt', lane: 0, prog: 0, seal: 'SL-88124' },
    { id: 'm05', code: 'GW-4468', route: 'YARD 3 → HAMBURG', tons: 29, driver: 'K. Janssen', lane: 1, prog: 0.2, seal: 'SL-88110' },
    { id: 'm06', code: 'GW-4469', route: 'YARD 3 → ZEEBRUGGE', tons: 18, driver: 'P. Nowak', lane: 1, prog: 0.35, seal: 'SL-88111' },
    { id: 'm07', code: 'GW-4470', route: 'YARD 4 → FELIXSTOWE', tons: 27, driver: 'T. Meyer', lane: 1, prog: 0.1, seal: 'SL-88112' },
    { id: 'm08', code: 'GW-4466', route: 'YARD 4 → LE HAVRE', tons: 22, driver: 'J. Costa', lane: 1, prog: 0.45, seal: 'SL-88113' },
    { id: 'm09', code: 'GW-4461', route: 'YARD 1 → FELIXSTOWE', tons: 24, driver: 'N. Haddad', lane: 2, prog: 0.62, seal: 'SL-88091' },
    { id: 'm10', code: 'GW-4463', route: 'YARD 1 → GDANSK', tons: 27, driver: 'O. Lind', lane: 2, prog: 0.48, seal: 'SL-88092' },
    { id: 'm11', code: 'GW-4464', route: 'YARD 2 → ROTTERDAM', tons: 25, driver: 'F. Braun', lane: 2, prog: 0.71, seal: 'SL-88093' },
    { id: 'm12', code: 'GW-4465', route: 'YARD 2 → ANTWERP', tons: 20, driver: 'L. Marx', lane: 2, prog: 0.33, seal: 'SL-88094' },
    { id: 'm13', code: 'GW-4455', route: 'YARD 2 → LE HAVRE', tons: 22, driver: 'T. Meyer', lane: 3, prog: 1, seal: 'SL-88071' },
    { id: 'm14', code: 'GW-4456', route: 'YARD 5 → GDANSK', tons: 28, driver: 'J. Costa', lane: 3, prog: 1, seal: 'SL-88072' },
    { id: 'm15', code: 'GW-4457', route: 'YARD 5 → HAMBURG', tons: 23, driver: 'N. Haddad', lane: 3, prog: 1, seal: 'SL-88073' },
    { id: 'm16', code: 'GW-4458', route: 'YARD 7 → BREMERHAVEN', tons: 26, driver: 'O. Lind', lane: 3, prog: 1, seal: 'SL-88074' }
  ]);
  let log = $state<Entry[]>([
    { id: 1, at: '22:02:41', text: 'GW-4455 POD signed · LE HAVRE', kind: 'move' },
    { id: 2, at: '21:58:03', text: 'Gate scan · GW-4463 chassis matched', kind: 'scan' },
    { id: 3, at: '21:47:03', text: 'GW-4463 departed YARD 1 → GDANSK', kind: 'move' },
    { id: 4, at: '21:36:18', text: 'GW-4464 loaded · CR-2 spreader locked', kind: 'move' },
    { id: 5, at: '21:24:52', text: 'Gate scan · GW-4471 seal verified', kind: 'scan' },
    { id: 6, at: '21:12:07', text: 'GW-4461 departed YARD 1 → FELIXSTOWE', kind: 'move' },
    { id: 7, at: '20:58:44', text: 'Reefer plug 34 engaged · YARD 6', kind: 'scan' },
    { id: 8, at: '20:41:29', text: 'GW-4456 POD signed · GDANSK', kind: 'move' },
    { id: 9, at: '20:27:15', text: 'Gate scan · GW-4469 chassis matched', kind: 'scan' }
  ]);
  let yard = $state<number[]>([72, 58, 81, 64, 47, 88, 69, 53, 76]);
  let tab = $state<'board' | 'log'>('board');
  let teu = $state(0);
  let moves = $state(34);
  let countdown = $state(754);
  let seq = 10;
  let ticks = 0;

  const occupancy = $derived(Math.round(yard.reduce((a, b) => a + b, 0) / yard.length));
  const clock = $derived(`${String(Math.floor(countdown / 60)).padStart(2, '0')}:${String(countdown % 60).padStart(2, '0')}`);
  const laneTons = (lane: number) => loads.filter((l) => l.lane === lane).reduce((n, l) => n + l.tons, 0);

  async function dispatch(load: Load) {
    if (load.lane >= 3) return;
    const state = Flip.getState('[data-box]');
    load.lane += 1;
    load.prog = load.lane === 2 ? 0.05 : load.lane === 3 ? 1 : load.prog;
    teu += 1;
    log = [
      { id: seq++, at: new Date().toLocaleTimeString('en-GB', { hour12: false }), text: `${load.code} ${LANES[load.lane].toLowerCase()} · ${load.route}`, kind: 'move' },
      ...log
    ].slice(0, 9);
    await tick();
    Flip.from(state, { duration: 0.32, ease: 'power4.inOut', targets: '[data-box]' });
  }
  function tickYard() {
    ticks += 1;
    countdown = countdown <= 0 ? 900 : countdown - 1;
    moves = Math.min(42, Math.max(26, moves + Math.round(Math.random() * 4 - 2)));
    for (const l of loads) if (l.lane === 2) l.prog = Math.min(1, l.prog + 0.012);
    yard = yard.map((y) => Math.min(96, Math.max(30, y + Math.round(Math.random() * 4 - 2))));
    if (ticks % 5 === 0) {
      log = [
        { id: seq++, at: new Date().toLocaleTimeString('en-GB', { hour12: false }), text: `Gate scan · ${loads[Math.floor(Math.random() * 16)].code} chassis matched`, kind: 'scan' },
        ...log
      ].slice(0, 9);
    }
  }

  const yard_: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) {
        teu = 1284;
        return;
      }
      const proxy = { t: 0 };
      gsap.to(proxy, { t: 1284, duration: 1.1, ease: 'power2.out', onUpdate: () => (teu = Math.round(proxy.t)) });
      gsap.from('[data-enter]', { y: 26, duration: 0.4, ease: 'power4.out', stagger: 0.035, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickYard, 1200);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'b') tab = 'board';
      if (e.key === 'l') tab = 'log';
    };
    window.addEventListener('keydown', onKey, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="desk" class:view-log={tab === 'log'} {@attach yard_}>
  <header class="kpis" data-enter>
    <div class="brand">
      <strong>GANTRY&nbsp;WEST</strong>
      <small>DISPATCH CONTROL · YARDS 1–9</small>
    </div>
    <dl>
      <div><dt>TEU moved</dt><dd>{teu.toLocaleString()}</dd></div>
      <div><dt>Crane moves/hr</dt><dd>{moves}</dd></div>
      <div><dt>On-time</dt><dd>97.4%</dd></div>
      <div><dt>Yard occ.</dt><dd>{occupancy}%</dd></div>
      <div><dt>Next vessel</dt><dd class="hot">{clock}</dd></div>
    </dl>
  </header>

  <div class="floor">
    <section class="lanes" aria-label="Dispatch kanban">
      {#each LANES as lane, i}
        <section class="lane" data-enter aria-label={lane}>
          <h2><span>{i + 1}</span>{lane}<em>{loads.filter((l) => l.lane === i).length}</em></h2>
          <div class="boxes">
            {#each loads.filter((l) => l.lane === i) as load (load.id)}
              <article class="box" data-box>
                <div class="box-top">
                  <b>{load.code}</b>
                  <span class="seal">{load.seal}</span>
                </div>
                <span class="route">{load.route}</span>
                <div class="eta">
                  <i class="meter" aria-hidden="true"><i style:transform={`scaleX(${load.prog})`}></i></i>
                  <span>{load.lane === 3 ? 'POD closed' : load.lane === 2 ? `${Math.round(load.prog * 100)}% of leg` : 'awaiting gate'}</span>
                </div>
                <span class="meta">{load.tons} t · {load.driver}</span>
                <button type="button" onclick={() => dispatch(load)} disabled={i === 3}>{VERBS[i]}</button>
              </article>
            {/each}
          </div>
          <footer class="lane-foot">{laneTons(i)} t in lane</footer>
        </section>
      {/each}
    </section>

    <aside class="log" aria-label="Dispatch audit log">
      <h2 data-enter>AUDIT LOG <em>shift C</em></h2>
      <ol>
        {#each log as entry (entry.id)}
          <li class="entry {entry.kind}"><b>{entry.at}</b><span>{entry.text}</span></li>
        {/each}
      </ol>
      <div class="cranes">
        <h3>CRANE ASSIGN</h3>
        <div><span>CR-1 → YARD 9</span><b>lifting</b></div>
        <div><span>CR-2 → YARD 3</span><b>lifting</b></div>
        <div><span>CR-3 → YARD 1</span><b class="idle">idle</b></div>
      </div>
      <footer class="log-foot">
        <div><span>Shift moves</span><b>{teu.toLocaleString()}</b></div>
        <div><span>Exceptions</span><b>0</b></div>
        <div><span>Gate queue</span><b>7</b></div>
      </footer>
    </aside>
  </div>

  <footer class="yardbar" aria-label="Yard capacity utilization">
    <span class="yard-title">YARD CAPACITY</span>
    <div class="blocks">
      {#each yard as util, i}
        <div class="block">
          <i class="meter" aria-hidden="true"><i class:hot={util > 85} style:transform={`scaleX(${util / 100})`}></i></i>
          <span>Y{i + 1}<i class="pct"> · {util}%</i></span>
        </div>
      {/each}
    </div>
    <span class="reefer">REEFER 34/60 · GATE QUEUE 7</span>
  </footer>

  <nav class="tabs" aria-label="Control room views">
    <button type="button" class:active={tab === 'board'} onclick={() => (tab = 'board')}>Board</button>
    <button type="button" class:active={tab === 'log'} onclick={() => (tab = 'log')}>Log</button>
  </nav>
</main>

<style>
  .desk {
    --obsidian: oklch(14% 0.008 260);
    --concrete: oklch(23% 0.008 260);
    --slab: oklch(28% 0.008 260);
    --bone: oklch(94% 0.005 90);
    --dim: oklch(66% 0.008 260);
    --vermilion: oklch(58% 0.2 27);
    --hair: oklch(94% 0.005 90 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto auto;
    grid-template-areas: 'top' 'floor' 'yard' 'tabs';
    overflow-x: clip;
    background: var(--obsidian);
    color: var(--bone);
    font: 500 clamp(0.74rem, 0.8vw, 0.88rem) / 1.4 ui-monospace, monospace;
    font-variant-numeric: tabular-nums;
  }
  .kpis { grid-area: top; display: flex; flex-wrap: wrap; gap: 0.5rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; background: var(--concrete); border-bottom: 2px solid var(--bone); }
  .brand strong { font: 900 clamp(1.15rem, 1.9vw, 1.6rem) / 1 Arial, system-ui, sans-serif; letter-spacing: -0.01em; }
  .brand small { display: block; font-size: 0.54rem; letter-spacing: 0.26em; color: var(--dim); margin-top: 0.2rem; }
  .kpis dl { display: flex; flex-wrap: wrap; gap: 0.5rem 1.4rem; margin: 0; }
  .kpis dt { font-size: 0.52rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--dim); }
  .kpis dd { margin: 0; font: 800 clamp(1rem, 1.6vw, 1.35rem) / 1.2 Arial, system-ui, sans-serif; }
  .kpis dd.hot { color: var(--vermilion); }
  .floor { grid-area: floor; min-height: 0; display: grid; grid-template-columns: 1fr; padding: 0.7rem; gap: 0.7rem; }
  .lanes { display: grid; grid-auto-flow: column; grid-auto-columns: 84%; gap: 0.7rem; overflow-x: auto; scroll-snap-type: x mandatory; min-height: 0; }
  .lane { scroll-snap-align: start; display: flex; flex-direction: column; min-height: 0; min-width: 0; background: var(--concrete); border: 2px solid var(--bone); }
  .lane h2 { display: flex; align-items: center; gap: 0.5rem; margin: 0; padding: 0.5rem 0.7rem; background: var(--bone); color: var(--obsidian); font: 900 0.76rem Arial, system-ui, sans-serif; letter-spacing: 0.1em; }
  .lane h2 span { color: var(--vermilion); font-size: 1rem; }
  .lane h2 em { margin-left: auto; font-style: normal; font-weight: 700; color: oklch(40% 0.008 260); }
  .boxes { flex: 1; min-height: 0; overflow-y: auto; display: grid; gap: 0.6rem; align-content: start; padding: 0.6rem; }
  .box { background: var(--slab); border: 1px solid var(--hair); padding: 0.55rem 0.65rem 0.65rem; display: grid; gap: 0.3rem; }
  .box-top { display: flex; align-items: baseline; justify-content: space-between; gap: 0.5rem; }
  .box b { font: 900 1.05rem Arial, system-ui, sans-serif; letter-spacing: 0; }
  .seal { font-size: 0.56rem; letter-spacing: 0.12em; color: var(--dim); }
  .route { font-size: 0.6rem; letter-spacing: 0.1em; color: var(--bone); background: oklch(14% 0.008 260 / 0.6); border: 1px solid var(--hair); padding: 0.2rem 0.4rem; justify-self: start; }
  .eta { display: grid; gap: 0.2rem; }
  .eta span { font-size: 0.58rem; color: var(--dim); }
  .meter { display: block; height: 4px; background: oklch(94% 0.005 90 / 0.12); }
  .meter > i { display: block; height: 100%; background: var(--bone); transform-origin: left; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
  .meter > i.hot { background: var(--vermilion); }
  .meta { font-size: 0.62rem; color: var(--dim); }
  .box button { min-height: 46px; border: 2px solid var(--bone); background: var(--bone); color: var(--obsidian); font: 900 0.68rem Arial, system-ui, sans-serif; letter-spacing: 0.16em; cursor: pointer; }
  .box button:disabled { background: var(--vermilion); border-color: var(--vermilion); color: var(--bone); cursor: default; }
  .lane-foot { padding: 0.45rem 0.7rem; border-top: 1px solid var(--hair); font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--dim); }
  .log { display: none; flex-direction: column; min-height: 0; background: var(--concrete); border: 2px solid var(--bone); }
  .view-log .lanes { display: none; }
  .view-log .log { display: flex; }
  .log h2 { display: flex; justify-content: space-between; margin: 0; padding: 0.5rem 0.7rem; background: var(--bone); color: var(--obsidian); font: 900 0.76rem Arial, system-ui, sans-serif; letter-spacing: 0.1em; }
  .log h2 em { font-style: normal; font-weight: 700; color: oklch(40% 0.008 260); }
  .log ol { flex: 1; min-height: 0; overflow-y: auto; list-style: none; margin: 0; padding: 0.6rem; display: grid; gap: 0.45rem; align-content: start; }
  .entry { border-left: 4px solid var(--bone); background: var(--slab); padding: 0.4rem 0.6rem; display: grid; gap: 0.1rem; animation: stamp 0.3s cubic-bezier(0.2, 1.4, 0.4, 1) both; }
  .entry.scan { border-left-color: var(--dim); }
  .entry.move { border-left-color: var(--vermilion); }
  .entry b { font-size: 0.58rem; color: var(--dim); }
  .entry span { font-size: 0.66rem; letter-spacing: 0.03em; }
  @keyframes stamp { from { opacity: 0.3; transform: translateX(-10px); } }
  .cranes { border-top: 1px solid var(--hair); padding: 0.55rem 0.7rem; display: grid; gap: 0.3rem; }
  .cranes h3 { margin: 0 0 0.1rem; font: 900 0.58rem Arial, system-ui, sans-serif; letter-spacing: 0.2em; color: var(--dim); }
  .cranes div { display: flex; justify-content: space-between; gap: 0.6rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; font-size: 0.62rem; }
  .cranes b { color: var(--bone); font-weight: 700; }
  .cranes b.idle { color: var(--vermilion); }
  .log-foot { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--hair); }
  .log-foot div { padding: 0.5rem 0.6rem; border-right: 1px solid var(--hair); display: grid; }
  .log-foot div:last-child { border-right: 0; }
  .log-foot span { font-size: 0.52rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--dim); }
  .log-foot b { font: 800 0.95rem Arial, system-ui, sans-serif; }
  .yardbar { grid-area: yard; display: grid; grid-template-columns: auto 1fr; gap: 0.4rem 0.9rem; align-items: center; padding: 0.55rem 1rem; background: var(--concrete); border-top: 2px solid var(--bone); }
  .yard-title { font: 900 0.62rem Arial, system-ui, sans-serif; letter-spacing: 0.2em; }
  .blocks { display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 0.5rem; }
  .block { display: grid; gap: 0.2rem; }
  .block span { font-size: 0.52rem; letter-spacing: 0.06em; color: var(--dim); white-space: nowrap; }
  .block .pct { display: none; font-style: normal; }
  .reefer { grid-column: 1 / -1; font-size: 0.56rem; letter-spacing: 0.18em; color: var(--dim); }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: var(--obsidian); color: var(--dim); font: 900 0.72rem Arial, system-ui, sans-serif; letter-spacing: 0.24em; text-transform: uppercase; cursor: pointer; }
  .tabs button.active { background: var(--bone); color: var(--obsidian); }
  @media (min-width: 768px) {
    .lanes { grid-auto-flow: row; grid-auto-columns: auto; grid-template-columns: repeat(2, minmax(0, 1fr)); overflow-x: visible; scroll-snap-type: none; }
    .yardbar { grid-template-columns: auto 1fr auto; }
    .reefer { grid-column: auto; }
    .block .pct { display: inline; }
  }
  @media (min-width: 1200px) {
    .desk { grid-template-rows: auto 1fr auto; grid-template-areas: 'top' 'floor' 'yard'; }
    .tabs { display: none; }
    .floor { grid-template-columns: minmax(0, 1fr) 300px; padding: 0.9rem; }
    .lanes { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .log, .view-log .log { display: flex; }
    .view-log .lanes { display: grid; }
  }
  @media (hover: hover) and (pointer: fine) {
    .box:hover { border-color: var(--bone); transform: translate(-2px, -2px); box-shadow: 4px 4px 0 var(--vermilion); }
    .box button:hover:not(:disabled) { background: var(--vermilion); border-color: var(--vermilion); color: var(--bone); }
    .tabs button:hover:not(.active) { color: var(--bone); }
  }
  @media (prefers-reduced-motion: reduce) {
    .entry { animation: none; }
    .meter > i { transition: none; }
    .box { transition: none; }
  }
</style>
