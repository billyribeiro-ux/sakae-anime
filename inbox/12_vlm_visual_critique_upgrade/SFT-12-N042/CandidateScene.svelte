<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface TimingReel {
		readonly id: string;
		readonly sceneCode: string;
		readonly stock: string;
		readonly rPt: number;
		readonly gPt: number;
		readonly bPt: number;
		readonly silverPct: string;
		readonly bathSec: string;
		readonly dMax: string;
		readonly note: string;
	}

	const REELS: readonly TimingReel[] = [
		{
			id: 'le-01',
			sceneCode: 'SC-014A',
			stock: 'Kodak 2383 Print Stock',
			rPt: 28,
			gPt: 31,
			bPt: 24,
			silverPct: '65% Retention',
			bathSec: '142 s',
			dMax: '2.28 D',
			note: 'Partial bleach-bypass preserving deep carbon-black shadows and desaturated steel highlights.'
		},
		{
			id: 'le-02',
			sceneCode: 'SC-029B',
			stock: 'Vision3 500T Interpos',
			rPt: 34,
			gPt: 29,
			bPt: 22,
			silverPct: '40% Retention',
			bathSec: '118 s',
			dMax: '2.14 D',
			note: 'Warm sodium-vapor street exterior timed down two printer points in blue for nocturnal skin tones.'
		},
		{
			id: 'le-03',
			sceneCode: 'SC-047C',
			stock: 'Eastman High-Con 5363',
			rPt: 25,
			gPt: 25,
			bPt: 25,
			silverPct: '100% Full Silver',
			bathSec: '180 s',
			dMax: '2.42 D',
			note: 'Title sequence optical matte developed to D-max 2.42 for razor-sharp white end credits.'
		},
		{
			id: 'le-04',
			sceneCode: 'SC-062A',
			stock: 'Kodak 5222 Double-X',
			rPt: 30,
			gPt: 30,
			bPt: 28,
			silverPct: '85% Retention',
			bathSec: '164 s',
			dMax: '2.31 D',
			note: 'Wet-gate contact answer print pulled half a stop in developer to protect overcast river reflections.'
		},
		{
			id: 'le-05',
			sceneCode: 'SC-088D',
			stock: 'Orwo PF2 Plus Positive',
			rPt: 26,
			gPt: 28,
			bPt: 33,
			silverPct: '55% Retention',
			bathSec: '132 s',
			dMax: '2.22 D',
			note: 'Cool moonlit courtyard sequence balanced with +5 blue printer points on Hazeltine analyzer.'
		}
	];

	let selectedId = $state<string>(REELS[0].id);
	const activeReel = $derived(REELS.find((r) => r.id === selectedId) ?? REELS[0]);

	const labAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.lab-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="lyon-shell" {@attach labAttachment}>
	<header class="lab-bar lab-block">
		<div class="brand-lock">
			<span class="amber-pip" aria-hidden="true"></span>
			<div>
				<p class="brand-name">LABORATOIRE ECLAIRAGE</p>
				<p class="loc-tag">LYON · PHOTOCHEMICAL COLOR TIMING &amp; SILVER RETENTION</p>
			</div>
		</div>
		<span class="bath-badge">DEVELOPER 37.8 °C · ECP-2E BATH ACTIVE</span>
	</header>

	<section class="timing-split" aria-labelledby="lyon-heading">
		<div class="copy-pane lab-block">
			<p class="kicker">HAZELTINE COLOR ANALYZER · ANSWER PRINT LOG</p>
			<h1 id="lyon-heading" class="lyon-title">
				Printer Lights,<br />
				<em>Timed in Silver.</em>
			</h1>
			<p class="lyon-lead">
				Photochemical RGB printer-point grading and partial bleach-bypass baths calibrated for
				35mm answer prints, interpositives, and archival monochrome duplications in Lyon.
			</p>
			<div class="bath-metrics">
				<div class="bm-box">
					<span class="bm-k">COLOR BATH</span>
					<strong class="bm-v">37.8 °C ±0.1°</strong>
				</div>
				<div class="bm-box">
					<span class="bm-k">REPLENISHMENT</span>
					<strong class="bm-v">42 mL / 100 ft</strong>
				</div>
				<div class="bm-box">
					<span class="bm-k">DENSITOMETER</span>
					<strong class="bm-v">STATUS A · {activeReel.dMax}</strong>
				</div>
			</div>
		</div>

		<aside class="bath-card lab-block" aria-label="Selected photochemical timing reel">
			<div class="card-top">
				<span class="sc-code">{activeReel.sceneCode}</span>
				<span class="sc-silver">{activeReel.silverPct}</span>
			</div>
			<h2 class="stock-heading">{activeReel.stock}</h2>
			<p class="stock-note">{activeReel.note}</p>

			<div class="rgb-analyzer" aria-label="RGB printer light scale out of 50">
				<div class="rgb-row">
					<span class="rgb-ch">RED LIGHT</span>
					<div class="rgb-track">
						<div class="rgb-fill is-r" style:width={`${(activeReel.rPt / 50) * 100}%`}></div>
					</div>
					<strong class="rgb-val">{activeReel.rPt} / 50</strong>
				</div>
				<div class="rgb-row">
					<span class="rgb-ch">GREEN LIGHT</span>
					<div class="rgb-track">
						<div class="rgb-fill is-g" style:width={`${(activeReel.gPt / 50) * 100}%`}></div>
					</div>
					<strong class="rgb-val">{activeReel.gPt} / 50</strong>
				</div>
				<div class="rgb-row">
					<span class="rgb-ch">BLUE LIGHT</span>
					<div class="rgb-track">
						<div class="rgb-fill is-b" style:width={`${(activeReel.bPt / 50) * 100}%`}></div>
					</div>
					<strong class="rgb-val">{activeReel.bPt} / 50</strong>
				</div>
			</div>

			<dl class="timing-grid">
				<div>
					<dt>R · G · B POINTS</dt>
					<dd class="is-amber">{activeReel.rPt} · {activeReel.gPt} · {activeReel.bPt}</dd>
				</div>
				<div>
					<dt>BATH TIME</dt>
					<dd>{activeReel.bathSec}</dd>
				</div>
				<div>
					<dt>PEAK D-MAX</dt>
					<dd>{activeReel.dMax}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<section class="ledger-wrap lab-block" aria-labelledby="timing-heading">
		<div class="ledger-head">
			<h2 id="timing-heading" class="ledger-label">ANSWER PRINT TIMING CUE SHEET</h2>
			<span class="ledger-sub">5 SCENES · BELL &amp; HOWELL MODEL C PRINTER</span>
		</div>
		<div class="reel-list" role="tablist" aria-label="Select photochemical timing reel">
			{#each REELS as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					role="tab"
					class="reel-row"
					class:is-selected={isSelected}
					aria-selected={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="r-code">{item.sceneCode}</span>
					<strong class="r-stock">{item.stock}</strong>
					<span class="r-silver">{item.silverPct}</span>
					<span class="r-rgb">{item.rPt} · {item.gPt} · {item.bPt}</span>
					<span class="r-bath">{item.bathSec}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.008 260);
		color: oklch(0.95 0.01 84);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.lyon-shell {
		--bg: oklch(0.11 0.008 260);
		--panel: oklch(0.155 0.009 260);
		--ink: oklch(0.95 0.01 84);
		--muted: oklch(0.75 0.012 84);
		--amber: oklch(0.78 0.16 70);
		--border: oklch(0.95 0.01 84 / 0.18);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--bg);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.25rem;
	}

	.lab-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--border);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.amber-pip {
		width: 12px;
		height: 12px;
		background: var(--amber);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.loc-tag {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.bath-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
		padding: 0.35rem 0.65rem;
		border: 1px solid oklch(0.78 0.16 70 / 0.45);
	}

	.timing-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.copy-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--amber);
	}

	.lyon-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 500;
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	.lyon-title em {
		color: var(--amber);
		font-style: italic;
	}

	.lyon-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.bath-metrics {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.6rem;
	}

	.bm-box {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 0.7rem 0.8rem;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.bm-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.bm-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		color: var(--ink);
	}

	.bath-card {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.2rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.95rem;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
	}

	.sc-code {
		color: var(--amber);
		font-weight: 700;
	}

	.sc-silver {
		color: var(--muted);
	}

	.stock-heading {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.5rem;
		font-weight: 500;
	}

	.stock-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.rgb-analyzer {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		padding: 0.8rem;
		background: oklch(0.12 0.008 260);
		border: 1px solid var(--border);
	}

	.rgb-row {
		display: grid;
		grid-template-columns: 88px 1fr 56px;
		gap: 0.6rem;
		align-items: center;
	}

	.rgb-ch,
	.rgb-val {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-variant-numeric: tabular-nums;
	}

	.rgb-ch {
		color: var(--muted);
	}

	.rgb-val {
		text-align: right;
	}

	.rgb-track {
		height: 8px;
		background: oklch(0.95 0.01 84 / 0.12);
	}

	.rgb-fill {
		height: 100%;
		transition: width 200ms ease;
	}

	.rgb-fill.is-r {
		background: oklch(0.65 0.21 28);
	}

	.rgb-fill.is-g {
		background: oklch(0.68 0.16 148);
	}

	.rgb-fill.is-b {
		background: oklch(0.66 0.16 250);
	}

	.timing-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.timing-grid div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.timing-grid dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.timing-grid dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.9rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.timing-grid dd.is-amber {
		color: var(--amber);
	}

	.ledger-wrap {
		background: var(--panel);
		border: 1px solid var(--border);
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.ledger-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.85rem 1.25rem;
		border-bottom: 1px solid var(--border);
	}

	.ledger-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		letter-spacing: 0.12em;
		color: var(--amber);
	}

	.ledger-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.reel-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.reel-row {
		width: 100%;
		min-height: 48px;
		padding: 0.75rem 1.25rem;
		border: 0;
		border-bottom: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 78px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.reel-row:last-child {
		border-bottom: 0;
	}

	.reel-row.is-selected {
		background: oklch(0.78 0.16 70 / 0.1);
		border-left-color: var(--amber);
	}

	.r-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		color: var(--amber);
		font-weight: 700;
	}

	.r-stock {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.r-silver {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	.r-rgb {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-variant-numeric: tabular-nums;
	}

	.r-bath {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.reel-row {
			grid-template-columns: 88px 1fr 140px 110px 68px;
		}

		.r-silver,
		.r-bath {
			display: inline;
		}
	}

	@media (min-width: 1024px) {
		.lyon-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.timing-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}
	}
</style>
