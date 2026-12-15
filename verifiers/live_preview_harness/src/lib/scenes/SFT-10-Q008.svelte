<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  let tab = $state<'climate' | 'automation'>('climate');
  let temp = $state(27.4);
  let rh = $state(68);
  let co2 = $state(840);
  let moisture = $state(38);
  let heatOn = $state(true);
  let thirstOn = $state(true);
  let threshold = $state(28);

  const ventsOpen = $derived(heatOn && temp > threshold);
  const valvePulse = $derived(thirstOn && moisture < 40);

  function tickClimate() {
    temp = Math.round(Math.min(33, Math.max(22, temp + (Math.random() * 0.6 - 0.3))) * 10) / 10;
    rh = Math.min(85, Math.max(55, rh + Math.round(Math.random() * 4 - 2)));
    co2 = Math.min(1100, Math.max(600, co2 + Math.round(Math.random() * 60 - 30)));
    moisture = Math.min(52, Math.max(28, moisture + Math.round(Math.random() * 2 - 1)));
  }

  const grow: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 20, opacity: 0, duration: 0.9, ease: 'sine.out', stagger: 0.09, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickClimate, 1600);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'c') tab = 'climate';
      if (e.key === 'a') tab = 'automation';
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

<main class="grow" class:view-automation={tab === 'automation'} {@attach grow}>
  <span class="spore one" aria-hidden="true"></span>
  <span class="spore two" aria-hidden="true"></span>

  <header class="canopy" data-enter>
    <strong>Loam&nbsp;Signal</strong>
    <span class="sub">GREENHOUSE 4 · BAY C · NIGHT CYCLE</span>
  </header>

  <div class="stage">
    <section class="climate" aria-label="Climate telemetry">
      <h1 data-enter>Climate <small>live root-zone feed</small></h1>
      <div class="beds">
        <div class="bed" data-enter><b>{temp.toFixed(1)}°C</b><span>air temp</span></div>
        <div class="bed" data-enter><b>{rh}%</b><span>humidity</span></div>
        <div class="bed" data-enter><b>{co2}</b><span>CO₂ ppm</span></div>
        <div class="bed" data-enter><b>{moisture}%</b><span>soil moisture</span></div>
      </div>
      <p class="note" data-enter>Readings drift like sap — bounded, slow, alive. Actuators below answer only when their rule is grafted on.</p>
    </section>

    <section class="automation" aria-label="Automation node builder">
      <h2 data-enter>Automation graft <small>sense → decide → act</small></h2>
      <div class="canvas" data-enter>
        <svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path class="wire" class:off={!heatOn} d="M 28 14 C 33 14, 32 41, 37 41" />
          <path class="wire" class:off={!heatOn} d="M 63 41 C 68 41, 67 14, 72 14" />
          <path class="wire" class:off={!thirstOn} d="M 28 68 C 45 68, 55 68, 72 68" />
        </svg>
        <div class="node sense" style:left="2%" style:top="6%">
          <span class="kind">sense</span><b>Air temp</b><i>{temp.toFixed(1)}°C</i>
        </div>
        <div class="node sense" style:left="2%" style:top="60%">
          <span class="kind">sense</span><b>Soil probe</b><i>{moisture}%</i>
        </div>
        <div class="node decide" style:left="37%" style:top="33%">
          <span class="kind">decide</span><b>Heat purge</b><i>&gt; {threshold}°C</i>
        </div>
        <div class="node act" style:left="72%" style:top="6%" class:live={ventsOpen}>
          <span class="kind">act</span><b>Roof vents</b><i>{ventsOpen ? 'OPEN' : 'CLOSED'}</i>
        </div>
        <div class="node act" style:left="72%" style:top="60%" class:live={valvePulse}>
          <span class="kind">act</span><b>Drip valve</b><i>{valvePulse ? 'PULSE' : 'IDLE'}</i>
        </div>
      </div>

      <ul class="rules">
        <li data-enter>
          <div class="rule-head">
            <b>Heat purge</b>
            <button type="button" class:off={!heatOn} onclick={() => (heatOn = !heatOn)} aria-pressed={heatOn}>{heatOn ? 'Grafted on' : 'Grafted off'}</button>
          </div>
          <label class="graft">
            <span>Trigger above {threshold}°C</span>
            <input type="range" min="22" max="32" step="0.5" bind:value={threshold} />
          </label>
        </li>
        <li data-enter>
          <div class="rule-head">
            <b>Soil thirst</b>
            <button type="button" class:off={!thirstOn} onclick={() => (thirstOn = !thirstOn)} aria-pressed={thirstOn}>{thirstOn ? 'Grafted on' : 'Grafted off'}</button>
          </div>
          <p class="graft-text">Pulse the drip valve while soil moisture falls under 40%.</p>
        </li>
      </ul>
    </section>
  </div>

  <nav class="tabs" aria-label="Grow room views">
    <button type="button" class:active={tab === 'climate'} onclick={() => (tab = 'climate')}>Climate</button>
    <button type="button" class:active={tab === 'automation'} onclick={() => (tab = 'automation')}>Automation</button>
  </nav>
</main>

<style>
  .grow {
    --loam: oklch(24% 0.03 120);
    --leaf: oklch(38% 0.06 140);
    --sage: oklch(72% 0.07 145);
    --mist: oklch(92% 0.03 140);
    --earth: oklch(62% 0.08 70);
    --hair: oklch(92% 0.03 140 / 0.16);
    position: relative;
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    grid-template-areas: 'top' 'stage' 'tabs';
    overflow-x: clip;
    background:
      radial-gradient(70% 45% at 15% 0%, oklch(38% 0.06 140 / 0.5), transparent 65%),
      radial-gradient(60% 45% at 95% 100%, oklch(35% 0.05 100 / 0.4), transparent 70%),
      var(--loam);
    color: var(--mist);
    font: 400 clamp(0.8rem, 0.9vw, 0.95rem) / 1.5 'Avenir Next', 'Segoe UI', system-ui, sans-serif;
  }
  .spore { position: absolute; width: 7px; height: 7px; border-radius: 50% 40% 55% 45%; background: oklch(80% 0.08 145 / 0.5); pointer-events: none; z-index: 1; }
  .spore.one { left: 12%; top: 30%; animation: drift 9s ease-in-out infinite alternate; }
  .spore.two { left: 78%; top: 64%; animation: drift 13s ease-in-out infinite alternate-reverse; }
  @keyframes drift { from { transform: translate(0, 0) rotate(0deg); } to { transform: translate(34px, -46px) rotate(40deg); } }
  .canopy { grid-area: top; padding: 1rem 1.2rem 0.8rem; border-bottom: 1px solid var(--hair); }
  .canopy strong { font-size: clamp(1.3rem, 2.1vw, 1.8rem); font-weight: 600; letter-spacing: 0.04em; }
  .sub { display: block; font-size: 0.58rem; letter-spacing: 0.3em; color: var(--sage); margin-top: 0.25rem; }
  .stage { grid-area: stage; min-height: 0; overflow-y: auto; padding: 1.1rem; display: grid; gap: 1.6rem; align-content: start; }
  h1, h2 { margin: 0 0 0.9rem; font-weight: 600; font-size: clamp(1.1rem, 1.7vw, 1.45rem); letter-spacing: 0.02em; }
  h1 small, h2 small { display: block; font-size: 0.6rem; font-weight: 400; letter-spacing: 0.24em; text-transform: uppercase; color: var(--sage); margin-top: 0.3rem; }
  .beds { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7rem; }
  .bed { background: oklch(30% 0.04 130 / 0.6); border: 1px solid var(--hair); border-radius: 20px 26px 20px 26px / 26px 20px 26px 20px; padding: 0.8rem 1rem; display: grid; }
  .bed b { font-size: clamp(1.2rem, 1.9vw, 1.6rem); font-weight: 600; color: var(--sage); font-variant-numeric: tabular-nums; }
  .bed span { font-size: 0.58rem; letter-spacing: 0.2em; text-transform: uppercase; color: oklch(78% 0.04 140); }
  .note { margin: 0.9rem 0 0; color: oklch(78% 0.04 140); font-size: 0.78rem; max-width: 44ch; }
  .automation { display: none; }
  .view-automation .climate { display: none; }
  .view-automation .automation { display: block; }
  .canvas { position: relative; height: 340px; border: 1px solid var(--hair); border-radius: 24px; background: oklch(27% 0.035 125 / 0.55); overflow: hidden; }
  .wires { position: absolute; inset: 0; width: 100%; height: 100%; }
  .wire { fill: none; stroke: var(--sage); stroke-width: 1.6; vector-effect: non-scaling-stroke; stroke-dasharray: 4 5; animation: flow 1.4s linear infinite; }
  .wire.off { animation-play-state: paused; opacity: 0.25; }
  @keyframes flow { to { stroke-dashoffset: -9; } }
  .node { position: absolute; width: 26%; min-width: 88px; background: oklch(32% 0.045 135); border: 1px solid var(--hair); border-radius: 16px 20px 16px 20px / 20px 16px 20px 16px; padding: 0.5rem 0.6rem; display: grid; gap: 0.1rem; }
  .node .kind { font-size: 0.52rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--earth); }
  .node b { font-size: 0.74rem; font-weight: 600; }
  .node i { font-style: normal; font: 500 0.72rem ui-monospace, monospace; color: var(--sage); font-variant-numeric: tabular-nums; }
  .node.decide { background: oklch(34% 0.05 90); }
  .node.act.live { border-color: var(--sage); box-shadow: 0 0 18px oklch(72% 0.07 145 / 0.35); }
  .node.act.live i { color: var(--mist); }
  .rules { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; gap: 0.8rem; }
  .rules li { border: 1px solid var(--hair); border-radius: 18px; padding: 0.8rem 0.9rem; background: oklch(29% 0.04 130 / 0.5); }
  .rule-head { display: flex; align-items: center; justify-content: space-between; gap: 0.8rem; }
  .rule-head b { font-size: 0.92rem; }
  .rule-head button { min-height: 46px; padding: 0 1rem; border-radius: 999px; border: 1px solid var(--sage); background: none; color: var(--sage); font: 500 0.66rem ui-monospace, monospace; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; }
  .rule-head button.off { border-color: var(--hair); color: oklch(65% 0.03 140); }
  .graft { display: grid; gap: 0.2rem; margin-top: 0.6rem; font-size: 0.7rem; color: oklch(78% 0.04 140); }
  .graft input { width: 100%; min-height: 44px; accent-color: var(--sage); }
  .graft-text { margin: 0.6rem 0 0; font-size: 0.74rem; color: oklch(78% 0.04 140); }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); background: oklch(22% 0.03 120 / 0.95); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: none; color: oklch(70% 0.04 140); font: 500 0.7rem ui-monospace, monospace; letter-spacing: 0.24em; text-transform: uppercase; cursor: pointer; }
  .tabs button.active { color: var(--mist); box-shadow: inset 0 2px 0 var(--sage); }
  @media (min-width: 768px) {
    .stage { padding: 1.4rem 1.8rem; }
    .beds { grid-template-columns: repeat(4, 1fr); }
    .canvas { height: 380px; }
  }
  @media (min-width: 1200px) {
    .grow { grid-template-rows: auto 1fr; grid-template-areas: 'top' 'stage'; }
    .tabs { display: none; }
    .stage { grid-template-columns: 360px minmax(0, 1fr); gap: 2.4rem; padding: 1.6rem 2.2rem; align-items: start; }
    .climate, .view-automation .climate { display: block; position: sticky; top: 0; }
    .automation, .view-automation .automation { display: block; }
    .beds { grid-template-columns: 1fr 1fr; }
    .canvas { height: 400px; }
  }
  @media (hover: hover) and (pointer: fine) {
    .rule-head button:hover { background: oklch(72% 0.07 145 / 0.15); }
    .tabs button:hover:not(.active) { color: var(--sage); }
    .bed:hover { border-color: var(--sage); }
  }
  @media (prefers-reduced-motion: reduce) {
    .spore, .wire { animation: none; }
  }
</style>
