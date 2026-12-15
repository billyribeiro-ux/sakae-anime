<script lang="ts">
  import gsap from 'gsap';
  import { Flip } from 'gsap/Flip';
  import { tick } from 'svelte';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Flip);

  type JobState = 'render' | 'queued' | 'held' | 'done';
  type Job = { id: string; reel: string; title: string; state: JobState; frames: number; total: number; node: string; eta: string };
  type View = 'queue' | 'grade' | 'farm';

  let jobs = $state<Job[]>([
    { id: 'j1', reel: 'R-014', title: 'Night Harbor — grade v3', state: 'render', frames: 18240, total: 24000, node: 'GATE-02', eta: '00:14:52' },
    { id: 'j2', reel: 'R-015', title: 'Dune Interiors — denoise', state: 'queued', frames: 0, total: 18400, node: 'GATE-05', eta: '00:22:10' },
    { id: 'j3', reel: 'R-016', title: 'Title sequence — comp', state: 'queued', frames: 0, total: 6200, node: 'GATE-01', eta: '00:09:41' },
    { id: 'j4', reel: 'R-012', title: 'Rain Plate — cleanup', state: 'held', frames: 9100, total: 12800, node: 'GATE-03', eta: '—' },
    { id: 'j5', reel: 'R-011', title: 'Reel 2 — final print', state: 'done', frames: 21600, total: 21600, node: 'GATE-04', eta: '00:00:00' }
  ]);
  let view = $state<View>('queue');
  let selectedId = $state('j1');
  let fps = $state(47.8);
  let gpu = $state(82);
  let lift = $state(4);
  let gamma = $state(0);
  let gain = $state(-3);

  const selected = $derived(jobs.find((j) => j.id === selectedId) ?? jobs[0]);
  const queued = $derived(jobs.filter((j) => j.state === 'queued').length);
  const rendering = $derived(jobs.filter((j) => j.state === 'render').length);

  function select(id: string) {
    selectedId = id;
    if (matchMedia('(max-width: 1199px)').matches) view = 'grade';
  }
  function toggleHold(job: Job) {
    job.state = job.state === 'held' ? 'queued' : job.state === 'render' ? 'held' : job.state === 'queued' ? 'held' : job.state;
  }
  async function promote(job: Job) {
    if (jobs[0].id === job.id || job.state === 'done') return;
    const state = Flip.getState('[data-reel]');
    jobs = [job, ...jobs.filter((j) => j.id !== job.id)];
    await tick();
    Flip.from(state, { duration: 0.55, ease: 'power2.inOut', targets: '[data-reel]' });
  }
  function tickFarm() {
    fps = Math.round((44 + Math.random() * 8) * 10) / 10;
    gpu = Math.min(97, Math.max(58, gpu + Math.round(Math.random() * 10 - 5)));
    for (const j of jobs) {
      if (j.state === 'render') {
        j.frames = Math.min(j.total, j.frames + Math.round(fps * 1.2));
        if (j.frames >= j.total) j.state = 'done';
      }
    }
  }

  const booth: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 26, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07, clearProps: 'transform' });
      gsap.to('[data-gate]', { opacity: 0.35, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickFarm, 1200);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') view = 'queue';
      if (e.key === '2') view = 'grade';
      if (e.key === '3') view = 'farm';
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

  const stateLabel: Record<JobState, string> = { render: 'RENDERING', queued: 'QUEUED', held: 'HELD', done: 'PRINTED' };
</script>

<main class="booth" {@attach booth}>
  <header class="top" data-enter>
    <div class="brand">
      <span class="lamp" data-gate aria-hidden="true"></span>
      <strong>SILVERGATE&nbsp;POST</strong>
      <small>PROJECTION BOOTH · SUITE 04</small>
    </div>
    <div class="feed" aria-live="off">
      <span><b>{fps.toFixed(1)}</b> fps</span>
      <span><b>{gpu}%</b> gpu</span>
      <span><b>{queued}</b> queued</span>
    </div>
  </header>

  <nav class="rail" aria-label="Console sections">
    <button type="button" class:active={view === 'queue'} onclick={() => (view = 'queue')}>Queue</button>
    <button type="button" class:active={view === 'grade'} onclick={() => (view = 'grade')}>Grade</button>
    <button type="button" class:active={view === 'farm'} onclick={() => (view = 'farm')}>Farm</button>
  </nav>

  {#snippet jobCard(job: Job)}
    <article class="reel" data-reel data-enter class:held={job.state === 'held'} class:done={job.state === 'done'}>
      <button type="button" class="pick" onclick={() => select(job.id)} aria-pressed={selectedId === job.id}>
        <span class="perf" aria-hidden="true"></span>
        <span class="ident">
          <b>{job.reel}</b>
          <i>{job.title}</i>
        </span>
        <span class="state">{stateLabel[job.state]}</span>
      </button>
      <div class="meter" aria-hidden="true"><span style:transform={`scaleX(${job.frames / job.total})`}></span></div>
      <div class="row">
        <span class="nums">{job.frames.toLocaleString()} / {job.total.toLocaleString()} fr · {job.node} · ETA {job.eta}</span>
        <span class="ops">
          {#if job.state !== 'done'}
            <button type="button" onclick={() => toggleHold(job)}>{job.state === 'held' ? 'Resume' : 'Hold'}</button>
            <button type="button" onclick={() => promote(job)} disabled={jobs[0].id === job.id}>Front</button>
          {/if}
        </span>
      </div>
    </article>
  {/snippet}

  {#snippet wheels()}
    <div class="wheels">
      <label class="wheel"><span>Lift</span><input type="range" min="-20" max="20" bind:value={lift} /><output>{lift > 0 ? '+' : ''}{lift}</output></label>
      <label class="wheel"><span>Gamma</span><input type="range" min="-20" max="20" bind:value={gamma} /><output>{gamma > 0 ? '+' : ''}{gamma}</output></label>
      <label class="wheel"><span>Gain</span><input type="range" min="-20" max="20" bind:value={gain} /><output>{gain > 0 ? '+' : ''}{gain}</output></label>
    </div>
  {/snippet}

  <div class="stage">
    {#if view === 'queue'}
      <section class="queue" aria-label="Render queue">
        <h1 data-enter>Job queue <small>{rendering} gate live · {jobs.length} reels</small></h1>
        <div class="reels">
          {#each jobs as job (job.id)}
            {@render jobCard(job)}
          {/each}
        </div>
      </section>
      <aside class="inspector" aria-label="Selected reel inspector">
        <h2 data-enter>{selected.reel} <small>{selected.title}</small></h2>
        <div class="frame" data-enter style:filter={`brightness(${1 + gain / 60}) contrast(${1 + gamma / 50}) sepia(${0.24 + lift / 90})`}>
          <span class="slate">{selected.reel} · {selected.node} · 2.39:1</span>
        </div>
        {@render wheels()}
        <dl class="spec" data-enter>
          <div><dt>State</dt><dd>{stateLabel[selected.state]}</dd></div>
          <div><dt>Frames</dt><dd>{selected.frames.toLocaleString()} / {selected.total.toLocaleString()}</dd></div>
          <div><dt>ETA</dt><dd>{selected.eta}</dd></div>
        </dl>
      </aside>
    {:else if view === 'grade'}
      <section class="grade" aria-label="Color grading bench">
        <h1 data-enter>Grade bench <small>{selected.reel} · {selected.title}</small></h1>
        <div class="frame wide" data-enter style:filter={`brightness(${1 + gain / 60}) contrast(${1 + gamma / 50}) sepia(${0.24 + lift / 90})`}>
          <span class="slate">{selected.reel} · LUT “TUNGSTEN 2383” · 2.39:1</span>
        </div>
        {@render wheels()}
        <p class="note" data-enter>Wheel values ride the print stock live. Hold a reel to freeze its gate; promote to splice it to the front of the queue.</p>
      </section>
    {:else}
      <section class="farm" aria-label="Render farm nodes">
        <h1 data-enter>Farm gates <small>{rendering} rendering · {queued} queued</small></h1>
        <ul class="nodes">
          {#each ['GATE-01', 'GATE-02', 'GATE-03', 'GATE-04', 'GATE-05'] as node, i}
            <li data-enter>
              <b>{node}</b>
              <span class="meter" aria-hidden="true"><span style:transform={`scaleX(${(gpu + i * 7) % 100 / 100})`}></span></span>
              <small>{(gpu + i * 7) % 100}% load · {(62 + i * 3)}°C · 48 GB</small>
            </li>
          {/each}
        </ul>
      </section>
    {/if}
  </div>
</main>

<style>
  .booth {
    --ink: oklch(15% 0.02 60);
    --panel: oklch(20% 0.025 62);
    --line: oklch(88% 0.03 80 / 0.16);
    --ivory: oklch(92% 0.025 82);
    --dim: oklch(72% 0.03 75);
    --tungsten: oklch(78% 0.14 62);
    --ember: oklch(66% 0.17 40);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto auto 1fr;
    grid-template-areas: 'top' 'rail' 'stage';
    overflow-x: clip;
    background:
      radial-gradient(120% 70% at 70% -10%, oklch(30% 0.05 60 / 0.55), transparent 60%),
      var(--ink);
    color: var(--ivory);
    font: 500 clamp(0.8rem, 0.9vw, 0.95rem) / 1.45 ui-monospace, monospace;
  }
  .booth::after {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    opacity: 0.05;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
  }
  .top { grid-area: top; display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; align-items: center; justify-content: space-between; padding: 0.8rem 1rem; border-bottom: 1px solid var(--line); }
  .brand { display: flex; align-items: center; gap: 0.6rem; letter-spacing: 0.14em; }
  .brand small { color: var(--dim); letter-spacing: 0.18em; font-size: 0.62rem; }
  .lamp { width: 10px; height: 10px; border-radius: 50%; background: var(--tungsten); box-shadow: 0 0 14px var(--tungsten); }
  .feed { display: flex; gap: 1rem; color: var(--dim); font-size: 0.72rem; letter-spacing: 0.08em; }
  .feed b { color: var(--tungsten); font-variant-numeric: tabular-nums; display: inline-block; min-width: 3ch; text-align: right; }
  .rail { grid-area: rail; position: sticky; bottom: 0; z-index: 5; display: flex; border-top: 1px solid var(--line); background: oklch(17% 0.02 60 / 0.96); backdrop-filter: blur(6px); padding-bottom: env(safe-area-inset-bottom); }
  .rail button { flex: 1; min-height: 56px; background: none; border: 0; color: var(--dim); font: inherit; letter-spacing: 0.2em; text-transform: uppercase; cursor: pointer; border-top: 2px solid transparent; }
  .rail button.active { color: var(--tungsten); border-top-color: var(--tungsten); }
  .stage { grid-area: stage; min-height: 0; overflow-y: auto; padding: 1rem; display: grid; gap: 1.2rem; align-content: start; }
  h1 { font: 700 clamp(1.15rem, 2vw, 1.6rem) / 1.2 Georgia, serif; letter-spacing: 0.02em; margin: 0 0 0.8rem; }
  h1 small, h2 small { display: block; font: 500 0.68rem ui-monospace, monospace; color: var(--dim); letter-spacing: 0.16em; text-transform: uppercase; margin-top: 0.3rem; }
  h2 { font: 700 1.05rem Georgia, serif; margin: 0 0 0.7rem; }
  .reels { display: grid; gap: 0.7rem; }
  .reel { background: var(--panel); border: 1px solid var(--line); border-radius: 6px; padding: 0.55rem 0.7rem 0.65rem; }
  .reel.held { opacity: 0.72; }
  .reel.done { border-color: oklch(70% 0.1 150 / 0.35); }
  .pick { display: flex; align-items: center; gap: 0.7rem; width: 100%; min-height: 48px; background: none; border: 0; color: inherit; font: inherit; text-align: left; cursor: pointer; padding: 0; }
  .perf { flex: none; width: 12px; align-self: stretch; background: repeating-linear-gradient(180deg, var(--line) 0 7px, transparent 7px 14px); border-radius: 2px; }
  .ident { flex: 1; min-width: 0; display: grid; }
  .ident b { color: var(--tungsten); letter-spacing: 0.12em; font-size: 0.78rem; }
  .ident i { font: italic 400 0.92rem Georgia, serif; color: var(--ivory); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .state { flex: none; font-size: 0.6rem; letter-spacing: 0.18em; color: var(--dim); border: 1px solid var(--line); border-radius: 999px; padding: 0.28rem 0.55rem; }
  .meter { display: block; height: 4px; margin: 0.5rem 0 0.45rem; background: oklch(30% 0.02 60); border-radius: 2px; overflow: hidden; }
  .meter > span { display: block; height: 100%; background: linear-gradient(90deg, var(--ember), var(--tungsten)); transform-origin: left; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
  .row { display: flex; flex-wrap: wrap; gap: 0.4rem 0.8rem; align-items: center; justify-content: space-between; }
  .nums { color: var(--dim); font-size: 0.68rem; letter-spacing: 0.05em; font-variant-numeric: tabular-nums; }
  .ops { display: flex; gap: 0.4rem; }
  .ops button { min-width: 64px; min-height: 44px; background: none; border: 1px solid var(--line); border-radius: 4px; color: var(--ivory); font: inherit; font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; }
  .ops button:disabled { opacity: 0.35; cursor: default; }
  .inspector { display: none; }
  .frame { position: relative; aspect-ratio: 2.39 / 1; border-radius: 4px; border: 1px solid var(--line); background: linear-gradient(180deg, oklch(38% 0.07 55) 0%, oklch(24% 0.05 250) 55%, oklch(13% 0.02 250) 100%); overflow: hidden; }
  .frame::before { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 90% at 68% 30%, oklch(80% 0.13 65 / 0.5), transparent 70%); }
  .slate { position: absolute; left: 0.6rem; bottom: 0.45rem; font-size: 0.6rem; letter-spacing: 0.16em; color: oklch(92% 0.02 80 / 0.85); }
  .wheels { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; margin-top: 0.8rem; }
  .wheel { display: grid; justify-items: center; gap: 0.35rem; background: var(--panel); border: 1px solid var(--line); border-radius: 6px; padding: 0.6rem 0.4rem; font-size: 0.62rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--dim); }
  .wheel input { width: 100%; accent-color: var(--tungsten); min-height: 44px; }
  .wheel output { color: var(--tungsten); font-variant-numeric: tabular-nums; }
  .spec { display: grid; gap: 0.35rem; margin: 0.9rem 0 0; }
  .spec div { display: flex; justify-content: space-between; border-bottom: 1px dashed var(--line); padding-bottom: 0.3rem; }
  .spec dt { color: var(--dim); font-size: 0.66rem; letter-spacing: 0.16em; text-transform: uppercase; }
  .spec dd { margin: 0; font-variant-numeric: tabular-nums; }
  .note { color: var(--dim); font-size: 0.72rem; max-width: 46ch; }
  .nodes { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.6rem; }
  .nodes li { display: grid; grid-template-columns: 5.5rem 1fr; gap: 0.3rem 0.8rem; align-items: center; background: var(--panel); border: 1px solid var(--line); border-radius: 6px; padding: 0.7rem 0.8rem; }
  .nodes b { color: var(--tungsten); letter-spacing: 0.12em; font-size: 0.74rem; }
  .nodes small { grid-column: 1 / -1; color: var(--dim); font-size: 0.66rem; font-variant-numeric: tabular-nums; }
  @media (min-width: 768px) {
    .stage { padding: 1.4rem 1.8rem; }
    .reels { grid-template-columns: 1fr 1fr; }
    .nodes { grid-template-columns: 1fr 1fr; }
  }
  @media (min-width: 1200px) {
    .booth { grid-template-columns: 176px 1fr; grid-template-rows: auto 1fr; grid-template-areas: 'top top' 'rail stage'; }
    .rail { position: static; flex-direction: column; border-top: 0; border-right: 1px solid var(--line); padding: 1rem 0.6rem; gap: 0.3rem; background: none; backdrop-filter: none; }
    .rail button { flex: none; min-height: 48px; border: 1px solid transparent; border-radius: 4px; text-align: left; padding-inline: 0.9rem; }
    .rail button.active { border-color: var(--line); background: var(--panel); }
    .stage { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); padding: 1.6rem 2rem; }
    .stage > .queue { grid-column: 1; }
    .inspector { display: block; grid-column: 2; align-self: start; position: sticky; top: 0; background: var(--panel); border: 1px solid var(--line); border-radius: 8px; padding: 1.1rem; }
    .reels { grid-template-columns: 1fr; }
    .grade, .farm { grid-column: 1 / -1; max-width: 900px; }
    .frame.wide { max-width: 760px; }
    .nodes { grid-template-columns: repeat(3, 1fr); }
  }
  @media (hover: hover) and (pointer: fine) {
    .ops button:hover:not(:disabled) { border-color: var(--tungsten); color: var(--tungsten); }
    .rail button:hover { color: var(--ivory); }
    .pick:hover .ident i { color: var(--tungsten); }
  }
  @media (prefers-reduced-motion: reduce) {
    .meter > span { transition: none; }
    .lamp { box-shadow: none; }
  }
</style>
