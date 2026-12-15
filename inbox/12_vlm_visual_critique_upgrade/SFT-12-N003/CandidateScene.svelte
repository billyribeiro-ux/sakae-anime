<script lang="ts">
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/600.css';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface SculptureRecord {
		readonly id: string;
		readonly accession: string;
		readonly title: string;
		readonly origin: string;
		readonly era: 'Romanesque' | 'Renaissance' | 'Baroque';
		readonly material: string;
		readonly dimensionsCm: string;
		readonly conservationState: string;
		readonly provenance: string;
		readonly toneHue: number;
	}

	const ARTIFACTS: readonly SculptureRecord[] = [
		{
			id: 'fp-01',
			accession: 'FP-1482-I',
			title: 'Capitel of the Four Winds',
			origin: 'Istria, Venice Lagoon',
			era: 'Renaissance',
			material: 'Carved Istrian Limestone',
			dimensionsCm: '64 × 48 × 48 cm',
			conservationState: 'Laser-cleaned 2024 · Salt crust stabilized',
			provenance: 'Acquired from Palazzo Contarini courtyard, 1894.',
			toneHue: 74
		},
		{
			id: 'fp-02',
			accession: 'FP-1219-R',
			title: 'Relief of the Salt Weigher',
			origin: 'Verona Quarry',
			era: 'Romanesque',
			material: 'Rosso Verona Marble',
			dimensionsCm: '92 × 58 × 14 cm',
			conservationState: 'Micro-consolidated · Humidity locked 48% RH',
			provenance: 'Transferred from San Zeno cloister restoration, 1912.',
			toneHue: 42
		},
		{
			id: 'fp-03',
			accession: 'FP-1648-B',
			title: 'Drapery Study in Alabaster',
			origin: 'Volterra Workshop',
			era: 'Baroque',
			material: 'Translucent Volterra Alabaster',
			dimensionsCm: '78 × 42 × 36 cm',
			conservationState: 'Wax-free dry polish · UV-filtered vitrine',
			provenance: 'Bequest of Marchesa Bellini-Sforza, 1938.',
			toneHue: 82
		},
		{
			id: 'fp-04',
			accession: 'FP-1511-R',
			title: 'Keystone with Acanthus Scroll',
			origin: 'Vicenza Guild',
			era: 'Renaissance',
			material: 'Pietra di Vicenza',
			dimensionsCm: '51 × 39 × 29 cm',
			conservationState: 'Structural pin replaced in titanium, 2025',
			provenance: 'Excavated near Ponte San Michele, 1907.',
			toneHue: 68
		}
	];

	type EraFilter = 'All' | SculptureRecord['era'];
	const ERAS: readonly EraFilter[] = ['All', 'Romanesque', 'Renaissance', 'Baroque'];

	let activeEra = $state<EraFilter>('All');
	let selectedId = $state<string>(ARTIFACTS[0].id);
	let reducedMotion = $state<boolean>(false);

	const visibleArtifacts = $derived(
		activeEra === 'All' ? ARTIFACTS : ARTIFACTS.filter((a) => a.era === activeEra)
	);

	const selectedArtifact = $derived(
		ARTIFACTS.find((a) => a.id === selectedId) ?? ARTIFACTS[0]
	);

	const galleryAttachment: Attachment<HTMLElement> = (node) => {
		const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mql.matches;

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mql.addEventListener('change', onMotionChange);

		let ctx: gsap.Context | null = null;

		if (!reducedMotion) {
			ctx = gsap.context(() => {
				const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
				tl.from('.stone-fade', {
					y: 20,
					opacity: 0,
					duration: 0.85,
					stagger: 0.08
				}).from(
					'.artifact-card',
					{
						y: 24,
						opacity: 0,
						duration: 0.7,
						stagger: 0.09
					},
					0.25
				);

				gsap.to('.sunlight-wash', {
					xPercent: 18,
					duration: 3.4,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);
		}

		return () => {
			mql.removeEventListener('change', onMotionChange);
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="alabaster-shell" {@attach galleryAttachment}>
	<header class="museum-bar stone-fade">
		<div class="museum-identity">
			<span class="monogram" aria-hidden="true">FP</span>
			<div>
				<p class="museum-title">FONDAZIONE PIETRA</p>
				<p class="museum-loc">VENEZIA · GALLERIA DI CONSERVAZIONE LAPIDEA</p>
			</div>
		</div>
		<p class="gallery-hours">SALA IV · 48% RH · 20.4 °C</p>
	</header>

	<section class="exhibition-hero" aria-labelledby="pietra-heading">
		<div class="hero-editorial stone-fade">
			<p class="catalogue-kicker">MONOGRAPH 14 · ARCHITECTURAL STONEWORK</p>
			<h1 id="pietra-heading" class="hero-headline">
				Carved Quietude in Warm Alabaster
			</h1>
			<p class="hero-copy">
				Cataloguing Venetian Istrian limestone, Rosso Verona marble, and Volterra alabaster
				reliefs excavated across the Veneto, documented with raking-light photogrammetry and
				micro-crystalline salt-crust conservation records.
			</p>
		</div>

		<article class="plinth-spotlight stone-fade" aria-label="Selected sculpture plate">
			<div class="plinth-visual" style:--stone-hue={selectedArtifact.toneHue}>
				<div class="sunlight-wash" aria-hidden="true"></div>
				<svg class="relief-diagram" viewBox="0 0 320 180" role="img" aria-label={`Architectural elevation of ${selectedArtifact.title}`}>
					<rect x="24" y="20" width="272" height="140" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
					<path d="M56 144 C 78 62, 140 42, 160 42 C 180 42, 242 62, 264 144" fill="none" stroke="currentColor" stroke-width="1.5" />
					<circle cx="160" cy="94" r="34" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.7" />
					<line x1="160" y1="20" x2="160" y2="160" stroke="currentColor" stroke-width="0.75" stroke-dasharray="3 4" opacity="0.5" />
					<line x1="24" y1="94" x2="296" y2="94" stroke="currentColor" stroke-width="0.75" stroke-dasharray="3 4" opacity="0.5" />
				</svg>
				<span class="plate-caption">{selectedArtifact.accession} · {selectedArtifact.dimensionsCm}</span>
			</div>

			<div class="plinth-meta">
				<div class="meta-row">
					<span class="meta-label">MATERIAL</span>
					<span class="meta-val">{selectedArtifact.material}</span>
				</div>
				<div class="meta-row">
					<span class="meta-label">PROVENANCE</span>
					<span class="meta-val">{selectedArtifact.provenance}</span>
				</div>
				<div class="meta-row">
					<span class="meta-label">CONSERVATION</span>
					<span class="meta-val">{selectedArtifact.conservationState}</span>
				</div>
			</div>
		</article>
	</section>

	<section class="collection-section" aria-labelledby="collection-heading">
		<div class="collection-header stone-fade">
			<h2 id="collection-heading" class="section-heading">PROVENANCE ARCHIVE</h2>
			<div class="era-filters" role="tablist" aria-label="Filter sculptures by historical era">
				{#each ERAS as era (era)}
					<button
						type="button"
						role="tab"
						class="era-btn"
						class:is-active={activeEra === era}
						aria-selected={activeEra === era}
						onclick={() => {
							activeEra = era;
						}}
					>
						{era}
					</button>
				{/each}
			</div>
		</div>

		<div class="artifact-grid">
			{#each visibleArtifacts as item (item.id)}
				{const isActive = $derived(item.id === selectedId)}
				<button
					type="button"
					class="artifact-card"
					class:is-selected={isActive}
					aria-pressed={isActive}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<div class="card-top">
						<span class="card-code">{item.accession}</span>
						<span class="card-era">{item.era}</span>
					</div>
					<h3 class="card-title">{item.title}</h3>
					<p class="card-origin">{item.origin}</p>
					<p class="card-dims">{item.dimensionsCm}</p>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.014 82);
		color: oklch(0.21 0.015 62);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.alabaster-shell {
		--alabaster: oklch(0.955 0.014 82);
		--plinth: oklch(0.982 0.01 82);
		--travertine: oklch(0.91 0.02 78);
		--umber: oklch(0.21 0.015 62);
		--umber-soft: oklch(0.42 0.018 62);
		--terracotta: oklch(0.5 0.13 42);
		--hairline: oklch(0.21 0.015 62 / 0.18);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 3.5rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--alabaster);
		color: var(--umber);
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.museum-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--hairline);
	}

	.museum-identity {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.monogram {
		width: 2.5rem;
		height: 2.5rem;
		border: 1px solid var(--umber);
		display: grid;
		place-items: center;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.15rem;
		font-weight: 600;
		flex-shrink: 0;
	}

	.museum-title {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.15rem;
		font-weight: 600;
		letter-spacing: 0.08em;
	}

	.museum-loc,
	.gallery-hours {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--umber-soft);
		font-variant-numeric: tabular-nums;
	}

	.exhibition-hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.5rem;
		align-items: start;
	}

	.hero-editorial {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		min-width: 0;
	}

	.catalogue-kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		letter-spacing: 0.12em;
		color: var(--terracotta);
	}

	.hero-headline {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(2.6rem, 10.5vw, 4.9rem);
		font-weight: 400;
		line-height: 0.98;
		letter-spacing: -0.015em;
	}

	.hero-copy {
		margin: 0;
		max-width: 52ch;
		font-size: 1rem;
		line-height: 1.62;
		color: var(--umber-soft);
	}

	.plinth-spotlight {
		background: var(--plinth);
		border: 1px solid var(--hairline);
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.plinth-visual {
		position: relative;
		padding: 1.25rem;
		background: linear-gradient(
			145deg,
			oklch(0.92 0.022 var(--stone-hue, 74)),
			oklch(0.86 0.028 var(--stone-hue, 74))
		);
		border-bottom: 1px solid var(--hairline);
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.sunlight-wash {
		position: absolute;
		inset: -20% -30% -20% auto;
		width: 60%;
		background: radial-gradient(
			circle,
			oklch(0.99 0.015 88 / 0.55),
			transparent 70%
		);
		pointer-events: none;
		will-change: transform;
	}

	.relief-diagram {
		position: relative;
		width: 100%;
		max-width: 22rem;
		height: auto;
		color: var(--umber);
	}

	.plate-caption {
		position: relative;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--umber);
		font-variant-numeric: tabular-nums;
	}

	.plinth-meta {
		padding: 1rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.meta-row {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.meta-label {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: var(--terracotta);
	}

	.meta-val {
		font-size: 0.9rem;
		line-height: 1.45;
		color: var(--umber);
	}

	.collection-section {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.collection-header {
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
		border-top: 1px solid var(--hairline);
		padding-top: 1.25rem;
	}

	.section-heading {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
		letter-spacing: 0.12em;
	}

	.era-filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.era-btn {
		min-width: 44px;
		min-height: 44px;
		padding: 0 1rem;
		border: 1px solid var(--hairline);
		background: var(--plinth);
		color: var(--umber);
		font-family: 'Inter Variable', system-ui, sans-serif;
		font-size: 0.85rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			background-color 160ms ease,
			border-color 160ms ease,
			color 160ms ease;
	}

	.era-btn.is-active {
		background: var(--umber);
		border-color: var(--umber);
		color: var(--plinth);
	}

	.era-btn:focus-visible,
	.artifact-card:focus-visible {
		outline: 2px solid var(--terracotta);
		outline-offset: 2px;
	}

	.artifact-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.875rem;
	}

	.artifact-card {
		width: 100%;
		min-height: 112px;
		padding: 1.15rem;
		border: 1px solid var(--hairline);
		background: var(--plinth);
		color: var(--umber);
		text-align: left;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		font-family: inherit;
		transition:
			border-color 160ms ease,
			background-color 160ms ease;
	}

	.artifact-card.is-selected {
		border-color: var(--terracotta);
		background: var(--travertine);
		box-shadow: inset 4px 0 0 var(--terracotta);
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
	}

	.card-code {
		color: var(--umber-soft);
	}

	.card-era {
		color: var(--terracotta);
		text-transform: uppercase;
	}

	.card-title {
		margin: 0.15rem 0 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.45rem;
		font-weight: 600;
		line-height: 1.15;
	}

	.card-origin,
	.card-dims {
		margin: 0;
		font-size: 0.84rem;
		color: var(--umber-soft);
		font-variant-numeric: tabular-nums;
	}

	@media (hover: hover) and (pointer: fine) {
		.era-btn:not(.is-active):hover {
			border-color: var(--umber);
		}

		.artifact-card:not(.is-selected):hover {
			border-color: var(--umber);
			background: oklch(0.97 0.014 80);
		}
	}

	@media (min-width: 768px) {
		.alabaster-shell {
			padding: 2rem 2rem 4rem;
		}

		.collection-header {
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
		}

		.artifact-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.alabaster-shell {
			padding: 2.5rem 3.5rem 4.5rem;
		}

		.exhibition-hero {
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.1fr);
			gap: 3rem;
		}

		.artifact-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.sunlight-wash {
			display: none;
		}

		.era-btn,
		.artifact-card {
			transition: none;
		}
	}
</style>
