<script lang="ts">
	import '@fontsource-variable/rethink-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface GridCanon {
		id: string;
		name: string;
		ratio: string;
		columns: string;
		margins: string;
		year: string;
		textAreaPath: string;
		accentBlockPath: string;
		harmonicCurve: string;
		diagA: string;
		diagB: string;
	}

	const CANONS: GridCanon[] = [
		{
			id: 'villard',
			name: 'Villard 9-Part',
			ratio: '2 : 3',
			columns: '9 × 9 Divisions',
			margins: '1 : 2 : 3 : 4',
			year: '1235',
			textAreaPath: 'M 150 96 L 560 96 L 560 442 L 150 442 Z',
			accentBlockPath: 'M 150 96 L 355 96 L 355 268 L 150 268 Z',
			harmonicCurve: 'M 80 520 C 160 320 340 160 660 80',
			diagA: 'M 80 520 L 660 60',
			diagB: 'M 80 60 L 660 520'
		},
		{
			id: 'din-a',
			name: 'DIN ISO √2',
			ratio: '1 : 1.414',
			columns: '6 Columns · 12pt',
			margins: '18mm Uniform',
			year: '1922',
			textAreaPath: 'M 124 84 L 616 84 L 616 488 L 124 488 Z',
			accentBlockPath: 'M 372 84 L 616 84 L 616 306 L 372 306 Z',
			harmonicCurve: 'M 124 488 C 240 440 420 260 616 84',
			diagA: 'M 124 488 L 616 84',
			diagB: 'M 124 84 L 372 488'
		},
		{
			id: 'golden',
			name: 'Golden Section φ',
			ratio: '1 : 1.618',
			columns: '5 + 3 Asymmetric',
			margins: '21 / 34 / 55 pt',
			year: '1957',
			textAreaPath: 'M 186 108 L 594 108 L 594 456 L 186 456 Z',
			accentBlockPath: 'M 186 248 L 438 248 L 438 456 L 186 456 Z',
			harmonicCurve: 'M 186 456 C 186 240 360 108 594 108',
			diagA: 'M 80 520 L 594 108',
			diagB: 'M 186 108 L 660 520'
		},
		{
			id: 'zurich',
			name: 'Zurich 12-Mod',
			ratio: '3 : 4',
			columns: '12 × 4 Modular',
			margins: '12mm Swiss',
			year: '1961',
			textAreaPath: 'M 106 78 L 634 78 L 634 494 L 106 494 Z',
			accentBlockPath: 'M 106 78 L 634 78 L 634 214 L 106 214 Z',
			harmonicCurve: 'M 106 494 C 280 494 460 78 634 78',
			diagA: 'M 106 494 L 634 78',
			diagB: 'M 106 214 L 634 494'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeCanon = $derived(CANONS[activeIndex] ?? CANONS[0]);

	function selectCanon(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const c = CANONS[index];
		if (!svgEl || !c) return;

		const textPoly = svgEl.querySelector<SVGPathElement>('[data-text-area]');
		const accentPoly = svgEl.querySelector<SVGPathElement>('[data-accent-block]');
		const curve = svgEl.querySelector<SVGPathElement>('[data-harmonic-curve]');
		const diagA = svgEl.querySelector<SVGPathElement>('[data-diag-a]');
		const diagB = svgEl.querySelector<SVGPathElement>('[data-diag-b]');

		if (reducedMotion) {
			textPoly?.setAttribute('d', c.textAreaPath);
			accentPoly?.setAttribute('d', c.accentBlockPath);
			curve?.setAttribute('d', c.harmonicCurve);
			diagA?.setAttribute('d', c.diagA);
			diagB?.setAttribute('d', c.diagB);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.85, ease: 'power3.inOut' } });
		if (textPoly) tl.to(textPoly, { morphSVG: c.textAreaPath }, 0);
		if (accentPoly) tl.to(accentPoly, { morphSVG: c.accentBlockPath }, 0.04);
		if (curve) tl.to(curve, { morphSVG: c.harmonicCurve }, 0.05);
		if (diagA) tl.to(diagA, { morphSVG: c.diagA }, 0);
		if (diagB) tl.to(diagB, { morphSVG: c.diagB }, 0);
	}

	const attachSwissGrid: Attachment<SVGSVGElement> = (node) => {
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
			const rules = node.querySelectorAll<SVGElement>('[data-swiss-draw]');
			gsap.fromTo(
				rules,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.25, stagger: 0.06, ease: 'power2.out' }
			);

			const marker = node.querySelector<SVGGElement>('[data-reg-marker]');
			const curve = node.querySelector<SVGPathElement>('[data-harmonic-curve]');
			if (marker && curve) {
				gsap.to(marker, {
					duration: 3.4,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut',
					motionPath: { path: curve, align: curve, alignOrigin: [0.5, 0.5] }
				});
			}

			const caliper = node.querySelector<SVGLineElement>('[data-caliper-line]');
			if (caliper) {
				gsap.fromTo(
					caliper,
					{ attr: { y1: 78, y2: 78 } },
					{
						attr: { y1: 494, y2: 494 },
						duration: 4.2,
						ease: 'sine.inOut',
						yoyo: true,
						repeat: -1
					}
				);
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

<div class="swiss-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="swiss-square" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Satzwerk Basel</span>
				<span class="brand-sub">TYPOGRAFISCHE RASTERSYSTEME · SCHWEIZ</span>
			</div>
		</div>
		<div class="header-meta">
			<span class="meta-tag">{activeCanon.ratio}</span>
			<span class="meta-tag red">CANON {activeCanon.year}</span>
		</div>
	</header>

	<main class="editorial-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">MODULAR PROPORTION SPECIMEN · 02</p>
				<h1>Grid canons in live geometric morph.</h1>
				<p class="hero-lead">
					From medieval Villard page divisions to 1961 Zurich modular columns, typographic order is
					governed by diagonal intersections. Toggle each system to morph the active print area and
					harmonic proportion arc.
				</p>

				<div class="canon-controls" role="group" aria-label="Editorial grid canons">
					{#each CANONS as canon, i (canon.id)}
						<button
							type="button"
							class={['canon-btn', { active: i === activeIndex }]}
							onclick={() => selectCanon(i)}
						>
							<span class="idx">0{i + 1}</span>
							<span>{canon.name}</span>
						</button>
					{/each}
				</div>

				<div class="spec-table">
					<div class="spec-row">
						<span>Proportion Ratio</span>
						<strong>{activeCanon.ratio}</strong>
					</div>
					<div class="spec-row">
						<span>Subdivision</span>
						<strong>{activeCanon.columns}</strong>
					</div>
					<div class="spec-row">
						<span>Margin Progression</span>
						<strong>{activeCanon.margins}</strong>
					</div>
				</div>
			</div>

			<div class="drafting-sheet">
				<div class="sheet-bar">
					<span>SHEET A · {activeCanon.name.toUpperCase()}</span>
					<span>SCALE 1:2 · BASEL</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachSwissGrid}
						viewBox="0 0 740 560"
						role="img"
						aria-label="Satzwerk Basel modular editorial grid proportion morph diagram"
					>
						<!-- Outer folio border -->
						<rect
							data-swiss-draw
							x="80"
							y="60"
							width="580"
							height="460"
							fill="oklch(98% 0.005 88)"
							stroke="oklch(16% 0.008 260)"
							stroke-width="2"
						/>

						<!-- Subtle 12-column hairline matrix -->
						{#each [128, 176, 224, 272, 320, 368, 416, 464, 512, 560, 608] as xPos (xPos)}
							<line
								x1={xPos}
								y1="60"
								x2={xPos}
								y2="520"
								stroke="oklch(84% 0.008 88)"
								stroke-width="0.8"
							/>
						{/each}

						<!-- Construction diagonals -->
						<path
							data-diag-a
							data-swiss-draw
							d={CANONS[0].diagA}
							fill="none"
							stroke="oklch(55% 0.21 26 / 0.45)"
							stroke-width="1.2"
							stroke-dasharray="6 5"
						/>
						<path
							data-diag-b
							data-swiss-draw
							d={CANONS[0].diagB}
							fill="none"
							stroke="oklch(16% 0.008 260 / 0.35)"
							stroke-width="1.2"
							stroke-dasharray="6 5"
						/>

						<!-- Active morphable text area -->
						<path
							data-text-area
							data-swiss-draw
							d={CANONS[0].textAreaPath}
							fill="oklch(16% 0.008 260 / 0.06)"
							stroke="oklch(16% 0.008 260)"
							stroke-width="2"
						/>

						<!-- Primary vermilion editorial block -->
						<path
							data-accent-block
							d={CANONS[0].accentBlockPath}
							fill="oklch(55% 0.21 26 / 0.16)"
							stroke="oklch(55% 0.21 26)"
							stroke-width="2"
						/>

						<!-- Harmonic curve -->
						<path
							data-harmonic-curve
							data-swiss-draw
							d={CANONS[0].harmonicCurve}
							fill="none"
							stroke="oklch(55% 0.21 26)"
							stroke-width="2.2"
						/>

						<!-- Moving caliper scan line -->
						<line
							data-caliper-line
							x1="60"
							y1="78"
							x2="680"
							y2="78"
							stroke="oklch(16% 0.008 260 / 0.35)"
							stroke-width="1"
						/>

						<!-- Registration crosshair riding the harmonic curve -->
						<g data-reg-marker>
							<circle cx="80" cy="520" r="10" fill="none" stroke="oklch(55% 0.21 26)" stroke-width="1.8" />
							<circle cx="80" cy="520" r="3" fill="oklch(55% 0.21 26)" />
						</g>

						<text x="80" y="44" class="sheet-label">FOLIO 210 × 297 MM</text>
						<text x="530" y="544" class="sheet-label">SATZWERK BASEL</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(96% 0.01 88);
		color: oklch(16% 0.008 260);
		font-family: 'Rethink Sans Variable', sans-serif;
	}

	.swiss-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(96% 0.01 88);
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
		background: oklch(96% 0.01 88 / 0.95);
		border-bottom: 2px solid oklch(16% 0.008 260);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.swiss-square {
		width: 14px;
		height: 14px;
		background: oklch(55% 0.21 26);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.05;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.05rem;
		letter-spacing: -0.02em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		color: oklch(42% 0.01 260);
	}

	.header-meta {
		display: flex;
		gap: 8px;
	}

	.meta-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		padding: 5px 10px;
		border: 1.5px solid oklch(16% 0.008 260);
	}

	.meta-tag.red {
		background: oklch(55% 0.21 26);
		border-color: oklch(55% 0.21 26);
		color: oklch(98% 0.004 90);
	}

	.editorial-shell {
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
		font-size: 0.74rem;
		letter-spacing: 0.14em;
		color: oklch(55% 0.21 26);
	}

	h1 {
		margin: 0 0 16px;
		font-weight: 700;
		font-size: clamp(2.25rem, 4.6vw, 4rem);
		line-height: 0.98;
		letter-spacing: -0.03em;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 1rem;
		line-height: 1.58;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(34% 0.01 260);
	}

	.canon-controls {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
		margin-bottom: 24px;
	}

	.canon-btn {
		min-height: 48px;
		min-width: 44px;
		padding: 10px 14px;
		display: flex;
		align-items: center;
		gap: 10px;
		border: 1.5px solid oklch(16% 0.008 260);
		background: oklch(98% 0.005 88);
		color: oklch(16% 0.008 260);
		font-family: 'Rethink Sans Variable', sans-serif;
		font-size: 0.9rem;
		font-weight: 600;
		cursor: pointer;
		text-align: left;
		transition: background-color 0.2s ease, color 0.2s ease;
	}

	.canon-btn .idx {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: oklch(55% 0.21 26);
	}

	.canon-btn.active {
		background: oklch(16% 0.008 260);
		color: oklch(98% 0.005 88);
	}

	.canon-btn.active .idx {
		color: oklch(72% 0.19 28);
	}

	.spec-table {
		border-top: 2px solid oklch(16% 0.008 260);
	}

	.spec-row {
		display: flex;
		justify-content: space-between;
		padding: 12px 0;
		border-bottom: 1px solid oklch(80% 0.01 88);
		font-size: 0.92rem;
	}

	.spec-row span {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		text-transform: uppercase;
		color: oklch(44% 0.01 260);
	}

	.drafting-sheet {
		border: 2px solid oklch(16% 0.008 260);
		background: oklch(94% 0.012 88);
		padding: 16px;
	}

	.sheet-bar {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1.5px solid oklch(16% 0.008 260);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 740 / 560;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.sheet-label {
		fill: oklch(34% 0.01 260);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 11px;
		letter-spacing: 0.08em;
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
		.canon-btn:hover:not(.active) {
			background: oklch(91% 0.015 88);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.canon-btn {
			transition: none;
		}
	}
</style>
