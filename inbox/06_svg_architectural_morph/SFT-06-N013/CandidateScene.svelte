<script lang="ts">
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/600.css';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface ClassicalOrder {
		id: string;
		name: string;
		moduleRatio: string;
		pitch: string;
		quarry: string;
		pedimentPath: string;
		tympanumPath: string;
		entablatureY: number;
	}

	const ORDERS: ClassicalOrder[] = [
		{
			id: 'doric',
			name: 'Doric Order',
			moduleRatio: '1 : 5.5',
			pitch: '14.5° Raking',
			quarry: 'Travertino Romano',
			pedimentPath: 'M 94 176 L 390 76 L 686 176 Z',
			tympanumPath: 'M 142 164 L 390 92 L 638 164 Z',
			entablatureY: 176
		},
		{
			id: 'ionic',
			name: 'Ionic Order',
			moduleRatio: '1 : 8.5',
			pitch: '12.0° Attic',
			quarry: 'Marmo Pentelico',
			pedimentPath: 'M 106 164 L 390 88 L 674 164 Z',
			tympanumPath: 'M 158 154 L 390 104 L 622 154 Z',
			entablatureY: 164
		},
		{
			id: 'palladian',
			name: 'Palladian Portico',
			moduleRatio: '1 : 9.2',
			pitch: '18.5° Veneto',
			quarry: 'Pietra di Vicenza',
			pedimentPath: 'M 118 172 L 390 54 L 662 172 Z',
			tympanumPath: 'M 164 160 L 390 74 L 616 160 Z',
			entablatureY: 172
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeOrder = $derived(ORDERS[activeIndex] ?? ORDERS[0]);

	function selectOrder(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const o = ORDERS[index];
		if (!svgEl || !o) return;

		const ped = svgEl.querySelector<SVGPathElement>('[data-pediment]');
		const tymp = svgEl.querySelector<SVGPathElement>('[data-tympanum]');
		const entab = svgEl.querySelector<SVGRectElement>('[data-entablature]');

		if (reducedMotion) {
			ped?.setAttribute('d', o.pedimentPath);
			tymp?.setAttribute('d', o.tympanumPath);
			entab?.setAttribute('y', String(o.entablatureY));
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.inOut' } });
		if (ped) tl.to(ped, { morphSVG: o.pedimentPath }, 0);
		if (tymp) tl.to(tymp, { morphSVG: o.tympanumPath }, 0.04);
		if (entab) tl.to(entab, { attr: { y: o.entablatureY } }, 0.02);
	}

	const attachColonnadeSvg: Attachment<SVGSVGElement> = (node) => {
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
			const lines = node.querySelectorAll<SVGElement>('[data-marmo-draw]');
			gsap.fromTo(
				lines,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.5, stagger: 0.05, ease: 'power2.out' }
			);

			const plumb = node.querySelector<SVGCircleElement>('[data-cornice-node]');
			const ped = node.querySelector<SVGPathElement>('[data-pediment]');
			if (plumb && ped) {
				gsap.to(plumb, {
					duration: 4.8,
					repeat: -1,
					ease: 'none',
					motionPath: { path: ped, align: ped, alignOrigin: [0.5, 0.5] }
				});
			}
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

<div class="marmo-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="column-mark" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Atrio Marmo</span>
				<span class="brand-sub">PROPORZIONI DI COLONNATO · VICENZA</span>
			</div>
		</div>
		<div class="top-tags">
			<span class="tag">{activeOrder.moduleRatio}</span>
			<span class="tag bronze">{activeOrder.pitch}</span>
		</div>
	</header>

	<main class="marmo-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">ELEVATION PLATE 13 · TETRASTYLE PORTICO</p>
				<h1>Colonnade orders in stone elevation.</h1>
				<p class="hero-lead">
					Classical portico proportions scale every cornice, shaft diameter, and pediment slope from
					a single base module. Switch between three historic orders to morph the tympanum pitch and
					entablature line.
				</p>

				<div class="order-controls" role="group" aria-label="Classical architectural orders">
					{#each ORDERS as ord, i (ord.id)}
						<button
							type="button"
							class={['order-btn', { active: i === activeIndex }]}
							onclick={() => selectOrder(i)}
						>
							{ord.name}
						</button>
					{/each}
				</div>

				<dl class="stone-specs">
					<div class="stone-cell">
						<dt>Column Ratio</dt>
						<dd>{activeOrder.moduleRatio}</dd>
					</div>
					<div class="stone-cell">
						<dt>Quarry Stone</dt>
						<dd>{activeOrder.quarry}</dd>
					</div>
				</dl>
			</div>

			<div class="elevation-card">
				<div class="card-top">
					<span>TAVOLA 13 · {activeOrder.name.toUpperCase()}</span>
					<span>ELEVATION 1:100</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachColonnadeSvg}
						viewBox="0 0 780 500"
						role="img"
						aria-label="Atrio Marmo classical colonnade elevation blueprint"
					>
						<!-- Stylobate stepped plinth -->
						<rect data-marmo-draw x="84" y="424" width="612" height="18" fill="oklch(88% 0.018 78)" stroke="oklch(22% 0.02 62)" stroke-width="1.6" />
						<rect data-marmo-draw x="104" y="406" width="572" height="18" fill="oklch(90% 0.016 80)" stroke="oklch(22% 0.02 62)" stroke-width="1.6" />

						<!-- Four Fluted Classical Columns -->
						{#each [152, 294, 436, 578] as colX (colX)}
							<g>
								<rect
									data-marmo-draw
									x={colX}
									y="214"
									width="50"
									height="192"
									fill="oklch(96% 0.012 82)"
									stroke="oklch(22% 0.02 62)"
									stroke-width="1.6"
								/>
								<line data-marmo-draw x1={colX + 12} y1="220" x2={colX + 12} y2="400" stroke="oklch(54% 0.03 64)" stroke-width="1" />
								<line data-marmo-draw x1={colX + 25} y1="220" x2={colX + 25} y2="400" stroke="oklch(54% 0.03 64)" stroke-width="1" />
								<line data-marmo-draw x1={colX + 38} y1="220" x2={colX + 38} y2="400" stroke="oklch(54% 0.03 64)" stroke-width="1" />
								<rect
									data-marmo-draw
									x={colX - 8}
									y="202"
									width="66"
									height="12"
									fill="oklch(89% 0.018 78)"
									stroke="oklch(22% 0.02 62)"
									stroke-width="1.4"
								/>
							</g>
						{/each}

						<!-- Entablature frieze -->
						<rect
							data-entablature
							data-marmo-draw
							x="116"
							y={ORDERS[0].entablatureY}
							width="548"
							height="26"
							fill="oklch(91% 0.016 80)"
							stroke="oklch(22% 0.02 62)"
							stroke-width="1.8"
						/>

						<!-- Morphable Pediment & Tympanum -->
						<path
							data-pediment
							data-marmo-draw
							d={ORDERS[0].pedimentPath}
							fill="oklch(92% 0.016 80)"
							stroke="oklch(22% 0.02 62)"
							stroke-width="2.2"
						/>
						<path
							data-tympanum
							data-marmo-draw
							d={ORDERS[0].tympanumPath}
							fill="oklch(96% 0.012 82)"
							stroke="oklch(56% 0.12 58)"
							stroke-width="1.5"
						/>

						<!-- Orbiting cornice proportion marker -->
						<circle
							data-cornice-node
							cx="94"
							cy="176"
							r="6"
							fill="oklch(56% 0.12 58)"
							stroke="oklch(96% 0.012 82)"
							stroke-width="2"
						/>

						<text x="104" y="472" class="marmo-label">STYLOBATE DATUM ±0.00</text>
						<text x="530" y="472" class="marmo-label">INTERCOLUMNIATION 2.25D</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(95% 0.014 82);
		color: oklch(22% 0.02 62);
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
	}

	.marmo-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(95% 0.014 82);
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
		background: oklch(95% 0.014 82 / 0.94);
		border-bottom: 1px solid oklch(80% 0.02 76);
		backdrop-filter: blur(8px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.column-mark {
		width: 12px;
		height: 20px;
		border-left: 2px solid oklch(56% 0.12 58);
		border-right: 2px solid oklch(56% 0.12 58);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.08;
	}

	.brand-name {
		font-family: 'Cormorant Garamond', serif;
		font-weight: 600;
		font-size: 1.3rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(46% 0.02 64);
	}

	.top-tags {
		display: flex;
		gap: 8px;
	}

	.tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1px solid oklch(76% 0.02 74);
	}

	.tag.bronze {
		border-color: oklch(56% 0.12 58);
		color: oklch(46% 0.11 56);
	}

	.marmo-shell {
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
		color: oklch(52% 0.11 58);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Cormorant Garamond', serif;
		font-weight: 600;
		font-size: clamp(2.45rem, 5vw, 4.25rem);
		line-height: 1.02;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.62;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(38% 0.02 62);
	}

	.order-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.order-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1px solid oklch(74% 0.02 74);
		background: oklch(97% 0.01 82);
		color: oklch(24% 0.02 62);
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
		font-size: 0.86rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.order-btn.active {
		background: oklch(24% 0.02 62);
		border-color: oklch(24% 0.02 62);
		color: oklch(96% 0.012 82);
	}

	.stone-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.stone-cell {
		padding: 14px;
		background: oklch(92% 0.016 80);
		border: 1px solid oklch(82% 0.018 76);
	}

	.stone-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(46% 0.02 64);
		margin-bottom: 6px;
	}

	.stone-cell dd {
		margin: 0;
		font-family: 'Cormorant Garamond', serif;
		font-size: 1.25rem;
		font-weight: 600;
	}

	.elevation-card {
		background: oklch(92% 0.016 80);
		border: 1px solid oklch(78% 0.02 74);
		padding: 16px;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(44% 0.02 64);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(80% 0.02 76);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 780 / 500;
		overflow: hidden;
		background: oklch(96% 0.012 82);
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.marmo-label {
		fill: oklch(44% 0.02 64);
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
		.order-btn:hover:not(.active) {
			border-color: oklch(56% 0.12 58);
			background: oklch(93% 0.016 80);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.order-btn {
			transition: none;
		}
	}
</style>
