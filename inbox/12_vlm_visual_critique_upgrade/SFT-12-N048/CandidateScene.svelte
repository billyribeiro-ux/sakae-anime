<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type PurityGrade = 'PRISTINE' | 'SENSITIVE' | 'STRESSED';

	interface FieldStation {
		readonly id: string;
		readonly stationId: string;
		readonly species: string;
		readonly so2Ug: string;
		readonly so2Val: number;
		readonly grade: PurityGrade;
		readonly region: string;
		readonly elevationM: string;
		readonly elevNum: number;
		readonly note: string;
	}

	const STATIONS: readonly FieldStation[] = [
		{
			id: 'li-01',
			stationId: 'OSL-N02',
			species: 'Usnea longissima',
			so2Ug: '1.4 µg/m³',
			so2Val: 1.4,
			grade: 'PRISTINE',
			region: 'Nordmarka Spruce Canopy',
			elevationM: '465 m',
			elevNum: 465,
			note: 'Long pendulous thalli thriving along old-growth Picea abies; zero sulfur dioxide necrosis observed.'
		},
		{
			id: 'li-02',
			stationId: 'OSL-W08',
			species: 'Lobaria pulmonaria',
			so2Ug: '6.8 µg/m³',
			so2Val: 6.8,
			grade: 'SENSITIVE',
			region: 'Bærum Oak Ridge',
			elevationM: '240 m',
			elevNum: 240,
			note: 'Moderate nitrogen deposition detected along western valley wind corridor; apothecia stable.'
		},
		{
			id: 'li-03',
			stationId: 'OSL-S14',
			species: 'Xanthoria parietina',
			so2Ug: '18.2 µg/m³',
			so2Val: 18.2,
			grade: 'STRESSED',
			region: 'Harbor Industrial Rim',
			elevationM: '14 m',
			elevNum: 14,
			note: 'Nitrophytic crustose dominance confirms elevated maritime diesel and urban particulate load.'
		},
		{
			id: 'li-04',
			stationId: 'OSL-N09',
			species: 'Bryoria fuscescens',
			so2Ug: '2.1 µg/m³',
			so2Val: 2.1,
			grade: 'PRISTINE',
			region: 'Maridalsvannet Watershed',
			elevationM: '310 m',
			elevNum: 310,
			note: 'Dense dark hair-lichen filaments indicate drinking-water basin airshed remains unpolluted.'
		},
		{
			id: 'li-05',
			stationId: 'OSL-E04',
			species: 'Hypogymnia physodes',
			so2Ug: '9.4 µg/m³',
			so2Val: 9.4,
			grade: 'SENSITIVE',
			region: 'Østmarka Pine Escarpment',
			elevationM: '285 m',
			elevNum: 285,
			note: 'Foliose rosettes showing slight lobe bleaching on windward birch bark facing ring road.'
		},
		{
			id: 'li-06',
			stationId: 'OSL-C01',
			species: 'Parmelia sulcata',
			so2Ug: '12.6 µg/m³',
			so2Val: 12.6,
			grade: 'STRESSED',
			region: 'Akerselva Lower Corridor',
			elevationM: '42 m',
			elevNum: 42,
			note: 'Tolerant sorediate shield lichen expanding across ash trunks; quarterly heavy-metal assay logged.'
		}
	];

	let selectedId = $state<string>(STATIONS[0].id);
	let alertMode = $state<'STANDARD' | 'STRICT 5µG'>('STANDARD');

	const activeStation = $derived(STATIONS.find((s) => s.id === selectedId) ?? STATIONS[0]);
	const thresholdUg = $derived(alertMode === 'STRICT 5µG' ? 5 : 10);

	const lichenAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.lichen-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power2.out'
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="oslo-shell" {@attach lichenAttachment}>
	<header class="atlas-bar lichen-block">
		<div class="brand-lock">
			<span class="lichen-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">LICHEN INDEX OSLO</p>
				<p class="brand-sub">SUBARCTIC BIO-INDICATOR AIR-PURITY &amp; SO₂ FIELD ATLAS</p>
			</div>
		</div>

		<div class="thresh-bar" role="group" aria-label="Air quality alert threshold">
			<button
				type="button"
				class="th-btn"
				class:is-active={alertMode === 'STANDARD'}
				aria-pressed={alertMode === 'STANDARD'}
				onclick={() => {
					alertMode = 'STANDARD';
				}}
			>
				STANDARD 10µG
			</button>
			<button
				type="button"
				class="th-btn is-strict"
				class:is-active={alertMode === 'STRICT 5µG'}
				aria-pressed={alertMode === 'STRICT 5µG'}
				onclick={() => {
					alertMode = 'STRICT 5µG';
				}}
			>
				STRICT 5µG
			</button>
		</div>
	</header>

	<section class="transect-hero lichen-block" aria-labelledby="oslo-heading">
		<article class="species-monograph">
			<div class="card-top">
				<span class="st-badge">{activeStation.stationId} · ELEV {activeStation.elevationM}</span>
				<span class="grade-pill" data-grade={activeStation.grade}>{activeStation.grade}</span>
			</div>

			<div>
				<p class="pane-kicker">OSLOFJORD BOREAL TRANSECT · AUTUMN SURVEY</p>
				<h1 id="oslo-heading" class="sp-heading"><em>{activeStation.species}</em></h1>
				<p class="sp-region">{activeStation.region}</p>
			</div>

			<p class="sp-note">{activeStation.note}</p>

			<dl class="air-metrics">
				<div>
					<dt>SO₂ LEVEL</dt>
					<dd>{activeStation.so2Ug}</dd>
				</div>
				<div>
					<dt>THRESHOLD</dt>
					<dd>{alertMode}</dd>
				</div>
				<div>
					<dt>COMPLIANCE</dt>
					<dd>{activeStation.so2Val <= thresholdUg ? 'WITHIN LIMIT' : 'EXCEEDS LIMIT'}</dd>
				</div>
			</dl>
		</article>

		<div class="transect-chart-card">
			<div class="sc-head">
				<span>SO₂ TRANSECT CONCENTRATION (µG/M³) vs. ELEVATION PROFILE</span>
				<span>ACTIVE LIMIT {thresholdUg} µG/M³</span>
			</div>

			<svg class="bar-svg" viewBox="0 0 540 200" role="img" aria-label="SO2 concentration and elevation across Oslo monitoring stations">
				<line x1="26" y1="168" x2="514" y2="168" stroke="currentColor" stroke-opacity="0.2" />
				<line
					x1="26"
					y1={168 - thresholdUg * 7.2}
					x2="514"
					y2={168 - thresholdUg * 7.2}
					stroke="oklch(0.54 0.14 35)"
					stroke-width="1.6"
					stroke-dasharray="5 4"
				/>
				<text x="512" y={162 - thresholdUg * 7.2} text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="oklch(0.5 0.14 35)">
					LIMIT {thresholdUg} µG
				</text>

				{#each STATIONS as s, i (s.id)}
					{const cx = 64 + i * 82}
					{const barH = Math.max(8, s.so2Val * 7.2)}
					<rect
						x={cx - 20}
						y={168 - barH}
						width="40"
						height={barH}
						fill={s.id === selectedId ? 'oklch(0.4 0.11 148)' : 'oklch(0.19 0.022 148 / 0.22)'}
					/>
					<text x={cx} y={162 - barH} text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="9" font-weight="700" fill="currentColor">
						{s.so2Val}
					</text>
					<text x={cx} y="185" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="currentColor">
						{s.stationId}
					</text>
					<text x={cx} y="196" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="8" fill="currentColor" opacity="0.6">
						{s.elevationM}
					</text>
				{/each}
			</svg>

			<div class="boreal-meta">
				<span>WIND: NNW 3.4 M/S · NORDMARKA</span>
				<span>MEAN BARK PH: 5.4</span>
				<span>PROTOCOL: EN 16413</span>
			</div>
		</div>
	</section>

	<section class="plot-grid-section lichen-block" aria-label="Boreal monitoring plots">
		<div class="pg-head">
			<span>BIO-INDICATOR FIELD PLOTS (6 MONITORING STATIONS)</span>
			<span>CLICK ANY STATION TO INSPECT THALLUS &amp; SO₂ LOAD</span>
		</div>
		<div class="station-grid">
			{#each STATIONS as st (st.id)}
				{const isSelected = $derived(st.id === selectedId)}
				<button
					type="button"
					class="station-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = st.id;
					}}
				>
					<span class="st-top">
						<span class="s-id">{st.stationId}</span>
						<span class="grade-pill" data-grade={st.grade}>{st.grade}</span>
					</span>
					<strong class="s-sp"><em>{st.species}</em></strong>
					<span class="s-reg">{st.region}</span>
					<span class="st-foot">
						<span>{st.so2Ug}</span>
						<span>ELEV {st.elevationM}</span>
					</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.94 0.012 115);
		color: oklch(0.19 0.022 148);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.oslo-shell {
		--bg: oklch(0.94 0.012 115);
		--card: oklch(0.975 0.008 115);
		--ink: oklch(0.19 0.022 148);
		--muted: oklch(0.42 0.022 148);
		--moss: oklch(0.4 0.11 148);
		--rule: oklch(0.19 0.022 148 / 0.18);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--bg);
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.atlas-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.9rem 1.15rem;
		background: var(--card);
		border: 1px solid var(--rule);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.lichen-dot {
		width: 14px;
		height: 14px;
		border-radius: 999px;
		background: var(--moss);
	}

	.brand-name {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.brand-sub {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.thresh-bar {
		display: flex;
		gap: 0.45rem;
	}

	.th-btn {
		min-height: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.th-btn.is-active {
		background: var(--moss);
		color: oklch(0.98 0.008 115);
		border-color: var(--moss);
	}

	.th-btn.is-strict.is-active {
		background: oklch(0.46 0.15 35);
		border-color: oklch(0.46 0.15 35);
	}

	.transect-hero {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.15rem;
	}

	.species-monograph,
	.transect-chart-card {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	.st-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		color: var(--moss);
	}

	.grade-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		font-weight: 700;
		padding: 0.2rem 0.48rem;
		border: 1px solid var(--rule);
	}

	.grade-pill[data-grade='PRISTINE'] {
		border-color: var(--moss);
		color: var(--moss);
	}

	.grade-pill[data-grade='SENSITIVE'] {
		border-color: oklch(0.52 0.14 68);
		color: oklch(0.46 0.14 68);
	}

	.grade-pill[data-grade='STRESSED'] {
		border-color: oklch(0.52 0.18 28);
		color: oklch(0.48 0.18 28);
	}

	.pane-kicker {
		margin: 0 0 0.25rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--moss);
	}

	.sp-heading {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(1.75rem, 3vw, 2.5rem);
		font-weight: 600;
		line-height: 1.05;
	}

	.sp-region {
		margin: 0.3rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		color: var(--moss);
	}

	.sp-note {
		margin: 0;
		font-size: 0.94rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.air-metrics {
		margin: auto 0 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.air-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.air-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.air-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
		font-weight: 700;
	}

	.sc-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.bar-svg {
		width: 100%;
		flex: 1;
		min-height: 195px;
		display: block;
		color: var(--ink);
	}

	.boreal-meta {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		padding-top: 0.65rem;
		border-top: 1px solid var(--rule);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.plot-grid-section {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		flex: 1;
	}

	.pg-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.station-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.75rem;
	}

	.station-tile {
		width: 100%;
		min-height: 108px;
		padding: 0.85rem 1rem;
		border: 1px solid var(--rule);
		background: var(--card);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.28rem;
		text-align: left;
		cursor: pointer;
	}

	.station-tile.is-selected {
		border-color: var(--moss);
		background: oklch(0.4 0.11 148 / 0.1);
		box-shadow: inset 4px 0 0 var(--moss);
	}

	.st-top,
	.st-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.st-foot {
		margin-top: auto;
		padding-top: 0.3rem;
		color: var(--muted);
		font-weight: 700;
	}

	.s-id {
		color: var(--moss);
		font-weight: 700;
	}

	.s-sp {
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.02rem;
	}

	.s-reg {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.station-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.oslo-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.transect-hero {
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.35fr);
			align-items: stretch;
		}

		.station-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
