<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type StationStatus = 'All' | 'Nominal' | 'Tracking' | 'Hold' | 'Standby';

	interface RangeStation {
		id: string;
		callsign: string;
		role: string;
		linkDb: string;
		azimuth: string;
		status: Exclude<StationStatus, 'All'>;
		ftsArmed: boolean;
		sBandLock: boolean;
		weatherGo: boolean;
		notes: string;
	}

	const INITIAL_STATIONS: RangeStation[] = [
		{
			id: 'ra-01',
			callsign: 'CAPE-R1 · PAD 39B',
			role: 'Primary Flight Termination Radar',
			linkDb: '+18.4 dB',
			azimuth: '092.4° AZ',
			status: 'Nominal',
			ftsArmed: true,
			sBandLock: true,
			weatherGo: true,
			notes: 'Dual redundant C-band transponder lock confirmed; autonomous FTS heartbeat nominal.'
		},
		{
			id: 'ra-02',
			callsign: 'BERM-T4 · DOWNRANGE',
			role: 'Atlantic Telemetry Relay',
			linkDb: '+14.2 dB',
			azimuth: '114.8° AZ',
			status: 'Tracking',
			ftsArmed: true,
			sBandLock: true,
			weatherGo: true,
			notes: 'Stage-2 handover vector pre-slewed; 2.2 GHz downlink margin 6.1 dB above threshold.'
		},
		{
			id: 'ra-03',
			callsign: 'ALOFT-W2 · SHEAR',
			role: 'Upper-Level Wind Corridor',
			linkDb: '42 kt @ 11 km',
			azimuth: '275.0° W',
			status: 'Hold',
			ftsArmed: false,
			sBandLock: true,
			weatherGo: false,
			notes: 'Max-Q wind shear approaching 94% vehicle structural limit; balloon sounding #4 aloft.'
		},
		{
			id: 'ra-04',
			callsign: 'AZOR-S9 · ORBITAL',
			role: 'Insertion Verification Dish',
			linkDb: '+11.8 dB',
			azimuth: '068.1° AZ',
			status: 'Standby',
			ftsArmed: false,
			sBandLock: false,
			weatherGo: true,
			notes: 'Awaiting T+08:42 acquisition of signal over mid-Atlantic insertion corridor.'
		}
	];

	const SNR_TRACE = [14.1, 15.2, 16.8, 17.4, 16.9, 18.2, 18.6, 17.9, 18.4, 19.1, 18.5, 18.8];
	const RECEIVERS = [
		{ id: 'S-BAND A', pct: 92 },
		{ id: 'C-BAND TRK', pct: 86 },
		{ id: 'FTS LINK', pct: 98 }
	];
	const FILTERS: StationStatus[] = ['All', 'Nominal', 'Tracking', 'Hold', 'Standby'];

	let stations = $state<RangeStation[]>(INITIAL_STATIONS.map((s) => ({ ...s })));
	let activeFilter = $state<StationStatus>('All');
	let selectedId = $state<string>(INITIAL_STATIONS[0]?.id ?? 'ra-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let rangeCallout = $state('T-00:14:22 · POLLING RANGE CORRIDOR');

	const visibleStations = $derived.by(() =>
		activeFilter === 'All' ? stations : stations.filter((s) => s.status === activeFilter)
	);

	const activeStation = $derived.by(
		() => stations.find((s) => s.id === selectedId) ?? stations[0] ?? INITIAL_STATIONS[0]
	);

	const snrChart = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, SNR_TRACE.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([12, 21]).range([h - 10, 10]);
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
			linePath: l(SNR_TRACE) ?? '',
			areaPath: a(SNR_TRACE) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'r1', label: 'Isolate range safety holds', tag: 'HOLD', run: () => setFilter('Hold') },
		{ id: 'r2', label: 'Filter active tracking stations', tag: 'TRK', run: () => setFilter('Tracking') },
		{ id: 'r3', label: 'Show complete range poll', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'r4', label: 'Declare GO on selected station', tag: 'GO', run: () => declareGo() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: StationStatus) {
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

	function declareGo() {
		const target = activeStation;
		if (!target) return;
		stations = stations.map((s) =>
			s.id === target.id
				? { ...s, status: 'Nominal', ftsArmed: true, sBandLock: true, weatherGo: true }
				: s
		);
		rangeCallout = `${target.callsign} · DECLARED GO FOR LAUNCH`;
	}

	function toggleSafety(id: string, key: 'ftsArmed' | 'sBandLock' | 'weatherGo') {
		stations = stations.map((s) => (s.id === id ? { ...s, [key]: !s[key] } : s));
		rangeCallout = `UPDATED ${key.toUpperCase()} ON ${id.toUpperCase()}`;
	}

	const mountHud: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.hud-beacon', {
				opacity: 0.25,
				duration: 0.85,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.radar-sweep', {
				x: 294,
				duration: 2.8,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.rx-fill', {
				scaleX: 0.86,
				transformOrigin: 'left center',
				duration: 1.3,
				stagger: { each: 0.26, repeat: -1, yoyo: true },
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

<div class="hud-shell" {@attach mountHud}>
	<header class="topbar">
		<div class="brand">
			<span class="reticle-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
					<circle cx="10" cy="10" r="6" />
					<path d="M10 2v3M10 15v3M2 10h3M15 10h3" />
				</svg>
			</span>
			<span class="brand-name">RangeOps Aero</span>
			<span class="brand-sub">Mission Range Safety &amp; Flight Desk · LC-39B</span>
		</div>
		<div class="top-right">
			<span class="tminus-pill">
				<span class="hud-beacon" aria-hidden="true"></span>
				<span>T-00:14:22</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>FLIGHT</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="hud-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">EASTERN RANGE · FLIGHT SAFETY TELEMETRY</p>
				<h1>Corridor Readiness &amp; FTS Desk</h1>
				<p class="lead">
					Poll downrange radar stations, verify autonomous flight-termination arming, and monitor upper-level shear limits prior to T-0.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">GO STATIONS</span>
					<strong>{stations.filter((s) => s.status === 'Nominal' || s.status === 'Tracking').length} / {stations.length}</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">S-BAND SNR</span>
					<strong>+18.4 dB</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">AZIMUTH</span>
					<strong>092.4°</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="hud-panel" aria-label="Range Station Poll">
				<div class="panel-bar">
					<div class="filters" role="tablist" aria-label="Station status filter">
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
					<span class="mono-note">{rangeCallout}</span>
				</div>

				<div class="station-list">
					{#each visibleStations as st (st.id)}
						<button
							type="button"
							class={['station-row', { selected: activeStation?.id === st.id }]}
							onclick={() => {
								selectedId = st.id;
								drawerOpen = true;
							}}
						>
							<div class="station-left">
								<span class="mono-cyan">{st.callsign} · {st.azimuth}</span>
								<strong class="station-role">{st.role}</strong>
								<span class="mono-k">LINK: {st.linkDb}</span>
							</div>
							<span class={['st-badge', { hold: st.status === 'Hold', go: st.status === 'Nominal' }]}>
								{st.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Downrange Telemetry">
				<div class="hud-panel pad">
					<div class="panel-top">
						<span class="mono-k">S-BAND SIGNAL MARGIN (dB)</span>
						<span class="mono-cyan">2.2 GHz</span>
					</div>
					<svg class="snr-svg" viewBox="0 0 320 88" role="img" aria-label="Downrange S-band SNR trace">
						<defs>
							<linearGradient id="ra-cyan-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(78% 0.14 205 / 0.34)" />
								<stop offset="100%" stop-color="oklch(78% 0.14 205 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={snrChart.areaPath} fill="url(#ra-cyan-fill)" />
						<path d={snrChart.linePath} fill="none" stroke="oklch(80% 0.14 205)" stroke-width="2" />
						<line
							class="radar-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(76% 0.16 74)"
							stroke-width="1.5"
						/>
					</svg>
				</div>

				<div class="hud-panel pad">
					<div class="panel-top">
						<span class="mono-k">RECEIVER LOCK STRENGTH</span>
						<span class="mono-cyan">3 CHANNELS</span>
					</div>
					<div class="rx-list">
						{#each RECEIVERS as rx (rx.id)}
							<div>
								<div class="rx-top">
									<span class="mono-k">{rx.id}</span>
									<span class="mono-cyan">{rx.pct}%</span>
								</div>
								<div class="rx-track">
									<div class="rx-fill" style:width={`${rx.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeStation}
					<div class="hud-panel pad">
						<div class="panel-top">
							<span class="mono-k">ACTIVE STATION</span>
							<span class="mono-cyan">{activeStation.callsign}</span>
						</div>
						<p class="st-title">{activeStation.role}</p>
						<p class="st-notes">{activeStation.notes}</p>
						<div class="btn-row">
							<button type="button" class="cyan-btn" onclick={() => (drawerOpen = true)}>
								Poll Console
							</button>
							<button type="button" class="ghost-btn" onclick={declareGo}>
								Declare GO
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeStation}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Station Safety Poll">
			<div class="drawer-head">
				<div>
					<span class="mono-cyan">{activeStation.callsign}</span>
					<h2>{activeStation.role}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="st-notes">{activeStation.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeStation.ftsArmed}
					class={['sw-row', { on: activeStation.ftsArmed }]}
					onclick={() => toggleSafety(activeStation.id, 'ftsArmed')}
				>
					<span>Autonomous FTS Arming Loop</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeStation.sBandLock}
					class={['sw-row', { on: activeStation.sBandLock }]}
					onclick={() => toggleSafety(activeStation.id, 'sBandLock')}
				>
					<span>S-Band Telemetry Carrier Lock</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeStation.weatherGo}
					class={['sw-row', { on: activeStation.weatherGo }]}
					onclick={() => toggleSafety(activeStation.id, 'weatherGo')}
				>
					<span>Upper-Air Shear Corridor GO</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Flight Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Enter flight safety command..."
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
						<span class="mono-cyan">{cmd.tag}</span>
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

	.hud-shell {
		--bg: oklch(11% 0.018 248);
		--surface: oklch(15% 0.02 248);
		--surface-hi: oklch(20% 0.022 248);
		--border: oklch(30% 0.03 235);
		--ink: oklch(94% 0.01 215);
		--muted: oklch(68% 0.02 230);
		--cyan: oklch(78% 0.14 205);
		--amber: oklch(76% 0.16 74);
		min-height: 100dvh;
		overflow-x: clip;
		background:
			linear-gradient(oklch(28% 0.03 220 / 0.1) 1px, transparent 1px) 0 0 / 32px 32px,
			var(--bg);
		color: var(--ink);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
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
		background: oklch(12% 0.02 248 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.reticle-mark {
		width: 30px;
		height: 30px;
		border-radius: 4px;
		border: 1px solid var(--cyan);
		color: var(--cyan);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.05rem;
		letter-spacing: 0.02em;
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

	.tminus-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--cyan);
		padding: 0 10px;
		height: 32px;
		border: 1px solid oklch(78% 0.14 205 / 0.45);
		background: oklch(78% 0.14 205 / 0.08);
	}

	.hud-beacon {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border: 1px solid var(--border);
		background: var(--surface);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		color: var(--cyan);
	}

	.hud-main {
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
		background: var(--surface);
		border: 1px solid var(--border);
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.kpi-tile strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.98rem;
		color: var(--cyan);
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.mono-cyan {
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

	.hud-panel {
		background: var(--surface);
		border: 1px solid var(--border);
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
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.filter-btn.active {
		border-color: var(--cyan);
		background: oklch(78% 0.14 205 / 0.16);
		color: var(--ink);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
	}

	.station-row {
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

	.station-row:last-child {
		border-bottom: 0;
	}

	.station-row.selected {
		background: oklch(78% 0.14 205 / 0.08);
	}

	.station-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.station-role {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.st-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border: 1px solid var(--border);
	}

	.st-badge.go {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.st-badge.hold {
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

	.snr-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.rx-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.rx-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.rx-track {
		height: 7px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.rx-fill {
		height: 100%;
		background: var(--cyan);
	}

	.st-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.st-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.cyan-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		cursor: pointer;
	}

	.cyan-btn {
		border: 1px solid var(--cyan);
		background: oklch(78% 0.14 205 / 0.18);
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
		background: oklch(5% 0.015 248 / 0.7);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--surface);
		border-left: 1px solid var(--cyan);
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

	.drawer-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 10px;
	}

	.drawer-head h2 {
		margin: 4px 0 0;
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
		background: var(--border);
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
		background: var(--bg);
		transition: transform 0.18s ease;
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
		border-bottom: 1px solid var(--border);
		background: var(--surface-hi);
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
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.station-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.tminus-pill {
			display: inline-flex;
		}
		.hud-main {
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
