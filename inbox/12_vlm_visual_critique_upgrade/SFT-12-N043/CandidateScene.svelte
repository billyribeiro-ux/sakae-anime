<script lang="ts">
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/600.css';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface MarbleBlock {
		readonly id: string;
		readonly quarryCode: string;
		readonly name: string;
		readonly basin: string;
		readonly massTons: string;
		readonly dimensionsCm: string;
		readonly blockDepthMm: number;
		readonly grainMm: string;
		readonly caco3Pct: string;
		readonly veinCss: string;
		readonly note: string;
	}

	const BLOCKS: readonly MarbleBlock[] = [
		{
			id: 'cm-01',
			quarryCode: 'CAR-402',
			name: 'Statuario Altissimo',
			basin: 'Fantiscritti Basin · 620 m',
			massTons: '14.2 t',
			dimensionsCm: '285 × 172 × 110 cm',
			blockDepthMm: 1100,
			grainMm: '0.18 mm',
			caco3Pct: '99.1%',
			veinCss:
				'linear-gradient(132deg, oklch(0.96 0.008 82), oklch(0.84 0.012 75) 48%, oklch(0.95 0.009 84) 72%, oklch(0.88 0.014 78))',
			note: 'Crystalline saccharoidal structure prized for figurative sculpture; translucent to 22 mm under raking daylight.'
		},
		{
			id: 'cm-02',
			quarryCode: 'CAR-518',
			name: 'Calacatta Borghini',
			basin: 'Torano Upper Bench · 740 m',
			massTons: '11.8 t',
			dimensionsCm: '260 × 158 × 104 cm',
			blockDepthMm: 1040,
			grainMm: '0.24 mm',
			caco3Pct: '98.4%',
			veinCss:
				'linear-gradient(128deg, oklch(0.95 0.014 80), oklch(0.81 0.042 66) 50%, oklch(0.94 0.012 82) 76%, oklch(0.85 0.03 70))',
			note: 'Warm ochre-gold brecciated veining extracted from historic Torano bench by continuous diamond-wire saw.'
		},
		{
			id: 'cm-03',
			quarryCode: 'CAR-609',
			name: 'Bardiglio Imperiale',
			basin: 'Colonnata Quarry · 580 m',
			massTons: '16.5 t',
			dimensionsCm: '305 × 180 × 112 cm',
			blockDepthMm: 1120,
			grainMm: '0.21 mm',
			caco3Pct: '97.8%',
			veinCss:
				'linear-gradient(138deg, oklch(0.74 0.012 250), oklch(0.58 0.016 252) 52%, oklch(0.8 0.01 248) 78%, oklch(0.65 0.014 250))',
			note: 'Fine-grained slate-grey dolomitic marble with tight parallel mineral striations for architectural plinths.'
		},
		{
			id: 'cm-04',
			quarryCode: 'CAR-714',
			name: 'Cipollino Apuano',
			basin: 'Arni High Gallery · 890 m',
			massTons: '12.9 t',
			dimensionsCm: '270 × 165 × 106 cm',
			blockDepthMm: 1060,
			grainMm: '0.26 mm',
			caco3Pct: '96.2%',
			veinCss:
				'linear-gradient(130deg, oklch(0.9 0.018 122), oklch(0.75 0.038 135) 52%, oklch(0.92 0.012 96) 78%, oklch(0.8 0.03 130))',
			note: 'Chlorite-banded pale celadon marble split along natural metamorphic foliation planes for bookmatched panels.'
		}
	];

	const CUT_SLABS: readonly number[] = [20, 30, 50];

	let selectedId = $state<string>(BLOCKS[0].id);
	let cutThicknessMm = $state<number>(30);

	const activeBlock = $derived(BLOCKS.find((b) => b.id === selectedId) ?? BLOCKS[0]);
	const estimatedSlabs = $derived(Math.floor(activeBlock.blockDepthMm / (cutThicknessMm + 6)));

	const marmoAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.marmo-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power2.out'
				});

				gsap.to('.quarry-light', {
					xPercent: 140,
					duration: 3.4,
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

<main class="marmo-shell" {@attach marmoAttachment}>
	<header class="quarry-bar marmo-block">
		<div class="brand-lock">
			<span class="monogram" aria-hidden="true">CM</span>
			<div>
				<p class="brand-name">COLLEZIONE MARMO</p>
				<p class="brand-sub">CARRARA · SCULPTURAL BLOCK PROVENANCE &amp; SAWING ARCHIVE</p>
			</div>
		</div>
		<span class="basin-ref">APUAN ALPS · FANTISCRITTI / TORANO / COLONNATA</span>
	</header>

	<section class="hero-fold" aria-labelledby="marmo-heading">
		<div class="copy-pane marmo-block">
			<div>
				<p class="kicker">APUAN QUARRY MONOGRAPH · DIAMOND-WIRE EXTRACTION</p>
				<h1 id="marmo-heading" class="marmo-title">
					Apuan Vein,<br />
					Cut by Wire.
				</h1>
				<p class="marmo-lead">
					Single-bench statuary marble blocks catalogued directly from high-altitude Carrara
					quarries, complete with ultrasonic fissure verification and bookmatched slab yield logs.
				</p>
			</div>

			<div class="block-tabs" role="tablist" aria-label="Select Carrara marble block">
				{#each BLOCKS as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="block-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="bb-code">{item.quarryCode}</span>
						<span class="bb-name">{item.name}</span>
						<span class="bb-basin">{item.basin}</span>
						<span class="bb-mass">{item.massTons}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="slab-card marmo-block" aria-label="Selected Carrara marble block plate">
			<div class="slab-plate" style:background={activeBlock.veinCss}>
				<div class="quarry-light" aria-hidden="true"></div>
				<div class="plate-overlay">
					<span class="slab-pill">{activeBlock.quarryCode} · {activeBlock.massTons}</span>
					<span class="slab-dims">{activeBlock.dimensionsCm}</span>
				</div>
			</div>

			<div class="slab-body">
				<div>
					<h2 class="slab-title">{activeBlock.name}</h2>
					<p class="slab-basin">{activeBlock.basin}</p>
					<p class="slab-note">{activeBlock.note}</p>
				</div>

				<div class="yield-planner">
					<div class="yp-head">
						<span>DIAMOND-WIRE GANGSAW SLAB YIELD (6 MM KERF)</span>
						<strong>{estimatedSlabs} BOOKMATCHED SLABS</strong>
					</div>
					<div class="cut-btns" role="group" aria-label="Select slab cut thickness">
						{#each CUT_SLABS as mm (mm)}
							<button
								type="button"
								class="cut-btn"
								class:is-active={cutThicknessMm === mm}
								onclick={() => {
									cutThicknessMm = mm;
								}}
							>
								{mm} MM SLAB
							</button>
						{/each}
					</div>
				</div>

				<dl class="slab-metrics">
					<div>
						<dt>BLOCK MASS</dt>
						<dd>{activeBlock.massTons}</dd>
					</div>
					<div>
						<dt>CRYSTAL GRAIN</dt>
						<dd>{activeBlock.grainMm}</dd>
					</div>
					<div>
						<dt>CaCO₃ PURITY</dt>
						<dd>{activeBlock.caco3Pct}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="quarry-footer marmo-block" aria-label="Quarry extraction logistics and testing">
		<div class="qf-cell">
			<span class="qf-k">ULTRASONIC PULSE</span>
			<strong class="qf-v">6,140 M/S · ZERO FISSURE</strong>
		</div>
		<div class="qf-cell">
			<span class="qf-k">WIRE SAW KERF</span>
			<strong class="qf-v">6.0 MM SINTERED BEAD</strong>
		</div>
		<div class="qf-cell">
			<span class="qf-k">WATER ABSORPTION</span>
			<strong class="qf-v">0.14% BY WEIGHT</strong>
		</div>
		<div class="qf-cell">
			<span class="qf-k">PORT DISPATCH</span>
			<strong class="qf-v">MARINA DI CARRARA · CRANE 4</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.012 82);
		color: oklch(0.2 0.014 60);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.marmo-shell {
		--paper: oklch(0.955 0.012 82);
		--card: oklch(0.985 0.008 82);
		--ink: oklch(0.2 0.014 60);
		--muted: oklch(0.42 0.016 60);
		--ochre: oklch(0.5 0.12 45);
		--rule: oklch(0.2 0.014 60 / 0.18);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--paper);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.2rem;
	}

	.quarry-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--rule);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.monogram {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1px solid var(--ink);
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
	}

	.brand-name {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.2rem;
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.brand-sub,
	.basin-ref {
		margin: 0.1rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.hero-fold {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.4rem;
		flex: 1;
	}

	.copy-pane {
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
		color: var(--ochre);
	}

	.marmo-title {
		margin: 0 0 0.85rem;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(2.8rem, 5vw, 4.7rem);
		font-weight: 400;
		line-height: 0.96;
		letter-spacing: -0.02em;
	}

	.marmo-lead {
		margin: 0;
		max-width: 52ch;
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.block-tabs {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.block-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 76px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.block-btn:last-child {
		border-bottom: 0;
	}

	.block-btn.is-active {
		background: oklch(0.5 0.12 45 / 0.08);
		border-left-color: var(--ochre);
	}

	.bb-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		color: var(--ochre);
	}

	.bb-name {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.12rem;
		font-weight: 600;
	}

	.bb-basin {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.bb-mass {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		font-weight: 700;
	}

	.slab-card {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.slab-plate {
		position: relative;
		min-height: 215px;
		overflow: hidden;
		border-bottom: 1px solid var(--rule);
		display: flex;
		align-items: flex-end;
		padding: 0.9rem 1.1rem;
	}

	.quarry-light {
		position: absolute;
		inset: -20% auto -20% -35%;
		width: 45%;
		background: linear-gradient(90deg, transparent, oklch(1 0 0 / 0.35), transparent);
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

	.slab-pill,
	.slab-dims {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.28rem 0.6rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-weight: 700;
	}

	.slab-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.95rem;
		flex: 1;
	}

	.slab-title {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.6rem;
		font-weight: 600;
	}

	.slab-basin {
		margin: 0.15rem 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--ochre);
	}

	.slab-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.yield-planner {
		background: var(--paper);
		border: 1px solid var(--rule);
		padding: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.yp-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.4rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.yp-head strong {
		color: var(--ink);
	}

	.cut-btns {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.45rem;
	}

	.cut-btn {
		min-height: 44px;
		min-width: 44px;
		border: 1px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.cut-btn.is-active {
		background: var(--ink);
		color: var(--card);
	}

	.slab-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.slab-metrics div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.slab-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.slab-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.9rem;
		font-weight: 700;
	}

	.quarry-footer {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--card);
		border: 1px solid var(--rule);
	}

	.qf-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.qf-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.qf-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 768px) {
		.block-btn {
			grid-template-columns: 78px 1fr 165px 62px;
		}

		.bb-basin {
			display: inline;
		}
	}

	@media (min-width: 1024px) {
		.marmo-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.hero-fold {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.quarry-footer {
			grid-template-columns: repeat(4, 1fr);
		}

		.qf-cell {
			border-bottom: 0;
		}

		.qf-cell:last-child {
			border-right: 0;
		}
	}
</style>
