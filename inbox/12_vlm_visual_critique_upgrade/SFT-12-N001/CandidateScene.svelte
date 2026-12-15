<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import Tempus from 'tempus';
	import type { Attachment } from 'svelte/attachments';

	interface SpecimenEntry {
		readonly id: string;
		readonly catalogCode: string;
		readonly family: string;
		readonly foundryYear: number;
		readonly weights: number;
		readonly opticalAxis: string;
		readonly category: 'Grotesque' | 'Mono' | 'Display';
		readonly sampleLine: string;
		readonly xHeightRatio: string;
	}

	const SPECIMENS: readonly SpecimenEntry[] = [
		{
			id: 'kt-01',
			catalogCode: 'KT-1958-A',
			family: 'Zürich Grotesk Neue',
			foundryYear: 1958,
			weights: 9,
			opticalAxis: '8–144pt',
			category: 'Grotesque',
			sampleLine: 'Klare Struktur trägt jedes gedruckte Wort.',
			xHeightRatio: '0.532'
		},
		{
			id: 'kt-02',
			catalogCode: 'KT-1964-M',
			family: 'Limmat Tabular Mono',
			foundryYear: 1964,
			weights: 5,
			opticalAxis: '6–36pt',
			category: 'Mono',
			sampleLine: '0123456789 · 47°22′N 08°32′E · ISO 216',
			xHeightRatio: '0.548'
		},
		{
			id: 'kt-03',
			catalogCode: 'KT-1971-D',
			family: 'Basel Plakat Condensed',
			foundryYear: 1971,
			weights: 6,
			opticalAxis: '36–240pt',
			category: 'Display',
			sampleLine: 'KUNSTHALLE ARCHIV · AUSGABE XLII',
			xHeightRatio: '0.571'
		},
		{
			id: 'kt-04',
			catalogCode: 'KT-1979-G',
			family: 'Aare Signal Sans',
			foundryYear: 1979,
			weights: 8,
			opticalAxis: '9–96pt',
			category: 'Grotesque',
			sampleLine: 'Präzision in Raster, Maß und Weißraum.',
			xHeightRatio: '0.539'
		},
		{
			id: 'kt-05',
			catalogCode: 'KT-1986-M',
			family: 'Gotthard Technical',
			foundryYear: 1986,
			weights: 4,
			opticalAxis: '7–28pt',
			category: 'Mono',
			sampleLine: 'GRID 12×8 · MODULE 14.0MM · ΔE 0.42',
			xHeightRatio: '0.554'
		}
	];

	type CategoryFilter = 'All' | SpecimenEntry['category'];
	const FILTERS: readonly CategoryFilter[] = ['All', 'Grotesque', 'Mono', 'Display'];

	let activeFilter = $state<CategoryFilter>('All');
	let selectedId = $state<string>(SPECIMENS[0].id);
	let pointerRatio = $state<number>(0.5);
	let scrollProgress = $state<number>(0);
	let reducedMotion = $state<boolean>(false);

	const filteredSpecimens = $derived(
		activeFilter === 'All'
			? SPECIMENS
			: SPECIMENS.filter((item) => item.category === activeFilter)
	);

	const activeSpecimen = $derived(
		SPECIMENS.find((item) => item.id === selectedId) ?? SPECIMENS[0]
	);

	const totalWeights = $derived.by(() =>
		filteredSpecimens.reduce((sum, entry) => sum + entry.weights, 0)
	);

	const stageAttachment: Attachment<HTMLElement> = (node) => {
		const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mql.matches;

		const handleMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mql.addEventListener('change', handleMotionChange);

		let lenis: Lenis | null = null;
		let unsubscribeTempus: (() => void) | null = null;
		let ctx: gsap.Context | null = null;

		const handlePointerMove = (ev: PointerEvent) => {
			if (ev.pointerType !== 'mouse' || reducedMotion) return;
			const rect = node.getBoundingClientRect();
			if (rect.width > 0) {
				pointerRatio = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
			}
		};

		const updateScrollProgress = () => {
			const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
			scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
		};

		window.addEventListener('scroll', updateScrollProgress, { passive: true });
		node.addEventListener('pointermove', handlePointerMove, { passive: true });

		if (!reducedMotion) {
			ctx = gsap.context(() => {
				const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
				tl.from('.swiss-rule', {
					scaleX: 0,
					transformOrigin: 'left center',
					duration: 0.9,
					stagger: 0.08
				})
					.from(
						'.hero-line',
						{
							yPercent: 105,
							opacity: 0,
							duration: 0.85,
							stagger: 0.1
						},
						0.12
					)
					.from(
						'.kpi-cell, .specimen-row',
						{
							y: 22,
							opacity: 0,
							duration: 0.65,
							stagger: 0.06
						},
						0.35
					);

				gsap.to('.folio-pulse', {
					scaleX: 1,
					duration: 2.2,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);

			lenis = new Lenis({
				duration: 1.05,
				smoothWheel: true,
				autoRaf: false
			});

			Tempus.play();
			unsubscribeTempus = Tempus.add((time) => {
				lenis?.raf(time);
			});
		} else {
			Tempus.pause();
		}

		return () => {
			mql.removeEventListener('change', handleMotionChange);
			window.removeEventListener('scroll', updateScrollProgress);
			node.removeEventListener('pointermove', handlePointerMove);
			unsubscribeTempus?.();
			Tempus.pause();
			lenis?.destroy();
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="editorial-shell" {@attach stageAttachment}>
	<div class="progress-rail" aria-hidden="true">
		<div class="progress-fill" style:transform={`scaleX(${Math.max(0.08, scrollProgress)})`}></div>
	</div>

	<header class="masthead">
		<div class="masthead-top">
			<div class="brand-lockup">
				<span class="signal-dot" aria-hidden="true"></span>
				<span class="brand-name">KANTONALE TYPOGRAFIE</span>
			</div>
			<p class="folio-meta">ZÜRICH · ARCHIV KATALOG № 042 · DIN A4 RASTER</p>
		</div>
		<div class="swiss-rule" aria-hidden="true"></div>
	</header>

	<section class="hero-grid" aria-labelledby="hero-heading">
		<div class="hero-copy">
			<p class="eyebrow">01 / SPECIMEN LEDGER &amp; ARCHIVAL INDEX</p>
			<h1 id="hero-heading" class="hero-title">
				<span class="line-mask"><span class="hero-line">Swiss Grid</span></span>
				<span class="line-mask"><span class="hero-line accent-ink">Type Systems</span></span>
			</h1>
			<p class="hero-lead">
				Precision grotesque and tabular monospace matrices cut in Zürich between 1958 and 1986.
				Engineered for disciplined 54-character measures, optical balance, and unambiguous numeric
				alignment across archival print and modern screens.
			</p>
		</div>

		<aside class="specimen-stage" aria-label="Active typeface specimen preview">
			<div class="stage-header">
				<span class="mono-tag">{activeSpecimen.catalogCode}</span>
				<span class="mono-tag">X-HEIGHT {activeSpecimen.xHeightRatio}</span>
			</div>
			<div class="swiss-rule" aria-hidden="true"></div>
			<p
				class="specimen-glyph"
				style:letter-spacing={`${(-0.04 + pointerRatio * 0.03).toFixed(3)}em`}
			>
				AaBb09
			</p>
			<p class="specimen-sentence">{activeSpecimen.sampleLine}</p>
			<div class="stage-footer">
				<span>{activeSpecimen.family}</span>
				<span class="tabular-metric">{activeSpecimen.opticalAxis}</span>
			</div>
			<div class="folio-bar" aria-hidden="true">
				<div class="folio-pulse"></div>
			</div>
		</aside>
	</section>

	<div class="swiss-rule" aria-hidden="true"></div>

	<section class="kpi-strip" aria-label="Catalog summary metrics">
		<article class="kpi-cell">
			<span class="kpi-label">INDEXED FAMILIES</span>
			<strong class="kpi-value">{String(filteredSpecimens.length).padStart(2, '0')}</strong>
		</article>
		<article class="kpi-cell">
			<span class="kpi-label">TOTAL CUTS</span>
			<strong class="kpi-value">{String(totalWeights).padStart(2, '0')}</strong>
		</article>
		<article class="kpi-cell">
			<span class="kpi-label">OPTICAL RANGE</span>
			<strong class="kpi-value">6–240pt</strong>
		</article>
		<article class="kpi-cell">
			<span class="kpi-label">ARCHIVE SPAN</span>
			<strong class="kpi-value">1958–86</strong>
		</article>
	</section>

	<div class="swiss-rule" aria-hidden="true"></div>

	<section class="catalog-section" aria-labelledby="catalog-heading">
		<div class="catalog-toolbar">
			<h2 id="catalog-heading" class="section-title">02 / TABULAR SPECIMEN INDEX</h2>
			<div class="filter-bar" role="tablist" aria-label="Filter specimens by classification">
				{#each FILTERS as filter (filter)}
					<button
						type="button"
						role="tab"
						class="filter-btn"
						class:is-active={activeFilter === filter}
						aria-selected={activeFilter === filter}
						onclick={() => {
							activeFilter = filter;
						}}
					>
						{filter}
					</button>
				{/each}
			</div>
		</div>

		<div class="ledger-list" role="list">
			{#each filteredSpecimens as entry (entry.id)}
				{const isSelected = $derived(entry.id === selectedId)}
				<button
					type="button"
					class="specimen-row"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = entry.id;
					}}
				>
					<span class="col-code">{entry.catalogCode}</span>
					<span class="col-family">
						<strong>{entry.family}</strong>
						<span class="col-cat">{entry.category}</span>
					</span>
					<span class="col-year">{entry.foundryYear}</span>
					<span class="col-weights">{entry.weights} cuts</span>
					<span class="col-axis">{entry.opticalAxis}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.965 0.008 85);
		color: oklch(0.14 0.01 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.editorial-shell {
		--paper: oklch(0.965 0.008 85);
		--paper-elevated: oklch(0.99 0.005 85);
		--ink: oklch(0.14 0.01 260);
		--ink-muted: oklch(0.38 0.012 260);
		--signal: oklch(0.54 0.22 27);
		--rule: oklch(0.14 0.01 260 / 0.22);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 3.5rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--paper);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.progress-rail {
		position: fixed;
		inset: 0 0 auto 0;
		height: 3px;
		background: oklch(0.14 0.01 260 / 0.08);
		z-index: 20;
	}

	.progress-fill {
		height: 100%;
		background: var(--signal);
		transform-origin: left center;
		will-change: transform;
	}

	.masthead {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.masthead-top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
	}

	.brand-lockup {
		display: inline-flex;
		align-items: center;
		gap: 0.625rem;
	}

	.signal-dot {
		width: 0.75rem;
		height: 0.75rem;
		background: var(--signal);
		display: inline-block;
		flex-shrink: 0;
	}

	.brand-name {
		font-weight: 800;
		font-size: 0.9rem;
		letter-spacing: 0.14em;
	}

	.folio-meta {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.swiss-rule {
		height: 1px;
		width: 100%;
		background: var(--rule);
		will-change: transform;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.5rem;
		align-items: end;
	}

	.hero-copy {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		min-width: 0;
	}

	.eyebrow {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		color: var(--signal);
	}

	.hero-title {
		margin: 0;
		font-size: clamp(2.75rem, 11vw, 5.5rem);
		line-height: 0.94;
		letter-spacing: -0.04em;
		font-weight: 800;
	}

	.line-mask {
		display: block;
		overflow: hidden;
		padding-bottom: 0.06em;
	}

	.hero-line {
		display: block;
		will-change: transform, opacity;
	}

	.accent-ink {
		color: var(--signal);
	}

	.hero-lead {
		margin: 0;
		max-width: 52ch;
		font-size: 1rem;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.specimen-stage {
		background: var(--paper-elevated);
		border: 1px solid var(--ink);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
		min-width: 0;
	}

	.stage-header,
	.stage-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
		font-variant-numeric: tabular-nums;
	}

	.mono-tag {
		color: var(--ink-muted);
	}

	.specimen-glyph {
		margin: 0.25rem 0 0;
		font-size: clamp(2.5rem, 9vw, 4.25rem);
		font-weight: 700;
		line-height: 1;
		font-variant-numeric: tabular-nums;
		transition: letter-spacing 180ms ease;
	}

	.specimen-sentence {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.45;
		color: var(--ink);
	}

	.tabular-metric {
		font-variant-numeric: tabular-nums;
		color: var(--signal);
		font-weight: 600;
	}

	.folio-bar {
		height: 3px;
		background: oklch(0.14 0.01 260 / 0.12);
		overflow: hidden;
	}

	.folio-pulse {
		height: 100%;
		background: var(--signal);
		transform-origin: left center;
		transform: scaleX(0.24);
		will-change: transform;
	}

	.kpi-strip {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1px;
		background: var(--rule);
		border: 1px solid var(--rule);
	}

	.kpi-cell {
		background: var(--paper);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.kpi-label {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		color: var(--ink-muted);
	}

	.kpi-value {
		font-size: clamp(1.5rem, 4vw, 2.25rem);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		letter-spacing: -0.02em;
	}

	.catalog-section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.catalog-toolbar {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.section-title {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.85rem;
		letter-spacing: 0.1em;
		font-weight: 700;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.filter-btn {
		min-width: 44px;
		min-height: 44px;
		padding: 0 1rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}

	.filter-btn.is-active {
		background: var(--ink);
		color: var(--paper-elevated);
	}

	.filter-btn:focus-visible,
	.specimen-row:focus-visible {
		outline: 2px solid var(--signal);
		outline-offset: 2px;
	}

	.ledger-list {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--ink);
	}

	.specimen-row {
		width: 100%;
		min-height: 56px;
		padding: 0.875rem 0.75rem;
		border: 0;
		border-bottom: 1px solid var(--rule);
		background: transparent;
		color: var(--ink);
		text-align: left;
		cursor: pointer;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 0.35rem 1rem;
		align-items: center;
		font-family: inherit;
		transition: background-color 160ms ease;
	}

	.specimen-row.is-selected {
		background: oklch(0.54 0.22 27 / 0.1);
		box-shadow: inset 4px 0 0 var(--signal);
	}

	.col-code,
	.col-year,
	.col-weights,
	.col-axis {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		font-variant-numeric: tabular-nums;
		color: var(--ink-muted);
	}

	.col-family {
		grid-column: 1 / -1;
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.5rem;
		font-size: 1.05rem;
	}

	.col-cat {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		text-transform: uppercase;
		color: var(--signal);
	}

	.col-year,
	.col-weights {
		display: none;
	}

	@media (hover: hover) and (pointer: fine) {
		.filter-btn:not(.is-active):hover {
			background: oklch(0.14 0.01 260 / 0.08);
		}

		.specimen-row:not(.is-selected):hover {
			background: oklch(0.14 0.01 260 / 0.05);
		}
	}

	@media (min-width: 768px) {
		.editorial-shell {
			padding: 2rem 2rem 4rem;
			gap: 2rem;
		}

		.kpi-strip {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.catalog-toolbar {
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
		}

		.specimen-row {
			grid-template-columns: 7.5rem minmax(0, 1.8fr) 4.5rem 5.5rem 6.5rem;
			padding: 1rem;
		}

		.col-family {
			grid-column: auto;
		}

		.col-year,
		.col-weights {
			display: block;
		}

		.col-axis {
			text-align: right;
		}
	}

	@media (min-width: 1200px) {
		.editorial-shell {
			padding: 2.5rem 3.5rem 4.5rem;
		}

		.hero-grid {
			grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr);
			gap: 3rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.folio-pulse {
			transform: scaleX(1);
		}

		.specimen-glyph,
		.filter-btn,
		.specimen-row {
			transition: none;
		}
	}
</style>
