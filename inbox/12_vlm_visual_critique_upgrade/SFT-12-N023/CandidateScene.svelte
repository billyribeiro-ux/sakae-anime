<script lang="ts">
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/600.css';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface WatermarkRecord {
		readonly id: string;
		readonly folio: string;
		readonly motif: string;
		readonly century: string;
		readonly mouldMm: string;
		readonly wireCount: string;
		readonly chainSpacingMm: string;
		readonly millOrigin: string;
		readonly note: string;
	}

	const WATERMARKS: readonly WatermarkRecord[] = [
		{
			id: 'mc-01',
			folio: 'FAB-1314',
			motif: 'Three Hills with Cross',
			century: '14th c.',
			mouldMm: '440 × 310 mm',
			wireCount: '11 laid/cm',
			chainSpacingMm: '34 mm',
			millOrigin: 'Giano River Mill IV',
			note: 'Gelatin-sized linen rag sheet hammered by water-driven trip-mill in Fabriano.'
		},
		{
			id: 'mc-02',
			folio: 'FAB-1488',
			motif: 'Anchor in Crowned Circle',
			century: '15th c.',
			mouldMm: '520 × 380 mm',
			wireCount: '13 laid/cm',
			chainSpacingMm: '29 mm',
			millOrigin: 'San Biagio Guild',
			note: 'Venetian export imperial folio bearing sewn brass wire watermark along the left chain line.'
		},
		{
			id: 'mc-03',
			folio: 'FAB-1602',
			motif: 'Paschal Lamb & Banner',
			century: '17th c.',
			mouldMm: '475 × 345 mm',
			wireCount: '14 laid/cm',
			chainSpacingMm: '26 mm',
			millOrigin: 'Pietro Miliani Ancestral',
			note: 'Double-couching mould preserved in the municipal papermakers guild treasury.'
		},
		{
			id: 'mc-04',
			folio: 'FAB-1536',
			motif: 'Fleur-de-Lis in Shield',
			century: '16th c.',
			mouldMm: '490 × 355 mm',
			wireCount: '12 laid/cm',
			chainSpacingMm: '31 mm',
			millOrigin: 'Vallemontagnana Mill',
			note: 'Fine rag ledger stock commissioned by Papal Chancery scribes for parchment-grade durability.'
		},
		{
			id: 'mc-05',
			folio: 'FAB-1664',
			motif: 'Six-Pointed Star & Crescent',
			century: '17th c.',
			mouldMm: '510 × 368 mm',
			wireCount: '15 laid/cm',
			chainSpacingMm: '24 mm',
			millOrigin: 'Giano Upper Vat',
			note: 'Countermarked twin mould used for copperplate botanical engravings across Bologna and Rome.'
		}
	];

	let selectedId = $state<string>(WATERMARKS[0].id);
	let lightMode = $state<'GALLERY' | 'TRANSMITTED'>('TRANSMITTED');
	const activeMark = $derived(WATERMARKS.find((w) => w.id === selectedId) ?? WATERMARKS[0]);

	const paperAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.carta-fade', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.06,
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

<main class="carta-shell" {@attach paperAttachment}>
	<header class="museum-bar carta-fade">
		<div class="brand-lock">
			<span class="seal" aria-hidden="true">MC</span>
			<div>
				<p class="brand-name">MUSEO DELLA CARTA</p>
				<p class="brand-sub">FABRIANO · MEDIEVAL WATERMARK &amp; MOULD ARCHIVE</p>
			</div>
		</div>
		<div class="bar-right">
			<span class="vault-ref">ARCHIVIO FILIGRANE · 1264–1700</span>
			<div class="light-toggle" role="group" aria-label="Lightbox illumination mode">
				<button
					type="button"
					class="lt-btn"
					class:is-on={lightMode === 'GALLERY'}
					onclick={() => {
						lightMode = 'GALLERY';
					}}
				>
					RAKING
				</button>
				<button
					type="button"
					class="lt-btn"
					class:is-on={lightMode === 'TRANSMITTED'}
					onclick={() => {
						lightMode = 'TRANSMITTED';
					}}
				>
					BACKLIT
				</button>
			</div>
		</div>
	</header>

	<section class="monograph-split" aria-labelledby="carta-heading">
		<div class="editorial-col carta-fade">
			<p class="kicker">GABINETTO FILIGRANE · MARCHE PAPERMAKING GUILD</p>
			<h1 id="carta-heading" class="hero-title">
				Laid Wire &amp;<br />
				Light-Held Marks.
			</h1>
			<p class="hero-copy">
				Hand-sewn brass wire filigrana and gelatin-sized linen rag sheets catalogued from the
				thirteenth through seventeenth centuries along the Giano River mills of Fabriano.
			</p>
			<div class="mill-facts">
				<div class="mf-cell">
					<span class="mf-k">RAG COMPOSITION</span>
					<strong class="mf-v">100% Hemp &amp; Linen</strong>
				</div>
				<div class="mf-cell">
					<span class="mf-k">SIZING AGENT</span>
					<strong class="mf-v">Animal Gelatin Vat</strong>
				</div>
				<div class="mf-cell">
					<span class="mf-k">CHAIN SPACING</span>
					<strong class="mf-v">{activeMark.chainSpacingMm}</strong>
				</div>
			</div>
		</div>

		<aside class="watermark-plate carta-fade" aria-label="Selected watermark specimen">
			<div class="backlit-sheet" class:is-transmitted={lightMode === 'TRANSMITTED'}>
				<svg
					class="filigrana-svg"
					viewBox="0 0 380 180"
					role="img"
					aria-label={`Watermark motif ${activeMark.motif}`}
				>
					<g stroke="currentColor" stroke-width="0.6" opacity="0.24">
						{#each [24, 44, 64, 84, 104, 124, 144, 164] as ly (ly)}
							<line x1="20" y1={ly} x2="360" y2={ly} />
						{/each}
					</g>
					<g stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.38">
						<line x1="92" y1="12" x2="92" y2="168" />
						<line x1="190" y1="12" x2="190" y2="168" />
						<line x1="288" y1="12" x2="288" y2="168" />
					</g>
					<circle cx="190" cy="92" r="50" fill="none" stroke="currentColor" stroke-width="1.8" />
					<path d="M158 116 Q190 50 222 116 Z" fill="none" stroke="currentColor" stroke-width="1.6" />
					<line x1="190" y1="30" x2="190" y2="152" stroke="currentColor" stroke-width="1.2" />
				</svg>
				<span class="sheet-tag">{activeMark.folio} · {activeMark.mouldMm} · {lightMode}</span>
			</div>
			<div class="plate-body">
				<h2 class="plate-title">{activeMark.motif}</h2>
				<p class="plate-note">{activeMark.note}</p>
				<dl class="mould-stats">
					<div>
						<dt>CENTURY</dt>
						<dd>{activeMark.century}</dd>
					</div>
					<div>
						<dt>WIRE DENSITY</dt>
						<dd>{activeMark.wireCount}</dd>
					</div>
					<div>
						<dt>MILL PROVENANCE</dt>
						<dd>{activeMark.millOrigin}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="catalog-section carta-fade" aria-labelledby="marks-heading">
		<div class="cat-head">
			<h2 id="marks-heading" class="section-label">TABULAR FILIGRANA INDEX (5 SPECIMENS)</h2>
			<span class="cat-sub">LIGHTBOX 5,000 K · ZERO UV TRANSMISSION</span>
		</div>
		<div class="mark-list" role="tablist" aria-label="Select watermark specimen">
			{#each WATERMARKS as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					role="tab"
					class="mark-row"
					class:is-selected={isSelected}
					aria-selected={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="m-folio">{item.folio}</span>
					<strong class="m-motif">{item.motif}</strong>
					<span class="m-mill">{item.millOrigin}</span>
					<span class="m-cent">{item.century}</span>
					<span class="m-dims">{item.mouldMm}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.014 82);
		color: oklch(0.2 0.015 60);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.carta-shell {
		--paper: oklch(0.955 0.014 82);
		--card: oklch(0.985 0.009 82);
		--ink: oklch(0.2 0.015 60);
		--muted: oklch(0.42 0.016 60);
		--ochre: oklch(0.5 0.12 45);
		--rule: oklch(0.2 0.015 60 / 0.18);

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

	.museum-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--rule);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.seal {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1px solid var(--ink);
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
	}

	.brand-name {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.2rem;
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.brand-sub {
		margin: 0.1rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.bar-right {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}

	.vault-ref {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.light-toggle {
		display: flex;
		border: 1px solid var(--ink);
	}

	.lt-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.85rem;
		border: 0;
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		cursor: pointer;
	}

	.lt-btn.is-on {
		background: var(--ink);
		color: var(--card);
	}

	.monograph-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
	}

	.editorial-col {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--ochre);
	}

	.hero-title {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(2.8rem, 4.9vw, 4.55rem);
		font-weight: 400;
		line-height: 0.96;
		letter-spacing: -0.02em;
	}

	.hero-copy {
		margin: 0;
		max-width: 52ch;
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.mill-facts {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.55rem;
	}

	.mf-cell {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.7rem 0.8rem;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.mf-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.mf-v {
		font-size: 0.84rem;
		font-weight: 600;
	}

	.watermark-plate {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.backlit-sheet {
		position: relative;
		padding: 1rem;
		background: oklch(0.92 0.018 82);
		border-bottom: 1px solid var(--rule);
		transition: background 240ms ease;
	}

	.backlit-sheet.is-transmitted {
		background: radial-gradient(circle at 50% 50%, oklch(0.99 0.022 86), oklch(0.9 0.02 80));
	}

	.filigrana-svg {
		width: 100%;
		height: 175px;
		display: block;
		color: var(--ink);
	}

	.sheet-tag {
		position: absolute;
		bottom: 0.75rem;
		left: 0.85rem;
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.22rem 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.plate-body {
		padding: 1.1rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.plate-title {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.55rem;
		font-weight: 600;
	}

	.plate-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.mould-stats {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.mould-stats div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.mould-stats dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.mould-stats dd {
		margin: 0.2rem 0 0;
		font-size: 0.84rem;
		font-weight: 600;
	}

	.catalog-section {
		background: var(--card);
		border: 1px solid var(--rule);
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.cat-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.85rem 1.25rem;
		border-bottom: 1px solid var(--rule);
	}

	.section-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--ochre);
	}

	.cat-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.mark-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.mark-row {
		width: 100%;
		min-height: 48px;
		padding: 0.72rem 1.25rem;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 82px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.mark-row:last-child {
		border-bottom: 0;
	}

	.mark-row.is-selected {
		background: oklch(0.5 0.12 45 / 0.08);
		border-left-color: var(--ochre);
	}

	.m-folio {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--ochre);
		font-weight: 700;
	}

	.m-motif {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.08rem;
		font-weight: 600;
	}

	.m-mill,
	.m-cent {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.m-dims {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		font-variant-numeric: tabular-nums;
	}

	@media (min-width: 768px) {
		.mark-row {
			grid-template-columns: 88px 1fr 165px 72px 115px;
		}

		.m-mill,
		.m-cent {
			display: inline;
		}
	}

	@media (min-width: 1024px) {
		.carta-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.monograph-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}
	}
</style>
