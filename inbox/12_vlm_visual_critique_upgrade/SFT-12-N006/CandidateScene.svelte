<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface HardwareSpec {
		readonly id: string;
		readonly refCode: string;
		readonly name: string;
		readonly alloy: string;
		readonly finish: string;
		readonly acousticRating: string;
		readonly massKg: string;
		readonly dimensionsMm: string;
		readonly cycleLife: string;
		readonly summary: string;
	}

	const HARDWARE: readonly HardwareSpec[] = [
		{
			id: 'bk-01',
			refCode: 'BK-410',
			name: 'Cantilever Lever Handle',
			alloy: 'CuZn39Pb3 Solid Brass',
			finish: 'Unlacquered Satin Brushed',
			acousticRating: '42 dB Seal',
			massKg: '1.84 kg',
			dimensionsMm: '148 × 54 × 19 mm',
			cycleLife: '1,000,000 Cycles',
			summary:
				'Machined from solid billet brass with concealed stainless torsion springs for concert hall acoustic doors.'
		},
		{
			id: 'bk-02',
			refCode: 'BK-512',
			name: 'Monolith Floor Pivot',
			alloy: 'Cast Bronze & Tool Steel',
			finish: 'Hand-Waxed Patina',
			acousticRating: '48 dB Seal',
			massKg: '6.40 kg',
			dimensionsMm: '280 × 96 × 48 mm',
			cycleLife: '2,500,000 Cycles',
			summary:
				'Hydraulic floor closer engineered for 320 kg board-formed concrete and oak acoustic portals.'
		},
		{
			id: 'bk-03',
			refCode: 'BK-608',
			name: 'Flush Acoustic Pull',
			alloy: 'CuSn8 Phosphor Bronze',
			finish: 'Bead-Blasted Matte',
			acousticRating: '45 dB Seal',
			massKg: '2.15 kg',
			dimensionsMm: '320 × 62 × 14 mm',
			cycleLife: '1,500,000 Cycles',
			summary:
				'Zero-protrusion milled pocket pull calibrated to eliminate sympathetic vibration in recital chambers.'
		},
		{
			id: 'bk-04',
			refCode: 'BK-720',
			name: 'Threshold Drop-Seal Bar',
			alloy: 'CuZn37 Extruded Brass',
			finish: 'Micro-Milled Raw',
			acousticRating: '51 dB Seal',
			massKg: '3.05 kg',
			dimensionsMm: '1,040 × 32 × 16 mm',
			cycleLife: '1,200,000 Cycles',
			summary:
				'Dual-silicone magnetic perimeter threshold engineered for zero-light-leak auditorium airlocks.'
		}
	];

	let activeId = $state<string>(HARDWARE[0].id);
	const activeSpec = $derived(HARDWARE.find((h) => h.id === activeId) ?? HARDWARE[0]);

	const foundryAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.cast-block', {
					y: 16,
					opacity: 0,
					duration: 0.65,
					stagger: 0.06,
					ease: 'power3.out'
				});

				gsap.to('.brass-glint', {
					xPercent: 140,
					duration: 3.2,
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

<main class="foundry-shell" {@attach foundryAttachment}>
	<header class="foundry-header cast-block">
		<div class="brand-mark">
			<span class="brass-bar" aria-hidden="true"></span>
			<div>
				<p class="brand-name">BAUKUNST FOUNDRY</p>
				<p class="brand-sub">ARCHITECTURAL BRONZE &amp; ACOUSTIC HARDWARE · ZÜRICH / GRAZ</p>
			</div>
		</div>
		<span class="spec-edition">EN 1906 GRADE 4 · EDITION 2026</span>
	</header>

	<section class="monolith-grid" aria-labelledby="foundry-heading">
		<div class="editorial-slab cast-block">
			<div>
				<p class="kicker">ARCHITECTURAL HARDWARE DOSSIER · BILLET BRONZE</p>
				<h1 id="foundry-heading" class="foundry-title">
					Cast Concrete.<br />
					<span class="brass-text">Milled Solid Brass.</span>
				</h1>
				<p class="foundry-lead">
					Five-axis milled architectural hardware cast in Zürich and Graz for concert halls,
					monolithic museums, and board-formed concrete acoustic portals.
				</p>
			</div>

			<div class="selector-strip" role="tablist" aria-label="Select architectural hardware piece">
				{#each HARDWARE as item (item.id)}
					{const isSelected = $derived(item.id === activeId)}
					<button
						type="button"
						role="tab"
						class="hardware-tab"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							activeId = item.id;
						}}
					>
						<span class="tab-code">{item.refCode}</span>
						<span class="tab-name">{item.name}</span>
						<span class="tab-db">{item.acousticRating}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="elevation-slab cast-block" aria-label="Selected hardware blueprint and specs">
			<div class="elevation-viewport">
				<div class="brass-glint" aria-hidden="true"></div>
				<svg
					class="blueprint-svg"
					viewBox="0 0 380 190"
					role="img"
					aria-label={`Orthographic elevation of ${activeSpec.name}`}
				>
					<line x1="20" y1="95" x2="360" y2="95" stroke="currentColor" stroke-width="0.75" stroke-dasharray="4 4" opacity="0.4" />
					<rect x="48" y="66" width="284" height="58" fill="none" stroke="currentColor" stroke-width="1.6" />
					<rect x="66" y="79" width="188" height="32" fill="currentColor" opacity="0.14" />
					<circle cx="294" cy="95" r="16" fill="none" stroke="currentColor" stroke-width="1.6" />
					<circle cx="294" cy="95" r="5" fill="currentColor" />
					<line x1="48" y1="42" x2="332" y2="42" stroke="currentColor" stroke-width="0.9" opacity="0.65" />
					<line x1="48" y1="36" x2="48" y2="48" stroke="currentColor" stroke-width="0.9" />
					<line x1="332" y1="36" x2="332" y2="48" stroke="currentColor" stroke-width="0.9" />
					<text x="190" y="34" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="currentColor">
						{activeSpec.dimensionsMm}
					</text>
				</svg>
				<span class="elevation-dim">{activeSpec.refCode} · {activeSpec.alloy}</span>
			</div>

			<div class="slab-body">
				<h2 class="spec-heading">{activeSpec.name}</h2>
				<p class="spec-summary">{activeSpec.summary}</p>
				<dl class="spec-matrix">
					<div>
						<dt>ALLOY</dt>
						<dd>{activeSpec.alloy}</dd>
					</div>
					<div>
						<dt>FINISH</dt>
						<dd>{activeSpec.finish}</dd>
					</div>
					<div>
						<dt>ACOUSTIC SEAL</dt>
						<dd class="is-brass">{activeSpec.acousticRating}</dd>
					</div>
					<div>
						<dt>MASS / ENDURANCE</dt>
						<dd>{activeSpec.massKg} · {activeSpec.cycleLife}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="foundry-strip cast-block" aria-label="Foundry machining and patination metrics">
		<div class="fs-cell">
			<span class="fs-k">CNC TOLERANCE</span>
			<strong class="fs-v">±0.02 MM · 5-AXIS MILL</strong>
		</div>
		<div class="fs-cell">
			<span class="fs-k">SURFACE PATINATION</span>
			<strong class="fs-v">LIVING UNLACQUERED OXIDE</strong>
		</div>
		<div class="fs-cell">
			<span class="fs-k">FIRE CERTIFICATION</span>
			<strong class="fs-v">DIN 18273 · T90 RATED</strong>
		</div>
		<div class="fs-cell">
			<span class="fs-k">CASTING BATCH</span>
			<strong class="fs-v">GRAZ SAND-FOUNDRY № 18</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.2 0.008 85);
		color: oklch(0.93 0.01 86);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.foundry-shell {
		--bg: oklch(0.2 0.008 85);
		--panel: oklch(0.25 0.009 85);
		--ink: oklch(0.93 0.01 86);
		--muted: oklch(0.75 0.012 86);
		--brass: oklch(0.76 0.12 82);
		--border: oklch(0.76 0.12 82 / 0.28);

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

	.foundry-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--border);
	}

	.brand-mark {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.brass-bar {
		width: 10px;
		height: 30px;
		background: var(--brass);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.spec-edition {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--border);
	}

	.monolith-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
		flex: 1;
	}

	.editorial-slab {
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
		color: var(--brass);
	}

	.foundry-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.5vw, 4.2rem);
		font-weight: 700;
		line-height: 0.96;
		letter-spacing: -0.03em;
	}

	.brass-text {
		color: var(--brass);
	}

	.foundry-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.selector-strip {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.hardware-tab {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 74px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.hardware-tab.is-active {
		border-color: var(--brass);
		border-left-color: var(--brass);
		background: oklch(0.29 0.015 84);
	}

	.tab-code,
	.tab-db {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--brass);
		font-weight: 700;
	}

	.tab-name {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.elevation-slab {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
	}

	.elevation-viewport {
		position: relative;
		overflow: hidden;
		flex: 1;
		background: oklch(0.17 0.008 85);
		border-bottom: 1px solid var(--border);
		padding: 1.5rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.brass-glint {
		position: absolute;
		inset: -20% auto -20% -35%;
		width: 40%;
		background: linear-gradient(90deg, transparent, oklch(0.84 0.12 82 / 0.14), transparent);
		transform: skewX(-18deg);
		pointer-events: none;
	}

	.blueprint-svg {
		width: 100%;
		height: 240px;
		display: block;
		color: var(--brass);
	}

	.elevation-dim {
		display: inline-block;
		margin-top: 0.45rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.slab-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.spec-heading {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 700;
	}

	.spec-summary {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.spec-matrix {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.spec-matrix div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.spec-matrix dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.spec-matrix dd {
		margin: 0.2rem 0 0;
		font-size: 0.86rem;
		font-weight: 600;
	}

	.spec-matrix dd.is-brass {
		color: var(--brass);
		font-family: 'JetBrains Mono Variable', monospace;
	}

	.foundry-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.fs-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.fs-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.fs-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 1024px) {
		.foundry-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.monolith-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.foundry-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.fs-cell {
			border-bottom: 0;
		}

		.fs-cell:last-child {
			border-right: 0;
		}
	}
</style>
