<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveStepAfter, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type BayStatus = 'All' | 'Online' | 'Ramping' | 'Shedding' | 'Standby';

	interface SubstationBay {
		id: string;
		bayId: string;
		corridor: string;
		loadMw: string;
		freqHz: string;
		status: Exclude<BayStatus, 'All'>;
		tieBreaker: boolean;
		autoGovernor: boolean;
		bessReserve: boolean;
		notes: string;
	}

	const INITIAL_BAYS: SubstationBay[] = [
		{
			id: 'nw-01',
			bayId: 'SUB-380-NORD',
			corridor: 'Hamburg — Brunsbüttel Wind Tie',
			loadMw: '642 MW',
			freqHz: '50.01 Hz',
			status: 'Online',
			tieBreaker: true,
			autoGovernor: true,
			bessReserve: true,
			notes: 'Offshore wind injection stable; transformer tap-changer holding 382 kV nominal.'
		},
		{
			id: 'nw-02',
			bayId: 'SUB-380-OST',
			corridor: 'Lausitz — Berlin Ring Bus',
			loadMw: '488 MW',
			freqHz: '49.98 Hz',
			status: 'Ramping',
			tieBreaker: true,
			autoGovernor: true,
			bessReserve: true,
			notes: 'Pumped-hydro spin-up absorbing evening peak ramp across eastern interconnect.'
		},
		{
			id: 'nw-03',
			bayId: 'SUB-220-WEST',
			corridor: 'Ruhr Industrial Feeder B4',
			loadMw: '310 MW',
			freqHz: '49.92 Hz',
			status: 'Shedding',
			tieBreaker: false,
			autoGovernor: true,
			bessReserve: false,
			notes: 'Arc-furnace reactive load spike triggered Stage-1 interruptible tariff shed.'
		},
		{
			id: 'nw-04',
			bayId: 'SUB-380-ALP',
			corridor: 'Laufenburg Cross-Border Link',
			loadMw: '0 MW',
			freqHz: '50.00 Hz',
			status: 'Standby',
			tieBreaker: false,
			autoGovernor: false,
			bessReserve: true,
			notes: 'Hot standby phase-shifting transformer ready for Swiss hydro import.'
		}
	];

	const FREQ_SERIES = [49.97, 49.99, 50.01, 50.02, 50.0, 49.98, 49.96, 49.99, 50.01, 50.03, 50.0, 50.01];
	const PHASES = [
		{ label: 'PHASE L1 · 380kV', pct: 84 },
		{ label: 'PHASE L2 · 380kV', pct: 87 },
		{ label: 'PHASE L3 · 380kV', pct: 82 }
	];
	const FILTERS: BayStatus[] = ['All', 'Online', 'Ramping', 'Shedding', 'Standby'];

	let bays = $state<SubstationBay[]>(INITIAL_BAYS.map((b) => ({ ...b })));
	let activeFilter = $state<BayStatus>('All');
	let selectedId = $state<string>(INITIAL_BAYS[0]?.id ?? 'nw-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let gridNotice = $state('ENTSO-E SYNC · 50.01 Hz · 1,440 MW DISPATCHED');

	const visibleBays = $derived.by(() =>
		activeFilter === 'All' ? bays : bays.filter((b) => b.status === activeFilter)
	);

	const activeBay = $derived.by(
		() => bays.find((b) => b.id === selectedId) ?? bays[0] ?? INITIAL_BAYS[0]
	);

	const freqChart = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, FREQ_SERIES.length - 1])
			.range([6, w - 6]);
		const y = scaleLinear().domain([49.92, 50.06]).range([h - 8, 8]);
		const l = line<number>()
			.x((_d, i) => x(i))
			.y((d) => y(d))
			.curve(curveStepAfter);
		const a = area<number>()
			.x((_d, i) => x(i))
			.y0(h - 6)
			.y1((d) => y(d))
			.curve(curveStepAfter);
		return {
			linePath: l(FREQ_SERIES) ?? '',
			areaPath: a(FREQ_SERIES) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'g1', label: 'Isolate load-shedding feeders', tag: 'SHED', run: () => setFilter('Shedding') },
		{ id: 'g2', label: 'Show active ramping corridors', tag: 'RAMP', run: () => setFilter('Ramping') },
		{ id: 'g3', label: 'Show all 380kV substations', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'g4', label: 'Close tie-breaker & balance bay', tag: 'SYNC', run: () => syncSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: BayStatus) {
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

	function syncSelected() {
		const target = activeBay;
		if (!target) return;
		bays = bays.map((b) =>
			b.id === target.id
				? { ...b, status: 'Online', freqHz: '50.00 Hz', tieBreaker: true, autoGovernor: true }
				: b
		);
		gridNotice = `CLOSED TIE-BREAKER ON ${target.bayId} · 50.00 Hz LOCK`;
	}

	function toggleGridSwitch(id: string, key: 'tieBreaker' | 'autoGovernor' | 'bessReserve') {
		bays = bays.map((b) => (b.id === id ? { ...b, [key]: !b[key] } : b));
		gridNotice = `TOGGLED ${key.toUpperCase()} ON ${id.toUpperCase()}`;
	}

	const mountGrid: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.hz-dot', {
				opacity: 0.2,
				duration: 0.7,
				repeat: -1,
				yoyo: true,
				ease: 'steps(2)'
			});

			gsap.to('.scope-sweep', {
				x: 296,
				duration: 2.5,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.phase-fill', {
				scaleX: 0.84,
				transformOrigin: 'left center',
				duration: 1.15,
				stagger: { each: 0.22, repeat: -1, yoyo: true },
				ease: 'power2.inOut'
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

<div class="grid-shell" {@attach mountGrid}>
	<header class="topbar">
		<div class="brand">
			<span class="hz-stamp" aria-hidden="true">50Hz</span>
			<span class="brand-name">NetzWerk 50Hz</span>
			<span class="brand-sub">380kV Substation Load-Balancing Desk</span>
		</div>
		<div class="top-right">
			<span class="sync-badge">
				<span class="hz-dot" aria-hidden="true"></span>
				<span>50.01 HZ</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>GRID</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="floor">
		<section class="hero-head">
			<div>
				<p class="eyebrow">HIGH-VOLTAGE DISPATCH · 380KV TRANSMISSION</p>
				<h1>Substation Load &amp; Frequency Desk</h1>
				<p class="lead">
					Balance regional transmission tie-lines, command primary frequency governors, and dispatch BESS spinning reserves.
				</p>
			</div>
			<div class="kpi-row">
				<div class="kpi lime-kpi">
					<span class="mono-k">GRID FREQ</span>
					<strong>50.01 Hz</strong>
				</div>
				<div class="kpi">
					<span class="mono-k">TOTAL LOAD</span>
					<strong>1,440 MW</strong>
				</div>
				<div class="kpi">
					<span class="mono-k">SHEDDING</span>
					<strong>{bays.filter((b) => b.status === 'Shedding').length} BAY</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="block" aria-label="Substation Bays">
				<div class="block-bar">
					<div class="tabs" role="tablist" aria-label="Bay status filter">
						{#each FILTERS as f (f)}
							<button
								type="button"
								role="tab"
								aria-selected={activeFilter === f}
								class={['tab-btn', { active: activeFilter === f }]}
								onclick={() => setFilter(f)}
							>
								{f}
							</button>
						{/each}
					</div>
					<span class="mono-note">{gridNotice}</span>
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
								<span class="mono-code">{bay.bayId} · {bay.freqHz}</span>
								<strong class="bay-corridor">{bay.corridor}</strong>
								<span class="mono-k">DISPATCH: {bay.loadMw}</span>
							</div>
							<span class={['state-pill', { online: bay.status === 'Online', shed: bay.status === 'Shedding' }]}>
								{bay.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-col" aria-label="Frequency Telemetry">
				<div class="block pad">
					<div class="head-line">
						<span class="mono-k">GRID FREQUENCY TRACE (HZ)</span>
						<span class="mono-code">±15 mHz</span>
					</div>
					<svg class="hz-svg" viewBox="0 0 320 88" role="img" aria-label="50Hz grid frequency deviation trace">
						<path d={freqChart.areaPath} fill="oklch(76% 0.22 128 / 0.28)" />
						<path d={freqChart.linePath} fill="none" stroke="oklch(12% 0.01 240)" stroke-width="2.4" />
						<line
							class="scope-sweep"
							x1="8"
							y1="4"
							x2="8"
							y2="84"
							stroke="oklch(56% 0.22 26)"
							stroke-width="2"
						/>
					</svg>
				</div>

				<div class="block pad">
					<div class="head-line">
						<span class="mono-k">3-PHASE TRANSFORMER LOAD</span>
						<span class="mono-code">380 KV</span>
					</div>
					<div class="phase-list">
						{#each PHASES as ph (ph.label)}
							<div>
								<div class="phase-top">
									<span class="mono-k">{ph.label}</span>
									<span class="mono-code">{ph.pct}%</span>
								</div>
								<div class="phase-track">
									<div class="phase-fill" style:width={`${ph.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeBay}
					<div class="block pad">
						<div class="head-line">
							<span class="mono-k">ACTIVE SUBSTATION</span>
							<span class="mono-code">{activeBay.bayId}</span>
						</div>
						<p class="unit-title">{activeBay.corridor}</p>
						<p class="unit-notes">{activeBay.notes}</p>
						<div class="btn-group">
							<button type="button" class="lime-btn" onclick={() => (drawerOpen = true)}>
								Breaker Drawer
							</button>
							<button type="button" class="dark-btn" onclick={syncSelected}>
								Sync 50Hz
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeBay}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Substation Breaker Controls">
			<div class="drawer-head">
				<div>
					<span class="mono-code">{activeBay.bayId}</span>
					<h2>{activeBay.corridor}</h2>
				</div>
				<button type="button" class="dark-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="unit-notes">{activeBay.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeBay.tieBreaker}
					class={['sw-row', { on: activeBay.tieBreaker }]}
					onclick={() => toggleGridSwitch(activeBay.id, 'tieBreaker')}
				>
					<span>380kV Tie-Line Breaker Closed</span>
					<span class="sw-box">{activeBay.tieBreaker ? 'CLOSED' : 'OPEN'}</span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBay.autoGovernor}
					class={['sw-row', { on: activeBay.autoGovernor }]}
					onclick={() => toggleGridSwitch(activeBay.id, 'autoGovernor')}
				>
					<span>Primary Frequency Governor</span>
					<span class="sw-box">{activeBay.autoGovernor ? 'AUTO' : 'MAN'}</span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBay.bessReserve}
					class={['sw-row', { on: activeBay.bessReserve }]}
					onclick={() => toggleGridSwitch(activeBay.id, 'bessReserve')}
				>
					<span>BESS Spinning Reserve Armed</span>
					<span class="sw-box">{activeBay.bessReserve ? 'ARMED' : 'OFF'}</span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Grid Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="TYPE DISPATCH COMMAND..."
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
						<span class="mono-code">{cmd.tag}</span>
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

	.grid-shell {
		--bg: oklch(92% 0.008 240);
		--card: oklch(98% 0.004 240);
		--ink: oklch(12% 0.01 240);
		--muted: oklch(40% 0.01 240);
		--lime: oklch(78% 0.22 128);
		--fault: oklch(58% 0.22 26);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--bg);
		color: var(--ink);
		font-family: 'Archivo Variable', system-ui, sans-serif;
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
		background: var(--card);
		border-bottom: 2px solid var(--ink);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.hz-stamp {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 800;
		background: var(--ink);
		color: var(--lime);
		padding: 5px 7px;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.96rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
		border-left: 2px solid var(--ink);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.sync-badge {
		display: none;
		align-items: center;
		gap: 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		background: var(--lime);
		border: 2px solid var(--ink);
		padding: 4px 8px;
	}

	.hz-dot {
		width: 8px;
		height: 8px;
		background: var(--ink);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border: 2px solid var(--ink);
		background: var(--lime);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		cursor: pointer;
	}

	.floor {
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
		margin-bottom: 18px;
	}

	.eyebrow {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(1.5rem, 3vw, 2.3rem);
		line-height: 1.12;
		min-height: 1.2em;
	}

	.lead {
		margin: 0;
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.5;
		max-width: 60ch;
		min-height: 2.8em;
	}

	.kpi-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 8px;
	}

	.kpi {
		background: var(--card);
		border: 2px solid var(--ink);
		padding: 10px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.lime-kpi {
		background: var(--lime);
	}

	.kpi strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.mono-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.block {
		background: var(--card);
		border: 2px solid var(--ink);
		box-shadow: 4px 4px 0 var(--ink);
		min-width: 0;
	}

	.pad {
		padding: 14px;
	}

	.block-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 10px 12px;
		border-bottom: 2px solid var(--ink);
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.tab-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 12px;
		border: 2px solid var(--ink);
		background: var(--bg);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--ink);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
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
		padding: 14px 12px;
		border: 0;
		border-bottom: 2px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.bay-row:last-child {
		border-bottom: 0;
	}

	.bay-row.selected {
		background: oklch(78% 0.22 128 / 0.2);
	}

	.bay-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.bay-corridor {
		font-size: 0.98rem;
		font-weight: 700;
	}

	.state-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 4px 10px;
		border: 2px solid var(--ink);
		background: var(--bg);
	}

	.state-pill.online {
		background: var(--lime);
	}

	.state-pill.shed {
		background: var(--fault);
		color: var(--card);
	}

	.side-col {
		display: flex;
		flex-direction: column;
		gap: 16px;
		min-width: 0;
	}

	.head-line {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10px;
	}

	.hz-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.phase-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.phase-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.phase-track {
		height: 10px;
		border: 2px solid var(--ink);
		background: var(--bg);
	}

	.phase-fill {
		height: 100%;
		background: var(--lime);
	}

	.unit-title {
		margin: 0 0 6px;
		font-weight: 700;
	}

	.unit-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-group {
		display: flex;
		gap: 8px;
	}

	.lime-btn,
	.dark-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border: 2px solid var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		cursor: pointer;
	}

	.lime-btn {
		background: var(--lime);
		color: var(--ink);
	}

	.dark-btn {
		background: var(--ink);
		color: var(--card);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(12% 0.01 240 / 0.55);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--card);
		border-left: 2px solid var(--ink);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: opacity 0.18s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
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
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 1.08rem;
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
		border: 2px solid var(--ink);
		background: var(--bg);
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.sw-box {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		padding: 3px 8px;
		border: 2px solid var(--ink);
		background: var(--card);
	}

	.sw-row.on .sw-box {
		background: var(--lime);
	}

	.palette {
		position: fixed;
		top: 84px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 50;
		width: min(500px, calc(100vw - 32px));
		background: var(--card);
		border: 2px solid var(--ink);
		box-shadow: 6px 6px 0 var(--ink);
		transition: opacity 0.16s ease, transform 0.2s ease;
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
		border-bottom: 2px solid var(--ink);
		background: var(--lime);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
	}

	.palette-item {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 14px;
		border: 0;
		border-bottom: 2px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.palette-item:last-child {
		border-bottom: 0;
	}

	@media (hover: hover) and (pointer: fine) {
		.bay-row:hover,
		.palette-item:hover {
			background: var(--bg);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.sync-badge {
			display: inline-flex;
		}
		.floor {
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
		.palette {
			transition: none;
		}
	}
</style>
