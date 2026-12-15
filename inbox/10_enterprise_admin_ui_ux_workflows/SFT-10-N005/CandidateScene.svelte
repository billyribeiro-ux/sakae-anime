<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type LotStage = 'All' | 'Scanning' | 'Nominal' | 'Drift' | 'Quarantine';

	interface WaferLot {
		id: string;
		lotId: string;
		nodeSpec: string;
		overlayNm: string;
		yieldPct: number;
		status: Exclude<LotStage, 'All'>;
		euvSourceLock: boolean;
		nitrogenPurge: boolean;
		autoFocus: boolean;
		notes: string;
	}

	const INITIAL_LOTS: WaferLot[] = [
		{
			id: 'lm-01',
			lotId: 'W300-991A',
			nodeSpec: '2nm GAA · Metal-1',
			overlayNm: '0.84 nm',
			yieldPct: 97.4,
			status: 'Nominal',
			euvSourceLock: true,
			nitrogenPurge: true,
			autoFocus: true,
			notes: 'Cross-wafer CD uniformity 0.42 nm 3σ; immersion reticle alignment locked.'
		},
		{
			id: 'lm-02',
			lotId: 'W300-994C',
			nodeSpec: '2nm GAA · Via-2',
			overlayNm: '1.12 nm',
			yieldPct: 95.8,
			status: 'Scanning',
			euvSourceLock: true,
			nitrogenPurge: true,
			autoFocus: true,
			notes: 'Active scatterometry pass on die quadrant Q3; optical stage settled.'
		},
		{
			id: 'lm-03',
			lotId: 'W300-998E',
			nodeSpec: '3nm FinFET · Poly',
			overlayNm: '1.96 nm',
			yieldPct: 89.2,
			status: 'Drift',
			euvSourceLock: true,
			nitrogenPurge: false,
			autoFocus: true,
			notes: 'Thermal lens expansion detected at wafer edge ring; recalibrating Z-piezo.'
		},
		{
			id: 'lm-04',
			lotId: 'W300-999K',
			nodeSpec: '2nm GAA · Contact',
			overlayNm: '2.74 nm',
			yieldPct: 74.1,
			status: 'Quarantine',
			euvSourceLock: false,
			nitrogenPurge: true,
			autoFocus: false,
			notes: 'Pellicle particle alert at die (14, 22); held from downstream etch transfer.'
		}
	];

	const OVERLAY_NM = [0.78, 0.84, 0.91, 1.05, 0.96, 0.88, 1.12, 1.24, 1.08, 0.92, 0.86, 0.84];
	const STAGE_AXES = [
		{ axis: 'Z-PIEZO FOCUS', pct: 94 },
		{ axis: 'RETICLE TILT', pct: 88 },
		{ axis: 'N2 PURGE FLOW', pct: 97 }
	];
	const FILTERS: LotStage[] = ['All', 'Scanning', 'Nominal', 'Drift', 'Quarantine'];

	let lots = $state<WaferLot[]>(INITIAL_LOTS.map((l) => ({ ...l })));
	let activeFilter = $state<LotStage>('All');
	let selectedId = $state<string>(INITIAL_LOTS[0]?.id ?? 'lm-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let fabNotice = $state('ISO Class 1 · EUV 13.5 nm coherent lock');

	const visibleLots = $derived.by(() =>
		activeFilter === 'All' ? lots : lots.filter((l) => l.status === activeFilter)
	);

	const activeLot = $derived.by(
		() => lots.find((l) => l.id === selectedId) ?? lots[0] ?? INITIAL_LOTS[0]
	);

	const profileCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, OVERLAY_NM.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([0.6, 1.4]).range([h - 10, 10]);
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
			linePath: l(OVERLAY_NM) ?? '',
			areaPath: a(OVERLAY_NM) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'l1', label: 'Inspect thermal drift lots', tag: 'DRIFT', run: () => setFilter('Drift') },
		{ id: 'l2', label: 'Inspect quarantined wafers', tag: 'HOLD', run: () => setFilter('Quarantine') },
		{ id: 'l3', label: 'Show full 300mm lot queue', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'l4', label: 'Run Z-piezo auto-recalibration', tag: 'CAL', run: () => recalibrateSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: LotStage) {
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

	function recalibrateSelected() {
		const target = activeLot;
		if (!target) return;
		lots = lots.map((l) =>
			l.id === target.id
				? { ...l, status: 'Nominal', overlayNm: '0.81 nm', autoFocus: true, euvSourceLock: true }
				: l
		);
		fabNotice = `Recalibrated ${target.lotId} · overlay converged to 0.81 nm`;
	}

	function toggleOptic(id: string, key: 'euvSourceLock' | 'nitrogenPurge' | 'autoFocus') {
		lots = lots.map((l) => (l.id === id ? { ...l, [key]: !l[key] } : l));
		fabNotice = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountOptics: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.optic-beacon', {
				opacity: 0.3,
				scale: 0.82,
				duration: 1.2,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.laser-sweep', {
				x: 294,
				duration: 3.1,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.stage-fill', {
				scaleX: 0.89,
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

<div class="chrome-shell" {@attach mountOptics}>
	<header class="topbar">
		<div class="brand">
			<span class="wafer-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
					<circle cx="10" cy="10" r="7.5" />
					<path d="M5 10h10M10 5v10" />
				</svg>
			</span>
			<span class="brand-name">LithoMetric</span>
			<span class="brand-sub">300mm EUV Optical Metrology · Fab 07</span>
		</div>
		<div class="top-right">
			<span class="lock-pill">
				<span class="optic-beacon" aria-hidden="true"></span>
				<span>13.5 NM LOCK</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Actions</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="fab-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">OPTICAL INTERFEROMETRY · CLEANROOM BAY 07</p>
				<h1>Wafer Overlay &amp; Stage Metrology</h1>
				<p class="lead">
					Track sub-nanometer overlay convergence, reticle alignment drift, and cleanroom purge locks across active 300mm wafer lots.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-card">
					<span class="mono-k">MEAN OVERLAY</span>
					<strong>0.84 nm</strong>
				</div>
				<div class="kpi-card">
					<span class="mono-k">CD 3-SIGMA</span>
					<strong>0.42 nm</strong>
				</div>
				<div class="kpi-card">
					<span class="mono-k">LOT YIELD</span>
					<strong>96.4%</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="glass-panel" aria-label="Wafer Lot Ledger">
				<div class="panel-bar">
					<div class="filters" role="tablist" aria-label="Lot stage filter">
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
					<span class="mono-note">{fabNotice}</span>
				</div>

				<div class="lot-list">
					{#each visibleLots as lot (lot.id)}
						<button
							type="button"
							class={['lot-row', { selected: activeLot?.id === lot.id }]}
							onclick={() => {
								selectedId = lot.id;
								drawerOpen = true;
							}}
						>
							<div class="lot-left">
								<span class="mono-code">{lot.lotId} · {lot.nodeSpec}</span>
								<strong class="lot-metric">Overlay {lot.overlayNm} · Yield {lot.yieldPct}%</strong>
							</div>
							<span class={['stage-tag', { drift: lot.status === 'Drift', hold: lot.status === 'Quarantine' }]}>
								{lot.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Interferometry Telemetry">
				<div class="glass-panel pad">
					<div class="panel-top">
						<span class="mono-k">RADIAL OVERLAY PROFILE (NM)</span>
						<span class="mono-code">300MM</span>
					</div>
					<svg class="wave-svg" viewBox="0 0 320 88" role="img" aria-label="Wafer radial overlay profile">
						<defs>
							<linearGradient id="lm-chrome-grad" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(76% 0.14 210 / 0.34)" />
								<stop offset="100%" stop-color="oklch(76% 0.14 210 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={profileCurve.areaPath} fill="url(#lm-chrome-grad)" />
						<path d={profileCurve.linePath} fill="none" stroke="oklch(82% 0.12 210)" stroke-width="2" />
						<line
							class="laser-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(88% 0.06 230)"
							stroke-width="1.5"
						/>
					</svg>
				</div>

				<div class="glass-panel pad">
					<div class="panel-top">
						<span class="mono-k">STAGE PIEZO TELEMETRY</span>
						<span class="mono-code">3 AXES</span>
					</div>
					<div class="stage-list">
						{#each STAGE_AXES as ax (ax.axis)}
							<div>
								<div class="stage-top">
									<span class="mono-k">{ax.axis}</span>
									<span class="mono-code">{ax.pct}%</span>
								</div>
								<div class="stage-track">
									<div class="stage-fill" style:width={`${ax.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeLot}
					<div class="glass-panel pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED WAFER LOT</span>
							<span class="mono-code">{activeLot.lotId}</span>
						</div>
						<p class="lot-detail-title">{activeLot.nodeSpec}</p>
						<p class="lot-notes">{activeLot.notes}</p>
						<div class="btn-row">
							<button type="button" class="chrome-btn" onclick={() => (drawerOpen = true)}>
								Inspect Die
							</button>
							<button type="button" class="ghost-btn" onclick={recalibrateSelected}>
								Recalibrate
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeLot}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Wafer Lot Inspector">
			<div class="drawer-head">
				<div>
					<span class="mono-code">{activeLot.lotId}</span>
					<h2>{activeLot.nodeSpec}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close inspector" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="lot-notes">{activeLot.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.euvSourceLock}
					class={['sw-row', { on: activeLot.euvSourceLock }]}
					onclick={() => toggleOptic(activeLot.id, 'euvSourceLock')}
				>
					<span>EUV 13.5nm Source Lock</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.nitrogenPurge}
					class={['sw-row', { on: activeLot.nitrogenPurge }]}
					onclick={() => toggleOptic(activeLot.id, 'nitrogenPurge')}
				>
					<span>Ultra-Pure N2 Curtain Purge</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.autoFocus}
					class={['sw-row', { on: activeLot.autoFocus }]}
					onclick={() => toggleOptic(activeLot.id, 'autoFocus')}
				>
					<span>Z-Piezo Dynamic Focus</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Metrology Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search metrology commands..."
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

	.chrome-shell {
		--bg: oklch(13% 0.012 245);
		--surface: oklch(18% 0.014 245);
		--surface-hi: oklch(23% 0.016 245);
		--border: oklch(34% 0.02 235);
		--ink: oklch(94% 0.01 230);
		--muted: oklch(70% 0.015 235);
		--cyan: oklch(76% 0.14 210);
		--violet: oklch(70% 0.15 285);
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 18% 0%, oklch(30% 0.06 215 / 0.35), transparent 42%),
			radial-gradient(circle at 86% 10%, oklch(28% 0.06 285 / 0.28), transparent 40%),
			var(--bg);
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
		background: oklch(15% 0.014 245 / 0.9);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.wafer-mark {
		width: 30px;
		height: 30px;
		border-radius: 50%;
		border: 1px solid var(--cyan);
		color: var(--cyan);
		background: linear-gradient(135deg, oklch(34% 0.03 230), oklch(18% 0.015 250));
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Syne Variable', sans-serif;
		font-weight: 700;
		font-size: 1.08rem;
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

	.lock-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cyan);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(76% 0.14 210 / 0.45);
	}

	.optic-beacon {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--cyan);
		box-shadow: 0 0 10px var(--cyan);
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
		background: linear-gradient(180deg, var(--surface-hi), var(--surface));
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cyan);
	}

	.fab-main {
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
		color: var(--cyan);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Syne Variable', sans-serif;
		font-size: clamp(1.75rem, 3.3vw, 2.55rem);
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

	.kpi-card {
		background: linear-gradient(155deg, oklch(23% 0.02 240), oklch(16% 0.012 245));
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.kpi-card strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.mono-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cyan);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.glass-panel {
		background: linear-gradient(160deg, oklch(21% 0.016 245 / 0.92), oklch(16% 0.012 248 / 0.96));
		border: 1px solid var(--border);
		border-radius: 14px;
		min-width: 0;
	}

	.pad {
		padding: 14px;
	}

	.panel-bar {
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
		border-radius: 9px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.filter-btn.active {
		border-color: var(--cyan);
		background: oklch(76% 0.14 210 / 0.16);
		color: var(--ink);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.lot-row {
		width: 100%;
		min-height: 74px;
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

	.lot-row:last-child {
		border-bottom: 0;
	}

	.lot-row.selected {
		background: oklch(76% 0.14 210 / 0.09);
	}

	.lot-left {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.lot-metric {
		font-size: 0.92rem;
	}

	.stage-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid oklch(76% 0.14 210 / 0.45);
		color: var(--cyan);
	}

	.stage-tag.drift {
		border-color: var(--violet);
		color: var(--violet);
	}

	.stage-tag.hold {
		border-color: oklch(68% 0.19 25);
		color: oklch(76% 0.16 25);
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

	.wave-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.stage-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.stage-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.stage-track {
		height: 7px;
		border-radius: 999px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.stage-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--violet), var(--cyan));
	}

	.lot-detail-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.lot-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.chrome-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 10px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.chrome-btn {
		border: 1px solid var(--cyan);
		background: linear-gradient(135deg, oklch(76% 0.14 210 / 0.25), oklch(70% 0.15 285 / 0.22));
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
		background: oklch(6% 0.01 245 / 0.65);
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
		font-family: 'Syne Variable', sans-serif;
		font-size: 1.3rem;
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
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--ink);
		font: inherit;
		font-size: 0.85rem;
		cursor: pointer;
	}

	.pill {
		width: 40px;
		height: 22px;
		border-radius: 999px;
		background: oklch(30% 0.015 245);
		padding: 2px;
		display: inline-flex;
		align-items: center;
	}

	.sw-row.on .pill {
		background: var(--cyan);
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
		border: 1px solid var(--cyan);
		border-radius: 12px;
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
		.lot-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.lock-pill {
			display: inline-flex;
		}
		.fab-main {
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
