<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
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
		{ id: "mb-1", code: "N084-N", title: "Gewolbe Plan North Sector", status: "ACTIVE", metric: "79 UNIT", score: 79, spec: "0px bleed @ 390px", detail: "Replaced fixed pixel track widths with minmax(0, 1fr) fluid grid tracks and overflow-x: clip." },
		{ id: "mb-2", code: "N084-E", title: "Gewolbe Plan East Sector", status: "READY", metric: "77 UNIT", score: 77, spec: "44x44px min targets", detail: "Enlarged every interactive filter and pin control to meet strict 44px minimum touch ergonomics." },
		{ id: "mb-3", code: "N084-S", title: "Gewolbe Plan South Sector", status: "HOLD", metric: "56 UNIT", score: 56, spec: "CLS \u2264 0.05 locked", detail: "Reserved explicit heights on media and header bands to eliminate cumulative layout shifts during load." },
		{ id: "mb-4", code: "N084-W", title: "Gewolbe Plan West Sector", status: "ACTIVE", metric: "95 UNIT", score: 95, spec: "Hover pointer guard", detail: "Isolated hover elevation inside @media (hover: hover) and (pointer: fine) to stop sticky touch states." }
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

<section class="gewolbe-plan-shell" aria-label="Gewolbe Plan architectural concrete brass workspace" {@attach attachMotion}>
	<header class="masthead">
		<div class="brand-lockup">
			<span class="kicker">N084 · 0PX OVERFLOW · CLS ≤ 0.05 · 44PX TOUCH TARGETS</span>
			<h1>Gewolbe Plan</h1>
		</div>
		<nav class="arch-controls" aria-label="Sector status filter">
			{#each FILTERS as f (f)}
				<button type="button" class={['ctrl-btn', { 'is-active': filterMode === f }]} aria-pressed={filterMode === f} onclick={() => (filterMode = f)}>{f}</button>
			{/each}
			<span class="trim-val">LOAD {totalScore} UNIT</span>
		</nav>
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
			<p class="detail-copy">{activeItem.detail}</p>
		</article>

		<aside class="index-column">
			<div class="col-head"><span>RECORD INDEX</span><span>{ITEMS.length} ENTRIES</span></div>
			<div class="item-list" role="group" aria-label="Gewolbe Plan records">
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
			<div class="meter-card">
				<div class="meter-head"><span>CALIBRATION INDEX</span><strong>{activeItem.metric}</strong></div>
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
		<span>N084 · ARCHITECTURAL CONCRETE BRASS · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.gewolbe-plan-shell {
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
		grid-template-rows: auto auto 1fr auto auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.gewolbe-plan-shell *, .gewolbe-plan-shell *::before, .gewolbe-plan-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.col-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.meter-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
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
	.meter-card { display: flex; flex-direction: column; gap: 0.45rem; padding-top: 0.65rem; border-top: 1px solid var(--border); }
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
