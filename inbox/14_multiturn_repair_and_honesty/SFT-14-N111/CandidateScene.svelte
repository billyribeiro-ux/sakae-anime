<script lang="ts">
	import '@fontsource/instrument-serif';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Snippet } from 'svelte';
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

	interface Props {
		brandTitle?: string;
		colophon?: Snippet<[DomainRecord]>;
	}
	const ITEMS: readonly DomainRecord[] = [
		{ id: "ed-1", code: "N111-01", title: "Primary Folio Plate", status: "ACTIVE", metric: "61 LP/MM", score: 61, spec: "Typed $props() + Snippet", detail: "Migrated Typo Kammer composition from legacy slot wrappers to typed Snippet parameters with zero compiler diagnostics." },
		{ id: "ed-2", code: "N111-02", title: "Reactive Derivation", status: "VERIFIED", metric: "80 LP/MM", score: 80, spec: "$state() -> $derived()", detail: "Replaced legacy reactive labels in Typo Kammer with fine-grained $derived() runes and native onclick callbacks." },
		{ id: "ed-3", code: "N111-03", title: "Attachment Lifecycle", status: "ACTIVE", metric: "70 LP/MM", score: 70, spec: "@attach GSAP", detail: "Scoped GSAP motion inside an Attachment teardown returning mm.revert() and gsap.ticker.sleep()." },
		{ id: "ed-4", code: "N111-04", title: "Press Proof Master", status: "READY", metric: "66 LP/MM", score: 66, spec: "Svelte 5.61.0", detail: "Validated Typo Kammer across 390px, 768px, and 1440px viewports with deterministic reduced-motion settling." }
	];

	let { brandTitle = 'Typo Kammer', colophon }: Props = $props();
	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showGuides = $state(true);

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
{#snippet defaultColophon(rec: DomainRecord)}
	<p class="detail-copy">{rec.detail}</p>
{/snippet}
<section class={['typo-kammer-shell', { 'has-guides': showGuides }]} aria-label="Typo Kammer 35mm cinema noir workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N111 · SVELTE 5.60.2 RUNES · SNIPPETS · ATTACHMENTS</span>
			<h1>{brandTitle}</h1>
		</div>
		<div class="arch-controls">
			<button type="button" class="ctrl-btn" aria-pressed={showGuides} onclick={() => (showGuides = !showGuides)}>
				{showGuides ? 'Overlay Grid: Active' : 'Overlay Grid: Hidden'}
			</button>
			<span class="trim-val">ACTIVE {activeIndex + 1} / {ITEMS.length}</span>
		</div>
	</header>

	<div class="accent-rule" aria-hidden="true"><div class="accent-runner" data-kinetic-bar></div></div>

	<main class="broadsheet-main">
		<article class="hero-folio">
			<div class="folio-top">
				<span class="status-pill">{activeItem.status}</span>
				<span class="mono-meta">{activeItem.code} · {activeItem.spec}</span>
			</div>
			<h2 class="display-title">{activeItem.title}</h2>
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
			{#if colophon}{@render colophon(activeItem)}{:else}{@render defaultColophon(activeItem)}{/if}
		</article>

		<aside class="index-column">
			<div class="col-head"><span>RECORD INDEX</span><span>{ITEMS.length} ENTRIES</span></div>
			<div class="item-list" role="group" aria-label="Typo Kammer records">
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
			<div class="meter-card">
				<div class="meter-head"><span>{activeItem.spec}</span><strong>{activeItem.metric}</strong></div>
				<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
			</div>
		</aside>
	</main>

	<section class="spec-strip" aria-label="Technical specifications">
		<div class="spec-cell"><span class="spec-k">ACTIVE SPEC</span><strong>{activeItem.spec}</strong></div>
		<div class="spec-cell"><span class="spec-k">TELEMETRY</span><strong>{activeItem.metric}</strong></div>
		<div class="spec-cell"><span class="spec-k">VIEWPORT CONTRACT</span><strong>390 · 768 · 1440 · 0PX BLEED</strong></div>
	</section>

	<footer class="foot-bar">
		<span>N111 · 35MM CINEMA NOIR · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.typo-kammer-shell {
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
		grid-template-rows: auto auto 1fr auto auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.typo-kammer-shell *, .typo-kammer-shell *::before, .typo-kammer-shell *::after { box-sizing: border-box; }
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
	.meter-card { padding: 0.85rem; background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: flex; flex-direction: column; gap: 0.5rem; }
	.meter-head { display: flex; justify-content: space-between; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; }
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 1rem; border-bottom: 2px solid var(--strong-border); }
	.accent-rule { height: 5px; background: var(--border); overflow: hidden; }
	.accent-runner { width: 38%; height: 100%; background: var(--accent); }
	.broadsheet-main { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: stretch; }
	.hero-folio, .index-column { background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: clamp(1rem, 2.4vw, 1.85rem); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; min-width: 0; }
	.hero-folio { border-left: 4px solid var(--accent); }
	.display-title { font-size: clamp(1.75rem, 3.8vw, 3.1rem); line-height: 1.02; margin: 0; }
	.spec-strip { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.75rem; }
	.spec-cell { padding: 0.9rem 1.1rem; background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: flex; flex-direction: column; gap: 0.25rem; }
	@media (min-width: 900px) {
		.broadsheet-main { grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.95fr); }
		.spec-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	}

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
