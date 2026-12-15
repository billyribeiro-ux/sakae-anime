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
		{ id: "mb-1", code: "N164-N", title: "Lehm Kabinett North Sector", status: "ACTIVE", metric: "68 UNIT", score: 68, spec: "0px bleed @ 390px", detail: "Replaced fixed pixel track widths with minmax(0, 1fr) fluid grid tracks and overflow-x: clip." },
		{ id: "mb-2", code: "N164-E", title: "Lehm Kabinett East Sector", status: "READY", metric: "71 UNIT", score: 71, spec: "44x44px min targets", detail: "Enlarged every interactive filter and pin control to meet strict 44px minimum touch ergonomics." },
		{ id: "mb-3", code: "N164-S", title: "Lehm Kabinett South Sector", status: "HOLD", metric: "40 UNIT", score: 40, spec: "CLS \u2264 0.05 locked", detail: "Reserved explicit heights on media and header bands to eliminate cumulative layout shifts during load." },
		{ id: "mb-4", code: "N164-W", title: "Lehm Kabinett West Sector", status: "ACTIVE", metric: "89 UNIT", score: 89, spec: "Hover pointer guard", detail: "Isolated hover elevation inside @media (hover: hover) and (pointer: fine) to stop sticky touch states." }
	];

	let activeIndex = $state(0);
	const selectedItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	type FilterMode = 'ALL' | 'ACTIVE' | 'READY' | 'HOLD';
	const FILTERS: readonly FilterMode[] = ['ALL', 'ACTIVE', 'READY', 'HOLD'];
	let filterMode = $state<FilterMode>('ALL');
	const filtered = $derived(filterMode === 'ALL' ? ITEMS : ITEMS.filter((it) => it.status === filterMode));
	const activeItem = $derived(filtered.find((it) => it.id === selectedItem.id) ?? filtered[0] ?? ITEMS[0]);
	const activePos = $derived(Math.max(0, ITEMS.findIndex((it) => it.id === activeItem.id)));
	const totalScore = $derived(filtered.reduce((acc, it) => acc + it.score, 0));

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
<section class="lehm-kabinett-shell" aria-label="Lehm Kabinett museum warm alabaster workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N164 · 0PX OVERFLOW · CLS ≤ 0.05 · 44PX TOUCH TARGETS</span>
			<h1>Lehm Kabinett</h1>
		</div>
		<nav class="arch-controls" aria-label="Sector status filter">
			{#each FILTERS as f (f)}
				<button type="button" class={['ctrl-btn', { 'is-active': filterMode === f }]} aria-pressed={filterMode === f} onclick={() => (filterMode = f)}>{f}</button>
			{/each}
			<span class="trim-val">LOAD {totalScore} UNIT</span>
		</nav>
	</header>

	<nav class="ribbon-nav" aria-label="Curatorial index">
		<div class="item-list" role="group" aria-label="Lehm Kabinett records">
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
		<span>N164 · MUSEUM WARM ALABASTER · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.lehm-kabinett-shell {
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
	.lehm-kabinett-shell *, .lehm-kabinett-shell *::before, .lehm-kabinett-shell *::after { box-sizing: border-box; }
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
