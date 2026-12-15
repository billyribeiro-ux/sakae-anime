<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type Discipline = 'All' | 'Structural' | 'Facade' | 'MEP' | 'Geotech';

	interface ChangeOrder {
		id: string;
		coCode: string;
		title: string;
		discipline: Exclude<Discipline, 'All'>;
		costDelta: string;
		marginFactor: string;
		peStamped: boolean;
		clashCleared: boolean;
		ifcSynced: boolean;
		notes: string;
	}

	const INITIAL_COS: ChangeOrder[] = [
		{
			id: 'tw-01',
			coCode: 'CO-408 · REV C',
			title: 'Core Shear Wall Transfer Beam Rebar +14%',
			discipline: 'Structural',
			costDelta: '+CHF 142,000',
			marginFactor: '1.68 SF',
			peStamped: true,
			clashCleared: true,
			ifcSynced: true,
			notes: 'Post-tensioned tendon profile updated at Level 14; finite-element deflection within L/480.'
		},
		{
			id: 'tw-02',
			coCode: 'CO-412 · REV B',
			title: 'Cantilever Mullion Thermal Break Revision',
			discipline: 'Facade',
			costDelta: '+CHF 38,500',
			marginFactor: '1.92 SF',
			peStamped: false,
			clashCleared: true,
			ifcSynced: true,
			notes: 'Wind-tunnel peak suction load requires 8mm stainless anchor plate on south elevation.'
		},
		{
			id: 'tw-03',
			coCode: 'CO-417 · REV A',
			title: 'Basement Chiller Plinth Penetration',
			discipline: 'MEP',
			costDelta: '+CHF 19,200',
			marginFactor: '1.54 SF',
			peStamped: false,
			clashCleared: false,
			ifcSynced: false,
			notes: 'Clash detected between 400mm chilled-water riser and mat foundation top steel.'
		},
		{
			id: 'tw-04',
			coCode: 'CO-421 · REV D',
			title: 'Secant Pile Wall Tie-Back Anchor Depth',
			discipline: 'Geotech',
			costDelta: '+CHF 94,000',
			marginFactor: '1.75 SF',
			peStamped: true,
			clashCleared: true,
			ifcSynced: true,
			notes: 'Inclinometer monitoring confirms 1.8mm lateral settlement; approved by municipal geotech.'
		}
	];

	const LOAD_MARGIN = [1.52, 1.56, 1.61, 1.58, 1.64, 1.68, 1.72, 1.66, 1.71, 1.75, 1.69, 1.74];
	const CORES = [
		{ name: 'NORTH CORE · WIND', load: 74 },
		{ name: 'TRANSFER L14 · SHEAR', load: 86 },
		{ name: 'MAT SLAB · BEARING', load: 62 }
	];
	const FILTERS: Discipline[] = ['All', 'Structural', 'Facade', 'MEP', 'Geotech'];

	let orders = $state<ChangeOrder[]>(INITIAL_COS.map((o) => ({ ...o })));
	let activeFilter = $state<Discipline>('All');
	let selectedId = $state<string>(INITIAL_COS[0]?.id ?? 'tw-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let bimStatus = $state('IFC 4.3 federated model synced · 1 clash open');

	const visibleOrders = $derived.by(() =>
		activeFilter === 'All' ? orders : orders.filter((o) => o.discipline === activeFilter)
	);

	const activeOrder = $derived.by(
		() => orders.find((o) => o.id === selectedId) ?? orders[0] ?? INITIAL_COS[0]
	);

	const loadCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, LOAD_MARGIN.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([1.4, 1.85]).range([h - 10, 10]);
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
			linePath: l(LOAD_MARGIN) ?? '',
			areaPath: a(LOAD_MARGIN) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 't1', label: 'Filter Structural discipline COs', tag: 'STR', run: () => setFilter('Structural') },
		{ id: 't2', label: 'Inspect MEP clash items', tag: 'MEP', run: () => setFilter('MEP') },
		{ id: 't3', label: 'Show all BIM change orders', tag: 'ALL', run: () => setFilter('All') },
		{ id: 't4', label: 'Apply PE structural stamp to selected', tag: 'STAMP', run: () => stampSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: Discipline) {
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

	function stampSelected() {
		const target = activeOrder;
		if (!target) return;
		orders = orders.map((o) =>
			o.id === target.id ? { ...o, peStamped: true, clashCleared: true, ifcSynced: true } : o
		);
		bimStatus = `PE Stamp applied to ${target.coCode} · IFC synced`;
	}

	function toggleFlag(id: string, key: 'peStamped' | 'clashCleared' | 'ifcSynced') {
		orders = orders.map((o) => (o.id === id ? { ...o, [key]: !o[key] } : o));
		bimStatus = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountBim: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.brass-dot', {
				opacity: 0.35,
				duration: 1.3,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.datum-line', {
				x: 294,
				duration: 4.2,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.stress-fill', {
				scaleX: 0.9,
				transformOrigin: 'left center',
				duration: 1.7,
				stagger: { each: 0.34, repeat: -1, yoyo: true },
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

<div class="concrete-shell" {@attach mountBim}>
	<header class="topbar">
		<div class="brand">
			<span class="truss-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6">
					<path d="M3 16L10 4l7 12H3z" />
					<path d="M6.5 10h7" />
				</svg>
			</span>
			<span class="brand-name">Tragwerk Desk</span>
			<span class="brand-sub">Structural BIM Change-Order Console · IFC 4.3</span>
		</div>
		<div class="top-right">
			<span class="sync-pill">
				<span class="brass-dot" aria-hidden="true"></span>
				<span>REVIT · IFC SYNC</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Index</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="studio-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">STRUCTURAL ENGINEERING · CHANGE-ORDER DESK</p>
				<h1>BIM Revision &amp; Load-Path Control</h1>
				<p class="lead">
					Audit structural change orders, verify safety-factor margins, and issue PE signoffs across federated concrete and steel packages.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">PE STAMPED</span>
					<strong>{orders.filter((o) => o.peStamped).length} / {orders.length}</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">MIN SAFETY FACTOR</span>
					<strong>1.54 SF</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">NET DELTA</span>
					<strong>+CHF 293K</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="slab-card" aria-label="Change Order Ledger">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Discipline filter">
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
					<span class="mono-note">{bimStatus}</span>
				</div>

				<div class="co-list">
					{#each visibleOrders as co (co.id)}
						<button
							type="button"
							class={['co-row', { selected: activeOrder?.id === co.id }]}
							onclick={() => {
								selectedId = co.id;
								drawerOpen = true;
							}}
						>
							<div class="co-left">
								<span class="mono-brass">{co.coCode} · {co.discipline}</span>
								<strong class="co-title">{co.title}</strong>
								<span class="mono-k">{co.costDelta} · {co.marginFactor}</span>
							</div>
							<span class={['stamp-pill', { stamped: co.peStamped }]}>
								{co.peStamped ? 'PE Stamped' : 'Review'}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Structural Telemetry">
				<div class="slab-card pad">
					<div class="panel-top">
						<span class="mono-k">LOAD SAFETY MARGIN (SF)</span>
						<span class="mono-brass">EUROCODE 2</span>
					</div>
					<svg class="sf-svg" viewBox="0 0 320 88" role="img" aria-label="Structural load safety margin curve">
						<path d={loadCurve.areaPath} fill="oklch(73% 0.11 82 / 0.18)" />
						<path d={loadCurve.linePath} fill="none" stroke="oklch(75% 0.11 82)" stroke-width="2" />
						<line
							class="datum-line"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(88% 0.04 82 / 0.6)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="slab-card pad">
					<div class="panel-top">
						<span class="mono-k">CORE STRESS UTILIZATION</span>
						<span class="mono-brass">3 ZONES</span>
					</div>
					<div class="stress-list">
						{#each CORES as core (core.name)}
							<div>
								<div class="stress-top">
									<span class="mono-k">{core.name}</span>
									<span class="mono-brass">{core.load}%</span>
								</div>
								<div class="stress-track">
									<div class="stress-fill" style:width={`${core.load}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeOrder}
					<div class="slab-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED PACKAGE</span>
							<span class="mono-brass">{activeOrder.coCode}</span>
						</div>
						<p class="pkg-title">{activeOrder.title}</p>
						<p class="pkg-notes">{activeOrder.notes}</p>
						<div class="btn-row">
							<button type="button" class="brass-btn" onclick={() => (drawerOpen = true)}>
								Signoff Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={stampSelected}>
								PE Stamp
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeOrder}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Change Order Signoff">
			<div class="drawer-head">
				<div>
					<span class="mono-brass">{activeOrder.coCode}</span>
					<h2>{activeOrder.title}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="pkg-notes">{activeOrder.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeOrder.peStamped}
					class={['sw-row', { on: activeOrder.peStamped }]}
					onclick={() => toggleFlag(activeOrder.id, 'peStamped')}
				>
					<span>Principal Structural PE Stamp</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeOrder.clashCleared}
					class={['sw-row', { on: activeOrder.clashCleared }]}
					onclick={() => toggleFlag(activeOrder.id, 'clashCleared')}
				>
					<span>MEP / Structural Clash Cleared</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeOrder.ifcSynced}
					class={['sw-row', { on: activeOrder.ifcSynced }]}
					onclick={() => toggleFlag(activeOrder.id, 'ifcSynced')}
				>
					<span>Published to Federated IFC 4.3</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="BIM Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search BIM actions..."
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
						<span class="mono-brass">{cmd.tag}</span>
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

	.concrete-shell {
		--bg: oklch(21% 0.008 75);
		--slab: oklch(26% 0.01 75);
		--slab-hi: oklch(31% 0.011 75);
		--border: oklch(38% 0.012 75);
		--ink: oklch(93% 0.012 85);
		--muted: oklch(72% 0.012 80);
		--brass: oklch(74% 0.11 82);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--bg);
		color: var(--ink);
		font-family: 'Inter Variable', system-ui, sans-serif;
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
		background: oklch(23% 0.009 75 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.truss-mark {
		width: 30px;
		height: 30px;
		border-radius: 4px;
		border: 1px solid var(--brass);
		color: var(--brass);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Space Grotesk Variable', sans-serif;
		font-weight: 700;
		font-size: 1.05rem;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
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

	.sync-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
		padding: 0 10px;
		height: 32px;
		border-radius: 6px;
		border: 1px solid oklch(74% 0.11 82 / 0.4);
	}

	.brass-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--brass);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-radius: 6px;
		border: 1px solid var(--border);
		background: var(--slab);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
	}

	.studio-main {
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
		letter-spacing: 0.1em;
		color: var(--brass);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Space Grotesk Variable', sans-serif;
		font-size: clamp(1.75rem, 3.2vw, 2.5rem);
		line-height: 1.08;
		min-height: 1.15em;
	}

	.lead {
		margin: 0;
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.5;
		max-width: 60ch;
		min-height: 2.8em;
	}

	.kpi-strip {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 10px;
	}

	.kpi-tile {
		background: var(--slab);
		border: 1px solid var(--border);
		border-radius: 8px;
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

	.mono-brass {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.slab-card {
		background: var(--slab);
		border: 1px solid var(--border);
		border-radius: 10px;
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
		border-radius: 6px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.filter-btn.active {
		border-color: var(--brass);
		background: oklch(74% 0.11 82 / 0.16);
		color: var(--ink);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.co-row {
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

	.co-row:last-child {
		border-bottom: 0;
	}

	.co-row.selected {
		background: oklch(74% 0.11 82 / 0.08);
	}

	.co-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.co-title {
		font-size: 0.95rem;
		font-weight: 600;
	}

	.stamp-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 6px;
		border: 1px solid var(--border);
		color: var(--muted);
	}

	.stamp-pill.stamped {
		border-color: var(--brass);
		color: var(--brass);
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

	.sf-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.stress-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.stress-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.stress-track {
		height: 7px;
		border-radius: 4px;
		background: var(--slab-hi);
		overflow: hidden;
	}

	.stress-fill {
		height: 100%;
		background: var(--brass);
	}

	.pkg-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.pkg-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.brass-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 6px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.brass-btn {
		border: 1px solid var(--brass);
		background: oklch(74% 0.11 82 / 0.2);
		color: var(--ink);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--slab-hi);
		color: var(--ink);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(10% 0.005 75 / 0.65);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--slab);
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
		font-family: 'Space Grotesk Variable', sans-serif;
		font-size: 1.25rem;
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
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--slab-hi);
		color: var(--ink);
		font: inherit;
		font-size: 0.85rem;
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
		background: var(--brass);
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
		background: var(--slab);
		border: 1px solid var(--brass);
		border-radius: 10px;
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
		background: var(--slab-hi);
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
		.co-row:hover,
		.palette-item:hover {
			background: var(--slab-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.sync-pill {
			display: inline-flex;
		}
		.studio-main {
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
