<script lang="ts">
	import '@fontsource-variable/fraunces';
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
		{ id: "vp-1", code: "N017-C1", title: "Unified Vite+ Config", status: "VERIFIED", metric: "VP 1.10", score: 66, spec: "vite.config.ts", detail: "Consolidated Klang Labor build and SvelteKit 3.5.2 configuration under vite-plus without legacy config files." },
		{ id: "vp-2", code: "N017-C2", title: "Subpath Imports Map", status: "ACTIVE", metric: "#LIB/*", score: 81, spec: "package.json imports", detail: "Standardized internal module resolution on #lib/* subpath imports compatible with Node and Vite+." },
		{ id: "vp-3", code: "N017-C3", title: "App State Runes", status: "VERIFIED", metric: "SK 3.5", score: 34, spec: "$app/state", detail: "Migrated reactive route inspection in Klang Labor to $app/state signals and Vite+ test runner imports." },
		{ id: "vp-4", code: "N017-C4", title: "Strict pnpm Workflow", status: "READY", metric: "PNPM 12", score: 86, spec: "vp check + vp build", detail: "Enforced deterministic pnpm-lock.yaml installs and unified vp check, tsc --noEmit, and vp build gates." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showGuides = $state(true);

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { rotation: 2.8, scale: 1.02, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '25% 80%' });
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

<section class={['klang-labor-shell', { 'has-guides': showGuides }]} aria-label="Klang Labor organic botanical fluid workspace" {@attach attachMotion}>
	<div class="bento-shell">
		<aside class="side-rail">
			<div class="rail-brand">
				<span class="kicker">N017 · VITE+ 1.10.0 · SVELTEKIT 3.5.2 · #LIB/* · PNPM</span>
				<h1>Klang Labor</h1>
			</div>
			<div class="item-list" role="group" aria-label="Klang Labor records">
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
			<div class="rail-foot">
				<span>N017 · ORGANIC BOTANICAL FLUID</span>
				<strong>{activeItem.metric}</strong>
			</div>
		</aside>

		<main class="bento-grid">
			<div class="bento-bar"><div class="arch-controls">
			<button type="button" class="ctrl-btn" aria-pressed={showGuides} onclick={() => (showGuides = !showGuides)}>
				{showGuides ? 'Overlay Grid: Active' : 'Overlay Grid: Hidden'}
			</button>
			<span class="trim-val">ACTIVE {activeIndex + 1} / {ITEMS.length}</span>
		</div></div>
			<article class="bento-stage">
				<div class="folio-top">
					<span class="status-pill">{activeItem.status}</span>
					<span class="mono-meta">{activeItem.code}</span>
				</div>
				<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<ellipse cx="180" cy="90" rx="132" ry="62" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<g data-kinetic>
				<path d="M 60 144 C 122 118 228 84 302 36" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" />
				<path d="M 118 118 C 110 82 128 56 154 44" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<path d="M 164 100 C 166 64 188 44 218 36" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<path d="M 164 100 C 204 106 238 118 262 138" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<path d="M 218 78 C 254 80 282 90 304 108" fill="none" stroke="var(--accent)" stroke-width="1.8" />
				<circle cx="302" cy="36" r="5" fill="var(--accent)" />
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
		<span>N017 · ORGANIC BOTANICAL FLUID · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.klang-labor-shell {
		--bg: oklch(0.948 0.018 134);
		--surface: oklch(0.908 0.024 138);
		--panel: oklch(0.976 0.012 134);
		--ink: oklch(0.19 0.036 152);
		--muted: oklch(0.40 0.034 150);
		--accent: oklch(0.49 0.13 38);
		--accent-ink: oklch(0.98 0.008 134);
		--border: oklch(0.76 0.03 142);
		--strong-border: oklch(0.28 0.045 152);
		--rad: 14px;
		--bw: 1.25px;
		--shadow: 0 10px 28px oklch(0.24 0.04 150 / 0.07);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: radial-gradient(ellipse at 85% 18%, oklch(0.89 0.038 142 / 0.55), transparent 55%);
		color: var(--ink);
		font-family: 'Fraunces Variable', Georgia, serif;
		display: grid;
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.klang-labor-shell *, .klang-labor-shell *::before, .klang-labor-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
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
