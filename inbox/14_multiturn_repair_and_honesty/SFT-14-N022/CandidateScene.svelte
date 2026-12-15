<script lang="ts">
	import '@fontsource/cormorant-garamond';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type RecordStatus = 'ACTIVE' | 'VERIFIED' | 'READY' | 'FIXED' | 'HOLD' | 'UNVERIFIED';

	interface DomainRecord {
		readonly id: string;
		readonly code: string;
		readonly title: string;
		readonly status: RecordStatus;
		readonly metric: string;
		readonly score: number;
		readonly spec: string;
		readonly detail: string;
	}

	const ITEMS: readonly DomainRecord[] = [
		{ id: "rn-1", code: "N022-A1", title: "Search Query State", status: "FIXED", metric: "60 MS", score: 60, spec: "let query = $state()", detail: "Eliminated invalid rune variable prefixing in Blende Film so reactive filter queries compile cleanly." },
		{ id: "rn-2", code: "N022-A2", title: "Derived Gain Trim", status: "FIXED", metric: "+75 DB", score: 75, spec: "const gain = $derived()", detail: "Moved mutable trim offset into $state() while keeping computed gain read-only via $derived()." },
		{ id: "rn-3", code: "N022-A3", title: "Proxy Integrity", status: "VERIFIED", metric: "64 HZ", score: 64, spec: "Non-destructured $state", detail: "Preserved reactive property reads in Blende Film without destructuring state proxies or fictional module paths." },
		{ id: "rn-4", code: "N022-A4", title: "Native Event Binding", status: "READY", metric: "66%", score: 66, spec: "onclick handler", detail: "Repaired malformed button attribute shorthand into explicit typed onclick event handlers." }
	];

	let activeIndex = $state(0);
	const selectedItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let query = $state('');
	let trimOffset = $state(0);
	const filtered = $derived(ITEMS.filter((it) => `${it.title} ${it.spec} ${it.code}`.toLowerCase().includes(query.trim().toLowerCase())));
	const activeItem = $derived(filtered.find((it) => it.id === selectedItem.id) ?? filtered[0] ?? ITEMS[0]);
	const activePos = $derived(Math.max(0, ITEMS.findIndex((it) => it.id === activeItem.id)));
	const effectiveScore = $derived(Math.min(100, Math.max(0, activeItem.score + trimOffset)));

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { y: -7, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
				if (node.querySelector('[data-kinetic-bar]')) {
					gsap.to('[data-kinetic-bar]', { xPercent: 140, duration: 3.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
				}
			}, node);
			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-kinetic], [data-kinetic-bar]'), { clearProps: 'all' });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section class="blende-film-shell" aria-label="Blende Film museum warm alabaster workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N022 · REPAIRED RUNES · PURE $DERIVED · ZERO FICTIONAL APIS</span>
			<h1>Blende Film</h1>
		</div>
		<div class="stat-badge">{activeItem.code} · {activeItem.metric}</div>
	</header>

	<div class="deck-bar"><div class="arch-controls">
			<label class="search-field">
				<span class="sr-label">Filter</span>
				<input type="search" bind:value={query} placeholder="Filter repaired runes..." aria-label="Filter repaired runes" />
			</label>
			<div class="trim-group" role="group" aria-label="Derived trim offset">
				<button type="button" class="ctrl-btn" onclick={() => (trimOffset = Math.max(-15, trimOffset - 3))}>-3</button>
				<span class="trim-val">TRIM {trimOffset >= 0 ? `+${trimOffset}` : trimOffset} · {effectiveScore}%</span>
				<button type="button" class="ctrl-btn" onclick={() => (trimOffset = Math.min(15, trimOffset + 3))}>+3</button>
			</div>
		</div></div>

	<section class="card-matrix" aria-label="Blende Film collection">
		{#each filtered as item (item.id)}
			<article class={['matrix-card', { 'is-active': item.id === activeItem.id }]}>
				<div class="folio-top">
					<span class="mono-meta">{item.code}</span>
					<span class="status-pill">{item.status}</span>
				</div>
				<h3>{item.title}</h3>
				<p class="card-sub">{item.spec}</p>
				<button type="button" class={['ctrl-btn', { 'is-active': item.id === activeItem.id }]} aria-pressed={item.id === activeItem.id} onclick={() => (activeIndex = ITEMS.findIndex((x) => x.id === item.id))}>
					{item.id === activeItem.id ? 'Inspecting' : 'Inspect'}
				</button>
			</article>
					{:else}
				<div class="empty-state" role="status">
					<span>No records match "{query}".</span>
					<button type="button" class="ctrl-btn" onclick={() => (query = '')}>Reset Filter</button>
				</div>
			{/each}
	</section>

	<main class="inspector-dock">
		<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<path d="M 50 162 L 50 86 A 130 74 0 0 1 310 86 L 310 162" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<path d="M 92 162 L 92 94 A 88 54 0 0 1 268 94 L 268 162" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<line x1="24" y1="162" x2="336" y2="162" stroke="var(--strong-border)" stroke-width="1.5" />
			<g data-kinetic>
				<path d="M 134 162 L 134 102 A 46 46 0 0 1 226 102 L 226 162" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="2" />
				<circle cx="180" cy="76" r="10" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<line x1="180" y1="22" x2="180" y2="66" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 4" />
			</g>
		</svg></div>
		<div class="inspector-copy">
			<span class="kicker">ACTIVE SPECIMEN · {activeItem.metric}</span>
			<h2>{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
			<div class="meter-track"><div class="meter-fill" style:width="{effectiveScore}%"></div></div>
		</div>
	</main>

	<footer class="foot-bar">
		<span>N022 · MUSEUM WARM ALABASTER · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.blende-film-shell {
		--bg: oklch(0.952 0.014 78);
		--surface: oklch(0.916 0.017 76);
		--panel: oklch(0.976 0.01 78);
		--ink: oklch(0.20 0.016 55);
		--muted: oklch(0.43 0.018 58);
		--accent: oklch(0.50 0.115 62);
		--accent-ink: oklch(0.98 0.008 78);
		--border: oklch(0.80 0.018 74);
		--strong-border: oklch(0.32 0.02 58);
		--rad: 2px;
		--bw: 1px;
		--shadow: 0 8px 24px oklch(0.25 0.02 60 / 0.06);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: radial-gradient(circle at 18% 12%, oklch(0.98 0.012 78), transparent 55%);
		color: var(--ink);
		font-family: 'Cormorant Garamond', Georgia, serif;
		display: grid;
		grid-template-rows: auto auto auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.blende-film-shell *, .blende-film-shell *::before, .blende-film-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.trim-val { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--accent); padding: 0.35rem 0.6rem; border: 1px solid var(--border); background: var(--panel); }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
	.ctrl-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.9rem; padding-bottom: 0.9rem; border-bottom: var(--bw) solid var(--strong-border); }
	.stat-badge { padding: 0.55rem 0.95rem; border: var(--bw) solid var(--accent); background: var(--panel); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.78rem; color: var(--accent); font-weight: 700; }
	.card-matrix { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem; }
	.matrix-card { padding: 1rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.6rem; }
	.matrix-card.is-active { border-color: var(--accent); }
	.matrix-card h3 { margin: 0; font-size: 1.15rem; line-height: 1.18; }
	.card-sub { margin: 0; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--muted); }
	.inspector-dock { padding: clamp(1rem, 2.4vw, 1.65rem); background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: center; }
	.inspector-copy { display: flex; flex-direction: column; gap: 0.75rem; }
	@media (min-width: 720px) { .card-matrix { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
	@media (min-width: 1120px) { .card-matrix { grid-template-columns: repeat(4, minmax(0, 1fr)); } .inspector-dock { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }
	.search-field { display: flex; align-items: center; gap: 0.5rem; }
	.sr-label { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--muted); }
	.search-field input { min-height: 44px; padding: 0.5rem 0.75rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.78rem; width: min(210px, 100%); }
	.trim-group { display: flex; align-items: center; gap: 0.45rem; }
	.empty-state { padding: 0.85rem; border: var(--bw) dashed var(--border); border-radius: var(--rad); background: var(--panel); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.6rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; color: var(--muted); }
	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
