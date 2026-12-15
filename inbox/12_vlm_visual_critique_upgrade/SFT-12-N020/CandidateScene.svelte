<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface DichroicPane {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly transmissionPct: string;
		readonly shiftRange: string;
		readonly thicknessMm: string;
		readonly shgc: string;
		readonly gradients: Record<'0°' | '30°' | '60°', string>;
		readonly summary: string;
	}

	const PANES: readonly DichroicPane[] = [
		{
			id: 'sg-01',
			code: 'SG-440C',
			name: 'Laguna Cyan-Amber Laminate',
			transmissionPct: '74.2%',
			shiftRange: '460 → 590 nm',
			thicknessMm: '12.4 mm',
			shgc: '0.34 SHGC',
			gradients: {
				'0°': 'linear-gradient(125deg, oklch(0.76 0.16 205), oklch(0.82 0.16 78) 52%, oklch(0.66 0.18 305))',
				'30°': 'linear-gradient(125deg, oklch(0.82 0.16 86), oklch(0.72 0.18 310) 52%, oklch(0.78 0.16 190))',
				'60°': 'linear-gradient(125deg, oklch(0.7 0.19 305), oklch(0.78 0.17 175) 52%, oklch(0.84 0.15 74))'
			},
			summary: 'Vacuum-deposited titanium-silica interference stack engineered for sunlit museum clerestory facades.'
		},
		{
			id: 'sg-02',
			code: 'SG-510V',
			name: 'Murano Violet-Emerald Prism',
			transmissionPct: '68.8%',
			shiftRange: '410 → 545 nm',
			thicknessMm: '16.0 mm',
			shgc: '0.31 SHGC',
			gradients: {
				'0°': 'linear-gradient(125deg, oklch(0.68 0.2 300), oklch(0.78 0.17 165) 54%, oklch(0.76 0.16 225))',
				'30°': 'linear-gradient(125deg, oklch(0.78 0.17 165), oklch(0.76 0.16 225) 54%, oklch(0.72 0.19 320))',
				'60°': 'linear-gradient(125deg, oklch(0.76 0.16 225), oklch(0.7 0.2 315) 54%, oklch(0.8 0.16 155))'
			},
			summary: 'High-angle chromatic shift glass designed for cantilevered pedestrian bridges and acoustic atriums.'
		},
		{
			id: 'sg-03',
			code: 'SG-620R',
			name: 'Solstice Rose-Cobalt Filter',
			transmissionPct: '79.5%',
			shiftRange: '490 → 640 nm',
			thicknessMm: '10.8 mm',
			shgc: '0.38 SHGC',
			gradients: {
				'0°': 'linear-gradient(125deg, oklch(0.74 0.18 355), oklch(0.64 0.18 255) 52%, oklch(0.84 0.14 195))',
				'30°': 'linear-gradient(125deg, oklch(0.66 0.18 255), oklch(0.84 0.14 195) 52%, oklch(0.76 0.18 25))',
				'60°': 'linear-gradient(125deg, oklch(0.84 0.14 195), oklch(0.78 0.17 42) 52%, oklch(0.72 0.19 340))'
			},
			summary: 'Low-iron laminated architectural pane rejecting 62% infrared heat while projecting crisp spectral caustic bands.'
		},
		{
			id: 'sg-04',
			code: 'SG-705G',
			name: 'San Marco Gold-Teal Clerestory',
			transmissionPct: '71.4%',
			shiftRange: '510 → 615 nm',
			thicknessMm: '14.2 mm',
			shgc: '0.29 SHGC',
			gradients: {
				'0°': 'linear-gradient(125deg, oklch(0.82 0.16 82), oklch(0.74 0.15 190) 52%, oklch(0.68 0.16 245))',
				'30°': 'linear-gradient(125deg, oklch(0.74 0.15 190), oklch(0.7 0.16 250) 52%, oklch(0.84 0.15 76))',
				'60°': 'linear-gradient(125deg, oklch(0.7 0.16 250), oklch(0.84 0.15 76) 52%, oklch(0.76 0.15 175))'
			},
			summary: 'Triple-laminated tempered safety glass casting warm golden afternoon reflections across Venetian stone.'
		}
	];

	const ANGLES: readonly ('0°' | '30°' | '60°')[] = ['0°', '30°', '60°'];

	let selectedId = $state<string>(PANES[0].id);
	let incidenceAngle = $state<'0°' | '30°' | '60°'>('0°');

	const activePane = $derived(PANES.find((p) => p.id === selectedId) ?? PANES[0]);

	const glassAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.glass-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.caustic-beam', {
					xPercent: 140,
					duration: 3.1,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="murano-shell" {@attach glassAttachment}>
	<header class="atelier-bar glass-block">
		<div class="brand-lock">
			<span class="prism-bar" aria-hidden="true"></span>
			<div>
				<p class="brand-name">SPECTRAGLASS MURANO</p>
				<p class="loc-tag">VENEZIA · DICHROIC ARCHITECTURAL GLAZING &amp; CAUSTIC OPTICS</p>
			</div>
		</div>
		<div class="angle-group" role="group" aria-label="Solar incidence angle">
			{#each ANGLES as ang (ang)}
				<button
					type="button"
					class="ang-btn"
					class:is-on={incidenceAngle === ang}
					onclick={() => {
						incidenceAngle = ang;
					}}
				>
					θ {ang}
				</button>
			{/each}
		</div>
	</header>

	<section class="glass-split" aria-labelledby="murano-heading">
		<div class="editorial-pane glass-block">
			<div>
				<p class="kicker">MURANO VACUUM COATING · ARCHITECTURAL INTERFERENCE STACKS</p>
				<h1 id="murano-heading" class="hero-title">
					Vacuum-Coated<br />
					Chromatic Glass.
				</h1>
				<p class="hero-lead">
					Magnetron-sputtered metal-oxide interference films sealed inside low-iron tempered
					laminates for Venetian museums, skylights, and solar-controlled architectural facades.
				</p>
			</div>

			<div class="pane-tabs" role="tablist" aria-label="Select dichroic glass specification">
				{#each PANES as pane (pane.id)}
					{const isSelected = $derived(pane.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="pane-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = pane.id;
						}}
					>
						<span class="pb-code">{pane.code}</span>
						<span class="pb-name">{pane.name}</span>
						<span class="pb-trans">{pane.transmissionPct}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="specimen-card glass-block" aria-label="Selected dichroic glass optical plate">
			<div class="spectrum-plate" style:background={activePane.gradients[incidenceAngle]}>
				<div class="caustic-beam" aria-hidden="true"></div>
				<div class="plate-overlay">
					<span class="plate-pill">{activePane.code} · {activePane.shiftRange}</span>
					<span class="plate-pill">INCIDENCE θ = {incidenceAngle}</span>
				</div>
			</div>

			<div class="specimen-body">
				<h2 class="spec-name">{activePane.name}</h2>
				<p class="spec-summary">{activePane.summary}</p>
				<dl class="optic-metrics">
					<div>
						<dt>TRANSMISSION</dt>
						<dd>{activePane.transmissionPct}</dd>
					</div>
					<div>
						<dt>WAVELENGTH SHIFT</dt>
						<dd>{activePane.shiftRange}</dd>
					</div>
					<div>
						<dt>LAMINATE GAUGE</dt>
						<dd>{activePane.thicknessMm}</dd>
					</div>
					<div>
						<dt>SOLAR GAIN</dt>
						<dd class="is-cyan">{activePane.shgc}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="glazing-strip glass-block" aria-label="Architectural glazing compliance metrics">
		<div class="gs-cell">
			<span class="gs-k">SUBSTRATE</span>
			<strong class="gs-v">ULTRA-CLEAR LOW-IRON FLOAT</strong>
		</div>
		<div class="gs-cell">
			<span class="gs-k">INTERLAYER</span>
			<strong class="gs-v">1.52 MM SENTRYGLAS IONOPLAST</strong>
		</div>
		<div class="gs-cell">
			<span class="gs-k">UV REJECTION</span>
			<strong class="gs-v">99.6% (280–380 NM)</strong>
		</div>
		<div class="gs-cell">
			<span class="gs-k">MAX PANEL SIZE</span>
			<strong class="gs-v">3,210 × 6,000 MM JUMBO</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.014 268);
		color: oklch(0.97 0.008 240);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.murano-shell {
		--bg: oklch(0.1 0.014 268);
		--panel: oklch(0.155 0.018 268);
		--ink: oklch(0.97 0.008 240);
		--muted: oklch(0.78 0.016 250);
		--cyan: oklch(0.84 0.14 205);
		--border: oklch(0.92 0.025 250 / 0.22);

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

	.atelier-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--border);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.prism-bar {
		width: 8px;
		height: 30px;
		background: linear-gradient(180deg, oklch(0.82 0.16 200), oklch(0.82 0.16 78), oklch(0.7 0.18 305));
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-family: 'Syne Variable', sans-serif;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.loc-tag {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.angle-group {
		display: flex;
		border: 1px solid var(--border);
	}

	.ang-btn {
		min-height: 44px;
		min-width: 56px;
		padding: 0 0.75rem;
		border: 0;
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.ang-btn.is-on {
		background: var(--cyan);
		color: oklch(0.1 0.014 268);
	}

	.glass-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
		flex: 1;
	}

	.editorial-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--cyan);
	}

	.hero-title {
		margin: 0 0 0.85rem;
		font-family: 'Syne Variable', sans-serif;
		font-size: clamp(2.35rem, 4.3vw, 4rem);
		font-weight: 700;
		line-height: 0.98;
		letter-spacing: -0.025em;
	}

	.hero-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.pane-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.pane-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 78px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.pane-btn.is-active {
		border-color: var(--cyan);
		border-left-color: var(--cyan);
		background: oklch(0.2 0.026 260);
	}

	.pb-code,
	.pb-trans {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.pb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.specimen-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.spectrum-plate {
		position: relative;
		min-height: 230px;
		overflow: hidden;
		border-bottom: 1px solid var(--border);
		display: flex;
		align-items: flex-end;
		padding: 1rem 1.2rem;
		transition: background 280ms ease;
	}

	.caustic-beam {
		position: absolute;
		inset: -20% auto -20% -35%;
		width: 40%;
		background: linear-gradient(90deg, transparent, oklch(1 0 0 / 0.3), transparent);
		transform: skewX(-18deg);
		pointer-events: none;
	}

	.plate-overlay {
		position: relative;
		width: 100%;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.plate-pill {
		background: oklch(0.1 0.014 268 / 0.85);
		color: var(--ink);
		padding: 0.3rem 0.6rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
	}

	.specimen-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.spec-name {
		margin: 0;
		font-family: 'Syne Variable', sans-serif;
		font-size: 1.45rem;
		font-weight: 700;
	}

	.spec-summary {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.optic-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.optic-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.optic-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.optic-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
		font-weight: 700;
	}

	.optic-metrics dd.is-cyan {
		color: var(--cyan);
	}

	.glazing-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.gs-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.gs-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.gs-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 1024px) {
		.murano-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.glass-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.glazing-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.gs-cell {
			border-bottom: 0;
		}

		.gs-cell:last-child {
			border-right: 0;
		}
	}
</style>
