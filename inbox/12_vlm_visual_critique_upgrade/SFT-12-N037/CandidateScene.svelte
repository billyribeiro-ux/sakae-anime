<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface KilnPiece {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly shrinkagePct: string;
		readonly daysFired: string;
		readonly chamberIdx: number;
		readonly effect: string;
		readonly note: string;
	}

	const PIECES: readonly KilnPiece[] = [
		{
			id: 'bs-01',
			code: 'BIZ-08',
			name: 'Hidasuki Fire-Cord Tokkuri',
			shrinkagePct: '13.4%',
			daysFired: '10 Days',
			chamberIdx: 2,
			effect: 'Rice-Straw Crimson Cord',
			note: 'Wrapped in salted rice straw inside a protective sagger; iron-rich Okayama paddy clay fires unglazed.'
		},
		{
			id: 'bs-02',
			code: 'BIZ-14',
			name: 'Goma Sesame-Ash Flower Vase',
			shrinkagePct: '14.1%',
			daysFired: '12 Days',
			chamberIdx: 0,
			effect: 'Natural Red Pine Ash',
			note: 'Positioned in the front climbing chamber where molten pine ash settles into golden sesame droplets.'
		},
		{
			id: 'bs-03',
			code: 'BIZ-19',
			name: 'Sangiri Charcoal-Bed Guinomi',
			shrinkagePct: '12.8%',
			daysFired: '9 Days',
			chamberIdx: 1,
			effect: 'Smoked Blue-Grey Reduction',
			note: 'Buried in glowing pine embers during the final stoking to yield dark metallic iron luster.'
		},
		{
			id: 'bs-04',
			code: 'BIZ-23',
			name: 'Botamochi Rice-Cake Platter',
			shrinkagePct: '13.1%',
			daysFired: '11 Days',
			chamberIdx: 3,
			effect: 'Stacked Warm Clay Shadow',
			note: 'Shielded beneath smaller bowls during firing, leaving pale warm buff discs against toasted rust.'
		}
	];

	const CHAMBERS = ['CHAMBER I · FIREBOX', 'CHAMBER II · EMBER BED', 'CHAMBER III · SAGGER', 'CHAMBER IV · FLUE'];

	let selectedId = $state<string>(PIECES[0].id);
	const activePiece = $derived(PIECES.find((p) => p.id === selectedId) ?? PIECES[0]);

	const bizenAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.bizen-block', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.05,
					ease: 'power2.out'
				});

				gsap.to('.ember-glow', {
					opacity: 0.72,
					scale: 1.06,
					duration: 3.0,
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

<main class="bizen-shell" {@attach bizenAttachment}>
	<header class="kiln-bar bizen-block">
		<div class="brand-lock">
			<span class="hanko" aria-hidden="true">備</span>
			<div>
				<p class="brand-name">BIZEN STONEWARE</p>
				<p class="brand-sub">IMBE, OKAYAMA · UNGLAZED NOBORIGAMA MONOGRAPH</p>
			</div>
		</div>
		<span class="clay-ref">WINTER STOKING · OKAYAMA PADDY CLAY</span>
	</header>

	<section class="monograph-fold" aria-labelledby="bizen-heading">
		<div class="copy-pane bizen-block">
			<div>
				<p class="kicker">IMBE CLIMBING KILN · UNGLAZED IRON STONEWARE</p>
				<h1 id="bizen-heading" class="bizen-title">
					Ten Days of<br />
					<em>Pine &amp; Clay.</em>
				</h1>
				<p class="bizen-lead">
					High-iron alluvial clay aged for three winters before hand-throwing, then stacked
					bare inside a four-chamber hillside noborigama where flame path alone authors every surface.
				</p>
			</div>

			<div class="piece-tabs" role="tablist" aria-label="Select Bizen stoneware vessel">
				{#each PIECES as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="piece-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="pb-code">{item.code}</span>
						<span class="pb-name">{item.name}</span>
						<span class="pb-shrink">{item.shrinkagePct}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="hearth-card bizen-block" aria-label="Selected Bizen stoneware vessel study">
			<div class="hearth-frame">
				<div class="ember-glow" aria-hidden="true"></div>
				<svg class="flask-svg" viewBox="0 0 220 155" role="img" aria-label={`Profile of ${activePiece.name}`}>
					<path
						d="M96 24 L124 24 L120 48 C148 62, 154 102, 136 130 L84 130 C66 102, 72 62, 100 48 Z"
						fill="oklch(0.46 0.08 42 / 0.16)"
						stroke="currentColor"
						stroke-width="1.4"
					/>
					<line x1="46" y1="130" x2="174" y2="130" stroke="currentColor" stroke-width="0.9" opacity="0.4" />
				</svg>
				<span class="effect-tag">{activePiece.code} · {activePiece.effect}</span>
			</div>

			<div class="hearth-body">
				<h2 class="piece-title">{activePiece.name}</h2>
				<p class="piece-note">{activePiece.note}</p>
				<dl class="kiln-grid">
					<div>
						<dt>CLAY SHRINKAGE</dt>
						<dd>{activePiece.shrinkagePct}</dd>
					</div>
					<div>
						<dt>STOKING</dt>
						<dd>{activePiece.daysFired}</dd>
					</div>
					<div>
						<dt>FIRING EFFECT</dt>
						<dd>{activePiece.effect}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="noborigama-map bizen-block" aria-label="Noborigama climbing kiln chamber placement">
		<div class="nm-head">
			<span>NOBORIGAMA 4-CHAMBER STACKING PLACEMENT</span>
			<span>ACTIVE POSITION: {CHAMBERS[activePiece.chamberIdx]}</span>
		</div>
		<div class="chamber-row">
			{#each CHAMBERS as label, idx (label)}
				<div class="chamber-cell" class:is-active={activePiece.chamberIdx === idx}>
					<span class="ch-num">0{idx + 1}</span>
					<strong class="ch-name">{label}</strong>
				</div>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.945 0.015 80);
		color: oklch(0.2 0.014 55);
		font-family: 'Newsreader Variable', Georgia, serif;
		-webkit-font-smoothing: antialiased;
	}

	.bizen-shell {
		--paper: oklch(0.945 0.015 80);
		--card: oklch(0.976 0.011 80);
		--ink: oklch(0.2 0.014 55);
		--muted: oklch(0.42 0.018 55);
		--rust: oklch(0.48 0.11 38);
		--rule: oklch(0.2 0.014 55 / 0.16);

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

	.kiln-bar {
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

	.hanko {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1.5px solid var(--rust);
		color: var(--rust);
		font-size: 1.05rem;
	}

	.brand-name {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.brand-sub,
	.clay-ref {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.monograph-fold {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.4rem;
		flex: 1;
	}

	.copy-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--rust);
	}

	.bizen-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.6rem, 4.8vw, 4.4rem);
		font-weight: 400;
		line-height: 0.98;
	}

	.bizen-title em {
		font-style: italic;
		color: var(--rust);
	}

	.bizen-lead {
		margin: 0;
		max-width: 52ch;
		font-size: 0.98rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.piece-tabs {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.piece-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 74px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.piece-btn:last-child {
		border-bottom: 0;
	}

	.piece-btn.is-active {
		background: oklch(0.48 0.11 38 / 0.08);
		border-left-color: var(--rust);
	}

	.pb-code,
	.pb-shrink {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--rust);
	}

	.pb-name {
		font-size: 1rem;
		font-weight: 500;
	}

	.hearth-card {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.hearth-frame {
		position: relative;
		overflow: hidden;
		flex: 1;
		background: oklch(0.92 0.018 78);
		border-bottom: 1px solid var(--rule);
		padding: 1.5rem 1.25rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	.ember-glow {
		position: absolute;
		width: 260px;
		height: 260px;
		border-radius: 999px;
		background: radial-gradient(circle, oklch(0.68 0.13 42 / 0.25), transparent 70%);
		pointer-events: none;
	}

	.flask-svg {
		position: relative;
		width: 260px;
		height: 220px;
		color: var(--ink);
	}

	.effect-tag {
		position: relative;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--rust);
	}

	.hearth-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.piece-title {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 500;
	}

	.piece-note {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.kiln-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.kiln-grid div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.kiln-grid dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.kiln-grid dd {
		margin: 0.2rem 0 0;
		font-size: 0.84rem;
		font-weight: 600;
	}

	.noborigama-map {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.95rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.nm-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.chamber-row {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.5rem;
	}

	.chamber-cell {
		border: 1px solid var(--rule);
		background: var(--paper);
		padding: 0.7rem 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.chamber-cell.is-active {
		border-color: var(--rust);
		background: oklch(0.48 0.11 38 / 0.12);
	}

	.ch-num {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--rust);
		font-weight: 700;
	}

	.ch-name {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
	}

	@media (min-width: 1024px) {
		.bizen-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.monograph-fold {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.chamber-row {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
