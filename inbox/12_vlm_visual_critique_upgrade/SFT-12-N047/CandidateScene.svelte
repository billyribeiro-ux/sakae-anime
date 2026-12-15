<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface LacquerPiece {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly coats: number;
		readonly muroRh: string;
		readonly cureDays: string;
		readonly woodCore: string;
		readonly finishNote: string;
	}

	const PIECES: readonly LacquerPiece[] = [
		{
			id: 'ul-01',
			code: 'WAJ-30',
			name: 'Roiro Mirror Soup Bowl',
			coats: 30,
			muroRh: '78% RH',
			cureDays: '112 Days',
			woodCore: 'Aged Ate-Hiba Cypress',
			finishNote: 'Hand-burnished with deer horn powder over cypress wood substrate and linen cloth undercoat.'
		},
		{
			id: 'ul-02',
			code: 'WAJ-24',
			name: 'Vermilion Shu-Nuri Tray',
			coats: 24,
			muroRh: '75% RH',
			cureDays: '86 Days',
			woodCore: 'Quarter-Sawn Keyaki',
			finishNote: 'Cinnabar-pigmented raw sap cured in cedar muro cabinet to deepen over years of tea service.'
		},
		{
			id: 'ul-03',
			code: 'WAJ-36',
			name: 'Kintsugi Gold-Seam Caddy',
			coats: 36,
			muroRh: '80% RH',
			cureDays: '134 Days',
			woodCore: 'Turned Tochi Horse-Chestnut',
			finishNote: '24k hammered gold dust sifted onto wet bengara lacquer seam with bamboo dust tube.'
		},
		{
			id: 'ul-04',
			code: 'WAJ-28',
			name: 'Chinkin Engraved Incense Box',
			coats: 28,
			muroRh: '77% RH',
			cureDays: '104 Days',
			woodCore: 'Seasoned Hinoki Cedar',
			finishNote: 'Hairline chisel grooves inlaid with raw ki-urushi and burnished 24k gold leaf filaments.'
		}
	];

	const STRATA = [
		{ step: '01', name: 'KIJI WOOD CORE', detail: 'Seasoned Hiba / Hinoki' },
		{ step: '02', name: 'NUNOKISE LINEN', detail: 'Hemp cloth reinforcement' },
		{ step: '03', name: 'JINOKO CLAY COATS', detail: 'Diatomaceous earth paste' },
		{ step: '04', name: 'NAKA-NURI MIDCOAT', detail: 'Charcoal water-sanded' },
		{ step: '05', name: 'ROIRO FINAL POLISH', detail: 'Deer-horn mirror sheen' }
	];

	let selectedId = $state<string>(PIECES[0].id);
	const activePiece = $derived(PIECES.find((p) => p.id === selectedId) ?? PIECES[0]);

	const urushiAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.urushi-block', {
					y: 12,
					opacity: 0,
					duration: 0.55,
					stagger: 0.05,
					ease: 'power2.out'
				});

				gsap.to('.gold-seam', {
					strokeDashoffset: 0,
					duration: 2.2,
					ease: 'power2.inOut',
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

<main class="urushi-shell" {@attach urushiAttachment}>
	<header class="muro-bar urushi-block">
		<div class="brand-lock">
			<span class="gold-seal" aria-hidden="true">漆</span>
			<div>
				<p class="brand-name">URUSHI LACQUER STUDIO</p>
				<p class="brand-sub">WAJIMA, ISHIKAWA · 30-COAT MURO CURING ARCHIVE</p>
			</div>
		</div>
		<span class="muro-tag">CEDAR MURO CHAMBER · 78% RH · 24 °C</span>
	</header>

	<section class="lacquer-split" aria-labelledby="urushi-heading">
		<div class="copy-pane urushi-block">
			<div>
				<p class="kicker">WAJIMA-NURI MONOGRAPH · RAW TREE SAP POLYMERIZATION</p>
				<h1 id="urushi-heading" class="urushi-title">
					Thirty Coats of<br />
					<em class="gold-ink">Tree Sap &amp; Gold.</em>
				</h1>
				<p class="urushi-lead">
					Harvested Toxicodendron vernicifluum sap brushed onto linen-wrapped cypress cores and
					polymerized slowly in humid cedar chambers until achieving mirror roiro depth.
				</p>
			</div>

			<div class="piece-tabs" role="tablist" aria-label="Select Wajima lacquerware vessel">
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
						<span class="pb-coats">{item.coats} coats</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="roiro-card urushi-block" aria-label="Selected lacquerware curing study">
			<div class="roiro-plate">
				<svg
					class="kintsugi-svg"
					viewBox="0 0 320 155"
					role="img"
					aria-label={`Kintsugi lacquer study for ${activePiece.name}`}
				>
					<ellipse cx="160" cy="78" rx="112" ry="52" fill="oklch(0.14 0.012 35)" stroke="oklch(0.76 0.13 82 / 0.45)" stroke-width="1.2" />
					<path
						class="gold-seam"
						d="M72 70 Q118 48, 158 78 T246 84"
						fill="none"
						stroke="oklch(0.8 0.14 84)"
						stroke-width="2.2"
						stroke-dasharray="210"
						stroke-dashoffset="60"
					/>
				</svg>
				<span class="roiro-tag">{activePiece.code} · {activePiece.coats} SAP LAYERS · {activePiece.woodCore}</span>
			</div>

			<div class="roiro-body">
				<h2 class="piece-title">{activePiece.name}</h2>
				<p class="piece-note">{activePiece.finishNote}</p>
				<dl class="cure-metrics">
					<div>
						<dt>MURO HUMIDITY</dt>
						<dd>{activePiece.muroRh}</dd>
					</div>
					<div>
						<dt>CURING TIME</dt>
						<dd class="is-gold">{activePiece.cureDays}</dd>
					</div>
					<div>
						<dt>SUBSTRATE</dt>
						<dd>{activePiece.woodCore}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="strata-bar urushi-block" aria-label="Wajima-nuri 30-coat stratigraphy">
		<div class="st-head">
			<span>WAJIMA-NURI LAYER STRATIGRAPHY · 124 TRADITIONAL STEPS</span>
			<span>ENZYMATIC LACCASE CURE · ZERO SYNTHETIC SOLVENTS</span>
		</div>
		<div class="strata-grid">
			{#each STRATA as s (s.step)}
				<div class="strata-cell">
					<span class="s-step">{s.step}</span>
					<strong class="s-name">{s.name}</strong>
					<span class="s-det">{s.detail}</span>
				</div>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.12 0.01 35);
		color: oklch(0.94 0.014 80);
		font-family: 'Newsreader Variable', Georgia, serif;
		-webkit-font-smoothing: antialiased;
	}

	.urushi-shell {
		--bg: oklch(0.12 0.01 35);
		--panel: oklch(0.165 0.012 35);
		--ink: oklch(0.94 0.014 80);
		--muted: oklch(0.76 0.016 78);
		--gold: oklch(0.8 0.14 84);
		--border: oklch(0.8 0.14 84 / 0.26);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--bg);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.2rem;
	}

	.muro-bar {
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

	.gold-seal {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1.5px solid var(--gold);
		color: var(--gold);
		font-size: 1.05rem;
	}

	.brand-name {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.brand-sub,
	.muro-tag {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.lacquer-split {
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
		color: var(--gold);
	}

	.urushi-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.6rem, 4.8vw, 4.4rem);
		font-weight: 400;
		line-height: 0.98;
	}

	.gold-ink {
		font-style: italic;
		color: var(--gold);
	}

	.urushi-lead {
		margin: 0;
		max-width: 52ch;
		font-size: 0.98rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.piece-tabs {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--border);
		background: var(--panel);
	}

	.piece-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 0;
		border-bottom: 1px solid var(--border);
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
		background: oklch(0.8 0.14 84 / 0.1);
		border-left-color: var(--gold);
	}

	.pb-code,
	.pb-coats {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--gold);
	}

	.pb-name {
		font-size: 1rem;
		font-weight: 500;
	}

	.roiro-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.roiro-plate {
		background: oklch(0.09 0.008 35);
		border-bottom: 1px solid var(--border);
		padding: 1rem 1.25rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.45rem;
	}

	.kintsugi-svg {
		width: 100%;
		max-width: 320px;
		height: 155px;
		display: block;
	}

	.roiro-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--gold);
	}

	.roiro-body {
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

	.cure-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.cure-metrics div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.cure-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.cure-metrics dd {
		margin: 0.2rem 0 0;
		font-size: 0.84rem;
		font-weight: 600;
	}

	.cure-metrics dd.is-gold {
		color: var(--gold);
		font-family: 'JetBrains Mono Variable', monospace;
	}

	.strata-bar {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 0.9rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.st-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.strata-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.5rem;
	}

	.strata-cell {
		border: 1px solid var(--border);
		background: oklch(0.13 0.01 35);
		padding: 0.65rem 0.8rem;
		display: flex;
		flex-direction: column;
		gap: 0.16rem;
	}

	.s-step {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--gold);
	}

	.s-name {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
	}

	.s-det {
		font-size: 0.84rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.strata-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.urushi-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.lacquer-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.strata-grid {
			grid-template-columns: repeat(5, 1fr);
		}
	}
</style>
