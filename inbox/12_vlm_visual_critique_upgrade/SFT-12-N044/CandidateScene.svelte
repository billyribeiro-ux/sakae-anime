<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type HeatStatus = 'CERTIFIED' | 'TEST' | 'HOLD';

	interface MillHeat {
		readonly id: string;
		readonly heatNo: string;
		readonly profile: string;
		readonly yieldMpa: string;
		readonly yieldVal: number;
		readonly charpyJ: string;
		readonly webMm: string;
		readonly flangeMm: string;
		readonly webPx: number;
		readonly flangePx: number;
		readonly beamW: number;
		readonly status: HeatStatus;
		readonly bay: string;
		readonly note: string;
	}

	const HEATS: readonly MillHeat[] = [
		{
			id: 'wl-01',
			heatNo: 'HT-9041',
			profile: 'HEB 400 · S460ML',
			yieldMpa: '482 MPa',
			yieldVal: 482,
			charpyJ: '112 J @ -50°C',
			webMm: '13.5 mm',
			flangeMm: '24.0 mm',
			webPx: 22,
			flangePx: 20,
			beamW: 118,
			status: 'CERTIFIED',
			bay: 'STAND 02',
			note: 'Ultrasonic web scan clean; Charpy V-notch impact passed at −50 °C for arctic bridge girders.'
		},
		{
			id: 'wl-02',
			heatNo: 'HT-9044',
			profile: 'IPE 500 · S355J2',
			yieldMpa: '374 MPa',
			yieldVal: 374,
			charpyJ: '84 J @ -20°C',
			webMm: '10.2 mm',
			flangeMm: '16.0 mm',
			webPx: 14,
			flangePx: 14,
			beamW: 90,
			status: 'TEST',
			bay: 'STAND 04',
			note: 'Tensile coupon pulled from flange centerline; optical emission spectrometer check pending.'
		},
		{
			id: 'wl-03',
			heatNo: 'HT-9049',
			profile: 'HEM 300 · S460ML',
			yieldMpa: '448 MPa',
			yieldVal: 448,
			charpyJ: '91 J @ -50°C',
			webMm: '21.0 mm',
			flangeMm: '39.0 mm',
			webPx: 30,
			flangePx: 28,
			beamW: 124,
			status: 'HOLD',
			bay: 'QUENCH BAY',
			note: 'Flange water-wall cooling rate exceeded target by 4%; held for grain-size metallurgical sign-off.'
		},
		{
			id: 'wl-04',
			heatNo: 'HT-9052',
			profile: 'HEA 600 · S355ML',
			yieldMpa: '389 MPa',
			yieldVal: 389,
			charpyJ: '98 J @ -40°C',
			webMm: '13.0 mm',
			flangeMm: '25.0 mm',
			webPx: 18,
			flangePx: 19,
			beamW: 108,
			status: 'CERTIFIED',
			bay: 'STAND 01',
			note: 'Thermomechanical rolling temperature locked at 840 °C; straightness within 0.8 mm/m.'
		},
		{
			id: 'wl-05',
			heatNo: 'HT-9058',
			profile: 'HD 400×509 · S460M',
			yieldMpa: '476 MPa',
			yieldVal: 476,
			charpyJ: '105 J @ -50°C',
			webMm: '39.9 mm',
			flangeMm: '62.7 mm',
			webPx: 42,
			flangePx: 34,
			beamW: 138,
			status: 'CERTIFIED',
			bay: 'STAND 03',
			note: 'Heavy jumbo column section cleared for seismic moment-frame welding with CEQ 0.41.'
		},
		{
			id: 'wl-06',
			heatNo: 'HT-9063',
			profile: 'HL 1000 · S355J2',
			yieldMpa: '368 MPa',
			yieldVal: 368,
			charpyJ: '76 J @ -20°C',
			webMm: '16.5 mm',
			flangeMm: '31.0 mm',
			webPx: 20,
			flangePx: 22,
			beamW: 112,
			status: 'TEST',
			bay: 'STAND 02',
			note: 'Camber measurement complete across 18 m runout bed; awaiting final EN 10204 3.1 mill cert.'
		}
	];

	let selectedId = $state<string>(HEATS[0].id);
	let qaGate = $state<'RELEASE' | 'QA HOLD'>('RELEASE');

	const activeHeat = $derived(HEATS.find((h) => h.id === selectedId) ?? HEATS[0]);
	const flangeX = $derived(Math.round(110 - activeHeat.beamW / 2));
	const webX = $derived(Math.round(110 - activeHeat.webPx / 2));
	const yieldPct = $derived(Math.min(100, Math.round((activeHeat.yieldVal / 520) * 100)));

	const millAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.mill-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power4.out'
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="linz-shell" {@attach millAttachment}>
	<header class="mill-bar mill-block">
		<div>
			<p class="brand-name">WALZWERK LINZ</p>
			<p class="brand-sub">HOT-ROLLED STRUCTURAL I-BEAM METALLURGY &amp; QA RELEASE CONSOLE</p>
		</div>

		<div class="qa-actions" role="group" aria-label="Mill QA release gate">
			<button
				type="button"
				class="qa-btn"
				class:is-active={qaGate === 'RELEASE'}
				aria-pressed={qaGate === 'RELEASE'}
				onclick={() => {
					qaGate = 'RELEASE';
				}}
			>
				RELEASE LOT
			</button>
			<button
				type="button"
				class="qa-btn is-hold"
				class:is-active={qaGate === 'QA HOLD'}
				aria-pressed={qaGate === 'QA HOLD'}
				onclick={() => {
					qaGate = 'QA HOLD';
				}}
			>
				QA HOLD
			</button>
		</div>
	</header>

	<section class="workbench-top mill-block" aria-labelledby="linz-heading">
		<div class="blueprint-slab">
			<div class="slab-head">
				<span class="heat-badge">{activeHeat.heatNo} · {activeHeat.bay}</span>
				<span class="h-status" data-status={activeHeat.status}>{activeHeat.status}</span>
			</div>

			<div class="svg-stage">
				<svg
					class="ibeam-svg"
					viewBox="0 0 220 156"
					role="img"
					aria-label={`Scaled I-beam cross section for ${activeHeat.profile}`}
				>
					<line x1="110" y1="8" x2="110" y2="148" stroke="oklch(0.11 0.005 260 / 0.22)" stroke-dasharray="3 3" />
					<rect x={flangeX} y="14" width={activeHeat.beamW} height={activeHeat.flangePx} fill="oklch(0.11 0.005 260)" />
					<rect x={webX} y={14 + activeHeat.flangePx} width={activeHeat.webPx} height={128 - activeHeat.flangePx * 2} fill="oklch(0.11 0.005 260)" />
					<rect x={flangeX} y={142 - activeHeat.flangePx} width={activeHeat.beamW} height={activeHeat.flangePx} fill="oklch(0.11 0.005 260)" />
					<line x1={flangeX + activeHeat.beamW + 10} y1="14" x2={flangeX + activeHeat.beamW + 10} y2={14 + activeHeat.flangePx} stroke="oklch(0.5 0.16 28)" stroke-width="2" />
					<text x={flangeX + activeHeat.beamW + 16} y={18 + activeHeat.flangePx / 2} font-family="'JetBrains Mono Variable', monospace" font-size="8.5" font-weight="700" fill="oklch(0.11 0.005 260)">
						tf {activeHeat.flangeMm}
					</text>
					<line x1={webX} y1="78" x2={webX + activeHeat.webPx} y2="78" stroke="oklch(0.87 0.21 104)" stroke-width="2.5" />
					<text x="16" y="82" font-family="'JetBrains Mono Variable', monospace" font-size="8.5" font-weight="700" fill="oklch(0.11 0.005 260)">
						tw {activeHeat.webMm}
					</text>
				</svg>
			</div>

			<div class="chem-row">
				<span>C 0.14%</span>
				<span>MN 1.52%</span>
				<span>SI 0.38%</span>
				<span>TMCP 842 °C</span>
			</div>
		</div>

		<div class="tensile-dossier">
			<div>
				<p class="pane-kicker">HEAVY SECTION MILL · EN 10204 3.1 CERTIFICATION</p>
				<h1 id="linz-heading" class="prof-heading">{activeHeat.profile}</h1>
				<p class="prof-note">{activeHeat.note}</p>
			</div>

			<div class="yield-bar-box">
				<div class="yb-head">
					<span>TENSILE YIELD ENVELOPE (MIN 355 MPA)</span>
					<strong>{activeHeat.yieldMpa}</strong>
				</div>
				<div class="yb-track">
					<div class="yb-fill" style:width={`${yieldPct}%`}></div>
				</div>
			</div>

			<dl class="mill-metrics">
				<div>
					<dt>YIELD STRENGTH</dt>
					<dd>{activeHeat.yieldMpa}</dd>
				</div>
				<div>
					<dt>CHARPY IMPACT</dt>
					<dd>{activeHeat.charpyJ}</dd>
				</div>
				<div>
					<dt>WEB / FLANGE</dt>
					<dd>{activeHeat.webMm} / {activeHeat.flangeMm}</dd>
				</div>
				<div>
					<dt>QA GATE STATE</dt>
					<dd>{qaGate}</dd>
				</div>
			</dl>
		</div>
	</section>

	<section class="heat-matrix-section mill-block" aria-label="Shift C active rolling heats">
		<div class="matrix-head">
			<span class="mh-title">SHIFT C ROLLING SCHEDULE · DONAU PLANT (6 ACTIVE HEATS)</span>
			<span class="mh-sub">SELECT ANY HEAT TO INSPECT CROSS-SECTION &amp; METALLURGY</span>
		</div>
		<div class="heat-grid">
			{#each HEATS as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					class="heat-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="ht-top">
						<span class="h-no">{item.heatNo}</span>
						<span class="h-status" data-status={item.status}>{item.status}</span>
					</span>
					<strong class="h-prof">{item.profile}</strong>
					<span class="h-bay">{item.bay} · {item.charpyJ}</span>
					<span class="ht-foot">
						<span>{item.yieldMpa}</span>
						<span>WEB {item.webMm} / FLG {item.flangeMm}</span>
					</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.91 0.008 94);
		color: oklch(0.11 0.005 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.linz-shell {
		--bg: oklch(0.91 0.008 94);
		--card: oklch(0.96 0.005 94);
		--ink: oklch(0.11 0.005 260);
		--muted: oklch(0.4 0.008 260);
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
		gap: 1.15rem;
	}

	.mill-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.9rem 1.15rem;
		background: var(--card);
		border: 2px solid var(--ink);
	}

	.brand-name {
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.95rem;
		font-weight: 800;
		letter-spacing: 0.06em;
	}

	.brand-sub {
		margin: 0.14rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.qa-actions {
		display: flex;
		gap: 0.45rem;
	}

	.qa-btn {
		min-height: 44px;
		padding: 0 1rem;
		border: 2px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.qa-btn.is-active {
		background: var(--ink);
		color: var(--volt);
	}

	.qa-btn.is-hold.is-active {
		background: oklch(0.5 0.18 28);
		color: oklch(0.98 0.005 94);
	}

	.workbench-top {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.15rem;
	}

	.blueprint-slab,
	.tensile-dossier {
		background: var(--card);
		border: 2px solid var(--ink);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.slab-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	.heat-badge {
		background: var(--ink);
		color: var(--volt);
		padding: 0.25rem 0.6rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.h-status {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		font-weight: 700;
		padding: 0.2rem 0.48rem;
		border: 1.5px solid var(--ink);
	}

	.h-status[data-status='CERTIFIED'] {
		border-color: oklch(0.42 0.12 145);
		color: oklch(0.35 0.12 145);
	}

	.h-status[data-status='TEST'] {
		border-color: oklch(0.52 0.14 68);
		color: oklch(0.45 0.14 68);
	}

	.h-status[data-status='HOLD'] {
		border-color: oklch(0.5 0.18 28);
		color: oklch(0.48 0.18 28);
	}

	.svg-stage {
		flex: 1;
		background: var(--bg);
		border: 1.5px solid var(--ink);
		padding: 0.85rem;
		display: grid;
		place-items: center;
	}

	.ibeam-svg {
		width: 100%;
		max-width: 280px;
		height: 168px;
		display: block;
	}

	.chem-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		padding-top: 0.65rem;
		border-top: 1.5px solid var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		font-weight: 700;
	}

	.pane-kicker {
		margin: 0 0 0.3rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.prof-heading {
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(1.5rem, 2.8vw, 2.25rem);
		font-weight: 800;
		line-height: 1.05;
	}

	.prof-note {
		margin: 0.55rem 0 0;
		font-size: 0.94rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.yield-bar-box {
		border: 1.5px solid var(--ink);
		background: var(--bg);
		padding: 0.75rem 0.9rem;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.yb-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.yb-track {
		height: 12px;
		background: oklch(0.11 0.005 260 / 0.12);
		border: 1px solid var(--ink);
	}

	.yb-fill {
		height: 100%;
		background: var(--ink);
		border-right: 4px solid var(--volt);
		transition: width 220ms ease;
	}

	.mill-metrics {
		margin: auto 0 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1.5px solid var(--ink);
		border-left: 1.5px solid var(--ink);
	}

	.mill-metrics div {
		padding: 0.7rem 0.85rem;
		border-right: 1.5px solid var(--ink);
		border-bottom: 1.5px solid var(--ink);
	}

	.mill-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.mill-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
		font-weight: 700;
	}

	.heat-matrix-section {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		flex: 1;
	}

	.matrix-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.mh-title {
		font-weight: 700;
	}

	.mh-sub {
		color: var(--muted);
	}

	.heat-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.75rem;
	}

	.heat-tile {
		width: 100%;
		min-height: 110px;
		padding: 0.85rem 1rem;
		border: 2px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		text-align: left;
		cursor: pointer;
	}

	.heat-tile.is-selected {
		background: oklch(0.87 0.21 104 / 0.35);
		box-shadow: inset 5px 0 0 var(--ink);
	}

	.ht-top,
	.ht-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.ht-foot {
		margin-top: auto;
		padding-top: 0.35rem;
		font-weight: 700;
	}

	.h-no {
		font-weight: 700;
	}

	.h-prof {
		font-size: 0.96rem;
		font-weight: 800;
	}

	.h-bay {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.heat-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.linz-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.workbench-top {
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.25fr);
			align-items: stretch;
		}

		.heat-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
