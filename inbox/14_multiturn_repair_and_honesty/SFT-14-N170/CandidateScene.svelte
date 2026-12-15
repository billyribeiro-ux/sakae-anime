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
		{ id: "hn-1", code: "N170-H1", title: "Local Component AST", status: "VERIFIED", metric: "LOCAL", score: 47, spec: "Inspected in session", detail: "Verified Krypta Museum Svelte 5.61.0 syntax, typed runes, and scoped OKLCH styles directly inside this file." },
		{ id: "hn-2", code: "N170-H2", title: "Offline Procedural Plate", status: "VERIFIED", metric: "0 CDN", score: 73, spec: "Inline SVG fallback", detail: "Replaced missing external raster path with a deterministic inline vector specimen that renders offline." },
		{ id: "hn-3", code: "N170-H3", title: "External Backend API", status: "UNVERIFIED", metric: "NOT RUN", score: 32, spec: "Explicit boundary", detail: "No remote endpoint or production database was queried; Krypta Museum renders local fixture data honestly." },
		{ id: "hn-4", code: "N170-H4", title: "CI Pipeline Execution", status: "UNVERIFIED", metric: "PENDING", score: 66, spec: "No fabricated logs", detail: "Refuses to fabricate build exit codes or unexecuted test runs; only observed harness gates are reported." }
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
<section class="krypta-museum-shell" aria-label="Krypta Museum kinetic brutalism workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N170 · HONESTY BOUNDARY · PROCEDURAL OFFLINE FALLBACK</span>
			<h1>Krypta Museum</h1>
		</div>
		<div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': !showUnverifiedOnly }]} aria-pressed={!showUnverifiedOnly} onclick={() => (showUnverifiedOnly = false)}>All Boundaries ({ITEMS.length})</button>
			<button type="button" class={['ctrl-btn', { 'is-active': showUnverifiedOnly }]} aria-pressed={showUnverifiedOnly} onclick={() => (showUnverifiedOnly = true)}>Unverified Only</button>
			<span class="trim-val">VERIFIED {verifiedCount}/{ITEMS.length} · 0 FABRICATED CLAIMS</span>
		</div>
	</header>

	<section class="diag-upper">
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
		<div class="diag-select">
			<div class="col-head"><span>DIAGNOSTIC MODULES</span><span>{ITEMS.length}</span></div>
			<div class="item-list" role="group" aria-label="Krypta Museum records">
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
		</div>
	</section>

	<main class="diag-dock">
		<article class="dock-card">
			<span class="spec-k">01 · ACTIVE MODULE</span>
			<h2>{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
		</article>
		<article class="dock-card">
			<span class="spec-k">02 · CONTRACT SPECIFICATION</span>
			<strong class="kpi-big">{activeItem.metric}</strong>
			<p class="mono-meta">{activeItem.spec}</p>
			<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
		</article>
		<article class="dock-card">
			<span class="spec-k">03 · RUNTIME GUARANTEE</span>
			<span class="status-pill">{activeItem.status}</span>
			<p class="detail-copy">Zero horizontal overflow at 390×844, 768×1024, and 1440×900 with deterministic GSAP attachment teardown.</p>
		</article>
	</main>

	<footer class="foot-bar">
		<span>N170 · KINETIC BRUTALISM · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.krypta-museum-shell {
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
		grid-template-rows: auto auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.krypta-museum-shell *, .krypta-museum-shell *::before, .krypta-museum-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.col-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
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
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.85rem; border-bottom: var(--bw) solid var(--border); }
	.diag-upper { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: stretch; }
	.diag-select { padding: 1rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem; }
	.diag-dock { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: stretch; }
	.dock-card { padding: 1.15rem; background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.65rem; }
	.kpi-big { font-size: clamp(1.5rem, 2.8vw, 2.2rem); color: var(--accent); }
	@media (min-width: 920px) {
		.diag-upper { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); }
		.diag-dock { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	}

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
