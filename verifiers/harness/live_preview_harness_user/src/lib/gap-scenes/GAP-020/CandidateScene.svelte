<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { Dialog, Switch, Tabs } from 'bits-ui';
	import { ElementSize } from 'runed';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import { AreaSeries, ColorType, createChart } from 'lightweight-charts';
	import * as v from 'valibot';
	import {
		ChartLineUp,
		CheckCircle,
		Command as CommandIcon,
		Lightning,
		SlidersHorizontal,
		Wind,
		X
	} from 'phosphor-svelte';

	type CorridorId = 'se3' | 'no1' | 'dk1';

	interface CorridorSpec {
		id: CorridorId;
		code: string;
		label: string;
		outputMw: string;
		frequency: string;
		reserve: string;
		series: readonly number[];
	}

	const CORRIDORS: readonly CorridorSpec[] = [
		{
			id: 'se3',
			code: 'SE-3',
			label: 'Gothenburg Hydro-Wind',
			outputMw: '4,820 MW',
			frequency: '50.01 Hz',
			reserve: '+312 MW',
			series: [3840, 4010, 4180, 4120, 4390, 4520, 4480, 4670, 4740, 4820]
		},
		{
			id: 'no1',
			code: 'NO-1',
			label: 'Oslo Fjord Hydro Link',
			outputMw: '3,640 MW',
			frequency: '49.99 Hz',
			reserve: '+248 MW',
			series: [3120, 3260, 3310, 3400, 3380, 3490, 3550, 3590, 3610, 3640]
		},
		{
			id: 'dk1',
			code: 'DK-1',
			label: 'Skagerrak Offshore Array',
			outputMw: '2,910 MW',
			frequency: '50.02 Hz',
			reserve: '+184 MW',
			series: [2150, 2320, 2480, 2590, 2540, 2680, 2760, 2810, 2860, 2910]
		}
	];

	const DispatchRuleSchema = v.object({
		substation: v.pipe(v.string(), v.trim(), v.minLength(3, 'Substation identifier required')),
		capMw: v.pipe(v.number(), v.minValue(100, 'Minimum dispatch 100 MW'), v.maxValue(6000, 'Exceeds 6,000 MW corridor limit'))
	});

	let activeCorridor = $state<CorridorId>('se3');
	let activeTab = $state('load');
	let autoBalance = $state(true);
	let commandOpen = $state(false);
	let substation = $state('Göta Interconnector West');
	let capMw = $state(4500);
	let telemetryTick = $state(0);

	const corridor = $derived(CORRIDORS.find((c) => c.id === activeCorridor) ?? CORRIDORS[0]);
	const ruleCheck = $derived(v.safeParse(DispatchRuleSchema, { substation, capMw }));

	let chartHost = $state<HTMLElement | undefined>(undefined);
	const chartSize = new ElementSize(() => chartHost);

	const bindChartHost: Attachment<HTMLElement> = (el) => {
		chartHost = el;
		return () => {
			chartHost = undefined;
		};
	};

	const splineGeometry = $derived.by(() => {
		const w = Math.max(300, Math.round(chartSize.width || 620));
		const h = 250;
		const pad = { top: 18, right: 18, bottom: 26, left: 54 };
		const pts = corridor.series.map((val, i) => ({
			x: i,
			y: val + Math.sin(telemetryTick * 0.45 + i * 0.7) * 28
		}));
		const xScale = scaleLinear().domain([0, pts.length - 1]).range([pad.left, w - pad.right]);
		const yScale = scaleLinear().domain([2000, 5200]).range([h - pad.bottom, pad.top]);

		const lineGen = line<{ x: number; y: number }>()
			.x((d) => xScale(d.x))
			.y((d) => yScale(d.y))
			.curve(curveMonotoneX);

		const areaGen = area<{ x: number; y: number }>()
			.x((d) => xScale(d.x))
			.y0(h - pad.bottom)
			.y1((d) => yScale(d.y))
			.curve(curveMonotoneX);

		const last = pts[pts.length - 1] ?? { x: 0, y: 4000 };
		return {
			w,
			h,
			pad,
			lineD: lineGen(pts) ?? '',
			areaD: areaGen(pts) ?? '',
			dotX: xScale(last.x),
			dotY: yScale(last.y),
			ticks: [2500, 3500, 4500].map((val) => ({ val, y: yScale(val) }))
		};
	});

	function selectCorridor(id: CorridorId) {
		const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
		if (typeof doc.startViewTransition === 'function') {
			doc.startViewTransition(() => {
				activeCorridor = id;
			});
		} else {
			activeCorridor = id;
		}
	}

	const attachTelemetryLoop: Attachment<HTMLElement> = () => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mq.matches) return;
		let rafId = 0;
		let destroyed = false;
		let last = performance.now();
		const step = (now: number) => {
			if (destroyed) return;
			if (now - last > 280) {
				telemetryTick += 1;
				last = now;
			}
			rafId = window.requestAnimationFrame(step);
		};
		rafId = window.requestAnimationFrame(step);
		return () => {
			destroyed = true;
			window.cancelAnimationFrame(rafId);
		};
	};

	const attachFrequencyChart: Attachment<HTMLElement> = (container) => {
		const chart = createChart(container, {
			width: Math.max(280, container.clientWidth || 560),
			height: Math.max(220, container.clientHeight || 250),
			layout: {
				background: { type: ColorType.Solid, color: '#0e141f' },
				textColor: '#8ba1ba'
			},
			grid: {
				vertLines: { color: '#1b2638' },
				horzLines: { color: '#1b2638' }
			},
			rightPriceScale: { borderColor: '#243248' },
			timeScale: { borderColor: '#243248' }
		});
		const series = chart.addSeries(AreaSeries, {
			lineColor: '#38d9c0',
			topColor: 'rgba(56, 217, 192, 0.34)',
			bottomColor: 'rgba(56, 217, 192, 0.02)',
			lineWidth: 2
		});
		series.setData([
			{ time: '2026-12-01', value: 49.98 },
			{ time: '2026-12-02', value: 50.01 },
			{ time: '2026-12-03', value: 50.03 },
			{ time: '2026-12-04', value: 49.99 },
			{ time: '2026-12-05', value: 50.02 },
			{ time: '2026-12-06', value: 50.00 },
			{ time: '2026-12-07', value: 50.04 },
			{ time: '2026-12-08', value: 50.01 },
			{ time: '2026-12-09', value: 49.99 },
			{ time: '2026-12-10', value: 50.02 }
		]);
		chart.timeScale().fitContent();

		const ro = new ResizeObserver(() => {
			if (container.clientWidth > 0 && container.clientHeight > 0) {
				chart.applyOptions({
					width: Math.max(280, container.clientWidth),
					height: Math.max(220, container.clientHeight)
				});
				chart.timeScale().fitContent();
			}
		});
		ro.observe(container);

		return () => {
			ro.disconnect();
			chart.remove();
		};
	};
</script>

<main class="grid-os" {@attach attachTelemetryLoop}>
	<!-- Real SaaS Left Navigation Rail -->
	<aside class="nav-rail" aria-label="Grid Corridors">
		<div class="rail-brand">
			<span class="brand-icon" aria-hidden="true">
				<Wind size={17} weight="bold" />
			</span>
			<div>
				<span class="brand-name">VATTENKRAFT</span>
				<span class="brand-sub mono">NORDIC DISPATCH</span>
			</div>
		</div>

		<nav class="corridor-nav">
			<span class="rail-heading mono">CORRIDORS</span>
			{#each CORRIDORS as c (c.id)}
				<button
					type="button"
					class={['corridor-btn', { 'is-active': activeCorridor === c.id }]}
					onclick={() => selectCorridor(c.id)}
				>
					<span class="mono c-code">{c.code}</span>
					<span class="c-name">{c.label}</span>
					<span class="mono c-mw">{c.outputMw}</span>
				</button>
			{/each}
		</nav>

		<div class="rail-footer">
			<div class="switch-row">
				<span class="mono rail-heading">AUTO-BALANCE</span>
				<Switch.Root bind:checked={autoBalance} class="grid-switch" aria-label="Toggle automatic frequency balancing">
					<Switch.Thumb class="grid-thumb" />
				</Switch.Root>
			</div>
			<p class="rail-status mono">{autoBalance ? 'SYNCHRONIZED · 50HZ' : 'MANUAL OVERRIDE'}</p>
		</div>
	</aside>

	<!-- Main Dispatch Workspace -->
	<div class="workspace-main">
		<header class="cmd-bar">
			<div class="cmd-title">
				<span class="live-dot" aria-hidden="true"></span>
				<span class="mono active-code">{corridor.code}</span>
				<span class="active-label">{corridor.label}</span>
			</div>

			<Dialog.Root bind:open={commandOpen}>
				<Dialog.Trigger class="cmd-trigger mono">
					<CommandIcon size={15} weight="bold" />
					<span>SWITCH CORRIDOR</span>
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="modal-overlay" />
					<Dialog.Content class="modal-card">
						<div class="modal-head">
							<Dialog.Title class="modal-title">Route Regional Corridor</Dialog.Title>
							<Dialog.Close class="modal-close" aria-label="Close corridor switcher">
								<X size={18} weight="bold" />
							</Dialog.Close>
						</div>
						<Dialog.Description class="modal-desc">
							Transfer live dispatch telemetry to another Nordic interconnect.
						</Dialog.Description>
						<div class="modal-list">
							{#each CORRIDORS as c (c.id)}
								<button
									type="button"
									class={['modal-item', { 'is-active': activeCorridor === c.id }]}
									onclick={() => {
										selectCorridor(c.id);
										commandOpen = false;
									}}
								>
									<span>{c.label}</span>
									<span class="mono">{c.outputMw}</span>
								</button>
							{/each}
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</header>

		<section class="kpi-row" aria-label="Corridor Telemetry">
			<div class="kpi-tile">
				<span class="k-lbl mono">ACTIVE GENERATION</span>
				<span class="k-val mono">{corridor.outputMw}</span>
			</div>
			<div class="kpi-tile">
				<span class="k-lbl mono">GRID FREQUENCY</span>
				<span class="k-val mono teal">{corridor.frequency}</span>
			</div>
			<div class="kpi-tile">
				<span class="k-lbl mono">SPINNING RESERVE</span>
				<span class="k-val mono">{corridor.reserve}</span>
			</div>
			<div class="kpi-tile">
				<span class="k-lbl mono">TELEMETRY CYCLE</span>
				<span class="k-val mono">#{String(telemetryTick + 420).padStart(4, '0')}</span>
			</div>
		</section>

		<section class="analytics-card" aria-label="Corridor Load and Dispatch Rules">
			<Tabs.Root value={activeTab} onValueChange={(val) => (activeTab = val)} class="grid-tabs">
				<Tabs.List class="tabs-bar">
					<Tabs.Trigger value="load" class="tab-btn mono">
						<ChartLineUp size={15} weight="bold" />
						<span>GENERATION CURVE</span>
					</Tabs.Trigger>
					<Tabs.Trigger value="freq" class="tab-btn mono">
						<Lightning size={15} weight="bold" />
						<span>FREQUENCY LOG</span>
					</Tabs.Trigger>
					<Tabs.Trigger value="cap" class="tab-btn mono">
						<SlidersHorizontal size={15} weight="bold" />
						<span>DISPATCH LIMITS</span>
					</Tabs.Trigger>
				</Tabs.List>

				<Tabs.Content value="load" class="tab-body">
					<div class="chart-box" {@attach bindChartHost}>
						<svg
							class="spline-svg"
							viewBox="0 0 {splineGeometry.w} {splineGeometry.h}"
							role="img"
							aria-label={`Renewable generation load curve for ${corridor.label}`}
						>
							<defs>
								<linearGradient id="vk-fill" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0%" stop-color="oklch(0.8 0.12 180 / 0.34)" />
									<stop offset="100%" stop-color="oklch(0.8 0.12 180 / 0.02)" />
								</linearGradient>
							</defs>
							{#each splineGeometry.ticks as tk (tk.val)}
								<line x1={splineGeometry.pad.left} y1={tk.y} x2={splineGeometry.w - splineGeometry.pad.right} y2={tk.y} class="grid-ln" />
								<text x={splineGeometry.pad.left - 8} y={tk.y + 4} text-anchor="end" class="axis-txt">{tk.val}</text>
							{/each}
							<path d={splineGeometry.areaD} fill="url(#vk-fill)" />
							<path d={splineGeometry.lineD} class="curve-ln" />
							<circle cx={splineGeometry.dotX} cy={splineGeometry.dotY} r="5" class="dot-core" />
							<circle cx={splineGeometry.dotX} cy={splineGeometry.dotY} r="10" class="dot-ring" />
						</svg>
					</div>
				</Tabs.Content>

				<Tabs.Content value="freq" class="tab-body">
					<div class="freq-host" {@attach attachFrequencyChart}></div>
				</Tabs.Content>

				<Tabs.Content value="cap" class="tab-body rules-body">
					<div class="inputs-grid">
						<label class="field">
							<span class="k-lbl mono">SUBSTATION INTERCONNECT</span>
							<input type="text" bind:value={substation} class="field-in" />
						</label>
						<label class="field">
							<span class="k-lbl mono">DISPATCH CEILING (MW)</span>
							<input type="number" bind:value={capMw} class="field-in mono" />
						</label>
					</div>

					<div class={['rule-status mono', { 'is-ok': ruleCheck.success }]}>
						<CheckCircle size={17} weight="bold" />
						{#if ruleCheck.success}
							<span>DISPATCH AUTHORIZED — {ruleCheck.output.substation} · {ruleCheck.output.capMw} MW</span>
						{:else}
							<span>LIMIT VIOLATION — {ruleCheck.issues[0]?.message ?? 'Invalid threshold'}</span>
						{/if}
					</div>
				</Tabs.Content>
			</Tabs.Root>
		</section>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.13 0.018 245);
		color: oklch(0.94 0.012 225);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.grid-os {
		--bg: oklch(0.13 0.018 245);
		--panel: oklch(0.165 0.02 245);
		--deep: oklch(0.105 0.018 245);
		--teal: oklch(0.8 0.12 180);
		--ink: oklch(0.94 0.012 225);
		--muted: oklch(0.68 0.02 235);
		--line: oklch(0.8 0.12 180 / 0.18);

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		overflow-x: clip;
	}

	.grid-os *,
	.grid-os *::before,
	.grid-os *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.teal {
		color: var(--teal);
	}

	.nav-rail {
		background: var(--deep);
		border-bottom: 1px solid var(--line);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.rail-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.brand-icon {
		width: 32px;
		height: 32px;
		background: var(--teal);
		color: oklch(0.11 0.02 245);
		display: grid;
		place-items: center;
	}

	.brand-name {
		display: block;
		font-size: 0.8rem;
		font-weight: 800;
		letter-spacing: 0.14em;
	}

	.brand-sub {
		display: block;
		font-size: 0.58rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.corridor-nav {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.rail-heading {
		font-size: 0.58rem;
		letter-spacing: 0.14em;
		color: var(--muted);
		font-weight: 700;
	}

	.corridor-btn {
		min-height: 44px;
		padding: 0.55rem 0.7rem;
		border: 1px solid var(--line);
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 0.55rem;
		text-align: left;
		cursor: pointer;
	}

	.corridor-btn.is-active {
		border-color: var(--teal);
		background: oklch(0.2 0.035 215);
	}

	.c-code {
		font-size: 0.64rem;
		font-weight: 700;
		color: var(--teal);
	}

	.c-name {
		font-size: 0.76rem;
		font-weight: 600;
	}

	.c-mw {
		font-size: 0.66rem;
		color: var(--muted);
	}

	.rail-footer {
		padding-top: 0.75rem;
		border-top: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.switch-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	:global(.grid-switch) {
		width: 56px;
		height: 44px;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: oklch(0.22 0.02 245);
		padding: 4px;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
	}

	:global(.grid-switch[data-state='checked']) {
		background: var(--teal);
	}

	:global(.grid-thumb) {
		width: 24px;
		height: 24px;
		border-radius: 50%;
		background: oklch(0.98 0.01 225);
		transition: transform 180ms ease;
	}

	:global(.grid-switch[data-state='checked'] .grid-thumb) {
		transform: translateX(22px);
	}

	.rail-status {
		margin: 0;
		font-size: 0.62rem;
		color: var(--teal);
	}

	.workspace-main {
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		min-width: 0;
	}

	.cmd-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--line);
	}

	.cmd-title {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.live-dot {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		background: var(--teal);
		box-shadow: 0 0 10px var(--teal);
	}

	.active-code {
		font-size: 0.72rem;
		color: var(--teal);
		font-weight: 700;
	}

	.active-label {
		font-size: 1rem;
		font-weight: 700;
	}

	:global(.cmd-trigger) {
		min-height: 44px;
		padding: 0.45rem 0.8rem;
		border: 1px solid var(--line);
		background: var(--panel);
		color: var(--ink);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		cursor: pointer;
	}

	.kpi-row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.kpi-tile {
		background: var(--panel);
		border: 1px solid var(--line);
		padding: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.k-lbl {
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
		font-weight: 700;
	}

	.k-val {
		font-size: 1.15rem;
		font-weight: 700;
	}

	.analytics-card {
		flex: 1;
		background: var(--panel);
		border: 1px solid var(--line);
		padding: 0.9rem;
		display: flex;
		flex-direction: column;
	}

	:global(.tabs-bar) {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--line);
	}

	:global(.tab-btn) {
		min-height: 44px;
		padding: 0.42rem 0.75rem;
		border: 1px solid var(--line);
		background: var(--deep);
		color: var(--ink);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		cursor: pointer;
	}

	:global(.tab-btn[data-state='active']) {
		background: var(--teal);
		color: oklch(0.11 0.02 245);
		border-color: var(--teal);
	}

	:global(.tab-body) {
		padding-top: 1rem;
	}

	.chart-box,
	.freq-host {
		width: 100%;
		min-height: 250px;
	}

	.spline-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.grid-ln {
		stroke: oklch(0.8 0.12 180 / 0.12);
		stroke-width: 1;
	}

	.axis-txt {
		fill: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 10px;
	}

	.curve-ln {
		fill: none;
		stroke: var(--teal);
		stroke-width: 2.2;
	}

	.dot-core {
		fill: var(--teal);
	}

	.dot-ring {
		fill: none;
		stroke: oklch(0.8 0.12 180 / 0.4);
		stroke-width: 1.5;
	}

	.inputs-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.75rem;
		margin-bottom: 0.9rem;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.field-in {
		min-height: 44px;
		padding: 0.5rem 0.7rem;
		background: var(--deep);
		border: 1px solid var(--line);
		color: var(--ink);
		font-size: 0.84rem;
	}

	.rule-status {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.7rem 0.9rem;
		border: 1px solid oklch(0.65 0.18 25);
		color: oklch(0.82 0.14 25);
		font-size: 0.68rem;
		font-weight: 700;
	}

	.rule-status.is-ok {
		border-color: var(--teal);
		color: var(--teal);
	}

	:global(.modal-overlay) {
		position: fixed;
		inset: 0;
		background: oklch(0.08 0.02 245 / 0.75);
		z-index: 40;
	}

	:global(.modal-card) {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: min(440px, calc(100vw - 2rem));
		background: oklch(0.16 0.02 245);
		border: 1px solid oklch(0.8 0.12 180 / 0.35);
		padding: 1.25rem;
		color: oklch(0.94 0.012 225);
		z-index: 50;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.modal-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	:global(.modal-title) {
		margin: 0;
		font-size: 1rem;
		font-weight: 700;
	}

	:global(.modal-close) {
		min-width: 44px;
		min-height: 44px;
		border: 1px solid oklch(0.8 0.12 180 / 0.25);
		background: transparent;
		color: inherit;
		display: grid;
		place-items: center;
		cursor: pointer;
	}

	:global(.modal-desc) {
		margin: 0;
		font-size: 0.8rem;
		color: oklch(0.68 0.02 235);
	}

	.modal-list {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.modal-item {
		min-height: 44px;
		padding: 0.55rem 0.75rem;
		border: 1px solid oklch(0.8 0.12 180 / 0.22);
		background: oklch(0.12 0.018 245);
		color: inherit;
		display: flex;
		justify-content: space-between;
		align-items: center;
		cursor: pointer;
	}

	.modal-item.is-active {
		border-color: oklch(0.8 0.12 180);
		background: oklch(0.2 0.035 215);
	}

	@media (min-width: 900px) {
		.grid-os {
			grid-template-columns: 280px minmax(0, 1fr);
		}

		.nav-rail {
			border-bottom: none;
			border-right: 1px solid var(--line);
			padding: 1.4rem 1.15rem;
			justify-content: space-between;
		}

		.workspace-main {
			padding: 1.5rem 2rem;
			gap: 1.25rem;
		}

		.kpi-row {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.inputs-grid {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
