<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface StairDetail {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly riserMm: number;
		readonly treadMm: number;
		readonly nosing: string;
		readonly slipClass: string;
		readonly category: 'Cantilever' | 'Helical' | 'Monolith';
	}

	const STAIRS: readonly StairDetail[] = [
		{
			id: 'bg-01',
			code: 'GRZ-172',
			name: 'Folded Cantilever Flight',
			riserMm: 172,
			treadMm: 295,
			nosing: '8mm Inlaid Solid Brass Bar',
			slipClass: 'R11 Honed',
			category: 'Cantilever'
		},
		{
			id: 'bg-02',
			code: 'GRZ-168',
			name: 'Board-Formed Helical Core',
			riserMm: 168,
			treadMm: 310,
			nosing: 'Fluted Bronze Grip Strip',
			slipClass: 'R10 Bush-Hammered',
			category: 'Helical'
		},
		{
			id: 'bg-03',
			code: 'GRZ-180',
			name: 'Precast Terrazzo Monolith',
			riserMm: 180,
			treadMm: 285,
			nosing: 'Flush Milled Brass Chamfer',
			slipClass: 'R10 Diamond-Ground',
			category: 'Monolith'
		},
		{
			id: 'bg-04',
			code: 'GRZ-165',
			name: 'Suspended Wall-Anchored Tread',
			riserMm: 165,
			treadMm: 305,
			nosing: 'Dual 5mm Brass Shadow Strips',
			slipClass: 'R11 Acid-Etched',
			category: 'Cantilever'
		},
		{
			id: 'bg-05',
			code: 'GRZ-174',
			name: 'Elliptical Atrium Drum Stair',
			riserMm: 174,
			treadMm: 290,
			nosing: 'Curved Cast-Bronze Bullnose',
			slipClass: 'R10 Satin Honed',
			category: 'Helical'
		},
		{
			id: 'bg-06',
			code: 'GRZ-170',
			name: 'Library Plinth Grand Flight',
			riserMm: 170,
			treadMm: 300,
			nosing: 'Recessed Brass Tactile Rib',
			slipClass: 'R11 Shot-Blasted',
			category: 'Monolith'
		}
	];

	type CatFilter = 'All' | StairDetail['category'];
	const CATS: readonly CatFilter[] = ['All', 'Cantilever', 'Helical', 'Monolith'];

	let activeCat = $state<CatFilter>('All');
	let selectedId = $state<string>(STAIRS[0].id);

	const visibleStairs = $derived(
		activeCat === 'All' ? STAIRS : STAIRS.filter((s) => s.category === activeCat)
	);
	const activeStair = $derived(STAIRS.find((s) => s.id === selectedId) ?? STAIRS[0]);
	const blondelMm = $derived(activeStair.riserMm * 2 + activeStair.treadMm);

	const grazAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.graz-block', {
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

<main class="graz-shell" {@attach grazAttachment}>
	<header class="studio-bar graz-block">
		<div class="brand-lock">
			<span class="brass-bar" aria-hidden="true"></span>
			<div>
				<p class="brand-name">BETONATELIER GRAZ</p>
				<p class="loc-tag">STYRIA · ARCHITECTURAL CAST STAIRS &amp; BRASS NOSING DETAILS</p>
			</div>
		</div>
		<span class="din-pill">DIN 18065 · BLONDEL 2R+T = {blondelMm} MM</span>
	</header>

	<section class="stair-grid" aria-labelledby="graz-heading">
		<div class="copy-pane graz-block">
			<div>
				<p class="kicker">STYRIA PRECAST WORKSHOPS · ARCHITECTURAL SECTIONS</p>
				<h1 id="graz-heading" class="graz-title">
					Cast Treads.<br />
					<span class="brass-ink">Inlaid Brass.</span>
				</h1>
				<p class="graz-lead">
					Self-compacting architectural concrete flights cast against oiled birch formwork,
					finished with CNC-inlaid solid brass nosings and certified slip resistance.
				</p>
			</div>

			<div class="cat-tabs" role="tablist" aria-label="Filter stair typologies">
				{#each CATS as cat (cat)}
					<button
						type="button"
						role="tab"
						class="cat-btn"
						class:is-active={activeCat === cat}
						aria-selected={activeCat === cat}
						onclick={() => {
							activeCat = cat;
						}}
					>
						{cat}
					</button>
				{/each}
			</div>
		</div>

		<aside class="detail-card graz-block" aria-label="Selected stair detail dimensions">
			<div class="card-top">
				<span class="st-code">{activeStair.code}</span>
				<span class="st-cat">{activeStair.category} · {activeStair.slipClass}</span>
			</div>

			<div class="step-diagram">
				<svg class="step-svg" viewBox="0 0 320 135" role="img" aria-label={`Step geometry for ${activeStair.name}`}>
					<path d="M 24 118 L 24 78 L 124 78 L 124 38 L 224 38 L 224 18 L 296 18 L 296 118 Z" fill="oklch(0.95 0.01 86 / 0.06)" stroke="currentColor" stroke-width="1.6" />
					<rect x="116" y="75" width="10" height="5" fill="oklch(0.78 0.125 82)" />
					<rect x="216" y="35" width="10" height="5" fill="oklch(0.78 0.125 82)" />
					<text x="74" y="70" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="oklch(0.78 0.125 82)">T {activeStair.treadMm}mm</text>
					<text x="152" y="62" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="currentColor">R {activeStair.riserMm}mm</text>
				</svg>
			</div>

			<h2 class="st-title">{activeStair.name}</h2>

			<dl class="st-metrics">
				<div>
					<dt>RISER (R)</dt>
					<dd>{activeStair.riserMm} mm</dd>
				</div>
				<div>
					<dt>TREAD (T)</dt>
					<dd>{activeStair.treadMm} mm</dd>
				</div>
				<div>
					<dt>BLONDEL (2R+T)</dt>
					<dd class="is-brass">{blondelMm} mm</dd>
				</div>
				<div>
					<dt>NOSING PROFILE</dt>
					<dd>{activeStair.nosing}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<section class="stair-index graz-block" aria-labelledby="stairs-heading">
		<div class="idx-head">
			<h2 id="stairs-heading" class="index-label">ARCHITECTURAL DETAIL ARCHIVE ({visibleStairs.length} FLIGHTS)</h2>
			<span class="idx-sub">EXPOSURE CLASS XC2 · FIBER-REINFORCED C50/60</span>
		</div>
		<div class="stair-cards">
			{#each visibleStairs as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					class="st-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="t-code">{item.code} · {item.category}</span>
					<strong class="t-name">{item.name}</strong>
					<span class="t-dims">R {item.riserMm} mm / T {item.treadMm} mm · {item.slipClass}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.19 0.008 85);
		color: oklch(0.95 0.01 86);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.graz-shell {
		--bg: oklch(0.19 0.008 85);
		--panel: oklch(0.24 0.009 85);
		--ink: oklch(0.95 0.01 86);
		--muted: oklch(0.76 0.012 86);
		--brass: oklch(0.78 0.125 82);
		--border: oklch(0.78 0.125 82 / 0.28);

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

	.studio-bar {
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

	.brass-bar {
		width: 10px;
		height: 28px;
		background: var(--brass);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.loc-tag {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.din-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--border);
	}

	.stair-grid {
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
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--brass);
	}

	.graz-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.96;
		letter-spacing: -0.03em;
	}

	.brass-ink {
		color: var(--brass);
	}

	.graz-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.cat-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.cat-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--border);
		background: var(--panel);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.cat-btn.is-active {
		background: var(--brass);
		border-color: var(--brass);
		color: oklch(0.16 0.008 85);
	}

	.detail-card {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
	}

	.st-code {
		color: var(--brass);
		font-weight: 700;
	}

	.st-cat {
		color: var(--muted);
	}

	.step-diagram {
		background: oklch(0.16 0.008 85);
		border: 1px solid var(--border);
		padding: 0.65rem;
	}

	.step-svg {
		width: 100%;
		height: 120px;
		display: block;
		color: var(--ink);
	}

	.st-title {
		margin: 0;
		font-size: 1.4rem;
		font-weight: 700;
	}

	.st-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.st-metrics div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.st-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.st-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.st-metrics dd.is-brass {
		color: var(--brass);
	}

	.stair-index {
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
		color: var(--brass);
	}

	.idx-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.stair-cards {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.st-tile {
		text-align: left;
		padding: 0.85rem 1rem;
		background: var(--panel);
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		cursor: pointer;
	}

	.st-tile.is-selected {
		border-color: var(--brass);
		border-left-color: var(--brass);
		background: oklch(0.28 0.015 84);
	}

	.t-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--brass);
		font-weight: 700;
	}

	.t-name {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.t-dims {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.stair-cards {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.graz-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.stair-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.stair-cards {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
