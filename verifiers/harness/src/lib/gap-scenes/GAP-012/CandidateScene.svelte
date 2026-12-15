<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { Dialog, Switch, Tabs } from 'bits-ui';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import { AreaSeries, ColorType, createChart } from 'lightweight-charts';
	import {
		ChartLineUp,
		CheckCircle,
		Command as CommandIcon,
		Lightning,
		ShieldCheck,
		SlidersHorizontal,
		X
	} from 'phosphor-svelte';
	import { ElementSize } from 'runed';
	import * as v from 'valibot';

	type DeskId = 'oslo' | 'stockholm' | 'zurich';

	interface DeskData {
		id: DeskId;
		label: string;
		currency: string;
		liquidity: string;
		delta: string;
		settlementMs: string;
		points: readonly number[];
	}

	const DESKS: readonly DeskData[] = [
		{
			id: 'oslo',
			label: 'OSLO CORE',
			currency: 'NOK',
			liquidity: '€482.6M',
			delta: '+3.42%',
			settlementMs: '11.4 ms',
			points: [320, 348, 342, 376, 392, 384, 418, 434, 428, 456, 471, 482]
		},
		{
			id: 'stockholm',
			label: 'STOCKHOLM FX',
			currency: 'SEK',
			liquidity: '€619.2M',
			delta: '+4.18%',
			settlementMs: '9.8 ms',
			points: [440, 452, 468, 462, 495, 514, 530, 522, 558, 584, 602, 619]
		},
		{
			id: 'zurich',
			label: 'ZÜRICH REPO',
			currency: 'CHF',
			liquidity: '€894.1M',
			delta: '+2.15%',
			settlementMs: '8.2 ms',
			points: [740, 755, 762, 778, 790, 785, 812, 830, 845, 862, 878, 894]
		}
	];

	const SettlementSchema = v.object({
		counterparty: v.pipe(v.string(), v.trim(), v.minLength(3, 'Enter at least 3 characters')),
		limitMillions: v.pipe(
			v.number('Must be a number'),
			v.minValue(5, 'Minimum cap is €5M'),
			v.maxValue(500, 'Maximum cap is €500M')
		)
	});

	let activeDesk = $state<DeskId>('oslo');
	let activeTab = $state('liquidity');
	let commandOpen = $state(false);
	let autoHedge = $state(true);
	let tickStep = $state(0);
	let counterparty = $state('Norges Clearing Pool');
	let limitMillions = $state(125);
	let chartWrapEl = $state<HTMLDivElement | null>(null);

	const bindChartWrap: Attachment<HTMLDivElement> = (node) => {
		chartWrapEl = node;
		return () => {
			if (chartWrapEl === node) chartWrapEl = null;
		};
	};

	const chartSize = new ElementSize(() => chartWrapEl);
	const currentDesk = $derived(DESKS.find((d) => d.id === activeDesk) ?? DESKS[0]);

	const liveSeries = $derived.by(() => {
		const base = currentDesk.points;
		return base.map((val, idx) => {
			const ripple = Math.sin((tickStep + idx * 0.85) * 0.7) * 9;
			return Math.round(val + ripple);
		});
	});

	const d3Paths = $derived.by(() => {
		const w = Math.max(300, Math.round(chartSize.width || 680));
		const h = Math.max(200, Math.round(chartSize.height || 290));
		const pad = { top: 20, right: 20, bottom: 28, left: 46 };
		const pts = liveSeries;
		const minV = Math.min(...pts) - 24;
		const maxV = Math.max(...pts) + 24;

		const xScale = scaleLinear()
			.domain([0, pts.length - 1])
			.range([pad.left, w - pad.right]);
		const yScale = scaleLinear()
			.domain([minV, maxV])
			.range([h - pad.bottom, pad.top]);

		const lineGen = line<number>()
			.x((_, i) => xScale(i))
			.y((d) => yScale(d))
			.curve(curveMonotoneX);

		const areaGen = area<number>()
			.x((_, i) => xScale(i))
			.y0(h - pad.bottom)
			.y1((d) => yScale(d))
			.curve(curveMonotoneX);

		const ticks = yScale.ticks(4).map((val) => ({
			val,
			y: yScale(val)
		}));

		const lastIdx = pts.length - 1;
		const lastVal = pts[lastIdx] ?? 0;

		return {
			w,
			h,
			pad,
			lineD: lineGen(pts) ?? '',
			areaD: areaGen(pts) ?? '',
			ticks,
			dotX: xScale(lastIdx),
			dotY: yScale(lastVal)
		};
	});

	const validationResult = $derived(
		v.safeParse(SettlementSchema, {
			counterparty,
			limitMillions
		})
	);

	function switchWithTransition(action: () => void) {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const docWithVt = document as Document & {
			startViewTransition?: (cb: () => void) => { finished: Promise<void> };
		};
		if (!reduced && typeof docWithVt.startViewTransition === 'function') {
			docWithVt.startViewTransition(action);
		} else {
			action();
		}
	}

	function selectDesk(id: DeskId) {
		switchWithTransition(() => {
			activeDesk = id;
		});
	}

	function handleTabChange(val: string) {
		switchWithTransition(() => {
			activeTab = val;
		});
	}

	// Deterministic live pulse ticker (uses setInterval cleared on unmount; 0 leaked RAFs)
	const attachLivePulse: Attachment<HTMLElement> = () => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mq.matches) return;

		const intervalId = window.setInterval(() => {
			tickStep += 1;
		}, 420);

		return () => {
			window.clearInterval(intervalId);
		};
	};

	// Lightweight-charts v5.4.0 interactive financial depth chart
	const attachLightweightChart: Attachment<HTMLDivElement> = (container) => {
		const chart = createChart(container, {
			width: Math.max(280, container.clientWidth || 640),
			height: Math.max(220, container.clientHeight || 280),
			layout: {
				background: { type: ColorType.Solid, color: '#f7f5f0' },
				textColor: '#3f424a',
				attributionLogo: false
			},
			grid: {
				vertLines: { color: 'rgba(26, 29, 36, 0.08)' },
				horzLines: { color: 'rgba(26, 29, 36, 0.08)' }
			},
			rightPriceScale: {
				borderColor: 'rgba(26, 29, 36, 0.16)'
			},
			timeScale: {
				borderColor: 'rgba(26, 29, 36, 0.16)'
			}
		});

		const series = chart.addSeries(AreaSeries, {
			lineColor: '#1b5e4a',
			topColor: 'rgba(27, 94, 74, 0.28)',
			bottomColor: 'rgba(27, 94, 74, 0.02)',
			lineWidth: 2
		});

		series.setData([
			{ time: '2026-12-01', value: 412 },
			{ time: '2026-12-02', value: 428 },
			{ time: '2026-12-03', value: 419 },
			{ time: '2026-12-04', value: 446 },
			{ time: '2026-12-05', value: 461 },
			{ time: '2026-12-06', value: 454 },
			{ time: '2026-12-07', value: 478 },
			{ time: '2026-12-08', value: 492 },
			{ time: '2026-12-09', value: 486 },
			{ time: '2026-12-10', value: 514 },
			{ time: '2026-12-11', value: 529 }
		]);
		chart.timeScale().fitContent();

		const ro = new ResizeObserver(() => {
			const w = container.clientWidth;
			const h = container.clientHeight;
			if (w > 0 && h > 0) {
				chart.applyOptions({
					width: Math.max(280, w),
					height: Math.max(220, h)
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

<main class="enterprise-shell" {@attach attachLivePulse}>
	<aside class="saas-rail" aria-label="Workspace Navigation">
		<div class="rail-brand">
			<span class="brand-badge" aria-hidden="true">
				<ShieldCheck size={16} weight="bold" />
			</span>
			<div class="rail-brand-text">
				<span class="brand-title">NORDISK CLEARING</span>
				<span class="rail-sub mono">TREASURY OS · v4.8</span>
			</div>
		</div>

		<nav class="rail-nav" aria-label="Analytics Views">
			<span class="rail-section-lbl mono">WORKSPACE</span>
			<button
				type="button"
				class={['rail-link', { 'is-active': activeTab === 'liquidity' }]}
				onclick={() => handleTabChange('liquidity')}
			>
				<ChartLineUp size={15} weight="bold" />
				<span>Liquidity Curve</span>
			</button>
			<button
				type="button"
				class={['rail-link', { 'is-active': activeTab === 'market' }]}
				onclick={() => handleTabChange('market')}
			>
				<Lightning size={15} weight="bold" />
				<span>Market Depth</span>
			</button>
			<button
				type="button"
				class={['rail-link', { 'is-active': activeTab === 'rules' }]}
				onclick={() => handleTabChange('rules')}
			>
				<SlidersHorizontal size={15} weight="bold" />
				<span>Risk Limits</span>
			</button>
		</nav>

		<div class="rail-desks">
			<span class="rail-section-lbl mono">CLEARING DESKS</span>
			{#each DESKS as d (d.id)}
				<button
					type="button"
					class={['rail-desk-btn', { 'is-active': activeDesk === d.id }]}
					onclick={() => selectDesk(d.id)}
				>
					<span class="rail-desk-name">{d.label}</span>
					<span class="rail-desk-ccy mono">{d.currency}</span>
				</button>
			{/each}
		</div>

		<div class="rail-footer mono">
			<span class="rail-status-dot" aria-hidden="true"></span>
			<span>ISO 20022 · LIVE</span>
		</div>
	</aside>

	<div class="shell-main">
	<header class="top-nav">
		<div class="nav-left">
			<span class="brand-sub mono">TREASURY COMMAND</span>
			<span class="sep brand-sep">/</span>
			<span class="brand-title">{currentDesk.label}</span>
		</div>

		<div class="nav-right">
			<span class="live-chip mono">
				<span class="pulse-dot" aria-hidden="true"></span>
				<span>SETTLE {currentDesk.settlementMs}</span>
			</span>

			<Dialog.Root bind:open={commandOpen}>
				<Dialog.Trigger class="cmd-trigger mono">
					<CommandIcon size={15} weight="bold" />
					<span>QUICK DESK</span>
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="dialog-overlay" />
					<Dialog.Content class="dialog-content">
						<div class="dialog-head">
							<Dialog.Title class="dialog-title">Switch Clearing Desk</Dialog.Title>
							<Dialog.Close class="icon-close" aria-label="Close modal">
								<X size={18} weight="bold" />
							</Dialog.Close>
						</div>
						<Dialog.Description class="dialog-desc">
							Route treasury operations directly to a regional liquidity pool.
						</Dialog.Description>
						<div class="cmd-list">
							{#each DESKS as d (d.id)}
								<button
									type="button"
									class={['cmd-item', { 'is-active': activeDesk === d.id }]}
									onclick={() => {
										selectDesk(d.id);
										commandOpen = false;
									}}
								>
									<span>{d.label}</span>
									<span class="mono">{d.liquidity}</span>
								</button>
							{/each}
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</div>
	</header>

	<section class="kpi-strip" aria-label="Clearing KPIs">
		<div class="kpi-card">
			<span class="kpi-label mono">NET LIQUIDITY ({currentDesk.currency})</span>
			<span class="kpi-value mono">{currentDesk.liquidity}</span>
			<span class="kpi-delta mono">{currentDesk.delta} INTRADAY</span>
		</div>
		<div class="kpi-card">
			<span class="kpi-label mono">ACTIVE DESK</span>
			<span class="kpi-value">{currentDesk.label}</span>
			<span class="kpi-delta mono">ISO 20022 READY</span>
		</div>
		<div class="kpi-card">
			<span class="kpi-label mono">SETTLEMENT CYCLE</span>
			<span class="kpi-value mono">#{String(tickStep + 104).padStart(4, '0')}</span>
			<span class="kpi-delta mono">REAL-TIME STREAM</span>
		</div>
		<div class="kpi-card hedge-card">
			<div class="hedge-row">
				<span class="kpi-label mono">AUTO-HEDGE ENGINE</span>
				<Switch.Root bind:checked={autoHedge} class="bits-switch" aria-label="Toggle auto-hedge">
					<Switch.Thumb class="bits-thumb" />
				</Switch.Root>
			</div>
			<span class="kpi-value">{autoHedge ? 'ACTIVE' : 'STANDBY'}</span>
			<span class="kpi-delta mono">FX COLLATERAL GUARD</span>
		</div>
	</section>

	<section class="workspace-grid" aria-label="Treasury Analytics Workspace">
		<div class="main-panel">
			<Tabs.Root value={activeTab} onValueChange={handleTabChange} class="bits-tabs">
				<div class="panel-header">
					<Tabs.List class="tabs-list">
						<Tabs.Trigger value="liquidity" class="tab-trigger mono">
							<ChartLineUp size={15} weight="bold" />
							<span>LIQUIDITY CURVE</span>
						</Tabs.Trigger>
						<Tabs.Trigger value="market" class="tab-trigger mono">
							<Lightning size={15} weight="bold" />
							<span>MARKET DEPTH</span>
						</Tabs.Trigger>
						<Tabs.Trigger value="rules" class="tab-trigger mono">
							<SlidersHorizontal size={15} weight="bold" />
							<span>RISK LIMITS</span>
						</Tabs.Trigger>
					</Tabs.List>

					<div class="desk-switcher" role="group" aria-label="Select clearing desk">
						{#each DESKS as desk (desk.id)}
							<button
								type="button"
								class={['desk-pill mono', { 'is-active': activeDesk === desk.id }]}
								onclick={() => selectDesk(desk.id)}
							>
								{desk.currency}
							</button>
						{/each}
					</div>
				</div>

				<Tabs.Content value="liquidity" class="tab-panel">
					<div class="d3-stage" {@attach bindChartWrap}>
						<svg
							class="d3-svg"
							viewBox="0 0 {d3Paths.w} {d3Paths.h}"
							role="img"
							aria-label={`D3 liquidity spline for ${currentDesk.label}`}
						>
							<defs>
								<linearGradient id="nordisk-area" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0%" stop-color="oklch(0.45 0.11 162 / 0.28)" />
									<stop offset="100%" stop-color="oklch(0.45 0.11 162 / 0.02)" />
								</linearGradient>
							</defs>

							{#each d3Paths.ticks as tick (tick.val)}
								<line
									x1={d3Paths.pad.left}
									y1={tick.y}
									x2={d3Paths.w - d3Paths.pad.right}
									y2={tick.y}
									class="grid-line"
								/>
								<text x={d3Paths.pad.left - 8} y={tick.y + 4} text-anchor="end" class="axis-lbl">
									{tick.val}M
								</text>
							{/each}

							<path d={d3Paths.areaD} fill="url(#nordisk-area)" />
							<path d={d3Paths.lineD} class="spline-stroke" />
							<circle cx={d3Paths.dotX} cy={d3Paths.dotY} r="5.5" class="live-dot" />
							<circle cx={d3Paths.dotX} cy={d3Paths.dotY} r="11" class="live-halo" />
						</svg>
					</div>
				</Tabs.Content>

				<Tabs.Content value="market" class="tab-panel">
					<div class="lwc-host" {@attach attachLightweightChart}></div>
				</Tabs.Content>

				<Tabs.Content value="rules" class="tab-panel rules-panel">
					<div class="form-grid">
						<label class="field">
							<span class="field-lbl mono">COUNTERPARTY ENTITY</span>
							<input type="text" bind:value={counterparty} class="field-input" />
						</label>
						<label class="field">
							<span class="field-lbl mono">INTRADAY CAP (€ MILLIONS)</span>
							<input type="number" bind:value={limitMillions} class="field-input mono" />
						</label>
					</div>

					<div class={['validation-banner', { 'is-valid': validationResult.success }]}>
						<CheckCircle size={18} weight="bold" />
						{#if validationResult.success}
							<span class="mono">
								POLICY VERIFIED — {validationResult.output.counterparty} · €{validationResult.output.limitMillions}M CAP
							</span>
						{:else}
							<span class="mono">
								POLICY BREACH: {validationResult.issues[0]?.message ?? 'Invalid limit rule'}
							</span>
						{/if}
					</div>
				</Tabs.Content>
			</Tabs.Root>
		</div>

		<aside class="ledger-rail" aria-label="Settlement Ledger">
			<div class="rail-head">
				<span class="kpi-label mono">SETTLEMENT QUEUE</span>
				<span class="mono emerald">LIVE STREAM</span>
			</div>
			<ul class="ledger-list">
				<li class="ledger-row">
					<div>
						<span class="row-title">SEPA Instant Batch #884</span>
						<span class="row-sub mono">OSLO → FRANKFURT</span>
					</div>
					<span class="mono row-amt">€42.8M</span>
				</li>
				<li class="ledger-row">
					<div>
						<span class="row-title">Nordic Repo Rollover</span>
						<span class="row-sub mono">STOCKHOLM → ZÜRICH</span>
					</div>
					<span class="mono row-amt">€88.5M</span>
				</li>
				<li class="ledger-row">
					<div>
						<span class="row-title">Overnight Collateral Sweep</span>
						<span class="row-sub mono">ZÜRICH → LONDON</span>
					</div>
					<span class="mono row-amt">€114.0M</span>
				</li>
				<li class="ledger-row">
					<div>
						<span class="row-title">Treasury Margin Release</span>
						<span class="row-sub mono">OSLO → COPENHAGEN</span>
					</div>
					<span class="mono row-amt">€29.4M</span>
				</li>
			</ul>
		</aside>
	</section>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.96 0.008 85);
		color: oklch(0.18 0.01 255);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.enterprise-shell {
		--paper: oklch(0.96 0.008 85);
		--surface: oklch(0.985 0.004 85);
		--rail-bg: oklch(0.165 0.012 252);
		--rail-elev: oklch(0.22 0.014 252);
		--rail-ink: oklch(0.95 0.006 85);
		--rail-muted: oklch(0.68 0.012 252);
		--rail-line: oklch(0.95 0.006 85 / 0.12);
		--ink: oklch(0.18 0.01 255);
		--muted: oklch(0.46 0.012 255);
		--emerald: oklch(0.45 0.11 162);
		--cobalt: oklch(0.44 0.14 258);
		--line: oklch(0.18 0.01 255 / 0.14);
		--line-strong: oklch(0.18 0.01 255 / 0.28);

		min-height: 100dvh;
		width: 100%;
		background: var(--paper);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.saas-rail {
		background: var(--rail-bg);
		color: var(--rail-ink);
		padding: 0.85rem 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		border-bottom: 1px solid var(--rail-line);
	}

	.rail-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.rail-brand-text {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
	}

	.rail-sub {
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--rail-muted);
	}

	.rail-section-lbl {
		display: block;
		font-size: 0.58rem;
		letter-spacing: 0.14em;
		color: var(--rail-muted);
		margin-bottom: 0.35rem;
	}

	.rail-nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		align-items: center;
	}

	.rail-nav .rail-section-lbl {
		width: 100%;
		margin-bottom: 0.15rem;
	}

	.rail-link {
		min-height: 44px;
		padding: 0.45rem 0.7rem;
		border: 1px solid transparent;
		background: transparent;
		color: var(--rail-muted);
		font-size: 0.76rem;
		font-weight: 600;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		cursor: pointer;
		text-align: left;
		transition: background 150ms ease, color 150ms ease, border-color 150ms ease;
	}

	.rail-link.is-active {
		background: var(--rail-elev);
		border-color: oklch(0.68 0.13 162 / 0.45);
		color: var(--rail-ink);
	}

	.rail-desks {
		display: none;
		flex-direction: column;
		gap: 0.3rem;
	}

	.rail-desk-btn {
		min-height: 44px;
		padding: 0.45rem 0.65rem;
		border: 1px solid var(--rail-line);
		background: transparent;
		color: var(--rail-muted);
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 0.72rem;
		font-weight: 600;
		cursor: pointer;
		transition: background 150ms ease, color 150ms ease, border-color 150ms ease;
	}

	.rail-desk-btn.is-active {
		background: oklch(0.45 0.11 162 / 0.22);
		border-color: oklch(0.68 0.13 162 / 0.6);
		color: var(--rail-ink);
	}

	.rail-desk-ccy {
		font-size: 0.64rem;
		opacity: 0.85;
	}

	.rail-footer {
		display: none;
		align-items: center;
		gap: 0.45rem;
		margin-top: auto;
		padding-top: 0.75rem;
		border-top: 1px solid var(--rail-line);
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--rail-muted);
	}

	.rail-status-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: oklch(0.72 0.14 162);
	}

	.shell-main {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
	}

	.enterprise-shell *,
	.enterprise-shell *::before,
	.enterprise-shell *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.emerald {
		color: var(--emerald);
	}

	.top-nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem;
		padding: 0.75rem 1rem;
		background: var(--surface);
		border-bottom: 1px solid var(--line-strong);
	}

	.nav-left {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.brand-badge {
		width: 1.65rem;
		height: 1.65rem;
		background: var(--ink);
		color: var(--surface);
		display: grid;
		place-items: center;
		flex-shrink: 0;
	}

	.sep {
		color: var(--muted);
	}

	.brand-sep,
	.brand-sub {
		color: var(--muted);
		font-weight: 500;
		display: none;
	}

	.nav-right {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.live-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.35rem 0.6rem;
		border: 1px solid var(--line);
		background: var(--paper);
		font-size: 0.68rem;
		font-weight: 700;
	}

	.pulse-dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--emerald);
	}

	:global(.cmd-trigger) {
		min-height: 44px;
		padding: 0.45rem 0.75rem;
		border: 1px solid var(--ink);
		background: var(--ink);
		color: var(--surface);
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	/* Native @starting-style + transition-behavior: allow-discrete on bits-ui Dialog */
	:global(.dialog-overlay) {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(0.14 0.01 255 / 0.52);
		opacity: 1;
		transition:
			opacity 200ms ease,
			display 200ms allow-discrete;
	}

	@starting-style {
		:global(.dialog-overlay) {
			opacity: 0;
		}
	}

	:global(.dialog-content) {
		--paper: oklch(0.96 0.008 85);
		--surface: oklch(0.985 0.004 85);
		--ink: oklch(0.18 0.01 255);
		--muted: oklch(0.46 0.012 255);
		--emerald: oklch(0.45 0.11 162);
		--line: oklch(0.18 0.01 255 / 0.14);
		--line-strong: oklch(0.18 0.01 255 / 0.28);

		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%) scale(1);
		z-index: 50;
		width: min(92vw, 440px);
		background: var(--surface);
		color: var(--ink);
		border: 1px solid var(--line-strong);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		opacity: 1;
		transition:
			opacity 220ms ease,
			transform 220ms ease,
			display 220ms allow-discrete;
		transition-behavior: allow-discrete;
	}

	@starting-style {
		:global(.dialog-content) {
			opacity: 0;
			transform: translate(-50%, -46%) scale(0.96);
		}
	}

	.dialog-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	:global(.dialog-title) {
		margin: 0;
		font-size: 1rem;
		font-weight: 700;
	}

	:global(.dialog-desc) {
		margin: 0;
		font-size: 0.82rem;
		color: var(--muted);
	}

	:global(.icon-close) {
		min-width: 44px;
		min-height: 44px;
		border: 1px solid oklch(0.18 0.01 255 / 0.2);
		background: transparent;
		color: var(--ink);
		display: grid;
		place-items: center;
		cursor: pointer;
	}

	.cmd-list {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.cmd-item {
		min-height: 44px;
		padding: 0.55rem 0.75rem;
		border: 1px solid var(--line-strong);
		background: var(--paper);
		color: var(--ink);
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-weight: 700;
		font-size: 0.78rem;
		cursor: pointer;
	}

	.cmd-item.is-active {
		background: var(--ink);
		color: var(--surface);
	}

	/* KPI Strip */
	.kpi-strip {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border-bottom: 1px solid var(--line-strong);
	}

	.kpi-card {
		padding: 0.9rem 1rem;
		background: var(--surface);
		border-right: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 0.28rem;
	}

	.kpi-label {
		font-size: 0.62rem;
		letter-spacing: 0.11em;
		color: var(--muted);
		font-weight: 700;
	}

	.kpi-value {
		font-size: clamp(1.15rem, 3.2vw, 1.55rem);
		font-weight: 800;
		letter-spacing: -0.02em;
	}

	.kpi-delta {
		font-size: 0.66rem;
		color: var(--emerald);
		font-weight: 700;
	}

	.hedge-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	:global(.bits-switch) {
		position: relative;
		width: 48px;
		height: 28px;
		min-width: 44px;
		min-height: 44px;
		padding: 10px 4px;
		background: transparent;
		border: none;
		display: inline-flex;
		align-items: center;
		cursor: pointer;
	}

	:global(.bits-switch::before) {
		content: '';
		position: absolute;
		width: 42px;
		height: 22px;
		border-radius: 999px;
		background: oklch(0.84 0.01 85);
		border: 1px solid oklch(0.18 0.01 255 / 0.25);
	}

	:global(.bits-switch[data-state='checked']::before) {
		background: oklch(0.45 0.11 162);
		border-color: oklch(0.45 0.11 162);
	}

	:global(.bits-thumb) {
		position: relative;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background: oklch(0.99 0.004 85);
		transform: translateX(3px);
		transition: transform 160ms ease;
	}

	:global(.bits-switch[data-state='checked'] .bits-thumb) {
		transform: translateX(22px);
	}

	/* Main Workspace */
	.workspace-grid {
		flex: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
	}

	.main-panel {
		padding: 1rem;
		display: flex;
		flex-direction: column;
		border-bottom: 1px solid var(--line-strong);
	}

	:global(.bits-tabs) {
		display: flex;
		flex-direction: column;
		flex: 1;
		gap: 0.85rem;
	}

	.panel-header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.65rem;
	}

	:global(.tabs-list) {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	:global(.tab-trigger) {
		min-height: 44px;
		padding: 0.45rem 0.75rem;
		border: 1px solid var(--line-strong);
		background: var(--surface);
		color: var(--ink);
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	:global(.tab-trigger[data-state='active']) {
		background: var(--ink);
		color: var(--surface);
		border-color: var(--ink);
	}

	.desk-switcher {
		display: flex;
		gap: 0.35rem;
	}

	.desk-pill {
		min-width: 48px;
		min-height: 44px;
		padding: 0.4rem 0.65rem;
		border: 1px solid var(--line-strong);
		background: var(--surface);
		color: var(--ink);
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.desk-pill.is-active {
		background: var(--emerald);
		color: var(--surface);
		border-color: var(--emerald);
	}

	:global(.tab-panel) {
		flex: 1;
		min-height: 280px;
		background: var(--surface);
		border: 1px solid var(--line-strong);
		padding: 0.75rem;
		display: flex;
		flex-direction: column;
	}

	:global(.tab-panel[hidden]) {
		display: none;
	}

	.d3-stage,
	.lwc-host {
		width: 100%;
		flex: 1;
		min-height: 260px;
	}

	.d3-svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.grid-line {
		stroke: var(--line);
		stroke-width: 1;
	}

	.axis-lbl {
		fill: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 10px;
	}

	.spline-stroke {
		fill: none;
		stroke: var(--emerald);
		stroke-width: 2.5;
		stroke-linecap: round;
	}

	.live-dot {
		fill: var(--emerald);
	}

	.live-halo {
		fill: oklch(0.45 0.11 162 / 0.22);
	}

	:global(.rules-panel) {
		gap: 1rem;
		justify-content: center;
		padding: 1.25rem;
	}

	.form-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.85rem;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.field-lbl {
		font-size: 0.64rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.field-input {
		min-height: 44px;
		padding: 0.55rem 0.75rem;
		border: 1px solid var(--line-strong);
		background: var(--paper);
		color: var(--ink);
		font-size: 0.88rem;
		font-weight: 600;
	}

	.validation-banner {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.75rem 0.9rem;
		border: 1px solid oklch(0.55 0.18 25);
		background: oklch(0.55 0.18 25 / 0.1);
		color: oklch(0.42 0.16 25);
		font-size: 0.74rem;
		font-weight: 700;
	}

	.validation-banner.is-valid {
		border-color: var(--emerald);
		background: oklch(0.45 0.11 162 / 0.1);
		color: var(--emerald);
	}

	/* Ledger Rail */
	.ledger-rail {
		background: var(--surface);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.rail-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 0.68rem;
		font-weight: 700;
	}

	.ledger-list {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-direction: column;
	}

	.ledger-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		padding: 0.78rem 0;
		border-bottom: 1px solid var(--line);
	}

	.ledger-row:last-child {
		border-bottom: none;
	}

	.row-title {
		display: block;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.row-sub {
		display: block;
		margin-top: 0.15rem;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.row-amt {
		font-size: 0.84rem;
		font-weight: 700;
	}

	@media (hover: hover) and (pointer: fine) {
		:global(.cmd-trigger:hover) {
			background: var(--emerald);
			border-color: var(--emerald);
		}

		:global(.tab-trigger:not([data-state='active']):hover),
		.desk-pill:not(.is-active):hover,
		.cmd-item:not(.is-active):hover,
		:global(.icon-close:hover) {
			border-color: var(--ink);
			background: var(--paper);
		}
	}

	@media (min-width: 768px) {
		.brand-sep,
		.brand-sub {
			display: inline;
		}

		.top-nav {
			padding: 0.8rem 1.5rem;
		}

		.kpi-strip {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.kpi-card {
			border-bottom: none;
		}

		.form-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	@media (min-width: 1200px) {
		.enterprise-shell {
			height: 100dvh;
			max-height: 100dvh;
			flex-direction: row;
		}

		.saas-rail {
			width: 236px;
			flex-shrink: 0;
			padding: 1.2rem 1rem;
			border-bottom: none;
			border-right: 1px solid var(--rail-line);
			gap: 1.35rem;
		}

		.rail-nav {
			flex-direction: column;
			align-items: stretch;
		}

		.rail-desks,
		.rail-footer {
			display: flex;
		}

		.shell-main {
			min-height: 0;
		}

		.top-nav {
			padding: 0.75rem 1.75rem;
		}

		.workspace-grid {
			grid-template-columns: minmax(0, 1.85fr) minmax(300px, 0.85fr);
			min-height: 0;
		}

		.main-panel {
			padding: 1.25rem 1.75rem;
			border-bottom: none;
			border-right: 1px solid var(--line-strong);
			min-height: 0;
		}

		.ledger-rail {
			padding: 1.25rem 1.5rem;
			overflow-y: auto;
		}
	}
</style>
