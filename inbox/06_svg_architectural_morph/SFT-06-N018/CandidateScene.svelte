<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveBasis, stack, stackOffsetWiggle } from 'd3-shape';
	import gsap from 'gsap';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(MorphSVGPlugin);

	interface PollenRow {
		month: number;
		birch: number;
		grass: number;
		pine: number;
		heather: number;
	}

	interface BiomeDataset {
		id: string;
		name: string;
		peakMonth: string;
		grainCount: string;
		rows: PollenRow[];
	}

	const BIOMES: BiomeDataset[] = [
		{
			id: 'meadow',
			name: 'Coastal Meadow',
			peakMonth: 'May – June',
			grainCount: '1,420 gr/m³',
			rows: [
				{ month: 0, birch: 6, grass: 4, pine: 5, heather: 3 },
				{ month: 1, birch: 14, grass: 6, pine: 8, heather: 4 },
				{ month: 2, birch: 32, grass: 10, pine: 16, heather: 5 },
				{ month: 3, birch: 62, grass: 22, pine: 30, heather: 8 },
				{ month: 4, birch: 48, grass: 54, pine: 46, heather: 14 },
				{ month: 5, birch: 18, grass: 76, pine: 34, heather: 26 },
				{ month: 6, birch: 8, grass: 52, pine: 18, heather: 42 },
				{ month: 7, birch: 6, grass: 28, pine: 10, heather: 56 },
				{ month: 8, birch: 5, grass: 14, pine: 8, heather: 34 },
				{ month: 9, birch: 4, grass: 8, pine: 6, heather: 14 },
				{ month: 10, birch: 3, grass: 5, pine: 5, heather: 6 },
				{ month: 11, birch: 4, grass: 4, pine: 5, heather: 4 }
			]
		},
		{
			id: 'alpine',
			name: 'Alpine Timberline',
			peakMonth: 'June – July',
			grainCount: '980 gr/m³',
			rows: [
				{ month: 0, birch: 3, grass: 3, pine: 4, heather: 3 },
				{ month: 1, birch: 4, grass: 4, pine: 6, heather: 3 },
				{ month: 2, birch: 8, grass: 6, pine: 14, heather: 4 },
				{ month: 3, birch: 18, grass: 12, pine: 28, heather: 6 },
				{ month: 4, birch: 46, grass: 24, pine: 58, heather: 10 },
				{ month: 5, birch: 38, grass: 44, pine: 78, heather: 18 },
				{ month: 6, birch: 16, grass: 66, pine: 46, heather: 32 },
				{ month: 7, birch: 8, grass: 42, pine: 22, heather: 48 },
				{ month: 8, birch: 5, grass: 18, pine: 12, heather: 26 },
				{ month: 9, birch: 4, grass: 8, pine: 8, heather: 10 },
				{ month: 10, birch: 3, grass: 5, pine: 5, heather: 5 },
				{ month: 11, birch: 3, grass: 3, pine: 4, heather: 3 }
			]
		},
		{
			id: 'boreal',
			name: 'Boreal Marsh',
			peakMonth: 'July – August',
			grainCount: '1,160 gr/m³',
			rows: [
				{ month: 0, birch: 4, grass: 3, pine: 6, heather: 4 },
				{ month: 1, birch: 6, grass: 4, pine: 10, heather: 5 },
				{ month: 2, birch: 12, grass: 8, pine: 22, heather: 8 },
				{ month: 3, birch: 26, grass: 14, pine: 48, heather: 12 },
				{ month: 4, birch: 54, grass: 22, pine: 64, heather: 18 },
				{ month: 5, birch: 30, grass: 34, pine: 42, heather: 36 },
				{ month: 6, birch: 14, grass: 48, pine: 24, heather: 68 },
				{ month: 7, birch: 10, grass: 38, pine: 16, heather: 74 },
				{ month: 8, birch: 8, grass: 20, pine: 12, heather: 44 },
				{ month: 9, birch: 6, grass: 10, pine: 8, heather: 18 },
				{ month: 10, birch: 5, grass: 6, pine: 6, heather: 8 },
				{ month: 11, birch: 4, grass: 4, pine: 6, heather: 5 }
			]
		}
	];

	const KEYS: (keyof Omit<PollenRow, 'month'>)[] = ['birch', 'grass', 'pine', 'heather'];
	const LAYER_COLORS = [
		'oklch(52% 0.12 148)',
		'oklch(76% 0.14 88)',
		'oklch(42% 0.09 168)',
		'oklch(58% 0.1 42)'
	];

	const xScale = scaleLinear().domain([0, 11]).range([48, 732]);
	const yScale = scaleLinear().domain([-110, 110]).range([390, 70]);

	const stackGen = stack<PollenRow, keyof Omit<PollenRow, 'month'>>()
		.keys(KEYS)
		.offset(stackOffsetWiggle);

	const areaGen = area<[number, number]>()
		.x((_, i) => xScale(i))
		.y0((d) => yScale(d[0]))
		.y1((d) => yScale(d[1]))
		.curve(curveBasis);

	function computePaths(rows: PollenRow[]): string[] {
		const series = stackGen(rows);
		return series.map((layer) => areaGen(layer.map((pt) => [pt[0], pt[1]])) ?? '');
	}

	const INITIAL_PATHS = computePaths(BIOMES[0].rows);

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeBiome = $derived(BIOMES[activeIndex] ?? BIOMES[0]);

	function selectBiome(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const b = BIOMES[index];
		if (!svgEl || !b) return;

		const nextPaths = computePaths(b.rows);
		const layers = svgEl.querySelectorAll<SVGPathElement>('[data-stream-layer]');

		if (reducedMotion) {
			layers.forEach((el, idx) => {
				if (nextPaths[idx]) el.setAttribute('d', nextPaths[idx]);
			});
			return;
		}

		layers.forEach((el, idx) => {
			const targetPath = nextPaths[idx];
			if (!targetPath) return;
			gsap.to(el, {
				morphSVG: targetPath,
				duration: 0.95,
				delay: idx * 0.04,
				ease: 'power3.inOut'
			});
		});
	}

	const attachStreamSvg: Attachment<SVGSVGElement> = (node) => {
		svgEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const handleMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', handleMotionChange);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', handleMotionChange);
				svgEl = null;
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		gsap.ticker.lagSmoothing(0);

		const ctx = gsap.context(() => {
			const scan = node.querySelector<SVGLineElement>('[data-season-cursor]');
			if (scan) {
				gsap.fromTo(
					scan,
					{ attr: { x1: 60, x2: 60 } },
					{
						attr: { x1: 720, x2: 720 },
						duration: 5.5,
						ease: 'sine.inOut',
						yoyo: true,
						repeat: -1
					}
				);
			}

			const layers = node.querySelectorAll<SVGPathElement>('[data-stream-layer]');
			gsap.fromTo(
				layers,
				{ opacity: 0.4, scaleY: 0.92, transformOrigin: '50% 50%' },
				{ opacity: 0.92, scaleY: 1, duration: 1.1, stagger: 0.08, ease: 'power2.out' }
			);
		}, node);

		let disposed = false;
		const onVisibility = () => {
			if (disposed) return;
			if (document.hidden) {
				gsap.ticker.sleep();
			} else {
				gsap.ticker.wake();
			}
		};
		document.addEventListener('visibilitychange', onVisibility);

		return () => {
			disposed = true;
			document.removeEventListener('visibilitychange', onVisibility);
			mq.removeEventListener('change', handleMotionChange);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="pollen-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="spore-dot" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Pollen Atlas</span>
				<span class="brand-sub">PALYNOLOGY STREAMGRAPH ARCHIVE · UPPSALA</span>
			</div>
		</div>
		<div class="top-tags">
			<span class="tag">{activeBiome.peakMonth}</span>
			<span class="tag sage">{activeBiome.grainCount}</span>
		</div>
	</header>

	<main class="pollen-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">PHENOLOGY STREAM · PLATE 18</p>
				<h1>Seasonal pollen strata in fluid morph.</h1>
				<p class="hero-lead">
					Atmospheric spore traps record overlapping bloom waves across birch, meadow grass, pine,
					and late-summer heather. Switch Nordic biomes to morph the d3-shape wiggle streamgraph.
				</p>

				<div class="biome-controls" role="group" aria-label="Nordic biome datasets">
					{#each BIOMES as biome, i (biome.id)}
						<button
							type="button"
							class={['biome-btn', { active: i === activeIndex }]}
							onclick={() => selectBiome(i)}
						>
							{biome.name}
						</button>
					{/each}
				</div>

				<div class="legend-row">
					{#each KEYS as key, idx (key)}
						<span class="legend-item">
							<span class="swatch" style="background: {LAYER_COLORS[idx]}"></span>
							{key}
						</span>
					{/each}
				</div>
			</div>

			<div class="atlas-card">
				<div class="atlas-head">
					<span>BIOME // {activeBiome.name.toUpperCase()}</span>
					<span>JAN — DEC DENSITY</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachStreamSvg}
						viewBox="0 0 780 460"
						role="img"
						aria-label="Pollen Atlas D3-Shape botanical streamgraph morph"
					>
						<!-- Month gridlines -->
						{#each [0, 2, 4, 6, 8, 10] as m (m)}
							<line
								x1={xScale(m)}
								y1="52"
								x2={xScale(m)}
								y2="404"
								stroke="oklch(86% 0.015 105)"
								stroke-width="1"
							/>
						{/each}

						<!-- D3-Shape Streamgraph Ribbons -->
						{#each INITIAL_PATHS as pathD, idx (KEYS[idx])}
							<path
								data-stream-layer
								d={pathD}
								fill={LAYER_COLORS[idx]}
								opacity="0.9"
							/>
						{/each}

						<!-- Live Phenology Calendar Sweep Line -->
						<line
							data-season-cursor
							x1="60"
							y1="44"
							x2="60"
							y2="412"
							stroke="oklch(24% 0.03 150)"
							stroke-width="1.6"
							stroke-dasharray="5 4"
						/>

						<text x="48" y="436" class="atlas-label">JAN</text>
						<text x="172" y="436" class="atlas-label">MAR</text>
						<text x="296" y="436" class="atlas-label">MAY</text>
						<text x="422" y="436" class="atlas-label">JUL</text>
						<text x="548" y="436" class="atlas-label">SEP</text>
						<text x="676" y="436" class="atlas-label">NOV</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(95% 0.016 105);
		color: oklch(20% 0.025 150);
		font-family: 'Bricolage Grotesque Variable', sans-serif;
	}

	.pollen-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(95% 0.016 105);
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 20;
		height: 60px;
		contain: layout;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 clamp(16px, 3vw, 36px);
		background: oklch(95% 0.016 105 / 0.94);
		border-bottom: 1px solid oklch(82% 0.02 108);
		backdrop-filter: blur(8px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.spore-dot {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: oklch(52% 0.12 148);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.06;
	}

	.brand-name {
		font-family: 'Fraunces Variable', serif;
		font-weight: 600;
		font-size: 1.2rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(44% 0.03 145);
	}

	.top-tags {
		display: flex;
		gap: 8px;
	}

	.tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border-radius: 999px;
		border: 1px solid oklch(78% 0.02 110);
	}

	.tag.sage {
		border-color: oklch(52% 0.12 148);
		color: oklch(38% 0.1 148);
	}

	.pollen-shell {
		max-width: 1380px;
		margin: 0 auto;
		padding: clamp(24px, 4vw, 52px) clamp(16px, 3vw, 36px) 56px;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: clamp(24px, 3.5vw, 48px);
		align-items: start;
	}

	.hero-copy {
		contain: layout;
	}

	.eyebrow {
		margin: 0 0 12px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.14em;
		color: oklch(46% 0.11 148);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Fraunces Variable', serif;
		font-weight: 500;
		font-size: clamp(2.3rem, 4.7vw, 3.95rem);
		line-height: 1.04;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.62;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(36% 0.025 148);
	}

	.biome-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.biome-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid oklch(74% 0.03 130);
		background: oklch(98% 0.01 105);
		color: oklch(20% 0.025 150);
		font-family: 'Bricolage Grotesque Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.biome-btn.active {
		background: oklch(30% 0.07 152);
		border-color: oklch(30% 0.07 152);
		color: oklch(96% 0.014 105);
	}

	.legend-row {
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
		padding-top: 12px;
		border-top: 1px solid oklch(82% 0.02 110);
	}

	.legend-item {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		text-transform: uppercase;
	}

	.swatch {
		width: 10px;
		height: 10px;
		border-radius: 50%;
	}

	.atlas-card {
		border-radius: 18px;
		border: 1px solid oklch(80% 0.02 110);
		background: oklch(98% 0.01 105);
		padding: 16px;
	}

	.atlas-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		color: oklch(44% 0.03 145);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(86% 0.015 108);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 780 / 460;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.atlas-label {
		fill: oklch(44% 0.03 145);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 11px;
	}

	@media (min-width: 768px) {
		.brand-sub {
			display: block;
		}
	}

	@media (min-width: 1024px) {
		.hero-grid {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.biome-btn:hover:not(.active) {
			border-color: oklch(52% 0.12 148);
			background: oklch(92% 0.022 115);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.biome-btn {
			transition: none;
		}
	}
</style>
