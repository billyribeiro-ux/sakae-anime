<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface BioMaterial {
		readonly id: string;
		readonly batchCode: string;
		readonly name: string;
		readonly substrate: string;
		readonly cycleDays: number;
		readonly densityKg: string;
		readonly nrcRating: string;
		readonly fireClass: string;
		readonly summary: string;
	}

	const MATERIALS: readonly BioMaterial[] = [
		{
			id: 'my-01',
			batchCode: 'MYC-204',
			name: 'Ganoderma Acoustic Tile',
			substrate: 'Nordic Hemp Hurd + Rye Bran',
			cycleDays: 14,
			densityKg: '112 kg/m³',
			nrcRating: '0.78 NRC',
			fireClass: 'EN B-s1,d0',
			summary: 'Open-cell hyphal foam grown in birch molds; absorbs mid-frequency reverberation without synthetic binders.'
		},
		{
			id: 'my-02',
			batchCode: 'KLP-118',
			name: 'Laminaria Kelp Laminate',
			substrate: 'Faroese Sugar Kelp + Cellulose',
			cycleDays: 9,
			densityKg: '640 kg/m³',
			nrcRating: '0.42 NRC',
			fireClass: 'EN B-s2,d0',
			summary: 'Translucent marine biopolymer sheet cured at ambient humidity for architectural luminaire baffles.'
		},
		{
			id: 'my-03',
			batchCode: 'MYC-309',
			name: 'Beechwood Myco-Brick',
			substrate: 'Sawmill Beech Shavings + Pleurotus',
			cycleDays: 21,
			densityKg: '185 kg/m³',
			nrcRating: '0.84 NRC',
			fireClass: 'EN A2-s1,d0',
			summary: 'Heat-inactivated structural partition block offering high thermal inertia and zero-VOC indoor air profile.'
		},
		{
			id: 'my-04',
			batchCode: 'OAT-412',
			name: 'Oat-Hull Insulating Panel',
			substrate: 'Jutland Oat Husks + Trametes',
			cycleDays: 16,
			densityKg: '96 kg/m³',
			nrcRating: '0.88 NRC',
			fireClass: 'EN B-s1,d0',
			summary: 'Ultra-lightweight agricultural byproduct acoustic panel grown in zero-energy darkroom racks.'
		},
		{
			id: 'my-05',
			batchCode: 'CRK-501',
			name: 'Chitin-Bound Cork Sheet',
			substrate: 'Reclaimed Cork Granules + Chitosan',
			cycleDays: 7,
			densityKg: '310 kg/m³',
			nrcRating: '0.64 NRC',
			fireClass: 'EN B-s1,d0',
			summary: 'Resilient marine-chitin bound interior surfacing sheet pressed at 65 °C for gallery wall linings.'
		}
	];

	let selectedId = $state<string>(MATERIALS[0].id);
	const activeMat = $derived(MATERIALS.find((m) => m.id === selectedId) ?? MATERIALS[0]);

	const atelierAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.bio-reveal', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.05,
					ease: 'power2.out'
				});

				gsap.to('.spore-ring', {
					scale: 1.08,
					opacity: 0.7,
					duration: 2.6,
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

<main class="mycelia-shell" {@attach atelierAttachment}>
	<header class="lab-bar bio-reveal">
		<div class="brand-lock">
			<span class="spore-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">MYCELIA ATELIER</p>
				<p class="lab-loc">KØBENHAVN · BIO-FABRICATED ARCHITECTURAL MATERIAL LEDGER</p>
			</div>
		</div>
		<span class="inc-pill">INCUBATION ROOM B · 24.5 °C · 84% RH</span>
	</header>

	<section class="editorial-split" aria-labelledby="mycelia-heading">
		<div class="hero-column bio-reveal">
			<p class="kicker">NORDIC MYCELIUM LAB · ZERO-VOC ACOUSTIC COMPOSITES</p>
			<h1 id="mycelia-heading" class="hero-title">
				Grown Acoustics,<br />
				<em>Measured in Days.</em>
			</h1>
			<p class="hero-copy">
				Living fungal networks cultivated on Danish agricultural hemp hurds, beech shavings, and
				Faroese kelp to replace petrochemical foams with compostable architectural acoustics.
			</p>
		</div>

		<aside class="culture-panel bio-reveal" aria-label="Active bio-material specification">
			<div class="culture-visual">
				<div class="spore-ring" aria-hidden="true"></div>
				<span class="batch-pill">{activeMat.batchCode} · {activeMat.fireClass}</span>
				<strong class="nrc-callout">{activeMat.nrcRating}</strong>
				<span class="sub-callout">{activeMat.substrate}</span>
			</div>
			<div class="culture-body">
				<h2 class="mat-heading">{activeMat.name}</h2>
				<p class="mat-summary">{activeMat.summary}</p>
				<dl class="growth-stats">
					<div>
						<dt>GROWTH CYCLE</dt>
						<dd>{activeMat.cycleDays} DAYS</dd>
					</div>
					<div>
						<dt>DRY DENSITY</dt>
						<dd>{activeMat.densityKg}</dd>
					</div>
					<div>
						<dt>FIRE RATING</dt>
						<dd>{activeMat.fireClass}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="ledger-section bio-reveal" aria-labelledby="batches-heading">
		<div class="ledger-head">
			<h2 id="batches-heading" class="ledger-title">INCUBATION BATCH ARCHIVE (5 SPECIMENS)</h2>
			<span class="ledger-sub">100% HOME COMPOSTABLE · ISO 354 ACOUSTIC VERIFIED</span>
		</div>
		<div class="batch-list" role="tablist" aria-label="Select bio-fabricated material">
			{#each MATERIALS as mat (mat.id)}
				{const isSelected = $derived(mat.id === selectedId)}
				<button
					type="button"
					role="tab"
					class="batch-row"
					class:is-selected={isSelected}
					aria-selected={isSelected}
					onclick={() => {
						selectedId = mat.id;
					}}
				>
					<span class="b-code">{mat.batchCode}</span>
					<strong class="b-name">{mat.name}</strong>
					<span class="b-sub">{mat.substrate}</span>
					<span class="b-days">{mat.cycleDays}d</span>
					<span class="b-nrc">{mat.nrcRating}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.015 96);
		color: oklch(0.19 0.024 148);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.mycelia-shell {
		--paper: oklch(0.955 0.015 96);
		--card: oklch(0.985 0.01 96);
		--ink: oklch(0.19 0.024 148);
		--muted: oklch(0.41 0.026 148);
		--moss: oklch(0.42 0.095 148);
		--rule: oklch(0.19 0.024 148 / 0.18);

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

	.lab-bar {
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

	.spore-dot {
		width: 14px;
		height: 14px;
		border-radius: 999px;
		background: var(--moss);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.lab-loc {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.inc-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--moss);
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.editorial-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
	}

	.hero-column {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.85rem;
	}

	.kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--moss);
	}

	.hero-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(2.5rem, 4.6vw, 4.2rem);
		font-weight: 400;
		line-height: 0.98;
	}

	.hero-title em {
		font-style: italic;
		color: var(--moss);
	}

	.hero-copy {
		margin: 0;
		max-width: 52ch;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.culture-panel {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.culture-visual {
		position: relative;
		overflow: hidden;
		background: oklch(0.92 0.02 108);
		border-bottom: 1px solid var(--rule);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.35rem;
		text-align: center;
	}

	.spore-ring {
		position: absolute;
		width: 170px;
		height: 170px;
		border-radius: 999px;
		border: 1.5px dashed oklch(0.42 0.095 148 / 0.35);
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		pointer-events: none;
	}

	.batch-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--moss);
		font-weight: 700;
	}

	.nrc-callout {
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 2.5rem;
		font-weight: 500;
		line-height: 1;
	}

	.sub-callout {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.culture-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.mat-heading {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.45rem;
		font-weight: 500;
	}

	.mat-summary {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.growth-stats {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.growth-stats div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.growth-stats dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.growth-stats dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.ledger-section {
		background: var(--card);
		border: 1px solid var(--rule);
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
		border-bottom: 1px solid var(--rule);
	}

	.ledger-title {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--moss);
	}

	.ledger-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.batch-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.batch-row {
		width: 100%;
		min-height: 50px;
		padding: 0.72rem 1.25rem;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 76px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.batch-row:last-child {
		border-bottom: 0;
	}

	.batch-row.is-selected {
		background: oklch(0.42 0.095 148 / 0.09);
		border-left-color: var(--moss);
	}

	.b-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--moss);
		font-weight: 700;
	}

	.b-name {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.b-sub,
	.b-days {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.b-nrc {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
	}

	@media (min-width: 768px) {
		.batch-row {
			grid-template-columns: 82px 1fr 220px 58px 82px;
		}

		.b-sub,
		.b-days {
			display: inline;
		}
	}

	@media (min-width: 1024px) {
		.mycelia-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.editorial-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}
	}
</style>
