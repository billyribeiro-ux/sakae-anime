<script lang="ts">
	import '@fontsource-variable/newsreader';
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
		{ id: "mb-1", code: "N094-N", title: "Washi Kammer North Sector", status: "ACTIVE", metric: "64 UNIT", score: 64, spec: "0px bleed @ 390px", detail: "Replaced fixed pixel track widths with minmax(0, 1fr) fluid grid tracks and overflow-x: clip." },
		{ id: "mb-2", code: "N094-E", title: "Washi Kammer East Sector", status: "READY", metric: "70 UNIT", score: 70, spec: "44x44px min targets", detail: "Enlarged every interactive filter and pin control to meet strict 44px minimum touch ergonomics." },
		{ id: "mb-3", code: "N094-S", title: "Washi Kammer South Sector", status: "HOLD", metric: "36 UNIT", score: 36, spec: "CLS \u2264 0.05 locked", detail: "Reserved explicit heights on media and header bands to eliminate cumulative layout shifts during load." },
		{ id: "mb-4", code: "N094-W", title: "Washi Kammer West Sector", status: "ACTIVE", metric: "74 UNIT", score: 74, spec: "Hover pointer guard", detail: "Isolated hover elevation inside @media (hover: hover) and (pointer: fine) to stop sticky touch states." }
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
				gsap.to('[data-kinetic]', { rotation: 3.5, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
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

<section class="washi-kammer-shell" aria-label="Washi Kammer japanese wabi sabi workspace" {@attach attachMotion}>
	<div class="bento-shell">
		<aside class="side-rail">
			<div class="rail-brand">
				<span class="kicker">N094 · 0PX OVERFLOW · CLS ≤ 0.05 · 44PX TOUCH TARGETS</span>
				<h1>Washi Kammer</h1>
			</div>
			<div class="item-list" role="group" aria-label="Washi Kammer records">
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
			<div class="rail-foot">
				<span>N094 · JAPANESE WABI SABI</span>
				<strong>{activeItem.metric}</strong>
			</div>
		</aside>

		<main class="bento-grid">
			<div class="bento-bar"><nav class="arch-controls" aria-label="Sector status filter">
			{#each FILTERS as f (f)}
				<button type="button" class={['ctrl-btn', { 'is-active': filterMode === f }]} aria-pressed={filterMode === f} onclick={() => (filterMode = f)}>{f}</button>
			{/each}
			<span class="trim-val">LOAD {totalScore} UNIT</span>
		</nav></div>
			<article class="bento-stage">
				<div class="folio-top">
					<span class="status-pill">{activeItem.status}</span>
					<span class="mono-meta">{activeItem.code}</span>
				</div>
				<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<circle cx="180" cy="90" r="62" fill="none" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="160 28 90 18" />
			<path d="M 38 118 Q 112 72 180 96 T 322 68" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<g data-kinetic>
				<path d="M 52 126 C 102 92 138 118 182 88 C 224 60 264 98 312 64" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" />
				<circle cx="182" cy="88" r="5" fill="var(--accent)" />
				<circle cx="248" cy="82" r="3.5" fill="var(--ink)" />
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
		<span>N094 · JAPANESE WABI SABI · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.washi-kammer-shell {
		--bg: oklch(0.936 0.016 82);
		--surface: oklch(0.896 0.019 78);
		--panel: oklch(0.962 0.012 82);
		--ink: oklch(0.21 0.013 58);
		--muted: oklch(0.44 0.016 62);
		--accent: oklch(0.54 0.13 56);
		--accent-ink: oklch(0.98 0.008 82);
		--border: oklch(0.78 0.018 76);
		--strong-border: oklch(0.28 0.018 58);
		--rad: 3px;
		--bw: 1px;
		--shadow: 0 6px 20px oklch(0.22 0.02 60 / 0.05);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: linear-gradient(180deg, oklch(0.95 0.015 84 / 0.5), oklch(0.91 0.018 78 / 0.5));
		color: var(--ink);
		font-family: 'Newsreader Variable', Georgia, serif;
		display: grid;
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.washi-kammer-shell *, .washi-kammer-shell *::before, .washi-kammer-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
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
