<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface PaperSheet {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly fiber: string;
		readonly gsm: number;
		readonly vatTone: string;
		readonly swatchOklch: string;
		readonly notes: string;
	}

	const SHEETS: readonly PaperSheet[] = [
		{
			id: 'mw-01',
			code: 'HON-MINO-01',
			name: 'Nasu Kozo Unbleached',
			fiber: '100% Nasu Mulberry Bark',
			gsm: 38,
			vatTone: 'Raw Winter Water',
			swatchOklch: 'oklch(0.91 0.02 82)',
			notes: 'Couched on bamboo sugeta screen with tororo-aoi root mucilage for feather-light tensile strength.'
		},
		{
			id: 'mw-02',
			code: 'AI-ZOME-04',
			name: 'Sukumo Indigo Dip',
			fiber: 'Kozo + Tokushima Indigo',
			gsm: 64,
			vatTone: '12-Dip Fermented Vat',
			swatchOklch: 'oklch(0.32 0.06 258)',
			notes: 'Air-oxidized between cold dips; subtle deckled edge preserves hand-torn bast fibers.'
		},
		{
			id: 'mw-03',
			code: 'KAKI-SHIBU-07',
			name: 'Persimmon Tannin Treated',
			fiber: 'Thick Mino Kozo + Shibu',
			gsm: 92,
			vatTone: '3-Year Sun-Cured Tannin',
			swatchOklch: 'oklch(0.56 0.08 54)',
			notes: 'Water-resistant archival bookbinding sheet that deepens into warm chestnut patina over decades.'
		},
		{
			id: 'mw-04',
			code: 'GAMPI-02',
			name: 'Wild Gampi Silk-Sheen',
			fiber: '100% Mountain Gampi Bast',
			gsm: 29,
			vatTone: 'Wood-Ash Cooked',
			swatchOklch: 'oklch(0.88 0.028 84)',
			notes: 'Naturally insect-resistant translucent leaf favored for scroll mounting and calligraphy.'
		},
		{
			id: 'mw-05',
			code: 'MITSU-05',
			name: 'Mitsumata Warm Cream',
			fiber: 'Soft Mitsumata Inner Bark',
			gsm: 46,
			vatTone: 'Cold Spring Bleached',
			swatchOklch: 'oklch(0.93 0.018 86)',
			notes: 'Silky short-fibered printing paper prized for woodblock ukiyo-e and fine letterpress impressions.'
		},
		{
			id: 'mw-06',
			code: 'SUMI-09',
			name: 'Pine-Soot Sumi Dyed',
			fiber: 'Kozo + Nara Pine Soot',
			gsm: 78,
			vatTone: 'Hand-Brushed Ink Vat',
			swatchOklch: 'oklch(0.24 0.012 255)',
			notes: 'Deep matte charcoal sheet sized with animal glue for silver-leaf architectural screens.'
		}
	];

	type WeightFilter = 'All' | 'Light (<50g)' | 'Heavy (50g+)';
	const FILTERS: readonly WeightFilter[] = ['All', 'Light (<50g)', 'Heavy (50g+)'];

	let activeFilter = $state<WeightFilter>('All');
	let selectedId = $state<string>(SHEETS[0].id);

	const visibleSheets = $derived.by(() => {
		if (activeFilter === 'Light (<50g)') return SHEETS.filter((s) => s.gsm < 50);
		if (activeFilter === 'Heavy (50g+)') return SHEETS.filter((s) => s.gsm >= 50);
		return SHEETS;
	});

	const activeSheet = $derived(SHEETS.find((s) => s.id === selectedId) ?? SHEETS[0]);

	const guildAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.washi-fade', {
					y: 14,
					opacity: 0,
					duration: 0.7,
					stagger: 0.07,
					ease: 'power2.out'
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="washi-shell" {@attach guildAttachment}>
	<header class="guild-bar washi-fade">
		<div class="guild-brand">
			<span class="indigo-stamp" aria-hidden="true">紙</span>
			<div>
				<p class="brand-name">MINO WASHI GUILD</p>
				<p class="brand-sub">GIFU PREFECTURE · HANDMADE MULBERRY &amp; INDIGO VAT</p>
			</div>
		</div>
		<span class="water-temp">NAGARA RIVER WINTER RUN · 9.4 °C</span>
	</header>

	<section class="guild-grid" aria-labelledby="mino-heading">
		<div class="copy-pane washi-fade">
			<div>
				<p class="kicker">HON-MINOSHI ARCHIVE · SUGETA SCREEN COUCHING</p>
				<h1 id="mino-heading" class="guild-title">
					Bast Fiber &amp;<br />
					<em>Fermented Indigo.</em>
				</h1>
				<p class="guild-lead">
					Hand-beaten Nasu kozo and wild mountain gampi leaves couched in cold winter water from
					the Nagara River, dried on cedar boards to preserve deckled edges and luminous fiber grain.
				</p>
			</div>

			<div class="gsm-filters" role="tablist" aria-label="Filter paper sheets by weight">
				{#each FILTERS as filter (filter)}
					<button
						type="button"
						role="tab"
						class="gsm-btn"
						class:is-active={activeFilter === filter}
						aria-selected={activeFilter === filter}
						onclick={() => {
							activeFilter = filter;
						}}
					>
						{filter}
					</button>
				{/each}
			</div>
		</div>

		<aside class="swatch-frame washi-fade" aria-label="Selected washi paper swatch">
			<div class="swatch-plate" style:background={activeSheet.swatchOklch}>
				<span class="swatch-tag">{activeSheet.code} · {activeSheet.gsm} GSM</span>
			</div>
			<div class="swatch-meta">
				<h2 class="swatch-name">{activeSheet.name}</h2>
				<p class="swatch-notes">{activeSheet.notes}</p>
				<dl class="fiber-specs">
					<div>
						<dt>FIBER SOURCE</dt>
						<dd>{activeSheet.fiber}</dd>
					</div>
					<div>
						<dt>VAT TREATMENT</dt>
						<dd>{activeSheet.vatTone}</dd>
					</div>
					<div>
						<dt>BASIS WEIGHT</dt>
						<dd>{activeSheet.gsm} gsm</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="sheet-index washi-fade" aria-labelledby="sheets-heading">
		<div class="idx-head">
			<h2 id="sheets-heading" class="index-label">DECKLED SWATCH CATALOG ({visibleSheets.length} SHEETS)</h2>
			<span class="idx-sub">SHEET FORMAT 630 × 940 MM · PH NEUTRAL ARCHIVAL</span>
		</div>
		<div class="sheet-grid">
			{#each visibleSheets as sheet (sheet.id)}
				{const isSelected = $derived(sheet.id === selectedId)}
				<button
					type="button"
					class="sheet-card"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = sheet.id;
					}}
				>
					<span class="sc-swatch" style:background={sheet.swatchOklch} aria-hidden="true"></span>
					<span class="sc-body">
						<span class="sc-code">{sheet.code} · {sheet.gsm} GSM</span>
						<strong class="sc-name">{sheet.name}</strong>
						<span class="sc-vat">{sheet.vatTone}</span>
					</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.945 0.014 82);
		color: oklch(0.2 0.015 62);
		font-family: 'Newsreader Variable', Georgia, serif;
		-webkit-font-smoothing: antialiased;
	}

	.washi-shell {
		--paper: oklch(0.945 0.014 82);
		--card: oklch(0.975 0.01 82);
		--ink: oklch(0.2 0.015 62);
		--muted: oklch(0.42 0.016 62);
		--indigo: oklch(0.34 0.07 258);
		--rule: oklch(0.2 0.015 62 / 0.16);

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
		gap: 1.25rem;
	}

	.guild-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--rule);
	}

	.guild-brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.indigo-stamp {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1.5px solid var(--indigo);
		color: var(--indigo);
		font-size: 1.05rem;
	}

	.brand-name {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.brand-sub,
	.water-temp {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.guild-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
	}

	.copy-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--indigo);
	}

	.guild-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.5rem, 4.6vw, 4.2rem);
		font-weight: 400;
		line-height: 0.98;
	}

	.guild-title em {
		font-style: italic;
		color: var(--indigo);
	}

	.guild-lead {
		margin: 0;
		max-width: 52ch;
		font-size: 0.98rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.gsm-filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.gsm-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		cursor: pointer;
	}

	.gsm-btn.is-active {
		background: var(--indigo);
		border-color: var(--indigo);
		color: oklch(0.98 0.006 82);
	}

	.swatch-frame {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.swatch-plate {
		min-height: 165px;
		padding: 0.9rem 1.1rem;
		display: flex;
		align-items: flex-end;
		border-bottom: 1px solid var(--rule);
	}

	.swatch-tag {
		background: var(--card);
		color: var(--ink);
		border: 1px solid var(--rule);
		padding: 0.25rem 0.55rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
	}

	.swatch-meta {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.swatch-name {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 500;
	}

	.swatch-notes {
		margin: 0;
		font-size: 0.94rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.fiber-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.fiber-specs div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.fiber-specs dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.fiber-specs dd {
		margin: 0.2rem 0 0;
		font-size: 0.84rem;
		font-weight: 600;
	}

	.sheet-index {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.idx-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.index-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--indigo);
	}

	.idx-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.sheet-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.sheet-card {
		text-align: left;
		padding: 0.8rem 0.95rem;
		background: var(--card);
		border: 1px solid var(--rule);
		color: var(--ink);
		display: grid;
		grid-template-columns: 28px 1fr;
		gap: 0.75rem;
		align-items: center;
		cursor: pointer;
	}

	.sheet-card.is-selected {
		border-color: var(--indigo);
		box-shadow: inset 3px 0 0 var(--indigo);
	}

	.sc-swatch {
		width: 28px;
		height: 44px;
		border: 1px solid var(--rule);
	}

	.sc-body {
		display: flex;
		flex-direction: column;
		gap: 0.16rem;
	}

	.sc-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--indigo);
	}

	.sc-name {
		font-size: 0.98rem;
		font-weight: 600;
	}

	.sc-vat {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.sheet-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.washi-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.guild-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.sheet-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
