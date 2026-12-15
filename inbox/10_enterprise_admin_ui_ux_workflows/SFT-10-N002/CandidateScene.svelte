<script lang="ts">
	import '@fontsource-variable/rethink-sans';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveStepAfter, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type ClearingStatus = 'All' | 'Cleared' | 'Pending' | 'Review';

	interface SettlementEntry {
		id: string;
		ref: string;
		counterparty: string;
		corridor: string;
		amount: string;
		windowUtc: string;
		status: Exclude<ClearingStatus, 'All'>;
		dualSign: boolean;
		amlCleared: boolean;
		instantRtgs: boolean;
		memo: string;
	}

	const INITIAL_ENTRIES: SettlementEntry[] = [
		{
			id: 'hc-01',
			ref: 'ZRH-88412',
			counterparty: 'Zürcher Kantonal Clearing',
			corridor: 'CHF → EUR',
			amount: 'CHF 14,820,000',
			windowUtc: '09:30 UTC',
			status: 'Cleared',
			dualSign: true,
			amlCleared: true,
			instantRtgs: true,
			memo: 'SIC5 instant settlement confirmed; liquidity reserve ratio steady at 142%.'
		},
		{
			id: 'hc-02',
			ref: 'ZRH-88419',
			counterparty: 'Nordiska Handelsbank AB',
			corridor: 'EUR → SEK',
			amount: 'EUR 6,410,500',
			windowUtc: '10:15 UTC',
			status: 'Pending',
			dualSign: false,
			amlCleared: true,
			instantRtgs: true,
			memo: 'Awaiting second treasury officer signature before TARGET2 batch release.'
		},
		{
			id: 'hc-03',
			ref: 'ZRH-88424',
			counterparty: 'Kyoto Custody Trust',
			corridor: 'CHF → JPY',
			amount: 'CHF 9,150,000',
			windowUtc: '11:00 UTC',
			status: 'Review',
			dualSign: false,
			amlCleared: false,
			instantRtgs: false,
			memo: 'Cross-border sanctions screening flagged beneficiary BIC mismatch; verify SWIFT MT202.'
		},
		{
			id: 'hc-04',
			ref: 'ZRH-88431',
			counterparty: 'Banque Léman Privée',
			corridor: 'USD → CHF',
			amount: 'USD 11,290,000',
			windowUtc: '11:45 UTC',
			status: 'Cleared',
			dualSign: true,
			amlCleared: true,
			instantRtgs: true,
			memo: 'FX hedge matched on Zurich desk; intraday collateral released cleanly.'
		},
		{
			id: 'hc-05',
			ref: 'ZRH-88438',
			counterparty: 'Rheinische Industriebank',
			corridor: 'EUR → CHF',
			amount: 'EUR 4,880,000',
			windowUtc: '12:30 UTC',
			status: 'Pending',
			dualSign: true,
			amlCleared: true,
			instantRtgs: false,
			memo: 'Scheduled for midday batch netting; dual signoff already recorded.'
		}
	];

	const LIQUIDITY_SERIES = [62, 68, 65, 74, 81, 79, 86, 84, 91, 88, 94, 92];
	const CORRIDORS = [
		{ name: 'SIC5 · CHF', load: 86 },
		{ name: 'TARGET2 · EUR', load: 72 },
		{ name: 'FEDWIRE · USD', load: 64 }
	];
	const FILTERS: ClearingStatus[] = ['All', 'Cleared', 'Pending', 'Review'];

	let entries = $state<SettlementEntry[]>(INITIAL_ENTRIES.map((e) => ({ ...e })));
	let activeFilter = $state<ClearingStatus>('All');
	let selectedId = $state<string>(INITIAL_ENTRIES[0]?.id ?? 'hc-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let ledgerNote = $state('SIC5 · TARGET2 · Batch #14 open');

	const visibleEntries = $derived.by(() =>
		activeFilter === 'All' ? entries : entries.filter((e) => e.status === activeFilter)
	);

	const activeEntry = $derived.by(
		() => entries.find((e) => e.id === selectedId) ?? entries[0] ?? INITIAL_ENTRIES[0]
	);

	const clearedCount = $derived(entries.filter((e) => e.status === 'Cleared').length);
	const reviewCount = $derived(entries.filter((e) => e.status === 'Review').length);

	const stepChart = $derived.by(() => {
		const w = 320;
		const h = 92;
		const x = scaleLinear()
			.domain([0, LIQUIDITY_SERIES.length - 1])
			.range([6, w - 6]);
		const y = scaleLinear().domain([50, 100]).range([h - 8, 8]);
		const l = line<number>()
			.x((_d, i) => x(i))
			.y((d) => y(d))
			.curve(curveStepAfter);
		const a = area<number>()
			.x((_d, i) => x(i))
			.y0(h - 6)
			.y1((d) => y(d))
			.curve(curveStepAfter);
		return {
			linePath: l(LIQUIDITY_SERIES) ?? '',
			areaPath: a(LIQUIDITY_SERIES) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'c1', label: 'Show pending settlements', tag: 'FILTER', action: () => setFilter('Pending') },
		{ id: 'c2', label: 'Show compliance review holds', tag: 'AUDIT', action: () => setFilter('Review') },
		{ id: 'c3', label: 'Reset ledger view (All)', tag: 'RESET', action: () => setFilter('All') },
		{ id: 'c4', label: 'Approve & clear selected wire', tag: 'SIGN', action: () => approveSelected() }
	];

	const filteredCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: ClearingStatus) {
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

	function approveSelected() {
		const item = activeEntry;
		if (!item) return;
		entries = entries.map((e) =>
			e.id === item.id ? { ...e, status: 'Cleared', dualSign: true, amlCleared: true } : e
		);
		ledgerNote = `Cleared ${item.ref} · dual signoff recorded`;
	}

	function togglePolicy(id: string, key: 'dualSign' | 'amlCleared' | 'instantRtgs') {
		entries = entries.map((e) => (e.id === id ? { ...e, [key]: !e[key] } : e));
		ledgerNote = `Policy ${key} updated for ${id.toUpperCase()}`;
	}

	const mountLedger: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.pulse-dot', {
				opacity: 0.25,
				duration: 0.95,
				repeat: -1,
				yoyo: true,
				ease: 'power1.inOut'
			});

			gsap.to('.window-sweep', {
				x: 298,
				duration: 4.0,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.corridor-fill', {
				scaleX: 0.86,
				transformOrigin: 'left center',
				duration: 1.6,
				stagger: { each: 0.32, repeat: -1, yoyo: true },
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

<div class="swiss-shell" {@attach mountLedger}>
	<header class="topbar">
		<div class="brand">
			<span class="swiss-cross" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
					<rect x="8" y="3" width="4" height="14" />
					<rect x="3" y="8" width="14" height="4" />
				</svg>
			</span>
			<span class="brand-name">Helvetia Clear</span>
			<span class="brand-sub">Zurich Interbank Treasury · ISO 20022</span>
		</div>
		<div class="top-right">
			<span class="live-chip">
				<span class="pulse-dot" aria-hidden="true"></span>
				<span>SIC5 LIVE</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Index</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="sheet">
		<section class="hero-head">
			<div>
				<p class="kicker">01 / SWISS TREASURY CLEARING LEDGER</p>
				<h1>Intraday Settlement &amp; Reserve Control</h1>
				<p class="lead">
					Real-time interbank wire verification, dual-custody signoff, and liquidity corridor monitoring across CHF, EUR, and JPY rails.
				</p>
			</div>
			<div class="stat-grid">
				<div class="stat-box">
					<span class="mono-k">SETTLED</span>
					<strong>{clearedCount} / {entries.length}</strong>
				</div>
				<div class="stat-box">
					<span class="mono-k">REVIEW HOLDS</span>
					<strong class="red-ink">{reviewCount}</strong>
				</div>
				<div class="stat-box">
					<span class="mono-k">RESERVE RATIO</span>
					<strong>142.4%</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="ledger-col" aria-label="Settlement Ledger">
				<div class="toolbar">
					<div class="tabs" role="tablist" aria-label="Settlement status filter">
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
					<span class="mono-note">{ledgerNote}</span>
				</div>

				<div class="rows">
					{#each visibleEntries as row (row.id)}
						<button
							type="button"
							class={['ledger-row', { selected: activeEntry?.id === row.id }]}
							onclick={() => {
								selectedId = row.id;
								drawerOpen = true;
							}}
						>
							<div class="row-left">
								<span class="mono-ref">{row.ref} · {row.windowUtc}</span>
								<strong class="row-name">{row.counterparty}</strong>
								<span class="row-corridor">{row.corridor}</span>
							</div>
							<div class="row-right">
								<strong class="mono-amt">{row.amount}</strong>
								<span class={['status-tag', { review: row.status === 'Review', cleared: row.status === 'Cleared' }]}>
									{row.status}
								</span>
							</div>
						</button>
					{/each}
				</div>
			</section>

			<aside class="rail-col" aria-label="Liquidity Telemetry">
				<div class="box">
					<div class="box-head">
						<span class="mono-k">INTRADAY LIQUIDITY INDEX</span>
						<span class="mono-ref">92.0 PTS</span>
					</div>
					<svg class="chart-svg" viewBox="0 0 320 92" role="img" aria-label="Intraday liquidity step chart">
						<path d={stepChart.areaPath} fill="oklch(55% 0.22 27 / 0.1)" />
						<path d={stepChart.linePath} fill="none" stroke="oklch(14% 0.01 255)" stroke-width="2" />
						<line
							class="window-sweep"
							x1="8"
							y1="4"
							x2="8"
							y2="88"
							stroke="oklch(55% 0.22 27)"
							stroke-width="1.5"
						/>
					</svg>
				</div>

				<div class="box">
					<div class="box-head">
						<span class="mono-k">CLEARING RAIL LOAD</span>
						<span class="mono-ref">3 RAILS</span>
					</div>
					<div class="corridors">
						{#each CORRIDORS as c (c.name)}
							<div class="corridor-item">
								<div class="corridor-top">
									<span class="mono-k">{c.name}</span>
									<span class="mono-ref">{c.load}%</span>
								</div>
								<div class="corridor-track">
									<div class="corridor-fill" style:width={`${c.load}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeEntry}
					<div class="box">
						<div class="box-head">
							<span class="mono-k">ACTIVE DOSSIER</span>
							<span class="mono-ref">{activeEntry.ref}</span>
						</div>
						<p class="dossier-title">{activeEntry.counterparty}</p>
						<p class="dossier-memo">{activeEntry.memo}</p>
						<div class="btn-row">
							<button type="button" class="solid-btn" onclick={() => (drawerOpen = true)}>
								Inspect Wire
							</button>
							<button type="button" class="outline-btn" onclick={approveSelected}>
								Clear Now
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeEntry}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Wire Settlement Inspector">
			<div class="drawer-top">
				<div>
					<span class="mono-ref">{activeEntry.ref} · {activeEntry.corridor}</span>
					<h2>{activeEntry.counterparty}</h2>
				</div>
				<button type="button" class="outline-btn" aria-label="Close inspector" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="dossier-memo">{activeEntry.memo}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeEntry.dualSign}
					class={['toggle-row', { on: activeEntry.dualSign }]}
					onclick={() => togglePolicy(activeEntry.id, 'dualSign')}
				>
					<span>Dual Treasury Signoff</span>
					<span class="t-track"><span class="t-knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeEntry.amlCleared}
					class={['toggle-row', { on: activeEntry.amlCleared }]}
					onclick={() => togglePolicy(activeEntry.id, 'amlCleared')}
				>
					<span>Sanctions &amp; AML Cleared</span>
					<span class="t-track"><span class="t-knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeEntry.instantRtgs}
					class={['toggle-row', { on: activeEntry.instantRtgs }]}
					onclick={() => togglePolicy(activeEntry.id, 'instantRtgs')}
				>
					<span>Route via Instant RTGS</span>
					<span class="t-track"><span class="t-knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Treasury Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search clearing actions..."
				bind:value={paletteQuery}
			/>
			<div class="palette-list">
				{#each filteredCommands as cmd (cmd.id)}
					<button
						type="button"
						class="palette-row"
						onclick={() => {
							cmd.action();
							paletteOpen = false;
						}}
					>
						<span>{cmd.label}</span>
						<span class="mono-ref">{cmd.tag}</span>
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

	.swiss-shell {
		--paper: oklch(97.5% 0.004 95);
		--surface: oklch(99.5% 0.002 95);
		--ink: oklch(14% 0.01 255);
		--muted: oklch(44% 0.01 255);
		--rule: oklch(18% 0.01 255);
		--hairline: oklch(84% 0.006 95);
		--red: oklch(55% 0.22 27);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--paper);
		color: var(--ink);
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
		background: var(--surface);
		border-bottom: 1.5px solid var(--rule);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.swiss-cross {
		width: 28px;
		height: 28px;
		background: var(--red);
		color: var(--surface);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.05rem;
		letter-spacing: -0.02em;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
		border-left: 1px solid var(--hairline);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.live-chip {
		display: none;
		align-items: center;
		gap: 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--red);
	}

	.pulse-dot {
		width: 8px;
		height: 8px;
		background: var(--red);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border: 1px solid var(--rule);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--red);
	}

	.sheet {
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
		padding-bottom: 18px;
		margin-bottom: 18px;
		border-bottom: 1.5px solid var(--rule);
	}

	.kicker {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		color: var(--red);
	}

	h1 {
		margin: 0 0 8px;
		font-size: clamp(1.75rem, 3.2vw, 2.5rem);
		line-height: 1.08;
		letter-spacing: -0.03em;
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

	.stat-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border: 1px solid var(--rule);
		background: var(--surface);
	}

	.stat-box {
		padding: 12px;
		border-right: 1px solid var(--hairline);
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.stat-box:last-child {
		border-right: 0;
	}

	.stat-box strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.05rem;
	}

	.red-ink {
		color: var(--red);
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.06em;
		color: var(--muted);
	}

	.mono-ref {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--red);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.ledger-col,
	.box {
		background: var(--surface);
		border: 1px solid var(--rule);
		min-width: 0;
	}

	.toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 10px 12px;
		border-bottom: 1px solid var(--rule);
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
		border: 1px solid var(--hairline);
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--surface);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.ledger-row {
		width: 100%;
		min-height: 72px;
		text-align: left;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 14px 12px;
		border: 0;
		border-bottom: 1px solid var(--hairline);
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.ledger-row:last-child {
		border-bottom: 0;
	}

	.ledger-row.selected {
		background: oklch(55% 0.22 27 / 0.06);
	}

	.row-left {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.row-name {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.row-corridor {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	.row-right {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.mono-amt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
	}

	.status-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 8px;
		border: 1px solid var(--rule);
	}

	.status-tag.review {
		border-color: var(--red);
		color: var(--red);
	}

	.status-tag.cleared {
		background: var(--ink);
		color: var(--surface);
	}

	.rail-col {
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
	}

	.box {
		padding: 14px;
	}

	.box-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10px;
	}

	.chart-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.corridors {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.corridor-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.corridor-track {
		height: 7px;
		background: var(--hairline);
	}

	.corridor-fill {
		height: 100%;
		background: var(--ink);
	}

	.dossier-title {
		margin: 0 0 6px;
		font-weight: 700;
	}

	.dossier-memo {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.solid-btn,
	.outline-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		font: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}

	.solid-btn {
		border: 1px solid var(--ink);
		background: var(--ink);
		color: var(--surface);
	}

	.outline-btn {
		border: 1px solid var(--rule);
		background: var(--surface);
		color: var(--ink);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(14% 0.01 255 / 0.42);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--surface);
		border-left: 1.5px solid var(--rule);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: opacity 0.2s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
	}

	@starting-style {
		.drawer {
			opacity: 0;
			transform: translateX(24px);
		}
	}

	.drawer-top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 10px;
	}

	.drawer-top h2 {
		margin: 4px 0 0;
		font-size: 1.25rem;
	}

	.switches {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.toggle-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 12px;
		border: 1px solid var(--rule);
		background: var(--paper);
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	.t-track {
		width: 40px;
		height: 22px;
		background: var(--hairline);
		padding: 2px;
		display: inline-flex;
		align-items: center;
	}

	.toggle-row.on .t-track {
		background: var(--red);
	}

	.t-knob {
		width: 18px;
		height: 18px;
		background: var(--surface);
		transition: transform 0.18s ease;
	}

	.toggle-row.on .t-knob {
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
		border: 1.5px solid var(--rule);
		transition: opacity 0.18s ease, transform 0.2s ease;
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
		border-bottom: 1px solid var(--rule);
		background: var(--paper);
		color: var(--ink);
		font: inherit;
	}

	.palette-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--hairline);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.ledger-row:hover,
		.palette-row:hover,
		.tab-btn:hover {
			background: oklch(14% 0.01 255 / 0.05);
		}
		.tab-btn.active:hover {
			background: var(--ink);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.live-chip {
			display: inline-flex;
		}
		.sheet {
			padding: 24px 24px 48px;
		}
		.hero-head {
			grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
			align-items: end;
		}
	}

	@media (min-width: 1024px) {
		.workspace-grid {
			grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.9fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.drawer,
		.palette,
		.t-knob {
			transition: none;
		}
	}
</style>
