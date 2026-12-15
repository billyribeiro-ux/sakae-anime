<script lang="ts">
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/600.css';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface FolioPlate {
		readonly id: string;
		readonly plateNo: string;
		readonly villa: string;
		readonly year: number;
		readonly order: string;
		readonly proportion: string;
		readonly piediDims: string;
		readonly medium: string;
		readonly description: string;
		readonly harmonicSeq: readonly number[];
	}

	const PLATES: readonly FolioPlate[] = [
		{
			id: 'ap-01',
			plateNo: 'TAV. XIV',
			villa: 'Villa Capra (La Rotonda)',
			year: 1567,
			order: 'Ionic Hexastyle',
			proportion: '1 : √2',
			piediDims: '30 × 21.2 Piedi',
			medium: 'Iron-Gall Ink on Laid Rag Paper',
			description:
				'Symmetrical four-portico elevation inscribed within a pure circle and square, governed by Venetian foot harmonic ratios.',
			harmonicSeq: [12, 16, 24, 30, 24, 16, 12]
		},
		{
			id: 'ap-02',
			plateNo: 'TAV. XXII',
			villa: 'Basilica Palladiana Loggia',
			year: 1549,
			order: 'Doric & Ionic Serliana',
			proportion: '3 : 5',
			piediDims: '18 × 30 Piedi',
			medium: 'Sepia Wash & Graphite Grid',
			description:
				'Modular Serlian bay system reconciling irregular medieval market piers with uniform Istrian stone architraves.',
			harmonicSeq: [10, 18, 10, 30, 10, 18, 10]
		},
		{
			id: 'ap-03',
			plateNo: 'TAV. XXXI',
			villa: 'Villa Barbaro at Maser',
			year: 1558,
			order: 'Composite Pediment',
			proportion: '2 : 3',
			piediDims: '24 × 36 Piedi',
			medium: 'Bistre Ink & Compass Prick-Marks',
			description:
				'Barchessa arcade alignment linking agricultural wings and dovecote pavilions to the central piano nobile.',
			harmonicSeq: [14, 14, 20, 32, 20, 14, 14]
		},
		{
			id: 'ap-04',
			plateNo: 'TAV. XLII',
			villa: 'Villa Emo at Fanzolo',
			year: 1559,
			order: 'Tuscan Tetrastyle',
			proportion: '4 : 9',
			piediDims: '16 × 36 Piedi',
			medium: 'Red Chalk Underdrawing & Ink',
			description:
				'Ramped grain-drying porticoes flanking an austere Tuscan pediment proportioned on arithmetical and musical means.',
			harmonicSeq: [12, 16, 16, 27, 16, 16, 12]
		}
	];

	let selectedId = $state<string>(PLATES[0].id);
	let showOverlay = $state<boolean>(true);
	const activePlate = $derived(PLATES.find((p) => p.id === selectedId) ?? PLATES[0]);

	const folioAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.folio-item', {
					y: 16,
					opacity: 0,
					duration: 0.72,
					stagger: 0.07,
					ease: 'power2.out'
				});

				gsap.to('.compass-arc', {
					strokeDashoffset: 0,
					duration: 2.4,
					ease: 'power2.inOut',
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

<main class="palladio-shell" {@attach folioAttachment}>
	<header class="folio-bar folio-item">
		<div class="brand-lock">
			<span class="crest" aria-hidden="true">AP</span>
			<div>
				<p class="brand-name">ARCHIVIO PALLADIO</p>
				<p class="brand-loc">VICENZA · GABINETTO DISEGNI E GESSI</p>
			</div>
		</div>
		<div class="bar-right">
			<span class="folio-cat">I QUATTRO LIBRI · FOLIO ARCHIVE</span>
			<button
				type="button"
				class="geom-btn"
				class:is-on={showOverlay}
				aria-pressed={showOverlay}
				onclick={() => {
					showOverlay = !showOverlay;
				}}
			>
				COMPASS GRID: {showOverlay ? 'ON' : 'OFF'}
			</button>
		</div>
	</header>

	<section class="folio-grid" aria-labelledby="palladio-heading">
		<div class="text-column folio-item">
			<div>
				<p class="kicker">GABINETTO DISEGNI · VENETO ARCHITECTURAL STUDIES</p>
				<h1 id="palladio-heading" class="folio-title">
					Measured Stone,<br />
					Drawn in Linen.
				</h1>
				<p class="folio-copy">
					Orthographic elevations and compass-pricked proportional plates from sixteenth-century
					Vicenza, preserved on laid linen rag paper at 18.5 °C and 46% relative humidity.
				</p>
			</div>

			<div class="plate-tabs" role="tablist" aria-label="Select architectural drawing plate">
				{#each PLATES as plate (plate.id)}
					{const isSelected = $derived(plate.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="plate-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = plate.id;
						}}
					>
						<span class="p-no">{plate.plateNo}</span>
						<span class="p-name">{plate.villa}</span>
						<span class="p-year">{plate.year}</span>
						<span class="p-ratio">{plate.proportion}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="drawing-frame folio-item" aria-label="Orthographic architectural plate study">
			<div class="vellum-sheet">
				<svg
					class="villa-svg"
					viewBox="0 0 420 240"
					role="img"
					aria-label={`Harmonic elevation of ${activePlate.villa}`}
				>
					<rect x="24" y="20" width="372" height="196" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.28" />
					{#if showOverlay}
						<line x1="210" y1="20" x2="210" y2="216" stroke="oklch(0.5 0.12 42)" stroke-width="0.8" stroke-dasharray="4 4" opacity="0.55" />
						<line x1="24" y1="118" x2="396" y2="118" stroke="oklch(0.5 0.12 42)" stroke-width="0.8" stroke-dasharray="4 4" opacity="0.55" />
						<circle
							class="compass-arc"
							cx="210"
							cy="126"
							r="64"
							fill="none"
							stroke="oklch(0.5 0.12 42)"
							stroke-width="1.3"
							stroke-dasharray="402"
							stroke-dashoffset="90"
						/>
					{/if}
					<path d="M96 186 L96 108 L210 48 L324 108 L324 186 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
					<line x1="68" y1="186" x2="352" y2="186" stroke="currentColor" stroke-width="1.8" />
					<line x1="128" y1="108" x2="128" y2="186" stroke="currentColor" stroke-width="1.2" />
					<line x1="164" y1="108" x2="164" y2="186" stroke="currentColor" stroke-width="1.2" />
					<line x1="256" y1="108" x2="256" y2="186" stroke="currentColor" stroke-width="1.2" />
					<line x1="292" y1="108" x2="292" y2="186" stroke="currentColor" stroke-width="1.2" />
					<rect x="192" y="132" width="36" height="54" fill="none" stroke="currentColor" stroke-width="1.2" />
				</svg>
				<span class="vellum-tag">{activePlate.plateNo} · {activePlate.year} · RATIO {activePlate.proportion}</span>
			</div>

			<div class="plate-details">
				<h2 class="plate-heading">{activePlate.villa}</h2>
				<p class="plate-desc">{activePlate.description}</p>
				<dl class="plate-specs">
					<div>
						<dt>ARCHITECTURAL ORDER</dt>
						<dd>{activePlate.order}</dd>
					</div>
					<div>
						<dt>PIANO NOBILE</dt>
						<dd>{activePlate.piediDims}</dd>
					</div>
					<div>
						<dt>HARMONIC RATIO</dt>
						<dd>{activePlate.proportion}</dd>
					</div>
					<div>
						<dt>PAPER MEDIUM</dt>
						<dd>{activePlate.medium}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="harmonic-bar folio-item" aria-label="Piede Vicentino modular bay sequence">
		<div class="hb-head">
			<span class="hb-title">PIEDE VICENTINO MODULAR BAY SEQUENCE (1 PIEDE = 0.357 M)</span>
			<span class="hb-sub">{activePlate.villa} · SYMMETRY AXIS CENTERED</span>
		</div>
		<div class="bay-bars">
			{#each activePlate.harmonicSeq as val, idx (idx)}
				<div class="bay-cell" style:flex={val}>
					<span class="bay-val">{val}p</span>
					<span class="bay-idx">BAY 0{idx + 1}</span>
				</div>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.013 82);
		color: oklch(0.2 0.014 60);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.palladio-shell {
		--paper: oklch(0.955 0.013 82);
		--card: oklch(0.985 0.009 82);
		--ink: oklch(0.2 0.014 60);
		--muted: oklch(0.42 0.016 60);
		--terracotta: oklch(0.5 0.12 42);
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
		gap: 1.25rem;
	}

	.folio-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--rule);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.crest {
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

	.brand-loc {
		margin: 0.1rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.bar-right {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}

	.folio-cat {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.geom-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.85rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		cursor: pointer;
	}

	.geom-btn.is-on {
		background: var(--ink);
		color: var(--card);
	}

	.folio-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
		flex: 1;
	}

	.text-column {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.15rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--terracotta);
	}

	.folio-title {
		margin: 0 0 0.85rem;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(2.8rem, 5vw, 4.7rem);
		font-weight: 400;
		line-height: 0.96;
		letter-spacing: -0.02em;
	}

	.folio-copy {
		margin: 0;
		max-width: 52ch;
		font-size: 0.96rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.plate-tabs {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.plate-btn {
		width: 100%;
		min-height: 50px;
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

	.plate-btn:last-child {
		border-bottom: 0;
	}

	.plate-btn.is-active {
		background: oklch(0.5 0.12 42 / 0.08);
		border-left-color: var(--terracotta);
	}

	.p-no {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--terracotta);
		font-weight: 600;
	}

	.p-name {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.12rem;
		font-weight: 600;
	}

	.p-year {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.p-ratio {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		font-variant-numeric: tabular-nums;
	}

	.drawing-frame {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.vellum-sheet {
		position: relative;
		background: linear-gradient(145deg, oklch(0.93 0.018 80), oklch(0.96 0.012 82));
		border-bottom: 1px solid var(--rule);
		padding: 1rem;
	}

	.villa-svg {
		width: 100%;
		height: auto;
		display: block;
		color: var(--ink);
	}

	.vellum-tag {
		position: absolute;
		bottom: 0.85rem;
		left: 0.85rem;
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.25rem 0.55rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.plate-details {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.plate-heading {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.6rem;
		font-weight: 600;
	}

	.plate-desc {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.plate-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.plate-specs div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.plate-specs dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.plate-specs dd {
		margin: 0.2rem 0 0;
		font-size: 0.85rem;
		font-weight: 600;
	}

	.harmonic-bar {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.95rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.hb-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.hb-title {
		color: var(--terracotta);
		font-weight: 700;
	}

	.bay-bars {
		display: flex;
		gap: 0.35rem;
		min-height: 52px;
	}

	.bay-cell {
		background: var(--paper);
		border: 1px solid var(--rule);
		padding: 0.45rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.15rem;
		transition: flex 260ms ease;
	}

	.bay-val {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		font-weight: 700;
	}

	.bay-idx {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.plate-btn {
			grid-template-columns: 82px 1fr 58px 66px;
		}

		.p-year {
			display: inline;
		}
	}

	@media (min-width: 1024px) {
		.palladio-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.folio-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			align-items: stretch;
		}
	}
</style>
