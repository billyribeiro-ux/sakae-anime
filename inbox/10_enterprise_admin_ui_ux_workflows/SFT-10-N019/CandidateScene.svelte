<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type PassState = 'All' | 'Acquiring' | 'Scheduled' | 'Conflict' | 'Completed';

	interface OrbitalPass {
		id: string;
		passCode: string;
		station: string;
		satellite: string;
		maxElev: string;
		downlink: string;
		status: Exclude<PassState, 'All'>;
		xBandLock: boolean;
		autoHandover: boolean;
		dopplerComp: boolean;
		notes: string;
	}

	const INITIAL_PASSES: OrbitalPass[] = [
		{
			id: 'gt-01',
			passCode: 'AOS 14:12 UTC',
			station: 'SVALBARD · DISH 03 (78°N)',
			satellite: 'EOS-SAR-04 · Polar LEO',
			maxElev: '74.2° EL',
			downlink: '620 Mbps X-Band',
			status: 'Acquiring',
			xBandLock: true,
			autoHandover: true,
			dopplerComp: true,
			notes: 'Auto-track locked at 14.8° horizon; SAR synthetic aperture payload dump underway.'
		},
		{
			id: 'gt-02',
			passCode: 'AOS 14:38 UTC',
			station: 'KOUROU · DISH 01 (5°N)',
			satellite: 'MET-OPT-09 · Sun-Sync',
			maxElev: '58.6° EL',
			downlink: '480 Mbps X-Band',
			status: 'Scheduled',
			xBandLock: true,
			autoHandover: true,
			dopplerComp: true,
			notes: 'Ephemeris TLE refreshed 18 minutes ago; S-band uplink command buffer queued.'
		},
		{
			id: 'gt-03',
			passCode: 'AOS 14:44 UTC',
			station: 'CANBERRA · DISH 02 (35°S)',
			satellite: 'HYPER-IR-02 · LEO',
			maxElev: '62.1° EL',
			downlink: '510 Mbps Ka-Band',
			status: 'Conflict',
			xBandLock: false,
			autoHandover: false,
			dopplerComp: true,
			notes: '3-minute slew overlap with prior MEO calibration pass; recommend handover to Dish 04.'
		},
		{
			id: 'gt-04',
			passCode: 'LOS 13:55 UTC',
			station: 'SANTIAGO · DISH 05 (33°S)',
			satellite: 'EOS-SAR-01 · Polar LEO',
			maxElev: '81.0° EL',
			downlink: '142 GB Downlinked',
			status: 'Completed',
			xBandLock: true,
			autoHandover: true,
			dopplerComp: true,
			notes: 'Zero Reed-Solomon uncorrectable frames; Level-0 payload pushed to Frankfurt archive.'
		}
	];

	const ELEV_ARC = [6, 18, 34, 52, 68, 74, 71, 56, 38, 22, 10, 4];
	const DISHES = [
		{ name: 'SVALBARD · AZ/EL', pct: 94 },
		{ name: 'KOUROU · X-BAND', pct: 81 },
		{ name: 'CANBERRA · KA-BAND', pct: 72 }
	];
	const FILTERS: PassState[] = ['All', 'Acquiring', 'Scheduled', 'Conflict', 'Completed'];

	let passes = $state<OrbitalPass[]>(INITIAL_PASSES.map((p) => ({ ...p })));
	let activeFilter = $state<PassState>('All');
	let selectedId = $state<string>(INITIAL_PASSES[0]?.id ?? 'gt-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let orbitalNote = $state('4 ground stations synced · 1 dish slew conflict');

	const visiblePasses = $derived.by(() =>
		activeFilter === 'All' ? passes : passes.filter((p) => p.status === activeFilter)
	);

	const activePass = $derived.by(
		() => passes.find((p) => p.id === selectedId) ?? passes[0] ?? INITIAL_PASSES[0]
	);

	const elevCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, ELEV_ARC.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([0, 82]).range([h - 10, 10]);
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
			linePath: l(ELEV_ARC) ?? '',
			areaPath: a(ELEV_ARC) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'q1', label: 'Isolate antenna slew conflicts', tag: 'CONF', run: () => setFilter('Conflict') },
		{ id: 'q2', label: 'Show active AOS acquisitions', tag: 'AOS', run: () => setFilter('Acquiring') },
		{ id: 'q3', label: 'Show full orbital pass matrix', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'q4', label: 'Resolve conflict via auto-handover', tag: 'FIX', run: () => resolveSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: PassState) {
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

	function resolveSelected() {
		const target = activePass;
		if (!target) return;
		passes = passes.map((p) =>
			p.id === target.id
				? { ...p, status: 'Scheduled', xBandLock: true, autoHandover: true, dopplerComp: true }
				: p
		);
		orbitalNote = `Assigned auto-handover for ${target.satellite}`;
	}

	function togglePassFlag(id: string, key: 'xBandLock' | 'autoHandover' | 'dopplerComp') {
		passes = passes.map((p) => (p.id === id ? { ...p, [key]: !p[key] } : p));
		orbitalNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountOrbital: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.aos-beacon', {
				opacity: 0.25,
				duration: 0.9,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.orbit-sweep', {
				x: 294,
				duration: 3.1,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.dish-fill', {
				scaleX: 0.87,
				transformOrigin: 'left center',
				duration: 1.4,
				stagger: { each: 0.28, repeat: -1, yoyo: true },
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

<div class="orbit-shell" {@attach mountOrbital}>
	<header class="topbar">
		<div class="brand">
			<span class="dish-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
					<path d="M4 14a8 8 0 0 1 10-10" />
					<path d="M7 14a5 5 0 0 1 7-7" />
					<circle cx="13" cy="13" r="2" />
				</svg>
			</span>
			<span class="brand-name">GroundTrack HQ</span>
			<span class="brand-sub">Satellite Pass Scheduling Matrix · LEO/MEO</span>
		</div>
		<div class="top-right">
			<span class="aos-pill">
				<span class="aos-beacon" aria-hidden="true"></span>
				<span>X-BAND 620 MBPS</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>ORBIT</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="orbit-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">GLOBAL GROUND NETWORK · ANTENNA ALLOCATION</p>
				<h1>Orbital Pass &amp; Downlink Matrix</h1>
				<p class="lead">
					Schedule X-band and Ka-band satellite passes, resolve dish slew conflicts, and track horizon-to-horizon elevation arcs.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">ACTIVE DISHES</span>
					<strong>4 STATIONS</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">PEAK ELEV</span>
					<strong>74.2° EL</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">CONFLICTS</span>
					<strong>{passes.filter((p) => p.status === 'Conflict').length}</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="hud-panel" aria-label="Satellite Pass Schedule">
				<div class="panel-bar">
					<div class="filters" role="tablist" aria-label="Pass status filter">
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
					<span class="mono-note">{orbitalNote}</span>
				</div>

				<div class="pass-list">
					{#each visiblePasses as p (p.id)}
						<button
							type="button"
							class={['pass-row', { selected: activePass?.id === p.id }]}
							onclick={() => {
								selectedId = p.id;
								drawerOpen = true;
							}}
						>
							<div class="pass-left">
								<span class="mono-teal">{p.passCode} · {p.station}</span>
								<strong class="pass-sat">{p.satellite}</strong>
								<span class="mono-k">{p.maxElev} · {p.downlink}</span>
							</div>
							<span class={['pass-badge', { acq: p.status === 'Acquiring', conf: p.status === 'Conflict' }]}>
								{p.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Elevation Telemetry">
				<div class="hud-panel pad">
					<div class="panel-top">
						<span class="mono-k">HORIZON ELEVATION ARC (DEG)</span>
						<span class="mono-teal">EOS-SAR-04</span>
					</div>
					<svg class="arc-svg" viewBox="0 0 320 88" role="img" aria-label="Satellite elevation pass arc">
						<defs>
							<linearGradient id="gt-teal-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(76% 0.14 192 / 0.34)" />
								<stop offset="100%" stop-color="oklch(76% 0.14 192 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={elevCurve.areaPath} fill="url(#gt-teal-fill)" />
						<path d={elevCurve.linePath} fill="none" stroke="oklch(78% 0.14 192)" stroke-width="2" />
						<line
							class="orbit-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(77% 0.15 76)"
							stroke-width="1.5"
						/>
					</svg>
				</div>

				<div class="hud-panel pad">
					<div class="panel-top">
						<span class="mono-k">DISH SLEW &amp; LINK BUDGET</span>
						<span class="mono-teal">3 ARRAYS</span>
					</div>
					<div class="dish-list">
						{#each DISHES as d (d.name)}
							<div>
								<div class="dish-top">
									<span class="mono-k">{d.name}</span>
									<span class="mono-teal">{d.pct}%</span>
								</div>
								<div class="dish-track">
									<div class="dish-fill" style:width={`${d.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activePass}
					<div class="hud-panel pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED PASS</span>
							<span class="mono-teal">{activePass.passCode}</span>
						</div>
						<p class="sat-title">{activePass.satellite}</p>
						<p class="sat-notes">{activePass.notes}</p>
						<div class="btn-row">
							<button type="button" class="teal-btn" onclick={() => (drawerOpen = true)}>
								Link Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={resolveSelected}>
								Handover
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activePass}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Orbital Pass Link Controls">
			<div class="drawer-head">
				<div>
					<span class="mono-teal">{activePass.passCode}</span>
					<h2>{activePass.satellite}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="sat-notes">{activePass.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activePass.xBandLock}
					class={['sw-row', { on: activePass.xBandLock }]}
					onclick={() => togglePassFlag(activePass.id, 'xBandLock')}
				>
					<span>X-Band High-Rate Downlink Lock</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activePass.autoHandover}
					class={['sw-row', { on: activePass.autoHandover }]}
					onclick={() => togglePassFlag(activePass.id, 'autoHandover')}
				>
					<span>Automated Dish-to-Dish Handover</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activePass.dopplerComp}
					class={['sw-row', { on: activePass.dopplerComp }]}
					onclick={() => togglePassFlag(activePass.id, 'dopplerComp')}
				>
					<span>Real-Time Doppler Shift Compensation</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Orbital Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Enter orbital pass command..."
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
						<span class="mono-teal">{cmd.tag}</span>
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

	.orbit-shell {
		--bg: oklch(12% 0.024 252);
		--surface: oklch(16% 0.026 252);
		--surface-hi: oklch(21% 0.028 250);
		--border: oklch(31% 0.036 240);
		--ink: oklch(94% 0.01 215);
		--muted: oklch(69% 0.022 232);
		--teal: oklch(76% 0.14 192);
		--gold: oklch(77% 0.15 76);
		min-height: 100dvh;
		overflow-x: clip;
		background:
			linear-gradient(oklch(30% 0.035 230 / 0.1) 1px, transparent 1px) 0 0 / 32px 32px,
			var(--bg);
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
		background: oklch(13% 0.024 252 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.dish-mark {
		width: 30px;
		height: 30px;
		border-radius: 4px;
		border: 1px solid var(--teal);
		color: var(--teal);
		display: inline-flex;
		align-items: center;
		justify-content: center;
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
		border-left: 1px solid var(--border);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.aos-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--teal);
		padding: 0 10px;
		height: 32px;
		border: 1px solid oklch(76% 0.14 192 / 0.45);
		background: oklch(76% 0.14 192 / 0.08);
	}

	.aos-beacon {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--teal);
		box-shadow: 0 0 8px var(--teal);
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
		color: var(--teal);
	}

	.orbit-main {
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
		color: var(--teal);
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
		color: var(--teal);
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.mono-teal {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--teal);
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
		border-color: var(--teal);
		background: oklch(76% 0.14 192 / 0.16);
		color: var(--ink);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--gold);
	}

	.pass-row {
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

	.pass-row:last-child {
		border-bottom: 0;
	}

	.pass-row.selected {
		background: oklch(76% 0.14 192 / 0.08);
	}

	.pass-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.pass-sat {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.pass-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border: 1px solid var(--border);
	}

	.pass-badge.acq {
		border-color: var(--teal);
		color: var(--teal);
	}

	.pass-badge.conf {
		border-color: var(--gold);
		color: var(--gold);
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

	.arc-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.dish-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.dish-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.dish-track {
		height: 7px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.dish-fill {
		height: 100%;
		background: var(--teal);
	}

	.sat-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.sat-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.teal-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		cursor: pointer;
	}

	.teal-btn {
		border: 1px solid var(--teal);
		background: oklch(76% 0.14 192 / 0.18);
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
		background: oklch(5% 0.015 252 / 0.7);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--surface);
		border-left: 1px solid var(--teal);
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
		background: var(--teal);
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
		border: 1px solid var(--teal);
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
		.pass-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.aos-pill {
			display: inline-flex;
		}
		.orbit-main {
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
