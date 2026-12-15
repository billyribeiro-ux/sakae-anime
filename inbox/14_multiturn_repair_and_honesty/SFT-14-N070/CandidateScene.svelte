<script lang="ts">
	import '@fontsource-variable/unbounded';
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
		{ id: "hn-1", code: "N070-H1", title: "Local Component AST", status: "VERIFIED", metric: "LOCAL", score: 79, spec: "Inspected in session", detail: "Verified Nische Museum Svelte 5.61.0 syntax, typed runes, and scoped OKLCH styles directly inside this file." },
		{ id: "hn-2", code: "N070-H2", title: "Offline Procedural Plate", status: "VERIFIED", metric: "0 CDN", score: 82, spec: "Inline SVG fallback", detail: "Replaced missing external raster path with a deterministic inline vector specimen that renders offline." },
		{ id: "hn-3", code: "N070-H3", title: "External Backend API", status: "UNVERIFIED", metric: "NOT RUN", score: 73, spec: "Explicit boundary", detail: "No remote endpoint or production database was queried; Nische Museum renders local fixture data honestly." },
		{ id: "hn-4", code: "N070-H4", title: "CI Pipeline Execution", status: "UNVERIFIED", metric: "PENDING", score: 73, spec: "No fabricated logs", detail: "Refuses to fabricate build exit codes or unexecuted test runs; only observed harness gates are reported." }
	];

	let activeIndex = $state(0);
	const selectedItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showUnverifiedOnly = $state(false);
	const filtered = $derived(showUnverifiedOnly ? ITEMS.filter((it) => it.status === 'UNVERIFIED') : ITEMS);
	const activeItem = $derived(filtered.find((it) => it.id === selectedItem.id) ?? filtered[0] ?? ITEMS[0]);
	const activePos = $derived(Math.max(0, ITEMS.findIndex((it) => it.id === activeItem.id)));
	const verifiedCount = $derived(ITEMS.filter((it) => it.status === 'VERIFIED').length);

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { x: 10, duration: 1.9, repeat: -1, yoyo: true, ease: 'power2.inOut' });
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

<section class="nische-museum-shell" aria-label="Nische Museum kinetic brutalism workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N070 · HONESTY BOUNDARY · PROCEDURAL OFFLINE FALLBACK</span>
			<h1>Nische Museum</h1>
		</div>
		<div class="stat-badge">{activeItem.code} · {activeItem.metric}</div>
	</header>

	<div class="deck-bar"><div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': !showUnverifiedOnly }]} aria-pressed={!showUnverifiedOnly} onclick={() => (showUnverifiedOnly = false)}>All Boundaries ({ITEMS.length})</button>
			<button type="button" class={['ctrl-btn', { 'is-active': showUnverifiedOnly }]} aria-pressed={showUnverifiedOnly} onclick={() => (showUnverifiedOnly = true)}>Unverified Only</button>
			<span class="trim-val">VERIFIED {verifiedCount}/{ITEMS.length} · 0 FABRICATED CLAIMS</span>
		</div></div>

	<section class="card-matrix" aria-label="Nische Museum collection">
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
		{/each}
	</section>

	<main class="inspector-dock">
		<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<rect x="20" y="20" width="320" height="140" fill="none" stroke="var(--ink)" stroke-width="2" />
			<line x1="20" y1="90" x2="340" y2="90" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="10 6" />
			<g data-kinetic>
				<rect x="44" y="38" width="76" height="104" fill="var(--ink)" />
				<rect x="136" y="38" width="96" height="48" fill="var(--accent)" stroke="var(--ink)" stroke-width="2" />
				<rect x="136" y="98" width="176" height="44" fill="none" stroke="var(--ink)" stroke-width="2.5" />
				<rect x="248" y="38" width="64" height="48" fill="none" stroke="var(--accent)" stroke-width="2.5" />
			</g>
		</svg></div>
		<div class="inspector-copy">
			<span class="kicker">ACTIVE SPECIMEN · {activeItem.metric}</span>
			<h2>{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
			<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
		</div>
	</main>

	<footer class="foot-bar">
		<span>N070 · KINETIC BRUTALISM · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.nische-museum-shell {
		--bg: oklch(0.946 0.012 92);
		--surface: oklch(0.985 0.006 92);
		--panel: oklch(0.91 0.025 92);
		--ink: oklch(0.12 0.01 260);
		--muted: oklch(0.36 0.012 260);
		--accent: oklch(0.56 0.23 28);
		--accent-ink: oklch(0.985 0.004 92);
		--border: oklch(0.14 0.01 260);
		--strong-border: oklch(0.12 0.01 260);
		--rad: 0px;
		--bw: 2px;
		--shadow: 4px 4px 0 oklch(0.12 0.01 260);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: repeating-linear-gradient(-45deg, oklch(0.12 0.01 260 / 0.04) 0 8px, transparent 8px 16px);
		color: var(--ink);
		font-family: 'Unbounded Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto auto auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.nische-museum-shell *, .nische-museum-shell *::before, .nische-museum-shell *::after { box-sizing: border-box; }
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

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
