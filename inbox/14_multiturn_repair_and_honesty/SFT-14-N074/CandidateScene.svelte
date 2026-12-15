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
		{ id: "mb-1", code: "N074-N", title: "Sonde System North Sector", status: "ACTIVE", metric: "81 UNIT", score: 81, spec: "0px bleed @ 390px", detail: "Replaced fixed pixel track widths with minmax(0, 1fr) fluid grid tracks and overflow-x: clip." },
		{ id: "mb-2", code: "N074-E", title: "Sonde System East Sector", status: "READY", metric: "67 UNIT", score: 67, spec: "44x44px min targets", detail: "Enlarged every interactive filter and pin control to meet strict 44px minimum touch ergonomics." },
		{ id: "mb-3", code: "N074-S", title: "Sonde System South Sector", status: "HOLD", metric: "54 UNIT", score: 54, spec: "CLS \u2264 0.05 locked", detail: "Reserved explicit heights on media and header bands to eliminate cumulative layout shifts during load." },
		{ id: "mb-4", code: "N074-W", title: "Sonde System West Sector", status: "ACTIVE", metric: "78 UNIT", score: 78, spec: "Hover pointer guard", detail: "Isolated hover elevation inside @media (hover: hover) and (pointer: fine) to stop sticky touch states." }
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

<section class="sonde-system-shell" aria-label="Sonde System aerospace telemetry hud workspace" {@attach attachMotion}>
	<div class="drafting-border">
		<header class="masthead">
			<div>
				<span class="kicker">N074 · 0PX OVERFLOW · CLS ≤ 0.05 · 44PX TOUCH TARGETS</span>
				<h1>Sonde System</h1>
			</div>
			<nav class="arch-controls" aria-label="Sector status filter">
			{#each FILTERS as f (f)}
				<button type="button" class={['ctrl-btn', { 'is-active': filterMode === f }]} aria-pressed={filterMode === f} onclick={() => (filterMode = f)}>{f}</button>
			{/each}
			<span class="trim-val">LOAD {totalScore} UNIT</span>
		</nav>
		</header>

		<main class="drafting-body">
			<section class="drafting-canvas">
				<div class="folio-top">
					<span class="mono-meta">SHEET {activeItem.code} · SCALE 1:1</span>
					<span class="status-pill">{activeItem.status}</span>
				</div>
				<div class="art-frame tall-art"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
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
				<div class="drafting-caption">
					<h2>{activeItem.title}</h2>
					<p class="detail-copy">{activeItem.detail}</p>
				</div>
			</section>

			<aside class="title-block">
				<div class="col-head"><span>LAYERS</span><span>{ITEMS.length}</span></div>
				<div class="item-list" role="group" aria-label="Sonde System records">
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
				<div class="tb-stamp">
					<div><span class="spec-k">SPEC</span><strong>{activeItem.spec}</strong></div>
					<div><span class="spec-k">METRIC</span><strong>{activeItem.metric}</strong></div>
				</div>
			</aside>
		</main>
	</div>

	<footer class="foot-bar">
		<span>N074 · AEROSPACE TELEMETRY HUD · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.sonde-system-shell {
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
	.sonde-system-shell *, .sonde-system-shell *::before, .sonde-system-shell *::after { box-sizing: border-box; }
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
</style>
