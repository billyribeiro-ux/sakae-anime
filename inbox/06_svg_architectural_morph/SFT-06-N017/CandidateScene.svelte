<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface FoldPattern {
		id: string;
		name: string;
		kanji: string;
		vertices: string;
		paperGsm: string;
		mountainPath: string;
		valleyPath: string;
		facetFill: string;
	}

	const PATTERNS: FoldPattern[] = [
		{
			id: 'miura',
			name: 'Miura-ori Grid',
			kanji: 'ミウラ折り',
			vertices: '16 Flat-Fold',
			paperGsm: '72 gsm Kozo',
			mountainPath: 'M 110 150 L 240 120 L 380 150 L 530 120 L 530 390 L 380 420 L 240 390 L 110 420 Z',
			valleyPath: 'M 110 285 L 240 255 L 380 285 L 530 255 M 240 120 L 240 390 M 380 150 L 380 420',
			facetFill: 'M 240 120 L 380 150 L 380 285 L 240 255 Z'
		},
		{
			id: 'tsuru',
			name: 'Tsuru Base',
			kanji: '鶴の基本形',
			vertices: '12 Symmetric',
			paperGsm: '58 gsm Gampi',
			mountainPath: 'M 320 64 L 540 270 L 320 476 L 100 270 Z',
			valleyPath: 'M 100 270 L 540 270 M 320 64 L 320 476 M 210 167 L 430 373 M 430 167 L 210 373',
			facetFill: 'M 320 64 L 430 167 L 320 270 L 210 167 Z'
		},
		{
			id: 'kabuto',
			name: 'Kabuto Crest',
			kanji: '兜折り',
			vertices: '10 Ceremonial',
			paperGsm: '90 gsm Mitsumata',
			mountainPath: 'M 320 74 L 516 254 L 444 436 L 320 356 L 196 436 L 124 254 Z',
			valleyPath: 'M 320 74 L 320 356 M 124 254 L 516 254 M 196 436 L 320 254 L 444 436',
			facetFill: 'M 320 74 L 516 254 L 320 254 Z'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;
	let stylusTween: gsap.core.Tween | null = null;

	const activePattern = $derived(PATTERNS[activeIndex] ?? PATTERNS[0]);

	function startStylus(node: SVGSVGElement) {
		stylusTween?.kill();
		const dot = node.querySelector<SVGCircleElement>('[data-bone-stylus]');
		const ridge = node.querySelector<SVGPathElement>('[data-mountain]');
		if (!dot || !ridge || reducedMotion) return;
		stylusTween = gsap.to(dot, {
			duration: 5.2,
			repeat: -1,
			ease: 'none',
			motionPath: { path: ridge, align: ridge, alignOrigin: [0.5, 0.5] }
		});
	}

	function selectPattern(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const p = PATTERNS[index];
		if (!svgEl || !p) return;

		const mnt = svgEl.querySelector<SVGPathElement>('[data-mountain]');
		const val = svgEl.querySelector<SVGPathElement>('[data-valley]');
		const fac = svgEl.querySelector<SVGPathElement>('[data-facet]');

		if (reducedMotion) {
			mnt?.setAttribute('d', p.mountainPath);
			val?.setAttribute('d', p.valleyPath);
			fac?.setAttribute('d', p.facetFill);
			return;
		}

		stylusTween?.kill();
		const targetSvg = svgEl;
		const tl = gsap.timeline({
			defaults: { duration: 0.9, ease: 'power3.inOut' },
			onComplete: () => {
				if (targetSvg) startStylus(targetSvg);
			}
		});
		if (mnt) tl.to(mnt, { morphSVG: p.mountainPath }, 0);
		if (val) tl.to(val, { morphSVG: p.valleyPath }, 0.05);
		if (fac) tl.to(fac, { morphSVG: p.facetFill }, 0.04);
	}

	const attachOrigataSvg: Attachment<SVGSVGElement> = (node) => {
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
			const lines = node.querySelectorAll<SVGElement>('[data-origata-draw]');
			gsap.fromTo(
				lines,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.5, stagger: 0.08, ease: 'power2.out' }
			);
			startStylus(node);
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
			stylusTween?.kill();
			stylusTween = null;
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="origata-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="fold-seal" aria-hidden="true">折</span>
			<div class="brand-text">
				<span class="brand-name">Origata Studio</span>
				<span class="brand-sub">CEREMONIAL CREASE GEOMETRY · KANAZAWA</span>
			</div>
		</div>
		<div class="top-chips">
			<span class="chip">{activePattern.kanji}</span>
			<span class="chip indigo">{activePattern.paperGsm}</span>
		</div>
	</header>

	<main class="origata-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">CREASE FOLIO 17 · KAWASAKI THEOREM</p>
				<h1>Washi fold-lines in planar morph.</h1>
				<p class="hero-lead">
					Every flat-foldable origami form obeys strict alternating mountain and valley angles around
					each vertex. Switch crease patterns to morph the planar diagram and primary shadow facet.
				</p>

				<div class="fold-controls" role="group" aria-label="Origami crease patterns">
					{#each PATTERNS as pat, i (pat.id)}
						<button
							type="button"
							class={['fold-btn', { active: i === activeIndex }]}
							onclick={() => selectPattern(i)}
						>
							{pat.name}
						</button>
					{/each}
				</div>

				<dl class="paper-specs">
					<div class="paper-cell">
						<dt>Vertex Topology</dt>
						<dd>{activePattern.vertices}</dd>
					</div>
					<div class="paper-cell">
						<dt>Washi Fiber</dt>
						<dd>{activePattern.paperGsm}</dd>
					</div>
				</dl>
			</div>

			<div class="washi-folio">
				<div class="folio-head">
					<span>CREASE MAP // {activePattern.name.toUpperCase()}</span>
					<span>MOUNTAIN / VALLEY</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachOrigataSvg}
						viewBox="0 0 640 540"
						role="img"
						aria-label="Origata Studio origami crease pattern SVG morph"
					>
						<!-- Square washi sheet frame -->
						<rect
							data-origata-draw
							x="92"
							y="56"
							width="456"
							height="428"
							fill="oklch(96% 0.014 84)"
							stroke="oklch(76% 0.02 78)"
							stroke-width="1.4"
						/>

						<!-- Highlighted shadow facet -->
						<path
							data-facet
							d={PATTERNS[0].facetFill}
							fill="oklch(38% 0.08 250 / 0.14)"
							stroke="none"
						/>

						<!-- Valley folds (indigo dashed) -->
						<path
							data-valley
							data-origata-draw
							d={PATTERNS[0].valleyPath}
							fill="none"
							stroke="oklch(38% 0.08 250)"
							stroke-width="1.8"
							stroke-dasharray="7 5"
						/>

						<!-- Mountain folds (persimmon solid) -->
						<path
							data-mountain
							data-origata-draw
							d={PATTERNS[0].mountainPath}
							fill="none"
							stroke="oklch(58% 0.11 44)"
							stroke-width="2.4"
						/>

						<!-- Bone-folder stylus node -->
						<circle
							data-bone-stylus
							cx="110"
							cy="150"
							r="6"
							fill="oklch(38% 0.08 250)"
							stroke="oklch(96% 0.014 84)"
							stroke-width="2"
						/>

						<text x="92" y="512" class="folio-label">SOLID: MOUNTAIN (YAMA-ORI)</text>
						<text x="364" y="512" class="folio-label">DASH: VALLEY (TANI-ORI)</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(94% 0.018 84);
		color: oklch(20% 0.012 68);
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
	}

	.origata-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(94% 0.018 84);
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
		background: oklch(94% 0.018 84 / 0.94);
		border-bottom: 1px solid oklch(80% 0.02 78);
		backdrop-filter: blur(8px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.fold-seal {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border: 1.5px solid oklch(38% 0.08 250);
		color: oklch(38% 0.08 250);
		font-family: 'Newsreader Variable', serif;
		font-size: 0.9rem;
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.08;
	}

	.brand-name {
		font-family: 'Newsreader Variable', serif;
		font-weight: 600;
		font-size: 1.2rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(46% 0.018 72);
	}

	.top-chips {
		display: flex;
		gap: 8px;
	}

	.chip {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1px solid oklch(76% 0.02 78);
	}

	.chip.indigo {
		border-color: oklch(38% 0.08 250);
		color: oklch(34% 0.08 250);
	}

	.origata-shell {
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
		color: oklch(52% 0.1 44);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Newsreader Variable', serif;
		font-weight: 500;
		font-size: clamp(2.35rem, 4.8vw, 4rem);
		line-height: 1.04;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.62;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(36% 0.016 70);
	}

	.fold-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.fold-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1px solid oklch(74% 0.02 78);
		background: oklch(96% 0.014 84);
		color: oklch(20% 0.012 68);
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.fold-btn.active {
		background: oklch(38% 0.08 250);
		border-color: oklch(38% 0.08 250);
		color: oklch(96% 0.014 84);
	}

	.paper-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.paper-cell {
		padding: 14px;
		border: 1px solid oklch(80% 0.02 78);
		background: oklch(91% 0.02 82);
	}

	.paper-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(46% 0.018 72);
		margin-bottom: 6px;
	}

	.paper-cell dd {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 600;
	}

	.washi-folio {
		border: 1px solid oklch(78% 0.02 78);
		background: oklch(92% 0.018 82);
		padding: 16px;
	}

	.folio-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		color: oklch(44% 0.018 72);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(82% 0.02 78);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 640 / 540;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.folio-label {
		fill: oklch(44% 0.018 72);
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
		.fold-btn:hover:not(.active) {
			background: oklch(90% 0.022 82);
			border-color: oklch(38% 0.08 250);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.fold-btn {
			transition: none;
		}
	}
</style>
