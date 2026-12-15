<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface KelpHarvest {
		readonly id: string;
		readonly buoyId: string;
		readonly species: string;
		readonly common: string;
		readonly depthM: string;
		readonly waterTempC: string;
		readonly tideWindow: 'Spring' | 'Neap' | 'Slack';
		readonly yieldKg: string;
		readonly note: string;
	}

	const HARVESTS: readonly KelpHarvest[] = [
		{
			id: 'fk-01',
			buoyId: 'BGN-04',
			species: 'Saccharina latissima',
			common: 'Sugar Kelp',
			depthM: '6.5 m',
			waterTempC: '6.8 °C',
			tideWindow: 'Spring',
			yieldKg: '1,240 kg',
			note: 'Cold North Sea current keeps frond blades clean of epiphytes along suspended longlines.'
		},
		{
			id: 'fk-02',
			buoyId: 'BGN-09',
			species: 'Alaria esculenta',
			common: 'Winged Kelp',
			depthM: '4.2 m',
			waterTempC: '6.4 °C',
			tideWindow: 'Slack',
			yieldKg: '860 kg',
			note: 'Winged kelp harvested during morning slack tide; flash-chilled in filtered fjord brine.'
		},
		{
			id: 'fk-03',
			buoyId: 'BGN-14',
			species: 'Palmaria palmata',
			common: 'Red Dulse',
			depthM: '3.0 m',
			waterTempC: '7.1 °C',
			tideWindow: 'Neap',
			yieldKg: '490 kg',
			note: 'Mineral-rich dulse fronds air-dried in cedar kilns with zero synthetic preservatives.'
		},
		{
			id: 'fk-04',
			buoyId: 'BGN-18',
			species: 'Laminaria hyperborea',
			common: 'Tangle Oarweed',
			depthM: '8.4 m',
			waterTempC: '6.2 °C',
			tideWindow: 'Spring',
			yieldKg: '1,510 kg',
			note: 'Deep-current alginate-rich stipes harvested on five-year rotational seabed conservation plots.'
		},
		{
			id: 'fk-05',
			buoyId: 'BGN-21',
			species: 'Himanthalia elongata',
			common: 'Sea Spaghetti',
			depthM: '2.8 m',
			waterTempC: '7.3 °C',
			tideWindow: 'Slack',
			yieldKg: '380 kg',
			note: 'Intertidal outer-skerry ribbons cut selectively above the holdfast to preserve perennial regrowth.'
		},
		{
			id: 'fk-06',
			buoyId: 'BGN-27',
			species: 'Ulva lactuca',
			common: 'Nordic Sea Lettuce',
			depthM: '1.9 m',
			waterTempC: '7.6 °C',
			tideWindow: 'Neap',
			yieldKg: '610 kg',
			note: 'High-protein emerald fronds cultured in nutrient-rich glacial meltwater outflow bays.'
		}
	];

	type TideFilter = 'All' | KelpHarvest['tideWindow'];
	const TIDES: readonly TideFilter[] = ['All', 'Spring', 'Slack', 'Neap'];

	let activeTide = $state<TideFilter>('All');
	let selectedId = $state<string>(HARVESTS[0].id);

	const visibleHarvests = $derived(
		activeTide === 'All' ? HARVESTS : HARVESTS.filter((h) => h.tideWindow === activeTide)
	);
	const activeHarvest = $derived(HARVESTS.find((h) => h.id === selectedId) ?? HARVESTS[0]);
	const depthY = $derived(Math.min(104, Math.max(28, 22 + parseFloat(activeHarvest.depthM) * 9.2)));
	const waveAmp = $derived(activeHarvest.tideWindow === 'Spring' ? 18 : activeHarvest.tideWindow === 'Slack' ? 7 : 12);

	const fjordAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.fjord-item', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.05,
					ease: 'power2.out'
				});

				gsap.to('.tide-wave', {
					x: -24,
					duration: 2.8,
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

<main class="fjord-shell" {@attach fjordAttachment}>
	<header class="marine-bar fjord-item">
		<div class="brand-lock">
			<span class="kelp-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">FJORD KELP WORKS</p>
				<p class="brand-sub">BERGEN · COLD-WATER MACROALGAE OBSERVATORY &amp; LONGLINE LOG</p>
			</div>
		</div>
		<span class="coords">60.391°N · 5.322°E · SALINITY 33.4 PSU</span>
	</header>

	<section class="fjord-grid" aria-labelledby="fjord-heading">
		<div class="copy-pane fjord-item">
			<div>
				<p class="kicker">VESTLAND MARINE FORESTRY · TIDAL HARVEST LEDGER</p>
				<h1 id="fjord-heading" class="fjord-title">
					Cold Current,<br />
					<em>Living Fronds.</em>
				</h1>
				<p class="fjord-copy">
					Submerged Nordic kelp forests anchored across deep Bergen fjords, sequestering dissolved
					carbon and nitrogen while yielding clean food-grade and biopolymer harvests.
				</p>
			</div>

			<div class="tide-tabs" role="tablist" aria-label="Filter harvests by tide window">
				{#each TIDES as tide (tide)}
					<button
						type="button"
						role="tab"
						class="tide-btn"
						class:is-active={activeTide === tide}
						aria-selected={activeTide === tide}
						onclick={() => {
							activeTide = tide;
						}}
					>
						{tide === 'All' ? 'ALL TIDES' : `${tide.toUpperCase()} TIDE`}
					</button>
				{/each}
			</div>
		</div>

		<aside class="buoy-card fjord-item" aria-label="Active buoy harvest telemetry">
			<div class="water-plate">
				<svg class="wave-svg" viewBox="0 0 360 120" role="img" aria-label={`Submerged longline depth profile for ${activeHarvest.species} at ${activeHarvest.depthM}`}>
					<line x1="24" y1="18" x2="336" y2="18" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.28" />
					<line x1="56" y1="18" x2="56" y2={depthY} stroke="currentColor" stroke-width="1.2" opacity="0.55" />
					<line x1="304" y1="18" x2="304" y2={depthY} stroke="currentColor" stroke-width="1.2" opacity="0.55" />
					<circle cx="56" cy="18" r="4" fill="currentColor" />
					<circle cx="304" cy="18" r="4" fill="currentColor" />
					<path
						class="tide-wave"
						d={`M-20 ${depthY} Q 35 ${depthY - waveAmp}, 90 ${depthY} T 200 ${depthY} T 310 ${depthY} T 420 ${depthY}`}
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					/>
					<path
						class="tide-wave"
						d={`M-20 ${depthY + 14} Q 35 ${depthY + 14 - waveAmp * 0.65}, 90 ${depthY + 14} T 200 ${depthY + 14} T 310 ${depthY + 14} T 420 ${depthY + 14}`}
						fill="none"
						stroke="currentColor"
						stroke-width="1.1"
						opacity="0.45"
					/>
					<text x="334" y={depthY - 6} text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="8.5" fill="currentColor" opacity="0.8">
						DEPTH {activeHarvest.depthM}
					</text>
				</svg>
				<span class="buoy-tag">{activeHarvest.buoyId} · {activeHarvest.tideWindow} Tide</span>
			</div>

			<div class="buoy-body">
				<h2 class="sp-title"><em>{activeHarvest.species}</em></h2>
				<p class="sp-common">{activeHarvest.common}</p>
				<p class="sp-note">{activeHarvest.note}</p>
				<dl class="marine-metrics">
					<div>
						<dt>LINE DEPTH</dt>
						<dd>{activeHarvest.depthM}</dd>
					</div>
					<div>
						<dt>WATER TEMP</dt>
						<dd>{activeHarvest.waterTempC}</dd>
					</div>
					<div>
						<dt>WET YIELD</dt>
						<dd class="is-kelp">{activeHarvest.yieldKg}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="buoy-index fjord-item" aria-labelledby="buoys-heading">
		<div class="idx-head">
			<h2 id="buoys-heading" class="index-label">FJORD LONGLINE BUOY NETWORK ({visibleHarvests.length} LINES)</h2>
			<span class="idx-sub">WATER CLARITY 14.2 M SECCHI · CURRENT 0.8 KT</span>
		</div>
		<div class="buoy-grid">
			{#each visibleHarvests as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					class="buoy-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="bt-top">
						<span class="bt-id">{item.buoyId}</span>
						<span class="bt-tide">{item.tideWindow}</span>
					</span>
					<strong class="bt-sp"><em>{item.species}</em></strong>
					<span class="bt-meta">{item.depthM} · {item.waterTempC} · {item.yieldKg}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.14 0.026 172);
		color: oklch(0.95 0.014 140);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.fjord-shell {
		--bg: oklch(0.14 0.026 172);
		--panel: oklch(0.19 0.03 172);
		--ink: oklch(0.95 0.014 140);
		--muted: oklch(0.78 0.024 148);
		--kelp: oklch(0.8 0.1 152);
		--border: oklch(0.8 0.05 156 / 0.24);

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

	.marine-bar {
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

	.kelp-dot {
		width: 14px;
		height: 14px;
		border-radius: 999px;
		background: var(--kelp);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.brand-sub,
	.coords {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.fjord-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.copy-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--kelp);
	}

	.fjord-title {
		margin: 0 0 0.85rem;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 400;
		line-height: 0.98;
	}

	.fjord-title em {
		font-style: italic;
		color: var(--kelp);
	}

	.fjord-copy {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.tide-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.tide-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--border);
		background: var(--panel);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tide-btn.is-active {
		background: var(--kelp);
		border-color: var(--kelp);
		color: oklch(0.14 0.026 172);
		font-weight: 700;
	}

	.buoy-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.water-plate {
		background: oklch(0.11 0.024 176);
		border-bottom: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.wave-svg {
		width: 100%;
		height: 92px;
		display: block;
		color: var(--kelp);
	}

	.buoy-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--kelp);
	}

	.buoy-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.sp-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.55rem;
		font-weight: 500;
	}

	.sp-common {
		margin: -0.35rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--kelp);
	}

	.sp-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.marine-metrics {
		margin: 0.2rem 0 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.marine-metrics div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.marine-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.marine-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
		font-weight: 700;
	}

	.marine-metrics dd.is-kelp {
		color: var(--kelp);
	}

	.buoy-index {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.idx-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.index-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--kelp);
	}

	.idx-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.buoy-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.buoy-tile {
		text-align: left;
		padding: 0.85rem 1rem;
		background: var(--panel);
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
		cursor: pointer;
	}

	.buoy-tile.is-selected {
		border-color: var(--kelp);
		border-left-color: var(--kelp);
		background: oklch(0.24 0.038 168);
	}

	.bt-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--kelp);
	}

	.bt-sp {
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.02rem;
		font-weight: 500;
	}

	.bt-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.buoy-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.fjord-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.fjord-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.buoy-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
