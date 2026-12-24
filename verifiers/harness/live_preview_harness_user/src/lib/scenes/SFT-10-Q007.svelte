<script lang="ts">
  import gsap from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  type DiffLine = { kind: 'add' | 'del' | 'ctx'; text: string };
  type ChangedFile = { id: string; path: string; adds: number; dels: number; lines: DiffLine[] };
  const REVIEWERS = [
    { key: 'qa', name: 'A. Mori', role: 'QA' },
    { key: 'sec', name: 'R. Ide', role: 'Security' },
    { key: 'cap', name: 'S. Hara', role: 'Release captain' }
  ];

  let files = $state<ChangedFile[]>([
    {
      id: 'f1', path: 'src/queue/scheduler.ts', adds: 4, dels: 2,
      lines: [
        { kind: 'ctx', text: 'function drain(gate: Gate) {' },
        { kind: 'del', text: '  while (gate.pending) flush(gate);' },
        { kind: 'add', text: '  while (gate.pending && !gate.held) flush(gate);' },
        { kind: 'add', text: '  gate.lastDrain = clock.now();' },
        { kind: 'ctx', text: '  return gate.settled;' },
        { kind: 'del', text: '  // legacy retry loop removed' },
        { kind: 'add', text: '  schedule(gate, backoff(gate.depth));' },
        { kind: 'add', text: '}' }
      ]
    },
    {
      id: 'f2', path: 'src/ui/Toast.svelte', adds: 3, dels: 1,
      lines: [
        { kind: 'ctx', text: '<div class="toast" role="status">' },
        { kind: 'del', text: '  <b>{title}</b>' },
        { kind: 'add', text: '  <b class="calm">{title}</b>' },
        { kind: 'add', text: '  <span>{detail}</span>' },
        { kind: 'add', text: '</div>' }
      ]
    },
    {
      id: 'f3', path: 'CHANGELOG.md', adds: 2, dels: 0,
      lines: [
        { kind: 'ctx', text: '## v2.8.0 — December 2026' },
        { kind: 'add', text: '- scheduler: hold-aware drain, gentle backoff' },
        { kind: 'add', text: '- ui: calmer toast choreography' }
      ]
    }
  ]);
  let fileId = $state('f1');
  let tab = $state<'diff' | 'signoff'>('diff');
  let approvals = $state<Record<string, boolean>>({ qa: false, sec: false, cap: false });
  let shipped = $state(false);
  let seconds = $state(2537);

  const file = $derived(files.find((f) => f.id === fileId) ?? files[0]);
  const sealed = $derived(REVIEWERS.filter((r) => approvals[r.key]).length);
  const clock = $derived(`${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`);

  const studio: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 16, opacity: 0, duration: 1.1, ease: 'power2.out', stagger: 0.12, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(() => (seconds += 1), 1000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'd') tab = 'diff';
      if (e.key === 's') tab = 'signoff';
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

<main class="studio" class:view-signoff={tab === 'signoff'} {@attach studio}>
  <header class="gate" data-enter>
    <div class="mark">
      <span class="ink" aria-hidden="true"></span>
      <strong>Yohaku</strong>
      <small>RELEASE STUDIO · 余白</small>
    </div>
    <div class="candidate">
      <b>v2.8.0</b>
      <span>branch release/2.8 · 9f3c1ae · in review {clock}</span>
    </div>
  </header>

  <div class="stage">
    <section class="diff" aria-label="Diff review">
      <h1 data-enter>Review the change <small>{files.length} files · +{files.reduce((n, f) => n + f.adds, 0)} −{files.reduce((n, f) => n + f.dels, 0)}</small></h1>
      <ul class="paths">
        {#each files as f (f.id)}
          <li data-enter>
            <button type="button" class="path" class:open={fileId === f.id} onclick={() => (fileId = f.id)} aria-pressed={fileId === f.id}>
              <span class="p">{f.path}</span>
              <span class="counts"><i class="a">+{f.adds}</i><i class="d">−{f.dels}</i></span>
            </button>
          </li>
        {/each}
      </ul>
      {#key fileId}
        <ol class="hunks" aria-label="Diff lines for {file.path}">
          {#each file.lines as line, i}
            <li class="line {line.kind}" style:animation-delay={`${Math.min(i * 40, 320)}ms`}>
              <span class="sign">{line.kind === 'add' ? '+' : line.kind === 'del' ? '−' : ' '}</span>
              <code>{line.text}</code>
            </li>
          {/each}
        </ol>
      {/key}
    </section>

    <aside class="signoff" aria-label="Release sign-off">
      <div class="enso-row" data-enter>
        <svg viewBox="0 0 40 40" class="enso" role="img" aria-label="{sealed} of 3 approvals">
          <circle cx="20" cy="20" r="16" pathLength="100" class="track" />
          <circle cx="20" cy="20" r="16" pathLength="100" class="arc" style:stroke-dashoffset={100 - (sealed / 3) * 100} transform="rotate(-90 20 20)" />
        </svg>
        <h2>Sign-off <small>{sealed} of 3 seals pressed</small></h2>
      </div>
      <ul class="reviewers">
        {#each REVIEWERS as r, i}
          <li data-enter>
            <div class="who"><b>{r.name}</b><span>{r.role}</span></div>
            {#if approvals[r.key]}
              <span class="seal" style:animation-delay={`${i * 60}ms`} aria-label="Approved">承</span>
            {:else}
              <button type="button" onclick={() => (approvals[r.key] = true)}>Press seal</button>
            {/if}
          </li>
        {/each}
      </ul>
      {#if shipped}
        <p class="shipped" role="status">v2.8.0 shipped — the studio is quiet again.</p>
      {:else}
        <button type="button" class="ship" disabled={sealed < 3} onclick={() => (shipped = true)}>
          {sealed < 3 ? 'Awaiting seals' : 'Ship release'}
        </button>
      {/if}
      <p class="note" data-enter>Nothing hurries here. Each seal is a decision; the ring closes only when all three agree.</p>
    </aside>
  </div>

  <nav class="tabs" aria-label="Studio views">
    <button type="button" class:active={tab === 'diff'} onclick={() => (tab = 'diff')}>Diff</button>
    <button type="button" class:active={tab === 'signoff'} onclick={() => (tab = 'signoff')}>Sign-off</button>
  </nav>
</main>

<style>
  .studio {
    --washi: oklch(95% 0.016 85);
    --sumi: oklch(27% 0.02 60);
    --faint: oklch(52% 0.02 70);
    --vermilion: oklch(58% 0.17 30);
    --moss: oklch(58% 0.07 140);
    --hair: oklch(27% 0.02 60 / 0.16);
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    grid-template-areas: 'top' 'stage' 'tabs';
    overflow-x: clip;
    background: radial-gradient(70% 40% at 80% 0%, oklch(97% 0.012 85), transparent 70%), var(--washi);
    color: var(--sumi);
    font: 400 clamp(0.82rem, 0.9vw, 0.95rem) / 1.6 Georgia, 'Hiragino Mincho ProN', serif;
  }
  .gate { grid-area: top; display: flex; flex-wrap: wrap; gap: 0.5rem 2rem; align-items: flex-end; justify-content: space-between; padding: 1.2rem 1.2rem 0.9rem; }
  .mark { display: flex; align-items: baseline; gap: 0.6rem; }
  .mark strong { font-size: clamp(1.4rem, 2.2vw, 1.9rem); font-weight: 400; letter-spacing: 0.08em; }
  .mark small { font-size: 0.6rem; letter-spacing: 0.26em; color: var(--faint); }
  .ink { width: 8px; height: 8px; border-radius: 50%; align-self: center; background: var(--sumi); animation: breathe 4s ease-in-out infinite; }
  @keyframes breathe { 0%, 100% { opacity: 0.85; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.8); } }
  .candidate { text-align: right; }
  .candidate b { font-size: 1.1rem; font-weight: 400; letter-spacing: 0.06em; }
  .candidate span { display: block; font: 400 0.64rem ui-monospace, monospace; color: var(--faint); font-variant-numeric: tabular-nums; margin-top: 0.2rem; }
  .stage { grid-area: stage; min-height: 0; overflow-y: auto; padding: 0.6rem 1.2rem 1.4rem; display: grid; gap: 2rem; align-content: start; }
  h1 { font-weight: 400; font-size: clamp(1.15rem, 1.8vw, 1.5rem); margin: 0 0 1rem; letter-spacing: 0.02em; }
  h1 small, h2 small { display: block; font: 400 0.62rem ui-monospace, monospace; letter-spacing: 0.18em; text-transform: uppercase; color: var(--faint); margin-top: 0.35rem; }
  .paths { list-style: none; margin: 0 0 1.1rem; padding: 0; display: grid; gap: 0.4rem; }
  .path { display: flex; align-items: center; justify-content: space-between; gap: 0.8rem; width: 100%; min-height: 48px; background: none; border: 0; border-bottom: 1px solid var(--hair); padding: 0 0.2rem; font: inherit; color: inherit; cursor: pointer; text-align: left; }
  .path.open { border-bottom-color: var(--vermilion); }
  .path .p { font: 400 0.8rem ui-monospace, monospace; }
  .counts { display: flex; gap: 0.6rem; font: 400 0.72rem ui-monospace, monospace; font-variant-numeric: tabular-nums; }
  .counts .a { color: var(--moss); font-style: normal; }
  .counts .d { color: var(--vermilion); font-style: normal; }
  .hunks { list-style: none; margin: 0; padding: 0.8rem 0.9rem; background: oklch(97% 0.012 85); border: 1px solid var(--hair); display: grid; gap: 0.15rem; overflow-x: auto; }
  .line { display: flex; gap: 0.7rem; font: 400 0.74rem / 1.7 ui-monospace, monospace; white-space: pre; animation: settle 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes settle { from { opacity: 0; transform: translateY(6px); } }
  .line .sign { flex: none; width: 1ch; color: var(--faint); }
  .line.add { background: oklch(58% 0.07 140 / 0.1); }
  .line.add .sign { color: var(--moss); }
  .line.del { background: oklch(58% 0.17 30 / 0.08); }
  .line.del .sign { color: var(--vermilion); }
  .signoff { display: none; }
  .view-signoff .diff { display: none; }
  .view-signoff .signoff { display: block; }
  .enso-row { display: flex; align-items: center; gap: 0.9rem; margin-bottom: 1.1rem; }
  .enso { width: 52px; height: 52px; flex: none; }
  .enso .track { fill: none; stroke: var(--hair); stroke-width: 2.5; }
  .enso .arc { fill: none; stroke: var(--vermilion); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 100; transition: stroke-dashoffset 0.9s cubic-bezier(0.16, 1, 0.3, 1); }
  h2 { margin: 0; font-weight: 400; font-size: 1.15rem; }
  .reviewers { list-style: none; margin: 0 0 1.2rem; padding: 0; display: grid; gap: 0.7rem; }
  .reviewers li { display: flex; align-items: center; justify-content: space-between; gap: 0.8rem; border-bottom: 1px solid var(--hair); padding-bottom: 0.7rem; }
  .who b { display: block; font-weight: 400; font-size: 0.98rem; }
  .who span { font: 400 0.62rem ui-monospace, monospace; letter-spacing: 0.18em; text-transform: uppercase; color: var(--faint); }
  .reviewers button { min-height: 46px; padding: 0 1.1rem; background: none; border: 1px solid var(--sumi); color: var(--sumi); font: 400 0.7rem ui-monospace, monospace; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; }
  .seal { display: grid; place-items: center; width: 46px; height: 46px; flex: none; border: 2px solid var(--vermilion); border-radius: 6px; color: var(--vermilion); font-size: 1.3rem; transform: rotate(-4deg); animation: stamp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes stamp { from { opacity: 0; transform: scale(1.5) rotate(-10deg); } to { opacity: 1; transform: scale(1) rotate(-4deg); } }
  .ship { width: 100%; min-height: 50px; border: 0; background: var(--sumi); color: var(--washi); font: 400 0.76rem ui-monospace, monospace; letter-spacing: 0.24em; text-transform: uppercase; cursor: pointer; }
  .ship:disabled { background: oklch(80% 0.015 80); color: oklch(55% 0.02 70); cursor: default; }
  .shipped { margin: 0; padding: 0.9rem 1rem; border: 1px solid var(--moss); color: oklch(42% 0.07 140); font-size: 0.84rem; }
  .note { margin: 1.1rem 0 0; color: var(--faint); font-size: 0.78rem; font-style: italic; max-width: 34ch; }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: none; font: 400 0.7rem ui-monospace, monospace; letter-spacing: 0.26em; text-transform: uppercase; color: var(--faint); cursor: pointer; }
  .tabs button.active { color: var(--vermilion); }
  @media (min-width: 768px) {
    .stage { padding: 0.8rem 2rem 1.8rem; }
    .hunks { padding: 1rem 1.2rem; }
  }
  @media (min-width: 1200px) {
    .studio { grid-template-rows: auto 1fr; grid-template-areas: 'top' 'stage'; }
    .tabs { display: none; }
    .stage { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 4rem; padding: 1rem 3rem 2.4rem; }
    .diff, .view-signoff .diff { display: block; }
    .signoff, .view-signoff .signoff { display: block; margin-top: 3.5rem; max-width: 380px; }
  }
  @media (hover: hover) and (pointer: fine) {
    .path:hover .p { color: var(--vermilion); }
    .reviewers button:hover { background: var(--sumi); color: var(--washi); }
    .ship:hover:not(:disabled) { background: oklch(38% 0.03 60); }
    .tabs button:hover:not(.active) { color: var(--sumi); }
  }
  @media (prefers-reduced-motion: reduce) {
    .ink, .line, .seal { animation: none; }
    .enso .arc { transition: none; }
  }
</style>
