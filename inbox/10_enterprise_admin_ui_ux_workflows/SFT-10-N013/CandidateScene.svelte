<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type LotState = 'All' | 'Reserve Set' | 'Appraisal' | 'Guarantee' | 'Cleared';

	interface AuctionLot {
		id: string;
		lotNo: string;
		title: string;
		department: string;
		estimate: string;
		status: Exclude<LotState, 'All'>;
		reserveLocked: boolean;
		thirdPartyGuarantee: boolean;
		catalogueReady: boolean;
		notes: string;
	}

	const INITIAL_LOTS: AuctionLot[] = [
		{
			id: 'ca-01',
			lotNo: 'LOT 014',
			title: 'Lucio Fontana — Concetto Spaziale (1962)',
			department: 'Post-War Italian',
			estimate: 'EUR 1.4M – 1.8M',
			status: 'Guarantee',
			reserveLocked: true,
			thirdPartyGuarantee: true,
			catalogueReady: true,
			notes: 'Irrevocable bid executed at EUR 1.45M; 7 telephone paddle lines booked for Milan evening sale.'
		},
		{
			id: 'ca-02',
			lotNo: 'LOT 021',
			title: 'Patek Philippe Ref. 2499 Second Series',
			department: 'Fine Horology',
			estimate: 'EUR 920K – 1.2M',
			status: 'Reserve Set',
			reserveLocked: true,
			thirdPartyGuarantee: false,
			catalogueReady: true,
			notes: 'Extract from Geneva Archives verified; consignor reserve set at EUR 880K.'
		},
		{
			id: 'ca-03',
			lotNo: 'LOT 033',
			title: 'Carlo Scarpa — Venini Battuto Vase Pair',
			department: '20th Century Design',
			estimate: 'EUR 140K – 190K',
			status: 'Appraisal',
			reserveLocked: false,
			thirdPartyGuarantee: false,
			catalogueReady: false,
			notes: 'UV glass fluorescence inspection complete; awaiting final condition essay from Venice specialist.'
		},
		{
			id: 'ca-04',
			lotNo: 'LOT 042',
			title: 'Aldus Manutius — Hypnerotomachia (1499)',
			department: 'Rare Books',
			estimate: 'EUR 320K – 440K',
			status: 'Cleared',
			reserveLocked: true,
			thirdPartyGuarantee: true,
			catalogueReady: true,
			notes: 'Export license issued by Ministero della Cultura; cleared for international shipping.'
		}
	];

	const PADDLE_INTEREST = [32, 38, 44, 41, 52, 59, 64, 61, 72, 78, 84, 89];
	const COVERAGE = [
		{ desk: 'EVENING SALE RESERVE', pct: 91 },
		{ desk: 'TELEPHONE PADDLES', pct: 84 },
		{ desk: 'GUARANTEE COVER', pct: 76 }
	];
	const FILTERS: LotState[] = ['All', 'Reserve Set', 'Appraisal', 'Guarantee', 'Cleared'];

	let lots = $state<AuctionLot[]>(INITIAL_LOTS.map((l) => ({ ...l })));
	let activeFilter = $state<LotState>('All');
	let selectedId = $state<string>(INITIAL_LOTS[0]?.id ?? 'ca-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let saleroomNote = $state('Milan Autumn Evening Sale · 89 registered paddles');

	const visibleLots = $derived.by(() =>
		activeFilter === 'All' ? lots : lots.filter((l) => l.status === activeFilter)
	);

	const activeLot = $derived.by(
		() => lots.find((l) => l.id === selectedId) ?? lots[0] ?? INITIAL_LOTS[0]
	);

	const interestCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, PADDLE_INTEREST.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([20, 96]).range([h - 10, 10]);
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
			linePath: l(PADDLE_INTEREST) ?? '',
			areaPath: a(PADDLE_INTEREST) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'a1', label: 'Filter lots awaiting appraisal', tag: 'EVAL', run: () => setFilter('Appraisal') },
		{ id: 'a2', label: 'Filter guaranteed evening lots', tag: 'GUAR', run: () => setFilter('Guarantee') },
		{ id: 'a3', label: 'Show complete sale catalogue', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'a4', label: 'Lock reserve & clear for print', tag: 'LOCK', run: () => lockSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: LotState) {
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

	function lockSelected() {
		const target = activeLot;
		if (!target) return;
		lots = lots.map((l) =>
			l.id === target.id
				? { ...l, status: 'Cleared', reserveLocked: true, catalogueReady: true }
				: l
		);
		saleroomNote = `Locked reserve for ${target.lotNo} · catalogue print ready`;
	}

	function toggleLotFlag(id: string, key: 'reserveLocked' | 'thirdPartyGuarantee' | 'catalogueReady') {
		lots = lots.map((l) => (l.id === id ? { ...l, [key]: !l[key] } : l));
		saleroomNote = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountSaleroom: Attachment<HTMLElement> = (node) => {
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

			gsap.to('.gold-dot', {
				opacity: 0.35,
				duration: 1.4,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.sale-sweep', {
				x: 294,
				duration: 4.6,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.cov-fill', {
				scaleX: 0.9,
				transformOrigin: 'left center',
				duration: 1.7,
				stagger: { each: 0.35, repeat: -1, yoyo: true },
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

<div class="asta-shell" {@attach mountSaleroom}>
	<header class="topbar">
		<div class="brand">
			<span class="crest-mark" aria-hidden="true">CA</span>
			<span class="brand-name">Casa d'Asta</span>
			<span class="brand-sub">Saleroom Lot Valuation &amp; Reserve Desk · Milano</span>
		</div>
		<div class="top-right">
			<span class="sale-pill">
				<span class="gold-dot" aria-hidden="true"></span>
				<span>EVENING SALE</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Lots</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="asta-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">MILANO SALEROOM · CATALOGUE VALUATION</p>
				<h1>Reserve Pricing &amp; Guarantee Ledger</h1>
				<p class="lead">
					Adjudicate consignor reserves, track irrevocable third-party guarantees, and monitor pre-sale paddle demand across evening lots.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">EST. TOTAL</span>
					<strong>EUR 3.6M</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">PADDLES</span>
					<strong>89 BOOKED</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">GUARANTEED</span>
					<strong>{lots.filter((l) => l.thirdPartyGuarantee).length} LOTS</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="linen-card" aria-label="Auction Lot Valuation Ledger">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Lot status filter">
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
					<span class="mono-note">{saleroomNote}</span>
				</div>

				<div class="lot-list">
					{#each visibleLots as lot (lot.id)}
						<button
							type="button"
							class={['lot-row', { selected: activeLot?.id === lot.id }]}
							onclick={() => {
								selectedId = lot.id;
								drawerOpen = true;
							}}
						>
							<div class="lot-left">
								<span class="mono-gold">{lot.lotNo} · {lot.department}</span>
								<strong class="lot-title">{lot.title}</strong>
								<span class="mono-k">ESTIMATE: {lot.estimate}</span>
							</div>
							<span class={['lot-badge', { guar: lot.status === 'Guarantee', eval: lot.status === 'Appraisal' }]}>
								{lot.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Saleroom Telemetry">
				<div class="linen-card pad">
					<div class="panel-top">
						<span class="mono-k">PRE-SALE BIDDER REGISTRATIONS</span>
						<span class="mono-gold">89 PADDLES</span>
					</div>
					<svg class="bid-svg" viewBox="0 0 320 88" role="img" aria-label="Pre-sale bidder registrations curve">
						<path d={interestCurve.areaPath} fill="oklch(58% 0.12 72 / 0.16)" />
						<path d={interestCurve.linePath} fill="none" stroke="oklch(58% 0.12 72)" stroke-width="2" />
						<line
							class="sale-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(22% 0.03 25 / 0.5)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="linen-card pad">
					<div class="panel-top">
						<span class="mono-k">RESERVE COVERAGE</span>
						<span class="mono-gold">3 METRICS</span>
					</div>
					<div class="cov-list">
						{#each COVERAGE as c (c.desk)}
							<div>
								<div class="cov-top">
									<span class="mono-k">{c.desk}</span>
									<span class="mono-gold">{c.pct}%</span>
								</div>
								<div class="cov-track">
									<div class="cov-fill" style:width={`${c.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeLot}
					<div class="linen-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED LOT</span>
							<span class="mono-gold">{activeLot.lotNo}</span>
						</div>
						<p class="lot-detail-title">{activeLot.title}</p>
						<p class="lot-notes">{activeLot.notes}</p>
						<div class="btn-row">
							<button type="button" class="walnut-btn" onclick={() => (drawerOpen = true)}>
								Appraisal Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={lockSelected}>
								Lock Reserve
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeLot}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Lot Appraisal Inspector">
			<div class="drawer-head">
				<div>
					<span class="mono-gold">{activeLot.lotNo}</span>
					<h2>{activeLot.title}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="lot-notes">{activeLot.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.reserveLocked}
					class={['sw-row', { on: activeLot.reserveLocked }]}
					onclick={() => toggleLotFlag(activeLot.id, 'reserveLocked')}
				>
					<span>Consignor Reserve Price Locked</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.thirdPartyGuarantee}
					class={['sw-row', { on: activeLot.thirdPartyGuarantee }]}
					onclick={() => toggleLotFlag(activeLot.id, 'thirdPartyGuarantee')}
				>
					<span>Irrevocable Third-Party Guarantee</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.catalogueReady}
					class={['sw-row', { on: activeLot.catalogueReady }]}
					onclick={() => toggleLotFlag(activeLot.id, 'catalogueReady')}
				>
					<span>Catalogue Provenance Essay Cleared</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Saleroom Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search saleroom commands..."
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
						<span class="mono-gold">{cmd.tag}</span>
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

	.asta-shell {
		--bg: oklch(95.5% 0.014 78);
		--linen: oklch(91.5% 0.016 76);
		--card: oklch(98% 0.008 78);
		--border: oklch(83% 0.018 72);
		--walnut: oklch(22% 0.03 25);
		--muted: oklch(46% 0.024 35);
		--gold: oklch(58% 0.12 72);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--bg);
		color: var(--walnut);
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
		background: oklch(97% 0.01 78 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.crest-mark {
		width: 30px;
		height: 30px;
		border-radius: 6px;
		border: 1px solid var(--gold);
		color: var(--gold);
		font-family: 'Fraunces Variable', serif;
		font-weight: 600;
		font-size: 0.85rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Fraunces Variable', Georgia, serif;
		font-weight: 600;
		font-size: 1.25rem;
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

	.sale-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--gold);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(58% 0.12 72 / 0.4);
	}

	.gold-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--gold);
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
		color: var(--walnut);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--gold);
	}

	.asta-main {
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
		letter-spacing: 0.1em;
		color: var(--gold);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Fraunces Variable', Georgia, serif;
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

	.mono-gold {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--gold);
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
		background: var(--walnut);
		border-color: var(--walnut);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.lot-row {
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
		color: var(--walnut);
		font: inherit;
		cursor: pointer;
	}

	.lot-row:last-child {
		border-bottom: 0;
	}

	.lot-row.selected {
		background: oklch(58% 0.12 72 / 0.08);
	}

	.lot-left {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.lot-title {
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.08rem;
		font-weight: 500;
	}

	.lot-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.lot-badge.guar {
		border-color: var(--gold);
		color: var(--gold);
	}

	.lot-badge.eval {
		background: var(--linen);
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

	.bid-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.cov-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.cov-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.cov-track {
		height: 7px;
		border-radius: 999px;
		background: var(--linen);
		overflow: hidden;
	}

	.cov-fill {
		height: 100%;
		background: var(--gold);
	}

	.lot-detail-title {
		margin: 0 0 6px;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.15rem;
	}

	.lot-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.walnut-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 8px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.walnut-btn {
		border: 1px solid var(--walnut);
		background: var(--walnut);
		color: var(--card);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--bg);
		color: var(--walnut);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(22% 0.03 25 / 0.42);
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
		font-family: 'Fraunces Variable', Georgia, serif;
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
		color: var(--walnut);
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
		background: var(--gold);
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
		border: 1px solid var(--gold);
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
		color: var(--walnut);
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
		color: var(--walnut);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.lot-row:hover,
		.palette-item:hover {
			background: var(--linen);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.sale-pill {
			display: inline-flex;
		}
		.asta-main {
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
