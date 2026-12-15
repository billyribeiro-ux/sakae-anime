<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveStepAfter, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type FreightStatus = 'All' | 'Cleared' | 'Customs Hold' | 'In Transit' | 'Priority';

	interface Waybill {
		id: string;
		awb: string;
		corridor: string;
		cargo: string;
		weightKg: string;
		status: Exclude<FreightStatus, 'All'>;
		bondedRelease: boolean;
		coldChain: boolean;
		ediFiled: boolean;
		notes: string;
	}

	const INITIAL_BILLS: Waybill[] = [
		{
			id: 'sz-01',
			awb: 'AWB 724-904182',
			corridor: 'ZRH → SIN · AIR',
			cargo: 'Precision Horology Components',
			weightKg: '1,420 kg',
			status: 'Priority',
			bondedRelease: true,
			coldChain: false,
			ediFiled: true,
			notes: 'Pre-cleared via Swiss e-dec export; loaded into ULD AKE-4421 on LX176.'
		},
		{
			id: 'sz-02',
			awb: 'CMR 881-440219',
			corridor: 'BSL → RTM · RAIL',
			cargo: 'Biopharma Cold-Chain Batch #19',
			weightKg: '8,640 kg',
			status: 'In Transit',
			bondedRelease: true,
			coldChain: true,
			ediFiled: true,
			notes: 'Active reefer container holding +4.2°C along Rhine corridor; ETA Rotterdam 19:40 CET.'
		},
		{
			id: 'sz-03',
			awb: 'AWB 724-904210',
			corridor: 'ZRH → JFK · AIR',
			cargo: 'Optical Metrology Lenses',
			weightKg: '610 kg',
			status: 'Customs Hold',
			bondedRelease: false,
			coldChain: false,
			ediFiled: true,
			notes: 'US CBP requesting updated Harmonized Tariff Schedule subheading for optical glass.'
		},
		{
			id: 'sz-04',
			awb: 'BOL 509-118802',
			corridor: 'GEN → HAM · INTERMODAL',
			cargo: 'CNC Spindle Assemblies',
			weightKg: '12,300 kg',
			status: 'Cleared',
			bondedRelease: true,
			coldChain: false,
			ediFiled: true,
			notes: 'EU T1 transit bond discharged cleanly at Hamburg terminal gate 4.'
		}
	];

	const TRANSIT_INDEX = [88, 91, 86, 93, 95, 92, 96, 94, 97, 95, 98, 96];
	const HUBS = [
		{ hub: 'ZRH · AIR CARGO', pct: 84 },
		{ hub: 'RTM · EUROPOORT', pct: 76 },
		{ hub: 'SIN · CHANGI', pct: 91 }
	];
	const FILTERS: FreightStatus[] = ['All', 'Cleared', 'Customs Hold', 'In Transit', 'Priority'];

	let bills = $state<Waybill[]>(INITIAL_BILLS.map((b) => ({ ...b })));
	let activeFilter = $state<FreightStatus>('All');
	let selectedId = $state<string>(INITIAL_BILLS[0]?.id ?? 'sz-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let dispatchNote = $state('EDI · e-dec customs link nominal · 1 hold');

	const visibleBills = $derived.by(() =>
		activeFilter === 'All' ? bills : bills.filter((b) => b.status === activeFilter)
	);

	const activeBill = $derived.by(
		() => bills.find((b) => b.id === selectedId) ?? bills[0] ?? INITIAL_BILLS[0]
	);

	const transitChart = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, TRANSIT_INDEX.length - 1])
			.range([6, w - 6]);
		const y = scaleLinear().domain([80, 100]).range([h - 8, 8]);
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
			linePath: l(TRANSIT_INDEX) ?? '',
			areaPath: a(TRANSIT_INDEX) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'f1', label: 'Isolate customs holds', tag: 'HOLD', run: () => setFilter('Customs Hold') },
		{ id: 'f2', label: 'Filter priority air freight', tag: 'AIR', run: () => setFilter('Priority') },
		{ id: 'f3', label: 'Show complete freight manifest', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'f4', label: 'Issue bonded release for selected', tag: 'CLEAR', run: () => releaseSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: FreightStatus) {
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

	function releaseSelected() {
		const target = activeBill;
		if (!target) return;
		bills = bills.map((b) =>
			b.id === target.id ? { ...b, status: 'Cleared', bondedRelease: true, ediFiled: true } : b
		);
		dispatchNote = `Cleared ${target.awb} · bonded release issued`;
	}

	function toggleBillFlag(id: string, key: 'bondedRelease' | 'coldChain' | 'ediFiled') {
		bills = bills.map((b) => (b.id === id ? { ...b, [key]: !b[key] } : b));
		dispatchNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountFreight: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.edi-dot', {
				opacity: 0.28,
				duration: 1.0,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.dispatch-sweep', {
				x: 298,
				duration: 3.8,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.hub-fill', {
				scaleX: 0.87,
				transformOrigin: 'left center',
				duration: 1.5,
				stagger: { each: 0.3, repeat: -1, yoyo: true },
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

<div class="freight-shell" {@attach mountFreight}>
	<header class="topbar">
		<div class="brand">
			<span class="zrh-tag" aria-hidden="true">ZRH</span>
			<span class="brand-name">Spedition ZRH</span>
			<span class="brand-sub">Global Intermodal Freight &amp; Customs Dispatch</span>
		</div>
		<div class="top-right">
			<span class="edi-chip">
				<span class="edi-dot" aria-hidden="true"></span>
				<span>EDI LIVE</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Dispatch</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="sheet">
		<section class="hero-head">
			<div>
				<p class="kicker">02 / INTERMODAL FREIGHT &amp; CUSTOMS MANIFEST</p>
				<h1>Corridor Dispatch &amp; Bonded Clearance</h1>
				<p class="lead">
					Coordinate air, rail, and cold-chain consignments across Zurich, Rotterdam, and Singapore with real-time customs release.
				</p>
			</div>
			<div class="stat-grid">
				<div class="stat-box">
					<span class="mono-k">ON-TIME SLA</span>
					<strong>96.4%</strong>
				</div>
				<div class="stat-box">
					<span class="mono-k">CUSTOMS HOLDS</span>
					<strong class="cobalt-ink">{bills.filter((b) => b.status === 'Customs Hold').length}</strong>
				</div>
				<div class="stat-box">
					<span class="mono-k">ACTIVE MASS</span>
					<strong>22.9 T</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="manifest-col" aria-label="Freight Waybill Manifest">
				<div class="toolbar">
					<div class="tabs" role="tablist" aria-label="Freight status filter">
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
					<span class="mono-note">{dispatchNote}</span>
				</div>

				<div class="rows">
					{#each visibleBills as bill (bill.id)}
						<button
							type="button"
							class={['bill-row', { selected: activeBill?.id === bill.id }]}
							onclick={() => {
								selectedId = bill.id;
								drawerOpen = true;
							}}
						>
							<div class="row-left">
								<span class="mono-cobalt">{bill.awb} · {bill.corridor}</span>
								<strong class="row-title">{bill.cargo}</strong>
								<span class="mono-k">WEIGHT: {bill.weightKg}</span>
							</div>
							<span class={['status-tag', { hold: bill.status === 'Customs Hold', prio: bill.status === 'Priority' }]}>
								{bill.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="rail-col" aria-label="Corridor Telemetry">
				<div class="box">
					<div class="box-head">
						<span class="mono-k">CORRIDOR ON-TIME INDEX (%)</span>
						<span class="mono-cobalt">96.4%</span>
					</div>
					<svg class="chart-svg" viewBox="0 0 320 88" role="img" aria-label="Corridor transit index step chart">
						<path d={transitChart.areaPath} fill="oklch(48% 0.18 258 / 0.12)" />
						<path d={transitChart.linePath} fill="none" stroke="oklch(48% 0.18 258)" stroke-width="2" />
						<line
							class="dispatch-sweep"
							x1="8"
							y1="4"
							x2="8"
							y2="84"
							stroke="oklch(14% 0.01 255)"
							stroke-width="1.5"
						/>
					</svg>
				</div>

				<div class="box">
					<div class="box-head">
						<span class="mono-k">TERMINAL GATE THROUGHPUT</span>
						<span class="mono-cobalt">3 HUBS</span>
					</div>
					<div class="hubs">
						{#each HUBS as h (h.hub)}
							<div>
								<div class="hub-top">
									<span class="mono-k">{h.hub}</span>
									<span class="mono-cobalt">{h.pct}%</span>
								</div>
								<div class="hub-track">
									<div class="hub-fill" style:width={`${h.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeBill}
					<div class="box">
						<div class="box-head">
							<span class="mono-k">ACTIVE WAYBILL</span>
							<span class="mono-cobalt">{activeBill.awb}</span>
						</div>
						<p class="bill-title">{activeBill.cargo}</p>
						<p class="bill-memo">{activeBill.notes}</p>
						<div class="btn-row">
							<button type="button" class="solid-btn" onclick={() => (drawerOpen = true)}>
								Customs Drawer
							</button>
							<button type="button" class="outline-btn" onclick={releaseSelected}>
								Release
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeBill}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Waybill Inspector">
			<div class="drawer-top">
				<div>
					<span class="mono-cobalt">{activeBill.awb}</span>
					<h2>{activeBill.cargo}</h2>
				</div>
				<button type="button" class="outline-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="bill-memo">{activeBill.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeBill.bondedRelease}
					class={['toggle-row', { on: activeBill.bondedRelease }]}
					onclick={() => toggleBillFlag(activeBill.id, 'bondedRelease')}
				>
					<span>T1 Bonded Customs Release</span>
					<span class="t-track"><span class="t-knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBill.coldChain}
					class={['toggle-row', { on: activeBill.coldChain }]}
					onclick={() => toggleBillFlag(activeBill.id, 'coldChain')}
				>
					<span>Active +4°C Cold-Chain Telemetry</span>
					<span class="t-track"><span class="t-knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBill.ediFiled}
					class={['toggle-row', { on: activeBill.ediFiled }]}
					onclick={() => toggleBillFlag(activeBill.id, 'ediFiled')}
				>
					<span>Swiss e-dec EDI Manifest Filed</span>
					<span class="t-track"><span class="t-knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Dispatch Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search freight actions..."
				bind:value={paletteQuery}
			/>
			<div>
				{#each matchingCommands as cmd (cmd.id)}
					<button
						type="button"
						class="palette-row"
						onclick={() => {
							cmd.run();
							paletteOpen = false;
						}}
					>
						<span>{cmd.label}</span>
						<span class="mono-cobalt">{cmd.tag}</span>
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

	.freight-shell {
		--paper: oklch(98% 0.003 90);
		--surface: oklch(99.8% 0.001 90);
		--ink: oklch(14% 0.01 255);
		--muted: oklch(44% 0.01 255);
		--rule: oklch(18% 0.01 255);
		--hairline: oklch(85% 0.006 250);
		--cobalt: oklch(48% 0.18 258);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--paper);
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
		background: var(--surface);
		border-bottom: 1.5px solid var(--rule);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.zrh-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		background: var(--cobalt);
		color: var(--surface);
		padding: 5px 7px;
		flex-shrink: 0;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.05rem;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
		border-left: 1px solid var(--hairline);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.edi-chip {
		display: none;
		align-items: center;
		gap: 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cobalt);
	}

	.edi-dot {
		width: 8px;
		height: 8px;
		background: var(--cobalt);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border: 1px solid var(--rule);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cobalt);
	}

	.sheet {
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
		padding-bottom: 18px;
		margin-bottom: 18px;
		border-bottom: 1.5px solid var(--rule);
	}

	.kicker {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		color: var(--cobalt);
	}

	h1 {
		margin: 0 0 8px;
		font-size: clamp(1.75rem, 3.2vw, 2.5rem);
		line-height: 1.08;
		letter-spacing: -0.02em;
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

	.stat-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border: 1px solid var(--rule);
		background: var(--surface);
	}

	.stat-box {
		padding: 12px;
		border-right: 1px solid var(--hairline);
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.stat-box:last-child {
		border-right: 0;
	}

	.stat-box strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.02rem;
	}

	.cobalt-ink {
		color: var(--cobalt);
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.mono-cobalt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cobalt);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.manifest-col,
	.box {
		background: var(--surface);
		border: 1px solid var(--rule);
		min-width: 0;
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 10px 12px;
		border-bottom: 1px solid var(--rule);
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
		border: 1px solid var(--hairline);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--cobalt);
		border-color: var(--cobalt);
		color: var(--surface);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.bill-row {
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
		border-bottom: 1px solid var(--hairline);
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.bill-row:last-child {
		border-bottom: 0;
	}

	.bill-row.selected {
		background: oklch(48% 0.18 258 / 0.06);
	}

	.row-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.row-title {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.status-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 8px;
		border: 1px solid var(--rule);
	}

	.status-tag.hold {
		border-color: oklch(55% 0.22 27);
		color: oklch(55% 0.22 27);
	}

	.status-tag.prio {
		background: var(--cobalt);
		border-color: var(--cobalt);
		color: var(--surface);
	}

	.rail-col {
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
	}

	.box {
		padding: 14px;
	}

	.box-head {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10px;
	}

	.chart-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.hubs {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.hub-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.hub-track {
		height: 7px;
		background: var(--hairline);
	}

	.hub-fill {
		height: 100%;
		background: var(--cobalt);
	}

	.bill-title {
		margin: 0 0 6px;
		font-weight: 700;
	}

	.bill-memo {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.solid-btn,
	.outline-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		font: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}

	.solid-btn {
		border: 1px solid var(--cobalt);
		background: var(--cobalt);
		color: var(--surface);
	}

	.outline-btn {
		border: 1px solid var(--rule);
		background: var(--surface);
		color: var(--ink);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(14% 0.01 255 / 0.42);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--surface);
		border-left: 1.5px solid var(--rule);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: opacity 0.2s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
	}

	@starting-style {
		.drawer {
			opacity: 0;
			transform: translateX(24px);
		}
	}

	.drawer-top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 10px;
	}

	.drawer-top h2 {
		margin: 4px 0 0;
		font-size: 1.25rem;
	}

	.switches {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.toggle-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 12px;
		border: 1px solid var(--rule);
		background: var(--paper);
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	.t-track {
		width: 40px;
		height: 22px;
		background: var(--hairline);
		padding: 2px;
		display: inline-flex;
		align-items: center;
	}

	.toggle-row.on .t-track {
		background: var(--cobalt);
	}

	.t-knob {
		width: 18px;
		height: 18px;
		background: var(--surface);
		transition: transform 0.18s ease;
	}

	.toggle-row.on .t-knob {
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
		border: 1.5px solid var(--rule);
		transition: opacity 0.18s ease, transform 0.2s ease;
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
		border-bottom: 1px solid var(--rule);
		background: var(--paper);
		color: var(--ink);
		font: inherit;
	}

	.palette-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--hairline);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.bill-row:hover,
		.palette-row:hover {
			background: oklch(48% 0.18 258 / 0.05);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.edi-chip {
			display: inline-flex;
		}
		.sheet {
			padding: 24px 24px 48px;
		}
		.hero-head {
			grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
			align-items: end;
		}
	}

	@media (min-width: 1024px) {
		.workspace-grid {
			grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.9fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.drawer,
		.palette,
		.t-knob {
			transition: none;
		}
	}
</style>
