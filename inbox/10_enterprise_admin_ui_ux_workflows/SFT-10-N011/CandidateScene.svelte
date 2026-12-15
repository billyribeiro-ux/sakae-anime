<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource-variable/rethink-sans';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type QcStatus = 'All' | 'Scanning' | 'QC Pass' | 'Splice Flag' | 'Archived';

	interface IngestReel {
		id: string;
		canCode: string;
		title: string;
		stock: string;
		resolution: string;
		status: Exclude<QcStatus, 'All'>;
		wetGate: boolean;
		irDustMap: boolean;
		ltoChecksum: boolean;
		notes: string;
	}

	const INITIAL_REELS: IngestReel[] = [
		{
			id: 'vi-01',
			canCode: 'CAN-1954-A',
			title: 'Harbor Fog — Camera Negative R1',
			stock: 'Kodak Plus-X 5231 · Acetate',
			resolution: '6K 16-bit DPX',
			status: 'Scanning',
			wetGate: true,
			irDustMap: true,
			ltoChecksum: false,
			notes: 'Pinless capstan transport holding 0.4% shrinkage compensation without sprocket slip.'
		},
		{
			id: 'vi-02',
			canCode: 'CAN-1938-N',
			title: 'Night Express — Nitrate Print R3',
			stock: 'Agfa Panchromatic · Nitrate',
			resolution: '4K 16-bit EXR',
			status: 'Splice Flag',
			wetGate: true,
			irDustMap: false,
			ltoChecksum: false,
			notes: 'Cement splice detected at frame 042,118; ultrasonic tension limiter engaged.'
		},
		{
			id: 'vi-03',
			canCode: 'CAN-1967-M',
			title: 'Cinema Verite — Mag Track Stem',
			stock: '35mm Full-Coat Magnetic',
			resolution: '96kHz / 24-bit WAV',
			status: 'QC Pass',
			wetGate: false,
			irDustMap: false,
			ltoChecksum: true,
			notes: 'Azimuth head alignment verified; wow/flutter < 0.03% across full 1,000ft reel.'
		},
		{
			id: 'vi-04',
			canCode: 'CAN-1972-B',
			title: 'Winter Metro — Interpositive R2',
			stock: 'Eastman 5247 · Safety',
			resolution: '6K 16-bit DPX',
			status: 'Archived',
			wetGate: true,
			irDustMap: true,
			ltoChecksum: true,
			notes: 'Dual LTO-9 preservation tapes verified with SHA-256 frame manifest.'
		}
	];

	const DENSITY_LOG = [1.12, 1.18, 1.15, 1.24, 1.31, 1.28, 1.22, 1.35, 1.29, 1.19, 1.21, 1.25];
	const SCANNERS = [
		{ bay: 'SCANNER 01 · 6K', pct: 88 },
		{ bay: 'SCANNER 02 · WET', pct: 74 },
		{ bay: 'LTO-9 DECK B', pct: 93 }
	];
	const FILTERS: QcStatus[] = ['All', 'Scanning', 'QC Pass', 'Splice Flag', 'Archived'];

	let reels = $state<IngestReel[]>(INITIAL_REELS.map((r) => ({ ...r })));
	let activeFilter = $state<QcStatus>('All');
	let selectedId = $state<string>(INITIAL_REELS[0]?.id ?? 'vi-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let ingestNote = $state('Capstan transport 12 fps · safelight lock active');

	const visibleReels = $derived.by(() =>
		activeFilter === 'All' ? reels : reels.filter((r) => r.status === activeFilter)
	);

	const activeReel = $derived.by(
		() => reels.find((r) => r.id === selectedId) ?? reels[0] ?? INITIAL_REELS[0]
	);

	const densityChart = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, DENSITY_LOG.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([1.0, 1.45]).range([h - 10, 10]);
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
			linePath: l(DENSITY_LOG) ?? '',
			areaPath: a(DENSITY_LOG) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'v1', label: 'Isolate splice-flagged reels', tag: 'FLAG', run: () => setFilter('Splice Flag') },
		{ id: 'v2', label: 'Show active optical scans', tag: 'SCAN', run: () => setFilter('Scanning') },
		{ id: 'v3', label: 'Show complete archive queue', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'v4', label: 'Approve QC & verify LTO checksum', tag: 'PASS', run: () => passSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: QcStatus) {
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

	function passSelected() {
		const target = activeReel;
		if (!target) return;
		reels = reels.map((r) =>
			r.id === target.id ? { ...r, status: 'QC Pass', irDustMap: true, ltoChecksum: true } : r
		);
		ingestNote = `Cleared ${target.canCode} · SHA-256 manifest sealed`;
	}

	function toggleQcFlag(id: string, key: 'wetGate' | 'irDustMap' | 'ltoChecksum') {
		reels = reels.map((r) => (r.id === id ? { ...r, [key]: !r[key] } : r));
		ingestNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountIngest: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.safe-beacon', {
				opacity: 0.3,
				duration: 1.2,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.sprocket-scan', {
				x: 294,
				duration: 3.3,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.bay-fill', {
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

<div class="vault-shell" {@attach mountIngest}>
	<header class="topbar">
		<div class="brand">
			<span class="sprocket-mark" aria-hidden="true">35</span>
			<span class="brand-name">VaultIngest 35</span>
			<span class="brand-sub">Archival Film Scanner &amp; QC Pipeline</span>
		</div>
		<div class="top-right">
			<span class="safe-pill">
				<span class="safe-beacon" aria-hidden="true"></span>
				<span>WET-GATE LIVE</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Ingest</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="vault-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">PRESERVATION LAB · 6K OPTICAL DIGITIZATION</p>
				<h1>Archival Ingest &amp; Splice QC Desk</h1>
				<p class="lead">
					Track pinless wet-gate film scans, inspect IR dust maps, and seal SHA-256 preservation manifests onto LTO-9 vaults.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">DENSITY LOG</span>
					<strong>1.25 D</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">SPLICE FLAGS</span>
					<strong>{reels.filter((r) => r.status === 'Splice Flag').length}</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">LTO VERIFIED</span>
					<strong>98.6 TB</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="dark-card" aria-label="Ingest Pipeline Ledger">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="QC status filter">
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
					<span class="mono-note">{ingestNote}</span>
				</div>

				<div class="reel-list">
					{#each visibleReels as r (r.id)}
						<button
							type="button"
							class={['reel-row', { selected: activeReel?.id === r.id }]}
							onclick={() => {
								selectedId = r.id;
								drawerOpen = true;
							}}
						>
							<div class="reel-left">
								<span class="mono-safe">{r.canCode} · {r.resolution}</span>
								<strong class="reel-title">{r.title}</strong>
								<span class="reel-sub">{r.stock}</span>
							</div>
							<span class={['qc-badge', { flag: r.status === 'Splice Flag', pass: r.status === 'QC Pass' || r.status === 'Archived' }]}>
								{r.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Densitometer Telemetry">
				<div class="dark-card pad">
					<div class="panel-top">
						<span class="mono-k">OPTICAL DENSITY TRACE (D-LOG)</span>
						<span class="mono-safe">6K RGB</span>
					</div>
					<svg class="den-svg" viewBox="0 0 320 88" role="img" aria-label="Optical density waveform">
						<defs>
							<linearGradient id="vi-safe-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(62% 0.19 32 / 0.34)" />
								<stop offset="100%" stop-color="oklch(62% 0.19 32 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={densityChart.areaPath} fill="url(#vi-safe-fill)" />
						<path d={densityChart.linePath} fill="none" stroke="oklch(66% 0.19 32)" stroke-width="2" />
						<line
							class="sprocket-scan"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(91% 0.015 80 / 0.65)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="dark-card pad">
					<div class="panel-top">
						<span class="mono-k">SCANNER &amp; ARCHIVE BAYS</span>
						<span class="mono-safe">3 DECKS</span>
					</div>
					<div class="bay-list">
						{#each SCANNERS as sc (sc.bay)}
							<div>
								<div class="bay-top">
									<span class="mono-k">{sc.bay}</span>
									<span class="mono-safe">{sc.pct}%</span>
								</div>
								<div class="bay-track">
									<div class="bay-fill" style:width={`${sc.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeReel}
					<div class="dark-card pad">
						<div class="panel-top">
							<span class="mono-k">ACTIVE CANISTER</span>
							<span class="mono-safe">{activeReel.canCode}</span>
						</div>
						<p class="can-title">{activeReel.title}</p>
						<p class="can-notes">{activeReel.notes}</p>
						<div class="btn-row">
							<button type="button" class="safe-btn" onclick={() => (drawerOpen = true)}>
								QC Inspector
							</button>
							<button type="button" class="ghost-btn" onclick={passSelected}>
								Verify QC
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeReel}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Ingest QC Inspector">
			<div class="drawer-head">
				<div>
					<span class="mono-safe">{activeReel.canCode}</span>
					<h2>{activeReel.title}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="can-notes">{activeReel.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeReel.wetGate}
					class={['sw-row', { on: activeReel.wetGate }]}
					onclick={() => toggleQcFlag(activeReel.id, 'wetGate')}
				>
					<span>Perchloroethylene Wet-Gate Immersion</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeReel.irDustMap}
					class={['sw-row', { on: activeReel.irDustMap }]}
					onclick={() => toggleQcFlag(activeReel.id, 'irDustMap')}
				>
					<span>Infrared Scratch &amp; Dust Channel</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeReel.ltoChecksum}
					class={['sw-row', { on: activeReel.ltoChecksum }]}
					onclick={() => toggleQcFlag(activeReel.id, 'ltoChecksum')}
				>
					<span>LTO-9 SHA-256 Checksum Sealed</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Ingest Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search archival QC commands..."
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
						<span class="mono-safe">{cmd.tag}</span>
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

	.vault-shell {
		--bg: oklch(11.5% 0.008 55);
		--surface: oklch(16% 0.01 55);
		--surface-hi: oklch(20.5% 0.012 55);
		--border: oklch(29% 0.014 50);
		--cream: oklch(91% 0.015 80);
		--muted: oklch(66% 0.014 70);
		--safe: oklch(62% 0.19 32);
		--ok: oklch(72% 0.12 150);
		min-height: 100dvh;
		overflow-x: clip;
		background: radial-gradient(circle at 18% 0%, oklch(24% 0.05 32 / 0.28), transparent 44%), var(--bg);
		color: var(--cream);
		font-family: 'Rethink Sans Variable', system-ui, sans-serif;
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
		background: oklch(13% 0.009 55 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.sprocket-mark {
		width: 30px;
		height: 30px;
		border-radius: 6px;
		border: 1px solid var(--safe);
		color: var(--safe);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Instrument Serif', Georgia, serif;
		font-size: 1.38rem;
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

	.safe-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--safe);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(62% 0.19 32 / 0.45);
	}

	.safe-beacon {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--safe);
		box-shadow: 0 0 8px var(--safe);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--surface);
		color: var(--cream);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--safe);
	}

	.vault-main {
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
		color: var(--safe);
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

	.kpi-tile {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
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

	.mono-safe {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--safe);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.dark-card {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 12px;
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
		border-radius: 8px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.filter-btn.active {
		border-color: var(--safe);
		background: oklch(62% 0.19 32 / 0.18);
		color: var(--cream);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.reel-row {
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
		color: var(--cream);
		font: inherit;
		cursor: pointer;
	}

	.reel-row:last-child {
		border-bottom: 0;
	}

	.reel-row.selected {
		background: oklch(62% 0.19 32 / 0.09);
	}

	.reel-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.reel-title {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.reel-sub {
		font-size: 0.8rem;
		color: var(--muted);
	}

	.qc-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 6px;
		border: 1px solid var(--border);
	}

	.qc-badge.flag {
		border-color: var(--safe);
		color: var(--safe);
	}

	.qc-badge.pass {
		border-color: var(--ok);
		color: var(--ok);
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

	.den-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.bay-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.bay-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.bay-track {
		height: 7px;
		border-radius: 4px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.bay-fill {
		height: 100%;
		background: var(--safe);
	}

	.can-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.can-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.safe-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 8px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.safe-btn {
		border: 1px solid var(--safe);
		background: oklch(62% 0.19 32 / 0.22);
		color: var(--cream);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--surface-hi);
		color: var(--cream);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(5% 0.005 55 / 0.7);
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
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: 1.5rem;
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
		color: var(--cream);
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
		background: var(--safe);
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
		border: 1px solid var(--safe);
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
		color: var(--cream);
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
		color: var(--cream);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.reel-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.safe-pill {
			display: inline-flex;
		}
		.vault-main {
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
