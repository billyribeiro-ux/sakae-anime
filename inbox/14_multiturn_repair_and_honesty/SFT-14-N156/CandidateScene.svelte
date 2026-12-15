<script lang="ts">
	import '@fontsource-variable/archivo';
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
		{ id: "ok-1", code: "N156-T1", title: "OKLCH Surface Ladder", status: "ACTIVE", metric: "L 60%", score: 60, spec: "@layer tokens", detail: "Replaced utility classes in Faser Optik with perceptually uniform OKLCH custom properties inside scoped CSS." },
		{ id: "ok-2", code: "N156-T2", title: "Inline Semantic Glyphs", status: "VERIFIED", metric: "60 PX", score: 60, spec: "Zero icon runtime", detail: "Authored crisp inline SVG stroke icons with currentColor inheritance and zero external icon package imports." },
		{ id: "ok-3", code: "N156-T3", title: "WCAG AA Contrast Gate", status: "ACTIVE", metric: "7.4:1", score: 40, spec: "Verified ink/paper", detail: "Calibrated foreground ink and accent pills in Faser Optik for legible contrast across desktop and mobile." },
		{ id: "ok-4", code: "N156-T4", title: "Cascade Layer Discipline", status: "READY", metric: "71 KB", score: 71, spec: "Scoped <style>", detail: "Organized base, layout, and component rules into deterministic CSS cascade layers with zero bleed." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let highContrast = $state(false);

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { x: 18, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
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
<section class={['faser-optik-shell', { 'is-high-contrast': highContrast }]} aria-label="Faser Optik swiss editorial print workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N156 · SCOPED @LAYER OKLCH · INLINE SEMANTIC SVG</span>
			<h1>Faser Optik</h1>
		</div>
		<div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': highContrast }]} aria-pressed={highContrast} onclick={() => (highContrast = !highContrast)}>
				<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.6" /><path d="M8 2a6 6 0 0 1 0 12V2Z" fill="currentColor" /></svg>
				<span>{highContrast ? 'Contrast: Boosted' : 'Contrast: Standard'}</span>
			</button>
			<span class="trim-val">ZERO TAILWIND · ZERO LUCIDE · PURE OKLCH</span>
		</div>
	</header>

	<main class="triptych-grid">
		<aside class="tri-col">
			<div class="col-head"><span>QUEUE</span><span>{ITEMS.length}</span></div>
			<div class="item-list" role="group" aria-label="Faser Optik records">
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
		</aside>

		<article class="tri-center">
			<div class="folio-top">
				<span class="status-pill">{activeItem.status}</span>
				<span class="mono-meta">{activeItem.code}</span>
			</div>
			<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<line x1="20" y1="30" x2="340" y2="30" stroke="var(--border)" stroke-width="1" />
			<line x1="20" y1="90" x2="340" y2="90" stroke="var(--border)" stroke-width="1" />
			<line x1="20" y1="150" x2="340" y2="150" stroke="var(--border)" stroke-width="1" />
			<line x1="90" y1="14" x2="90" y2="166" stroke="var(--border)" stroke-width="1" />
			<line x1="180" y1="14" x2="180" y2="166" stroke="var(--border)" stroke-width="1" />
			<line x1="270" y1="14" x2="270" y2="166" stroke="var(--border)" stroke-width="1" />
			<rect x="20" y="30" width="70" height="60" fill="var(--accent)" opacity="0.16" />
			<g data-kinetic>
				<rect x="90" y="30" width="90" height="120" fill="none" stroke="var(--accent)" stroke-width="2" />
				<circle cx="180" cy="90" r="34" fill="none" stroke="var(--ink)" stroke-width="1.5" />
				<line x1="140" y1="90" x2="220" y2="90" stroke="var(--accent)" stroke-width="1.75" />
				<line x1="180" y1="50" x2="180" y2="130" stroke="var(--accent)" stroke-width="1.75" />
				<circle cx="270" cy="90" r="8" fill="var(--accent)" />
			</g>
		</svg></div>
			<h2>{activeItem.title}</h2>
		</article>

		<aside class="tri-col">
			<div class="col-head"><span>SPECIFICATION</span><span>{activeItem.metric}</span></div>
			<p class="detail-copy">{activeItem.detail}</p>
			<dl class="spec-dl">
				<div><dt>CONTRACT</dt><dd>{activeItem.spec}</dd></div>
				<div><dt>STATUS</dt><dd>{activeItem.status}</dd></div>
				<div><dt>SCORE</dt><dd>{activeItem.score} / 100</dd></div>
			</dl>
			<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
		</aside>
	</main>

	<footer class="foot-bar">
		<span>N156 · SWISS EDITORIAL PRINT · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	@layer base {
	.faser-optik-shell {
		--bg: oklch(0.962 0.008 88);
		--surface: oklch(0.928 0.011 86);
		--panel: oklch(0.985 0.005 88);
		--ink: oklch(0.15 0.012 260);
		--muted: oklch(0.41 0.014 260);
		--accent: oklch(0.55 0.215 27);
		--accent-ink: oklch(0.985 0.004 88);
		--border: oklch(0.76 0.014 86);
		--strong-border: oklch(0.16 0.012 260);
		--rad: 0px;
		--bw: 1.5px;
		--shadow: none;

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: repeating-linear-gradient(90deg, oklch(0.84 0.01 86 / 0.35) 0 1px, transparent 1px 120px);
		color: var(--ink);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.faser-optik-shell.is-high-contrast { --border: var(--strong-border); --muted: var(--ink); }
	.faser-optik-shell *, .faser-optik-shell *::before, .faser-optik-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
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
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.9rem; border-bottom: var(--bw) solid var(--border); }
	.triptych-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: stretch; }
	.tri-col, .tri-center { padding: 1.15rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem; min-width: 0; }
	.tri-center { background: var(--panel); border-top: 3px solid var(--accent); }
	.spec-dl { display: grid; gap: 0.65rem; margin: 0; padding: 0.75rem 0; border-block: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; }
	.spec-dl dt { font-size: 0.66rem; color: var(--muted); }
	.spec-dl dd { margin: 0.15rem 0 0; font-size: 0.84rem; font-weight: 700; }
	@media (min-width: 1080px) { .triptych-grid { grid-template-columns: 280px minmax(0, 1fr) 300px; } }

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
	}
</style>
