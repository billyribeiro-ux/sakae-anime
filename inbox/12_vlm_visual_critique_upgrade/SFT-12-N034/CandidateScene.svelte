<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface TurbineSpec {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly outputMw: string;
		readonly headM: string;
		readonly rpm: string;
		readonly peakEff: string;
		readonly flowM3s: string;
		readonly runnerAlloy: string;
		readonly effPath: string;
	}

	const TURBINES: readonly TurbineSpec[] = [
		{
			id: 'te-01',
			code: 'FR-420',
			name: 'Francis High-Head Runner',
			outputMw: '420 MW',
			headM: '310 m',
			rpm: '300 RPM',
			peakEff: '95.4%',
			flowM3s: '148 m³/s',
			runnerAlloy: '13Cr4Ni Martensitic Cast Steel',
			effPath: 'M 20 82 Q 140 16, 290 18 T 460 44'
		},
		{
			id: 'te-02',
			code: 'PL-285',
			name: 'Pelton Six-Jet Wheel',
			outputMw: '285 MW',
			headM: '890 m',
			rpm: '500 RPM',
			peakEff: '92.8%',
			flowM3s: '36 m³/s',
			runnerAlloy: 'Forged Monobloc Stainless',
			effPath: 'M 20 56 Q 150 22, 310 24 T 460 34'
		},
		{
			id: 'te-03',
			code: 'KP-140',
			name: 'Kaplan Axial Bulb Unit',
			outputMw: '140 MW',
			headM: '28 m',
			rpm: '107 RPM',
			peakEff: '94.1%',
			flowM3s: '560 m³/s',
			runnerAlloy: 'Cavitation-Hardened Bronze-Steel',
			effPath: 'M 20 72 Q 160 20, 320 22 T 460 38'
		},
		{
			id: 'te-04',
			code: 'DF-310',
			name: 'Deriaz Reversible Pump-Turbine',
			outputMw: '310 MW',
			headM: '165 m',
			rpm: '250 RPM',
			peakEff: '93.6%',
			flowM3s: '215 m³/s',
			runnerAlloy: 'CA6NM Vacuum-Degassed Steel',
			effPath: 'M 20 78 Q 145 26, 300 24 T 460 48'
		}
	];

	let selectedId = $state<string>(TURBINES[0].id);
	const activeTurbine = $derived(TURBINES.find((t) => t.id === selectedId) ?? TURBINES[0]);

	const turbineAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.turb-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power4.out'
				});

				gsap.to('.runner-wheel', {
					rotate: 360,
					svgOrigin: '90 90',
					duration: 5.5,
					ease: 'none',
					repeat: -1
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="essen-shell" {@attach turbineAttachment}>
	<header class="plant-bar turb-block">
		<div>
			<p class="brand-name">TURBINENBAU ESSEN</p>
			<p class="plant-loc">RUHR · HYDROELECTRIC RUNNER ENGINEERING &amp; HYDRAULIC TEST STAND</p>
		</div>
		<span class="iec-tag">IEC 60193 · CAVITATION STAND 02</span>
	</header>

	<section class="runner-grid" aria-labelledby="essen-heading">
		<div class="copy-pane turb-block">
			<div>
				<p class="kicker">ESSEN HYDRAULIC FOUNDRY · RUNNER SPECIFICATIONS</p>
				<h1 id="essen-heading" class="essen-title">
					420 MW<br />
					<span class="volt-tag">CAST STEEL.</span>
				</h1>
				<p class="essen-copy">
					Five-axis CNC-milled martensitic steel runners balanced to ISO G2.5 for alpine
					pumped-storage and high-head hydroelectric power stations across Central Europe.
				</p>
			</div>

			<div class="turb-tabs" role="tablist" aria-label="Select hydroelectric turbine runner">
				{#each TURBINES as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="turb-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="tb-code">{item.code}</span>
						<span class="tb-name">{item.name}</span>
						<span class="tb-mw">{item.outputMw}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="runner-card turb-block" aria-label="Active turbine runner diagram and specs">
			<div class="wheel-stage">
				<svg
					class="wheel-svg"
					viewBox="0 0 180 180"
					role="img"
					aria-label={`Runner geometry for ${activeTurbine.name}`}
				>
					<circle cx="90" cy="90" r="76" fill="none" stroke="currentColor" stroke-width="2.5" />
					<g class="runner-wheel">
						<circle cx="90" cy="90" r="22" fill="oklch(0.11 0.006 260)" stroke="currentColor" stroke-width="2" />
						<circle cx="90" cy="90" r="10" fill="oklch(0.87 0.21 104)" />
						<path d="M90 14 L98 68 M166 90 L112 98 M90 166 L82 112 M14 90 L68 82" stroke="currentColor" stroke-width="3.2" />
						<path d="M36 36 L74 74 M144 36 L106 74 M144 144 L106 106 M36 144 L74 106" stroke="currentColor" stroke-width="2.4" />
					</g>
				</svg>
				<div class="stage-labels">
					<span class="alloy-tag">{activeTurbine.code} · {activeTurbine.runnerAlloy}</span>
					<span class="eff-pill">PEAK EFFICIENCY {activeTurbine.peakEff}</span>
				</div>
			</div>

			<dl class="mw-matrix">
				<div>
					<dt>RATED OUTPUT</dt>
					<dd>{activeTurbine.outputMw}</dd>
				</div>
				<div>
					<dt>NET HEAD</dt>
					<dd>{activeTurbine.headM}</dd>
				</div>
				<div>
					<dt>SYNCH SPEED</dt>
					<dd>{activeTurbine.rpm}</dd>
				</div>
				<div>
					<dt>DISCHARGE</dt>
					<dd>{activeTurbine.flowM3s}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<section class="hill-panel turb-block" aria-label="Hydraulic efficiency curve across discharge">
		<div class="hp-head">
			<span>HYDRAULIC EFFICIENCY CURVE · {activeTurbine.name.toUpperCase()}</span>
			<span>PEAK {activeTurbine.peakEff} AT {activeTurbine.flowM3s} · ZERO CAVITATION INCIDENCE</span>
		</div>
		<svg class="hill-svg" viewBox="0 0 480 96" role="img" aria-label="Turbine efficiency curve">
			<line x1="20" y1="20" x2="464" y2="20" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4" />
			<line x1="20" y1="54" x2="464" y2="54" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4" />
			<line x1="20" y1="86" x2="464" y2="86" stroke="currentColor" stroke-opacity="0.35" />
			<path d={activeTurbine.effPath} fill="none" stroke="currentColor" stroke-width="3" />
			<text x="462" y="16" text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="currentColor">96% EFF</text>
		</svg>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.91 0.01 94);
		color: oklch(0.11 0.006 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.essen-shell {
		--bg: oklch(0.91 0.01 94);
		--card: oklch(0.96 0.008 94);
		--ink: oklch(0.11 0.006 260);
		--volt: oklch(0.87 0.21 104);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--bg);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.2rem;
	}

	.plant-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.15rem;
		background: var(--card);
		border: 2px solid var(--ink);
	}

	.brand-name {
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.92rem;
		font-weight: 800;
		letter-spacing: 0.08em;
	}

	.plant-loc {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		opacity: 0.72;
	}

	.iec-tag {
		background: var(--ink);
		color: var(--volt);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.35rem 0.65rem;
	}

	.runner-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		flex: 1;
	}

	.copy-pane {
		background: var(--card);
		border: 2px solid var(--ink);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.essen-title {
		margin: 0 0 0.85rem;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(2.15rem, 4vw, 3.6rem);
		font-weight: 800;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.volt-tag {
		display: inline-block;
		background: var(--ink);
		color: var(--volt);
		padding: 0.06em 0.18em;
	}

	.essen-copy {
		margin: 0;
		max-width: 52ch;
		font-size: 0.94rem;
		line-height: 1.55;
		opacity: 0.82;
	}

	.turb-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.turb-btn {
		width: 100%;
		min-height: 50px;
		padding: 0.7rem 0.95rem;
		border: 2px solid var(--ink);
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 72px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.turb-btn.is-active {
		background: var(--ink);
		color: var(--card);
	}

	.turb-btn.is-active .tb-code {
		color: var(--volt);
	}

	.tb-code,
	.tb-mw {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
	}

	.tb-name {
		font-size: 0.92rem;
		font-weight: 700;
	}

	.runner-card {
		background: var(--card);
		border: 2px solid var(--ink);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.wheel-stage {
		background: var(--volt);
		padding: 1.25rem;
		border-bottom: 2px solid var(--ink);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		flex: 1;
	}

	.wheel-svg {
		width: 195px;
		height: 195px;
		color: var(--ink);
	}

	.stage-labels {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem;
	}

	.alloy-tag,
	.eff-pill {
		background: var(--ink);
		color: var(--volt);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.3rem 0.65rem;
	}

	.eff-pill {
		background: var(--card);
		color: var(--ink);
		border: 2px solid var(--ink);
	}

	.mw-matrix {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
	}

	.mw-matrix div {
		padding: 0.85rem 1rem;
		border-right: 2px solid var(--ink);
		border-bottom: 2px solid var(--ink);
	}

	.mw-matrix dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		opacity: 0.7;
	}

	.mw-matrix dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.05rem;
		font-weight: 700;
	}

	.hill-panel {
		background: var(--card);
		border: 2px solid var(--ink);
		padding: 0.9rem 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.hp-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-weight: 700;
	}

	.hill-svg {
		width: 100%;
		height: 82px;
		display: block;
		color: var(--ink);
	}

	@media (min-width: 1024px) {
		.essen-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.runner-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
			align-items: stretch;
		}

		.mw-matrix {
			grid-template-columns: repeat(4, 1fr);
		}

		.mw-matrix div {
			border-bottom: 0;
		}

		.mw-matrix div:last-child {
			border-right: 0;
		}
	}
</style>
