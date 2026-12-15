<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type AuditStage = 'All' | 'Verified' | 'LiDAR Scan' | 'Field Audit' | 'Issued';

	interface ForestParcel {
		id: string;
		parcelId: string;
		biome: string;
		areaHa: string;
		tco2Yr: string;
		status: Exclude<AuditStage, 'All'>;
		lidarMatched: boolean;
		bufferPool: boolean;
		registryMinted: boolean;
		notes: string;
	}

	const INITIAL_PARCELS: ForestParcel[] = [
		{
			id: 'sl-01',
			parcelId: 'MRV-CR-104',
			biome: 'Osa Cloud Forest Corridor — Costa Rica',
			areaHa: '4,820 ha',
			tco2Yr: '28,400 tCO2e/yr',
			status: 'Verified',
			lidarMatched: true,
			bufferPool: true,
			registryMinted: false,
			notes: 'GEDI airborne LiDAR confirms +4.2% above-ground canopy biomass gain over 24-month baseline.'
		},
		{
			id: 'sl-02',
			parcelId: 'MRV-NO-219',
			biome: 'Trøndelag Old-Growth Spruce — Norway',
			areaHa: '6,150 ha',
			tco2Yr: '19,800 tCO2e/yr',
			status: 'LiDAR Scan',
			lidarMatched: true,
			bufferPool: true,
			registryMinted: false,
			notes: 'Sentinel-2 multispectral pass complete; soil organic carbon core samples queued.'
		},
		{
			id: 'sl-03',
			parcelId: 'MRV-PE-308',
			biome: 'Madre de Dios Riparian Buffer — Peru',
			areaHa: '9,400 ha',
			tco2Yr: '61,200 tCO2e/yr',
			status: 'Field Audit',
			lidarMatched: false,
			bufferPool: true,
			registryMinted: false,
			notes: 'Independent ground-truth plot crew auditing 42 permanent circular sample plots.'
		},
		{
			id: 'sl-04',
			parcelId: 'MRV-NZ-412',
			biome: 'Fiordland Native Beech Regeneration — NZ',
			areaHa: '3,290 ha',
			tco2Yr: '14,600 tCO2e/yr',
			status: 'Issued',
			lidarMatched: true,
			bufferPool: true,
			registryMinted: true,
			notes: '14,600 removal credits serialized with 18% permanence buffer pool locked.'
		}
	];

	const BIOMASS_SERIES = [82, 86, 89, 91, 95, 98, 102, 106, 111, 115, 119, 124];
	const CANOPY_METRICS = [
		{ name: 'LIDAR CANOPY COVER', pct: 91 },
		{ name: 'BUFFER POOL LOCK', pct: 86 },
		{ name: 'SENSOR MESH UPTIME', pct: 95 }
	];
	const FILTERS: AuditStage[] = ['All', 'Verified', 'LiDAR Scan', 'Field Audit', 'Issued'];

	let parcels = $state<ForestParcel[]>(INITIAL_PARCELS.map((p) => ({ ...p })));
	let activeFilter = $state<AuditStage>('All');
	let selectedId = $state<string>(INITIAL_PARCELS[0]?.id ?? 'sl-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let mrvNote = $state('23,660 ha monitored · 124k tCO2e/yr verified');

	const visibleParcels = $derived.by(() =>
		activeFilter === 'All' ? parcels : parcels.filter((p) => p.status === activeFilter)
	);

	const activeParcel = $derived.by(
		() => parcels.find((p) => p.id === selectedId) ?? parcels[0] ?? INITIAL_PARCELS[0]
	);

	const biomassChart = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, BIOMASS_SERIES.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([75, 130]).range([h - 10, 10]);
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
			linePath: l(BIOMASS_SERIES) ?? '',
			areaPath: a(BIOMASS_SERIES) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'y1', label: 'Filter parcels in Field Audit', tag: 'AUDIT', run: () => setFilter('Field Audit') },
		{ id: 'y2', label: 'Filter active LiDAR scans', tag: 'LIDAR', run: () => setFilter('LiDAR Scan') },
		{ id: 'y3', label: 'Show complete MRV ledger', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'y4', label: 'Serialize & issue selected parcel', tag: 'MINT', run: () => issueSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: AuditStage) {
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

	function issueSelected() {
		const target = activeParcel;
		if (!target) return;
		parcels = parcels.map((p) =>
			p.id === target.id
				? { ...p, status: 'Issued', lidarMatched: true, bufferPool: true, registryMinted: true }
				: p
		);
		mrvNote = `Serialized carbon credits for ${target.parcelId}`;
	}

	function toggleParcelFlag(id: string, key: 'lidarMatched' | 'bufferPool' | 'registryMinted') {
		parcels = parcels.map((p) => (p.id === id ? { ...p, [key]: !p[key] } : p));
		mrvNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountSylva: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.canopy-dot', {
				opacity: 0.35,
				duration: 1.5,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.lidar-sweep', {
				x: 294,
				duration: 4.8,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.canopy-fill', {
				scaleX: 0.9,
				transformOrigin: 'left center',
				duration: 1.8,
				stagger: { each: 0.36, repeat: -1, yoyo: true },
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

<div class="sylva-shell" {@attach mountSylva}>
	<header class="topbar">
		<div class="brand">
			<span class="canopy-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6">
					<path d="M10 3L4 12h4l-2 5h8l-2-5h4L10 3z" />
				</svg>
			</span>
			<span class="brand-name">Sylva Ledger</span>
			<span class="brand-sub">Carbon Forest MRV &amp; LiDAR Verification</span>
		</div>
		<div class="top-right">
			<span class="mrv-pill">
				<span class="canopy-dot" aria-hidden="true"></span>
				<span>LIDAR SYNC</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Registry</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="sylva-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">CARBON REMOVAL MRV · SATELLITE LIDAR AUDIT</p>
				<h1>Biomass Sequestration &amp; Parcel Ledger</h1>
				<p class="lead">
					Verify forest carbon removal parcels via airborne LiDAR, manage permanence buffer pools, and issue serialized registry credits.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">VERIFIED AREA</span>
					<strong>23,660 ha</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">ANNUAL REMOVAL</span>
					<strong>124K tCO2e</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">BUFFER POOL</span>
					<strong>18.0%</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="sage-card" aria-label="Forest Parcel Registry">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Audit stage filter">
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
					<span class="mono-note">{mrvNote}</span>
				</div>

				<div class="parcel-list">
					{#each visibleParcels as p (p.id)}
						<button
							type="button"
							class={['parcel-row', { selected: activeParcel?.id === p.id }]}
							onclick={() => {
								selectedId = p.id;
								drawerOpen = true;
							}}
						>
							<div class="parcel-left">
								<span class="mono-em">{p.parcelId} · {p.areaHa}</span>
								<strong class="parcel-biome">{p.biome}</strong>
								<span class="mono-k">SEQUESTRATION: {p.tco2Yr}</span>
							</div>
							<span class={['audit-badge', { issued: p.status === 'Issued', field: p.status === 'Field Audit' }]}>
								{p.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Biomass Telemetry">
				<div class="sage-card pad">
					<div class="panel-top">
						<span class="mono-k">CUMULATIVE BIOMASS (K tCO2e)</span>
						<span class="mono-em">+4.2% YOY</span>
					</div>
					<svg class="bio-svg" viewBox="0 0 320 88" role="img" aria-label="Biomass carbon accrual curve">
						<path d={biomassChart.areaPath} fill="oklch(52% 0.14 148 / 0.16)" />
						<path d={biomassChart.linePath} fill="none" stroke="oklch(52% 0.14 148)" stroke-width="2" />
						<line
							class="lidar-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(20% 0.04 150 / 0.45)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="sage-card pad">
					<div class="panel-top">
						<span class="mono-k">CANOPY &amp; SENSOR INTEGRITY</span>
						<span class="mono-em">3 SIGNALS</span>
					</div>
					<div class="canopy-list">
						{#each CANOPY_METRICS as cm (cm.name)}
							<div>
								<div class="canopy-top">
									<span class="mono-k">{cm.name}</span>
									<span class="mono-em">{cm.pct}%</span>
								</div>
								<div class="canopy-track">
									<div class="canopy-fill" style:width={`${cm.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeParcel}
					<div class="sage-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED PARCEL</span>
							<span class="mono-em">{activeParcel.parcelId}</span>
						</div>
						<p class="parcel-detail-title">{activeParcel.biome}</p>
						<p class="parcel-notes">{activeParcel.notes}</p>
						<div class="btn-row">
							<button type="button" class="pine-btn" onclick={() => (drawerOpen = true)}>
								MRV Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={issueSelected}>
								Issue Credits
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeParcel}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Parcel MRV Verification">
			<div class="drawer-head">
				<div>
					<span class="mono-em">{activeParcel.parcelId}</span>
					<h2>{activeParcel.biome}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="parcel-notes">{activeParcel.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeParcel.lidarMatched}
					class={['sw-row', { on: activeParcel.lidarMatched }]}
					onclick={() => toggleParcelFlag(activeParcel.id, 'lidarMatched')}
				>
					<span>Airborne LiDAR Canopy Baseline Matched</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeParcel.bufferPool}
					class={['sw-row', { on: activeParcel.bufferPool }]}
					onclick={() => toggleParcelFlag(activeParcel.id, 'bufferPool')}
				>
					<span>18% Permanence Buffer Pool Locked</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeParcel.registryMinted}
					class={['sw-row', { on: activeParcel.registryMinted }]}
					onclick={() => toggleParcelFlag(activeParcel.id, 'registryMinted')}
				>
					<span>Registry Removal Credits Serialized</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="MRV Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search verification actions..."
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
						<span class="mono-em">{cmd.tag}</span>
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

	.sylva-shell {
		--bg: oklch(95.5% 0.018 130);
		--sage: oklch(91% 0.022 132);
		--card: oklch(98% 0.01 130);
		--border: oklch(83% 0.024 134);
		--pine: oklch(20% 0.04 150);
		--muted: oklch(44% 0.03 145);
		--emerald: oklch(50% 0.14 148);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--bg);
		color: var(--pine);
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
		background: oklch(97% 0.014 130 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.canopy-mark {
		width: 30px;
		height: 30px;
		border-radius: 999px;
		border: 1px solid var(--emerald);
		color: var(--emerald);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Fraunces Variable', Georgia, serif;
		font-weight: 600;
		font-size: 1.24rem;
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

	.mrv-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--emerald);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(50% 0.14 148 / 0.35);
	}

	.canopy-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--emerald);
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
		background: var(--card);
		color: var(--pine);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--emerald);
	}

	.sylva-main {
		max-width: 1360px;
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
		color: var(--emerald);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-weight: 500;
		font-size: clamp(1.85rem, 3.4vw, 2.7rem);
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
		background: var(--card);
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

	.mono-em {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--emerald);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.sage-card {
		background: var(--card);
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
		background: var(--pine);
		border-color: var(--pine);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.parcel-row {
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
		color: var(--pine);
		font: inherit;
		cursor: pointer;
	}

	.parcel-row:last-child {
		border-bottom: 0;
	}

	.parcel-row.selected {
		background: oklch(50% 0.14 148 / 0.08);
	}

	.parcel-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.parcel-biome {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.audit-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.audit-badge.issued {
		border-color: var(--emerald);
		color: var(--emerald);
	}

	.audit-badge.field {
		background: var(--sage);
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

	.bio-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.canopy-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.canopy-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.canopy-track {
		height: 7px;
		border-radius: 999px;
		background: var(--sage);
		overflow: hidden;
	}

	.canopy-fill {
		height: 100%;
		background: var(--emerald);
	}

	.parcel-detail-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.parcel-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.pine-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 10px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.pine-btn {
		border: 1px solid var(--pine);
		background: var(--pine);
		color: var(--card);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--bg);
		color: var(--pine);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(20% 0.04 150 / 0.4);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--card);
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
		background: var(--bg);
		color: var(--pine);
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
		background: var(--emerald);
	}

	.knob {
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--card);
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
		background: var(--card);
		border: 1px solid var(--emerald);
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
		background: var(--bg);
		color: var(--pine);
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
		color: var(--pine);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.parcel-row:hover,
		.palette-item:hover {
			background: var(--sage);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.mrv-pill {
			display: inline-flex;
		}
		.sylva-main {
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
