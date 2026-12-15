<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface Cultivar {
		readonly id: string;
		readonly lot: string;
		readonly name: string;
		readonly waterC: string;
		readonly steepSec: string;
		readonly secondSteep: string;
		readonly thirdSteep: string;
		readonly leafGrams: string;
		readonly harvest: 'FIRST FLUSH' | 'SHADED 21D' | 'ROASTED';
		readonly liquorNote: string;
	}

	const CULTIVARS: readonly Cultivar[] = [
		{
			id: 'tt-01',
			lot: 'HYO-04',
			name: 'Okumidori First-Flush Sencha',
			waterC: '72 °C',
			steepSec: '60 s',
			secondSteep: '15 s',
			thirdSteep: '45 s',
			leafGrams: '4.5 g',
			harvest: 'FIRST FLUSH',
			liquorNote: 'Clear jade infusion; sweet edamame umami with crisp mountain spring finish.'
		},
		{
			id: 'tt-02',
			lot: 'HYO-09',
			name: 'Samidori Covered Kabusecha',
			waterC: '60 °C',
			steepSec: '90 s',
			secondSteep: '25 s',
			thirdSteep: '60 s',
			leafGrams: '5.0 g',
			harvest: 'SHADED 21D',
			liquorNote: 'Velvety brothy liquor; restrained astringency cultivated under woven reed shade.'
		},
		{
			id: 'tt-03',
			lot: 'HYO-12',
			name: 'Kuki-Hojicha Stem Roast',
			waterC: '92 °C',
			steepSec: '35 s',
			secondSteep: '20 s',
			thirdSteep: '50 s',
			leafGrams: '4.0 g',
			harvest: 'ROASTED',
			liquorNote: 'Amber cedarwood aroma; slow charcoal-drum roasted stems for quiet evening service.'
		},
		{
			id: 'tt-04',
			lot: 'HYO-15',
			name: 'Saemidori Uji-Style Gyokuro',
			waterC: '52 °C',
			steepSec: '120 s',
			secondSteep: '30 s',
			thirdSteep: '75 s',
			leafGrams: '6.0 g',
			harvest: 'SHADED 21D',
			liquorNote: 'Dense emerald droplet extraction rich in L-theanine; poured slowly into warmed shiboridashi.'
		},
		{
			id: 'tt-05',
			lot: 'HYO-18',
			name: 'Asatsuyu Mountain Sencha',
			waterC: '70 °C',
			steepSec: '55 s',
			secondSteep: '15 s',
			thirdSteep: '40 s',
			leafGrams: '4.5 g',
			harvest: 'FIRST FLUSH',
			liquorNote: 'Natural dew-sweetness from misty Tamba hillsides; luminous pale celadon cup.'
		},
		{
			id: 'tt-06',
			lot: 'HYO-22',
			name: 'Kyobancha Smoked Leaf',
			waterC: '96 °C',
			steepSec: '30 s',
			secondSteep: '25 s',
			thirdSteep: '60 s',
			leafGrams: '5.5 g',
			harvest: 'ROASTED',
			liquorNote: 'Autumn-picked mature leaves steamed and toasted over dry cedar for zero-caffeine warmth.'
		}
	];

	let selectedId = $state<string>(CULTIVARS[0].id);
	let kettleMode = $state<'READY 72°C' | 'COOLING'>('READY 72°C');

	const activeTea = $derived(CULTIVARS.find((c) => c.id === selectedId) ?? CULTIVARS[0]);
	const liquorColor = $derived(
		activeTea.harvest === 'ROASTED'
			? 'oklch(0.58 0.12 58 / 0.34)'
			: activeTea.harvest === 'SHADED 21D'
				? 'oklch(0.46 0.11 146 / 0.36)'
				: 'oklch(0.62 0.1 136 / 0.28)'
	);

	const teaAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.tea-block', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.05,
					ease: 'power2.out'
				});

				gsap.to('.steam-line', {
					y: -8,
					opacity: 0.7,
					duration: 2.4,
					ease: 'sine.inOut',
					stagger: 0.25,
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

<main class="tamba-shell" {@attach teaAttachment}>
	<header class="house-bar tea-block">
		<div class="brand-lock">
			<span class="tea-seal" aria-hidden="true">茶</span>
			<div>
				<p class="brand-name">TAMBA TEA HOUSE</p>
				<p class="brand-sub">HYOGO · SINGLE-CULTIVAR STEEPING &amp; CHAKAI LEDGER</p>
			</div>
		</div>

		<div class="kettle-bar" role="group" aria-label="Kettle temperature status">
			<button
				type="button"
				class="kettle-btn"
				class:is-active={kettleMode === 'READY 72°C'}
				aria-pressed={kettleMode === 'READY 72°C'}
				onclick={() => {
					kettleMode = 'READY 72°C';
				}}
			>
				READY 72°C
			</button>
			<button
				type="button"
				class="kettle-btn"
				class:is-active={kettleMode === 'COOLING'}
				aria-pressed={kettleMode === 'COOLING'}
				onclick={() => {
					kettleMode = 'COOLING';
				}}
			>
				COOLING
			</button>
		</div>
	</header>

	<section class="tasting-grid" aria-labelledby="tamba-heading">
		<div class="ledger-pane tea-block">
			<div class="pane-head">
				<div>
					<p class="pane-kicker">TAMBA-SASAYAMA · SPRING HARVEST ARCHIVE</p>
					<h1 id="tamba-heading" class="pane-title">Cultivar Steeping Index</h1>
				</div>
				<span class="pane-sub">6 SINGLE-ESTATE LOTS · KYUSU 180 ML</span>
			</div>

			<div class="tea-list" role="tablist" aria-label="Select tea cultivar">
				{#each CULTIVARS as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="tea-row"
						class:is-selected={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="t-lot">{item.lot}</span>
						<strong class="t-name">{item.name}</strong>
						<span class="t-temp">{item.waterC}</span>
						<span class="t-tag">{item.harvest}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="steep-card tea-block" aria-label="Active cultivar steep parameters">
			<div class="cup-stage">
				<svg class="cup-svg" viewBox="0 0 260 156" role="img" aria-label={`Tea infusion profile for ${activeTea.name}`}>
					<path class="steam-line" d="M106 42 Q102 26 108 14" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.38" />
					<path class="steam-line" d="M130 36 Q126 18 132 8" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.38" />
					<path class="steam-line" d="M154 42 Q150 26 156 14" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.38" />
					<path d="M76 58 L90 124 L170 124 L184 58 Z" fill={liquorColor} stroke="currentColor" stroke-width="1.5" />
					<ellipse cx="130" cy="58" rx="54" ry="8" fill={liquorColor} stroke="currentColor" stroke-width="1.2" />
					<path d="M90 124 L96 134 L164 134 L170 124" fill="none" stroke="currentColor" stroke-width="1.4" />
					<line x1="42" y1="134" x2="218" y2="134" stroke="currentColor" stroke-width="0.9" opacity="0.4" />
					<text x="130" y="150" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="8.5" fill="currentColor" opacity="0.65">
						{activeTea.waterC} · {activeTea.steepSec} FIRST INFUSION · {kettleMode}
					</text>
				</svg>
				<span class="cup-tag">{activeTea.lot} · {activeTea.harvest}</span>
			</div>

			<div class="steep-body">
				<h2 class="tea-heading">{activeTea.name}</h2>
				<p class="tea-note">{activeTea.liquorNote}</p>

				<div class="infusion-row">
					<div class="inf-cell">
						<span>1ST STEEP</span>
						<strong>{activeTea.steepSec}</strong>
					</div>
					<div class="inf-cell">
						<span>2ND STEEP</span>
						<strong>{activeTea.secondSteep}</strong>
					</div>
					<div class="inf-cell">
						<span>3RD STEEP</span>
						<strong>{activeTea.thirdSteep}</strong>
					</div>
				</div>

				<dl class="steep-specs">
					<div>
						<dt>WATER TEMP</dt>
						<dd>{activeTea.waterC}</dd>
					</div>
					<div>
						<dt>DRY LEAF</dt>
						<dd>{activeTea.leafGrams}</dd>
					</div>
					<div>
						<dt>IRON KETTLE</dt>
						<dd>{kettleMode}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="water-strip tea-block" aria-label="Tea house water and vessel preparation">
		<div class="ws-cell">
			<span class="ws-k">SPRING WATER</span>
			<strong class="ws-v">28 MG/L SOFT · PH 6.8</strong>
		</div>
		<div class="ws-cell">
			<span class="ws-k">TEAPOT VESSEL</span>
			<strong class="ws-v">TOKONAME RED CLAY KYUSU</strong>
		</div>
		<div class="ws-cell">
			<span class="ws-k">CHARCOAL BRAZIER</span>
			<strong class="ws-v">BINCHOTAN WHITE OAK</strong>
		</div>
		<div class="ws-cell">
			<span class="ws-k">STORAGE VAULT</span>
			<strong class="ws-v">5 °C NITROGEN TIN</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.948 0.014 82);
		color: oklch(0.2 0.016 58);
		font-family: 'Newsreader Variable', Georgia, serif;
		-webkit-font-smoothing: antialiased;
	}

	.tamba-shell {
		--paper: oklch(0.948 0.014 82);
		--card: oklch(0.98 0.01 82);
		--ink: oklch(0.2 0.016 58);
		--muted: oklch(0.42 0.018 58);
		--moss: oklch(0.46 0.085 142);
		--rule: oklch(0.2 0.016 58 / 0.16);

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
		gap: 1.2rem;
	}

	.house-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1.2rem;
		background: var(--card);
		border: 1px solid var(--rule);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.tea-seal {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1.5px solid var(--moss);
		color: var(--moss);
		font-size: 1.05rem;
	}

	.brand-name {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.brand-sub {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.kettle-bar {
		display: flex;
		gap: 0.5rem;
	}

	.kettle-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		cursor: pointer;
	}

	.kettle-btn.is-active {
		background: var(--moss);
		border-color: var(--moss);
		color: oklch(0.98 0.006 82);
	}

	.tasting-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.2rem;
		flex: 1;
	}

	.ledger-pane {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.pane-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 1.05rem 1.25rem;
		border-bottom: 1px solid var(--rule);
	}

	.pane-kicker {
		margin: 0 0 0.25rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		color: var(--moss);
	}

	.pane-title {
		margin: 0;
		font-size: clamp(1.45rem, 2.3vw, 1.95rem);
		font-weight: 500;
	}

	.pane-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.tea-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.tea-row {
		width: 100%;
		text-align: left;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		padding: 0.9rem 1.25rem;
		display: grid;
		grid-template-columns: 68px 1fr auto;
		gap: 0.4rem 0.75rem;
		align-items: center;
		cursor: pointer;
	}

	.tea-row:last-child {
		border-bottom: 0;
	}

	.tea-row.is-selected {
		background: oklch(0.46 0.085 142 / 0.08);
		border-left-color: var(--moss);
	}

	.t-lot {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--moss);
		font-weight: 700;
	}

	.t-name {
		font-size: 1rem;
		font-weight: 500;
	}

	.t-temp {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		font-variant-numeric: tabular-nums;
	}

	.t-tag {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		padding: 0.2rem 0.45rem;
		border: 1px solid var(--rule);
		color: var(--muted);
	}

	.steep-card {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.cup-stage {
		flex: 1;
		padding: 1.5rem 1.25rem;
		background: var(--paper);
		border-bottom: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	.cup-svg {
		width: 280px;
		height: 175px;
		color: var(--ink);
	}

	.cup-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--moss);
	}

	.steep-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.tea-heading {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 500;
	}

	.tea-note {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.infusion-row {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.45rem;
	}

	.inf-cell {
		background: var(--paper);
		border: 1px solid var(--rule);
		padding: 0.55rem 0.65rem;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.inf-cell span {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.inf-cell strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.9rem;
		color: var(--moss);
	}

	.steep-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.steep-specs div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.steep-specs dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.steep-specs dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.water-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--card);
		border: 1px solid var(--rule);
	}

	.ws-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.ws-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.ws-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
	}

	@media (min-width: 768px) {
		.tea-row {
			grid-template-columns: 74px 1fr 62px 104px;
		}

		.t-tag {
			display: inline-block;
			justify-self: end;
		}
	}

	@media (min-width: 1024px) {
		.tamba-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.tasting-grid {
			grid-template-columns: minmax(0, 1.32fr) minmax(0, 1fr);
			align-items: stretch;
		}

		.tea-row {
			flex: 1;
		}

		.water-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.ws-cell {
			border-bottom: 0;
		}

		.ws-cell:last-child {
			border-right: 0;
		}
	}
</style>
