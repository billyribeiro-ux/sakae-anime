<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface RatePosition {
		readonly id: string;
		readonly posCode: string;
		readonly orientation: string;
		readonly dailyRateSec: string;
		readonly rateNumeric: number;
		readonly amplitudeDeg: string;
		readonly beatErrorMs: string;
		readonly tempGroup: '8°C' | '23°C' | '38°C';
		readonly testDays: string;
	}

	const POSITIONS: readonly RatePosition[] = [
		{
			id: 'us-01',
			posCode: 'POS-6H',
			orientation: 'Crown Left (Vertical)',
			dailyRateSec: '+1.2 s/d',
			rateNumeric: 1.2,
			amplitudeDeg: '294°',
			beatErrorMs: '0.1 ms',
			tempGroup: '23°C',
			testDays: 'Days 01–02'
		},
		{
			id: 'us-02',
			posCode: 'POS-9H',
			orientation: 'Crown Up (Vertical)',
			dailyRateSec: '-0.8 s/d',
			rateNumeric: -0.8,
			amplitudeDeg: '286°',
			beatErrorMs: '0.2 ms',
			tempGroup: '38°C',
			testDays: 'Days 03–04'
		},
		{
			id: 'us-03',
			posCode: 'POS-3H',
			orientation: 'Crown Down (Vertical)',
			dailyRateSec: '+0.6 s/d',
			rateNumeric: 0.6,
			amplitudeDeg: '291°',
			beatErrorMs: '0.1 ms',
			tempGroup: '23°C',
			testDays: 'Days 05–06'
		},
		{
			id: 'us-04',
			posCode: 'POS-FH',
			orientation: 'Dial Down (Horizontal)',
			dailyRateSec: '-0.1 s/d',
			rateNumeric: -0.1,
			amplitudeDeg: '305°',
			beatErrorMs: '0.0 ms',
			tempGroup: '8°C',
			testDays: 'Days 07–10'
		},
		{
			id: 'us-05',
			posCode: 'POS-CH',
			orientation: 'Dial Up (Horizontal)',
			dailyRateSec: '+0.4 s/d',
			rateNumeric: 0.4,
			amplitudeDeg: '308°',
			beatErrorMs: '0.0 ms',
			tempGroup: '8°C',
			testDays: 'Days 11–15'
		}
	];

	const FIFTEEN_DAY_RATES: readonly number[] = [
		1.1, 1.3, -0.7, -0.9, 0.5, 0.7, -0.2, -0.1, 0.0, -0.1, 0.3, 0.5, 0.4, 0.4, 0.3
	];

	type TempFilter = 'All' | RatePosition['tempGroup'];
	const TEMPS: readonly TempFilter[] = ['All', '8°C', '23°C', '38°C'];

	let activeTemp = $state<TempFilter>('All');
	let selectedId = $state<string>(POSITIONS[0].id);

	const visiblePositions = $derived(
		activeTemp === 'All' ? POSITIONS : POSITIONS.filter((p) => p.tempGroup === activeTemp)
	);
	const activePos = $derived(POSITIONS.find((p) => p.id === selectedId) ?? POSITIONS[0]);

	const ratePolyline = $derived(
		FIFTEEN_DAY_RATES.map((r, i) => {
			const x = 36 + i * 33;
			const y = 62 - r * 7.5;
			return `${x},${y.toFixed(1)}`;
		}).join(' ')
	);

	const coscAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.cosc-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.balance-osc', {
					rotate: 22,
					transformOrigin: '100px 100px',
					duration: 0.9,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="cosc-shell" {@attach coscAttachment}>
	<header class="cert-bar cosc-block">
		<div class="brand-lock">
			<span class="swiss-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">UHRENFABRIK SCHAFFHAUSEN</p>
				<p class="brand-sub">ISO 3159 · OBSERVATORY CHRONOMETER CERTIFICATE № 8841</p>
			</div>
		</div>
		<div class="cert-badges">
			<span class="cal-tag">CAL. SH-9400 · 28,800 VPH</span>
			<span class="mean-rate">MEAN +0.26 S/D · CERTIFIED</span>
		</div>
	</header>

	<section class="cert-grid" aria-labelledby="cosc-heading">
		<div class="copy-pane cosc-block">
			<p class="kicker">BUREAU DE CONTRÔLE · 15-DAY THERMAL TRIAL</p>
			<h1 id="cosc-heading" class="cosc-title">
				Five Positions,<br />
				<span class="red-ink">Within ±2 Sec.</span>
			</h1>
			<p class="cosc-lead">
				Every free-sprung Glucydur balance assembly undergoes fifteen consecutive days of
				positional timing across three calibrated thermal chambers before observatory certification.
			</p>

			<div class="temp-tabs" role="tablist" aria-label="Filter by thermal test chamber">
				{#each TEMPS as temp (temp)}
					<button
						type="button"
						role="tab"
						class="t-btn"
						class:is-active={activeTemp === temp}
						aria-selected={activeTemp === temp}
						onclick={() => {
							activeTemp = temp;
						}}
					>
						{temp === 'All' ? 'ALL CHAMBERS' : `CHAMBER ${temp}`}
					</button>
				{/each}
			</div>
		</div>

		<aside class="rate-card cosc-block" aria-label="Selected chronometer position metrics">
			<div class="card-top">
				<span class="pos-badge">{activePos.posCode}</span>
				<span class="temp-tag">{activePos.testDays} · CHAMBER {activePos.tempGroup}</span>
			</div>

			<div class="dial-row">
				<svg class="balance-svg" viewBox="0 0 200 200" role="img" aria-label="Balance wheel amplitude gauge">
					<circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.5" />
					<circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="4 4" />
					<g class="balance-osc">
						<circle cx="100" cy="100" r="46" fill="none" stroke="oklch(0.54 0.22 27)" stroke-width="3" />
						<line x1="100" y1="54" x2="100" y2="146" stroke="currentColor" stroke-width="1.5" />
						<line x1="54" y1="100" x2="146" y2="100" stroke="currentColor" stroke-width="1.5" />
						<circle cx="100" cy="100" r="6" fill="oklch(0.54 0.22 27)" />
					</g>
					<text x="100" y="182" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="11" font-weight="700" fill="currentColor">
						AMP {activePos.amplitudeDeg}
					</text>
				</svg>

				<div class="pos-summary">
					<h2 class="pos-title">{activePos.orientation}</h2>
					<dl class="rate-metrics">
						<div>
							<dt>DAILY RATE</dt>
							<dd class="is-red">{activePos.dailyRateSec}</dd>
						</div>
						<div>
							<dt>AMPLITUDE</dt>
							<dd>{activePos.amplitudeDeg}</dd>
						</div>
						<div>
							<dt>BEAT ERROR</dt>
							<dd>{activePos.beatErrorMs}</dd>
						</div>
						<div>
							<dt>COSC LIMIT</dt>
							<dd>−4 / +6 s/d</dd>
						</div>
					</dl>
				</div>
			</div>
		</aside>
	</section>

	<section class="strip-panel cosc-block" aria-labelledby="strip-heading">
		<div class="strip-head">
			<h2 id="strip-heading" class="index-label">15-DAY RATE DEVIATION TRACE (SEC/DAY)</h2>
			<span class="strip-note">CORRIDOR −4.0 TO +6.0 S/D · MAX VARIATION 2.2 S/D</span>
		</div>
		<svg class="trace-svg" viewBox="0 0 540 120" role="img" aria-label="15-day daily rate chart">
			<rect x="30" y="16" width="490" height="88" fill="oklch(0.54 0.22 27 / 0.04)" stroke="currentColor" stroke-opacity="0.16" />
			<line x1="30" y1="62" x2="520" y2="62" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="4 4" />
			<polyline points={ratePolyline} fill="none" stroke="oklch(0.54 0.22 27)" stroke-width="2.2" />
			{#each FIFTEEN_DAY_RATES as r, i (i)}
				<circle cx={36 + i * 33} cy={62 - r * 7.5} r="3" fill="oklch(0.14 0.01 260)" />
			{/each}
			<text x="24" y="24" text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="currentColor">+6</text>
			<text x="24" y="65" text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="currentColor">0</text>
			<text x="24" y="102" text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="currentColor">-4</text>
		</svg>
	</section>

	<section class="pos-index cosc-block" aria-labelledby="pos-heading">
		<h2 id="pos-heading" class="index-label">THERMAL &amp; ORIENTATION LOG</h2>
		<div class="pos-grid">
			{#each visiblePositions as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					class="pos-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="pt-code">{item.posCode} · {item.tempGroup}</span>
					<strong class="pt-name">{item.orientation}</strong>
					<span class="pt-rate">{item.dailyRateSec} · {item.amplitudeDeg} · {item.beatErrorMs}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.965 0.006 90);
		color: oklch(0.14 0.01 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.cosc-shell {
		--paper: oklch(0.965 0.006 90);
		--card: oklch(0.992 0.004 90);
		--ink: oklch(0.14 0.01 260);
		--muted: oklch(0.38 0.012 260);
		--red: oklch(0.54 0.22 27);
		--rule: oklch(0.14 0.01 260 / 0.2);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--paper);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.15rem;
	}

	.cert-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 2px solid var(--ink);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.swiss-dot {
		width: 14px;
		height: 14px;
		background: var(--red);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.92rem;
		font-weight: 800;
		letter-spacing: 0.14em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.cert-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.cal-tag,
	.mean-rate {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.mean-rate {
		border-color: var(--red);
		color: var(--red);
	}

	.cert-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.copy-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--red);
	}

	.cosc-title {
		margin: 0;
		font-size: clamp(2.35rem, 4.2vw, 3.85rem);
		font-weight: 800;
		line-height: 0.96;
		letter-spacing: -0.035em;
	}

	.red-ink {
		color: var(--red);
	}

	.cosc-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.94rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.temp-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.t-btn {
		min-height: 44px;
		padding: 0 0.9rem;
		border: 1px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.t-btn.is-active {
		background: var(--ink);
		color: var(--card);
	}

	.rate-card {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.pos-badge {
		background: var(--ink);
		color: var(--card);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		padding: 0.28rem 0.6rem;
	}

	.temp-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.dial-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
		align-items: center;
	}

	.balance-svg {
		width: 155px;
		height: 155px;
		margin: 0 auto;
		display: block;
		color: var(--ink);
	}

	.pos-title {
		margin: 0 0 0.75rem;
		font-size: 1.25rem;
		font-weight: 800;
	}

	.rate-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.rate-metrics div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.rate-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.rate-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.92rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.rate-metrics dd.is-red {
		color: var(--red);
	}

	.strip-panel {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.95rem 1.25rem;
	}

	.strip-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		margin-bottom: 0.5rem;
	}

	.index-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.12em;
	}

	.strip-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.trace-svg {
		width: 100%;
		height: 105px;
		display: block;
		color: var(--ink);
	}

	.pos-index {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.pos-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.6rem;
	}

	.pos-tile {
		text-align: left;
		padding: 0.8rem 0.95rem;
		background: var(--card);
		border: 1px solid var(--rule);
		border-top: 3px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		cursor: pointer;
	}

	.pos-tile.is-selected {
		border-color: var(--ink);
		border-top-color: var(--red);
	}

	.pt-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--red);
		font-weight: 700;
	}

	.pt-name {
		font-size: 0.9rem;
		font-weight: 700;
	}

	.pt-rate {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}

	@media (min-width: 768px) {
		.dial-row {
			grid-template-columns: 160px 1fr;
		}

		.pos-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.cosc-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.cert-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.pos-grid {
			grid-template-columns: repeat(5, 1fr);
		}
	}
</style>
