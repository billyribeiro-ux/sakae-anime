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
		{ id: "ok-1", code: "N016-T1", title: "OKLCH Surface Ladder", status: "ACTIVE", metric: "L 47%", score: 47, spec: "@layer tokens", detail: "Replaced utility classes in Vektor Atelier with perceptually uniform OKLCH custom properties inside scoped CSS." },
		{ id: "ok-2", code: "N016-T2", title: "Inline Semantic Glyphs", status: "VERIFIED", metric: "68 PX", score: 68, spec: "Zero icon runtime", detail: "Authored crisp inline SVG stroke icons with currentColor inheritance and zero external icon package imports." },
		{ id: "ok-3", code: "N016-T3", title: "WCAG AA Contrast Gate", status: "ACTIVE", metric: "7.4:1", score: 53, spec: "Verified ink/paper", detail: "Calibrated foreground ink and accent pills in Vektor Atelier for legible contrast across desktop and mobile." },
		{ id: "ok-4", code: "N016-T4", title: "Cascade Layer Discipline", status: "READY", metric: "88 KB", score: 88, spec: "Scoped <style>", detail: "Organized base, layout, and component rules into deterministic CSS cascade layers with zero bleed." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let highContrast = $state(false);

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

<section class={['vektor-atelier-shell', { 'is-high-contrast': highContrast }]} aria-label="Vektor Atelier aerospace telemetry hud workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N016 · SCOPED @LAYER OKLCH · INLINE SEMANTIC SVG</span>
			<h1>Vektor Atelier</h1>
		</div>
		<div class="stat-badge">{activeItem.code} · {activeItem.metric}</div>
	</header>

	<div class="deck-bar"><div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': highContrast }]} aria-pressed={highContrast} onclick={() => (highContrast = !highContrast)}>
				<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.6" /><path d="M8 2a6 6 0 0 1 0 12V2Z" fill="currentColor" /></svg>
				<span>{highContrast ? 'Contrast: Boosted' : 'Contrast: Standard'}</span>
			</button>
			<span class="trim-val">ZERO TAILWIND · ZERO LUCIDE · PURE OKLCH</span>
		</div></div>

	<section class="card-matrix" aria-label="Vektor Atelier collection">
		{#each ITEMS as item (item.id)}
			<article class={['matrix-card', { 'is-active': item.id === activeItem.id }]}>
				<div class="folio-top">
					<span class="mono-meta">{item.code}</span>
					<span class="status-pill">{item.status}</span>
				</div>
				<h3>{item.title}</h3>
				<p class="card-sub">{item.spec}</p>
				<button type="button" class={['ctrl-btn', { 'is-active': item.id === activeItem.id }]} aria-pressed={item.id === activeItem.id} onclick={() => (activeIndex = ITEMS.findIndex((x) => x.id === item.id))}>
					{item.id === activeItem.id ? 'Inspecting' : 'Inspect'}
				</button>
			</article>
		{/each}
	</section>

	<main class="inspector-dock">
		<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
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
		<div class="inspector-copy">
			<span class="kicker">ACTIVE SPECIMEN · {activeItem.metric}</span>
			<h2>{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
			<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
		</div>
	</main>

	<footer class="foot-bar">
		<span>N016 · AEROSPACE TELEMETRY HUD · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	@layer base {
	.vektor-atelier-shell {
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
		grid-template-rows: auto auto auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.vektor-atelier-shell.is-high-contrast { --border: var(--strong-border); --muted: var(--ink); }
	.vektor-atelier-shell *, .vektor-atelier-shell *::before, .vektor-atelier-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.trim-val { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--accent); padding: 0.35rem 0.6rem; border: 1px solid var(--border); background: var(--panel); }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
	.ctrl-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.9rem; padding-bottom: 0.9rem; border-bottom: var(--bw) solid var(--strong-border); }
	.stat-badge { padding: 0.55rem 0.95rem; border: var(--bw) solid var(--accent); background: var(--panel); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.78rem; color: var(--accent); font-weight: 700; }
	.card-matrix { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem; }
	.matrix-card { padding: 1rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.6rem; }
	.matrix-card.is-active { border-color: var(--accent); }
	.matrix-card h3 { margin: 0; font-size: 1.15rem; line-height: 1.18; }
	.card-sub { margin: 0; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--muted); }
	.inspector-dock { padding: clamp(1rem, 2.4vw, 1.65rem); background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: center; }
	.inspector-copy { display: flex; flex-direction: column; gap: 0.75rem; }
	@media (min-width: 720px) { .card-matrix { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
	@media (min-width: 1120px) { .card-matrix { grid-template-columns: repeat(4, minmax(0, 1fr)); } .inspector-dock { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
	}
</style>
