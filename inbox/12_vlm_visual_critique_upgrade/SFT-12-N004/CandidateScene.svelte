<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface PrintRun {
		readonly id: string;
		readonly editionCode: string;
		readonly title: string;
		readonly inkPair: string;
		readonly gsm: number;
		readonly copies: number;
		readonly pressSpeed: string;
		readonly accentHex: string;
	}

	const RUNS: readonly PrintRun[] = [
		{
			id: 'sw-01',
			editionCode: 'RUN-088',
			title: 'BETON & RASTER IV',
			inkPair: 'Fluoro Yellow + Carbon Black',
			gsm: 240,
			copies: 350,
			pressSpeed: '130 RPM',
			accentHex: 'oklch(0.87 0.21 104)'
		},
		{
			id: 'sw-02',
			editionCode: 'RUN-089',
			title: 'SCHALLWAND BERLIN',
			inkPair: 'Hazard Vermilion + Raw Slate',
			gsm: 270,
			copies: 200,
			pressSpeed: '110 RPM',
			accentHex: 'oklch(0.62 0.23 28)'
		},
		{
			id: 'sw-03',
			editionCode: 'RUN-090',
			title: 'STAHLFORM MONOGRAPH',
			inkPair: 'Cobalt Signal + Pitch Ink',
			gsm: 300,
			copies: 150,
			pressSpeed: '95 RPM',
			accentHex: 'oklch(0.62 0.21 255)'
		},
		{
			id: 'sw-04',
			editionCode: 'RUN-091',
			title: 'KRAFTWERK POSTER 09',
			inkPair: 'Acid Lime + Industrial Black',
			gsm: 220,
			copies: 500,
			pressSpeed: '145 RPM',
			accentHex: 'oklch(0.84 0.22 128)'
		}
	];

	let activeRunId = $state<string>(RUNS[0].id);
	let tiltX = $state<number>(0);
	let tiltY = $state<number>(0);
	let reducedMotion = $state<boolean>(false);

	const activeRun = $derived(RUNS.find((r) => r.id === activeRunId) ?? RUNS[0]);

	const pressAttachment: Attachment<HTMLElement> = (node) => {
		const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mql.matches;

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mql.addEventListener('change', onMotionChange);

		const onPointerMove = (ev: PointerEvent) => {
			if (ev.pointerType !== 'mouse' || reducedMotion) return;
			const rect = node.getBoundingClientRect();
			if (rect.width > 0 && rect.height > 0) {
				tiltX = ((ev.clientX - rect.left) / rect.width - 0.5) * 14;
				tiltY = ((ev.clientY - rect.top) / rect.height - 0.5) * 10;
			}
		};

		node.addEventListener('pointermove', onPointerMove, { passive: true });

		let ctx: gsap.Context | null = null;
		if (!reducedMotion) {
			ctx = gsap.context(() => {
				const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
				tl.from('.stamp-block', {
					y: 36,
					opacity: 0,
					duration: 0.72,
					stagger: 0.08
				}).from(
					'.run-tile',
					{
						scale: 0.94,
						opacity: 0,
						duration: 0.55,
						stagger: 0.06
					},
					0.24
				);

				gsap.to('.ticker-track', {
					xPercent: -50,
					duration: 14,
					ease: 'none',
					repeat: -1
				});
			}, node);
		}

		return () => {
			mql.removeEventListener('change', onMotionChange);
			node.removeEventListener('pointermove', onPointerMove);
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="brut-shell" {@attach pressAttachment}>
	<header class="top-rail stamp-block">
		<div class="brand-box">
			<span class="crosshair" aria-hidden="true">✚</span>
			<span class="brand-word">STAHLWERK PRESS</span>
		</div>
		<span class="press-coords">BERLIN-KREUZBERG · RISOGRAPH DRUM LAB · 52.499°N</span>
	</header>

	<div class="ticker-band" aria-hidden="true">
		<div class="ticker-track">
			<span>INDUSTRIAL RISOGRAPH · SOY-EMULSION DRUMS · HIGH-IMPACT REGISTRATION · 240–300 GSM ·&nbsp;</span>
			<span>INDUSTRIAL RISOGRAPH · SOY-EMULSION DRUMS · HIGH-IMPACT REGISTRATION · 240–300 GSM ·&nbsp;</span>
		</div>
	</div>

	<section class="poster-fold" aria-labelledby="brut-heading">
		<div class="hero-slab stamp-block">
			<div class="slab-meta">
				<span class="badge-black">PRESS ACTIVE</span>
				<span class="mono-code">{activeRun.editionCode} / {activeRun.pressSpeed}</span>
			</div>
			<h1 id="brut-heading" class="brut-title">
				HEAVY INK.<br />
				RAW PAPER.
			</h1>
			<p class="brut-copy">
				Two-drum MZ1070 stencil press operating in Berlin-Kreuzberg for architectural posters
				and small-run monographs. Calibrated for heavy uncoated stock, tight overprint traps,
				and rapid master-drum registration.
			</p>
			<div class="spec-row">
				<div class="spec-cell">
					<span class="spec-k">STOCK</span>
					<strong class="spec-v">{activeRun.gsm} GSM</strong>
				</div>
				<div class="spec-cell">
					<span class="spec-k">EDITION</span>
					<strong class="spec-v">{activeRun.copies} PCS</strong>
				</div>
				<div class="spec-cell">
					<span class="spec-k">DRUM</span>
					<strong class="spec-v">{activeRun.pressSpeed}</strong>
				</div>
			</div>
		</div>

		<aside
			class="proof-sheet stamp-block"
			style:--run-accent={activeRun.accentHex}
			aria-label="Live risograph registration proof"
		>
			<div class="reg-corners" aria-hidden="true">
				<span>┏</span><span>┓</span>
			</div>
			<div class="proof-body">
				<p class="proof-code">{activeRun.editionCode}</p>
				<div
					class="proof-stack"
					style:transform={`translate3d(${(tiltX * 0.4).toFixed(1)}px, ${(tiltY * 0.4).toFixed(1)}px, 0)`}
				>
					<span class="proof-ghost" aria-hidden="true">{activeRun.title}</span>
					<h2 class="proof-headline">{activeRun.title}</h2>
				</div>
				<p class="proof-inks">{activeRun.inkPair}</p>
			</div>
			<div class="reg-corners" aria-hidden="true">
				<span>┗</span><span>┛</span>
			</div>
		</aside>
	</section>

	<section class="runs-section" aria-labelledby="runs-heading">
		<div class="runs-header">
			<h2 id="runs-heading" class="runs-title">SELECT PRESS DRUM PROOF</h2>
			<span class="runs-hint">TAP OR CLICK TO SWITCH REGISTRATION PLATE</span>
		</div>
		<div class="runs-grid">
			{#each RUNS as run (run.id)}
				{const isSelected = $derived(run.id === activeRunId)}
				<button
					type="button"
					class="run-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					style:--tile-accent={run.accentHex}
					onclick={() => {
						activeRunId = run.id;
					}}
				>
					<span class="tile-top">
						<span class="tile-code">{run.editionCode}</span>
						<span class="tile-swatch" aria-hidden="true"></span>
					</span>
					<strong class="tile-name">{run.title}</strong>
					<span class="tile-meta">{run.gsm} GSM · {run.copies} COPIES</span>
				</button>
			{/each}
		</div>
	</section>

	<footer class="press-footer stamp-block" aria-label="Risograph press room telemetry">
		<div class="pf-cell">
			<span class="pf-k">MASTER STENCIL</span>
			<strong class="pf-v">600 DPI THERMAL BANANA-FIBER</strong>
		</div>
		<div class="pf-cell">
			<span class="pf-k">INK EMULSION</span>
			<strong class="pf-v">RICE-BRAN OIL · ZERO VOC</strong>
		</div>
		<div class="pf-cell">
			<span class="pf-k">REGISTRATION TOLERANCE</span>
			<strong class="pf-v">±0.35 MM DUAL-DRUM LOCK</strong>
		</div>
		<div class="pf-cell">
			<span class="pf-k">DRYING RACK</span>
			<strong class="pf-v">24H AIR CURE · BAY 03</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.91 0.01 92);
		color: oklch(0.11 0.005 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.brut-shell {
		--concrete: oklch(0.91 0.01 92);
		--ink: oklch(0.11 0.005 260);
		--yellow: oklch(0.87 0.21 104);
		--card: oklch(0.96 0.008 92);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--concrete);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.25rem;
	}

	.press-footer {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border: 2px solid var(--ink);
		background: var(--card);
	}

	.pf-cell {
		padding: 0.75rem 1rem;
		border-right: 2px solid var(--ink);
		border-bottom: 2px solid var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.pf-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		opacity: 0.7;
	}

	.pf-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		font-weight: 700;
	}

	@media (min-width: 1024px) {
		.press-footer {
			grid-template-columns: repeat(4, 1fr);
		}
		.pf-cell {
			border-bottom: 0;
		}
		.pf-cell:last-child {
			border-right: 0;
		}
	}

	.top-rail {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		border: 2px solid var(--ink);
		background: var(--card);
		padding: 0.75rem 1rem;
	}

	.brand-box {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.crosshair {
		display: inline-grid;
		place-items: center;
		width: 1.5rem;
		height: 1.5rem;
		background: var(--ink);
		color: var(--yellow);
		font-size: 0.9rem;
		font-weight: 900;
	}

	.brand-word {
		font-family: 'Unbounded Variable', sans-serif;
		font-weight: 800;
		font-size: 0.9rem;
		letter-spacing: 0.06em;
	}

	.press-coords {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}

	.ticker-band {
		border: 2px solid var(--ink);
		background: var(--ink);
		color: var(--yellow);
		overflow: hidden;
		white-space: nowrap;
		padding: 0.45rem 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.ticker-track {
		display: inline-flex;
		width: max-content;
		will-change: transform;
	}

	.poster-fold {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
	}

	.hero-slab {
		border: 2px solid var(--ink);
		background: var(--card);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		min-width: 0;
	}

	.slab-meta {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
	}

	.badge-black {
		background: var(--ink);
		color: var(--yellow);
		padding: 0.25rem 0.55rem;
		font-weight: 700;
	}

	.mono-code {
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.brut-title {
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(2.2rem, 10vw, 4.75rem);
		font-weight: 900;
		line-height: 0.92;
		letter-spacing: -0.04em;
		text-transform: uppercase;
	}

	.brut-copy {
		margin: 0;
		max-width: 54ch;
		font-size: 0.98rem;
		line-height: 1.5;
		color: oklch(0.26 0.008 260);
	}

	.spec-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border: 2px solid var(--ink);
		background: var(--ink);
		gap: 2px;
	}

	.spec-cell {
		background: var(--concrete);
		padding: 0.75rem 0.6rem;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.spec-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		font-weight: 700;
	}

	.spec-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: clamp(0.9rem, 3vw, 1.2rem);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}

	.proof-sheet {
		border: 2px solid var(--ink);
		background: var(--run-accent, var(--yellow));
		color: var(--ink);
		padding: 1.15rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.25rem;
		min-height: 16rem;
		min-width: 0;
		overflow: hidden;
		box-shadow: 6px 6px 0 var(--ink);
	}

	.reg-corners {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
		font-weight: 900;
		line-height: 1;
	}

	.proof-body {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.proof-code {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 800;
	}

	.proof-stack {
		position: relative;
		will-change: transform;
		transition: transform 120ms ease-out;
	}

	.proof-ghost {
		position: absolute;
		inset: 4px auto auto 5px;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(1.5rem, 6vw, 2.75rem);
		font-weight: 900;
		line-height: 0.98;
		color: oklch(0.11 0.005 260 / 0.22);
		pointer-events: none;
	}

	.proof-headline {
		position: relative;
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(1.5rem, 6vw, 2.75rem);
		font-weight: 900;
		line-height: 0.98;
	}

	.proof-inks {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		font-weight: 700;
		border-top: 2px solid var(--ink);
		padding-top: 0.6rem;
	}

	.runs-section {
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
	}

	.runs-header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.5rem;
	}

	.runs-title {
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.95rem;
		font-weight: 800;
	}

	.runs-hint {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
	}

	.runs-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.75rem;
	}

	.run-tile {
		width: 100%;
		min-height: 92px;
		padding: 0.95rem 1rem;
		border: 2px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		text-align: left;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		font-family: inherit;
		transition:
			transform 140ms ease,
			box-shadow 140ms ease,
			background-color 140ms ease;
	}

	.run-tile.is-selected {
		background: var(--ink);
		color: var(--card);
		box-shadow: 4px 4px 0 var(--tile-accent, var(--yellow));
	}

	.run-tile:focus-visible {
		outline: 3px solid var(--ink);
		outline-offset: 3px;
	}

	.tile-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.tile-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
	}

	.tile-swatch {
		width: 1rem;
		height: 1rem;
		border: 1.5px solid currentColor;
		background: var(--tile-accent, var(--yellow));
	}

	.tile-name {
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.95rem;
		font-weight: 800;
	}

	.tile-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		opacity: 0.82;
		font-variant-numeric: tabular-nums;
	}

	@media (hover: hover) and (pointer: fine) {
		.run-tile:not(.is-selected):hover {
			transform: translate(-2px, -2px);
			box-shadow: 4px 4px 0 var(--ink);
		}
	}

	@media (min-width: 768px) {
		.brut-shell {
			padding: 1.75rem 2rem 3.5rem;
		}

		.runs-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.brut-shell {
			padding: 2rem 3rem 4rem;
		}

		.poster-fold {
			grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.95fr);
		}

		.runs-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.ticker-track {
			transform: none;
		}

		.proof-stack,
		.run-tile {
			transition: none;
		}
	}
</style>
