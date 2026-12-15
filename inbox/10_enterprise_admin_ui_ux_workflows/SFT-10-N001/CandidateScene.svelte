<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type ReelStatus = 'All' | 'Grading' | 'Queued' | 'QC Hold' | 'Mastered';

	interface RenderReel {
		id: string;
		reelCode: string;
		title: string;
		colorist: string;
		pipeline: string;
		fps: number;
		progress: number;
		status: Exclude<ReelStatus, 'All'>;
		node: string;
		acesLock: boolean;
		grainMatch: boolean;
		hdrTrim: boolean;
		notes: string;
	}

	const INITIAL_REELS: RenderReel[] = [
		{
			id: 'cg-101',
			reelCode: 'R01 · 4K EXR',
			title: 'Night Ferry — Exterior Dock',
			colorist: 'M. Lindqvist',
			pipeline: 'ACEScct 1.3 · Kodak 2383',
			fps: 24.0,
			progress: 78,
			status: 'Grading',
			node: 'GPU-BAY-04',
			acesLock: true,
			grainMatch: true,
			hdrTrim: false,
			notes: 'Halogen dock highlights clipped at 980 nits; soft shoulder roll-off verified on reference OLED.'
		},
		{
			id: 'cg-102',
			reelCode: 'R02 · 6K RAW',
			title: 'Station Corridor — Tungsten Chase',
			colorist: 'K. Takahashi',
			pipeline: 'ACEScct 1.3 · Print 5219',
			fps: 23.98,
			progress: 34,
			status: 'Queued',
			node: 'GPU-BAY-07',
			acesLock: true,
			grainMatch: false,
			hdrTrim: true,
			notes: 'Awaiting 35mm optical gate-weave metadata pass before final 16-bit DPX delivery.'
		},
		{
			id: 'cg-103',
			reelCode: 'R03 · 4K EXR',
			title: 'Vault Interrogation — Noir Key',
			colorist: 'E. Moreau',
			pipeline: 'DaVinci Wide · Silver Bleach',
			fps: 24.0,
			progress: 92,
			status: 'QC Hold',
			node: 'GPU-BAY-02',
			acesLock: false,
			grainMatch: true,
			hdrTrim: true,
			notes: 'Flagged by automated PSE flash check at TC 01:14:09:12; manual trim pending.'
		},
		{
			id: 'cg-104',
			reelCode: 'R04 · 4K DCP',
			title: 'Dawn Harbour — Final Reel',
			colorist: 'M. Lindqvist',
			pipeline: 'ACEScct 1.3 · XYZ P3-D65',
			fps: 24.0,
			progress: 100,
			status: 'Mastered',
			node: 'GPU-BAY-01',
			acesLock: true,
			grainMatch: true,
			hdrTrim: true,
			notes: 'Signed off by supervising DI producer; checksum manifest archived to LTO-9.'
		},
		{
			id: 'cg-105',
			reelCode: 'R05 · 6K RAW',
			title: 'Projection Booth — Archival Cut',
			colorist: 'S. Kowalski',
			pipeline: 'ACEScct 1.3 · Ilford Mono',
			fps: 24.0,
			progress: 56,
			status: 'Grading',
			node: 'GPU-BAY-06',
			acesLock: true,
			grainMatch: true,
			hdrTrim: false,
			notes: 'Balancing silver-gelatin toe density against 2.4 gamma theatrical projection target.'
		}
	];

	const TELEMETRY_MS = [14.2, 15.8, 13.9, 16.4, 18.1, 15.2, 14.6, 17.5, 16.1, 13.8, 14.9, 15.4];
	const NODE_LOADS = [
		{ id: 'BAY-01', label: 'A6000 · 01', pct: 84 },
		{ id: 'BAY-02', label: 'A6000 · 02', pct: 68 },
		{ id: 'BAY-04', label: 'H100 · 04', pct: 92 },
		{ id: 'BAY-06', label: 'H100 · 06', pct: 74 }
	];
	const FILTERS: ReelStatus[] = ['All', 'Grading', 'Queued', 'QC Hold', 'Mastered'];

	let reels = $state<RenderReel[]>(INITIAL_REELS.map((r) => ({ ...r })));
	let activeFilter = $state<ReelStatus>('All');
	let selectedId = $state<string | null>(INITIAL_REELS[0]?.id ?? null);
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let actionToast = $state('Render cluster nominal · 4 of 4 bays online');

	const filteredReels = $derived.by(() =>
		activeFilter === 'All' ? reels : reels.filter((r) => r.status === activeFilter)
	);

	const selectedReel = $derived.by(
		() => reels.find((r) => r.id === selectedId) ?? reels[0] ?? INITIAL_REELS[0]
	);

	const activeGradingCount = $derived(reels.filter((r) => r.status === 'Grading').length);
	const avgProgress = $derived(
		Math.round(reels.reduce((sum, r) => sum + r.progress, 0) / Math.max(1, reels.length))
	);

	const sparkGeometry = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, TELEMETRY_MS.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([10, 21]).range([h - 10, 10]);

		const lineGen = line<number>()
			.x((_d, i) => x(i))
			.y((d) => y(d))
			.curve(curveMonotoneX);
		const areaGen = area<number>()
			.x((_d, i) => x(i))
			.y0(h - 6)
			.y1((d) => y(d))
			.curve(curveMonotoneX);

		return {
			path: lineGen(TELEMETRY_MS) ?? '',
			fill: areaGen(TELEMETRY_MS) ?? ''
		};
	});

	interface QuickCommand {
		id: string;
		label: string;
		hint: string;
		run: () => void;
	}

	const COMMANDS: QuickCommand[] = [
		{
			id: 'cmd-grading',
			label: 'Filter active grading reels',
			hint: 'VIEW',
			run: () => applyFilter('Grading')
		},
		{
			id: 'cmd-qc',
			label: 'Inspect QC Hold exceptions',
			hint: 'ALERT',
			run: () => applyFilter('QC Hold')
		},
		{
			id: 'cmd-all',
			label: 'Show complete render ledger',
			hint: 'RESET',
			run: () => applyFilter('All')
		},
		{
			id: 'cmd-promote',
			label: 'Advance selected reel +10% frame pass',
			hint: 'QUEUE',
			run: () => advanceSelectedReel()
		}
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter(
			(c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
		);
	});

	function applyFilter(next: ReelStatus) {
		const update = () => {
			activeFilter = next;
		};
		if (
			typeof document !== 'undefined' &&
			typeof document.startViewTransition === 'function' &&
			!reducedMotion
		) {
			document.startViewTransition(update);
		} else {
			update();
		}
	}

	function inspectReel(id: string) {
		selectedId = id;
		drawerOpen = true;
	}

	function toggleReelFlag(id: string, key: 'acesLock' | 'grainMatch' | 'hdrTrim') {
		reels = reels.map((r) => (r.id === id ? { ...r, [key]: !r[key] } : r));
		actionToast = `Updated ${key} on ${id.toUpperCase()}`;
	}

	function advanceSelectedReel() {
		const target = selectedReel;
		if (!target) return;
		reels = reels.map((r) => {
			if (r.id !== target.id) return r;
			const nextProgress = Math.min(100, r.progress + 10);
			return {
				...r,
				progress: nextProgress,
				status: nextProgress === 100 ? 'Mastered' : r.status === 'Queued' ? 'Grading' : r.status
			};
		});
		actionToast = `Dispatched render pass for ${target.reelCode}`;
	}

	const mountConsole: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.live-beacon', {
				opacity: 0.32,
				scale: 0.85,
				duration: 1.1,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.scan-cursor', {
				x: 296,
				duration: 3.4,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.node-bar-fill', {
				scaleX: 0.88,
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

<div class="cine-shell" {@attach mountConsole}>
	<header class="topbar">
		<div class="brand-lockup">
			<span class="aperture-mark" aria-hidden="true">
				<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6">
					<circle cx="12" cy="12" r="9" />
					<circle cx="12" cy="12" r="3.2" />
					<path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
				</svg>
			</span>
			<span class="brand-name">CineGrade Ops</span>
			<span class="brand-sub">DI Render Queue · Suite 04</span>
		</div>

		<div class="topbar-actions">
			<span class="status-pill">
				<span class="live-beacon" aria-hidden="true"></span>
				<span>24.00 FPS SYNC</span>
			</span>
			<button
				type="button"
				class="cmd-trigger"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Command</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="desk-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">35MM DI OPERATIONS · COLOR PIPELINE</p>
				<h1>Nocturnal Render &amp; Grading Desk</h1>
				<p class="lead">
					Monitor ACEScct color nodes, verify print-film LUT locks, and resolve QC holds across active theatrical reels.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-card">
					<span class="kpi-label">ACTIVE GRADING</span>
					<strong class="kpi-value">{activeGradingCount} REELS</strong>
				</div>
				<div class="kpi-card">
					<span class="kpi-label">QUEUE COMPLETION</span>
					<strong class="kpi-value">{avgProgress}%</strong>
				</div>
				<div class="kpi-card">
					<span class="kpi-label">FRAME BUDGET</span>
					<strong class="kpi-value">15.4 ms</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="ledger-panel" aria-label="Render Queue Ledger">
				<div class="panel-header">
					<div class="filter-bar" role="tablist" aria-label="Reel status filter">
						{#each FILTERS as filter (filter)}
							<button
								type="button"
								role="tab"
								aria-selected={activeFilter === filter}
								class={['filter-btn', { active: activeFilter === filter }]}
								onclick={() => applyFilter(filter)}
							>
								{filter}
							</button>
						{/each}
					</div>
					<span class="toast-line">{actionToast}</span>
				</div>

				<div class="reel-list">
					{#each filteredReels as reel (reel.id)}
						<button
							type="button"
							class={['reel-row', { selected: selectedReel?.id === reel.id }]}
							onclick={() => inspectReel(reel.id)}
						>
							<div class="reel-meta">
								<span class="mono-code">{reel.reelCode}</span>
								<strong class="reel-title">{reel.title}</strong>
								<span class="reel-sub">{reel.colorist} · {reel.pipeline}</span>
							</div>
							<div class="reel-telemetry">
								<span class={['badge', { hold: reel.status === 'QC Hold', done: reel.status === 'Mastered' }]}>
									{reel.status}
								</span>
								<div class="progress-wrap" aria-label="Render progress">
									<div class="progress-track">
										<div class="progress-fill" style:width={`${reel.progress}%`}></div>
									</div>
									<span class="mono-pct">{reel.progress}%</span>
								</div>
							</div>
						</button>
					{/each}
				</div>
			</section>

			<aside class="telemetry-panel" aria-label="GPU Telemetry">
				<div class="tele-card">
					<div class="tele-head">
						<span class="eyebrow">GPU FRAME TIME (MS)</span>
						<span class="mono-code">ACES 1.3 · 16-BIT</span>
					</div>
					<svg class="spark-svg" viewBox="0 0 320 88" role="img" aria-label="GPU frame time telemetry sparkline">
						<defs>
							<linearGradient id="cg-amber-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(75% 0.16 68 / 0.36)" />
								<stop offset="100%" stop-color="oklch(75% 0.16 68 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={sparkGeometry.fill} fill="url(#cg-amber-fill)" />
						<path d={sparkGeometry.path} fill="none" stroke="oklch(78% 0.15 68)" stroke-width="2" />
						<line
							class="scan-cursor"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(88% 0.12 75 / 0.8)"
							stroke-width="1.5"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="tele-card">
					<div class="tele-head">
						<span class="eyebrow">RENDER FARM BAYS</span>
						<span class="mono-code">4 NODES</span>
					</div>
					<div class="node-list">
						{#each NODE_LOADS as node (node.id)}
							<div class="node-item">
								<div class="node-row-top">
									<span class="mono-code">{node.label}</span>
									<span class="mono-pct">{node.pct}%</span>
								</div>
								<div class="node-bar-track">
									<div class="node-bar-fill" style:width={`${node.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if selectedReel}
					<div class="tele-card quick-inspect">
						<div class="tele-head">
							<span class="eyebrow">SELECTED REEL</span>
							<span class="mono-code">{selectedReel.node}</span>
						</div>
						<p class="inspect-title">{selectedReel.title}</p>
						<p class="inspect-notes">{selectedReel.notes}</p>
						<div class="quick-actions">
							<button type="button" class="primary-btn" onclick={() => (drawerOpen = true)}>
								Open CDL Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={advanceSelectedReel}>
								+10% Pass
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && selectedReel}
		<div class="overlay-backdrop" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Reel Inspector">
			<div class="drawer-head">
				<div>
					<span class="eyebrow">{selectedReel.reelCode}</span>
					<h2>{selectedReel.title}</h2>
				</div>
				<button type="button" class="close-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>

			<div class="drawer-body">
				<p class="inspect-notes">{selectedReel.notes}</p>
				<div class="switch-group">
					<button
						type="button"
						role="switch"
						aria-checked={selectedReel.acesLock}
						class={['switch-row', { on: selectedReel.acesLock }]}
						onclick={() => toggleReelFlag(selectedReel.id, 'acesLock')}
					>
						<span>ACEScct 1.3 Transform Lock</span>
						<span class="switch-pill"><span class="switch-thumb"></span></span>
					</button>
					<button
						type="button"
						role="switch"
						aria-checked={selectedReel.grainMatch}
						class={['switch-row', { on: selectedReel.grainMatch }]}
						onclick={() => toggleReelFlag(selectedReel.id, 'grainMatch')}
					>
						<span>35mm Halide Grain Match</span>
						<span class="switch-pill"><span class="switch-thumb"></span></span>
					</button>
					<button
						type="button"
						role="switch"
						aria-checked={selectedReel.hdrTrim}
						class={['switch-row', { on: selectedReel.hdrTrim }]}
						onclick={() => toggleReelFlag(selectedReel.id, 'hdrTrim')}
					>
						<span>Dolby Vision 1000-nit Trim</span>
						<span class="switch-pill"><span class="switch-thumb"></span></span>
					</button>
				</div>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="overlay-backdrop" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Type a DI render command..."
				bind:value={paletteQuery}
			/>
			<div class="palette-list">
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
						<span class="mono-code">{cmd.hint}</span>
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

	.cine-shell {
		--bg: oklch(12% 0.008 260);
		--surface: oklch(16% 0.009 260);
		--surface-hi: oklch(20% 0.011 260);
		--border: oklch(28% 0.012 260);
		--ink: oklch(93% 0.01 80);
		--muted: oklch(68% 0.012 80);
		--amber: oklch(75% 0.16 68);
		--crimson: oklch(62% 0.18 28);
		--emerald: oklch(72% 0.13 152);
		min-height: 100dvh;
		overflow-x: clip;
		background: radial-gradient(circle at 82% 8%, oklch(22% 0.035 68 / 0.32), transparent 44%), var(--bg);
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
		gap: 12px;
		padding: 0 16px;
		background: oklch(13% 0.008 260 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--border);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.aperture-mark {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 30px;
		height: 30px;
		border-radius: 6px;
		border: 1px solid oklch(75% 0.16 68 / 0.45);
		color: var(--amber);
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Instrument Serif', Georgia, serif;
		font-size: 1.35rem;
		letter-spacing: 0.01em;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
		padding-left: 10px;
		border-left: 1px solid var(--border);
		white-space: nowrap;
	}

	.topbar-actions {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.status-pill {
		display: none;
		align-items: center;
		gap: 8px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(75% 0.16 68 / 0.35);
		background: oklch(75% 0.16 68 / 0.08);
	}

	.live-beacon {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--amber);
		box-shadow: 0 0 10px var(--amber);
	}

	.cmd-trigger {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-trigger kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
		padding: 2px 6px;
		border-radius: 4px;
		background: var(--surface-hi);
	}

	.desk-main {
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
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--amber);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.9rem, 3.6vw, 2.8rem);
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
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}

	.kpi-label {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
		letter-spacing: 0.06em;
	}

	.kpi-value {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
		color: var(--ink);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.ledger-panel,
	.tele-card {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 12px;
		min-width: 0;
	}

	.panel-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 12px 14px;
		border-bottom: 1px solid var(--border);
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.filter-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 12px;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.filter-btn.active {
		background: oklch(75% 0.16 68 / 0.16);
		border-color: var(--amber);
		color: var(--ink);
	}

	.toast-line {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.reel-list {
		display: flex;
		flex-direction: column;
	}

	.reel-row {
		min-height: 72px;
		width: 100%;
		text-align: left;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 14px;
		background: transparent;
		border: 0;
		border-bottom: 1px solid var(--border);
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.reel-row:last-child {
		border-bottom: 0;
	}

	.reel-row.selected {
		background: oklch(75% 0.16 68 / 0.08);
	}

	.reel-meta {
		display: flex;
		flex-direction: column;
		gap: 3px;
		min-width: 0;
	}

	.mono-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
	}

	.reel-title {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.reel-sub {
		font-size: 0.8rem;
		color: var(--muted);
	}

	.reel-telemetry {
		display: flex;
		align-items: center;
		gap: 12px;
		flex-shrink: 0;
	}

	.badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 8px;
		border-radius: 6px;
		border: 1px solid oklch(75% 0.16 68 / 0.4);
		color: var(--amber);
	}

	.badge.hold {
		border-color: oklch(62% 0.18 28 / 0.6);
		color: var(--crimson);
	}

	.badge.done {
		border-color: oklch(72% 0.13 152 / 0.5);
		color: var(--emerald);
	}

	.progress-wrap {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.progress-track {
		width: 78px;
		height: 6px;
		border-radius: 999px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background: var(--amber);
	}

	.mono-pct {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
		min-width: 34px;
		text-align: right;
	}

	.telemetry-panel {
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
	}

	.tele-card {
		padding: 14px;
	}

	.tele-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		margin-bottom: 10px;
	}

	.spark-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.node-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.node-row-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.node-bar-track {
		height: 7px;
		border-radius: 4px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.node-bar-fill {
		height: 100%;
		background: linear-gradient(90deg, oklch(68% 0.15 58), var(--amber));
	}

	.inspect-title {
		margin: 0 0 6px;
		font-weight: 600;
		font-size: 0.96rem;
	}

	.inspect-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.quick-actions {
		display: flex;
		gap: 8px;
	}

	.primary-btn,
	.ghost-btn,
	.close-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 8px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.primary-btn {
		border: 1px solid var(--amber);
		background: oklch(75% 0.16 68 / 0.18);
		color: var(--ink);
	}

	.ghost-btn,
	.close-btn {
		border: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--ink);
	}

	.overlay-backdrop {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(5% 0.005 260 / 0.68);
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
		gap: 16px;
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
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;
	}

	.drawer-head h2 {
		margin: 0;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: 1.55rem;
	}

	.switch-group {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.switch-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 0 12px;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	.switch-pill {
		width: 40px;
		height: 22px;
		border-radius: 999px;
		background: oklch(30% 0.01 260);
		padding: 2px;
		display: inline-flex;
		align-items: center;
		transition: background 0.2s ease;
	}

	.switch-row.on .switch-pill {
		background: var(--amber);
	}

	.switch-thumb {
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--bg);
		transition: transform 0.2s ease;
	}

	.switch-row.on .switch-thumb {
		transform: translateX(18px);
	}

	.palette {
		position: fixed;
		top: 84px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 50;
		width: min(520px, calc(100vw - 32px));
		background: var(--surface);
		border: 1px solid var(--amber);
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
		padding: 0 16px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--ink);
		font: inherit;
		font-size: 0.92rem;
	}

	.palette-list {
		display: flex;
		flex-direction: column;
	}

	.palette-item {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	.palette-item:last-child {
		border-bottom: 0;
	}

	@media (hover: hover) and (pointer: fine) {
		.cmd-trigger:hover,
		.filter-btn:hover,
		.reel-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.status-pill {
			display: inline-flex;
		}
		.desk-main {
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
		.switch-pill,
		.switch-thumb {
			transition: none;
		}
	}
</style>
