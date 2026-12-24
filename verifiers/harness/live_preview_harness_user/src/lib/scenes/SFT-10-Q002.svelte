<script lang="ts">
  import gsap from 'gsap';
  import { Flip } from 'gsap/Flip';
  import { tick } from 'svelte';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Flip);

  const STAGES = ['Draft', 'Copyedit', 'Layout', 'Proof'];
  const SECTIONS = ['Front', 'Features', 'Culture', 'Review'];
  type Story = { id: string; title: string; section: string; assignee: string; words: number; target: number; days: number; folio: number; stage: number; locked: boolean };
  type Check = { label: string; done: boolean };

  let stories = $state<Story[]>([
    { id: 's01', title: 'The Grid Is a Promise', section: 'Front', assignee: 'R. Aebischer', words: 1840, target: 2200, days: 2, folio: 12, stage: 0, locked: false },
    { id: 's02', title: 'Ink, Paper, Pressure', section: 'Features', assignee: 'M. Steiner', words: 620, target: 1800, days: 6, folio: 18, stage: 0, locked: false },
    { id: 's03', title: 'A Red Margin', section: 'Culture', assignee: 'S. Brun', words: 410, target: 900, days: 9, folio: 31, stage: 0, locked: false },
    { id: 's04', title: 'Notes on Baseline', section: 'Features', assignee: 'T. Keller', words: 1420, target: 1600, days: 1, folio: 24, stage: 1, locked: false },
    { id: 's05', title: 'Chase & Quoin', section: 'Review', assignee: 'H. Weber', words: 1980, target: 2100, days: 4, folio: 36, stage: 1, locked: false },
    { id: 's06', title: 'The Folio Dance', section: 'Culture', assignee: 'L. Ott', words: 860, target: 1100, days: 7, folio: 42, stage: 1, locked: false },
    { id: 's07', title: 'Twelve Columns', section: 'Front', assignee: 'R. Aebischer', words: 1180, target: 1200, days: 3, folio: 8, stage: 2, locked: false },
    { id: 's08', title: 'Proof by Lamplight', section: 'Features', assignee: 'M. Steiner', words: 1650, target: 1700, days: 2, folio: 48, stage: 2, locked: false },
    { id: 's09', title: 'Crop Marks at Dawn', section: 'Review', assignee: 'S. Brun', words: 890, target: 950, days: 5, folio: 55, stage: 2, locked: false },
    { id: 's10', title: 'Masthead, Set in Iron', section: 'Front', assignee: 'T. Keller', words: 2300, target: 2300, days: 1, folio: 4, stage: 3, locked: false },
    { id: 's11', title: 'The Longform Ledger', section: 'Features', assignee: 'H. Weber', words: 3120, target: 3200, days: 2, folio: 60, stage: 3, locked: false },
    { id: 's12', title: 'Letters to the Compositor', section: 'Culture', assignee: 'L. Ott', words: 720, target: 800, days: 8, folio: 66, stage: 3, locked: false },
    { id: 's16', title: 'The Pressroom at Night', section: 'Features', assignee: 'L. Ott', words: 300, target: 1400, days: 11, folio: 70, stage: 0, locked: false },
    { id: 's17', title: 'Kerning the Masthead', section: 'Review', assignee: 'T. Keller', words: 1200, target: 1500, days: 6, folio: 72, stage: 1, locked: false },
    { id: 's18', title: 'Bleed, Trim, Repeat', section: 'Front', assignee: 'H. Weber', words: 980, target: 1000, days: 4, folio: 74, stage: 2, locked: false },
    { id: 's19', title: 'Compositor’s Errata', section: 'Culture', assignee: 'M. Steiner', words: 640, target: 700, days: 3, folio: 76, stage: 3, locked: false },
    { id: 's13', title: 'Issue № 46 — Retrospective', section: 'Review', assignee: 'R. Aebischer', words: 2100, target: 2100, days: 0, folio: 2, stage: 3, locked: true },
    { id: 's14', title: 'Paper Stocks of the North', section: 'Features', assignee: 'M. Steiner', words: 1480, target: 1480, days: 0, folio: 6, stage: 3, locked: true },
    { id: 's15', title: 'On Signal Red', section: 'Culture', assignee: 'S. Brun', words: 840, target: 840, days: 0, folio: 10, stage: 3, locked: true }
  ]);
  let checks = $state<Check[]>([
    { label: 'Masthead folio verified', done: true },
    { label: 'Color bars calibrated', done: true },
    { label: 'Bleed & crop marks', done: false },
    { label: 'Jump lines resolved', done: false },
    { label: 'Barcode block placed', done: false }
  ]);
  let tab = $state<'pipeline' | 'spread' | 'sections'>('pipeline');
  let section = $state('All');
  let query = $state('');
  let sort = $state<'deadline' | 'words' | 'title'>('deadline');
  let wordsSet = $state(12840);
  let velocity = $state<number[]>([52, 58, 61, 55, 63, 70, 66, 72, 68, 75, 80, 74, 78, 82, 77, 84, 88, 81, 86, 90, 85, 92, 89, 94]);

  const locked = $derived(stories.filter((s) => s.locked));
  const checksDone = $derived(checks.filter((c) => c.done).length);
  const ready = $derived(checksDone === checks.length);
  const spark = $derived(velocity.map((v, i) => `${(i * 156) / 23},${38 - ((v - 40) / 60) * 34}`).join(' '));

  function initials(name: string) {
    return name.split(' ').map((p) => p[0]).join('').slice(0, 2);
  }
  function storiesIn(stage: number) {
    let list = stories.filter((s) => s.stage === stage && !s.locked);
    if (section !== 'All') list = list.filter((s) => s.section === section);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((s) => (s.title + s.assignee).toLowerCase().includes(q));
    return [...list].sort((a, b) =>
      sort === 'deadline' ? a.days - b.days : sort === 'words' ? b.words - a.words : a.title.localeCompare(b.title)
    );
  }
  function stageWords(stage: number) {
    return stories.filter((s) => s.stage === stage && !s.locked).reduce((n, s) => n + s.words, 0);
  }
  function sectionCount(sec: string) {
    return stories.filter((s) => s.section === sec && !s.locked).length;
  }
  function sectionLocked(sec: string) {
    const all = stories.filter((s) => s.section === sec);
    return all.filter((s) => s.locked).length / all.length;
  }
  async function advance(story: Story) {
    const state = Flip.getState('[data-story]');
    if (story.stage < 3) story.stage += 1;
    else story.locked = true;
    await tick();
    Flip.from(state, { duration: 0.45, ease: 'power2.inOut', targets: '[data-story]' });
  }
  function spreadBlock(i: number, words: number) {
    const span = words > 1500 ? 6 : words > 900 ? 4 : 3;
    const pageX = i % 2 === 0 ? 14 : 174;
    const slot = Math.floor(i / 2);
    return { x: pageX + ((slot * 5) % 9) * 12, y: 20 + Math.floor(slot / 2) * 52, w: span * 12 - 3, h: 44 };
  }
  function tickPress() {
    wordsSet += 3 + Math.floor(Math.random() * 15);
    const last = velocity[velocity.length - 1];
    velocity = [...velocity.slice(1), Math.min(100, Math.max(40, last + Math.round(Math.random() * 14 - 7)))];
  }

  const room: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 18, duration: 0.45, ease: 'power2.out', stagger: 0.03, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickPress, 1400);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') tab = 'pipeline';
      if (e.key === '2') tab = 'spread';
      if (e.key === '3') tab = 'sections';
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

<main class="press" class:view-spread={tab === 'spread'} class:view-sections={tab === 'sections'} {@attach room}>
  <header class="masthead" data-enter>
    <div class="name">
      <span class="crop" aria-hidden="true"></span>
      <strong>SATZWERK</strong>
      <span class="issue">Issue № 47 · December 2026 · Editorial Operations</span>
    </div>
    <dl class="mast-stats">
      <div><dt>Words set</dt><dd>{wordsSet.toLocaleString()}</dd></div>
      <div><dt>Locked</dt><dd>{locked.length} / {stories.length}</dd></div>
      <div><dt>Press in</dt><dd>12d 06h</dd></div>
    </dl>
  </header>

  <div class="body">
    <nav class="rail" aria-label="Issue sections">
      <h2>Sections</h2>
      <button type="button" class="sec" class:active={section === 'All'} onclick={() => { section = 'All'; tab = 'pipeline'; }}>
        <span>All sections</span><b>{stories.filter((s) => !s.locked).length}</b>
      </button>
      {#each SECTIONS as sec}
        <button type="button" class="sec" class:active={section === sec} onclick={() => { section = sec; tab = 'pipeline'; }}>
          <span>{sec}</span><b>{sectionCount(sec)}</b>
          <i class="meter" aria-hidden="true"><i style:transform={`scaleX(${sectionLocked(sec)})`}></i></i>
        </button>
      {/each}
      <div class="rail-foot">
        <h3>Print specs</h3>
        <dl>
          <div><dt>Stock</dt><dd>Munken Pure 120 g</dd></div>
          <div><dt>Run</dt><dd>18,500 copies</dd></div>
          <div><dt>Trim</dt><dd>240 × 320 mm</dd></div>
          <div><dt>Binding</dt><dd>Section-sewn</dd></div>
        </dl>
      </div>
    </nav>

    <section class="pipeline" aria-label="Editorial pipeline">
      <div class="toolbar" data-enter>
        <input type="search" bind:value={query} placeholder="Filter stories or assignees…" aria-label="Filter stories" />
        <select bind:value={sort} aria-label="Sort stories">
          <option value="deadline">Sort · deadline</option>
          <option value="words">Sort · word count</option>
          <option value="title">Sort · title</option>
        </select>
        <span class="result">{stories.filter((s) => !s.locked).length} in pipeline</span>
      </div>
      <div class="cols">
        {#each STAGES as stage, s}
          <section class="col" data-enter aria-label={stage}>
            <h2><span>{String(s + 1).padStart(2, '0')}</span>{stage}<em>{storiesIn(s).length}</em></h2>
            <div class="cards">
              {#each storiesIn(s) as story (story.id)}
                <article class="card" data-story>
                  <div class="card-top">
                    <h3>{story.title}</h3>
                    <span class="badge" class:urgent={story.days <= 3}>{story.days}d</span>
                  </div>
                  <p class="tagline">{story.section} · folio {story.folio}</p>
                  <div class="prog">
                    <i class="meter" aria-hidden="true"><i style:transform={`scaleX(${story.words / story.target})`}></i></i>
                    <span>{story.words.toLocaleString()} / {story.target.toLocaleString()} w</span>
                  </div>
                  <div class="card-foot">
                    <span class="chip"><i>{initials(story.assignee)}</i>{story.assignee}</span>
                    <button type="button" onclick={() => advance(story)}>{s === 3 ? 'Lock ✓' : 'Advance →'}</button>
                  </div>
                </article>
              {/each}
            </div>
            <footer class="col-foot">{stageWords(s).toLocaleString()} words in stage</footer>
          </section>
        {/each}
      </div>
    </section>

    <aside class="proof" aria-label="Spread and proofing">
      <h2>Spread preview <em>12-col · facing pages</em></h2>
      <svg class="spread" viewBox="0 0 320 210" role="img" aria-label="Issue spread schematic with {locked.length} locked blocks">
        <rect x="8" y="6" width="148" height="198" class="page" />
        <rect x="164" y="6" width="148" height="198" class="page" />
        {#each Array(11) as _, c}
          <line x1={14 + (c + 1) * 12} y1="10" x2={14 + (c + 1) * 12} y2="200" class="gridline" />
          <line x1={170 + (c + 1) * 12} y1="10" x2={170 + (c + 1) * 12} y2="200" class="gridline" />
        {/each}
        {#each locked as story, i (story.id)}
          {const b = spreadBlock(i, story.words)}
          <g class="block">
            <rect x={b.x} y={b.y} width={b.w} height={b.h} />
            <text x={b.x + 4} y={b.y + 13}>{story.folio}</text>
            <text x={b.x + 4} y={b.y + 27} class="bt">{story.title.slice(0, Math.floor(b.w / 5.2))}</text>
          </g>
        {/each}
      </svg>
      <h2>Proofing checklist <em>{checksDone}/{checks.length}</em></h2>
      <ul class="checks">
        {#each checks as check}
          <li>
            <label class="check" class:done={check.done}>
              <input type="checkbox" bind:checked={check.done} />
              <span>{check.label}</span>
            </label>
          </li>
        {/each}
      </ul>
      <footer class="ready" class:go={ready}>
        <i class="meter" aria-hidden="true"><i style:transform={`scaleX(${checksDone / checks.length})`}></i></i>
        <span>{ready ? 'Issue ready for press' : `${checks.length - checksDone} checks outstanding`}</span>
      </footer>
    </aside>
  </div>

  <dl class="strip" aria-label="Issue velocity telemetry">
    <div class="cell"><dt>Words set today</dt><dd>{wordsSet.toLocaleString()}</dd></div>
    <div class="cell wide">
      <dt>Velocity · words/min</dt>
      <svg viewBox="0 0 156 40" class="spark" aria-hidden="true"><polyline points={spark} /></svg>
    </div>
    <div class="cell"><dt>Locked</dt><dd>{locked.length} / {stories.length}</dd></div>
    <div class="cell"><dt>Avg cycle</dt><dd>4.2 d</dd></div>
    <div class="cell"><dt>Press deadline</dt><dd>Dec 23 · 06:00</dd></div>
  </dl>

  <nav class="tabs" aria-label="Console views">
    <button type="button" class:active={tab === 'pipeline'} onclick={() => (tab = 'pipeline')}>Pipeline</button>
    <button type="button" class:active={tab === 'spread'} onclick={() => (tab = 'spread')}>Spread</button>
    <button type="button" class:active={tab === 'sections'} onclick={() => (tab = 'sections')}>Sections</button>
  </nav>
</main>

<style>
  .press {
    --stock: oklch(96.5% 0.005 90);
    --surface: oklch(94% 0.005 90);
    --card: oklch(99% 0.003 90);
    --ink: oklch(19% 0.01 260);
    --soft: oklch(45% 0.015 260);
    --red: oklch(56% 0.22 27);
    --hair: oklch(19% 0.01 260 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto auto;
    grid-template-areas: 'top' 'body' 'strip' 'tabs';
    overflow-x: clip;
    background: var(--stock);
    color: var(--ink);
    font: 400 clamp(0.78rem, 0.85vw, 0.9rem) / 1.45 'Helvetica Neue', Arial, system-ui, sans-serif;
    font-variant-numeric: tabular-nums;
  }
  .masthead { grid-area: top; display: flex; flex-wrap: wrap; gap: 0.4rem 1.6rem; align-items: center; justify-content: space-between; padding: 0.7rem 1.1rem; border-bottom: 2px solid var(--ink); background: var(--card); }
  .name { display: flex; align-items: baseline; gap: 0.6rem; flex-wrap: wrap; }
  .name strong { font-size: clamp(1.25rem, 1.9vw, 1.7rem); font-weight: 800; letter-spacing: -0.02em; }
  .issue { font-size: 0.62rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft); }
  .crop { width: 12px; height: 12px; flex: none; align-self: center; background: linear-gradient(var(--red), var(--red)) center / 100% 2px no-repeat, linear-gradient(var(--red), var(--red)) center / 2px 100% no-repeat; animation: register 1.6s ease-in-out infinite; }
  @keyframes register { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
  .mast-stats { display: flex; gap: 1.6rem; margin: 0; }
  .mast-stats dt, .strip dt { font-size: 0.56rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--soft); }
  .mast-stats dd { margin: 0; font-weight: 700; font-size: 1rem; }
  .body { grid-area: body; min-height: 0; display: grid; grid-template-columns: 1fr; }
  .rail { display: none; flex-direction: column; min-height: 0; border-right: 1px solid var(--hair); background: var(--surface); padding: 0.9rem 0.8rem; gap: 0.4rem; overflow-y: auto; }
  .rail h2, .proof h2 { margin: 0 0 0.5rem; font-size: 0.66rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; }
  .sec { display: grid; grid-template-columns: 1fr auto; gap: 0.2rem 0.6rem; align-items: center; min-height: 48px; background: none; border: 1px solid transparent; border-bottom: 1px solid var(--hair); padding: 0.3rem 0.5rem; font: inherit; color: inherit; text-align: left; cursor: pointer; }
  .sec b { font-weight: 700; }
  .sec .meter { grid-column: 1 / -1; }
  .sec.active { border-color: var(--ink); background: var(--card); }
  .meter { display: block; height: 3px; background: oklch(19% 0.01 260 / 0.12); }
  .meter > i { display: block; height: 100%; background: var(--red); transform-origin: left; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
  .rail-foot { margin-top: auto; padding-top: 0.9rem; border-top: 2px solid var(--ink); }
  .rail-foot h3 { margin: 0 0 0.5rem; font-size: 0.62rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; }
  .rail-foot dl { margin: 0; display: grid; gap: 0.35rem; }
  .rail-foot dl div { display: flex; justify-content: space-between; gap: 0.6rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.3rem; }
  .rail-foot dt { font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--soft); }
  .rail-foot dd { margin: 0; font-size: 0.7rem; }
  .pipeline { display: flex; flex-direction: column; min-height: 0; min-width: 0; }
  .toolbar { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; padding: 0.6rem 0.9rem; border-bottom: 1px solid var(--hair); background: var(--card); }
  .toolbar input { flex: 1; min-width: 140px; min-height: 44px; border: 1px solid var(--hair); background: var(--stock); padding: 0 0.7rem; font: inherit; color: inherit; }
  .toolbar select { min-height: 44px; border: 1px solid var(--hair); background: var(--stock); font: inherit; color: inherit; padding: 0 0.5rem; }
  .result { font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft); }
  .cols { flex: 1; min-height: 0; display: grid; grid-auto-flow: column; grid-auto-columns: 84%; gap: 0.7rem; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0.7rem 0.9rem; }
  .col { scroll-snap-align: start; display: flex; flex-direction: column; min-height: 0; min-width: 0; background: var(--surface); border: 1px solid var(--hair); }
  .col h2 { display: flex; align-items: baseline; gap: 0.5rem; margin: 0; padding: 0.55rem 0.7rem; border-bottom: 2px solid var(--ink); font-size: 0.8rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; background: var(--card); }
  .col h2 span { color: var(--red); }
  .col h2 em { margin-left: auto; font-style: normal; font-weight: 400; font-size: 0.7rem; color: var(--soft); }
  .cards { flex: 1; min-height: 0; overflow-y: auto; display: grid; gap: 0.6rem; align-content: start; padding: 0.6rem; }
  .card { background: var(--card); border: 1px solid var(--hair); padding: 0.6rem 0.7rem; display: grid; gap: 0.35rem; }
  .card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; }
  .card h3 { margin: 0; font-size: 0.88rem; font-weight: 700; line-height: 1.25; }
  .badge { flex: none; font-size: 0.62rem; font-weight: 700; border: 1px solid var(--ink); padding: 0.15rem 0.4rem; }
  .badge.urgent { background: var(--red); border-color: var(--red); color: var(--card); }
  .tagline { margin: 0; font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--soft); }
  .prog { display: grid; gap: 0.25rem; }
  .prog span { font-size: 0.62rem; color: var(--soft); }
  .card-foot { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
  .chip { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.66rem; color: var(--soft); min-width: 0; }
  .chip i { font-style: normal; display: grid; place-items: center; width: 22px; height: 22px; flex: none; border-radius: 50%; background: var(--ink); color: var(--card); font-size: 0.56rem; font-weight: 700; }
  .card-foot button { min-height: 46px; padding: 0 0.7rem; border: 1px solid var(--ink); background: none; font: inherit; font-size: 0.64rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; color: var(--ink); }
  .col-foot { padding: 0.5rem 0.7rem; border-top: 1px solid var(--hair); font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--soft); background: var(--card); }
  .proof { display: none; flex-direction: column; min-height: 0; border-left: 1px solid var(--hair); background: var(--surface); padding: 0.9rem; gap: 0.6rem; overflow-y: auto; }
  .proof h2 { display: flex; justify-content: space-between; align-items: baseline; }
  .proof h2 em { font-style: normal; font-weight: 400; font-size: 0.6rem; color: var(--soft); letter-spacing: 0.1em; }
  .spread { width: 100%; height: auto; background: var(--card); border: 1px solid var(--hair); }
  .spread .page { fill: var(--card); stroke: var(--ink); stroke-width: 1; }
  .spread .gridline { stroke: oklch(19% 0.01 260 / 0.1); stroke-width: 0.5; }
  .spread .block rect { fill: oklch(19% 0.01 260 / 0.85); animation: lock 0.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .spread .block text { fill: var(--card); font: 700 8px Arial, sans-serif; }
  .spread .block .bt { font-weight: 400; font-size: 6.5px; fill: oklch(96% 0.005 90 / 0.8); }
  @keyframes lock { from { opacity: 0; transform: translateY(4px); } }
  .checks { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.3rem; }
  .check { display: flex; align-items: center; gap: 0.6rem; min-height: 44px; border: 1px solid var(--hair); background: var(--card); padding: 0 0.7rem; cursor: pointer; font-size: 0.76rem; }
  .check input { width: 18px; height: 18px; accent-color: var(--red); }
  .check.done span { text-decoration: line-through; color: var(--soft); }
  .ready { margin-top: auto; display: grid; gap: 0.35rem; padding-top: 0.7rem; border-top: 2px solid var(--ink); }
  .ready span { font-size: 0.66rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft); }
  .ready.go span { color: var(--red); }
  .strip { grid-area: strip; margin: 0; display: grid; grid-template-columns: repeat(3, auto); gap: 0.4rem 1.6rem; align-items: center; padding: 0.55rem 1.1rem; border-top: 2px solid var(--ink); background: var(--card); }
  .strip dd { margin: 0; font-weight: 700; font-size: 0.95rem; }
  .strip .wide { display: none; }
  .spark { width: 156px; height: 40px; }
  .spark polyline { fill: none; stroke: var(--red); stroke-width: 1.5; }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); background: var(--card); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: none; font: inherit; font-weight: 700; font-size: 0.68rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--soft); cursor: pointer; }
  .tabs button.active { background: var(--ink); color: var(--card); }
  .view-spread .pipeline, .view-sections .pipeline { display: none; }
  .view-spread .proof { display: flex; }
  .view-sections .rail { display: flex; }
  @media (min-width: 768px) {
    .cols { grid-auto-flow: row; grid-auto-columns: auto; grid-template-columns: repeat(2, minmax(0, 1fr)); overflow-x: visible; scroll-snap-type: none; }
    .strip { grid-template-columns: repeat(5, auto); justify-content: space-between; }
    .strip .wide { display: grid; gap: 0.2rem; }
  }
  @media (min-width: 1200px) {
    .press { grid-template-rows: auto 1fr auto; grid-template-areas: 'top' 'body' 'strip'; }
    .tabs { display: none; }
    .body { grid-template-columns: 232px minmax(0, 1fr) 320px; }
    .rail { display: flex; }
    .proof { display: flex; }
    .view-spread .pipeline, .view-sections .pipeline { display: flex; }
    .cols { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
  @media (hover: hover) and (pointer: fine) {
    .card-foot button:hover { background: var(--ink); color: var(--card); }
    .sec:hover { border-color: var(--hair); background: var(--card); }
    .check:hover { border-color: var(--ink); }
    .tabs button:hover:not(.active) { color: var(--red); }
  }
  @media (prefers-reduced-motion: reduce) {
    .crop, .spread .block rect { animation: none; }
    .meter > i { transition: none; }
  }
</style>
