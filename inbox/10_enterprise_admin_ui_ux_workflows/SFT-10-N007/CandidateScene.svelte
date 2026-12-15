<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type FiringStage = 'All' | 'Bisque' | 'Reduction' | 'Cooling' | 'Unloaded';

	interface KilnBatch {
		id: string;
		batchCode: string;
		title: string;
		clayBody: string;
		tempC: string;
		status: Exclude<FiringStage, 'All'>;
		damperTrim: boolean;
		soakHold: boolean;
		pyroLog: boolean;
		notes: string;
	}

	const INITIAL_BATCHES: KilnBatch[] = [
		{
			id: 'ks-01',
			batchCode: 'KILN 02 · CONE 10',
			title: 'Shino Tea Bowls — 48 pcs',
			clayBody: 'Shigaraki Coarse Iron',
			tempC: '1,278 °C',
			status: 'Reduction',
			damperTrim: true,
			soakHold: true,
			pyroLog: true,
			notes: 'Body reduction engaged at 980°C; carbon trapping steady across upper shelf.'
		},
		{
			id: 'ks-02',
			batchCode: 'KILN 01 · CONE 06',
			title: 'Porcelain Pouring Vessels — 64 pcs',
			clayBody: 'Amakusa Translucent',
			tempC: '995 °C',
			status: 'Bisque',
			damperTrim: false,
			soakHold: false,
			pyroLog: true,
			notes: 'Slow quartz-inversion ramp at 65°C/hr; zero moisture vapor at top peephole.'
		},
		{
			id: 'ks-03',
			batchCode: 'KILN 03 · CONE 10',
			title: 'Ash-Glaze Serving Plates — 30 pcs',
			clayBody: 'Mashiko Stoneware',
			tempC: '312 °C',
			status: 'Cooling',
			damperTrim: false,
			soakHold: false,
			pyroLog: true,
			notes: 'Natural 24-hour sealed cool-down; door unlock scheduled tomorrow 07:30 JST.'
		},
		{
			id: 'ks-04',
			batchCode: 'KILN 04 · CONE 8',
			title: 'Oribe Tokkuri Set — 24 pcs',
			clayBody: 'Mino Buff Clay',
			tempC: '28 °C',
			status: 'Unloaded',
			damperTrim: false,
			soakHold: false,
			pyroLog: true,
			notes: 'Copper-green glaze pools clear; 23 of 24 pieces passed studio inspection.'
		}
	];

	const FIRING_CURVE_C = [120, 290, 480, 690, 880, 1040, 1180, 1265, 1285, 1270, 960, 640];
	const THERMOCOUPLES = [
		{ zone: 'UPPER ARCH', pct: 92 },
		{ zone: 'MID STACK', pct: 88 },
		{ zone: 'LOWER FLUE', pct: 84 }
	];
	const FILTERS: FiringStage[] = ['All', 'Bisque', 'Reduction', 'Cooling', 'Unloaded'];

	let batches = $state<KilnBatch[]>(INITIAL_BATCHES.map((b) => ({ ...b })));
	let activeFilter = $state<FiringStage>('All');
	let selectedId = $state<string>(INITIAL_BATCHES[0]?.id ?? 'ks-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let studioNote = $state('Kiln 02 holding Cone 10 soak · damper 42%');

	const visibleBatches = $derived.by(() =>
		activeFilter === 'All' ? batches : batches.filter((b) => b.status === activeFilter)
	);

	const activeBatch = $derived.by(
		() => batches.find((b) => b.id === selectedId) ?? batches[0] ?? INITIAL_BATCHES[0]
	);

	const pyroCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, FIRING_CURVE_C.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([0, 1380]).range([h - 10, 10]);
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
			linePath: l(FIRING_CURVE_C) ?? '',
			areaPath: a(FIRING_CURVE_C) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'k1', label: 'Filter active reduction firings', tag: 'FIRE', run: () => setFilter('Reduction') },
		{ id: 'k2', label: 'Show cooling kilns', tag: 'COOL', run: () => setFilter('Cooling') },
		{ id: 'k3', label: 'Show complete kiln logbook', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'k4', label: 'Engage 30-min soak hold on selected', tag: 'SOAK', run: () => engageSoak() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: FiringStage) {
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

	function engageSoak() {
		const target = activeBatch;
		if (!target) return;
		batches = batches.map((b) => (b.id === target.id ? { ...b, soakHold: true, pyroLog: true } : b));
		studioNote = `Engaged 30-min soak hold on ${target.batchCode}`;
	}

	function toggleKilnFlag(id: string, key: 'damperTrim' | 'soakHold' | 'pyroLog') {
		batches = batches.map((b) => (b.id === id ? { ...b, [key]: !b[key] } : b));
		studioNote = `Adjusted ${key} on ${id.toUpperCase()}`;
	}

	const mountStudio: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.ember-dot', {
				opacity: 0.35,
				scale: 0.86,
				duration: 1.8,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.pyro-cursor', {
				x: 294,
				duration: 5.5,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.thermo-fill', {
				scaleX: 0.91,
				transformOrigin: 'left center',
				duration: 2.0,
				stagger: { each: 0.4, repeat: -1, yoyo: true },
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

<div class="wabi-shell" {@attach mountStudio}>
	<header class="topbar">
		<div class="brand">
			<span class="seal-mark" aria-hidden="true">窯</span>
			<span class="brand-name">Kobo Supply</span>
			<span class="brand-sub">Kiln Scheduler &amp; Raw Clay Ledger · Mashiko</span>
		</div>
		<div class="top-right">
			<span class="kiln-pill">
				<span class="ember-dot" aria-hidden="true"></span>
				<span>1,278 °C</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Logbook</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="kobo-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">WORKSHOP LOG · KILN &amp; GLAZE SCHEDULE</p>
				<h1>Quiet Firing &amp; Clay Stock Ledger</h1>
				<p class="lead">
					Tend reduction curves, monitor shelf thermocouples, and balance stoneware clay inventory across four studio kilns.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">PEAK CONE</span>
					<strong>1,285 °C</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">CLAY RESERVE</span>
					<strong>420 kg</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">ACTIVE KILNS</span>
					<strong>3 / 4</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="washi-card" aria-label="Kiln Firing Schedule">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Firing stage filter">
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
					<span class="mono-note">{studioNote}</span>
				</div>

				<div class="batch-list">
					{#each visibleBatches as b (b.id)}
						<button
							type="button"
							class={['batch-row', { selected: activeBatch?.id === b.id }]}
							onclick={() => {
								selectedId = b.id;
								drawerOpen = true;
							}}
						>
							<div class="batch-left">
								<span class="mono-rust">{b.batchCode} · {b.tempC}</span>
								<strong class="batch-title">{b.title}</strong>
								<span class="batch-sub">{b.clayBody}</span>
							</div>
							<span class={['stage-pill', { hot: b.status === 'Reduction', moss: b.status === 'Unloaded' }]}>
								{b.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Pyrometer Telemetry">
				<div class="washi-card pad">
					<div class="panel-top">
						<span class="mono-k">CONE 10 FIRING CURVE (°C)</span>
						<span class="mono-rust">14 HR CYCLE</span>
					</div>
					<svg class="pyro-svg" viewBox="0 0 320 88" role="img" aria-label="Kiln firing temperature curve">
						<path d={pyroCurve.areaPath} fill="oklch(55% 0.13 42 / 0.14)" />
						<path d={pyroCurve.linePath} fill="none" stroke="oklch(55% 0.13 42)" stroke-width="2" />
						<line
							class="pyro-cursor"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(22% 0.012 65 / 0.5)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="washi-card pad">
					<div class="panel-top">
						<span class="mono-k">CHAMBER THERMOCOUPLES</span>
						<span class="mono-rust">KILN 02</span>
					</div>
					<div class="thermo-list">
						{#each THERMOCOUPLES as tc (tc.zone)}
							<div>
								<div class="thermo-top">
									<span class="mono-k">{tc.zone}</span>
									<span class="mono-rust">{tc.pct}%</span>
								</div>
								<div class="thermo-track">
									<div class="thermo-fill" style:width={`${tc.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeBatch}
					<div class="washi-card pad">
						<div class="panel-top">
							<span class="mono-k">ACTIVE BATCH</span>
							<span class="mono-rust">{activeBatch.batchCode}</span>
						</div>
						<p class="batch-detail-title">{activeBatch.title}</p>
						<p class="batch-notes">{activeBatch.notes}</p>
						<div class="btn-row">
							<button type="button" class="sumi-btn" onclick={() => (drawerOpen = true)}>
								Damper Controls
							</button>
							<button type="button" class="ghost-btn" onclick={engageSoak}>
								Soak Hold
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeBatch}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Kiln Batch Controls">
			<div class="drawer-head">
				<div>
					<span class="mono-rust">{activeBatch.batchCode}</span>
					<h2>{activeBatch.title}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="batch-notes">{activeBatch.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeBatch.damperTrim}
					class={['sw-row', { on: activeBatch.damperTrim }]}
					onclick={() => toggleKilnFlag(activeBatch.id, 'damperTrim')}
				>
					<span>Flue Damper Reduction Trim</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBatch.soakHold}
					class={['sw-row', { on: activeBatch.soakHold }]}
					onclick={() => toggleKilnFlag(activeBatch.id, 'soakHold')}
				>
					<span>Peak Cone 30-Min Soak Hold</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBatch.pyroLog}
					class={['sw-row', { on: activeBatch.pyroLog }]}
					onclick={() => toggleKilnFlag(activeBatch.id, 'pyroLog')}
				>
					<span>Continuous Pyrometer Archive</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Workshop Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search kiln actions..."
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
						<span class="mono-rust">{cmd.tag}</span>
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

	.wabi-shell {
		--washi: oklch(95.5% 0.015 86);
		--clay: oklch(91% 0.018 82);
		--card: oklch(97.5% 0.01 86);
		--border: oklch(83% 0.018 78);
		--sumi: oklch(22% 0.012 65);
		--muted: oklch(48% 0.015 68);
		--rust: oklch(55% 0.13 42);
		--moss: oklch(49% 0.07 135);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--washi);
		color: var(--sumi);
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
		background: oklch(96.5% 0.012 86 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.seal-mark {
		width: 30px;
		height: 30px;
		border-radius: 6px;
		border: 1px solid var(--rust);
		color: var(--rust);
		font-family: 'Newsreader Variable', serif;
		font-size: 0.95rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Newsreader Variable', Georgia, serif;
		font-weight: 600;
		font-size: 1.3rem;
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

	.kiln-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--rust);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(55% 0.13 42 / 0.35);
	}

	.ember-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--rust);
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
		color: var(--sumi);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--rust);
	}

	.kobo-main {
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
		color: var(--rust);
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

	.mono-rust {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--rust);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.washi-card {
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
		background: var(--sumi);
		border-color: var(--sumi);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.batch-row {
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
		color: var(--sumi);
		font: inherit;
		cursor: pointer;
	}

	.batch-row:last-child {
		border-bottom: 0;
	}

	.batch-row.selected {
		background: oklch(55% 0.13 42 / 0.08);
	}

	.batch-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.batch-title {
		font-family: 'Newsreader Variable', Georgia, serif;
		font-size: 1.15rem;
		font-weight: 500;
	}

	.batch-sub {
		font-size: 0.82rem;
		color: var(--muted);
	}

	.stage-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.stage-pill.hot {
		border-color: var(--rust);
		color: var(--rust);
	}

	.stage-pill.moss {
		border-color: var(--moss);
		color: var(--moss);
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

	.pyro-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.thermo-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.thermo-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.thermo-track {
		height: 7px;
		border-radius: 999px;
		background: var(--clay);
		overflow: hidden;
	}

	.thermo-fill {
		height: 100%;
		background: var(--rust);
	}

	.batch-detail-title {
		margin: 0 0 6px;
		font-family: 'Newsreader Variable', Georgia, serif;
		font-size: 1.2rem;
	}

	.batch-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.sumi-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 8px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.sumi-btn {
		border: 1px solid var(--sumi);
		background: var(--sumi);
		color: var(--card);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--washi);
		color: var(--sumi);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(22% 0.012 65 / 0.42);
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
		font-size: 1.4rem;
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
		background: var(--washi);
		color: var(--sumi);
		font: inherit;
		font-size: 0.86rem;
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
		background: var(--rust);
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
		border: 1px solid var(--rust);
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
		background: var(--washi);
		color: var(--sumi);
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
		color: var(--sumi);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.batch-row:hover,
		.palette-item:hover {
			background: var(--clay);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.kiln-pill {
			display: inline-flex;
		}
		.kobo-main {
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
