<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/syne';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface DichroicState {
		id: string;
		name: string;
		wavelength: string;
		coating: string;
		facetA: string;
		facetB: string;
		splinePath: string;
	}

	const STATES: DichroicState[] = [
		{
			id: 'octa',
			name: 'Octahedral Cut',
			wavelength: '440 – 660 nm',
			coating: 'TiO₂ / SiO₂ 18-Layer',
			facetA: 'M 370 74 L 560 218 L 486 432 L 254 432 L 180 218 Z',
			facetB: 'M 370 116 L 518 242 L 370 402 L 222 242 Z',
			splinePath: 'M 110 340 C 240 120 500 120 630 340'
		},
		{
			id: 'calcite',
			name: 'Calcite Rhomb',
			wavelength: '485 – 610 nm',
			coating: 'Birefringent Spar',
			facetA: 'M 250 96 L 584 96 L 490 424 L 156 424 Z',
			facetB: 'M 294 140 L 530 140 L 446 380 L 210 380 Z',
			splinePath: 'M 110 210 C 260 390 480 130 630 310'
		},
		{
			id: 'ribbon',
			name: 'Hyperbolic Ribbon',
			wavelength: '410 – 690 nm',
			coating: 'Iridescent Polymer',
			facetA:
				'M 160 180 C 280 64 460 64 580 180 C 618 270 540 420 370 434 C 200 420 122 270 160 180 Z',
			facetB:
				'M 218 228 C 306 132 434 132 522 228 C 538 300 468 380 370 388 C 272 380 202 300 218 228 Z',
			splinePath: 'M 110 260 C 220 90 520 430 630 260'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeState = $derived(STATES[activeIndex] ?? STATES[0]);

	function selectState(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const s = STATES[index];
		if (!svgEl || !s) return;

		const fA = svgEl.querySelector<SVGPathElement>('[data-facet-a]');
		const fB = svgEl.querySelector<SVGPathElement>('[data-facet-b]');
		const spl = svgEl.querySelector<SVGPathElement>('[data-prism-spline]');

		if (reducedMotion) {
			fA?.setAttribute('d', s.facetA);
			fB?.setAttribute('d', s.facetB);
			spl?.setAttribute('d', s.splinePath);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.95, ease: 'power3.inOut' } });
		if (fA) tl.to(fA, { morphSVG: s.facetA }, 0);
		if (fB) tl.to(fB, { morphSVG: s.facetB }, 0.05);
		if (spl) tl.to(spl, { morphSVG: s.splinePath }, 0.08);
	}

	const attachPrismSvg: Attachment<SVGSVGElement> = (node) => {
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
			const draws = node.querySelectorAll<SVGElement>('[data-prism-draw]');
			gsap.fromTo(
				draws,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.4, stagger: 0.08, ease: 'power2.out' }
			);

			const bead = node.querySelector<SVGCircleElement>('[data-spectral-bead]');
			const spline = node.querySelector<SVGPathElement>('[data-prism-spline]');
			if (bead && spline) {
				gsap.to(bead, {
					duration: 3.2,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut',
					motionPath: { path: spline, align: spline, alignOrigin: [0.5, 0.5] }
				});
			}

			const innerFacet = node.querySelector<SVGPathElement>('[data-facet-b]');
			if (innerFacet) {
				gsap.to(innerFacet, {
					rotation: 6,
					transformOrigin: '370px 256px',
					duration: 3.4,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1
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

<div class="prism-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="prism-gem" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Prisma Werk</span>
				<span class="brand-sub">DICHROIC OPTICS PAVILION · WIEN</span>
			</div>
		</div>
		<div class="top-tags">
			<span class="tag">{activeState.wavelength}</span>
			<span class="tag irid">{activeState.coating}</span>
		</div>
	</header>

	<main class="prism-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">OPTICAL INSTALLATION · NO. 10</p>
				<h1>Dichroic glass facets in spectral morph.</h1>
				<p class="hero-lead">
					Vapor-deposited metal oxide layers transmit one chromatic band while reflecting its
					complement. Morph the suspended facet geometry to trace how incident splines bend through
					each optical cut.
				</p>

				<div class="facet-controls" role="group" aria-label="Dichroic facet shapes">
					{#each STATES as st, i (st.id)}
						<button
							type="button"
							class={['prism-btn', { active: i === activeIndex }]}
							onclick={() => selectState(i)}
						>
							{st.name}
						</button>
					{/each}
				</div>

				<dl class="optic-specs">
					<div class="spec-tile">
						<dt>Passband</dt>
						<dd>{activeState.wavelength}</dd>
					</div>
					<div class="spec-tile">
						<dt>Thin-Film Stack</dt>
						<dd>{activeState.coating}</dd>
					</div>
				</dl>
			</div>

			<div class="gallery-stage">
				<div class="stage-bar">
					<span>SPECIMEN // {activeState.name.toUpperCase()}</span>
					<span>THIN-FILM INTERFERENCE</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachPrismSvg}
						viewBox="0 0 740 520"
						role="img"
						aria-label="Prisma Werk dichroic facet spline morph diagram"
					>
						<defs>
							<linearGradient id="pw-grad-a" x1="0" y1="0" x2="1" y2="1">
								<stop offset="0%" stop-color="oklch(76% 0.16 205 / 0.34)" />
								<stop offset="50%" stop-color="oklch(72% 0.2 332 / 0.28)" />
								<stop offset="100%" stop-color="oklch(84% 0.16 92 / 0.34)" />
							</linearGradient>
							<linearGradient id="pw-grad-b" x1="1" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(68% 0.21 335 / 0.42)" />
								<stop offset="55%" stop-color="oklch(74% 0.16 205 / 0.32)" />
								<stop offset="100%" stop-color="oklch(82% 0.15 110 / 0.36)" />
							</linearGradient>
							<linearGradient id="pw-stroke" x1="0" y1="0" x2="1" y2="0">
								<stop offset="0%" stop-color="oklch(62% 0.19 210)" />
								<stop offset="50%" stop-color="oklch(60% 0.22 335)" />
								<stop offset="100%" stop-color="oklch(68% 0.17 85)" />
							</linearGradient>
						</defs>

						<circle cx="370" cy="256" r="200" fill="none" stroke="oklch(86% 0.02 280)" stroke-width="1" />
						<line x1="80" y1="256" x2="660" y2="256" stroke="oklch(88% 0.015 280)" stroke-width="1" />

						<!-- Outer dichroic facet -->
						<path
							data-facet-a
							data-prism-draw
							d={STATES[0].facetA}
							fill="url(#pw-grad-a)"
							stroke="url(#pw-stroke)"
							stroke-width="2.2"
						/>

						<!-- Inner interfering facet -->
						<path
							data-facet-b
							data-prism-draw
							d={STATES[0].facetB}
							fill="url(#pw-grad-b)"
							stroke="oklch(54% 0.2 335)"
							stroke-width="1.8"
						/>

						<!-- Refracted spectral spline -->
						<path
							data-prism-spline
							data-prism-draw
							d={STATES[0].splinePath}
							fill="none"
							stroke="url(#pw-stroke)"
							stroke-width="3"
							stroke-linecap="round"
						/>

						<!-- Moving spectral photon -->
						<circle
							data-spectral-bead
							cx="110"
							cy="340"
							r="7"
							fill="oklch(62% 0.22 335)"
							stroke="oklch(99% 0.005 280)"
							stroke-width="2"
						/>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(97% 0.008 280);
		color: oklch(18% 0.02 280);
		font-family: 'Bricolage Grotesque Variable', sans-serif;
	}

	.prism-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 80% 18%, oklch(90% 0.06 330 / 0.35), transparent 46%),
			radial-gradient(circle at 18% 82%, oklch(90% 0.06 205 / 0.35), transparent 48%),
			oklch(97% 0.008 280);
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
		background: oklch(97% 0.008 280 / 0.9);
		border-bottom: 1px solid oklch(86% 0.018 280);
		backdrop-filter: blur(12px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.prism-gem {
		width: 16px;
		height: 16px;
		transform: rotate(45deg);
		background: linear-gradient(135deg, oklch(72% 0.18 205), oklch(66% 0.22 335), oklch(82% 0.16 90));
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.05;
	}

	.brand-name {
		font-family: 'Syne Variable', sans-serif;
		font-weight: 700;
		font-size: 1.1rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(44% 0.03 280);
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
		border: 1px solid oklch(82% 0.02 280);
	}

	.tag.irid {
		border-color: oklch(64% 0.2 335 / 0.55);
		color: oklch(48% 0.19 335);
	}

	.prism-shell {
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
		color: oklch(52% 0.2 335);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Syne Variable', sans-serif;
		font-weight: 700;
		font-size: clamp(2.2rem, 4.6vw, 3.9rem);
		line-height: 1.02;
		letter-spacing: -0.02em;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(38% 0.025 280);
	}

	.facet-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.prism-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid oklch(80% 0.025 280);
		background: oklch(99% 0.004 280);
		color: oklch(20% 0.02 280);
		font-family: 'Bricolage Grotesque Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
		transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
	}

	.prism-btn.active {
		background: linear-gradient(135deg, oklch(62% 0.19 210), oklch(58% 0.22 335));
		border-color: transparent;
		color: oklch(99% 0.004 280);
	}

	.optic-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.spec-tile {
		padding: 14px;
		border-radius: 14px;
		border: 1px solid oklch(86% 0.02 280);
		background: oklch(99% 0.005 280 / 0.85);
	}

	.spec-tile dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(48% 0.03 280);
		margin-bottom: 6px;
	}

	.spec-tile dd {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 600;
	}

	.gallery-stage {
		border-radius: 20px;
		border: 1px solid oklch(84% 0.025 280);
		background: oklch(99% 0.004 280 / 0.92);
		padding: 16px;
	}

	.stage-bar {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(46% 0.03 280);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(88% 0.02 280);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 740 / 520;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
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
		.prism-btn:hover:not(.active) {
			border-color: oklch(60% 0.22 335);
			background: oklch(95% 0.02 310);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.prism-btn {
			transition: none;
		}
	}
</style>
