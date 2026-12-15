<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface MapSheet {
		readonly id: string;
		readonly sheetNo: string;
		readonly massif: string;
		readonly scale: string;
		readonly summitM: string;
		readonly contourM: string;
		readonly lv95Coord: string;
		readonly glacierPct: string;
		readonly editionYear: string;
		readonly note: string;
		readonly ridgePath: string;
	}

	const SHEETS: readonly MapSheet[] = [
		{
			id: 'kg-01',
			sheetNo: 'LK-1257',
			massif: 'Piz Bernina · Biancograt',
			scale: '1 : 25,000',
			summitM: '4,049 m',
			contourM: '20 m',
			lv95Coord: '2 789 420 / 1 139 810',
			glacierPct: '34.2%',
			editionYear: '2025 Rev. C',
			note: 'Six-color copper-plate rock hachuring with Morteratsch glacier crevasse shading and winter ski-tour overlays.',
			ridgePath: 'M 20 84 L 95 62 L 165 44 L 228 18 L 285 38 L 360 56 L 440 72 L 520 80'
		},
		{
			id: 'kg-02',
			sheetNo: 'LK-1236',
			massif: 'Savognin · Julierpass',
			scale: '1 : 25,000',
			summitM: '3,392 m',
			contourM: '20 m',
			lv95Coord: '2 768 150 / 1 154 240',
			glacierPct: '11.8%',
			editionYear: '2025 Rev. A',
			note: 'Orthogonal Swiss LV95 kilometer grid printed on waterproof Tyvek field stock with Roman pass milestones.',
			ridgePath: 'M 20 86 L 110 70 L 185 48 L 260 32 L 335 52 L 415 66 L 520 82'
		},
		{
			id: 'kg-03',
			sheetNo: 'LK-1274',
			massif: 'Mesocco · Rheinwaldhorn',
			scale: '1 : 50,000',
			summitM: '3,402 m',
			contourM: '25 m',
			lv95Coord: '2 722 980 / 1 150 610',
			glacierPct: '22.5%',
			editionYear: '2024 Rev. D',
			note: 'Hypsometric relief calibrated for alpine bivouac headlamp reading across the Adula crystalline massif.',
			ridgePath: 'M 20 82 L 105 58 L 195 34 L 265 24 L 340 46 L 430 68 L 520 84'
		},
		{
			id: 'kg-04',
			sheetNo: 'LK-1197',
			massif: 'Davos · Flüela Schwarzhorn',
			scale: '1 : 25,000',
			summitM: '3,146 m',
			contourM: '20 m',
			lv95Coord: '2 791 110 / 1 178 440',
			glacierPct: '8.4%',
			editionYear: '2026 Rev. A',
			note: 'High-resolution scree-slope stippling and avalanche chute hatching for upper Engadin watershed surveys.',
			ridgePath: 'M 20 88 L 120 68 L 210 42 L 295 30 L 380 54 L 465 74 L 520 82'
		},
		{
			id: 'kg-05',
			sheetNo: 'LK-1215',
			massif: 'Ilanz · Tödi & Brigelser Hörner',
			scale: '1 : 25,000',
			summitM: '3,614 m',
			contourM: '20 m',
			lv95Coord: '2 713 600 / 1 186 220',
			glacierPct: '27.9%',
			editionYear: '2025 Rev. B',
			note: 'Limestone cliff-band shading paired with Surselva karst drainage channels and triangulation beacons.',
			ridgePath: 'M 20 86 L 98 64 L 178 26 L 250 38 L 330 48 L 425 64 L 520 80'
		}
	];

	let selectedId = $state<string>(SHEETS[0].id);
	let showGridOverlay = $state<boolean>(true);
	const activeSheet = $derived(SHEETS.find((s) => s.id === selectedId) ?? SHEETS[0]);

	const mapAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.map-block', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.contour-ring', {
					strokeDashoffset: 0,
					duration: 2.6,
					ease: 'power2.inOut',
					stagger: 0.14,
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

<main class="karto-shell" {@attach mapAttachment}>
	<header class="map-bar map-block">
		<div class="brand-lock">
			<span class="swiss-cross" aria-hidden="true">✚</span>
			<div>
				<p class="brand-name">KARTOGRAFIE GRAUBÜNDEN</p>
				<p class="grid-ref">SWISS NATIONAL MAP ARCHIVE · CH1903+ / LV95 DATUM</p>
			</div>
		</div>
		<div class="header-tools">
			<span class="coord-badge">{activeSheet.lv95Coord}</span>
			<button
				type="button"
				class="grid-toggle"
				class:is-on={showGridOverlay}
				aria-pressed={showGridOverlay}
				onclick={() => {
					showGridOverlay = !showGridOverlay;
				}}
			>
				LV95 GRID: {showGridOverlay ? 'ON' : 'OFF'}
			</button>
		</div>
	</header>

	<section class="atlas-grid" aria-labelledby="karto-heading">
		<div class="index-column map-block">
			<div class="title-box">
				<p class="kicker">TOPOGRAPHIC RELIEF SERIES · GRAUBÜNDEN</p>
				<h1 id="karto-heading" class="karto-title">
					Alpine Contours,<br />
					<span class="vermilion">Cut in Carbon.</span>
				</h1>
				<p class="karto-lead">
					Copper-plate relief hachuring and 20-meter contour isolines engraved on rag cartographic
					stock for high-alpine glaciology and federal land-survey triangulation.
				</p>
			</div>

			<div class="sheet-tabs" role="tablist" aria-label="Select Swiss topographic sheet">
				{#each SHEETS as sheet (sheet.id)}
					{const isSelected = $derived(sheet.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="sheet-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = sheet.id;
						}}
					>
						<span class="sb-no">{sheet.sheetNo}</span>
						<span class="sb-name">{sheet.massif}</span>
						<span class="sb-scale">{sheet.scale}</span>
						<span class="sb-elev">{sheet.summitM}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="relief-card map-block" aria-label="Selected topographic contour plate">
			<div class="contour-stage">
				<svg
					class="contour-svg"
					viewBox="0 0 520 310"
					role="img"
					aria-label={`Contour relief plate for ${activeSheet.massif}`}
				>
					{#if showGridOverlay}
						{#each [65, 130, 195, 260, 325, 390, 455] as gx (gx)}
							<line x1={gx} y1="12" x2={gx} y2="298" stroke="currentColor" stroke-opacity="0.1" />
						{/each}
						{#each [60, 120, 180, 240] as gy (gy)}
							<line x1="12" y1={gy} x2="508" y2={gy} stroke="currentColor" stroke-opacity="0.1" />
						{/each}
					{/if}
					<ellipse class="contour-ring" cx="255" cy="158" rx="205" ry="112" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="1050" stroke-dashoffset="110" opacity="0.32" />
					<ellipse class="contour-ring" cx="262" cy="154" rx="164" ry="88" fill="none" stroke="currentColor" stroke-width="1.25" stroke-dasharray="840" stroke-dashoffset="90" opacity="0.48" />
					<ellipse class="contour-ring" cx="268" cy="150" rx="122" ry="66" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="640" stroke-dashoffset="70" opacity="0.65" />
					<ellipse class="contour-ring" cx="274" cy="146" rx="78" ry="42" fill="none" stroke="oklch(0.54 0.22 27)" stroke-width="1.8" stroke-dasharray="420" stroke-dashoffset="50" />
					<ellipse class="contour-ring" cx="278" cy="144" rx="38" ry="20" fill="none" stroke="oklch(0.54 0.22 27)" stroke-width="2" stroke-dasharray="220" stroke-dashoffset="30" />
					<polygon points="280,136 273,149 287,149" fill="oklch(0.54 0.22 27)" />
					<text x="294" y="148" font-family="'JetBrains Mono Variable', monospace" font-size="11" font-weight="700" fill="oklch(0.54 0.22 27)">
						▲ {activeSheet.summitM}
					</text>
					<text x="22" y="28" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="currentColor" opacity="0.6">
						N 1:25K SWISS CONFORMAL CYLINDRICAL PROJECTION
					</text>
				</svg>
				<span class="sheet-pill">{activeSheet.sheetNo} · {activeSheet.scale} · {activeSheet.editionYear}</span>
			</div>

			<div class="relief-body">
				<div class="relief-text">
					<h2 class="massif-title">{activeSheet.massif}</h2>
					<p class="massif-note">{activeSheet.note}</p>
				</div>
				<dl class="elev-grid">
					<div>
						<dt>SUMMIT</dt>
						<dd>{activeSheet.summitM}</dd>
					</div>
					<div>
						<dt>INTERVAL</dt>
						<dd>{activeSheet.contourM}</dd>
					</div>
					<div>
						<dt>GLACIER COVER</dt>
						<dd>{activeSheet.glacierPct}</dd>
					</div>
					<div>
						<dt>EDITION</dt>
						<dd>{activeSheet.editionYear}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="transect-bar map-block" aria-label="Hypsometric ridge cross-section">
		<div class="transect-meta">
			<span class="t-label">HYPSOMETRIC RIDGE TRANSECT</span>
			<span class="t-sub">GLACIER ZONE &gt; 2,800 M · TREELINE 2,150 M · VALLEY FLOOR</span>
		</div>
		<svg class="transect-svg" viewBox="0 0 540 96" role="img" aria-label="Hypsometric elevation transect">
			<line x1="20" y1="30" x2="520" y2="30" stroke="oklch(0.54 0.22 27)" stroke-opacity="0.35" stroke-dasharray="4 4" />
			<line x1="20" y1="62" x2="520" y2="62" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="3 3" />
			<path d={activeSheet.ridgePath} fill="none" stroke="currentColor" stroke-width="2.2" />
			<text x="518" y="25" text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="oklch(0.54 0.22 27)">2,800M SNOWLINE</text>
			<text x="518" y="57" text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="currentColor" opacity="0.6">2,150M TREELINE</text>
		</svg>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.965 0.007 88);
		color: oklch(0.13 0.01 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.karto-shell {
		--paper: oklch(0.965 0.007 88);
		--card: oklch(0.992 0.004 88);
		--ink: oklch(0.13 0.01 260);
		--muted: oklch(0.38 0.012 260);
		--red: oklch(0.54 0.22 27);
		--rule: oklch(0.13 0.01 260 / 0.22);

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

	.map-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 2px solid var(--ink);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.swiss-cross {
		width: 30px;
		height: 30px;
		display: grid;
		place-items: center;
		background: var(--red);
		color: oklch(0.99 0.004 88);
		font-size: 0.95rem;
	}

	.brand-name {
		margin: 0;
		font-size: 0.92rem;
		font-weight: 800;
		letter-spacing: 0.14em;
	}

	.grid-ref {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.header-tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}

	.coord-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-variant-numeric: tabular-nums;
		padding: 0.35rem 0.6rem;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.grid-toggle {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.9rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.grid-toggle.is-on {
		background: var(--ink);
		color: var(--card);
	}

	.atlas-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		flex: 1;
	}

	.index-column {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0 0 0.45rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--red);
	}

	.karto-title {
		margin: 0 0 0.75rem;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 800;
		line-height: 0.96;
		letter-spacing: -0.035em;
	}

	.vermilion {
		color: var(--red);
	}

	.karto-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.sheet-tabs {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.sheet-btn {
		width: 100%;
		min-height: 48px;
		padding: 0.7rem 0.9rem;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 4px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 68px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.sheet-btn:last-child {
		border-bottom: 0;
	}

	.sheet-btn.is-active {
		background: oklch(0.54 0.22 27 / 0.08);
		border-left-color: var(--red);
	}

	.sb-no {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--red);
	}

	.sb-name {
		font-size: 0.9rem;
		font-weight: 700;
	}

	.sb-scale {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.sb-elev {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.relief-card {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.contour-stage {
		position: relative;
		background: var(--paper);
		border-bottom: 1px solid var(--rule);
		padding: 0.75rem;
	}

	.contour-svg {
		width: 100%;
		height: auto;
		display: block;
		color: var(--ink);
	}

	.sheet-pill {
		position: absolute;
		bottom: 0.85rem;
		left: 0.85rem;
		background: var(--ink);
		color: var(--card);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 0.25rem 0.55rem;
	}

	.relief-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.massif-title {
		margin: 0 0 0.35rem;
		font-size: 1.35rem;
		font-weight: 800;
	}

	.massif-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.elev-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.elev-grid div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.elev-grid dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.elev-grid dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.92rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.transect-bar {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.9rem 1.25rem;
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.75rem;
		align-items: center;
	}

	.transect-meta {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.t-label {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.t-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.transect-svg {
		width: 100%;
		height: 82px;
		display: block;
		color: var(--ink);
	}

	@media (min-width: 768px) {
		.sheet-btn {
			grid-template-columns: 74px 1fr 84px 72px;
		}

		.sb-scale {
			display: inline;
		}

		.elev-grid {
			grid-template-columns: repeat(4, 1fr);
		}

		.transect-bar {
			grid-template-columns: 280px 1fr;
		}
	}

	@media (min-width: 1024px) {
		.karto-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.atlas-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			align-items: stretch;
		}
	}
</style>
