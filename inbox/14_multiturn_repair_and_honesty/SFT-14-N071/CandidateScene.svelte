<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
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
		{ id: "ed-1", code: "N071-01", title: "Primary Folio Plate", status: "ACTIVE", metric: "71 LP/MM", score: 71, spec: "Typed $props() + Snippet", detail: "Migrated Zenit Telemetrie composition from legacy slot wrappers to typed Snippet parameters with zero compiler diagnostics." },
		{ id: "ed-2", code: "N071-02", title: "Reactive Derivation", status: "VERIFIED", metric: "81 LP/MM", score: 81, spec: "$state() -> $derived()", detail: "Replaced legacy reactive labels in Zenit Telemetrie with fine-grained $derived() runes and native onclick callbacks." },
		{ id: "ed-3", code: "N071-03", title: "Attachment Lifecycle", status: "ACTIVE", metric: "70 LP/MM", score: 70, spec: "@attach GSAP", detail: "Scoped GSAP motion inside an Attachment teardown returning mm.revert() and gsap.ticker.sleep()." },
		{ id: "ed-4", code: "N071-04", title: "Press Proof Master", status: "READY", metric: "64 LP/MM", score: 64, spec: "Svelte 5.61.0", detail: "Validated Zenit Telemetrie across 390px, 768px, and 1440px viewports with deterministic reduced-motion settling." }
	];

	let { brandTitle = 'Zenit Telemetrie', colophon }: Props = $props();
	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showGuides = $state(true);

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { y: -6, duration: 3.0, repeat: -1, yoyo: true, ease: 'sine.inOut' });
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
<section class={['zenit-telemetrie-shell', { 'has-guides': showGuides }]} aria-label="Zenit Telemetrie architectural concrete brass workspace" {@attach attachMotion}>
	<div class="drafting-border">
		<header class="masthead">
			<div>
				<span class="kicker">N071 · SVELTE 5.60.2 RUNES · SNIPPETS · ATTACHMENTS</span>
				<h1>{brandTitle}</h1>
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
			<line x1="24" y1="154" x2="336" y2="154" stroke="var(--accent)" stroke-width="1.5" />
			<rect x="44" y="48" width="64" height="106" fill="none" stroke="var(--border)" stroke-width="1.4" />
			<rect x="124" y="24" width="112" height="130" fill="none" stroke="var(--border)" stroke-width="1.4" />
			<rect x="252" y="64" width="64" height="90" fill="none" stroke="var(--border)" stroke-width="1.4" />
			<g data-kinetic>
				<rect x="140" y="40" width="80" height="114" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="2" />
				<line x1="124" y1="88" x2="236" y2="88" stroke="var(--accent)" stroke-width="1.4" />
				<line x1="180" y1="24" x2="180" y2="154" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="5 5" />
			</g>
		</svg></div>
				<div class="drafting-caption">
					<h2>{activeItem.title}</h2>
					{#if colophon}{@render colophon(activeItem)}{:else}{@render defaultColophon(activeItem)}{/if}
				</div>
			</section>

			<aside class="title-block">
				<div class="col-head"><span>LAYERS</span><span>{ITEMS.length}</span></div>
				<div class="item-list" role="group" aria-label="Zenit Telemetrie records">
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
		<span>N071 · ARCHITECTURAL CONCRETE BRASS · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.zenit-telemetrie-shell {
		--bg: oklch(0.21 0.009 242);
		--surface: oklch(0.265 0.011 242);
		--panel: oklch(0.175 0.008 242);
		--ink: oklch(0.935 0.012 82);
		--muted: oklch(0.72 0.014 82);
		--accent: oklch(0.76 0.125 78);
		--accent-ink: oklch(0.16 0.01 78);
		--border: oklch(0.37 0.014 242);
		--strong-border: oklch(0.76 0.125 78);
		--rad: 2px;
		--bw: 1px;
		--shadow: 0 12px 28px oklch(0.08 0.008 242 / 0.42);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: linear-gradient(90deg, oklch(0.34 0.01 242 / 0.25) 1px, transparent 1px), linear-gradient(0deg, oklch(0.34 0.01 242 / 0.25) 1px, transparent 1px);
		background-size: 48px 48px;
		color: var(--ink);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.zenit-telemetrie-shell *, .zenit-telemetrie-shell *::before, .zenit-telemetrie-shell *::after { box-sizing: border-box; }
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
