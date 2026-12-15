<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type LineStatus = 'ON TIME' | 'DELAY +4M' | 'HOLD';

	interface ElevationStop {
		readonly name: string;
		readonly meters: number;
		readonly x: number;
		readonly y: number;
	}

	interface CorridorService {
		readonly id: string;
		readonly trainNo: string;
		readonly corridor: string;
		readonly departure: string;
		readonly arrival: string;
		readonly elevationM: string;
		readonly maxGrade: string;
		readonly consist: string;
		readonly status: LineStatus;
		readonly platform: string;
		readonly windKmh: string;
		readonly note: string;
		readonly stops: readonly ElevationStop[];
	}

	const SERVICES: readonly CorridorService[] = [
		{
			id: 'vb-01',
			trainNo: 'IR-38',
			corridor: 'Chur → St. Moritz (Albula)',
			departure: '08:58',
			arrival: '10:58',
			elevationM: '1,815 m',
			maxGrade: '35 ‰',
			consist: 'Alvra AGZ · 6 Cars',
			status: 'ON TIME',
			platform: 'GL 04',
			windKmh: '18 km/h NW',
			note: 'Snow-clearance lead locomotive cleared Bergün spiral tunnels at 08:41; Albula summit portal clear.',
			stops: [
				{ name: 'Chur', meters: 585, x: 36, y: 152 },
				{ name: 'Thusis', meters: 697, x: 118, y: 140 },
				{ name: 'Filisur', meters: 1080, x: 204, y: 106 },
				{ name: 'Bergün', meters: 1372, x: 288, y: 78 },
				{ name: 'Preda', meters: 1789, x: 374, y: 38 },
				{ name: 'St. Moritz', meters: 1775, x: 464, y: 42 }
			]
		},
		{
			id: 'vb-02',
			trainNo: 'RE-12',
			corridor: 'St. Moritz → Tirano (Bernina)',
			departure: '09:14',
			arrival: '11:32',
			elevationM: '2,253 m',
			maxGrade: '70 ‰',
			consist: 'Allegra ABe 8/12',
			status: 'DELAY +4M',
			platform: 'GL 02',
			windKmh: '44 km/h N',
			note: 'Crosswind advisory at Ospizio Bernina pass; pantograph ice-scraper active on southern descent.',
			stops: [
				{ name: 'St. Moritz', meters: 1775, x: 36, y: 66 },
				{ name: 'Pontresina', meters: 1774, x: 118, y: 68 },
				{ name: 'Ospizio', meters: 2253, x: 224, y: 26 },
				{ name: 'Alp Grüm', meters: 2091, x: 312, y: 44 },
				{ name: 'Poschiavo', meters: 1014, x: 392, y: 122 },
				{ name: 'Tirano', meters: 429, x: 464, y: 158 }
			]
		},
		{
			id: 'vb-03',
			trainNo: 'IC-03',
			corridor: 'Zürich HB → Chur Express',
			departure: '09:37',
			arrival: '10:52',
			elevationM: '595 m',
			maxGrade: '12 ‰',
			consist: 'IC2000 Double-Deck',
			status: 'ON TIME',
			platform: 'GL 07',
			windKmh: '11 km/h W',
			note: 'Double-deck consist verified at Sargans junction; regenerative braking telemetry nominal.',
			stops: [
				{ name: 'Zürich HB', meters: 408, x: 36, y: 146 },
				{ name: 'Ziegelbrücke', meters: 425, x: 146, y: 142 },
				{ name: 'Walenstadt', meters: 427, x: 248, y: 140 },
				{ name: 'Sargans', meters: 482, x: 356, y: 132 },
				{ name: 'Chur', meters: 585, x: 464, y: 118 }
			]
		},
		{
			id: 'vb-04',
			trainNo: 'PE-09',
			corridor: 'Disentis → Andermatt (Oberalp)',
			departure: '10:02',
			arrival: '11:10',
			elevationM: '2,044 m',
			maxGrade: '110 ‰',
			consist: 'MGB Rack Orion',
			status: 'HOLD',
			platform: 'GL 01',
			windKmh: '52 km/h NE',
			note: 'Avalanche gallery inspection underway above Sedrun; rack-pinion dispatch hold pending green aspect.',
			stops: [
				{ name: 'Disentis', meters: 1130, x: 36, y: 114 },
				{ name: 'Sedrun', meters: 1441, x: 148, y: 88 },
				{ name: 'Oberalppass', meters: 2044, x: 274, y: 30 },
				{ name: 'Nätschen', meters: 1842, x: 374, y: 52 },
				{ name: 'Andermatt', meters: 1436, x: 464, y: 88 }
			]
		},
		{
			id: 'vb-05',
			trainNo: 'RE-24',
			corridor: 'Landquart → Davos Platz',
			departure: '10:19',
			arrival: '11:25',
			elevationM: '1,631 m',
			maxGrade: '45 ‰',
			consist: 'Capricorn RTZ · 4 Cars',
			status: 'ON TIME',
			platform: 'GL 05',
			windKmh: '16 km/h NW',
			note: 'Prättigau valley track dry; Klosters Cavadürli passing loop synchronized for opposing freight.',
			stops: [
				{ name: 'Landquart', meters: 523, x: 36, y: 152 },
				{ name: 'Schiers', meters: 654, x: 144, y: 138 },
				{ name: 'Klosters', meters: 1191, x: 266, y: 92 },
				{ name: 'Wolfgang', meters: 1631, x: 372, y: 46 },
				{ name: 'Davos', meters: 1540, x: 464, y: 56 }
			]
		},
		{
			id: 'vb-06',
			trainNo: 'RE-07',
			corridor: 'Scuol-Tarasp → Pontresina',
			departure: '10:41',
			arrival: '11:58',
			elevationM: '1,774 m',
			maxGrade: '28 ‰',
			consist: 'Capricorn RTZ · 4 Cars',
			status: 'ON TIME',
			platform: 'GL 03',
			windKmh: '14 km/h E',
			note: 'Lower Engadin single-track signal blocks green through Zernez and Samedan transfer.',
			stops: [
				{ name: 'Scuol', meters: 1286, x: 36, y: 104 },
				{ name: 'Susch', meters: 1438, x: 148, y: 90 },
				{ name: 'Zernez', meters: 1471, x: 256, y: 86 },
				{ name: 'Samedan', meters: 1705, x: 366, y: 64 },
				{ name: 'Pontresina', meters: 1774, x: 464, y: 56 }
			]
		}
	];

	let selectedId = $state<string>(SERVICES[0].id);
	let dispatchOverride = $state<'AUTO' | 'HOLD ALL'>('AUTO');

	const activeService = $derived(SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0]);

	const profilePolyline = $derived(
		activeService.stops.map((pt) => `${pt.x},${pt.y}`).join(' ')
	);

	const profileArea = $derived(
		`36,174 ${activeService.stops.map((pt) => `${pt.x},${pt.y}`).join(' ')} 464,174`
	);

	const onTimeCount = $derived(SERVICES.filter((s) => s.status === 'ON TIME').length);

	const boardAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.rail-block', {
					y: 14,
					opacity: 0,
					duration: 0.65,
					stagger: 0.06,
					ease: 'power3.out'
				});

				gsap.to('.clock-hand', {
					rotate: 360,
					transformOrigin: '50% 50%',
					duration: 12,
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

<main class="rail-shell" {@attach boardAttachment}>
	<header class="dispatch-bar rail-block">
		<div class="rail-brand">
			<svg class="sbb-clock" viewBox="0 0 36 36" aria-hidden="true">
				<circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" stroke-width="2" />
				<line x1="18" y1="18" x2="18" y2="8" stroke="currentColor" stroke-width="2.2" />
				<line x1="18" y1="18" x2="26" y2="18" stroke="currentColor" stroke-width="1.8" />
				<g class="clock-hand">
					<line x1="18" y1="18" x2="18" y2="6" stroke="oklch(0.55 0.22 27)" stroke-width="1.5" />
					<circle cx="18" cy="7" r="2.2" fill="oklch(0.55 0.22 27)" />
				</g>
			</svg>
			<div>
				<p class="publisher">VERLAG BERNINA</p>
				<p class="edition">GRAUBÜNDEN ALPINE RAIL DISPATCH · METER-GAUGE NETWORK</p>
			</div>
		</div>

		<div class="bar-right">
			<div class="network-pill">
				<span class="pill-k">PUNCTUALITY</span>
				<strong class="pill-v">{onTimeCount} / {SERVICES.length} NOMINAL</strong>
			</div>
			<div class="override-controls" role="group" aria-label="Corridor dispatch mode">
				<button
					type="button"
					class="mode-btn"
					class:is-active={dispatchOverride === 'AUTO'}
					aria-pressed={dispatchOverride === 'AUTO'}
					onclick={() => {
						dispatchOverride = 'AUTO';
					}}
				>
					AUTO DISPATCH
				</button>
				<button
					type="button"
					class="mode-btn is-danger"
					class:is-active={dispatchOverride === 'HOLD ALL'}
					aria-pressed={dispatchOverride === 'HOLD ALL'}
					onclick={() => {
						dispatchOverride = 'HOLD ALL';
					}}
				>
					HOLD ALL
				</button>
			</div>
		</div>
	</header>

	<section class="timetable-grid" aria-labelledby="bernina-heading">
		<div class="schedule-pane rail-block">
			<div class="pane-head">
				<div>
					<p class="pane-kicker">CANTON GRAUBÜNDEN · CENTRAL SIGNALING DESK</p>
					<h1 id="bernina-heading" class="pane-title">ALPINE DEPARTURE LEDGER</h1>
				</div>
				<span class="pane-sub">CET 08:54 · WINTER SCHEDULE</span>
			</div>

			<div class="col-header" aria-hidden="true">
				<span>TRAIN</span>
				<span>CORRIDOR &amp; PASS</span>
				<span>DEP / ARR</span>
				<span>GL</span>
				<span>STATUS</span>
			</div>

			<div class="service-list" role="list">
				{#each SERVICES as svc (svc.id)}
					{const isSelected = $derived(svc.id === selectedId)}
					<button
						type="button"
						class="service-row"
						class:is-selected={isSelected}
						aria-pressed={isSelected}
						onclick={() => {
							selectedId = svc.id;
						}}
					>
						<span class="s-code">{svc.trainNo}</span>
						<span class="s-route">
							<strong>{svc.corridor}</strong>
							<span class="s-consist">{svc.consist} · Summit {svc.elevationM}</span>
						</span>
						<span class="s-time">{svc.departure} → {svc.arrival}</span>
						<span class="s-plat">{svc.platform}</span>
						<span class="s-status" data-status={dispatchOverride === 'HOLD ALL' ? 'HOLD' : svc.status}>
							{dispatchOverride === 'HOLD ALL' ? 'HOLD' : svc.status}
						</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="corridor-card rail-block" aria-label="Selected train corridor elevation and telemetry">
			<div class="card-top">
				<span class="train-badge">{activeService.trainNo}</span>
				<span class="platform-tag">{activeService.platform} · {activeService.consist}</span>
			</div>
			<h2 class="corridor-name">{activeService.corridor}</h2>
			<p class="corridor-note">{activeService.note}</p>

			<div class="elevation-box">
				<div class="elev-head">
					<span>LONGITUDINAL ELEVATION PROFILE</span>
					<span>MAX GRADE {activeService.maxGrade}</span>
				</div>
				<svg
					class="elev-svg"
					viewBox="0 0 500 194"
					role="img"
					aria-label={`Elevation profile for ${activeService.corridor}`}
				>
					<line x1="24" y1="40" x2="476" y2="40" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 4" />
					<line x1="24" y1="90" x2="476" y2="90" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 4" />
					<line x1="24" y1="140" x2="476" y2="140" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 4" />
					<line x1="24" y1="174" x2="476" y2="174" stroke="currentColor" stroke-opacity="0.3" />
					<polygon points={profileArea} fill="oklch(0.55 0.22 27 / 0.12)" />
					<polyline
						points={profilePolyline}
						fill="none"
						stroke="oklch(0.55 0.22 27)"
						stroke-width="2.4"
					/>
					{#each activeService.stops as stop (stop.name)}
						<circle cx={stop.x} cy={stop.y} r="4" fill="oklch(0.99 0.004 88)" stroke="oklch(0.14 0.01 260)" stroke-width="2" />
						<text x={stop.x} y={stop.y - 10} text-anchor="middle" font-size="9" font-family="'JetBrains Mono Variable', monospace" fill="currentColor">
							{stop.meters}m
						</text>
						<text x={stop.x} y="188" text-anchor="middle" font-size="9.5" font-family="'Archivo Variable', sans-serif" font-weight="600" fill="currentColor">
							{stop.name}
						</text>
					{/each}
				</svg>
			</div>

			<dl class="route-metrics">
				<div class="rm-cell">
					<dt>DEPARTURE</dt>
					<dd>{activeService.departure}</dd>
				</div>
				<div class="rm-cell">
					<dt>SUMMIT PASS</dt>
					<dd>{activeService.elevationM}</dd>
				</div>
				<div class="rm-cell">
					<dt>CROSSWIND</dt>
					<dd>{activeService.windKmh}</dd>
				</div>
				<div class="rm-cell">
					<dt>SIGNAL STATE</dt>
					<dd class="is-red">{dispatchOverride === 'HOLD ALL' ? 'HOLD ALL' : activeService.status}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<footer class="corridor-strip rail-block" aria-label="Alpine pass weather and rail telemetry">
		<div class="strip-cell">
			<span class="strip-k">ALBULA TUNNEL PORTAL</span>
			<strong class="strip-v">−4.2 °C · RAIL DRY</strong>
		</div>
		<div class="strip-cell">
			<span class="strip-k">OSPIZIO BERNINA PASS</span>
			<strong class="strip-v">−9.8 °C · BLOWING SNOW</strong>
		</div>
		<div class="strip-cell">
			<span class="strip-k">OBERALP RACK SECTOR</span>
			<strong class="strip-v">−7.1 °C · GALLERY CHECK</strong>
		</div>
		<div class="strip-cell">
			<span class="strip-k">TRACTION GRID 11 KV</span>
			<strong class="strip-v">16.7 HZ · 99.8% NOMINAL</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.96 0.006 88);
		color: oklch(0.14 0.01 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.rail-shell {
		--paper: oklch(0.96 0.006 88);
		--card: oklch(0.99 0.004 88);
		--ink: oklch(0.14 0.01 260);
		--muted: oklch(0.4 0.012 260);
		--red: oklch(0.55 0.22 27);
		--amber: oklch(0.6 0.16 68);
		--green: oklch(0.46 0.15 152);
		--rule: oklch(0.14 0.01 260 / 0.2);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--paper);
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.dispatch-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1.25rem;
		background: var(--card);
		border: 1px solid var(--rule);
		border-top: 3px solid var(--red);
	}

	.rail-brand {
		display: flex;
		align-items: center;
		gap: 0.9rem;
	}

	.sbb-clock {
		width: 38px;
		height: 38px;
		flex-shrink: 0;
		color: var(--ink);
	}

	.publisher {
		margin: 0;
		font-size: 0.95rem;
		font-weight: 800;
		letter-spacing: 0.14em;
	}

	.edition {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.bar-right {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.network-pill {
		display: flex;
		flex-direction: column;
		padding-right: 1rem;
		border-right: 1px solid var(--rule);
	}

	.pill-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.pill-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.85rem;
		font-variant-numeric: tabular-nums;
	}

	.override-controls {
		display: flex;
		gap: 0.5rem;
	}

	.mode-btn {
		min-height: 44px;
		padding: 0 1rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.mode-btn.is-active {
		background: var(--ink);
		color: var(--card);
	}

	.mode-btn.is-danger.is-active {
		background: var(--red);
		border-color: var(--red);
		color: oklch(0.99 0.004 88);
	}

	.timetable-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		flex: 1;
	}

	.schedule-pane {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.pane-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 1.1rem 1.25rem;
		border-bottom: 1px solid var(--rule);
	}

	.pane-kicker {
		margin: 0 0 0.25rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--red);
		font-weight: 700;
	}

	.pane-title {
		margin: 0;
		font-size: clamp(1.35rem, 2.2vw, 1.85rem);
		font-weight: 800;
		letter-spacing: -0.02em;
		line-height: 1.05;
	}

	.pane-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.col-header {
		display: none;
	}

	.service-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.service-row {
		width: 100%;
		text-align: left;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 4px solid transparent;
		background: transparent;
		color: var(--ink);
		padding: 0.95rem 1.25rem;
		display: grid;
		grid-template-columns: 64px 1fr;
		gap: 0.4rem 0.75rem;
		align-items: center;
		cursor: pointer;
		transition: background 140ms ease;
	}

	.service-row:last-child {
		border-bottom: 0;
	}

	.service-row:hover {
		background: oklch(0.95 0.008 88);
	}

	.service-row.is-selected {
		background: oklch(0.55 0.22 27 / 0.08);
		border-left-color: var(--red);
	}

	.s-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--red);
	}

	.s-route {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.s-route strong {
		font-size: 0.98rem;
		font-weight: 700;
	}

	.s-consist {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.s-time,
	.s-plat {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		font-variant-numeric: tabular-nums;
		color: var(--muted);
	}

	.s-status {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.24rem 0.5rem;
		border: 1px solid currentColor;
		justify-self: start;
	}

	.s-status[data-status='ON TIME'] {
		color: var(--green);
	}

	.s-status[data-status='DELAY +4M'] {
		color: var(--amber);
	}

	.s-status[data-status='HOLD'] {
		color: var(--red);
	}

	.corridor-card {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.train-badge {
		background: var(--ink);
		color: var(--card);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
		font-weight: 700;
		padding: 0.3rem 0.65rem;
	}

	.platform-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.corridor-name {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 800;
		letter-spacing: -0.02em;
	}

	.corridor-note {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.elevation-box {
		border: 1px solid var(--rule);
		background: var(--paper);
		padding: 0.85rem;
	}

	.elev-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		color: var(--muted);
		margin-bottom: 0.45rem;
	}

	.elev-svg {
		width: 100%;
		height: auto;
		display: block;
		color: var(--ink);
	}

	.route-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.rm-cell {
		padding: 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.rm-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.rm-cell dd {
		margin: 0.25rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.95rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.rm-cell dd.is-red {
		color: var(--red);
	}

	.corridor-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--card);
		border: 1px solid var(--rule);
	}

	.strip-cell {
		padding: 0.85rem 1rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.strip-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.strip-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	@media (min-width: 1024px) {
		.rail-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.timetable-grid {
			grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
			align-items: stretch;
		}

		.col-header {
			display: grid;
			grid-template-columns: 72px 1fr 124px 62px 98px;
			gap: 0.75rem;
			padding: 0.55rem 1.25rem;
			border-bottom: 1px solid var(--rule);
			background: var(--paper);
			font-family: 'JetBrains Mono Variable', monospace;
			font-size: 0.66rem;
			letter-spacing: 0.1em;
			color: var(--muted);
		}

		.service-row {
			grid-template-columns: 72px 1fr 124px 62px 98px;
			flex: 1;
		}

		.s-status {
			justify-self: end;
		}

		.corridor-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.strip-cell {
			border-bottom: 0;
		}

		.strip-cell:last-child {
			border-right: 0;
		}
	}
</style>
