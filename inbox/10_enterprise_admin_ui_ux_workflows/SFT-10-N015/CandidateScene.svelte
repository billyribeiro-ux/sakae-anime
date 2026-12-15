<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type BeamState = 'All' | 'Locked' | 'Tuning' | 'Warmup' | 'Interlock';

	interface BeamChannel {
		id: string;
		lineCode: string;
		laserSpec: string;
		powerMw: string;
		pulseFs: string;
		status: Exclude<BeamState, 'All'>;
		shutterOpen: boolean;
		piezoServo: boolean;
		chillerLoop: boolean;
		notes: string;
	}

	const INITIAL_CHANNELS: BeamChannel[] = [
		{
			id: 'ob-01',
			lineCode: 'BEAM 01 · 800 nm',
			laserSpec: 'Ti:Sapphire Femtosecond Oscillator',
			powerMw: '1,420 mW',
			pulseFs: '34 fs · M² 1.04',
			status: 'Locked',
			shutterOpen: true,
			piezoServo: true,
			chillerLoop: true,
			notes: 'Mode-lock repetition rate 80.00 MHz phase-locked to rubidium clock reference.'
		},
		{
			id: 'ob-02',
			lineCode: 'BEAM 02 · 1030 nm',
			laserSpec: 'Yb:YAG Regenerative Amplifier',
			powerMw: '860 mW',
			pulseFs: '190 fs · M² 1.08',
			status: 'Tuning',
			shutterOpen: true,
			piezoServo: true,
			chillerLoop: true,
			notes: 'Optimizing BBO crystal phase-matching angle for second-harmonic 515 nm conversion.'
		},
		{
			id: 'ob-03',
			lineCode: 'BEAM 03 · 532 nm',
			laserSpec: 'CW Pump Diode Array',
			powerMw: '4,200 mW',
			pulseFs: 'CW · RMS 0.08%',
			status: 'Warmup',
			shutterOpen: false,
			piezoServo: false,
			chillerLoop: true,
			notes: 'Thermal TEC stabilization approaching 21.00°C setpoint; shutter closed during ramp.'
		},
		{
			id: 'ob-04',
			lineCode: 'BEAM 04 · 1550 nm',
			laserSpec: 'Erbium Fiber Comb Reference',
			powerMw: '0 mW',
			pulseFs: 'INTERLOCK',
			status: 'Interlock',
			shutterOpen: false,
			piezoServo: false,
			chillerLoop: true,
			notes: 'Enclosure bay door sensor tripped on Table B; reset interlock before re-arming.'
		}
	];

	const SPECTRUM_GAUSS = [4, 9, 22, 48, 82, 98, 92, 64, 34, 15, 7, 4];
	const SERVOS = [
		{ name: 'CAVITY LOCK', pct: 96 },
		{ name: 'PIEZO MIRROR X/Y', pct: 88 },
		{ name: 'TEC STABILITY', pct: 94 }
	];
	const FILTERS: BeamState[] = ['All', 'Locked', 'Tuning', 'Warmup', 'Interlock'];

	let channels = $state<BeamChannel[]>(INITIAL_CHANNELS.map((c) => ({ ...c })));
	let activeFilter = $state<BeamState>('All');
	let selectedId = $state<string>(INITIAL_CHANNELS[0]?.id ?? 'ob-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let benchNote = $state('Optical Table A · 80.00 MHz mode-lock nominal');

	const visibleChannels = $derived.by(() =>
		activeFilter === 'All' ? channels : channels.filter((c) => c.status === activeFilter)
	);

	const activeChannel = $derived.by(
		() => channels.find((c) => c.id === selectedId) ?? channels[0] ?? INITIAL_CHANNELS[0]
	);

	const specCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, SPECTRUM_GAUSS.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([0, 108]).range([h - 10, 8]);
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
			linePath: l(SPECTRUM_GAUSS) ?? '',
			areaPath: a(SPECTRUM_GAUSS) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'o1', label: 'Isolate safety interlock channels', tag: 'LOCK', run: () => setFilter('Interlock') },
		{ id: 'o2', label: 'Filter active tuning beamlines', tag: 'TUNE', run: () => setFilter('Tuning') },
		{ id: 'o3', label: 'Show all optical bench channels', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'o4', label: 'Engage piezo mode-lock on selected', tag: 'ARM', run: () => lockSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: BeamState) {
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

	function lockSelected() {
		const target = activeChannel;
		if (!target) return;
		channels = channels.map((c) =>
			c.id === target.id
				? { ...c, status: 'Locked', piezoServo: true, chillerLoop: true, shutterOpen: true }
				: c
		);
		benchNote = `Mode-locked ${target.lineCode} · piezo servo converged`;
	}

	function toggleBenchFlag(id: string, key: 'shutterOpen' | 'piezoServo' | 'chillerLoop') {
		channels = channels.map((c) => (c.id === id ? { ...c, [key]: !c[key] } : c));
		benchNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountBench: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.diode-dot', {
				opacity: 0.3,
				scale: 0.84,
				duration: 1.1,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.spec-scan', {
				x: 294,
				duration: 3.0,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.servo-fill', {
				scaleX: 0.88,
				transformOrigin: 'left center',
				duration: 1.45,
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

<div class="optic-shell" {@attach mountBench}>
	<header class="topbar">
		<div class="brand">
			<span class="beam-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6">
					<path d="M2 10h16M10 3l4 7-4 7-4-7 4-7z" />
				</svg>
			</span>
			<span class="brand-name">OptiBench Pro</span>
			<span class="brand-sub">Photonics Laser Calibration Console · Lab 02</span>
		</div>
		<div class="top-right">
			<span class="lock-pill">
				<span class="diode-dot" aria-hidden="true"></span>
				<span>800 NM LOCKED</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Bench</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="bench-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">ULTRAFAST PHOTONICS · CAVITY CALIBRATION</p>
				<h1>Femtosecond Beamline &amp; Servo Desk</h1>
				<p class="lead">
					Calibrate mode-locked optical cavities, verify Gaussian spectral bandwidth, and govern Class-4 shutter interlocks.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">PULSE WIDTH</span>
					<strong>34 fs</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">BEAM M²</span>
					<strong>1.04</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">REP RATE</span>
					<strong>80.0 MHz</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="chrome-card" aria-label="Optical Beamlines">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Beam state filter">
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
					<span class="mono-note">{benchNote}</span>
				</div>

				<div class="beam-list">
					{#each visibleChannels as ch (ch.id)}
						<button
							type="button"
							class={['beam-row', { selected: activeChannel?.id === ch.id }]}
							onclick={() => {
								selectedId = ch.id;
								drawerOpen = true;
							}}
						>
							<div class="beam-left">
								<span class="mono-teal">{ch.lineCode} · {ch.powerMw}</span>
								<strong class="beam-title">{ch.laserSpec}</strong>
								<span class="mono-k">{ch.pulseFs}</span>
							</div>
							<span class={['beam-badge', { lock: ch.status === 'Locked', warn: ch.status === 'Interlock' }]}>
								{ch.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Spectrometer Telemetry">
				<div class="chrome-card pad">
					<div class="panel-top">
						<span class="mono-k">SPECTRAL LINEWIDTH (800 NM)</span>
						<span class="mono-teal">FWHM 28 nm</span>
					</div>
					<svg class="spec-svg" viewBox="0 0 320 88" role="img" aria-label="Gaussian spectral linewidth curve">
						<defs>
							<linearGradient id="ob-teal-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(78% 0.15 178 / 0.36)" />
								<stop offset="100%" stop-color="oklch(78% 0.15 178 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={specCurve.areaPath} fill="url(#ob-teal-fill)" />
						<path d={specCurve.linePath} fill="none" stroke="oklch(80% 0.15 178)" stroke-width="2" />
						<line
							class="spec-scan"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(90% 0.04 210 / 0.75)"
							stroke-width="1.4"
						/>
					</svg>
				</div>

				<div class="chrome-card pad">
					<div class="panel-top">
						<span class="mono-k">CAVITY SERVO STABILITY</span>
						<span class="mono-teal">3 LOOPS</span>
					</div>
					<div class="servo-list">
						{#each SERVOS as sv (sv.name)}
							<div>
								<div class="servo-top">
									<span class="mono-k">{sv.name}</span>
									<span class="mono-teal">{sv.pct}%</span>
								</div>
								<div class="servo-track">
									<div class="servo-fill" style:width={`${sv.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeChannel}
					<div class="chrome-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED BEAMLINE</span>
							<span class="mono-teal">{activeChannel.lineCode}</span>
						</div>
						<p class="ch-title">{activeChannel.laserSpec}</p>
						<p class="ch-notes">{activeChannel.notes}</p>
						<div class="btn-row">
							<button type="button" class="teal-btn" onclick={() => (drawerOpen = true)}>
								Calibrate
							</button>
							<button type="button" class="ghost-btn" onclick={lockSelected}>
								Mode-Lock
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeChannel}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Beamline Calibration Controls">
			<div class="drawer-head">
				<div>
					<span class="mono-teal">{activeChannel.lineCode}</span>
					<h2>{activeChannel.laserSpec}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="ch-notes">{activeChannel.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeChannel.shutterOpen}
					class={['sw-row', { on: activeChannel.shutterOpen }]}
					onclick={() => toggleBenchFlag(activeChannel.id, 'shutterOpen')}
				>
					<span>Class-4 Optical Shutter Open</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeChannel.piezoServo}
					class={['sw-row', { on: activeChannel.piezoServo }]}
					onclick={() => toggleBenchFlag(activeChannel.id, 'piezoServo')}
				>
					<span>Piezo Mirror Alignment Servo</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeChannel.chillerLoop}
					class={['sw-row', { on: activeChannel.chillerLoop }]}
					onclick={() => toggleBenchFlag(activeChannel.id, 'chillerLoop')}
				>
					<span>21.0°C TEC Crystal Chiller Loop</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Optical Bench Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search photonics commands..."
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

	.optic-shell {
		--bg: oklch(12% 0.014 265);
		--surface: oklch(17% 0.016 260);
		--surface-hi: oklch(22% 0.018 260);
		--border: oklch(33% 0.02 250);
		--ink: oklch(94% 0.01 220);
		--muted: oklch(70% 0.015 240);
		--teal: oklch(78% 0.15 178);
		--amber: oklch(76% 0.16 65);
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 80% 0%, oklch(30% 0.07 180 / 0.3), transparent 44%),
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
		background: oklch(14% 0.015 262 / 0.92);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.beam-mark {
		width: 30px;
		height: 30px;
		border-radius: 8px;
		border: 1px solid var(--teal);
		color: var(--teal);
		background: linear-gradient(135deg, oklch(30% 0.03 240), oklch(16% 0.015 260));
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Syne Variable', sans-serif;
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

	.lock-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--teal);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(78% 0.15 178 / 0.45);
	}

	.diode-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--teal);
		box-shadow: 0 0 10px var(--teal);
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
		color: var(--teal);
	}

	.bench-main {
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

	.kpi-tile {
		background: linear-gradient(155deg, oklch(23% 0.02 255), oklch(15% 0.014 260));
		border: 1px solid var(--border);
		border-radius: 12px;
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

	.chrome-card {
		background: linear-gradient(160deg, oklch(20% 0.018 258 / 0.92), oklch(15% 0.014 262 / 0.96));
		border: 1px solid var(--border);
		border-radius: 14px;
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
		border-radius: 9px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.filter-btn.active {
		border-color: var(--teal);
		background: oklch(78% 0.15 178 / 0.16);
		color: var(--ink);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.beam-row {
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

	.beam-row:last-child {
		border-bottom: 0;
	}

	.beam-row.selected {
		background: oklch(78% 0.15 178 / 0.09);
	}

	.beam-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.beam-title {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.beam-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.beam-badge.lock {
		border-color: var(--teal);
		color: var(--teal);
	}

	.beam-badge.warn {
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

	.spec-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.servo-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.servo-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.servo-track {
		height: 7px;
		border-radius: 999px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.servo-fill {
		height: 100%;
		background: var(--teal);
	}

	.ch-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.ch-notes {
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
		border-radius: 10px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.teal-btn {
		border: 1px solid var(--teal);
		background: oklch(78% 0.15 178 / 0.2);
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
		background: oklch(6% 0.01 265 / 0.65);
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
		border: 1px solid var(--teal);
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
		.beam-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.lock-pill {
			display: inline-flex;
		}
		.bench-main {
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
