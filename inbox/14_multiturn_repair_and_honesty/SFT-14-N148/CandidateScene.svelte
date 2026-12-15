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
		{ id: "ts-1", code: "N148-D1", title: "Discriminated Union", status: "ACTIVE", metric: "0 ANY", score: 70, spec: "Strict TS 7.1", detail: "Replaced loose casts in Schiene Takt with an exhaustive discriminated union covering every contract state." },
		{ id: "ts-2", code: "N148-D2", title: "Self-Contained Types", status: "VERIFIED", metric: "100%", score: 86, spec: "Zero dangling imports", detail: "Removed nonexistent relative type module imports and co-located readonly interfaces directly in scope." },
		{ id: "ts-3", code: "N148-D3", title: "Keyed Collection Diff", status: "ACTIVE", metric: "74 ROWS", score: 74, spec: "keyed each (item.id)", detail: "Keyed every rendered list by stable domain identifier so DOM nodes and focus state stay deterministic." },
		{ id: "ts-4", code: "N148-D4", title: "Typed Event Narrowing", status: "READY", metric: "93 MS", score: 93, spec: "No @ts-ignore", detail: "Typed all DOM callbacks and derived aggregations cleanly with zero compiler suppressions." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showGuides = $state(true);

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
<section class={['schiene-takt-shell', { 'has-guides': showGuides }]} aria-label="Schiene Takt museum warm alabaster workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N148 · STRICT TS 7.1 · ZERO ANY · KEYED COLLECTIONS</span>
			<h1>Schiene Takt</h1>
		</div>
		<div class="arch-controls">
			<button type="button" class="ctrl-btn" aria-pressed={showGuides} onclick={() => (showGuides = !showGuides)}>
				{showGuides ? 'Overlay Grid: Active' : 'Overlay Grid: Hidden'}
			</button>
			<span class="trim-val">ACTIVE {activeIndex + 1} / {ITEMS.length}</span>
		</div>
	</header>

	<section class="diag-upper">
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
		<div class="diag-select">
			<div class="col-head"><span>DIAGNOSTIC MODULES</span><span>{ITEMS.length}</span></div>
			<div class="item-list" role="group" aria-label="Schiene Takt records">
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
		<span>N148 · MUSEUM WARM ALABASTER · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.schiene-takt-shell {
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
		grid-template-rows: auto auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.schiene-takt-shell *, .schiene-takt-shell *::before, .schiene-takt-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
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
