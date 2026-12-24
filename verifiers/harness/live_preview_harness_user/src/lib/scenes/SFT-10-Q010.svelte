<script lang="ts">
  import gsap from 'gsap';
  import { Flip } from 'gsap/Flip';
  import { tick } from 'svelte';
  import type { Attachment } from 'svelte/attachments';

  gsap.registerPlugin(Flip);

  type Kind = 'wave' | 'hist' | 'wire' | 'scope';
  type Status = 'review' | 'approved' | 'published';
  type Version = { v: string; note: string; changes: string[] };
  type Comment = { tc: string; author: string; text: string };
  type Asset = { id: string; reel: string; title: string; kind: Kind; status: Status; frames: number; seed: number; versions: Version[]; comments: Comment[] };
  type Toast = { id: number; title: string; detail: string; tone: 'ok' | 'spectral' | 'cyan'; leaving: boolean };

  let tree = $state([
    { id: 'p1', name: 'Neon Vespers', open: true, reels: [{ id: 'r1', name: 'Reel 01 — picture', clips: 4 }, { id: 'r2', name: 'Reel 02 — sound', clips: 2 }] },
    { id: 'p2', name: 'Halation Ident', open: false, reels: [{ id: 'r3', name: 'Ident — master', clips: 2 }] }
  ]);
  let assets = $state<Asset[]>([
    { id: 'a1', reel: 'r1', title: 'Set extension — blockout', kind: 'wire', status: 'review', frames: 336, seed: 11, versions: [{ v: 'v3', note: 'dispersion pass', changes: ['Mesh: roofline +2.4 m', 'Camera: 35 mm → 40 mm', 'Wire density 18 → 24'] }, { v: 'v2', note: 'client notes', changes: ['Mesh: bay count 6 → 8', 'Scale lock 1:1'] }, { v: 'v1', note: 'block-in', changes: ['Initial blockout'] }], comments: [{ tc: '00:00:04:12', author: 'R. Ide', text: 'Roofline reads hot against the sky plate.' }, { tc: '00:00:09:02', author: 'S. Hara', text: 'Hold the camera move two frames longer.' }] },
    { id: 'a2', reel: 'r1', title: 'Grade LUT — HAL-7', kind: 'hist', status: 'approved', frames: 240, seed: 23, versions: [{ v: 'v7', note: 'print stock match', changes: ['Lift +0.02 / gain -0.03', 'Roll-off knee 0.82'] }, { v: 'v6', note: 'roll-off', changes: ['Knee 0.78 → 0.82'] }, { v: 'v5', note: 'base', changes: ['Initial LUT'] }], comments: [{ tc: '00:00:02:00', author: 'A. Mori', text: 'Shadows sit clean on the 2383 emulation.' }] },
    { id: 'a3', reel: 'r2', title: 'VO reel — temp mix', kind: 'wave', status: 'review', frames: 408, seed: 37, versions: [{ v: 'v4', note: 'de-ess pass', changes: ['Ess band -3 dB @ 6.4 kHz', 'Room tone -1.5 dB'] }, { v: 'v3', note: 'edit', changes: ['Breath cuts 12'] }, { v: 'v2', note: 'sync', changes: ['Sync to picture lock'] }], comments: [{ tc: '00:00:06:18', author: 'T. Keller', text: 'Sibilance still bites on the last line.' }, { tc: '00:00:12:04', author: 'R. Ide', text: 'Room tone drop is audible at the cut.' }] },
    { id: 'a4', reel: 'r1', title: 'Vectorscope — reel 2', kind: 'scope', status: 'review', frames: 288, seed: 41, versions: [{ v: 'v2', note: 'skin check', changes: ['Skin line +2°', 'Sat ceiling 0.74'] }, { v: 'v1', note: 'capture', changes: ['Scope capture'] }], comments: [{ tc: '00:00:03:06', author: 'S. Hara', text: 'Trace clips the cyan gate on the wide.' }] },
    { id: 'a5', reel: 'r2', title: 'Score stem — strings', kind: 'wave', status: 'approved', frames: 504, seed: 53, versions: [{ v: 'v5', note: '24 fps master', changes: ['Tail fade 18f', 'LUFS -23.0'] }, { v: 'v4', note: 'grain pass', changes: ['Noise floor -2 dB'] }, { v: 'v3', note: 'mix', changes: ['Balance v1'] }], comments: [{ tc: '00:00:14:00', author: 'A. Mori', text: 'Tail fade lands exactly on the cut.' }] },
    { id: 'a6', reel: 'r1', title: 'Print stock match', kind: 'hist', status: 'published', frames: 216, seed: 67, versions: [{ v: 'v2', note: 'alpha clean', changes: ['Alpha edge 1 px feather'] }, { v: 'v1', note: 'concept', changes: ['Concept grade'] }], comments: [{ tc: '00:00:01:12', author: 'T. Keller', text: 'Matches the 35 mm print reference.' }] },
    { id: 'a7', reel: 'r3', title: 'Title mesh — dispersive', kind: 'wire', status: 'review', frames: 168, seed: 71, versions: [{ v: 'v3', note: 'spectral edges', changes: ['Edge dispersion 0.6', 'Bevel 0.4 mm'] }, { v: 'v2', note: 'kerning', changes: ['Kern -12 units'] }, { v: 'v1', note: 'type', changes: ['Type blockout'] }], comments: [{ tc: '00:00:02:20', author: 'R. Ide', text: 'Dispersion fringe is a touch strong on the H.' }] },
    { id: 'a8', reel: 'r3', title: 'Skin tone check', kind: 'scope', status: 'approved', frames: 192, seed: 83, versions: [{ v: 'v2', note: 'alpha clean', changes: ['Trace gain 0.9'] }, { v: 'v1', note: 'concept', changes: ['Scope concept'] }], comments: [{ tc: '00:00:05:08', author: 'S. Hara', text: 'Skin cluster sits on the line now.' }] }
  ]);
  let reelFilter = $state('all');
  let query = $state('');
  let statusFilter = $state<'all' | Status>('all');
  let view = $state<'grid' | 'table'>('grid');
  let tab = $state<'library' | 'assets' | 'review'>('assets');
  let selectedId = $state('a1');
  let cmpA = $state(0);
  let cmpB = $state(1);
  let playing = $state(false);
  let frame = $state(96);
  let commentText = $state('');
  let checks = $state([
    { label: 'Color sign-off', done: true },
    { label: 'Sound sign-off', done: false },
    { label: 'Legal clearance', done: true }
  ]);
  let toasts = $state<Toast[]>([]);
  let toastSeq = 0;
  let queue = $state({ queued: 6, rendering: 3, done: 1284 });
  let velocity = $state<number[]>([42, 48, 51, 46, 55, 60, 57, 63, 59, 66, 70, 64, 68, 72, 67, 74, 78, 71, 76, 80, 75, 82, 79, 84]);
  const timeouts = new Set<number>();

  const selected = $derived(assets.find((a) => a.id === selectedId) ?? assets[0]);
  const visible = $derived(
    assets.filter((a) =>
      (reelFilter === 'all' || a.reel === reelFilter) &&
      (statusFilter === 'all' || a.status === statusFilter) &&
      a.title.toLowerCase().includes(query.trim().toLowerCase())
    )
  );
  const va = $derived(selected.versions[Math.min(cmpA, selected.versions.length - 1)]);
  const vb = $derived(selected.versions[Math.min(cmpB, selected.versions.length - 1)]);
  const tc = $derived(timecode(frame));
  const spark = $derived(velocity.map((v, i) => `${(i * 150) / 23},${36 - ((v - 40) / 50) * 32}`).join(' '));

  function timecode(f: number) {
    const s = Math.floor(f / 24);
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(f % 24).padStart(2, '0')}`;
  }
  function seeded(seed: number) {
    let s = seed;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }
  function waveBars(seed: number) {
    const r = seeded(seed);
    return Array.from({ length: 44 }, () => 6 + r() * 34);
  }
  function histBars(seed: number) {
    const r = seeded(seed);
    return Array.from({ length: 26 }, (_, i) => Math.max(3, 8 + Math.sin(i / 4 + seed) * 14 + r() * 22));
  }
  function scopeTrace(seed: number) {
    const r = seeded(seed);
    return Array.from({ length: 26 }, (_, i) => {
      const a = (i / 26) * Math.PI * 2;
      const rad = 16 + r() * 16;
      return `${80 + Math.cos(a) * rad},${45 + Math.sin(a) * rad * 0.8}`;
    }).join(' ');
  }
  function later(fn: () => void, ms: number) {
    const id = window.setTimeout(() => { timeouts.delete(id); fn(); }, ms);
    timeouts.add(id);
  }
  function pushToast(title: string, detail: string, tone: Toast['tone']) {
    const id = ++toastSeq;
    toasts = [...toasts, { id, title, detail, tone, leaving: false }].slice(-4);
    later(() => {
      toasts = toasts.map((t) => (t.id === id ? { ...t, leaving: true } : t));
      later(() => (toasts = toasts.filter((t) => t.id !== id)), 260);
    }, 3400);
  }
  async function reflow(mutate: () => void) {
    const state = Flip.getState('[data-asset]');
    mutate();
    await tick();
    Flip.from(state, { duration: 0.45, ease: 'power2.inOut', targets: '[data-asset]' });
  }
  function open(id: string) {
    selectedId = id;
    cmpA = 0;
    cmpB = 1;
    frame = 0;
    if (!matchMedia('(min-width: 1200px)').matches) tab = 'review';
  }
  function act(action: 'approve' | 'publish') {
    if (action === 'approve') { selected.status = 'approved'; pushToast('Approved', `${selected.title} moved to approved.`, 'ok'); }
    else { selected.status = 'published'; pushToast('Published', `${selected.title} is live on the reel.`, 'spectral'); }
  }
  function pinComment() {
    if (!commentText.trim()) return;
    selected.comments = [...selected.comments, { tc, author: 'You', text: commentText.trim() }];
    commentText = '';
    pushToast('Comment pinned', `${tc} · ${selected.title}`, 'cyan');
  }
  function tickStudio() {
    if (playing) frame = (frame + 6) % selected.frames;
    queue.done += Math.random() < 0.4 ? 1 : 0;
    queue.rendering = Math.min(5, Math.max(1, queue.rendering + (Math.random() < 0.3 ? (Math.random() < 0.5 ? 1 : -1) : 0)));
    const last = velocity[velocity.length - 1];
    velocity = [...velocity.slice(1), Math.min(88, Math.max(40, last + Math.round(Math.random() * 10 - 5)))];
  }

  const studio: Attachment<HTMLElement> = (root) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const ctx = gsap.context(() => {
      if (reduce.matches) return;
      gsap.from('[data-enter]', { y: 18, duration: 0.6, ease: 'power3.out', stagger: 0.05, clearProps: 'transform' });
    }, root);
    let timer = 0;
    if (!reduce.matches) timer = window.setInterval(tickStudio, 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' && e.target === document.body) { e.preventDefault(); playing = !playing; }
      if (e.key === '1') tab = 'library';
      if (e.key === '2') tab = 'assets';
      if (e.key === '3') tab = 'review';
    };
    window.addEventListener('keydown', onKey, { signal: events.signal });
    return () => {
      window.clearInterval(timer);
      for (const id of timeouts) window.clearTimeout(id);
      timeouts.clear();
      events.abort();
      ctx.revert();
      gsap.globalTimeline.clear();
      gsap.ticker.sleep();
    };
  };
</script>

<main class="studio" {@attach studio}>
  <header class="top" data-enter>
    <div class="brand">
      <span class="glint" aria-hidden="true"></span>
      <strong>HALATION</strong>
      <small>REVIEW SUITE 04 · NEON VESPERS</small>
    </div>
    <input type="search" bind:value={query} oninput={() => reflow(() => {})} placeholder="Search assets…" aria-label="Search assets" />
    <div class="viewtoggle" role="group" aria-label="Asset view">
      <button type="button" class:active={view === 'grid'} onclick={() => reflow(() => (view = 'grid'))}>Grid</button>
      <button type="button" class:active={view === 'table'} onclick={() => reflow(() => (view = 'table'))}>Table</button>
    </div>
  </header>

  <div class="body">
    <nav class="tree" class:hide-m={tab !== 'library'} aria-label="Project tree">
      <h2>Projects</h2>
      {#each tree as project (project.id)}
        <button type="button" class="proj" onclick={() => (project.open = !project.open)} aria-expanded={project.open}>
          <span class="tw">{project.open ? '▾' : '▸'}</span>{project.name}
        </button>
        {#if project.open}
          <ul class="reels">
            <li>
              <button type="button" class="reel" class:active={reelFilter === 'all'} onclick={() => reflow(() => { reelFilter = 'all'; tab = 'assets'; })}>All reels</button>
            </li>
            {#each project.reels as reel (reel.id)}
              <li>
                <button type="button" class="reel" class:active={reelFilter === reel.id} onclick={() => reflow(() => { reelFilter = reel.id; tab = 'assets'; })}>
                  <span>{reel.name}</span><b>{reel.clips}</b>
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      {/each}
      <h2>Smart bins</h2>
      <div class="bins">
        <button type="button" onclick={() => reflow(() => { statusFilter = 'review'; tab = 'assets'; })}><span>Needs review</span><b>{assets.filter((a) => a.status === 'review').length}</b></button>
        <button type="button" onclick={() => reflow(() => { statusFilter = 'approved'; tab = 'assets'; })}><span>Approved</span><b>{assets.filter((a) => a.status === 'approved').length}</b></button>
        <button type="button" onclick={() => reflow(() => { statusFilter = 'published'; tab = 'assets'; })}><span>Published</span><b>{assets.filter((a) => a.status === 'published').length}</b></button>
      </div>
      <div class="tree-foot">
        <div><span>Storage</span><b>4.2 / 8 TB</b></div>
        <div><span>Proxy</span><b>ProRes Proxy</b></div>
        <div><span>Color</span><b>ACEScct</b></div>
      </div>
    </nav>

    <section class="assets" class:hide-m={tab !== 'assets'} aria-label="Production assets">
      <div class="assets-head" data-enter>
        <h1>{visible.length} assets <small>{reelFilter === 'all' ? 'all reels' : reelFilter} · {statusFilter}</small></h1>
        <select bind:value={statusFilter} onchange={() => reflow(() => {})} aria-label="Filter by status">
          <option value="all">All states</option>
          <option value="review">In review</option>
          <option value="approved">Approved</option>
          <option value="published">Published</option>
        </select>
      </div>
      <div class="transport" data-enter>
        <button type="button" class="play" onclick={() => (playing = !playing)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? '❚❚' : '▶'}</button>
        <input type="range" min="0" max={selected.frames - 1} bind:value={frame} aria-label="Playhead" />
        <span class="tc">{tc}</span>
        <span class="fr">f{String(frame).padStart(4, '0')} / {selected.frames}</span>
      </div>
      <div class="list" class:table={view === 'table'}>
        {#each visible as asset (asset.id)}
          <button type="button" class="asset" data-asset class:picked={selectedId === asset.id} onclick={() => open(asset.id)} aria-pressed={selectedId === asset.id}>
            <svg class="thumb" viewBox="0 0 160 90" aria-hidden="true">
              {#if asset.kind === 'wave'}
                {#each waveBars(asset.seed) as h, i}
                  <line x1={6 + i * 3.4} y1={45 - h} x2={6 + i * 3.4} y2={45 + h} class="stroke" />
                {/each}
                <line x1="4" y1="45" x2="156" y2="45" class="axis" />
              {:else if asset.kind === 'hist'}
                {#each histBars(asset.seed) as h, i}
                  <rect x={6 + i * 5.8} y={84 - h} width="4" height={h} class="fill" />
                {/each}
                <path d="M6 70 C 40 30, 70 62, 100 34 S 140 52, 154 40" class="trace" />
              {:else if asset.kind === 'wire'}
                {#each [10, 22, 34, 46, 58, 70] as y}
                  <ellipse cx="80" cy="45" rx={58 - Math.abs(y - 40) * 0.7} ry={Math.abs(y - 40) * 0.55 + 4} class="stroke" />
                {/each}
                {#each [0, 30, 60, 90, 120, 150] as a}
                  <ellipse cx="80" cy="45" rx={Math.abs(Math.cos((a * Math.PI) / 180)) * 58 + 2} ry="38" class="stroke" />
                {/each}
              {:else}
                <circle cx="80" cy="45" r="34" class="stroke" />
                <circle cx="80" cy="45" r="20" class="axis" />
                <line x1="80" y1="7" x2="80" y2="83" class="axis" />
                <line x1="42" y1="45" x2="118" y2="45" class="axis" />
                <polyline points={scopeTrace(asset.seed)} class="trace" />
              {/if}
            </svg>
            <span class="a-title">{asset.title}</span>
            <span class="a-meta">{asset.kind} · {timecode(asset.frames)}</span>
            <span class="chip {asset.status}">{asset.status}</span>
          </button>
        {/each}
      </div>
    </section>

    <aside class="inspector" class:hide-m={tab !== 'review'} aria-label="Version diff and review">
      <div class="insp-head" data-enter>
        <h1>{selected.title} <small>{selected.kind} · {selected.status}</small></h1>
        <span class="glint" aria-hidden="true"></span>
      </div>
      <div class="diff" data-enter>
        <div class="ver">
          <select bind:value={cmpA} aria-label="Version A">
            {#each selected.versions as ver, i}<option value={i}>{ver.v} · {ver.note}</option>{/each}
          </select>
          <svg class="thumb" viewBox="0 0 160 90" aria-hidden="true">
            {#each histBars(selected.seed + cmpA * 7) as h, i}
              <rect x={6 + i * 5.8} y={84 - h} width="4" height={h} class="fill" />
            {/each}
          </svg>
        </div>
        <span class="vs">vs</span>
        <div class="ver">
          <select bind:value={cmpB} aria-label="Version B">
            {#each selected.versions as ver, i}<option value={i}>{ver.v} · {ver.note}</option>{/each}
          </select>
          <svg class="thumb" viewBox="0 0 160 90" aria-hidden="true">
            {#each histBars(selected.seed + cmpB * 7) as h, i}
              <rect x={6 + i * 5.8} y={84 - h} width="4" height={h} class="fill" />
            {/each}
          </svg>
        </div>
      </div>
      <ul class="changes">
        {#each va.changes as change}
          <li><span class="delta">Δ</span>{change}</li>
        {/each}
      </ul>
      <h2>Sign-off checklist</h2>
      <div class="checks">
        {#each checks as check}
          <label class="check" class:done={check.done}>
            <input type="checkbox" bind:checked={check.done} />
            <span>{check.label}</span>
          </label>
        {/each}
      </div>
      <h2>Review comments <small>{selected.comments.length}</small></h2>
      <ul class="comments">
        {#each selected.comments as comment}
          <li><b>{comment.tc}</b><span class="who">{comment.author}</span><p>{comment.text}</p></li>
        {/each}
      </ul>
      <div class="composer">
        <input type="text" bind:value={commentText} placeholder="Note at {tc}…" aria-label="Comment text" />
        <button type="button" onclick={pinComment}>Pin</button>
      </div>
      <div class="actions">
        <button type="button" onclick={() => act('approve')} disabled={selected.status !== 'review'}>Approve</button>
        <button type="button" onclick={() => act('publish')} disabled={selected.status === 'published'}>Publish</button>
      </div>
    </aside>
  </div>

  <dl class="strip" aria-label="Render queue telemetry">
    <div><dt>Queued</dt><dd>{queue.queued}</dd></div>
    <div><dt>Rendering</dt><dd>{queue.rendering}</dd></div>
    <div><dt>Done today</dt><dd>{queue.done.toLocaleString()}</dd></div>
    <div class="wide">
      <dt>Throughput · fr/min</dt>
      <svg viewBox="0 0 150 38" class="spark" aria-hidden="true"><polyline points={spark} /></svg>
    </div>
    <div class="hide-m"><dt>Storage</dt><dd>4.2 / 8 TB</dd></div>
  </dl>

  <nav class="tabs" aria-label="Suite views">
    <button type="button" class:active={tab === 'library'} onclick={() => (tab = 'library')}>Library</button>
    <button type="button" class:active={tab === 'assets'} onclick={() => (tab = 'assets')}>Assets</button>
    <button type="button" class:active={tab === 'review'} onclick={() => (tab = 'review')}>Review</button>
  </nav>

  <div class="toasts" role="status" aria-live="polite">
    {#each toasts as toast (toast.id)}
      <div class="toast {toast.tone}" class:leaving={toast.leaving}>
        <b>{toast.title}</b>
        <span>{toast.detail}</span>
      </div>
    {/each}
  </div>
</main>

<style>
  .studio {
    --obs: oklch(15% 0.015 280);
    --panel: oklch(19% 0.02 280);
    --panel2: oklch(23% 0.022 280);
    --text: oklch(92% 0.01 280);
    --dim: oklch(66% 0.02 280);
    --hair: oklch(92% 0.01 280 / 0.12);
    --ok: oklch(78% 0.14 155);
    --cyan: oklch(80% 0.11 205);
    --spectral: linear-gradient(90deg, oklch(70% 0.15 330), oklch(75% 0.12 200), oklch(80% 0.12 90));
    height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto auto;
    grid-template-areas: 'top' 'body' 'strip' 'tabs';
    overflow-x: clip;
    background: var(--obs);
    color: var(--text);
    font: 400 clamp(0.76rem, 0.82vw, 0.9rem) / 1.45 'Inter', 'Segoe UI', system-ui, sans-serif;
    font-variant-numeric: tabular-nums;
  }
  .glint { display: block; height: 2px; width: 44px; background: var(--spectral); }
  .top { grid-area: top; display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; padding: 0.6rem 1rem; border-bottom: 1px solid var(--hair); background: var(--panel); }
  .brand { display: grid; gap: 0.2rem; }
  .brand strong { font-size: clamp(1.05rem, 1.6vw, 1.4rem); font-weight: 800; letter-spacing: 0.14em; }
  .brand small { font-size: 0.54rem; letter-spacing: 0.26em; color: var(--dim); }
  .top input { flex: 1; min-width: 140px; min-height: 44px; border: 1px solid var(--hair); background: var(--obs); color: var(--text); padding: 0 0.7rem; font: inherit; }
  .viewtoggle { display: flex; border: 1px solid var(--hair); }
  .viewtoggle button { min-height: 44px; padding: 0 0.9rem; border: 0; background: none; color: var(--dim); font: inherit; font-size: 0.66rem; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; }
  .viewtoggle button.active { background: var(--panel2); color: var(--text); }
  .body { grid-area: body; min-height: 0; display: grid; grid-template-columns: 1fr; }
  h1 { margin: 0; font-size: clamp(0.95rem, 1.3vw, 1.2rem); font-weight: 700; }
  h1 small { display: block; font-size: 0.58rem; font-weight: 400; letter-spacing: 0.2em; text-transform: uppercase; color: var(--dim); margin-top: 0.2rem; }
  h2 { margin: 0.7rem 0 0.4rem; font-size: 0.6rem; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: var(--dim); }
  h2 small { letter-spacing: 0.1em; }
  .tree { display: flex; flex-direction: column; min-height: 0; gap: 0.3rem; padding: 0.8rem; border-right: 1px solid var(--hair); background: var(--panel); overflow-y: auto; }
  .tree h2 { margin: 0 0 0.3rem; }
  .proj { display: flex; align-items: center; gap: 0.5rem; min-height: 44px; background: none; border: 0; color: var(--text); font: inherit; font-weight: 700; font-size: 0.82rem; cursor: pointer; text-align: left; }
  .tw { color: var(--dim); width: 1ch; }
  .reels { list-style: none; margin: 0 0 0.4rem; padding: 0 0 0 1.1rem; display: grid; gap: 0.2rem; }
  .reel { display: flex; justify-content: space-between; gap: 0.6rem; width: 100%; min-height: 44px; align-items: center; background: none; border: 1px solid transparent; border-radius: 6px; color: var(--dim); font: inherit; font-size: 0.74rem; padding: 0 0.6rem; cursor: pointer; text-align: left; }
  .reel b { font-weight: 600; }
  .reel.active { border-color: var(--hair); background: var(--panel2); color: var(--text); }
  .bins { display: grid; gap: 0.25rem; }
  .bins button { display: flex; justify-content: space-between; gap: 0.6rem; min-height: 44px; align-items: center; border: 1px solid var(--hair); border-radius: 6px; background: var(--panel2); color: var(--dim); font: inherit; font-size: 0.72rem; padding: 0 0.6rem; cursor: pointer; }
  .bins b { color: var(--text); }
  .checks { display: grid; gap: 0.3rem; }
  .check { display: flex; align-items: center; gap: 0.6rem; min-height: 44px; border: 1px solid var(--hair); border-radius: 6px; background: var(--panel2); padding: 0 0.6rem; cursor: pointer; font-size: 0.72rem; }
  .check input { width: 16px; height: 16px; accent-color: oklch(75% 0.12 300); }
  .check.done span { color: var(--dim); text-decoration: line-through; }
  .tree-foot { margin-top: auto; padding-top: 0.7rem; border-top: 1px solid var(--hair); display: grid; gap: 0.3rem; }
  .tree-foot div { display: flex; justify-content: space-between; font-size: 0.64rem; color: var(--dim); }
  .tree-foot b { color: var(--text); font-weight: 600; }
  .assets { display: flex; flex-direction: column; min-height: 0; min-width: 0; padding: 0.8rem; gap: 0.6rem; }
  .assets-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 0.8rem; }
  .assets-head select { min-height: 44px; border: 1px solid var(--hair); background: var(--panel); color: var(--text); font: inherit; font-size: 0.7rem; padding: 0 0.5rem; }
  .transport { display: flex; align-items: center; gap: 0.7rem; border: 1px solid var(--hair); background: var(--panel); padding: 0.4rem 0.6rem; }
  .play { min-width: 46px; min-height: 46px; border: 1px solid var(--hair); background: var(--panel2); color: var(--text); font: inherit; cursor: pointer; }
  .transport input { flex: 1; min-height: 44px; accent-color: oklch(75% 0.12 300); }
  .tc { font: 600 0.78rem ui-monospace, monospace; color: oklch(80% 0.1 300); }
  .fr { font-size: 0.6rem; color: var(--dim); }
  .list { flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.7rem; align-content: start; }
  .asset { position: relative; display: grid; gap: 0.3rem; text-align: left; background: var(--panel); border: 1px solid var(--hair); border-radius: 8px; padding: 0.6rem; font: inherit; color: inherit; cursor: pointer; min-height: 150px; }
  .asset.picked { border-color: oklch(75% 0.12 300); }
  .asset.picked::before { content: ''; position: absolute; top: 0; left: 8px; right: 8px; height: 2px; background: var(--spectral); }
  .thumb { width: 100%; height: auto; background: var(--obs); border: 1px solid var(--hair); border-radius: 4px; }
  .thumb .stroke { fill: none; stroke: oklch(75% 0.06 280 / 0.7); stroke-width: 1; }
  .thumb .axis { stroke: oklch(75% 0.06 280 / 0.3); stroke-width: 0.8; }
  .thumb .fill { fill: oklch(70% 0.08 280 / 0.55); }
  .thumb .trace { fill: none; stroke: oklch(78% 0.12 300); stroke-width: 1.4; }
  .a-title { font-weight: 600; font-size: 0.8rem; line-height: 1.3; }
  .a-meta { font-size: 0.62rem; color: var(--dim); }
  .chip { position: absolute; top: 0.8rem; right: 0.8rem; font-size: 0.52rem; letter-spacing: 0.16em; text-transform: uppercase; padding: 0.18rem 0.5rem; border-radius: 999px; border: 1px solid currentColor; background: oklch(15% 0.015 280 / 0.8); }
  .chip.review { color: var(--cyan); }
  .chip.approved { color: var(--ok); }
  .chip.published { color: oklch(80% 0.12 320); }
  .list.table { grid-template-columns: 1fr; gap: 0.35rem; }
  .list.table .asset { grid-template-columns: 96px 1fr auto; grid-template-rows: auto auto; align-items: center; min-height: 64px; gap: 0.2rem 0.8rem; padding: 0.4rem 0.6rem; }
  .list.table .thumb { grid-row: 1 / 3; width: 96px; }
  .list.table .a-title { grid-column: 2; }
  .list.table .a-meta { grid-column: 2; }
  .list.table .chip { position: static; grid-column: 3; grid-row: 1 / 3; justify-self: end; }
  .inspector { display: flex; flex-direction: column; min-height: 0; gap: 0.5rem; padding: 0.8rem; border-left: 1px solid var(--hair); background: var(--panel); overflow-y: auto; }
  .insp-head { display: grid; gap: 0.35rem; }
  .diff { display: grid; grid-template-columns: 1fr auto 1fr; gap: 0.5rem; align-items: center; }
  .ver { display: grid; gap: 0.35rem; }
  .ver select { min-height: 44px; border: 1px solid var(--hair); background: var(--obs); color: var(--text); font: inherit; font-size: 0.66rem; padding: 0 0.4rem; }
  .vs { font-size: 0.62rem; color: var(--dim); letter-spacing: 0.14em; }
  .changes { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.25rem; }
  .changes li { display: flex; gap: 0.5rem; font: 400 0.68rem ui-monospace, monospace; color: var(--text); border-bottom: 1px solid var(--hair); padding-bottom: 0.25rem; }
  .delta { color: oklch(78% 0.12 300); }
  .comments { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.45rem; flex: 1; min-height: 0; overflow-y: auto; align-content: start; }
  .comments li { border: 1px solid var(--hair); border-left: 3px solid oklch(75% 0.12 300); background: var(--panel2); border-radius: 6px; padding: 0.45rem 0.6rem; display: grid; gap: 0.15rem; }
  .comments b { font: 600 0.62rem ui-monospace, monospace; color: oklch(80% 0.1 300); }
  .comments .who { font-size: 0.58rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--dim); }
  .comments p { margin: 0; font-size: 0.72rem; }
  .composer { display: flex; gap: 0.4rem; }
  .composer input { flex: 1; min-height: 46px; border: 1px solid var(--hair); background: var(--obs); color: var(--text); padding: 0 0.6rem; font: inherit; font-size: 0.74rem; }
  .composer button { min-width: 64px; min-height: 46px; border: 1px solid var(--hair); background: var(--panel2); color: var(--text); font: inherit; font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; }
  .actions { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
  .actions button { min-height: 48px; border: 1px solid var(--hair); border-radius: 6px; background: none; color: var(--text); font: 600 0.68rem 'Inter', 'Segoe UI', sans-serif; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; }
  .actions button:disabled { opacity: 0.35; cursor: default; }
  .strip { grid-area: strip; margin: 0; display: grid; grid-template-columns: repeat(3, auto); gap: 0.3rem 1.4rem; justify-content: space-between; align-items: center; padding: 0.5rem 1rem; border-top: 1px solid var(--hair); background: var(--panel); }
  .strip dt { font-size: 0.52rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--dim); }
  .strip dd { margin: 0; font-weight: 700; font-size: 0.92rem; }
  .strip .wide { display: none; }
  .strip .hide-m { display: none; }
  .spark { width: 150px; height: 38px; }
  .spark polyline { fill: none; stroke: oklch(78% 0.12 300); stroke-width: 1.5; }
  .tabs { grid-area: tabs; display: flex; border-top: 1px solid var(--hair); background: var(--panel); padding-bottom: env(safe-area-inset-bottom); }
  .tabs button { flex: 1; min-height: 56px; border: 0; background: none; color: var(--dim); font: inherit; font-size: 0.66rem; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer; }
  .tabs button.active { color: var(--text); box-shadow: inset 0 2px 0 oklch(75% 0.12 300); }
  .hide-m { display: none; }
  .toasts { position: fixed; z-index: 60; left: 12px; right: 12px; bottom: calc(68px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
  .toast { background: oklch(23% 0.025 280 / 0.97); border: 1px solid var(--hair); border-left: 3px solid var(--cyan); border-radius: 8px; padding: 0.55rem 0.8rem; display: grid; gap: 0.1rem; animation: toastIn 0.35s cubic-bezier(0.2, 1.4, 0.4, 1) both; box-shadow: 0 18px 40px oklch(8% 0.01 280 / 0.6); }
  .toast b { font-size: 0.76rem; letter-spacing: 0.06em; }
  .toast span { font-size: 0.66rem; color: var(--dim); }
  .toast.ok { border-left-color: var(--ok); }
  .toast.spectral { border-left-color: oklch(75% 0.15 320); }
  .toast.leaving { animation: toastOut 0.26s ease both; }
  @keyframes toastIn { from { opacity: 0; transform: translateY(16px) scale(0.96); } }
  @keyframes toastOut { to { opacity: 0; transform: translateY(8px) scale(0.97); } }
  @media (min-width: 768px) {
    .list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .strip { grid-template-columns: repeat(4, auto) 1fr; }
    .strip .wide { display: grid; gap: 0.2rem; justify-self: end; }
    .strip .hide-m { display: block; }
    .toasts { left: auto; width: 340px; right: 16px; bottom: 16px; }
  }
  @media (min-width: 1200px) {
    .studio { grid-template-rows: auto 1fr auto; grid-template-areas: 'top' 'body' 'strip'; }
    .tabs { display: none; }
    .body { grid-template-columns: 250px minmax(0, 1fr) 360px; }
    .tree.hide-m, .assets.hide-m, .inspector.hide-m { display: flex; }
    .list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @media (hover: hover) and (pointer: fine) {
    .asset:hover { border-color: oklch(75% 0.12 300 / 0.6); }
    .reel:hover { color: var(--text); }
    .actions button:hover:not(:disabled), .composer button:hover, .play:hover { border-color: oklch(75% 0.12 300); }
    .tabs button:hover:not(.active) { color: var(--text); }
  }
  @media (prefers-reduced-motion: reduce) {
    .toast, .toast.leaving { animation: none; }
  }
</style>
