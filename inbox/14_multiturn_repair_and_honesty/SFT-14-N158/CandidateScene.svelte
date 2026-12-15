<script lang="ts">
	import '@fontsource-variable/rethink-sans';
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
		{ id: "ts-1", code: "N158-D1", title: "Discriminated Union", status: "ACTIVE", metric: "0 ANY", score: 45, spec: "Strict TS 7.1", detail: "Replaced loose casts in Kante Licht with an exhaustive discriminated union covering every contract state." },
		{ id: "ts-2", code: "N158-D2", title: "Self-Contained Types", status: "VERIFIED", metric: "100%", score: 63, spec: "Zero dangling imports", detail: "Removed nonexistent relative type module imports and co-located readonly interfaces directly in scope." },
		{ id: "ts-3", code: "N158-D3", title: "Keyed Collection Diff", status: "ACTIVE", metric: "68 ROWS", score: 68, spec: "keyed each (item.id)", detail: "Keyed every rendered list by stable domain identifier so DOM nodes and focus state stay deterministic." },
		{ id: "ts-4", code: "N158-D4", title: "Typed Event Narrowing", status: "READY", metric: "78 MS", score: 78, spec: "No @ts-ignore", detail: "Typed all DOM callbacks and derived aggregations cleanly with zero compiler suppressions." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showGuides = $state(true);

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { rotation: 360, duration: 9, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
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
<section class={['kante-licht-shell', { 'has-guides': showGuides }]} aria-label="Kante Licht aerospace telemetry hud workspace" {@attach attachMotion}>
	<div class="bento-shell">
		<aside class="side-rail">
			<div class="rail-brand">
				<span class="kicker">N158 · STRICT TS 7.1 · ZERO ANY · KEYED COLLECTIONS</span>
				<h1>Kante Licht</h1>
			</div>
			<div class="item-list" role="group" aria-label="Kante Licht records">
			{#each ITEMS as item (item.id)}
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
				<span>N158 · AEROSPACE TELEMETRY HUD</span>
				<strong>{activeItem.metric}</strong>
			</div>
		</aside>

		<main class="bento-grid">
			<div class="bento-bar"><div class="arch-controls">
			<button type="button" class="ctrl-btn" aria-pressed={showGuides} onclick={() => (showGuides = !showGuides)}>
				{showGuides ? 'Overlay Grid: Active' : 'Overlay Grid: Hidden'}
			</button>
			<span class="trim-val">ACTIVE {activeIndex + 1} / {ITEMS.length}</span>
		</div></div>
			<article class="bento-stage">
				<div class="folio-top">
					<span class="status-pill">{activeItem.status}</span>
					<span class="mono-meta">{activeItem.code}</span>
				</div>
				<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<circle cx="180" cy="90" r="68" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<circle cx="180" cy="90" r="44" fill="none" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4 4" />
			<circle cx="180" cy="90" r="20" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<line x1="80" y1="90" x2="280" y2="90" stroke="var(--border)" stroke-width="1" />
			<line x1="180" y1="14" x2="180" y2="166" stroke="var(--border)" stroke-width="1" />
			<g data-kinetic>
				<line x1="180" y1="90" x2="242" y2="54" stroke="var(--accent)" stroke-width="2.2" />
				<circle cx="242" cy="54" r="5" fill="var(--accent)" />
				<circle cx="180" cy="90" r="56" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="36 18 10 18" />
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
		<span>N158 · AEROSPACE TELEMETRY HUD · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.kante-licht-shell {
		--bg: oklch(0.13 0.022 248);
		--surface: oklch(0.18 0.026 248);
		--panel: oklch(0.105 0.020 248);
		--ink: oklch(0.94 0.010 218);
		--muted: oklch(0.70 0.024 226);
		--accent: oklch(0.77 0.145 200);
		--accent-ink: oklch(0.13 0.02 220);
		--border: oklch(0.31 0.032 244);
		--strong-border: oklch(0.77 0.145 200);
		--rad: 3px;
		--bw: 1px;
		--shadow: 0 10px 28px oklch(0.05 0.02 250 / 0.55);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: radial-gradient(circle at 22% 18%, oklch(0.26 0.05 210 / 0.25), transparent 50%);
		color: var(--ink);
		font-family: 'Rethink Sans Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.kante-licht-shell *, .kante-licht-shell *::before, .kante-licht-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.has-guides .art-frame { background-image: linear-gradient(to right, oklch(0.55 0.02 250 / 0.16) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.55 0.02 250 / 0.16) 1px, transparent 1px); background-size: 24px 24px; outline: 1px dashed var(--accent); outline-offset: -6px; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.trim-val { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--accent); padding: 0.35rem 0.6rem; border: 1px solid var(--border); background: var(--panel); }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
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
