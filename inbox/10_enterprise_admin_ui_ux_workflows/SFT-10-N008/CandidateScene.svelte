<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type BayState = 'All' | 'Optimal' | 'Misting' | 'Venting' | 'Alert';

	interface GreenhouseBay {
		id: string;
		bayCode: string;
		crop: string;
		vpdKpa: string;
		co2Ppm: string;
		status: Exclude<BayState, 'All'>;
		shadeCurtain: boolean;
		fertigationLoop: boolean;
		co2Enrich: boolean;
		notes: string;
	}

	const INITIAL_BAYS: GreenhouseBay[] = [
		{
			id: 'sc-01',
			bayCode: 'BAY A1 · 4,200 m²',
			crop: 'Heirloom Vine Tomato — Cluster 6',
			vpdKpa: '0.94 kPa',
			co2Ppm: '860 ppm',
			status: 'Optimal',
			shadeCurtain: false,
			fertigationLoop: true,
			co2Enrich: true,
			notes: 'Stomatal conductance optimal; drip EC steady at 2.4 mS/cm and pH 5.8.'
		},
		{
			id: 'sc-02',
			bayCode: 'BAY B2 · 3,800 m²',
			crop: 'Genovese Basil — Vertical NFT',
			vpdKpa: '0.78 kPa',
			co2Ppm: '790 ppm',
			status: 'Misting',
			shadeCurtain: true,
			fertigationLoop: true,
			co2Enrich: false,
			notes: 'High-pressure fogging cycle active to hold canopy leaf temp below 23.5°C.'
		},
		{
			id: 'sc-03',
			bayCode: 'BAY C4 · 5,100 m²',
			crop: 'Sweet Bell Pepper — Propagation',
			vpdKpa: '1.12 kPa',
			co2Ppm: '640 ppm',
			status: 'Venting',
			shadeCurtain: false,
			fertigationLoop: true,
			co2Enrich: false,
			notes: 'Leeward roof vents open 32% to exhaust midday solar gain before afternoon irrigation.'
		},
		{
			id: 'sc-04',
			bayCode: 'BAY D1 · 2,900 m²',
			crop: 'Alpine Strawberry — Gutter Line',
			vpdKpa: '1.46 kPa',
			co2Ppm: '520 ppm',
			status: 'Alert',
			shadeCurtain: true,
			fertigationLoop: false,
			co2Enrich: false,
			notes: 'VPD above 1.40 kPa target; nutrient return pump B switched to standby for filter flush.'
		}
	];

	const VPD_WAVE = [0.84, 0.88, 0.92, 0.96, 1.02, 0.98, 0.93, 0.89, 0.91, 0.95, 0.94, 0.92];
	const LOOPS = [
		{ name: 'NUTRIENT PUMP A', pct: 82 },
		{ name: 'FOGGER PRESSURE', pct: 74 },
		{ name: 'PAR LED CANOPY', pct: 89 }
	];
	const FILTERS: BayState[] = ['All', 'Optimal', 'Misting', 'Venting', 'Alert'];

	let bays = $state<GreenhouseBay[]>(INITIAL_BAYS.map((b) => ({ ...b })));
	let activeFilter = $state<BayState>('All');
	let selectedId = $state<string>(INITIAL_BAYS[0]?.id ?? 'sc-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let climateNote = $state('Glasshouse cluster · 0.94 kPa mean VPD');

	const visibleBays = $derived.by(() =>
		activeFilter === 'All' ? bays : bays.filter((b) => b.status === activeFilter)
	);

	const activeBay = $derived.by(
		() => bays.find((b) => b.id === selectedId) ?? bays[0] ?? INITIAL_BAYS[0]
	);

	const vpdChart = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, VPD_WAVE.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([0.7, 1.15]).range([h - 10, 10]);
		const l = line<number>()
			.x((_d, i) => x(i))
			.y((d) => y(d))
			.curve(curveMonotoneX);
		const a = area<number>()
			.x((_d, i) => x(i))
			.y0(h - 6)
			.y1((d) => y(d))
			.curve(curveMonotoneX);
		return {
			linePath: l(VPD_WAVE) ?? '',
			areaPath: a(VPD_WAVE) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 's1', label: 'Isolate VPD alert bays', tag: 'ALERT', run: () => setFilter('Alert') },
		{ id: 's2', label: 'Show active misting zones', tag: 'MIST', run: () => setFilter('Misting') },
		{ id: 's3', label: 'Show all greenhouse bays', tag: 'ALL', run: () => setFilter('All') },
		{ id: 's4', label: 'Stabilize VPD & resume fertigation', tag: 'SYNC', run: () => stabilizeSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: BayState) {
		const apply = () => {
			activeFilter = next;
		};
		if (
			typeof document !== 'undefined' &&
			typeof document.startViewTransition === 'function' &&
			!reducedMotion
		) {
			document.startViewTransition(apply);
		} else {
			apply();
		}
	}

	function stabilizeSelected() {
		const target = activeBay;
		if (!target) return;
		bays = bays.map((b) =>
			b.id === target.id
				? { ...b, status: 'Optimal', vpdKpa: '0.92 kPa', fertigationLoop: true, shadeCurtain: true }
				: b
		);
		climateNote = `Stabilized ${target.bayCode} · VPD normalized to 0.92 kPa`;
	}

	function toggleBayControl(id: string, key: 'shadeCurtain' | 'fertigationLoop' | 'co2Enrich') {
		bays = bays.map((b) => (b.id === id ? { ...b, [key]: !b[key] } : b));
		climateNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountSerre: Attachment<HTMLElement> = (node) => {
		reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				paletteOpen = !paletteOpen;
				paletteQuery = '';
			} else if (e.key === 'Escape') {
				paletteOpen = false;
				drawerOpen = false;
			}
		};
		window.addEventListener('keydown', onKeyDown);

		const ctx = gsap.context(() => {
			if (reducedMotion) return;

			gsap.to('.leaf-beacon', {
				opacity: 0.32,
				scale: 0.84,
				duration: 1.4,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.canopy-sweep', {
				x: 294,
				duration: 4.5,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.flow-fill', {
				scaleX: 0.87,
				transformOrigin: 'left center',
				duration: 1.6,
				stagger: { each: 0.35, repeat: -1, yoyo: true },
				ease: 'sine.inOut'
			});
		}, node);

		return () => {
			window.removeEventListener('keydown', onKeyDown);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="botanical-shell" {@attach mountSerre}>
	<header class="topbar">
		<div class="brand">
			<span class="leaf-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6">
					<path d="M4 15C4 8 9 4 16 4c0 7-4 12-12 11z" />
					<path d="M4 15l7-7" />
				</svg>
			</span>
			<span class="brand-name">SerreControl</span>
			<span class="brand-sub">Hydroponic Climate &amp; Fertigation · Westland</span>
		</div>
		<div class="top-right">
			<span class="vpd-pill">
				<span class="leaf-beacon" aria-hidden="true"></span>
				<span>0.94 kPa VPD</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Agronomy</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="serre-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">CONTROLLED-ENVIRONMENT AGRONOMY · SECTOR 4</p>
				<h1>Greenhouse Climate &amp; Fertigation</h1>
				<p class="lead">
					Balance vapor-pressure deficit, CO2 enrichment, and closed-loop hydroponic irrigation across four glasshouse bays.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">PAR FLUX</span>
					<strong>640 µmol</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">MEAN CO2</span>
					<strong>762 ppm</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">WATER RECLAIM</span>
					<strong>94.8%</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="glass-card" aria-label="Greenhouse Bays">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Bay status filter">
						{#each FILTERS as f (f)}
							<button
								type="button"
								role="tab"
								aria-selected={activeFilter === f}
								class={['filter-btn', { active: activeFilter === f }]}
								onclick={() => setFilter(f)}
							>
								{f}
							</button>
						{/each}
					</div>
					<span class="mono-note">{climateNote}</span>
				</div>

				<div class="bay-list">
					{#each visibleBays as bay (bay.id)}
						<button
							type="button"
							class={['bay-row', { selected: activeBay?.id === bay.id }]}
							onclick={() => {
								selectedId = bay.id;
								drawerOpen = true;
							}}
						>
							<div class="bay-left">
								<span class="mono-lime">{bay.bayCode} · {bay.vpdKpa}</span>
								<strong class="bay-crop">{bay.crop}</strong>
								<span class="mono-k">CO2: {bay.co2Ppm}</span>
							</div>
							<span class={['bay-badge', { alert: bay.status === 'Alert', optimal: bay.status === 'Optimal' }]}>
								{bay.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Climate Telemetry">
				<div class="glass-card pad">
					<div class="panel-top">
						<span class="mono-k">CANOPY VPD TRANSPIRATION (kPa)</span>
						<span class="mono-lime">12 HR</span>
					</div>
					<svg class="vpd-svg" viewBox="0 0 320 88" role="img" aria-label="VPD transpiration curve">
						<defs>
							<linearGradient id="sc-emerald" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(74% 0.16 142 / 0.35)" />
								<stop offset="100%" stop-color="oklch(74% 0.16 142 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={vpdChart.areaPath} fill="url(#sc-emerald)" />
						<path d={vpdChart.linePath} fill="none" stroke="oklch(76% 0.16 142)" stroke-width="2" />
						<line
							class="canopy-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(86% 0.12 142 / 0.75)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="glass-card pad">
					<div class="panel-top">
						<span class="mono-k">HYDROPONIC FLOW LOOPS</span>
						<span class="mono-lime">3 ACTIVE</span>
					</div>
					<div class="flow-list">
						{#each LOOPS as lp (lp.name)}
							<div>
								<div class="flow-top">
									<span class="mono-k">{lp.name}</span>
									<span class="mono-lime">{lp.pct}%</span>
								</div>
								<div class="flow-track">
									<div class="flow-fill" style:width={`${lp.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeBay}
					<div class="glass-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED BAY</span>
							<span class="mono-lime">{activeBay.bayCode}</span>
						</div>
						<p class="bay-detail-title">{activeBay.crop}</p>
						<p class="bay-notes">{activeBay.notes}</p>
						<div class="btn-row">
							<button type="button" class="lime-btn" onclick={() => (drawerOpen = true)}>
								Climate Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={stabilizeSelected}>
								Stabilize
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeBay}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Greenhouse Bay Controls">
			<div class="drawer-head">
				<div>
					<span class="mono-lime">{activeBay.bayCode}</span>
					<h2>{activeBay.crop}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="bay-notes">{activeBay.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeBay.shadeCurtain}
					class={['sw-row', { on: activeBay.shadeCurtain }]}
					onclick={() => toggleBayControl(activeBay.id, 'shadeCurtain')}
				>
					<span>Thermal Shade Curtain Deploy</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBay.fertigationLoop}
					class={['sw-row', { on: activeBay.fertigationLoop }]}
					onclick={() => toggleBayControl(activeBay.id, 'fertigationLoop')}
				>
					<span>Closed-Loop Fertigation Pump</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBay.co2Enrich}
					class={['sw-row', { on: activeBay.co2Enrich }]}
					onclick={() => toggleBayControl(activeBay.id, 'co2Enrich')}
				>
					<span>CO2 Enrichment Dosing</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Agronomy Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search climate commands..."
				bind:value={paletteQuery}
			/>
			<div>
				{#each matchingCommands as cmd (cmd.id)}
					<button
						type="button"
						class="palette-item"
						onclick={() => {
							cmd.run();
							paletteOpen = false;
						}}
					>
						<span>{cmd.label}</span>
						<span class="mono-lime">{cmd.tag}</span>
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	.botanical-shell {
		--bg: oklch(16% 0.03 155);
		--surface: oklch(21% 0.034 152);
		--surface-hi: oklch(26% 0.038 152);
		--border: oklch(34% 0.04 150);
		--ink: oklch(94% 0.015 135);
		--muted: oklch(73% 0.024 145);
		--lime: oklch(75% 0.16 142);
		--amber: oklch(76% 0.15 72);
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 80% 0%, oklch(30% 0.07 145 / 0.35), transparent 44%),
			var(--bg);
		color: var(--ink);
		font-family: 'Plus Jakarta Sans Variable', system-ui, sans-serif;
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		contain: layout;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		background: oklch(18% 0.032 154 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.leaf-mark {
		width: 30px;
		height: 30px;
		border-radius: 999px;
		border: 1px solid var(--lime);
		color: var(--lime);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Fraunces Variable', Georgia, serif;
		font-weight: 600;
		font-size: 1.2rem;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-size: 0.78rem;
		color: var(--muted);
		border-left: 1px solid var(--border);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.vpd-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--lime);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(75% 0.16 142 / 0.4);
	}

	.leaf-beacon {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--lime);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--lime);
	}

	.serre-main {
		max-width: 1380px;
		margin: 0 auto;
		padding: 20px 16px 40px;
	}

	.hero-head {
		contain: layout;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
		margin-bottom: 20px;
	}

	.eyebrow {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		color: var(--lime);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-weight: 500;
		font-size: clamp(1.85rem, 3.3vw, 2.65rem);
		line-height: 1.08;
		min-height: 1.15em;
	}

	.lead {
		margin: 0;
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.55;
		max-width: 60ch;
		min-height: 2.8em;
	}

	.kpi-strip {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 10px;
	}

	.kpi-tile {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 14px;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.kpi-tile strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.98rem;
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.mono-lime {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--lime);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.glass-card {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 16px;
		min-width: 0;
	}

	.pad {
		padding: 14px;
	}

	.card-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 12px 14px;
		border-bottom: 1px solid var(--border);
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.filter-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 12px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font: inherit;
		font-size: 0.8rem;
		cursor: pointer;
	}

	.filter-btn.active {
		border-color: var(--lime);
		background: oklch(75% 0.16 142 / 0.16);
		color: var(--ink);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.bay-row {
		width: 100%;
		min-height: 76px;
		text-align: left;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.bay-row:last-child {
		border-bottom: 0;
	}

	.bay-row.selected {
		background: oklch(75% 0.16 142 / 0.09);
	}

	.bay-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.bay-crop {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.bay-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.bay-badge.optimal {
		border-color: var(--lime);
		color: var(--lime);
	}

	.bay-badge.alert {
		border-color: var(--amber);
		color: var(--amber);
	}

	.side-stack {
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
	}

	.panel-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10px;
	}

	.vpd-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.flow-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.flow-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.flow-track {
		height: 7px;
		border-radius: 999px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.flow-fill {
		height: 100%;
		background: var(--lime);
	}

	.bay-detail-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.bay-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.lime-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 10px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.lime-btn {
		border: 1px solid var(--lime);
		background: oklch(75% 0.16 142 / 0.2);
		color: var(--ink);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--ink);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(8% 0.02 155 / 0.65);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--surface);
		border-left: 1px solid var(--border);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
	}

	@starting-style {
		.drawer {
			opacity: 0;
			transform: translateX(24px);
		}
	}

	.drawer-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 10px;
	}

	.drawer-head h2 {
		margin: 4px 0 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.35rem;
	}

	.switches {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.sw-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 12px;
		border-radius: 12px;
		border: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	.pill {
		width: 40px;
		height: 22px;
		border-radius: 999px;
		background: var(--border);
		padding: 2px;
		display: inline-flex;
		align-items: center;
	}

	.sw-row.on .pill {
		background: var(--lime);
	}

	.knob {
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--bg);
		transition: transform 0.2s ease;
	}

	.sw-row.on .knob {
		transform: translateX(18px);
	}

	.palette {
		position: fixed;
		top: 84px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 50;
		width: min(500px, calc(100vw - 32px));
		background: var(--surface);
		border: 1px solid var(--lime);
		border-radius: 14px;
		overflow: hidden;
		transition: opacity 0.18s ease, transform 0.22s ease;
	}

	@starting-style {
		.palette {
			opacity: 0;
			transform: translate(-50%, -10px);
		}
	}

	.palette-input {
		width: 100%;
		min-height: 48px;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--ink);
		font: inherit;
	}

	.palette-item {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.bay-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.vpd-pill {
			display: inline-flex;
		}
		.serre-main {
			padding: 24px 24px 48px;
		}
		.hero-head {
			grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
			align-items: end;
		}
	}

	@media (min-width: 1024px) {
		.workspace-grid {
			grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.9fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.drawer,
		.palette,
		.knob {
			transition: none;
		}
	}
</style>
