<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type PassKind = 'All' | 'Compute' | 'Raster' | 'Post' | 'Hotspot';

	interface RenderPass {
		id: string;
		passCode: string;
		name: string;
		durationMs: string;
		vramMb: string;
		kind: Exclude<PassKind, 'All'>;
		asyncCompute: boolean;
		fp16Math: boolean;
		barrierElide: boolean;
		notes: string;
	}

	const INITIAL_PASSES: RenderPass[] = [
		{
			id: 'rf-01',
			passCode: 'PASS 01 · RASTER',
			name: 'Visibility Buffer & Meshlet Cull',
			durationMs: '1.18 ms',
			vramMb: '312 MB',
			kind: 'Raster',
			asyncCompute: false,
			fp16Math: true,
			barrierElide: true,
			notes: 'Hi-Z occlusion culling discards 68% of offscreen meshlets; 2-phase indirect draw optimal.'
		},
		{
			id: 'rf-02',
			passCode: 'PASS 02 · COMPUTE',
			name: 'Radiance Cascades GI Raymarch',
			durationMs: '2.94 ms',
			vramMb: '640 MB',
			kind: 'Hotspot',
			asyncCompute: true,
			fp16Math: false,
			barrierElide: false,
			notes: 'Register pressure limiting wave occupancy to 52%; enabling FP16 halves VGPR spills.'
		},
		{
			id: 'rf-03',
			passCode: 'PASS 03 · COMPUTE',
			name: 'Froxel Volumetric Fog Integration',
			durationMs: '1.42 ms',
			vramMb: '198 MB',
			kind: 'Compute',
			asyncCompute: true,
			fp16Math: true,
			barrierElide: true,
			notes: 'Temporal reprojection jitter stabilized; overlapped on Async Compute Queue #1.'
		},
		{
			id: 'rf-04',
			passCode: 'PASS 04 · POST',
			name: 'Spectral Bloom & AgX ToneMap',
			durationMs: '0.76 ms',
			vramMb: '124 MB',
			kind: 'Post',
			asyncCompute: false,
			fp16Math: true,
			barrierElide: true,
			notes: 'Dual-kawase 6-mip downsample fused into final Display-P3 swapchain blit.'
		}
	];

	const FRAME_MS = [6.1, 6.4, 6.2, 6.8, 7.1, 6.5, 6.3, 6.9, 6.4, 6.2, 6.5, 6.3];
	const OCCUPANCY = [
		{ unit: 'SHADER CORES · SM', pct: 84 },
		{ unit: 'ASYNC COMPUTE Q1', pct: 76 },
		{ unit: 'VRAM BANDWIDTH', pct: 68 }
	];
	const FILTERS: PassKind[] = ['All', 'Compute', 'Raster', 'Post', 'Hotspot'];

	let passes = $state<RenderPass[]>(INITIAL_PASSES.map((p) => ({ ...p })));
	let activeFilter = $state<PassKind>('All');
	let selectedId = $state<string>(INITIAL_PASSES[0]?.id ?? 'rf-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let gpuNote = $state('WebGPU / Vulkan · 6.30 ms frame (120 Hz nominal)');

	const visiblePasses = $derived.by(() =>
		activeFilter === 'All' ? passes : passes.filter((p) => p.kind === activeFilter)
	);

	const activePass = $derived.by(
		() => passes.find((p) => p.id === selectedId) ?? passes[0] ?? INITIAL_PASSES[0]
	);

	const frameCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, FRAME_MS.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([5.2, 8.2]).range([h - 10, 10]);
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
			linePath: l(FRAME_MS) ?? '',
			areaPath: a(FRAME_MS) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'r1', label: 'Isolate GPU shader hotspots', tag: 'HOT', run: () => setFilter('Hotspot') },
		{ id: 'r2', label: 'Filter Async Compute passes', tag: 'COMP', run: () => setFilter('Compute') },
		{ id: 'r3', label: 'Show full render-graph DAG', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'r4', label: 'Enable FP16 + Async on selected pass', tag: 'OPT', run: () => optimizeSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: PassKind) {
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

	function optimizeSelected() {
		const target = activePass;
		if (!target) return;
		passes = passes.map((p) =>
			p.id === target.id
				? { ...p, kind: 'Compute', durationMs: '1.82 ms', fp16Math: true, asyncCompute: true, barrierElide: true }
				: p
		);
		gpuNote = `Optimized ${target.passCode} · FP16 lowered pass to 1.82 ms`;
	}

	function togglePassFlag(id: string, key: 'asyncCompute' | 'fp16Math' | 'barrierElide') {
		passes = passes.map((p) => (p.id === id ? { ...p, [key]: !p[key] } : p));
		gpuNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountProfiler: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.gpu-beacon', {
				opacity: 0.3,
				scale: 0.84,
				duration: 1.0,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.gpu-sweep', {
				x: 294,
				duration: 2.7,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.occ-fill', {
				scaleX: 0.85,
				transformOrigin: 'left center',
				duration: 1.25,
				stagger: { each: 0.25, repeat: -1, yoyo: true },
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

<div class="flow-shell" {@attach mountProfiler}>
	<header class="topbar">
		<div class="brand">
			<span class="prism-mark" aria-hidden="true"></span>
			<span class="brand-name">RenderFlow Studio</span>
			<span class="brand-sub">Live Shader Pipeline &amp; GPU Profiler · 120Hz</span>
		</div>
		<div class="top-right">
			<span class="fps-pill">
				<span class="gpu-beacon" aria-hidden="true"></span>
				<span>6.30 MS · 120 FPS</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Shader</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="flow-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">GPU RENDER GRAPH · LIVE SHADER PROFILER</p>
				<h1>Frame Budget &amp; Compute Pass Desk</h1>
				<p class="lead">
					Profile meshlet rasterization, tune WGSL/SPIR-V FP16 occupancy, and schedule async compute queues inside an 8.33 ms budget.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">FRAME TIME</span>
					<strong>6.30 ms</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">VRAM ALLOC</span>
					<strong>1.27 GB</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">HOTSPOTS</span>
					<strong>{passes.filter((p) => p.kind === 'Hotspot').length} PASS</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="prism-card" aria-label="Render Graph Passes">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Pass kind filter">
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
					<span class="mono-note">{gpuNote}</span>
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
								<span class="mono-cyan">{p.passCode} · {p.durationMs}</span>
								<strong class="pass-name">{p.name}</strong>
								<span class="mono-k">VRAM: {p.vramMb}</span>
							</div>
							<span class={['kind-badge', { hot: p.kind === 'Hotspot', comp: p.kind === 'Compute' }]}>
								{p.kind}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="GPU Telemetry">
				<div class="prism-card pad">
					<div class="panel-top">
						<span class="mono-k">GPU FRAME BUDGET (MS / 8.33 MAX)</span>
						<span class="mono-cyan">120 HZ</span>
					</div>
					<svg class="gpu-svg" viewBox="0 0 320 88" role="img" aria-label="GPU frame time profiler curve">
						<defs>
							<linearGradient id="rf-spec-stroke" x1="0" y1="0" x2="1" y2="0">
								<stop offset="0%" stop-color="oklch(76% 0.16 215)" />
								<stop offset="50%" stop-color="oklch(72% 0.2 285)" />
								<stop offset="100%" stop-color="oklch(72% 0.2 330)" />
							</linearGradient>
							<linearGradient id="rf-spec-area" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(72% 0.2 285 / 0.3)" />
								<stop offset="100%" stop-color="oklch(72% 0.2 285 / 0.02)" />
							</linearGradient>
						</defs>
						<path d={frameCurve.areaPath} fill="url(#rf-spec-area)" />
						<path d={frameCurve.linePath} fill="none" stroke="url(#rf-spec-stroke)" stroke-width="2.4" />
						<line
							class="gpu-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(88% 0.12 215 / 0.8)"
							stroke-width="1.5"
						/>
					</svg>
				</div>

				<div class="prism-card pad">
					<div class="panel-top">
						<span class="mono-k">GPU HARDWARE OCCUPANCY</span>
						<span class="mono-cyan">3 QUEUES</span>
					</div>
					<div class="occ-list">
						{#each OCCUPANCY as oc (oc.unit)}
							<div>
								<div class="occ-top">
									<span class="mono-k">{oc.unit}</span>
									<span class="mono-cyan">{oc.pct}%</span>
								</div>
								<div class="occ-track">
									<div class="occ-fill" style:width={`${oc.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activePass}
					<div class="prism-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED SHADER PASS</span>
							<span class="mono-cyan">{activePass.durationMs}</span>
						</div>
						<p class="pass-detail-title">{activePass.name}</p>
						<p class="pass-notes">{activePass.notes}</p>
						<div class="btn-row">
							<button type="button" class="prism-btn" onclick={() => (drawerOpen = true)}>
								Tune Pass
							</button>
							<button type="button" class="ghost-btn" onclick={optimizeSelected}>
								Enable FP16
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activePass}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Shader Pass Optimizer">
			<div class="drawer-head">
				<div>
					<span class="mono-cyan">{activePass.passCode}</span>
					<h2>{activePass.name}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="pass-notes">{activePass.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activePass.asyncCompute}
					class={['sw-row', { on: activePass.asyncCompute }]}
					onclick={() => togglePassFlag(activePass.id, 'asyncCompute')}
				>
					<span>Schedule on Async Compute Queue</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activePass.fp16Math}
					class={['sw-row', { on: activePass.fp16Math }]}
					onclick={() => togglePassFlag(activePass.id, 'fp16Math')}
				>
					<span>Half-Precision FP16 Shader Math</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activePass.barrierElide}
					class={['sw-row', { on: activePass.barrierElide }]}
					onclick={() => togglePassFlag(activePass.id, 'barrierElide')}
				>
					<span>Render-Graph Barrier Elision</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Profiler Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search shader pipeline commands..."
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

	.flow-shell {
		--bg: oklch(12% 0.018 282);
		--surface: oklch(17% 0.022 280);
		--surface-hi: oklch(22% 0.025 280);
		--border: oklch(34% 0.036 285);
		--ink: oklch(95% 0.01 275);
		--muted: oklch(71% 0.02 278);
		--cyan: oklch(76% 0.16 215);
		--violet: oklch(72% 0.2 285);
		--rose: oklch(72% 0.2 330);
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 14% 0%, oklch(32% 0.1 215 / 0.34), transparent 40%),
			radial-gradient(circle at 86% 6%, oklch(32% 0.11 325 / 0.3), transparent 42%),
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
		background: oklch(14% 0.02 282 / 0.92);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.prism-mark {
		width: 28px;
		height: 28px;
		border-radius: 8px;
		background: linear-gradient(135deg, var(--cyan), var(--violet), var(--rose));
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Bricolage Grotesque Variable', sans-serif;
		font-weight: 700;
		font-size: 1.12rem;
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

	.fps-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cyan);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(76% 0.16 215 / 0.45);
	}

	.gpu-beacon {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--cyan), var(--rose));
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
		color: var(--cyan);
	}

	.flow-main {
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
		font-family: 'Bricolage Grotesque Variable', sans-serif;
		font-size: clamp(1.8rem, 3.3vw, 2.6rem);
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

	.prism-card {
		background: oklch(17% 0.022 280 / 0.94);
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
		border-color: var(--cyan);
		background: oklch(76% 0.16 215 / 0.16);
		color: var(--ink);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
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
		background: oklch(72% 0.2 285 / 0.1);
	}

	.pass-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.pass-name {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.kind-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.kind-badge.comp {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.kind-badge.hot {
		border-color: var(--rose);
		color: var(--rose);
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

	.gpu-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.occ-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.occ-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.occ-track {
		height: 7px;
		border-radius: 999px;
		background: var(--surface-hi);
		overflow: hidden;
	}

	.occ-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), var(--violet), var(--rose));
	}

	.pass-detail-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.pass-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.prism-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 10px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.prism-btn {
		border: 1px solid var(--violet);
		background: linear-gradient(135deg, oklch(76% 0.16 215 / 0.25), oklch(72% 0.2 330 / 0.25));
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
		background: oklch(6% 0.015 282 / 0.7);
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
		font-family: 'Bricolage Grotesque Variable', sans-serif;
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
		background: linear-gradient(90deg, var(--cyan), var(--rose));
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
		border: 1px solid var(--violet);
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
		.pass-row:hover,
		.palette-item:hover {
			background: var(--surface-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.fps-pill {
			display: inline-flex;
		}
		.flow-main {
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
