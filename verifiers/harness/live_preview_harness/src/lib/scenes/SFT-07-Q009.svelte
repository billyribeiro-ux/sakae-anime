<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const PHASES = [
    { id: 'pre', name: 'PRELAUNCH', t: 'T-00:04:12', ga: 200, h1: 250, h2: 210, l1: 14, l2: 26, prog: 0.04 },
    { id: 'asc', name: 'ASCENT', t: 'T+00:01:38', ga: 160, h1: 235, h2: 190, l1: 16, l2: 34, prog: 0.34 },
    { id: 'meco', name: 'MECO', t: 'T+00:03:26', ga: 120, h1: 210, h2: 160, l1: 18, l2: 40, prog: 0.62 },
    { id: 'orb', name: 'ORBIT', t: 'T+00:08:51', ga: 80, h1: 190, h2: 140, l1: 12, l2: 30, prog: 0.94 }
  ];
  const EVENTS: [string, string, number][] = [
    ['LIFT', 'T+00:00', 0.02],
    ['MAX-Q', 'T+01:12', 0.3],
    ['MECO', 'T+03:26', 0.62],
    ['INSERT', 'T+08:51', 0.94]
  ];
  let log = $state(['04:12:08 · range green', '04:12:41 · lox topping', '04:13:02 · kv-114 go']);
  let root: HTMLElement | null = $state(null);
  let phase = $state(0);
  let hold = $state(false);
  let prog = $state(0.04);
  let alt = $state(0.4);
  let vel = $state(0.02);
  let down = $state(0.1);
  let thrust = $state(100);
  let spark = $state<number[]>([4, 6, 5, 8, 7, 10, 9, 12, 11, 14, 13, 16]);
  let reduced = false;
  let sky = $state({ ga: 200, h1: 250, h2: 210, l1: 14, l2: 26, px: 0 });
  const ph = $derived(PHASES[phase]);
  const clock = $derived(hold ? 'HOLD' : ph.t);
  const vehicle = $derived({ x: 40 + prog * 320, y: 150 - Math.sin(prog * Math.PI) * 110 });

  function paintSky() {
    if (!root) return;
    const s = root.style;
    s.setProperty('--ga', `${sky.ga + sky.px * 14}`);
    s.setProperty('--h1', `${sky.h1 + sky.px * 6}`);
    s.setProperty('--h2', `${sky.h2 - sky.px * 8}`);
    s.setProperty('--l1', `${sky.l1}`);
    s.setProperty('--l2', `${sky.l2}`);
  }
  function setPhase(i: number) {
    phase = i;
    const p = PHASES[i];
    log = [`${p.t} · ${p.name} selected`, ...log].slice(0, 5);
    if (reduced) {
      Object.assign(sky, { ga: p.ga, h1: p.h1, h2: p.h2, l1: p.l1, l2: p.l2 });
      prog = p.prog;
      paintSky();
      return;
    }
    gsap.to(sky, { ga: p.ga, h1: p.h1, h2: p.h2, l1: p.l1, l2: p.l2, duration: 1.2, ease: 'power2.inOut', overwrite: 'auto', onUpdate: paintSky });
    const travel = { v: prog };
    gsap.to(travel, { v: p.prog, duration: 1.4, ease: 'power2.inOut', overwrite: 'auto', onUpdate: () => { prog = travel.v; } });
  }

  const ops: Attachment<HTMLElement> = (el) => {
    root = el;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = reduce.matches;
    const events = new AbortController();
    paintSky();
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const pxTo = gsap.quickTo(sky, 'px', { duration: 0.8, ease: 'power3.out', onUpdate: paintSky });
    el.addEventListener('pointermove', (e) => {
      if (!fine.matches || reduced) return;
      const r = el.getBoundingClientRect();
      pxTo(((e.clientX - r.left) / r.width) * 2 - 1);
    }, { signal: events.signal });
    el.addEventListener('pointerleave', () => pxTo(0), { signal: events.signal });
    let tick: ((t: number, dt: number) => void) | null = null;
    const ctx = gsap.context(() => {
      if (reduce.matches) { prog = PHASES[phase].prog; return; }
      gsap.from('[data-enter]', { y: 20, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
      gsap.from('[data-traj]', { strokeDashoffset: 2000, duration: 1, ease: 'power2.inOut', clearProps: 'strokeDashoffset' });
      tick = (_t, dt) => {
        paintSky();
        if (hold || document.hidden) return;
        const d = Math.min(dt, 64) / 1000;
        prog = Math.min(1, prog + d * 0.012);
        alt = Number((prog * 182).toFixed(1));
        vel = Number((Math.sin(prog * Math.PI) * 7.6 + 0.2).toFixed(2));
        down = Number((prog * 940).toFixed(0));
        thrust = prog > 0.62 ? 0 : Math.round(100 - prog * 18);
      };
      gsap.ticker.add(tick);
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => {
      spark = [...spark.slice(1), Math.max(2, Math.min(20, spark[spark.length - 1] + Math.round(Math.random() * 6 - 3)))];
    }, 900);
    const onReduce = () => { reduced = reduce.matches; };
    reduce.addEventListener('change', onReduce, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      events.abort();
      if (tick) gsap.ticker.remove(tick);
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="wall" {@attach ops}>
  <header class="strip" data-enter>
    <strong>KARMAN&nbsp;VECTOR</strong>
    <span>MISSION OPS · FLIGHT KV-114 · PAD 39C</span>
    <span class="clock" role="status">{clock}</span>
  </header>

  <div class="floor">
    <nav class="phases" data-enter aria-label="Flight phases">
      <h2>SEQUENZA / SEQUENCE</h2>
      {#each PHASES as p, i (p.id)}
        <button type="button" class:sel={phase === i} aria-pressed={phase === i} onclick={() => setPhase(i)}>
          <b>0{i + 1}</b><span>{p.name}</span><em>{p.t}</em>
        </button>
      {/each}
      <button type="button" class="hold" aria-pressed={hold} onclick={() => (hold = !hold)}>{hold ? 'RESUME CLOCK' : 'HOLD CLOCK'}</button>
      <p class="seq-note">IL CIELO È UN STRUMENTO: GRADIENTE OKLCH GUIDATO DA FASE E PUNTATORE.</p>
      <div class="pad">
        <h3>PAD STATUS</h3>
        <dl>
          <div><dt>WIND</dt><dd>6 KT</dd></div>
          <div><dt>TEMP</dt><dd>18°C</dd></div>
          <div><dt>AZIMUTH</dt><dd>094°</dd></div>
          <div><dt>RANGE</dt><dd>GREEN</dd></div>
        </dl>
      </div>
      <div class="comms">
        <h3>COMMS</h3>
        <ol>
          <li><b>S-BAND</b><span>LOCK · 2.2 GHz</span></li>
          <li><b>TDRS-E</b><span>ACQ 00:41</span></li>
          <li><b>VOICE</b><span>LOOP 1 HOT</span></li>
        </ol>
      </div>
      <svg class="dial" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="1"/>
        <g stroke="currentColor" stroke-width="1">{#each Array(12) as _, i}<line x1="50" y1="10" x2="50" y2="16" transform={`rotate(${i * 30} 50 50)`}/>{/each}</g>
        <line x1="50" y1="50" x2="50" y2="14" stroke="oklch(92% 0.14 160)" stroke-width="2" transform="rotate(94 50 50)"/>
        <circle cx="50" cy="50" r="3" fill="oklch(92% 0.14 160)"/>
        <text x="50" y="76" text-anchor="middle" font-size="8" font-family="monospace" fill="currentColor">AZ 094</text>
      </svg>
    </nav>

    <section class="center" aria-label="Trajectory plot and events">
      <div class="plot">
        <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true">
          <g stroke="oklch(80% 0.06 200 / 0.25)" stroke-width="0.6">
            {#each Array(7) as _, i}<line x1={20 + i * 60} y1="10" x2={20 + i * 60} y2="170"/>{/each}
            {#each Array(4) as _, i}<line x1="10" y1={30 + i * 45} x2="390" y2={30 + i * 45}/>{/each}
          </g>
          <path data-traj d="M40 150 Q200 -60 360 150" fill="none" stroke="oklch(85% 0.1 190)" stroke-width="1.6" stroke-dasharray="2000" vector-effect="non-scaling-stroke"/>
        </svg>
        <div class="overlay" aria-hidden="true">
          <span class="mark" style:left="10%" style:top="83.3%"><i></i>LIFT</span>
          <span class="mark up" style:left="36.5%" style:top="36.7%"><i></i>MAX-Q</span>
          <span class="mark up" style:left="63%" style:top="36.7%"><i></i>MECO</span>
          <span class="mark" style:left="90%" style:top="83.3%"><i></i>INSERT</span>
          <span class="veh" style:left={`${vehicle.x / 4}%`} style:top={`${vehicle.y / 1.8}%`}></span>
        </div>
        <div class="plot-foot">
          <span>PROGRESS {(prog * 100).toFixed(0)}%</span>
          <i class="meter" aria-hidden="true"><i style:transform={`scaleX(${prog})`}></i></i>
          <span>KARMAN 100 KM</span>
        </div>
      </div>
      <div class="events" aria-label="Stage events">
        {#each EVENTS as [name, t, at] (name)}
          <div class:done={prog >= at} class:active={prog < at && prog >= at - 0.3}>
            <b>{name}</b><span>{t}</span><em>{prog >= at ? 'DONE ✓' : prog >= at - 0.3 ? 'ACTIVE' : 'PENDING'}</em>
          </div>
        {/each}
      </div>
    </section>

    <aside class="tele" data-enter aria-label="Live telemetry">
      <h2>TELEMETRIA / LIVE</h2>
      <div class="cells">
        <div><span>ALT</span><b>{alt} km</b></div>
        <div><span>VEL</span><b>{vel} km/s</b></div>
        <div><span>DOWNRANGE</span><b>{down} km</b></div>
        <div><span>THRUST</span><b>{thrust}%</b></div>
      </div>
      <svg class="spark" viewBox="0 0 120 32" preserveAspectRatio="none" aria-label="Chamber pressure sparkline">
        <polyline points={spark.map((v, i) => `${i * 10},${30 - v}`).join(' ')} fill="none" stroke="oklch(85% 0.1 190)" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
      </svg>
      <p class="spark-cap">CHAMBER PRESSURE · 900 MS</p>
      <dl>
        <div><dt>LOX</dt><dd>91.2%</dd></div>
        <div><dt>RP-1</dt><dd>88.7%</dd></div>
        <div><dt>He</dt><dd>212 bar</dd></div>
        <div><dt>RANGE</dt><dd>GREEN</dd></div>
      </dl>
      <div class="log">
        <h3>EVENT LOG</h3>
        <ol>
          {#each log as e (e)}
            <li>{e}</li>
          {/each}
        </ol>
      </div>
      <p class="go" role="status">{prog > 0.9 ? 'INSERT CONFIRMED ✓' : 'GO FOR LAUNCH ✓'}</p>
    </aside>
  </div>

  <footer class="status" data-enter>
    <span>FLIGHT KV-114 · {ph.name}</span>
    <span class="line" aria-hidden="true"></span>
    <span>SKY {Math.round(sky.ga + sky.px * 14)}° · H{Math.round(sky.h1)}→H{Math.round(sky.h2)}</span>
  </footer>
</main>

<style>
  .wall {
    --bone: oklch(92% 0.02 200);
    --dim: oklch(72% 0.04 200);
    --cyan: oklch(85% 0.1 190);
    --green: oklch(92% 0.14 160);
    --hair: oklch(92% 0.02 200 / 0.18);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    overflow-x: clip;
    background: linear-gradient(calc(var(--ga, 200) * 1deg), oklch(calc(var(--l1, 14) * 1%) 0.05 var(--h1, 250)) 0%, oklch(calc(var(--l2, 26) * 1%) 0.07 var(--h2, 210)) 100%);
    color: var(--bone);
    font: 400 clamp(0.72rem, 0.85vw, 0.86rem) / 1.5 ui-monospace, monospace;
  }
  .strip { display: flex; flex-wrap: wrap; gap: 0.3rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1rem; border-bottom: 1px solid var(--hair); background: oklch(10% 0.03 240 / 0.5); }
  .strip strong { font: 700 clamp(1rem, 1.8vw, 1.4rem) / 1 ui-monospace, monospace; letter-spacing: 0.2em; }
  .strip span { font-size: 0.56rem; letter-spacing: 0.24em; color: var(--dim); }
  .strip .clock { color: var(--green); font-size: 0.72rem; }
  .floor { min-height: 0; display: flex; flex-direction: column; gap: 0.8rem; padding: 0.8rem; }
  .phases { flex: none; display: flex; flex-direction: column; gap: 0.4rem; }
  .phases h2, .tele h2 { margin: 0 0 0.2rem; font: 700 0.56rem ui-monospace, monospace; letter-spacing: 0.3em; color: var(--cyan); }
  .phases button { display: grid; grid-template-columns: 1.8rem 1fr auto; gap: 0.6rem; align-items: center; min-height: 46px; padding: 0.3rem 0.6rem; border: 1px solid var(--hair); background: oklch(12% 0.03 240 / 0.45); color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .phases b { color: var(--cyan); }
  .phases em { font-style: normal; font-size: 0.56rem; color: var(--dim); }
  .phases button.sel { border-color: var(--green); background: oklch(92% 0.14 160 / 0.14); }
  .phases .hold { grid-template-columns: 1fr; justify-items: center; border-color: var(--cyan); color: var(--cyan); font-weight: 700; letter-spacing: 0.2em; font-size: 0.62rem; }
  .phases .hold[aria-pressed='true'] { background: var(--cyan); color: oklch(12% 0.03 240); }
  .seq-note { margin: 0.3rem 0 0; font-size: 0.54rem; letter-spacing: 0.14em; color: var(--dim); }
  .pad { border-top: 1px solid var(--hair); margin-top: 0.6rem; padding-top: 0.6rem; }
  .pad h3, .log h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .pad dl { margin: 0; display: grid; gap: 0.3rem; }
  .pad dl div { display: flex; justify-content: space-between; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .pad dt { font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .pad dd { margin: 0; font-size: 0.64rem; }
  .comms { border-top: 1px solid var(--hair); margin-top: 0.6rem; padding-top: 0.6rem; }
  .comms h3 { margin: 0 0 0.4rem; font: 700 0.54rem ui-monospace, monospace; letter-spacing: 0.26em; color: var(--dim); }
  .comms ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.58rem; }
  .comms li { display: flex; justify-content: space-between; gap: 0.6rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .comms b { color: var(--cyan); font-weight: 700; }
  .comms span { color: var(--dim); }
  .dial { margin-top: auto; padding-top: 0.8rem; width: clamp(70px, 7vw, 100px); height: auto; color: var(--dim); align-self: center; }
  .center { flex: none; display: flex; flex-direction: column; gap: 0.6rem; min-height: 0; }
  .plot { position: relative; height: 34dvh; min-height: 220px; border: 1px solid var(--hair); background: oklch(10% 0.03 240 / 0.4); }
  .plot svg { position: absolute; left: 0.6rem; top: 0.6rem; width: calc(100% - 1.2rem); height: calc(100% - 2.6rem); }
  .overlay { position: absolute; inset: 0.6rem 0.6rem 2rem; }
  .mark { position: absolute; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 0.5rem; letter-spacing: 0.18em; color: var(--dim); pointer-events: none; }
  .mark i { width: 6px; height: 6px; border-radius: 50%; background: var(--cyan); }
  .mark.up { flex-direction: column-reverse; }
  .veh { position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--green); box-shadow: 0 0 0 5px oklch(92% 0.14 160 / 0.25); pointer-events: none; }
  .plot-foot { position: absolute; left: 0.7rem; right: 0.7rem; bottom: 0.5rem; display: flex; align-items: center; gap: 0.8rem; font-size: 0.56rem; letter-spacing: 0.18em; color: var(--dim); }
  .events { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem 0.8rem; }
  .events div { display: grid; grid-template-columns: 1fr auto auto; gap: 0.5rem; align-items: baseline; border: 1px solid var(--hair); background: oklch(12% 0.03 240 / 0.45); padding: 0.35rem 0.5rem; font-size: 0.56rem; letter-spacing: 0.14em; }
  .events span { color: var(--dim); }
  .events em { font-style: normal; color: var(--dim); }
  .events .done em { color: var(--green); }
  .events .active { border-color: var(--cyan); }
  .events .active em { color: var(--cyan); }
  .meter { flex: 1; height: 4px; background: oklch(92% 0.02 200 / 0.15); }
  .meter > i { display: block; height: 100%; background: var(--green); transform-origin: left; }
  .tele { flex: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .cells { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.6rem; }
  .cells div { border: 1px solid var(--hair); background: oklch(12% 0.03 240 / 0.45); padding: 0.5rem 0.6rem; display: grid; gap: 0.1rem; }
  .cells span { font-size: 0.5rem; letter-spacing: 0.24em; color: var(--dim); }
  .cells b { font: 700 1.15rem ui-monospace, monospace; color: var(--green); }
  .spark { width: 100%; height: 44px; flex: 1; min-height: 44px; border: 1px solid var(--hair); background: oklch(12% 0.03 240 / 0.45); }
  .spark-cap { margin: 0; font-size: 0.52rem; letter-spacing: 0.22em; color: var(--dim); }
  .tele dl { margin: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.4rem 0.8rem; }
  .tele dl div { display: flex; justify-content: space-between; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .tele dt { font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .tele dd { margin: 0; font-size: 0.66rem; }
  .log { border-top: 1px solid var(--hair); padding-top: 0.6rem; }
  .log ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; font-size: 0.58rem; letter-spacing: 0.06em; color: var(--dim); }
  .log li:first-child { color: var(--cyan); }
  .go { margin: auto 0 0; border: 1px solid var(--green); color: var(--green); padding: 0.6rem; text-align: center; font: 700 0.66rem ui-monospace, monospace; letter-spacing: 0.26em; }
  .status { display: flex; align-items: center; gap: 0.9rem; padding: 0.55rem 1rem calc(0.55rem + env(safe-area-inset-bottom)); border-top: 1px solid var(--hair); background: oklch(10% 0.03 240 / 0.5); font-size: 0.54rem; letter-spacing: 0.2em; color: var(--dim); }
  .status .line { flex: 1; height: 1px; background: linear-gradient(90deg, var(--cyan), transparent); }
  @media (min-width: 768px) {
    .floor { display: grid; grid-template-columns: 240px minmax(0, 1fr); grid-template-rows: 1fr auto; }
    .phases { grid-row: 1 / 3; overflow-y: auto; min-height: 0; }
    .center { grid-column: 2; grid-row: 1; }
    .plot { flex: 1; height: auto; min-height: 0; }
    .tele { grid-column: 2; }
    .cells { grid-template-columns: repeat(4, 1fr); }
    .tele dl { grid-template-columns: repeat(4, 1fr); }
    .events { grid-template-columns: repeat(4, 1fr); }
  }
  @media (min-width: 1200px) {
    .floor { grid-template-columns: 260px minmax(0, 1fr) 300px; grid-template-rows: 1fr; padding: 1.1rem; gap: 1.1rem; }
    .phases { grid-row: 1; }
    .tele { grid-column: 3; grid-row: 1; overflow-y: auto; }
    .cells { grid-template-columns: repeat(2, 1fr); }
    .tele dl { grid-template-columns: repeat(2, 1fr); }
    .center { grid-column: 2; grid-row: 1; }
    .events { grid-template-columns: repeat(2, 1fr); }
  }
  @media (hover: hover) and (pointer: fine) {
    .phases button:hover:not(.sel):not(.hold) { border-color: var(--cyan); }
  }
  @media (prefers-reduced-motion: reduce) {
    .meter > i { transition: none; }
  }
</style>