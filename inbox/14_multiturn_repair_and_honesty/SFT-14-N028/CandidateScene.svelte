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
		{ id: "ts-1", code: "N028-D1", title: "Discriminated Union", status: "ACTIVE", metric: "0 ANY", score: 62, spec: "Strict TS 7.1", detail: "Replaced loose casts in Halogen Labor with an exhaustive discriminated union covering every contract state." },
		{ id: "ts-2", code: "N028-D2", title: "Self-Contained Types", status: "VERIFIED", metric: "100%", score: 80, spec: "Zero dangling imports", detail: "Removed nonexistent relative type module imports and co-located readonly interfaces directly in scope." },
		{ id: "ts-3", code: "N028-D3", title: "Keyed Collection Diff", status: "ACTIVE", metric: "31 ROWS", score: 31, spec: "keyed each (item.id)", detail: "Keyed every rendered list by stable domain identifier so DOM nodes and focus state stay deterministic." },
		{ id: "ts-4", code: "N028-D4", title: "Typed Event Narrowing", status: "READY", metric: "76 MS", score: 76, spec: "No @ts-ignore", detail: "Typed all DOM callbacks and derived aggregations cleanly with zero compiler suppressions." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showGuides = $state(true);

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

<section class={['halogen-labor-shell', { 'has-guides': showGuides }]} aria-label="Halogen Labor kinetic brutalism workspace" {@attach attachMotion}>
	<div class="drafting-border">
		<header class="masthead">
			<div>
				<span class="kicker">N028 · STRICT TS 7.1 · ZERO ANY · KEYED COLLECTIONS</span>
				<h1>Halogen Labor</h1>
			</div>
			<div class="arch-controls">
			<button type="button" class="ctrl-btn" aria-pressed={showGuides} onclick={() => (showGuides = !showGuides)}>
				{showGuides ? 'Overlay Grid: Active' : 'Overlay Grid: Hidden'}
			</button>
			<span class="trim-val">ACTIVE {activeIndex + 1} / {ITEMS.length}</span>
		</div>
		</header>

		<main class="drafting-body">
			<section class="drafting-canvas">
				<div class="folio-top">
					<span class="mono-meta">SHEET {activeItem.code} · SCALE 1:1</span>
					<span class="status-pill">{activeItem.status}</span>
				</div>
				<div class="art-frame tall-art"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<rect x="20" y="20" width="320" height="140" fill="none" stroke="var(--ink)" stroke-width="2" />
			<line x1="20" y1="90" x2="340" y2="90" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="10 6" />
			<g data-kinetic>
				<rect x="44" y="38" width="76" height="104" fill="var(--ink)" />
				<rect x="136" y="38" width="96" height="48" fill="var(--accent)" stroke="var(--ink)" stroke-width="2" />
				<rect x="136" y="98" width="176" height="44" fill="none" stroke="var(--ink)" stroke-width="2.5" />
				<rect x="248" y="38" width="64" height="48" fill="none" stroke="var(--accent)" stroke-width="2.5" />
			</g>
		</svg></div>
				<div class="drafting-caption">
					<h2>{activeItem.title}</h2>
					<p class="detail-copy">{activeItem.detail}</p>
				</div>
			</section>

			<aside class="title-block">
				<div class="col-head"><span>LAYERS</span><span>{ITEMS.length}</span></div>
				<div class="item-list" role="group" aria-label="Halogen Labor records">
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
				<div class="tb-stamp">
					<div><span class="spec-k">SPEC</span><strong>{activeItem.spec}</strong></div>
					<div><span class="spec-k">METRIC</span><strong>{activeItem.metric}</strong></div>
				</div>
			</aside>
		</main>
	</div>

	<footer class="foot-bar">
		<span>N028 · KINETIC BRUTALISM · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.halogen-labor-shell {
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
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.halogen-labor-shell *, .halogen-labor-shell *::before, .halogen-labor-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.col-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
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
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.drafting-border { border: 2px solid var(--strong-border); padding: clamp(0.85rem, 2vw, 1.5rem); display: grid; grid-template-rows: auto 1fr; gap: 1.1rem; background: var(--surface); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.85rem; border-bottom: 1.5px solid var(--strong-border); }
	.drafting-body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.1rem; align-items: stretch; }
	.drafting-canvas { padding: 1.1rem; background: var(--panel); border: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; }
	.drafting-caption { display: flex; flex-direction: column; gap: 0.45rem; }
	.title-block { padding: 1rem; background: var(--bg); border: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem; }
	.tb-stamp { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.65rem; padding-top: 0.8rem; border-top: 1.5px solid var(--strong-border); }
	.tb-stamp > div { display: flex; flex-direction: column; gap: 0.2rem; }
	@media (min-width: 960px) { .drafting-body { grid-template-columns: minmax(0, 1.5fr) 330px; } }

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
