<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveStepBefore, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type PressState = 'All' | 'Running' | 'Makeready' | 'Halted';

	interface PressJob {
		id: string;
		jobCode: string;
		client: string;
		pressUnit: string;
		sheets: string;
		status: Exclude<PressState, 'All'>;
		plateLocked: boolean;
		uvDryer: boolean;
		densityAuto: boolean;
		notes: string;
	}

	const INITIAL_JOBS: PressJob[] = [
		{
			id: 'do-01',
			jobCode: 'JOB-8401',
			client: 'Bauhaus Monograph Vol. IV',
			pressUnit: 'Heidelberg XL-106 · 6C',
			sheets: '18,400 / 24,000',
			status: 'Running',
			plateLocked: true,
			uvDryer: true,
			densityAuto: true,
			notes: 'Pantone 021U + Deep Black holding ΔE < 0.7 at 14,500 sheets/hour.'
		},
		{
			id: 'do-02',
			jobCode: 'JOB-8408',
			client: 'Kunstverein Poster Edition',
			pressUnit: 'Sakurai Oliver · 4C',
			sheets: '0 / 6,000',
			status: 'Makeready',
			plateLocked: true,
			uvDryer: false,
			densityAuto: true,
			notes: 'Blanket wash complete; mounting 280gsm Munken Polar rough stock.'
		},
		{
			id: 'do-03',
			jobCode: 'JOB-8412',
			client: 'Architektur Jahrbuch Cover',
			pressUnit: 'Heidelberg SM-74 · 5C',
			sheets: '4,120 / 12,000',
			status: 'Halted',
			plateLocked: false,
			uvDryer: true,
			densityAuto: false,
			notes: 'Feeder double-sheet detector tripped on pallet #2; operator inspecting gripper bar.'
		},
		{
			id: 'do-04',
			jobCode: 'JOB-8419',
			client: 'Werkbund Exhibition Guide',
			pressUnit: 'KBA Rapida 105 · 4C',
			sheets: '9,800 / 10,000',
			status: 'Running',
			plateLocked: true,
			uvDryer: true,
			densityAuto: true,
			notes: 'Final 200 sheets running; bindery pallet staging cleared at Bay 3.'
		}
	];

	const SPH_SERIES = [11.2, 12.8, 14.1, 14.5, 13.9, 14.8, 15.1, 14.4, 14.9, 15.3, 14.6, 15.0];
	const CYLINDERS = [
		{ label: 'CYL-K · BLACK', bar: 91 },
		{ label: 'CYL-C · CYAN', bar: 76 },
		{ label: 'CYL-M · MAGENTA', bar: 82 },
		{ label: 'CYL-S · SPOT 021', bar: 95 }
	];
	const FILTERS: PressState[] = ['All', 'Running', 'Makeready', 'Halted'];

	let jobs = $state<PressJob[]>(INITIAL_JOBS.map((j) => ({ ...j })));
	let activeFilter = $state<PressState>('All');
	let selectedId = $state<string>(INITIAL_JOBS[0]?.id ?? 'do-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let statusBanner = $state('PRESSROOM 84 · 14,900 SPH PEAK');

	const visibleJobs = $derived.by(() =>
		activeFilter === 'All' ? jobs : jobs.filter((j) => j.status === activeFilter)
	);

	const activeJob = $derived.by(
		() => jobs.find((j) => j.id === selectedId) ?? jobs[0] ?? INITIAL_JOBS[0]
	);

	const sphChart = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, SPH_SERIES.length - 1])
			.range([6, w - 6]);
		const y = scaleLinear().domain([10, 16.5]).range([h - 8, 8]);
		const l = line<number>()
			.x((_d, i) => x(i))
			.y((d) => y(d))
			.curve(curveStepBefore);
		const a = area<number>()
			.x((_d, i) => x(i))
			.y0(h - 6)
			.y1((d) => y(d))
			.curve(curveStepBefore);
		return {
			linePath: l(SPH_SERIES) ?? '',
			areaPath: a(SPH_SERIES) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'p1', label: 'Show running press units', tag: 'RUN', exec: () => setFilter('Running') },
		{ id: 'p2', label: 'Isolate halted feeder faults', tag: 'FAULT', exec: () => setFilter('Halted') },
		{ id: 'p3', label: 'Show all pressroom jobs', tag: 'ALL', exec: () => setFilter('All') },
		{ id: 'p4', label: 'Resume selected press unit', tag: 'START', exec: () => resumeSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: PressState) {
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

	function resumeSelected() {
		const item = activeJob;
		if (!item) return;
		jobs = jobs.map((j) => (j.id === item.id ? { ...j, status: 'Running', plateLocked: true } : j));
		statusBanner = `RESUMED ${item.jobCode} · PLATE LOCK ENGAGED`;
	}

	function toggleSwitch(id: string, key: 'plateLocked' | 'uvDryer' | 'densityAuto') {
		jobs = jobs.map((j) => (j.id === id ? { ...j, [key]: !j[key] } : j));
		statusBanner = `UPDATED ${key.toUpperCase()} ON ${id.toUpperCase()}`;
	}

	const mountPress: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.hazard-dot', {
				opacity: 0.2,
				duration: 0.65,
				repeat: -1,
				yoyo: true,
				ease: 'steps(2)'
			});

			gsap.to('.feed-scan', {
				x: 296,
				duration: 2.6,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.cyl-fill', {
				scaleX: 0.82,
				transformOrigin: 'left center',
				duration: 1.1,
				stagger: { each: 0.22, repeat: -1, yoyo: true },
				ease: 'power2.inOut'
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

<div class="brutal-shell" {@attach mountPress}>
	<header class="topbar">
		<div class="brand">
			<span class="stamp" aria-hidden="true">84</span>
			<span class="brand-name">DruckOps 84</span>
			<span class="brand-sub">Industrial Offset Press Queue · Leipzig</span>
		</div>
		<div class="top-right">
			<span class="live-badge">
				<span class="hazard-dot" aria-hidden="true"></span>
				<span>PRESS LIVE</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>CMD</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="floor">
		<section class="hero-head">
			<div>
				<p class="eyebrow">OFFSET PRESSROOM · FLOOR CONSOLE</p>
				<h1>Cylinder Queue &amp; Ink Density Desk</h1>
				<p class="lead">
					Control high-speed offset cylinders, monitor spectrophotometer ink curves, and clear feeder interlocks in real time.
				</p>
			</div>
			<div class="kpi-row">
				<div class="kpi">
					<span class="mono-k">SPEED</span>
					<strong>14.9K SPH</strong>
				</div>
				<div class="kpi">
					<span class="mono-k">DELTA-E</span>
					<strong>0.62</strong>
				</div>
				<div class="kpi accent-kpi">
					<span class="mono-k">HALTS</span>
					<strong>{jobs.filter((j) => j.status === 'Halted').length}</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="block" aria-label="Press Job Queue">
				<div class="block-bar">
					<div class="tabs" role="tablist" aria-label="Press state filter">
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
					<span class="mono-note">{statusBanner}</span>
				</div>

				<div class="job-list">
					{#each visibleJobs as job (job.id)}
						<button
							type="button"
							class={['job-row', { selected: activeJob?.id === job.id }]}
							onclick={() => {
								selectedId = job.id;
								drawerOpen = true;
							}}
						>
							<div class="job-left">
								<span class="mono-code">{job.jobCode} · {job.pressUnit}</span>
								<strong class="job-client">{job.client}</strong>
								<span class="mono-k">SHEETS: {job.sheets}</span>
							</div>
							<span class={['state-pill', { halted: job.status === 'Halted', running: job.status === 'Running' }]}>
								{job.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-col" aria-label="Press Telemetry">
				<div class="block pad">
					<div class="head-line">
						<span class="mono-k">IMPRESSIONS / HOUR (K)</span>
						<span class="mono-code">XL-106</span>
					</div>
					<svg class="sph-svg" viewBox="0 0 320 88" role="img" aria-label="Impressions per hour step chart">
						<path d={sphChart.areaPath} fill="oklch(64% 0.23 38 / 0.22)" />
						<path d={sphChart.linePath} fill="none" stroke="oklch(11% 0 0)" stroke-width="2.5" />
						<line
							class="feed-scan"
							x1="8"
							y1="4"
							x2="8"
							y2="84"
							stroke="oklch(64% 0.23 38)"
							stroke-width="2"
						/>
					</svg>
				</div>

				<div class="block pad">
					<div class="head-line">
						<span class="mono-k">INK CYLINDER PRESSURE</span>
						<span class="mono-code">4 UNITS</span>
					</div>
					<div class="cyl-list">
						{#each CYLINDERS as c (c.label)}
							<div>
								<div class="cyl-top">
									<span class="mono-k">{c.label}</span>
									<span class="mono-code">{c.bar}%</span>
								</div>
								<div class="cyl-track">
									<div class="cyl-fill" style:width={`${c.bar}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeJob}
					<div class="block pad">
						<div class="head-line">
							<span class="mono-k">ACTIVE UNIT</span>
							<span class="mono-code">{activeJob.jobCode}</span>
						</div>
						<p class="unit-title">{activeJob.client}</p>
						<p class="unit-notes">{activeJob.notes}</p>
						<div class="btn-group">
							<button type="button" class="orange-btn" onclick={() => (drawerOpen = true)}>
								Inspect Unit
							</button>
							<button type="button" class="dark-btn" onclick={resumeSelected}>
								Resume Press
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeJob}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Press Unit Inspector">
			<div class="drawer-head">
				<div>
					<span class="mono-code">{activeJob.jobCode}</span>
					<h2>{activeJob.client}</h2>
				</div>
				<button type="button" class="dark-btn" aria-label="Close inspector" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="unit-notes">{activeJob.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeJob.plateLocked}
					class={['sw-row', { on: activeJob.plateLocked }]}
					onclick={() => toggleSwitch(activeJob.id, 'plateLocked')}
				>
					<span>Cylinder Plate Lock</span>
					<span class="sw-box">{activeJob.plateLocked ? 'ON' : 'OFF'}</span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeJob.uvDryer}
					class={['sw-row', { on: activeJob.uvDryer }]}
					onclick={() => toggleSwitch(activeJob.id, 'uvDryer')}
				>
					<span>LED-UV Curing Array</span>
					<span class="sw-box">{activeJob.uvDryer ? 'ON' : 'OFF'}</span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeJob.densityAuto}
					class={['sw-row', { on: activeJob.densityAuto }]}
					onclick={() => toggleSwitch(activeJob.id, 'densityAuto')}
				>
					<span>Closed-Loop Ink Density</span>
					<span class="sw-box">{activeJob.densityAuto ? 'ON' : 'OFF'}</span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Pressroom Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="TYPE PRESS COMMAND..."
				bind:value={paletteQuery}
			/>
			<div>
				{#each matchingCommands as cmd (cmd.id)}
					<button
						type="button"
						class="palette-item"
						onclick={() => {
							cmd.exec();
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

	.brutal-shell {
		--bone: oklch(93% 0.01 90);
		--card: oklch(98% 0.005 90);
		--ink: oklch(11% 0 0);
		--muted: oklch(40% 0.01 90);
		--orange: oklch(64% 0.23 38);
		--yellow: oklch(86% 0.17 95);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--bone);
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
		background: var(--card);
		border-bottom: 2px solid var(--ink);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.stamp {
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.78rem;
		font-weight: 800;
		background: var(--ink);
		color: var(--orange);
		padding: 5px 8px;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.96rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
		border-left: 2px solid var(--ink);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.live-badge {
		display: none;
		align-items: center;
		gap: 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		background: var(--yellow);
		border: 2px solid var(--ink);
		padding: 4px 8px;
	}

	.hazard-dot {
		width: 8px;
		height: 8px;
		background: var(--ink);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border: 2px solid var(--ink);
		background: var(--orange);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		cursor: pointer;
	}

	.floor {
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
		margin-bottom: 18px;
	}

	.eyebrow {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--orange);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(1.5rem, 3vw, 2.3rem);
		line-height: 1.12;
		min-height: 1.2em;
	}

	.lead {
		margin: 0;
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.5;
		max-width: 60ch;
		min-height: 2.8em;
	}

	.kpi-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 8px;
	}

	.kpi {
		background: var(--card);
		border: 2px solid var(--ink);
		padding: 10px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.accent-kpi {
		background: var(--yellow);
	}

	.kpi strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.mono-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.block {
		background: var(--card);
		border: 2px solid var(--ink);
		box-shadow: 4px 4px 0 var(--ink);
		min-width: 0;
	}

	.pad {
		padding: 14px;
	}

	.block-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 10px 12px;
		border-bottom: 2px solid var(--ink);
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
		border: 2px solid var(--ink);
		background: var(--bone);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--ink);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
	}

	.job-row {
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
		border-bottom: 2px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.job-row:last-child {
		border-bottom: 0;
	}

	.job-row.selected {
		background: oklch(64% 0.23 38 / 0.14);
	}

	.job-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.job-client {
		font-size: 1rem;
		font-weight: 700;
	}

	.state-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 4px 10px;
		border: 2px solid var(--ink);
		background: var(--bone);
	}

	.state-pill.running {
		background: var(--yellow);
	}

	.state-pill.halted {
		background: var(--orange);
	}

	.side-col {
		display: flex;
		flex-direction: column;
		gap: 16px;
		min-width: 0;
	}

	.head-line {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10px;
	}

	.sph-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.cyl-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.cyl-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.cyl-track {
		height: 10px;
		border: 2px solid var(--ink);
		background: var(--bone);
	}

	.cyl-fill {
		height: 100%;
		background: var(--orange);
	}

	.unit-title {
		margin: 0 0 6px;
		font-weight: 700;
	}

	.unit-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-group {
		display: flex;
		gap: 8px;
	}

	.orange-btn,
	.dark-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border: 2px solid var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		cursor: pointer;
	}

	.orange-btn {
		background: var(--orange);
		color: var(--ink);
	}

	.dark-btn {
		background: var(--ink);
		color: var(--card);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(11% 0 0 / 0.55);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--card);
		border-left: 2px solid var(--ink);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: opacity 0.18s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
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
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 1.1rem;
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
		border: 2px solid var(--ink);
		background: var(--bone);
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.sw-box {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		padding: 3px 8px;
		border: 2px solid var(--ink);
		background: var(--card);
	}

	.sw-row.on .sw-box {
		background: var(--orange);
	}

	.palette {
		position: fixed;
		top: 84px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 50;
		width: min(500px, calc(100vw - 32px));
		background: var(--card);
		border: 2px solid var(--ink);
		box-shadow: 6px 6px 0 var(--ink);
		transition: opacity 0.16s ease, transform 0.2s ease;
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
		border-bottom: 2px solid var(--ink);
		background: var(--yellow);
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
		border-bottom: 2px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.palette-item:last-child {
		border-bottom: 0;
	}

	@media (hover: hover) and (pointer: fine) {
		.job-row:hover,
		.palette-item:hover {
			background: var(--bone);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.live-badge {
			display: inline-flex;
		}
		.floor {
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
		.palette {
			transition: none;
		}
	}
</style>
