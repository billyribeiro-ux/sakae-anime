<script lang="ts">
	import '@fontsource-variable/rethink-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface TypeMaster {
		id: string;
		name: string;
		weight: string;
		stem: string;
		glyphPath: string;
		counterPath: string;
		handleLines: string;
	}

	const MASTERS: TypeMaster[] = [
		{
			id: 'hairline',
			name: '200 Condensed',
			weight: 'wght 200 · wdth 75',
			stem: '18 UPM',
			glyphPath:
				'M 230 144 C 230 88 490 88 490 156 L 490 434 L 468 434 L 468 386 C 430 436 226 446 226 352 C 226 266 368 250 468 248 L 468 164 C 468 112 254 110 254 152 Z',
			counterPath:
				'M 468 268 C 378 270 250 282 250 350 C 250 416 420 412 468 360 Z',
			handleLines: 'M 230 88 L 490 88 M 226 266 L 226 446 M 368 250 L 468 250'
		},
		{
			id: 'regular',
			name: '500 Grotesque',
			weight: 'wght 500 · wdth 100',
			stem: '62 UPM',
			glyphPath:
				'M 186 154 C 194 74 528 72 528 178 L 528 434 L 462 434 L 462 392 C 414 446 174 454 174 348 C 174 252 346 232 462 230 L 462 184 C 462 126 260 124 252 174 Z',
			counterPath:
				'M 462 276 C 364 280 242 292 242 346 C 242 398 394 402 462 348 Z',
			handleLines: 'M 194 74 L 528 74 M 174 252 L 174 454 M 346 232 L 462 232'
		},
		{
			id: 'black',
			name: '900 Display',
			weight: 'wght 900 · wdth 115',
			stem: '124 UPM',
			glyphPath:
				'M 142 176 C 154 60 568 58 568 196 L 568 434 L 444 434 L 444 398 C 392 454 134 458 134 344 C 134 240 310 218 444 214 L 444 198 C 444 148 272 146 264 194 Z',
			counterPath:
				'M 444 294 C 362 298 258 308 258 344 C 258 378 378 380 444 338 Z',
			handleLines: 'M 154 60 L 568 60 M 134 240 L 134 458 M 310 218 L 444 218'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeMaster = $derived(MASTERS[activeIndex] ?? MASTERS[0]);

	function selectMaster(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const m = MASTERS[index];
		if (!svgEl || !m) return;

		const glyph = svgEl.querySelector<SVGPathElement>('[data-glyph-outer]');
		const counter = svgEl.querySelector<SVGPathElement>('[data-glyph-counter]');
		const handles = svgEl.querySelector<SVGPathElement>('[data-bezier-handles]');

		if (reducedMotion) {
			glyph?.setAttribute('d', m.glyphPath);
			counter?.setAttribute('d', m.counterPath);
			handles?.setAttribute('d', m.handleLines);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.85, ease: 'power3.inOut' } });
		if (glyph) tl.to(glyph, { morphSVG: m.glyphPath }, 0);
		if (counter) tl.to(counter, { morphSVG: m.counterPath }, 0.03);
		if (handles) tl.to(handles, { morphSVG: m.handleLines }, 0.05);
	}

	const attachTypeSvg: Attachment<SVGSVGElement> = (node) => {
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
			const rules = node.querySelectorAll<SVGElement>('[data-type-draw]');
			gsap.fromTo(
				rules,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.3, stagger: 0.06, ease: 'power2.out' }
			);

			const penNode = node.querySelector<SVGCircleElement>('[data-pen-node]');
			const glyph = node.querySelector<SVGPathElement>('[data-glyph-outer]');
			if (penNode && glyph) {
				gsap.to(penNode, {
					duration: 5.0,
					repeat: -1,
					ease: 'none',
					motionPath: { path: glyph, align: glyph, alignOrigin: [0.5, 0.5] }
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

<div class="foundry-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="node-diamond" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Kurve Foundry</span>
				<span class="brand-sub">VARIABLE BEZIER TYPE ENGINEERING · ZÜRICH</span>
			</div>
		</div>
		<div class="top-meta">
			<span class="meta-chip">{activeMaster.stem}</span>
			<span class="meta-chip red">{activeMaster.weight}</span>
		</div>
	</header>

	<main class="foundry-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">GLYPH MASTER PROOF · NO. 12</p>
				<h1>Cubic Bezier stems in live interpolation.</h1>
				<p class="hero-lead">
					Variable typefaces require point-compatible outlines across every weight and width axis.
					Switch between three master drawings to morph the glyph contour, inner counter, and
					tangent handles.
				</p>

				<div class="master-controls" role="group" aria-label="Variable font masters">
					{#each MASTERS as m, i (m.id)}
						<button
							type="button"
							class={['master-btn', { active: i === activeIndex }]}
							onclick={() => selectMaster(i)}
						>
							{m.name}
						</button>
					{/each}
				</div>

				<div class="metric-list">
					<div class="metric-row">
						<span>Axis Coordinates</span>
						<strong>{activeMaster.weight}</strong>
					</div>
					<div class="metric-row">
						<span>Vertical Stem</span>
						<strong>{activeMaster.stem}</strong>
					</div>
				</div>
			</div>

			<div class="proof-card">
				<div class="proof-head">
					<span>GLYPH U+0061 // {activeMaster.name.toUpperCase()}</span>
					<span>1000 UPM EM-SQUARE</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachTypeSvg}
						viewBox="0 0 720 540"
						role="img"
						aria-label="Kurve Foundry typographic Bezier handle morph specimen"
					>
						<!-- Typographic metric guidelines -->
						<line data-type-draw x1="48" y1="88" x2="672" y2="88" stroke="oklch(76% 0.01 88)" stroke-width="1" stroke-dasharray="5 5" />
						<line data-type-draw x1="48" y1="248" x2="672" y2="248" stroke="oklch(80% 0.01 88)" stroke-width="1" />
						<line data-type-draw x1="48" y1="434" x2="672" y2="434" stroke="oklch(16% 0.008 260)" stroke-width="1.5" />

						<!-- Morphable glyph outer contour -->
						<path
							data-glyph-outer
							data-type-draw
							d={MASTERS[0].glyphPath}
							fill="oklch(16% 0.008 260 / 0.1)"
							stroke="oklch(16% 0.008 260)"
							stroke-width="2.4"
						/>

						<!-- Morphable inner counter -->
						<path
							data-glyph-counter
							data-type-draw
							d={MASTERS[0].counterPath}
							fill="oklch(96% 0.01 88)"
							stroke="oklch(16% 0.008 260)"
							stroke-width="2"
						/>

						<!-- Bezier tangent handle struts -->
						<path
							data-bezier-handles
							d={MASTERS[0].handleLines}
							fill="none"
							stroke="oklch(55% 0.21 26)"
							stroke-width="1.6"
							stroke-dasharray="4 4"
						/>

						<!-- Live tracing pen node -->
						<circle
							data-pen-node
							cx="230"
							cy="144"
							r="7"
							fill="oklch(55% 0.21 26)"
							stroke="oklch(98% 0.004 88)"
							stroke-width="2"
						/>

						<text x="52" y="76" class="type-label">X-HEIGHT 540</text>
						<text x="52" y="458" class="type-label">BASELINE 0</text>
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

	.foundry-root {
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

	.node-diamond {
		width: 12px;
		height: 12px;
		transform: rotate(45deg);
		border: 2px solid oklch(55% 0.21 26);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.05;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.05rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: oklch(42% 0.01 260);
	}

	.top-meta {
		display: flex;
		gap: 8px;
	}

	.meta-chip {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1.5px solid oklch(16% 0.008 260);
	}

	.meta-chip.red {
		background: oklch(55% 0.21 26);
		border-color: oklch(55% 0.21 26);
		color: oklch(98% 0.004 88);
	}

	.foundry-shell {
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
		font-size: clamp(2.2rem, 4.6vw, 3.9rem);
		line-height: 0.98;
		letter-spacing: -0.03em;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.58;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(34% 0.01 260);
	}

	.master-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.master-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1.5px solid oklch(16% 0.008 260);
		background: oklch(98% 0.005 88);
		color: oklch(16% 0.008 260);
		font-family: 'Rethink Sans Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 0.2s ease, color 0.2s ease;
	}

	.master-btn.active {
		background: oklch(16% 0.008 260);
		color: oklch(98% 0.005 88);
	}

	.metric-list {
		border-top: 2px solid oklch(16% 0.008 260);
	}

	.metric-row {
		display: flex;
		justify-content: space-between;
		padding: 12px 0;
		border-bottom: 1px solid oklch(80% 0.01 88);
	}

	.metric-row span {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		text-transform: uppercase;
		color: oklch(44% 0.01 260);
	}

	.proof-card {
		border: 2px solid oklch(16% 0.008 260);
		background: oklch(98% 0.005 88);
		padding: 16px;
	}

	.proof-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1.5px solid oklch(16% 0.008 260);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 720 / 540;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.type-label {
		fill: oklch(42% 0.01 260);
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
		.master-btn:hover:not(.active) {
			background: oklch(91% 0.014 88);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.master-btn {
			transition: none;
		}
	}
</style>
