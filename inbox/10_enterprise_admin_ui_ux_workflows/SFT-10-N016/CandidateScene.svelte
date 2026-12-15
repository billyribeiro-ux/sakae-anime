<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type BusKind = 'All' | 'Mastering' | 'Tracking' | 'Stem Bus' | 'Aux';

	interface AudioBus {
		id: string;
		patchCode: string;
		name: string;
		clockRate: string;
		lufs: string;
		kind: Exclude<BusKind, 'All'>;
		phantom48v: boolean;
		analogInsert: boolean;
		dantePrimary: boolean;
		notes: string;
	}

	const INITIAL_BUSES: AudioBus[] = [
		{
			id: 'tm-01',
			patchCode: 'BUS 01-02 · MADI',
			name: 'Main Stereo Mastering Chain',
			clockRate: '192 kHz · Word Lock',
			lufs: '-14.1 LUFS',
			kind: 'Mastering',
			phantom48v: false,
			analogInsert: true,
			dantePrimary: true,
			notes: 'Routed through tube passive EQ and transformer limiter; true peak ceiling -1.0 dBTP.'
		},
		{
			id: 'tm-02',
			patchCode: 'BUS 03-08 · DANTE',
			name: 'Live Room Decca Tree Array',
			clockRate: '96 kHz · PTPv2',
			lufs: '-18.4 LUFS',
			kind: 'Tracking',
			phantom48v: true,
			analogInsert: false,
			dantePrimary: true,
			notes: 'Three omni condensers fed via discrete Class-A preamps; +48V phantom locked.'
		},
		{
			id: 'tm-03',
			patchCode: 'BUS 09-12 · AES',
			name: 'Orchestral Brass & Woodwind Stem',
			clockRate: '96 kHz · AES3',
			lufs: '-16.2 LUFS',
			kind: 'Stem Bus',
			phantom48v: false,
			analogInsert: true,
			dantePrimary: true,
			notes: 'Mid-side matrix active with +1.2 dB air shelf above 12 kHz.'
		},
		{
			id: 'tm-04',
			patchCode: 'AUX 01-02 · PLATE',
			name: 'EMT 140 Steel Plate Chamber',
			clockRate: '96 kHz · Analog Send',
			lufs: '-24.6 LUFS',
			kind: 'Aux',
			phantom48v: false,
			analogInsert: true,
			dantePrimary: false,
			notes: 'Mechanical damper set to 2.2s decay; return patched to Console Fader 24.'
		}
	];

	const LUFS_TRACE = [-17.2, -16.4, -15.1, -14.6, -14.2, -13.9, -14.4, -14.8, -14.1, -13.8, -14.2, -14.1];
	const VU_CHANNELS = [
		{ ch: 'MASTER L · PPM', pct: 86 },
		{ ch: 'MASTER R · PPM', pct: 84 },
		{ ch: 'PLATE RET · VU', pct: 62 }
	];
	const FILTERS: BusKind[] = ['All', 'Mastering', 'Tracking', 'Stem Bus', 'Aux'];

	let buses = $state<AudioBus[]>(INITIAL_BUSES.map((b) => ({ ...b })));
	let activeFilter = $state<BusKind>('All');
	let selectedId = $state<string>(INITIAL_BUSES[0]?.id ?? 'tm-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let consoleNote = $state('PTPv2 Grandmaster · 0.00 ppm clock drift');

	const visibleBuses = $derived.by(() =>
		activeFilter === 'All' ? buses : buses.filter((b) => b.kind === activeFilter)
	);

	const activeBus = $derived.by(
		() => buses.find((b) => b.id === selectedId) ?? buses[0] ?? INITIAL_BUSES[0]
	);

	const lufsCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, LUFS_TRACE.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([-20, -12]).range([h - 10, 10]);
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
			linePath: l(LUFS_TRACE) ?? '',
			areaPath: a(LUFS_TRACE) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'u1', label: 'Filter Mastering signal chain', tag: 'MSTR', run: () => setFilter('Mastering') },
		{ id: 'u2', label: 'Filter Live Room tracking buses', tag: 'TRK', run: () => setFilter('Tracking') },
		{ id: 'u3', label: 'Show complete studio patchbay', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'u4', label: 'Engage analog insert on selected', tag: 'INS', run: () => engageInsert() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: BusKind) {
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

	function engageInsert() {
		const target = activeBus;
		if (!target) return;
		buses = buses.map((b) =>
			b.id === target.id ? { ...b, analogInsert: true, dantePrimary: true } : b
		);
		consoleNote = `Patched analog insert on ${target.patchCode}`;
	}

	function toggleBusSwitch(id: string, key: 'phantom48v' | 'analogInsert' | 'dantePrimary') {
		buses = buses.map((b) => (b.id === id ? { ...b, [key]: !b[key] } : b));
		consoleNote = `Updated ${key} on ${id.toUpperCase()}`;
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

			gsap.to('.clock-dot', {
				opacity: 0.3,
				duration: 1.0,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.playhead-sweep', {
				x: 294,
				duration: 3.2,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.vu-fill', {
				scaleX: 0.78,
				transformOrigin: 'left center',
				duration: 0.75,
				stagger: { each: 0.2, repeat: -1, yoyo: true },
				ease: 'power1.inOut'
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

<div class="studio-shell" {@attach mountConsole}>
	<header class="topbar">
		<div class="brand">
			<span class="fader-mark" aria-hidden="true">dB</span>
			<span class="brand-name">Tonmeister OS</span>
			<span class="brand-sub">Acoustic Studio Patchbay &amp; Dante Routing</span>
		</div>
		<div class="top-right">
			<span class="clock-pill">
				<span class="clock-dot" aria-hidden="true"></span>
				<span>192 KHZ LOCK</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Patch</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="desk-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">MASTERING SUITE A · DANTE &amp; ANALOG ROUTING</p>
				<h1>Studio Patchbay &amp; Loudness Desk</h1>
				<p class="lead">
					Route 192 kHz mastering buses, engage hardware tube inserts, and monitor true-peak LUFS headroom in real time.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">INTEGRATED</span>
					<strong>-14.1 LUFS</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">TRUE PEAK</span>
					<strong>-1.0 dBTP</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">WORD CLOCK</span>
					<strong>192 kHz</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="slab-card" aria-label="Patchbay Routing Ledger">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Bus kind filter">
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
					<span class="mono-note">{consoleNote}</span>
				</div>

				<div class="bus-list">
					{#each visibleBuses as bus (bus.id)}
						<button
							type="button"
							class={['bus-row', { selected: activeBus?.id === bus.id }]}
							onclick={() => {
								selectedId = bus.id;
								drawerOpen = true;
							}}
						>
							<div class="bus-left">
								<span class="mono-brass">{bus.patchCode} · {bus.lufs}</span>
								<strong class="bus-name">{bus.name}</strong>
								<span class="mono-k">{bus.clockRate}</span>
							</div>
							<span class={['bus-badge', { insert: bus.analogInsert }]}>
								{bus.analogInsert ? 'Insert Active' : bus.kind}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Loudness Telemetry">
				<div class="slab-card pad">
					<div class="panel-top">
						<span class="mono-k">SHORT-TERM LOUDNESS (LUFS)</span>
						<span class="mono-brass">EBU R128</span>
					</div>
					<svg class="lufs-svg" viewBox="0 0 320 88" role="img" aria-label="LUFS loudness curve">
						<path d={lufsCurve.areaPath} fill="oklch(74% 0.12 78 / 0.2)" />
						<path d={lufsCurve.linePath} fill="none" stroke="oklch(76% 0.12 78)" stroke-width="2" />
						<line
							class="playhead-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(92% 0.015 80 / 0.65)"
							stroke-width="1.4"
						/>
					</svg>
				</div>

				<div class="slab-card pad">
					<div class="panel-top">
						<span class="mono-k">STEREO VU / PPM METERS</span>
						<span class="mono-brass">3 BUSES</span>
					</div>
					<div class="vu-list">
						{#each VU_CHANNELS as vu (vu.ch)}
							<div>
								<div class="vu-top">
									<span class="mono-k">{vu.ch}</span>
									<span class="mono-brass">{vu.pct}%</span>
								</div>
								<div class="vu-track">
									<div class="vu-fill" style:width={`${vu.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeBus}
					<div class="slab-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED CHANNEL STRIP</span>
							<span class="mono-brass">{activeBus.patchCode}</span>
						</div>
						<p class="strip-title">{activeBus.name}</p>
						<p class="strip-notes">{activeBus.notes}</p>
						<div class="btn-row">
							<button type="button" class="brass-btn" onclick={() => (drawerOpen = true)}>
								Routing Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={engageInsert}>
								Patch Insert
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeBus}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Channel Strip Routing">
			<div class="drawer-head">
				<div>
					<span class="mono-brass">{activeBus.patchCode}</span>
					<h2>{activeBus.name}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="strip-notes">{activeBus.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeBus.phantom48v}
					class={['sw-row', { on: activeBus.phantom48v }]}
					onclick={() => toggleBusSwitch(activeBus.id, 'phantom48v')}
				>
					<span>+48V Condenser Phantom Power</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBus.analogInsert}
					class={['sw-row', { on: activeBus.analogInsert }]}
					onclick={() => toggleBusSwitch(activeBus.id, 'analogInsert')}
				>
					<span>Hardware Analog Insert Loop</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeBus.dantePrimary}
					class={['sw-row', { on: activeBus.dantePrimary }]}
					onclick={() => toggleBusSwitch(activeBus.id, 'dantePrimary')}
				>
					<span>Dante Primary Network Lock</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Patchbay Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search studio routing commands..."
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
						<span class="mono-brass">{cmd.tag}</span>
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

	.studio-shell {
		--bg: oklch(19% 0.008 65);
		--slab: oklch(24% 0.011 60);
		--slab-hi: oklch(29% 0.013 60);
		--border: oklch(36% 0.014 62);
		--cream: oklch(93% 0.014 82);
		--muted: oklch(70% 0.014 74);
		--brass: oklch(74% 0.12 78);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--bg);
		color: var(--cream);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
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
		background: oklch(21% 0.009 62 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.fader-mark {
		width: 30px;
		height: 30px;
		border-radius: 5px;
		border: 1px solid var(--brass);
		color: var(--brass);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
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

	.clock-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
		padding: 0 10px;
		height: 32px;
		border-radius: 6px;
		border: 1px solid oklch(74% 0.12 78 / 0.45);
	}

	.clock-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--brass);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-radius: 6px;
		border: 1px solid var(--border);
		background: var(--slab);
		color: var(--cream);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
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
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: var(--brass);
	}

	h1 {
		margin: 0 0 8px;
		font-size: clamp(1.8rem, 3.3vw, 2.55rem);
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
		background: var(--slab);
		border: 1px solid var(--border);
		border-radius: 8px;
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

	.mono-brass {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.slab-card {
		background: var(--slab);
		border: 1px solid var(--border);
		border-radius: 10px;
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
		border-radius: 6px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.filter-btn.active {
		border-color: var(--brass);
		background: oklch(74% 0.12 78 / 0.18);
		color: var(--cream);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.bus-row {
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

	.bus-row:last-child {
		border-bottom: 0;
	}

	.bus-row.selected {
		background: oklch(74% 0.12 78 / 0.09);
	}

	.bus-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.bus-name {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.bus-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 6px;
		border: 1px solid var(--border);
		color: var(--muted);
	}

	.bus-badge.insert {
		border-color: var(--brass);
		color: var(--brass);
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

	.lufs-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.vu-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.vu-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.vu-track {
		height: 8px;
		border-radius: 4px;
		background: var(--slab-hi);
		overflow: hidden;
	}

	.vu-fill {
		height: 100%;
		background: linear-gradient(90deg, oklch(68% 0.12 135), var(--brass));
	}

	.strip-title {
		margin: 0 0 6px;
		font-weight: 600;
	}

	.strip-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.brass-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 6px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.brass-btn {
		border: 1px solid var(--brass);
		background: oklch(74% 0.12 78 / 0.22);
		color: var(--cream);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--slab-hi);
		color: var(--cream);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(10% 0.005 65 / 0.65);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--slab);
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
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--slab-hi);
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
		background: var(--brass);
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
		background: var(--slab);
		border: 1px solid var(--brass);
		border-radius: 10px;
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
		background: var(--slab-hi);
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
		.bus-row:hover,
		.palette-item:hover {
			background: var(--slab-hi);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.clock-pill {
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
		.knob {
			transition: none;
		}
	}
</style>
