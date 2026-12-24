<script lang="ts">
  import gsap from 'gsap';
  import * as v from 'valibot';
  import type { Attachment } from 'svelte/attachments';

  type Asset = { id: string; name: string; address: string; valueM: number; yieldPct: number; occ: number; noi: number[] };
  const STEPS = ['Asset survey', 'Scope & model', 'Milestones', 'Review & commit'];
  const DEMISES = [
    { id: 'A', area: 1200, x: 20, y: 20, w: 170, h: 90 },
    { id: 'B', area: 860, x: 200, y: 20, w: 120, h: 90 },
    { id: 'C', area: 940, x: 410, y: 20, w: 170, h: 90 },
    { id: 'D', area: 1100, x: 20, y: 150, w: 170, h: 90 },
    { id: 'E', area: 780, x: 200, y: 150, w: 120, h: 90 },
    { id: 'F', area: 620, x: 410, y: 150, w: 170, h: 90 }
  ];
  const SCOPE_KEYS = ['structural', 'mep', 'facade', 'fitout'] as const;
  const SCOPE_LABELS: Record<(typeof SCOPE_KEYS)[number], string> = { structural: 'Structural frame', mep: 'MEP services', facade: 'Facade envelope', fitout: 'Interior fit-out' };

  let assets = $state<Asset[]>([
    { id: 'a1', name: 'Meridian Wharf', address: '12 Quay Wall, Rotterdam', valueM: 96.4, yieldPct: 5.1, occ: 91, noi: [4.6, 4.8, 4.7, 5.0, 5.2, 5.1, 5.4, 5.6] },
    { id: 'a2', name: 'Caisson House', address: '4 Drydock Lane, Hamburg', valueM: 61.2, yieldPct: 5.6, occ: 84, noi: [3.1, 3.0, 3.2, 3.3, 3.2, 3.4, 3.5, 3.4] },
    { id: 'a3', name: 'The Granary Block', address: '88 Millrace, Copenhagen', valueM: 78.9, yieldPct: 4.8, occ: 95, noi: [3.6, 3.7, 3.8, 3.8, 3.9, 4.0, 4.1, 4.2] },
    { id: 'a4', name: 'Foundry Court', address: '5 Ingot Street, Manchester', valueM: 42.7, yieldPct: 6.2, occ: 77, noi: [2.4, 2.5, 2.4, 2.6, 2.7, 2.6, 2.8, 2.9] },
    { id: 'a5', name: 'Kiln Yard Annex', address: '2 Slipway Row, Rotterdam', valueM: 18.6, yieldPct: 6.8, occ: 69, noi: [1.1, 1.2, 1.1, 1.3, 1.2, 1.4, 1.3, 1.5] }
  ]);
  let assetId = $state('a1');
  let tab = $state<'portfolio' | 'approval' | 'risk'>('approval');
  let step = $state(0);
  let dir = $state<'fwd' | 'back'>('fwd');
  let demises = $state<string[]>(['A', 'B', 'D']);
  let loadFactor = $state(12);
  let scopes = $state<string[]>(['structural', 'facade']);
  let lod = $state('LOD 350');
  let dates = $state({ survey: '2027-01-12', topout: '2027-03-02', handover: '2027-06-15' });
  let reviewer = $state('');
  let committed = $state(false);
  let errors = $state<Record<string, string[] | undefined>>({});
  let rootError = $state('');
  let audit = $state<string[]>([
    '2026-12-08 · Model issued IFC 4.3 · H. Weber',
    '2026-12-02 · Survey freeze signed · A. Mori',
    '2026-11-24 · MEP clash report closed · R. Ide',
    '2026-11-15 · Facade mock-up approved · S. Hara'
  ]);
  let growth = $state(2.5);
  let cap = $state(5.5);
  let voidMonths = $state(6);
  let nav = $state(297.8);

  const asset = $derived(assets.find((a) => a.id === assetId) ?? assets[0]);
  const baseArea = $derived(DEMISES.filter((d) => demises.includes(d.id)).reduce((n, d) => n + d.area, 0));
  const lettable = $derived(Math.round(baseArea * (1 + loadFactor / 100)));
  const noi = $derived(6.4 * (1 + growth / 100) * (1 - voidMonths / 60));
  const value = $derived(noi / (cap / 100));
  const baseValue = $derived((6.4 * 1.025 * (1 - 6 / 60)) / 0.055);
  const ltv = $derived((42 / value) * 100);
  const icr = $derived(noi / 2.1);
  const dscr = $derived(noi / 2.6);
  const portfolioOcc = $derived(Math.round(assets.reduce((n, a) => n + a.occ, 0) / assets.length));

  const stepSchemas = [
    v.object({ loadFactor: v.pipe(v.number(), v.minValue(5, 'Common load must be 5–25%.'), v.maxValue(25, 'Common load must be 5–25%.')) }),
    v.object({ scopes: v.pipe(v.array(v.string()), v.minLength(1, 'Select at least one work package.')), lod: v.picklist(['LOD 300', 'LOD 350', 'LOD 400']) }),
    v.pipe(
      v.object({ survey: v.string(), topout: v.string(), handover: v.string() }),
      v.check((d) => d.survey < d.topout && d.topout < d.handover, 'Dates must run survey → top-out → handover.')
    ),
    v.object({ reviewer: v.pipe(v.string(), v.minLength(3, 'Reviewer name needs 3+ characters.')) })
  ];

  function spark(noiSeries: number[]) {
    const min = Math.min(...noiSeries), max = Math.max(...noiSeries);
    return noiSeries.map((n, i) => `${i * 15},${26 - ((n - min) / (max - min || 1)) * 22}`).join(' ');
  }
  function toggleDemise(id: string) {
    demises = demises.includes(id) ? demises.filter((d) => d !== id) : [...demises, id];
  }
  function toggleScope(key: string) {
    scopes = scopes.includes(key) ? scopes.filter((s) => s !== key) : [...scopes, key];
  }
  function payload() {
    if (step === 0) return { loadFactor };
    if (step === 1) return { scopes, lod };
    if (step === 2) return dates;
    return { reviewer };
  }
  function next() {
    const result = v.safeParse(stepSchemas[step], payload());
    if (!result.success) {
      const flat = v.flatten(result.issues);
      errors = flat.nested ?? {};
      rootError = flat.root?.[0] ?? '';
      return;
    }
    errors = {};
    rootError = '';
    audit = [`2026-12-11 · Gate ${step + 1} cleared · ${STEPS[step]}`, ...audit].slice(0, 6);
    if (step < 3) {
      dir = 'fwd';
      step += 1;
    } else {
      committed = true;
      audit = [`2026-12-11 · Plan committed · ${reviewer}`, ...audit].slice(0, 6);
    }
  }
  function back() {
    if (step === 0) return;
    dir = 'back';
    step -= 1;
    errors = {};
    rootError = '';
  }
  function tickNav() {
    nav = Math.round(Math.min(304, Math.max(292, nav + (Math.random() * 0.4 - 0.2))) * 10) / 10;
  }

  const site: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 22, duration: 0.6, ease: 'power3.out', stagger: 0.05, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickNav, 1800);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'p') tab = 'portfolio';
      if (e.key === 'a') tab = 'approval';
      if (e.key === 'r') tab = 'risk';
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

<main class="site" {@attach site}>
  <header class="beam" data-enter>
    <div class="brand">
      <strong>PLUMBLINE</strong>
      <small>ESTATES · BIM APPROVAL DESK 03</small>
    </div>
    <div class="beam-read">
      <span>Portfolio NAV</span>
      <b>€{nav.toFixed(1)}M</b>
    </div>
  </header>

  <div class="body">
    <nav class="rail" class:hide-m={tab !== 'portfolio'} aria-label="Portfolio assets">
        <h2>Portfolio</h2>
        <ul class="plots">
          {#each assets as a (a.id)}
            <li>
              <button type="button" class="plot" class:chosen={assetId === a.id} onclick={() => { assetId = a.id; tab = 'approval'; }} aria-pressed={assetId === a.id}>
                <span class="p-name">{a.name}</span>
                <span class="p-addr">{a.address}</span>
                <svg class="spark" viewBox="0 0 105 28" aria-hidden="true"><polyline points={spark(a.noi)} /></svg>
                <span class="p-nums">€{a.valueM.toFixed(1)}M · {a.yieldPct.toFixed(1)}% yi</span>
                <span class="occ"><i style:transform={`scaleX(${a.occ / 100})`}></i></span>
                <span class="p-occ">{a.occ}% let</span>
              </button>
            </li>
          {/each}
        </ul>
        <div class="rail-foot">
          <div><span>NAV</span><b>€{nav.toFixed(1)}M</b></div>
          <div><span>WAULT</span><b>6.4 y</b></div>
          <div><span>Avg occ.</span><b>{portfolioOcc}%</b></div>
        </div>
    </nav>

    <section class="draft" class:hide-m={tab !== 'approval'} aria-label="BIM milestone approval wizard">
      <div class="formwork" data-enter>
        <header class="plan-head">
          <h1>{asset.name} <small>{STEPS[step]} · gate {step + 1} of 4</small></h1>
          <div class="rail-progress" aria-hidden="true"><span style:transform={`scaleX(${(step + 1) / 4})`}></span></div>
        </header>
        {#key step}
          <div class="step {dir}">
            {#if step === 0}
              <p class="lede">Toggle demises on the floorplate; the common-load factor sets lettable area.</p>
              <svg class="plate" viewBox="0 0 600 260" role="img" aria-label="Floorplate schematic with {demises.length} demises selected">
                <rect x="8" y="8" width="584" height="244" class="shell" />
                <rect x="330" y="20" width="70" height="220" class="core" />
                <text x="337" y="130" class="core-t">CORE</text>
                {#each DEMISES as d}
                  <g class="demise" class:on={demises.includes(d.id)} onclick={() => toggleDemise(d.id)}>
                    <rect x={d.x} y={d.y} width={d.w} height={d.h} />
                    <text x={d.x + 10} y={d.y + 26}>{d.id}</text>
                    <text x={d.x + 10} y={d.y + 46} class="dim-t">{d.area} m²</text>
                  </g>
                {/each}
                <line x1="20" y1="130" x2="580" y2="130" class="axis" />
              </svg>
              <div class="chips">
                {#each DEMISES as d}
                  <button type="button" class:active={demises.includes(d.id)} onclick={() => toggleDemise(d.id)} aria-pressed={demises.includes(d.id)}>{d.id}</button>
                {/each}
                <span class="lettable">{lettable.toLocaleString()} m² lettable</span>
              </div>
              <label class="field">
                <span>Common load factor · {loadFactor}%</span>
                <input type="range" min="0" max="35" bind:value={loadFactor} />
                {#if errors.loadFactor}<em>{errors.loadFactor[0]}</em>{/if}
              </label>
            {:else if step === 1}
              <p class="lede">Work packages carried into the coordination model, at the issued LOD.</p>
              <div class="scopes">
                {#each SCOPE_KEYS as key}
                  <button type="button" class="scope" class:on={scopes.includes(key)} onclick={() => toggleScope(key)} aria-pressed={scopes.includes(key)}>{SCOPE_LABELS[key]}</button>
                {/each}
              </div>
              {#if errors.scopes}<em class="err">{errors.scopes[0]}</em>{/if}
              <label class="field">
                <span>Model detail</span>
                <select bind:value={lod}>
                  <option>LOD 300</option>
                  <option>LOD 350</option>
                  <option>LOD 400</option>
                </select>
              </label>
            {:else if step === 2}
              <p class="lede">Three gate dates on the critical path; order is validated.</p>
              <div class="gates">
                <label class="field"><span>Survey freeze</span><input type="date" bind:value={dates.survey} /></label>
                <label class="field"><span>Structure top-out</span><input type="date" bind:value={dates.topout} /></label>
                <label class="field"><span>Handover</span><input type="date" bind:value={dates.handover} /></label>
              </div>
              {#if rootError}<em class="err">{rootError}</em>{/if}
            {:else}
              <p class="lede">Review the issued plan and commit it to the coordination model.</p>
              <dl class="facts">
                <div><dt>Lettable</dt><dd>{lettable.toLocaleString()} m²</dd></div>
                <div><dt>Scope</dt><dd>{scopes.length} packages · {lod}</dd></div>
                <div><dt>Survey</dt><dd>{dates.survey}</dd></div>
                <div><dt>Top-out</dt><dd>{dates.topout}</dd></div>
                <div><dt>Handover</dt><dd>{dates.handover}</dd></div>
                <div><dt>Valuation</dt><dd>€{value.toFixed(1)}M</dd></div>
              </dl>
              <label class="field">
                <span>Approving reviewer</span>
                <input type="text" bind:value={reviewer} placeholder="Full name" />
                {#if errors.reviewer}<em>{errors.reviewer[0]}</em>{/if}
              </label>
              {#if committed}<p class="seal" role="status">◈ Plan committed — issued to coordination</p>{/if}
            {/if}
          </div>
        {/key}
        <footer class="actions">
          <button type="button" onclick={back} disabled={step === 0}>← Back</button>
          <button type="button" class="go" onclick={next} disabled={committed}>{committed ? 'Committed ✓' : step === 3 ? 'Commit plan' : 'Clear gate →'}</button>
        </footer>
      </div>

      <div class="sensitivity" data-enter>
        <h2>Financial sensitivity <small>live valuation</small></h2>
        <div class="sens-grid">
          <label><span>Rent growth {growth.toFixed(1)}%</span><input type="range" min="-5" max="8" step="0.5" bind:value={growth} /></label>
          <label><span>Cap rate {cap.toFixed(1)}%</span><input type="range" min="4" max="9" step="0.25" bind:value={cap} /></label>
          <label><span>Void {voidMonths} mo</span><input type="range" min="0" max="18" bind:value={voidMonths} /></label>
        </div>
        <dl class="sens-out">
          <div><dt>NOI</dt><dd>€{noi.toFixed(2)}M</dd></div>
          <div><dt>Valuation</dt><dd>€{value.toFixed(1)}M</dd></div>
          <div><dt>Δ base</dt><dd class:up={value >= baseValue} class:down={value < baseValue}>{value >= baseValue ? '+' : ''}{(value - baseValue).toFixed(1)}M</dd></div>
        </dl>
      </div>
    </section>

    <aside class="risk" class:hide-m={tab !== 'risk'} aria-label="Covenants and audit trail">
      <h2>Covenant diff <small>baseline → proposed</small></h2>
      <table class="cov">
        <thead><tr><th>Covenant</th><th>Base</th><th>Prop.</th><th>Δ</th></tr></thead>
        <tbody>
          <tr><td>LTV</td><td>58.0%</td><td>{ltv.toFixed(1)}%</td><td class:bad={ltv > 58}>{ltv > 58 ? '+' : ''}{(ltv - 58).toFixed(1)}</td></tr>
          <tr><td>ICR</td><td>3.05×</td><td>{icr.toFixed(2)}×</td><td class:bad={icr < 3.05}>{(icr - 3.05).toFixed(2)}</td></tr>
          <tr><td>DSCR</td><td>2.46×</td><td>{dscr.toFixed(2)}×</td><td class:bad={dscr < 2.46}>{(dscr - 2.46).toFixed(2)}</td></tr>
          <tr><td>Yield</td><td>5.50%</td><td>{cap.toFixed(2)}%</td><td class:bad={cap > 5.5}>{(cap - 5.5).toFixed(2)}</td></tr>
        </tbody>
      </table>
      <p class="risk-note">Proposed case re-prices the loan at €42M against the sensitivity valuation. Breaches flag vermilion; headroom stays brass.</p>
      <h2>Risk register</h2>
      <div class="register">
        <div><span>Flood defence · Zone 3</span><b class="ok">mitigated</b></div>
        <div><span>Covenant headroom · ICR {icr.toFixed(2)}×</span><b class="watch">watch</b></div>
        <div><span>Vacancy · {voidMonths} mo void</span><b class="open">open</b></div>
        <div><span>Ground lease · 2031 break</span><b class="ok">mitigated</b></div>
      </div>
      <h2>Approval audit</h2>
      <ol class="audit">
        {#each audit as line}
          <li>{line}</li>
        {/each}
      </ol>
      <div class="headroom">
        <h2>Headroom</h2>
        <div><span>LTV vs 65% cap</span><b>{(65 - ltv).toFixed(1)}pt</b><i class="meter"><i style:transform={`scaleX(${Math.min(1, ltv / 65)})`}></i></i></div>
        <div><span>ICR vs 2.50× floor</span><b>{(icr - 2.5).toFixed(2)}×</b><i class="meter"><i style:transform={`scaleX(${Math.min(1, icr / 4)})`}></i></i></div>
        <div><span>DSCR vs 2.00× floor</span><b>{(dscr - 2).toFixed(2)}×</b><i class="meter"><i style:transform={`scaleX(${Math.min(1, dscr / 3.5)})`}></i></i></div>
      </div>
      <footer class="risk-foot" class:go={committed}>
        <span>{committed ? 'Issued for coordination' : `Gate ${step + 1} of 4 open`}</span>
        <b>{committed ? 'COMMITTED' : 'IN REVIEW'}</b>
      </footer>
    </aside>
  </div>

  <dl class="strip" aria-label="Portfolio telemetry">
    <div><dt>NAV</dt><dd>€{nav.toFixed(1)}M</dd></div>
    <div><dt>Pipeline value</dt><dd>€{(value * 4).toFixed(0)}M</dd></div>
    <div><dt>Avg occ.</dt><dd>{portfolioOcc}%</dd></div>
    <div class="hide-m"><dt>WAULT</dt><dd>6.4 y</dd></div>
    <div class="hide-m"><dt>Approvals</dt><dd>{committed ? '4 / 4' : `${step} / 4`}</dd></div>
  </dl>

  <nav class="tabs" aria-label="Workspace views">
    <button type="button" class:active={tab === 'portfolio'} onclick={() => (tab = 'portfolio')}>Portfolio</button>
    <button type="button" class:active={tab === 'approval'} onclick={() => (tab = 'approval')}>Approval</button>
    <button type="button" class:active={tab === 'risk'} onclick={() => (tab = 'risk')}>Risk</button>
  </nav>
</main>

<style>
  .site {
    --cast: oklch(89% 0.007 95);
    --panel: oklch(94% 0.006 95);
    --joint: oklch(28% 0.012 95);
    --ink: oklch(26% 0.012 95);
    --soft: oklch(48% 0.015 95);
    --brass: oklch(66% 0.11 80);
    --verm: oklch(55% 0.17 30);
    --hair: oklch(28% 0.012 95 / 0.2);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto auto;
    grid-template-areas: 'top' 'body' 'strip' 'tabs';
    overflow-x: clip;
    background: repeating-linear-gradient(90deg, transparent 0 88px, oklch(28% 0.012 95 / 0.05) 88px 90px), var(--cast);
    color: var(--ink);
    font: 400 clamp(0.76rem, 0.82vw, 0.9rem) / 1.45 'Helvetica Neue', Arial, system-ui, sans-serif;
    font-variant-numeric: tabular-nums;
  }
  .beam { grid-area: top; display: flex; flex-wrap: wrap; gap: 0.4rem 1.4rem; align-items: center; justify-content: space-between; padding: 0.7rem 1.1rem; background: var(--joint); color: var(--cast); }
  .brand strong { font-size: clamp(1.1rem, 1.7vw, 1.5rem); font-weight: 800; letter-spacing: 0.18em; }
  .brand small { display: block; font-size: 0.54rem; letter-spacing: 0.3em; color: var(--brass); margin-top: 0.15rem; }
  .beam-read { text-align: right; }
  .beam-read span { display: block; font-size: 0.52rem; letter-spacing: 0.24em; text-transform: uppercase; color: oklch(75% 0.01 95); }
  .beam-read b { font-size: 1.2rem; font-weight: 700; color: var(--brass); }
  .body { grid-area: body; min-height: 0; display: grid; grid-template-columns: 1fr; }
  h2 { margin: 0 0 0.6rem; font-size: 0.64rem; font-weight: 800; letter-spacing: 0.22em; text-transform: uppercase; }
  h2 small { font-weight: 400; letter-spacing: 0.14em; color: var(--soft); }
  .rail { display: flex; flex-direction: column; min-height: 0; gap: 0.6rem; padding: 0.9rem 0.8rem; border-right: 1px solid var(--hair); background: oklch(91% 0.007 95); overflow-y: auto; }
  .plots { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.6rem; }
  .plot { display: grid; grid-template-columns: 1fr auto; gap: 0.15rem 0.6rem; width: 100%; min-height: 108px; text-align: left; background: var(--panel); border: 1px solid var(--hair); border-left: 4px solid var(--hair); padding: 0.55rem 0.7rem; font: inherit; color: inherit; cursor: pointer; }
  .plot.chosen { border-left-color: var(--brass); }
  .p-name { font-weight: 700; font-size: 0.92rem; }
  .p-addr { grid-column: 1 / -1; font-size: 0.66rem; color: var(--soft); }
  .spark { width: 105px; height: 28px; grid-row: 3; }
  .spark polyline { fill: none; stroke: var(--brass); stroke-width: 1.5; }
  .p-nums { grid-row: 3; align-self: center; font-size: 0.66rem; }
  .occ { grid-column: 1 / -1; display: block; height: 3px; background: oklch(28% 0.012 95 / 0.12); }
  .occ > i { display: block; height: 100%; background: var(--brass); transform-origin: left; }
  .p-occ { grid-column: 1 / -1; font-size: 0.6rem; color: var(--soft); }
  .rail-foot { margin-top: auto; padding-top: 0.7rem; border-top: 2px solid var(--joint); display: grid; gap: 0.3rem; }
  .rail-foot div { display: flex; justify-content: space-between; border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .rail-foot span { font-size: 0.58rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft); }
  .rail-foot b { font-size: 0.8rem; }
  .draft { display: flex; flex-direction: column; min-height: 0; min-width: 0; gap: 0.7rem; padding: 0.8rem 1.1rem; overflow-y: auto; }
  .formwork { background: var(--panel); border: 1px solid var(--hair); padding: 0.9rem; box-shadow: 0 20px 40px oklch(28% 0.012 95 / 0.14); }
  .plan-head h1 { margin: 0; font-size: clamp(1.1rem, 1.6vw, 1.45rem); font-weight: 800; }
  .plan-head h1 small { display: block; font-size: 0.6rem; font-weight: 400; letter-spacing: 0.2em; text-transform: uppercase; color: var(--soft); margin-top: 0.25rem; }
  .rail-progress { height: 4px; margin: 0.8rem 0 0.9rem; background: oklch(28% 0.012 95 / 0.12); }
  .rail-progress > span { display: block; height: 100%; background: linear-gradient(90deg, oklch(58% 0.1 75), var(--brass)); transform-origin: left; transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); }
  .step { display: grid; gap: 0.7rem; animation: axis 0.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .step.back { animation-name: axisBack; }
  @keyframes axis { from { opacity: 0.25; transform: translateX(28px); } }
  @keyframes axisBack { from { opacity: 0.25; transform: translateX(-28px); } }
  .lede { margin: 0; color: var(--soft); font-size: 0.8rem; max-width: 56ch; }
  .plate { width: 100%; max-width: 520px; height: auto; background: oklch(97% 0.005 95); border: 1px solid var(--hair); }
  .plate .shell { fill: none; stroke: var(--joint); stroke-width: 2; }
  .plate .core { fill: oklch(28% 0.012 95 / 0.8); }
  .plate .core-t { fill: var(--cast); font: 700 10px Arial, sans-serif; letter-spacing: 0.2em; }
  .plate .axis { stroke: oklch(28% 0.012 95 / 0.25); stroke-dasharray: 4 4; }
  .plate .demise rect { fill: oklch(28% 0.012 95 / 0.06); stroke: var(--soft); stroke-width: 1; cursor: pointer; }
  .plate .demise.on rect { fill: oklch(66% 0.11 80 / 0.3); stroke: var(--brass); stroke-width: 2; }
  .plate .demise text { fill: var(--ink); font: 700 14px Arial, sans-serif; pointer-events: none; }
  .plate .demise .dim-t { font: 400 10px ui-monospace, monospace; fill: var(--soft); }
  .chips { display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; }
  .chips button { min-width: 46px; min-height: 46px; border: 1px solid var(--hair); background: none; font: 700 0.78rem Arial, sans-serif; color: var(--soft); cursor: pointer; }
  .chips button.active { background: var(--joint); border-color: var(--joint); color: var(--brass); }
  .lettable { margin-left: auto; font-size: 0.72rem; font-weight: 700; }
  .field { display: grid; gap: 0.25rem; font-size: 0.64rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft); }
  .field input[type='range'] { width: 100%; min-height: 44px; accent-color: var(--brass); }
  .field input[type='date'], .field input[type='text'], .field select { min-height: 46px; border: 1px solid var(--hair); background: oklch(97% 0.005 95); padding: 0 0.6rem; font: inherit; color: var(--ink); }
  .field em, .err { font-size: 0.68rem; font-style: normal; color: var(--verm); text-transform: none; letter-spacing: 0; }
  .scopes { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
  .scope { min-height: 48px; border: 1px solid var(--hair); background: none; font: inherit; font-size: 0.78rem; color: var(--ink); cursor: pointer; }
  .scope.on { border-color: var(--brass); box-shadow: inset 3px 0 0 var(--brass); font-weight: 700; }
  .gates { display: grid; gap: 0.6rem; }
  .facts { display: grid; gap: 0.35rem; margin: 0; }
  .facts div { display: flex; justify-content: space-between; gap: 1rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.3rem; }
  .facts dt { font-size: 0.6rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft); }
  .facts dd { margin: 0; font-weight: 700; }
  .seal { margin: 0; padding: 0.7rem 0.9rem; border: 1px solid var(--brass); color: oklch(48% 0.1 75); font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; font-size: 0.7rem; }
  .actions { display: flex; gap: 0.5rem; margin-top: 0.7rem; }
  .actions button { flex: 1; min-height: 48px; border: 1px solid var(--joint); background: none; font: 700 0.7rem Arial, sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink); cursor: pointer; }
  .actions button:disabled { opacity: 0.4; cursor: default; }
  .actions .go { background: var(--joint); color: var(--cast); }
  .sensitivity { background: var(--panel); border: 1px solid var(--hair); padding: 0.8rem 0.9rem; }
  .sens-grid { display: grid; gap: 0.5rem; }
  .sens-grid label { display: grid; gap: 0.15rem; font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--soft); }
  .sens-grid input { width: 100%; min-height: 44px; accent-color: var(--brass); }
  .sens-out { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; margin: 0.7rem 0 0; }
  .sens-out dt { font-size: 0.56rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--soft); }
  .sens-out dd { margin: 0; font-weight: 800; font-size: 1.05rem; }
  .sens-out dd.up { color: oklch(50% 0.1 150); }
  .sens-out dd.down { color: var(--verm); }
  .risk { display: flex; flex-direction: column; min-height: 0; gap: 0.6rem; padding: 0.9rem; border-left: 1px solid var(--hair); background: oklch(91% 0.007 95); overflow-y: auto; }
  .cov { width: 100%; border-collapse: collapse; font-size: 0.72rem; }
  .cov th { text-align: left; font-size: 0.56rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft); border-bottom: 2px solid var(--joint); padding: 0.3rem 0.4rem; }
  .cov td { border-bottom: 1px solid var(--hair); padding: 0.45rem 0.4rem; }
  .cov td:last-child { font-weight: 700; color: oklch(50% 0.1 150); }
  .cov td.bad { color: var(--verm); }
  .risk-note { margin: 0; font-size: 0.7rem; color: var(--soft); }
  .register { display: grid; gap: 0.3rem; margin-bottom: 0.4rem; }
  .register div { display: flex; justify-content: space-between; gap: 0.6rem; align-items: center; border: 1px solid var(--hair); background: var(--panel); padding: 0.4rem 0.6rem; font-size: 0.68rem; }
  .register b { font-size: 0.56rem; letter-spacing: 0.14em; text-transform: uppercase; padding: 0.16rem 0.45rem; border: 1px solid currentColor; border-radius: 999px; }
  .register b.ok { color: oklch(50% 0.1 150); }
  .register b.watch { color: oklch(58% 0.11 78); }
  .register b.open { color: var(--verm); }
  .audit { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; font: 400 0.64rem ui-monospace, monospace; color: var(--soft); }
  .audit li { border-left: 3px solid var(--brass); padding: 0.25rem 0.5rem; background: var(--panel); }
  .headroom { display: grid; gap: 0.4rem; margin-top: 0.4rem; }
  .headroom h2 { margin: 0; }
  .headroom div { display: grid; grid-template-columns: 1fr auto; gap: 0.2rem 0.6rem; align-items: center; font-size: 0.64rem; color: var(--soft); }
  .headroom .meter { grid-column: 1 / -1; display: block; height: 3px; background: oklch(28% 0.012 95 / 0.12); }
  .headroom .meter > i { display: block; height: 100%; background: var(--brass); transform-origin: left; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
  .headroom b { color: var(--ink); }
  .risk-foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; padding-top: 0.7rem; border-top: 2px solid var(--joint); }
  .risk-foot span { font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft); }
  .risk-foot b { font-size: 0.72rem; letter-spacing: 0.18em; color: var(--brass); }
  .risk-foot.go b { color: oklch(50% 0.1 150); }
  .strip { grid-area: strip; margin: 0; display: grid; grid-template-columns: repeat(3, auto); gap: 0.3rem 1.4rem; justify-content: space-between; padding: 0.5rem 1.1rem; border-top: 2px solid var(--joint); background: var(--panel); }
  .strip dt { font-size: 0.52rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--soft); }
  .strip dd { margin: 0; font-weight: 700; font-size: 0.92rem; }
  .strip .hide-m { display: none; }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); background: var(--panel); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: none; font: 700 0.66rem Arial, sans-serif; letter-spacing: 0.22em; text-transform: uppercase; color: var(--soft); cursor: pointer; }
  .tabs button.active { color: var(--ink); box-shadow: inset 0 3px 0 var(--brass); }
  .hide-m { display: none; }
  @media (min-width: 768px) {
    .strip { grid-template-columns: repeat(5, auto); }
    .strip .hide-m { display: block; }
    .sens-grid { grid-template-columns: repeat(3, 1fr); }
    .gates { grid-template-columns: repeat(3, 1fr); }
  }
  @media (min-width: 1200px) {
    .site { grid-template-rows: auto 1fr auto; grid-template-areas: 'top' 'body' 'strip'; }
    .tabs { display: none; }
    .body { grid-template-columns: 300px minmax(0, 1fr) 330px; }
    .rail.hide-m, .draft.hide-m, .risk.hide-m { display: flex; }
  }
  @media (hover: hover) and (pointer: fine) {
    .plot:hover { border-left-color: var(--brass); }
    .plate .demise:hover rect { stroke: var(--brass); }
    .actions .go:hover:not(:disabled) { background: oklch(38% 0.015 95); }
    .chips button:hover:not(.active) { border-color: var(--brass); color: var(--ink); }
    .tabs button:hover:not(.active) { color: var(--brass); }
  }
  @media (prefers-reduced-motion: reduce) {
    .step { animation: none; }
    .rail-progress > span { transition: none; }
  }
</style>
