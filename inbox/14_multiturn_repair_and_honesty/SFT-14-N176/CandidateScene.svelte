<script lang="ts">
	import '@fontsource-variable/space-grotesk';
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
		{ id: "ok-1", code: "N176-T1", title: "OKLCH Surface Ladder", status: "ACTIVE", metric: "L 71%", score: 71, spec: "@layer tokens", detail: "Replaced utility classes in Radar Sonde with perceptually uniform OKLCH custom properties inside scoped CSS." },
		{ id: "ok-2", code: "N176-T2", title: "Inline Semantic Glyphs", status: "VERIFIED", metric: "86 PX", score: 86, spec: "Zero icon runtime", detail: "Authored crisp inline SVG stroke icons with currentColor inheritance and zero external icon package imports." },
		{ id: "ok-3", code: "N176-T3", title: "WCAG AA Contrast Gate", status: "ACTIVE", metric: "7.4:1", score: 58, spec: "Verified ink/paper", detail: "Calibrated foreground ink and accent pills in Radar Sonde for legible contrast across desktop and mobile." },
		{ id: "ok-4", code: "N176-T4", title: "Cascade Layer Discipline", status: "READY", metric: "77 KB", score: 77, spec: "Scoped <style>", detail: "Organized base, layout, and component rules into deterministic CSS cascade layers with zero bleed." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let highContrast = $state(false);

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { scaleX: 1.07, rotation: -6, duration: 3.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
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
<section class={['radar-sonde-shell', { 'is-high-contrast': highContrast }]} aria-label="Radar Sonde liquid chrome optics workspace" {@attach attachMotion}>
	<div class="drafting-border">
		<header class="masthead">
			<div>
				<span class="kicker">N176 · SCOPED @LAYER OKLCH · INLINE SEMANTIC SVG</span>
				<h1>Radar Sonde</h1>
			</div>
			<div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': highContrast }]} aria-pressed={highContrast} onclick={() => (highContrast = !highContrast)}>
				<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.6" /><path d="M8 2a6 6 0 0 1 0 12V2Z" fill="currentColor" /></svg>
				<span>{highContrast ? 'Contrast: Boosted' : 'Contrast: Standard'}</span>
			</button>
			<span class="trim-val">ZERO TAILWIND · ZERO LUCIDE · PURE OKLCH</span>
		</div>
		</header>

		<main class="drafting-body">
			<section class="drafting-canvas">
				<div class="folio-top">
					<span class="mono-meta">SHEET {activeItem.code} · SCALE 1:1</span>
					<span class="status-pill">{activeItem.status}</span>
				</div>
				<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<ellipse cx="180" cy="90" rx="126" ry="56" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<ellipse cx="180" cy="90" rx="88" ry="40" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<g data-kinetic>
				<ellipse cx="180" cy="90" rx="108" ry="26" fill="none" stroke="var(--accent)" stroke-width="2" />
				<ellipse cx="180" cy="90" rx="52" ry="52" fill="var(--accent)" fill-opacity="0.12" stroke="var(--ink)" stroke-width="1.5" />
				<circle cx="180" cy="90" r="8" fill="var(--accent)" />
			</g>
		</svg></div>
				<div class="drafting-caption">
					<h2>{activeItem.title}</h2>
					<p class="detail-copy">{activeItem.detail}</p>
				</div>
			</section>

			<aside class="title-block">
				<div class="col-head"><span>LAYERS</span><span>{ITEMS.length}</span></div>
				<div class="item-list" role="group" aria-label="Radar Sonde records">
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
		<span>N176 · LIQUID CHROME OPTICS · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	@layer base {
	.radar-sonde-shell {
		--bg: oklch(0.165 0.012 255);
		--surface: oklch(0.22 0.015 255);
		--panel: oklch(0.13 0.010 255);
		--ink: oklch(0.95 0.008 245);
		--muted: oklch(0.72 0.014 245);
		--accent: oklch(0.81 0.075 224);
		--accent-ink: oklch(0.14 0.012 245);
		--border: oklch(0.36 0.018 250);
		--strong-border: oklch(0.81 0.075 224);
		--rad: 8px;
		--bw: 1px;
		--shadow: 0 12px 30px oklch(0.06 0.01 255 / 0.50);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: linear-gradient(135deg, oklch(0.24 0.016 250 / 0.55) 0%, oklch(0.14 0.012 255) 48%, oklch(0.22 0.02 230 / 0.45) 100%);
		color: var(--ink);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.radar-sonde-shell.is-high-contrast { --border: var(--strong-border); --muted: var(--ink); }
	.radar-sonde-shell *, .radar-sonde-shell *::before, .radar-sonde-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; }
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
	}
</style>
