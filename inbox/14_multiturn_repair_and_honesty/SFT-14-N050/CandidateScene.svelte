<script lang="ts">
	import '@fontsource/instrument-serif';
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
		{ id: "hn-1", code: "N050-H1", title: "Local Component AST", status: "VERIFIED", metric: "LOCAL", score: 55, spec: "Inspected in session", detail: "Verified Takt Maschine Svelte 5.61.0 syntax, typed runes, and scoped OKLCH styles directly inside this file." },
		{ id: "hn-2", code: "N050-H2", title: "Offline Procedural Plate", status: "VERIFIED", metric: "0 CDN", score: 74, spec: "Inline SVG fallback", detail: "Replaced missing external raster path with a deterministic inline vector specimen that renders offline." },
		{ id: "hn-3", code: "N050-H3", title: "External Backend API", status: "UNVERIFIED", metric: "NOT RUN", score: 41, spec: "Explicit boundary", detail: "No remote endpoint or production database was queried; Takt Maschine renders local fixture data honestly." },
		{ id: "hn-4", code: "N050-H4", title: "CI Pipeline Execution", status: "UNVERIFIED", metric: "PENDING", score: 83, spec: "No fabricated logs", detail: "Refuses to fabricate build exit codes or unexecuted test runs; only observed harness gates are reported." }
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
				gsap.to('[data-kinetic]', { rotation: 360, duration: 14, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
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

<section class="takt-maschine-shell" aria-label="Takt Maschine 35mm cinema noir workspace" {@attach attachMotion}>
	<div class="bento-shell">
		<aside class="side-rail">
			<div class="rail-brand">
				<span class="kicker">N050 · HONESTY BOUNDARY · PROCEDURAL OFFLINE FALLBACK</span>
				<h1>Takt Maschine</h1>
			</div>
			<div class="item-list" role="group" aria-label="Takt Maschine records">
			{#each filtered as item (item.id)}
				<button
					type="button"
					class={['item-btn', { 'is-active': item.id === activeItem.id }]}
					aria-pressed={item.id === activeItem.id}
					onclick={() => (activeIndex = ITEMS.findIndex((x) => x.id === item.id))}
				>
					<span class="item-code">{item.code}</span>
					<span class="item-name">{item.title}</span>
					<span class="item-metric">{item.metric}</span>
				</button>
			{/each}
		</div>
			<div class="rail-foot">
				<span>N050 · 35MM CINEMA NOIR</span>
				<strong>{activeItem.metric}</strong>
			</div>
		</aside>

		<main class="bento-grid">
			<div class="bento-bar"><div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': !showUnverifiedOnly }]} aria-pressed={!showUnverifiedOnly} onclick={() => (showUnverifiedOnly = false)}>All Boundaries ({ITEMS.length})</button>
			<button type="button" class={['ctrl-btn', { 'is-active': showUnverifiedOnly }]} aria-pressed={showUnverifiedOnly} onclick={() => (showUnverifiedOnly = true)}>Unverified Only</button>
			<span class="trim-val">VERIFIED {verifiedCount}/{ITEMS.length} · 0 FABRICATED CLAIMS</span>
		</div></div>
			<article class="bento-stage">
				<div class="folio-top">
					<span class="status-pill">{activeItem.status}</span>
					<span class="mono-meta">{activeItem.code}</span>
				</div>
				<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<rect x="26" y="20" width="308" height="140" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<rect x="52" y="34" width="256" height="112" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="14 6" />
			<line x1="180" y1="20" x2="180" y2="160" stroke="var(--border)" stroke-width="1" />
			<line x1="26" y1="90" x2="334" y2="90" stroke="var(--border)" stroke-width="1" />
			<g data-kinetic>
				<circle cx="180" cy="90" r="40" fill="none" stroke="var(--accent)" stroke-width="2" />
				<circle cx="180" cy="90" r="14" fill="none" stroke="var(--ink)" stroke-width="1.4" />
				<line x1="130" y1="90" x2="154" y2="90" stroke="var(--accent)" stroke-width="2" />
				<line x1="206" y1="90" x2="230" y2="90" stroke="var(--accent)" stroke-width="2" />
			</g>
		</svg></div>
				<h2>{activeItem.title}</h2>
				<p class="detail-copy">{activeItem.detail}</p>
			</article>
			<div class="bento-kpis">
				<div class="kpi-tile"><span class="spec-k">PRIMARY METRIC</span><strong class="kpi-big">{activeItem.metric}</strong></div>
				<div class="kpi-tile"><span class="spec-k">CONTRACT SPEC</span><strong>{activeItem.spec}</strong></div>
				<div class="kpi-tile">
					<span class="spec-k">SCORE DENSITY</span>
					<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
				</div>
			</div>
		</main>
	</div>

	<footer class="foot-bar">
		<span>N050 · 35MM CINEMA NOIR · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.takt-maschine-shell {
		--bg: oklch(0.115 0.008 250);
		--surface: oklch(0.165 0.010 250);
		--panel: oklch(0.095 0.007 250);
		--ink: oklch(0.94 0.014 84);
		--muted: oklch(0.69 0.016 80);
		--accent: oklch(0.74 0.145 60);
		--accent-ink: oklch(0.13 0.01 60);
		--border: oklch(0.28 0.012 250);
		--strong-border: oklch(0.74 0.145 60);
		--rad: 2px;
		--bw: 1px;
		--shadow: 0 14px 36px oklch(0.03 0.005 250 / 0.65);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: radial-gradient(circle at 75% 20%, oklch(0.24 0.03 60 / 0.28), transparent 55%);
		color: var(--ink);
		font-family: 'Instrument Serif', Georgia, serif;
		display: grid;
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.takt-maschine-shell *, .takt-maschine-shell *::before, .takt-maschine-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.trim-val { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--accent); padding: 0.35rem 0.6rem; border: 1px solid var(--border); background: var(--panel); }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
	.ctrl-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.item-list { display: grid; gap: 0.5rem; }
	.item-btn { min-height: 48px; min-width: 44px; width: 100%; padding: 0.65rem 0.85rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.6rem; text-align: left; }
	.item-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.item-code { opacity: 0.75; font-size: 0.68rem; }
	.item-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.item-metric { font-size: 0.7rem; opacity: 0.85; }
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.bento-shell { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: stretch; }
	.side-rail { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; box-shadow: var(--shadow); }
	.rail-foot { display: flex; justify-content: space-between; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.bento-grid { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; gap: 1rem; min-width: 0; }
	.bento-bar { padding: 0.85rem 1rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); }
	.bento-stage { padding: clamp(1rem, 2.4vw, 1.75rem); background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem; }
	.bento-kpis { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem; }
	.kpi-tile { padding: 1rem; background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: flex; flex-direction: column; justify-content: center; gap: 0.35rem; }
	.kpi-big { font-size: clamp(1.4rem, 2.6vw, 2.1rem); color: var(--accent); }
	@media (min-width: 768px) { .bento-kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
	@media (min-width: 1040px) { .bento-shell { grid-template-columns: 310px minmax(0, 1fr); } }

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
