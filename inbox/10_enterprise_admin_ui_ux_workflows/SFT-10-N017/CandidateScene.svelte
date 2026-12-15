<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type RolloutState = 'All' | 'Canary' | 'Promoted' | 'Paused' | 'Verified';

	interface ReleaseRing {
		id: string;
		version: string;
		region: string;
		p99Ms: string;
		trafficPct: string;
		status: Exclude<RolloutState, 'All'>;
		autoRollback: boolean;
		trafficFreeze: boolean;
		syntheticCheck: boolean;
		notes: string;
	}

	const INITIAL_RINGS: ReleaseRing[] = [
		{
			id: 'ss-01',
			version: 'v2.48.0-rc3',
			region: 'ap-northeast-1 · Tokyo Ring 0',
			p99Ms: '38 ms',
			trafficPct: '10% Canary',
			status: 'Canary',
			autoRollback: true,
			trafficFreeze: false,
			syntheticCheck: true,
			notes: 'Zero 5xx regressions across 420k canary requests; memory footprint down 6.4%.'
		},
		{
			id: 'ss-02',
			version: 'v2.47.4',
			region: 'eu-central-1 · Frankfurt Ring 1',
			p99Ms: '41 ms',
			trafficPct: '100% Live',
			status: 'Promoted',
			autoRollback: true,
			trafficFreeze: false,
			syntheticCheck: true,
			notes: 'Promoted cleanly after 45-minute bake window; SLO error budget at 99.84%.'
		},
		{
			id: 'ss-03',
			version: 'v2.48.0-rc2',
			region: 'us-west-2 · Oregon Ring 0',
			p99Ms: '64 ms',
			trafficPct: '5% Held',
			status: 'Paused',
			autoRollback: true,
			trafficFreeze: true,
			syntheticCheck: false,
			notes: 'Held automatically due to elevated cold-start tail latency on worker pool B.'
		},
		{
			id: 'ss-04',
			version: 'v2.47.3',
			region: 'ap-southeast-1 · Singapore Ring 2',
			p99Ms: '44 ms',
			trafficPct: '100% Stable',
			status: 'Verified',
			autoRollback: true,
			trafficFreeze: false,
			syntheticCheck: true,
			notes: 'Signed provenance attestation verified; immutable image digest archived.'
		}
	];

	const P99_SERIES = [42, 40, 39, 41, 38, 37, 39, 38, 36, 38, 37, 38];
	const RINGS = [
		{ name: 'RING 0 · CANARY', pct: 68 },
		{ name: 'RING 1 · REGIONAL', pct: 92 },
		{ name: 'ERROR BUDGET', pct: 98 }
	];
	const FILTERS: RolloutState[] = ['All', 'Canary', 'Promoted', 'Paused', 'Verified'];

	let rings = $state<ReleaseRing[]>(INITIAL_RINGS.map((r) => ({ ...r })));
	let activeFilter = $state<RolloutState>('All');
	let selectedId = $state<string>(INITIAL_RINGS[0]?.id ?? 'ss-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let deployNote = $state('Calm rollout window · 99.84% SLO budget remaining');

	const visibleRings = $derived.by(() =>
		activeFilter === 'All' ? rings : rings.filter((r) => r.status === activeFilter)
	);

	const activeRing = $derived.by(
		() => rings.find((r) => r.id === selectedId) ?? rings[0] ?? INITIAL_RINGS[0]
	);

	const latencyCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, P99_SERIES.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([30, 50]).range([h - 10, 10]);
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
			linePath: l(P99_SERIES) ?? '',
			areaPath: a(P99_SERIES) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'd1', label: 'Filter active canary rings', tag: 'CANARY', run: () => setFilter('Canary') },
		{ id: 'd2', label: 'Inspect paused rollouts', tag: 'PAUSE', run: () => setFilter('Paused') },
		{ id: 'd3', label: 'Show all deployment rings', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'd4', label: 'Promote selected ring to 100%', tag: 'SHIP', run: () => promoteSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: RolloutState) {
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

	function promoteSelected() {
		const target = activeRing;
		if (!target) return;
		rings = rings.map((r) =>
			r.id === target.id
				? { ...r, status: 'Promoted', trafficPct: '100% Live', trafficFreeze: false, syntheticCheck: true }
				: r
		);
		deployNote = `Promoted ${target.version} cleanly to 100% regional traffic`;
	}

	function toggleReleaseFlag(id: string, key: 'autoRollback' | 'trafficFreeze' | 'syntheticCheck') {
		rings = rings.map((r) => (r.id === id ? { ...r, [key]: !r[key] } : r));
		deployNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountShip: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.indigo-dot', {
				opacity: 0.35,
				duration: 1.6,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.bake-sweep', {
				x: 294,
				duration: 5.2,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.ring-fill', {
				scaleX: 0.91,
				transformOrigin: 'left center',
				duration: 1.9,
				stagger: { each: 0.38, repeat: -1, yoyo: true },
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

<div class="shizuka-shell" {@attach mountShip}>
	<header class="topbar">
		<div class="brand">
			<span class="indigo-mark" aria-hidden="true">静</span>
			<span class="brand-name">Shizuka Ship</span>
			<span class="brand-sub">Calm Release &amp; Canary Deployment Console</span>
		</div>
		<div class="top-right">
			<span class="slo-pill">
				<span class="indigo-dot" aria-hidden="true"></span>
				<span>SLO 99.84%</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Deploy</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="ship-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">RELEASE ENGINEERING · ZERO-NOISE ROLLOUTS</p>
				<h1>Canary Rings &amp; Error Budget Desk</h1>
				<p class="lead">
					Advance verified builds through regional canary rings with automated rollback guardrails and calm latency telemetry.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">P99 LATENCY</span>
					<strong>38 ms</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">5XX RATE</span>
					<strong>0.002%</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">PAUSED RINGS</span>
					<strong>{rings.filter((r) => r.status === 'Paused').length}</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="linen-card" aria-label="Deployment Rings">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Rollout status filter">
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
					<span class="mono-note">{deployNote}</span>
				</div>

				<div class="ring-list">
					{#each visibleRings as ring (ring.id)}
						<button
							type="button"
							class={['ring-row', { selected: activeRing?.id === ring.id }]}
							onclick={() => {
								selectedId = ring.id;
								drawerOpen = true;
							}}
						>
							<div class="ring-left">
								<span class="mono-indigo">{ring.version} · {ring.trafficPct}</span>
								<strong class="ring-region">{ring.region}</strong>
								<span class="mono-k">P99: {ring.p99Ms}</span>
							</div>
							<span class={['ring-badge', { canary: ring.status === 'Canary', paused: ring.status === 'Paused' }]}>
								{ring.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Latency Telemetry">
				<div class="linen-card pad">
					<div class="panel-top">
						<span class="mono-k">EDGE P99 LATENCY (MS)</span>
						<span class="mono-indigo">38 MS</span>
					</div>
					<svg class="lat-svg" viewBox="0 0 320 88" role="img" aria-label="Edge p99 latency curve">
						<path d={latencyCurve.areaPath} fill="oklch(44% 0.11 255 / 0.14)" />
						<path d={latencyCurve.linePath} fill="none" stroke="oklch(44% 0.11 255)" stroke-width="2" />
						<line
							class="bake-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(20% 0.01 250 / 0.45)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="linen-card pad">
					<div class="panel-top">
						<span class="mono-k">ROLLOUT PROGRESSION</span>
						<span class="mono-indigo">3 GATES</span>
					</div>
					<div class="prog-list">
						{#each RINGS as rg (rg.name)}
							<div>
								<div class="prog-top">
									<span class="mono-k">{rg.name}</span>
									<span class="mono-indigo">{rg.pct}%</span>
								</div>
								<div class="prog-track">
									<div class="ring-fill" style:width={`${rg.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeRing}
					<div class="linen-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED RING</span>
							<span class="mono-indigo">{activeRing.version}</span>
						</div>
						<p class="ring-detail-title">{activeRing.region}</p>
						<p class="ring-notes">{activeRing.notes}</p>
						<div class="btn-row">
							<button type="button" class="indigo-btn" onclick={() => (drawerOpen = true)}>
								Guardrails
							</button>
							<button type="button" class="ghost-btn" onclick={promoteSelected}>
								Promote
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeRing}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Release Ring Guardrails">
			<div class="drawer-head">
				<div>
					<span class="mono-indigo">{activeRing.version}</span>
					<h2>{activeRing.region}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="ring-notes">{activeRing.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeRing.autoRollback}
					class={['sw-row', { on: activeRing.autoRollback }]}
					onclick={() => toggleReleaseFlag(activeRing.id, 'autoRollback')}
				>
					<span>Automated SLO Error-Budget Rollback</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeRing.trafficFreeze}
					class={['sw-row', { on: activeRing.trafficFreeze }]}
					onclick={() => toggleReleaseFlag(activeRing.id, 'trafficFreeze')}
				>
					<span>Hold Traffic Shift (Freeze Window)</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeRing.syntheticCheck}
					class={['sw-row', { on: activeRing.syntheticCheck }]}
					onclick={() => toggleReleaseFlag(activeRing.id, 'syntheticCheck')}
				>
					<span>Continuous Synthetic Probe Gate</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Deployment Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search release actions..."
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
						<span class="mono-indigo">{cmd.tag}</span>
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

	.shizuka-shell {
		--bg: oklch(96% 0.01 92);
		--slate: oklch(91.5% 0.012 90);
		--card: oklch(98.2% 0.006 92);
		--border: oklch(84% 0.012 88);
		--ink: oklch(20% 0.01 250);
		--muted: oklch(46% 0.012 250);
		--indigo: oklch(44% 0.11 255);
		--cedar: oklch(54% 0.09 55);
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
		background: oklch(97% 0.008 92 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.indigo-mark {
		width: 30px;
		height: 30px;
		border-radius: 6px;
		border: 1px solid var(--indigo);
		color: var(--indigo);
		font-family: 'Newsreader Variable', serif;
		font-size: 0.96rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Newsreader Variable', Georgia, serif;
		font-weight: 600;
		font-size: 1.28rem;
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

	.slo-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--indigo);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(44% 0.11 255 / 0.35);
	}

	.indigo-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--indigo);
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
		background: var(--card);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--indigo);
	}

	.ship-main {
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
		color: var(--indigo);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Newsreader Variable', Georgia, serif;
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

	.mono-indigo {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--indigo);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.linen-card {
		background: var(--card);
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
		border-radius: 999px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font: inherit;
		font-size: 0.8rem;
		cursor: pointer;
	}

	.filter-btn.active {
		background: var(--indigo);
		border-color: var(--indigo);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.ring-row {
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

	.ring-row:last-child {
		border-bottom: 0;
	}

	.ring-row.selected {
		background: oklch(44% 0.11 255 / 0.07);
	}

	.ring-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.ring-region {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.ring-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.ring-badge.canary {
		border-color: var(--indigo);
		color: var(--indigo);
	}

	.ring-badge.paused {
		border-color: var(--cedar);
		color: var(--cedar);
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

	.lat-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.prog-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.prog-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.prog-track {
		height: 7px;
		border-radius: 999px;
		background: var(--slate);
		overflow: hidden;
	}

	.ring-fill {
		height: 100%;
		background: var(--indigo);
	}

	.ring-detail-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.ring-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.indigo-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 8px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.indigo-btn {
		border: 1px solid var(--indigo);
		background: var(--indigo);
		color: var(--card);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--bg);
		color: var(--ink);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(20% 0.01 250 / 0.4);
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
		font-family: 'Newsreader Variable', Georgia, serif;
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
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--bg);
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
		background: var(--indigo);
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
		border: 1px solid var(--indigo);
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
		background: var(--bg);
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
		.ring-row:hover,
		.palette-item:hover {
			background: var(--slate);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.slo-pill {
			display: inline-flex;
		}
		.ship-main {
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
