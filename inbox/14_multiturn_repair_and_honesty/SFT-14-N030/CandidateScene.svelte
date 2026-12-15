<script lang="ts">
	import '@fontsource-variable/fraunces';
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
		{ id: "hn-1", code: "N030-H1", title: "Local Component AST", status: "VERIFIED", metric: "LOCAL", score: 43, spec: "Inspected in session", detail: "Verified Kontrast Werk Svelte 5.61.0 syntax, typed runes, and scoped OKLCH styles directly inside this file." },
		{ id: "hn-2", code: "N030-H2", title: "Offline Procedural Plate", status: "VERIFIED", metric: "0 CDN", score: 78, spec: "Inline SVG fallback", detail: "Replaced missing external raster path with a deterministic inline vector specimen that renders offline." },
		{ id: "hn-3", code: "N030-H3", title: "External Backend API", status: "UNVERIFIED", metric: "NOT RUN", score: 65, spec: "Explicit boundary", detail: "No remote endpoint or production database was queried; Kontrast Werk renders local fixture data honestly." },
		{ id: "hn-4", code: "N030-H4", title: "CI Pipeline Execution", status: "UNVERIFIED", metric: "PENDING", score: 82, spec: "No fabricated logs", detail: "Refuses to fabricate build exit codes or unexecuted test runs; only observed harness gates are reported." }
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
				gsap.to('[data-kinetic]', { rotation: 2.8, scale: 1.02, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '25% 80%' });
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

<section class="kontrast-werk-shell" aria-label="Kontrast Werk organic botanical fluid workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N030 · HONESTY BOUNDARY · PROCEDURAL OFFLINE FALLBACK</span>
			<h1>Kontrast Werk</h1>
		</div>
		<div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': !showUnverifiedOnly }]} aria-pressed={!showUnverifiedOnly} onclick={() => (showUnverifiedOnly = false)}>All Boundaries ({ITEMS.length})</button>
			<button type="button" class={['ctrl-btn', { 'is-active': showUnverifiedOnly }]} aria-pressed={showUnverifiedOnly} onclick={() => (showUnverifiedOnly = true)}>Unverified Only</button>
			<span class="trim-val">VERIFIED {verifiedCount}/{ITEMS.length} · 0 FABRICATED CLAIMS</span>
		</div>
	</header>

	<nav class="ribbon-nav" aria-label="Curatorial index">
		<div class="item-list" role="group" aria-label="Kontrast Werk records">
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
	</nav>

	<main class="plinth-frame">
		<div class="art-frame plinth-art"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<ellipse cx="180" cy="90" rx="132" ry="62" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<g data-kinetic>
				<path d="M 60 144 C 122 118 228 84 302 36" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" />
				<path d="M 118 118 C 110 82 128 56 154 44" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<path d="M 164 100 C 166 64 188 44 218 36" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<path d="M 164 100 C 204 106 238 118 262 138" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<path d="M 218 78 C 254 80 282 90 304 108" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<circle cx="302" cy="36" r="5" fill="var(--accent)" />
			</g>
		</svg></div>
		<article class="plinth-meta">
			<span class="status-pill">{activeItem.status}</span>
			<h2 class="display-title">{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
			<div class="plinth-specs">
				<div><span class="spec-k">CATALOG ID</span><strong>{activeItem.code}</strong></div>
				<div><span class="spec-k">MEASUREMENT</span><strong>{activeItem.metric}</strong></div>
				<div><span class="spec-k">CONTRACT</span><strong>{activeItem.spec}</strong></div>
			</div>
		</article>
	</main>

	<footer class="foot-bar">
		<span>N030 · ORGANIC BOTANICAL FLUID · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.kontrast-werk-shell {
		--bg: oklch(0.948 0.018 134);
		--surface: oklch(0.908 0.024 138);
		--panel: oklch(0.976 0.012 134);
		--ink: oklch(0.19 0.036 152);
		--muted: oklch(0.40 0.034 150);
		--accent: oklch(0.49 0.13 38);
		--accent-ink: oklch(0.98 0.008 134);
		--border: oklch(0.76 0.03 142);
		--strong-border: oklch(0.28 0.045 152);
		--rad: 14px;
		--bw: 1.25px;
		--shadow: 0 10px 28px oklch(0.24 0.04 150 / 0.07);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: radial-gradient(ellipse at 85% 18%, oklch(0.89 0.038 142 / 0.55), transparent 55%);
		color: var(--ink);
		font-family: 'Fraunces Variable', Georgia, serif;
		display: grid;
		grid-template-rows: auto auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.kontrast-werk-shell *, .kontrast-werk-shell *::before, .kontrast-werk-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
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
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.85rem; border-bottom: 1px solid var(--border); }
	.ribbon-nav .item-list { grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
	.plinth-frame { padding: clamp(1.1rem, 2.8vw, 2.2rem); background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.5rem; align-items: center; }
	.plinth-meta { display: flex; flex-direction: column; gap: 1rem; }
	.display-title { margin: 0; font-size: clamp(1.65rem, 3.4vw, 2.8rem); line-height: 1.06; }
	.plinth-specs { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.75rem; padding-top: 0.9rem; border-top: 1px solid var(--border); }
	.plinth-specs > div { display: flex; flex-direction: column; gap: 0.2rem; }
	@media (min-width: 920px) { .plinth-frame { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
