<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface BeamClass {
		readonly id: string;
		readonly grade: string;
		readonly spanM: string;
		readonly loadKn: string;
		readonly rebarSpec: string;
		readonly massKgM: string;
		readonly category: 'Bridge' | 'Slab' | 'Column';
		readonly note: string;
	}

	const BEAMS: readonly BeamClass[] = [
		{
			id: 'br-01',
			grade: 'C60/75 PRESTRESSED',
			spanM: '28.5 m',
			loadKn: '1,420 kN',
			rebarSpec: 'B500B · 14×Ø16',
			massKgM: '1,840 kg/m',
			category: 'Bridge',
			note: 'Post-tensioned box girder cast in Dortmund steam-cured steel formwork for autobahn flyovers.'
		},
		{
			id: 'br-02',
			grade: 'C50/60 HOLLOW CORE',
			spanM: '16.0 m',
			loadKn: '680 kN',
			rebarSpec: 'Y1860S7 · 8×Ø12',
			massKgM: '490 kg/m',
			category: 'Slab',
			note: 'Extruded acoustic floor deck with 42% void reduction for long-span logistics bays.'
		},
		{
			id: 'br-03',
			grade: 'C70/85 HIGH-LOAD',
			spanM: '12.4 m',
			loadKn: '3,150 kN',
			rebarSpec: 'B500B · 20×Ø20',
			massKgM: '2,210 kg/m',
			category: 'Column',
			note: 'Spun architectural pier rated for heavy overhead crane-rail axial compression.'
		},
		{
			id: 'br-04',
			grade: 'C55/67 T-GIRDERS',
			spanM: '22.0 m',
			loadKn: '1,090 kN',
			rebarSpec: 'Y1860S7 · 12×Ø15',
			massKgM: '1,320 kg/m',
			category: 'Bridge',
			note: 'Pre-tensioned double-T viaduct beam with integral stainless elastomeric bearing seats.'
		},
		{
			id: 'br-05',
			grade: 'C45/55 THERMAL SLAB',
			spanM: '11.2 m',
			loadKn: '510 kN',
			rebarSpec: 'B500B · 10×Ø10',
			massKgM: '420 kg/m',
			category: 'Slab',
			note: 'Hydronic-embedded industrial roof slab with basalt-fiber thermal break connectors.'
		},
		{
			id: 'br-06',
			grade: 'C80/95 CORBEL PIER',
			spanM: '14.8 m',
			loadKn: '3,840 kN',
			rebarSpec: 'B500B · 24×Ø25',
			massKgM: '2,650 kg/m',
			category: 'Column',
			note: 'Ultra-high-strength silica-fume column with twin shear corbels for turbine hall cranes.'
		}
	];

	type CatFilter = 'All' | BeamClass['category'];
	const FILTERS: readonly CatFilter[] = ['All', 'Bridge', 'Slab', 'Column'];

	let activeFilter = $state<CatFilter>('All');
	let selectedId = $state<string>(BEAMS[0].id);

	const visibleBeams = $derived(
		activeFilter === 'All' ? BEAMS : BEAMS.filter((b) => b.category === activeFilter)
	);
	const activeBeam = $derived(BEAMS.find((b) => b.id === selectedId) ?? BEAMS[0]);

	const ruhrAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.ruhr-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power4.out'
				});

				gsap.to('.stress-bar', {
					scaleX: 0.9,
					duration: 2.2,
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

<main class="ruhr-shell" {@attach ruhrAttachment}>
	<header class="plant-bar ruhr-block">
		<div>
			<p class="brand-name">BETONWERK RUHR</p>
			<p class="plant-loc">DORTMUND · PRECAST STRUCTURAL CONCRETE &amp; PRESTRESSED FORMWORK</p>
		</div>
		<span class="din-tag">DIN EN 206 · STEAM KILN 04 · 62 °C</span>
	</header>

	<section class="beam-fold" aria-labelledby="ruhr-heading">
		<div class="hero-pane ruhr-block">
			<div>
				<p class="kicker">DORTMUND PRECAST PLANT · STRUCTURAL LOAD LEDGER</p>
				<h1 id="ruhr-heading" class="ruhr-title">
					PRECAST<br />
					<span class="lime-mark">C70 STEEL-CORE.</span>
				</h1>
				<p class="ruhr-copy">
					High-strength prestressed girders, extruded hollow-core decks, and silica-fume turbine
					columns cast in precision heated steel beds across the Ruhr industrial corridor.
				</p>
			</div>

			<div class="filter-strip" role="tablist" aria-label="Filter structural elements">
				{#each FILTERS as filter (filter)}
					<button
						type="button"
						role="tab"
						class="f-btn"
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

		<aside class="section-card ruhr-block" aria-label="Selected beam stress specification">
			<div class="card-head">
				<span class="cat-badge">{activeBeam.category}</span>
				<span class="rebar-tag">{activeBeam.rebarSpec}</span>
			</div>

			<div class="cross-section-row">
				<svg class="section-svg" viewBox="0 0 180 120" role="img" aria-label={`Cross section of ${activeBeam.grade}`}>
					<rect x="20" y="14" width="140" height="24" fill="oklch(0.11 0.005 260 / 0.12)" stroke="currentColor" stroke-width="2" />
					<rect x="64" y="38" width="52" height="44" fill="oklch(0.11 0.005 260 / 0.12)" stroke="currentColor" stroke-width="2" />
					<rect x="34" y="82" width="112" height="24" fill="oklch(0.11 0.005 260 / 0.12)" stroke="currentColor" stroke-width="2" />
					{#each [48, 66, 84, 102, 120, 132] as rx (rx)}
						<circle cx={rx} cy="94" r="3.5" fill="oklch(0.11 0.005 260)" />
					{/each}
				</svg>
				<div>
					<h2 class="beam-grade">{activeBeam.grade}</h2>
					<p class="beam-note">{activeBeam.note}</p>
				</div>
			</div>

			<div class="stress-rail" aria-hidden="true">
				<div class="stress-bar"></div>
			</div>

			<dl class="beam-metrics">
				<div>
					<dt>CLEAR SPAN</dt>
					<dd>{activeBeam.spanM}</dd>
				</div>
				<div>
					<dt>ULTIMATE LOAD</dt>
					<dd>{activeBeam.loadKn}</dd>
				</div>
				<div>
					<dt>LINEAR MASS</dt>
					<dd>{activeBeam.massKgM}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<section class="catalog-list ruhr-block" aria-labelledby="beams-heading">
		<div class="cat-head">
			<h2 id="beams-heading" class="list-label">PRECAST ELEMENT MATRIX ({visibleBeams.length} PROFILES)</h2>
			<span class="cat-sub">W/C RATIO 0.34 · 28-DAY CUBE TEST VERIFIED</span>
		</div>
		<div class="beam-grid">
			{#each visibleBeams as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					class="beam-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="bt-top">
						<span class="bt-cat">{item.category}</span>
						<span class="bt-load">{item.loadKn}</span>
					</span>
					<strong class="bt-grade">{item.grade}</strong>
					<span class="bt-meta">{item.spanM} · {item.rebarSpec}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.9 0.008 94);
		color: oklch(0.11 0.005 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.ruhr-shell {
		--bg: oklch(0.9 0.008 94);
		--card: oklch(0.96 0.006 94);
		--ink: oklch(0.11 0.005 260);
		--lime: oklch(0.84 0.22 118);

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

	.din-tag {
		background: var(--ink);
		color: var(--lime);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.35rem 0.65rem;
	}

	.beam-fold {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.hero-pane {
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
		letter-spacing: 0.08em;
	}

	.ruhr-title {
		margin: 0 0 0.8rem;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(2.15rem, 4vw, 3.6rem);
		font-weight: 800;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.lime-mark {
		display: inline-block;
		background: var(--ink);
		color: var(--lime);
		padding: 0.06em 0.18em;
	}

	.ruhr-copy {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.55;
		opacity: 0.82;
	}

	.filter-strip {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.f-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 1rem;
		border: 2px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		cursor: pointer;
	}

	.f-btn.is-active {
		background: var(--ink);
		color: var(--lime);
	}

	.section-card {
		background: var(--card);
		border: 2px solid var(--ink);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.95rem;
	}

	.card-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.cat-badge {
		background: var(--ink);
		color: var(--lime);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.25rem 0.55rem;
	}

	.rebar-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
	}

	.cross-section-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
		align-items: center;
	}

	.section-svg {
		width: 165px;
		height: 110px;
		display: block;
		color: var(--ink);
	}

	.beam-grade {
		margin: 0 0 0.35rem;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 1.2rem;
		font-weight: 800;
	}

	.beam-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		opacity: 0.8;
	}

	.stress-rail {
		height: 10px;
		border: 2px solid var(--ink);
		background: var(--bg);
	}

	.stress-bar {
		height: 100%;
		width: 78%;
		background: var(--lime);
		transform-origin: left center;
	}

	.beam-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 2px solid var(--ink);
		border-left: 2px solid var(--ink);
	}

	.beam-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 2px solid var(--ink);
		border-bottom: 2px solid var(--ink);
	}

	.beam-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		opacity: 0.7;
	}

	.beam-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.92rem;
		font-weight: 700;
	}

	.catalog-list {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.cat-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		align-items: baseline;
	}

	.list-label {
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.82rem;
		font-weight: 800;
	}

	.cat-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		opacity: 0.72;
	}

	.beam-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.beam-tile {
		text-align: left;
		padding: 0.85rem 1rem;
		background: var(--card);
		border: 2px solid var(--ink);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.28rem;
		cursor: pointer;
	}

	.beam-tile.is-selected {
		background: var(--ink);
		color: var(--card);
	}

	.bt-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-weight: 700;
	}

	.beam-tile.is-selected .bt-load {
		color: var(--lime);
	}

	.bt-grade {
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 800;
	}

	.bt-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		opacity: 0.78;
	}

	@media (min-width: 768px) {
		.cross-section-row {
			grid-template-columns: 165px 1fr;
		}

		.beam-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.ruhr-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.beam-fold {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			align-items: stretch;
		}

		.beam-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
