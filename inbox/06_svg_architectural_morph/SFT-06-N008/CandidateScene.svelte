<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface BotanicalSpecimen {
		id: string;
		latin: string;
		venation: string;
		angle: string;
		bladePath: string;
		midribPath: string;
		leftVeinPath: string;
		rightVeinPath: string;
	}

	const SPECIMENS: BotanicalSpecimen[] = [
		{
			id: 'ginkgo',
			latin: 'Ginkgo biloba',
			venation: 'Dichotomous Fan',
			angle: '137.5° Golden',
			bladePath:
				'M 350 450 C 330 350 170 290 140 165 C 190 95 295 110 342 170 C 350 130 350 130 358 170 C 405 110 510 95 560 165 C 530 290 370 350 350 450 Z',
			midribPath: 'M 350 492 C 350 410 350 280 350 176',
			leftVeinPath: 'M 350 410 C 310 320 245 230 198 152',
			rightVeinPath: 'M 350 410 C 390 320 455 230 502 152'
		},
		{
			id: 'ficus',
			latin: 'Ficus lyrata',
			venation: 'Pinnate Reticulate',
			angle: '54.0° Lateral',
			bladePath:
				'M 350 456 C 245 432 220 350 250 284 C 190 240 192 126 350 74 C 508 126 510 240 450 284 C 480 350 455 432 350 456 Z',
			midribPath: 'M 350 496 C 350 380 350 210 350 94',
			leftVeinPath: 'M 350 340 C 300 300 264 252 240 176',
			rightVeinPath: 'M 350 340 C 400 300 436 252 460 176'
		},
		{
			id: 'acer',
			latin: 'Acer palmatum',
			venation: 'Palmate Five-Lobe',
			angle: '72.0° Radial',
			bladePath:
				'M 350 438 C 296 420 220 390 160 330 C 218 310 232 292 146 218 C 228 214 268 220 264 106 C 312 162 332 164 350 76 C 368 164 388 162 436 106 C 432 220 472 214 554 218 C 468 292 482 310 540 330 C 480 390 404 420 350 438 Z',
			midribPath: 'M 350 492 C 350 390 350 220 350 96',
			leftVeinPath: 'M 350 378 C 282 330 220 280 174 232',
			rightVeinPath: 'M 350 378 C 418 330 480 280 526 232'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeSpecimen = $derived(SPECIMENS[activeIndex] ?? SPECIMENS[0]);

	function selectSpecimen(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const s = SPECIMENS[index];
		if (!svgEl || !s) return;

		const blade = svgEl.querySelector<SVGPathElement>('[data-leaf-blade]');
		const midrib = svgEl.querySelector<SVGPathElement>('[data-midrib]');
		const leftV = svgEl.querySelector<SVGPathElement>('[data-vein-left]');
		const rightV = svgEl.querySelector<SVGPathElement>('[data-vein-right]');

		if (reducedMotion) {
			blade?.setAttribute('d', s.bladePath);
			midrib?.setAttribute('d', s.midribPath);
			leftV?.setAttribute('d', s.leftVeinPath);
			rightV?.setAttribute('d', s.rightVeinPath);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 1.0, ease: 'power3.inOut' } });
		if (blade) tl.to(blade, { morphSVG: s.bladePath }, 0);
		if (midrib) tl.to(midrib, { morphSVG: s.midribPath }, 0.04);
		if (leftV) tl.to(leftV, { morphSVG: s.leftVeinPath }, 0.06);
		if (rightV) tl.to(rightV, { morphSVG: s.rightVeinPath }, 0.06);
	}

	const attachBotanicalSvg: Attachment<SVGSVGElement> = (node) => {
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
			const veins = node.querySelectorAll<SVGElement>('[data-botanical-draw]');
			gsap.fromTo(
				veins,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.6, stagger: 0.08, ease: 'power2.out' }
			);

			const sapA = node.querySelector<SVGCircleElement>('[data-sap-a]');
			const sapB = node.querySelector<SVGCircleElement>('[data-sap-b]');
			const midrib = node.querySelector<SVGPathElement>('[data-midrib]');
			const leftV = node.querySelector<SVGPathElement>('[data-vein-left]');

			if (sapA && midrib) {
				gsap.to(sapA, {
					duration: 3.0,
					repeat: -1,
					ease: 'power1.inOut',
					motionPath: { path: midrib, align: midrib, alignOrigin: [0.5, 0.5] }
				});
			}

			if (sapB && leftV) {
				gsap.to(sapB, {
					duration: 3.4,
					delay: 0.8,
					repeat: -1,
					ease: 'power1.inOut',
					motionPath: { path: leftV, align: leftV, alignOrigin: [0.5, 0.5] }
				});
			}

			const blade = node.querySelector<SVGPathElement>('[data-leaf-blade]');
			if (blade) {
				gsap.to(blade, {
					scale: 1.02,
					transformOrigin: '350px 440px',
					duration: 3.2,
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

<div class="botanical-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="leaf-pip" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Folia Index</span>
				<span class="brand-sub">HERBARIUM MORPHOLOGY ATLAS · LEIDEN</span>
			</div>
		</div>
		<div class="top-chips">
			<span class="chip">{activeSpecimen.angle}</span>
			<span class="chip sage">{activeSpecimen.venation}</span>
		</div>
	</header>

	<main class="botanical-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">SPECIMEN PLATE 08 · PHYLLOTAXIS</p>
				<h1>Vascular leaf venation in fluid morph.</h1>
				<p class="hero-lead">
					Botanical blades optimize hydraulic conductance through fractal bifurcation. Transition
					across dichotomous, pinnate, and palmate morphologies to observe how primary ribs re-route
					nutrient flow.
				</p>

				<div class="spec-controls" role="group" aria-label="Botanical leaf specimens">
					{#each SPECIMENS as spec, i (spec.id)}
						<button
							type="button"
							class={['leaf-btn', { active: i === activeIndex }]}
							onclick={() => selectSpecimen(i)}
						>
							<em>{spec.latin}</em>
						</button>
					{/each}
				</div>

				<dl class="herbarium-facts">
					<div class="fact-box">
						<dt>Venation Class</dt>
						<dd>{activeSpecimen.venation}</dd>
					</div>
					<div class="fact-box">
						<dt>Divergence Angle</dt>
						<dd>{activeSpecimen.angle}</dd>
					</div>
				</dl>
			</div>

			<div class="herbarium-card">
				<div class="card-bar">
					<span>FOLIO 08 · {activeSpecimen.latin.toUpperCase()}</span>
					<span>XYLEM FLOW</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachBotanicalSvg}
						viewBox="0 0 700 540"
						role="img"
						aria-label="Folia Index phyllotaxis leaf venation morph illustration"
					>
						<!-- Subtle herbarium crosshair -->
						<circle cx="350" cy="270" r="204" fill="none" stroke="oklch(28% 0.03 155)" stroke-width="1" stroke-dasharray="4 6" />
						<line x1="80" y1="270" x2="620" y2="270" stroke="oklch(24% 0.025 155)" stroke-width="1" />

						<!-- Morphable leaf lamina -->
						<path
							data-leaf-blade
							data-botanical-draw
							d={SPECIMENS[0].bladePath}
							fill="oklch(44% 0.1 148 / 0.22)"
							stroke="oklch(70% 0.12 146)"
							stroke-width="2.2"
						/>

						<!-- Primary & lateral vascular veins -->
						<path
							data-midrib
							data-botanical-draw
							d={SPECIMENS[0].midribPath}
							fill="none"
							stroke="oklch(82% 0.12 96)"
							stroke-width="2.4"
							stroke-linecap="round"
						/>
						<path
							data-vein-left
							data-botanical-draw
							d={SPECIMENS[0].leftVeinPath}
							fill="none"
							stroke="oklch(76% 0.12 138)"
							stroke-width="1.8"
							stroke-linecap="round"
						/>
						<path
							data-vein-right
							data-botanical-draw
							d={SPECIMENS[0].rightVeinPath}
							fill="none"
							stroke="oklch(76% 0.12 138)"
							stroke-width="1.8"
							stroke-linecap="round"
						/>

						<!-- Live sap nutrient beads -->
						<circle data-sap-a cx="350" cy="492" r="5" fill="oklch(84% 0.15 88)" />
						<circle data-sap-b cx="350" cy="410" r="4" fill="oklch(80% 0.14 142)" />
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(16% 0.026 155);
		color: oklch(93% 0.016 115);
		font-family: 'Bricolage Grotesque Variable', sans-serif;
	}

	.botanical-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 74% 24%, oklch(28% 0.06 148 / 0.4), transparent 55%),
			oklch(16% 0.026 155);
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
		background: oklch(16% 0.026 155 / 0.92);
		border-bottom: 1px solid oklch(30% 0.035 152);
		backdrop-filter: blur(10px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.leaf-pip {
		width: 14px;
		height: 14px;
		border-radius: 0 14px 0 14px;
		background: oklch(76% 0.14 88);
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
		color: oklch(70% 0.04 140);
	}

	.top-chips {
		display: flex;
		gap: 8px;
	}

	.chip {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border-radius: 999px;
		border: 1px solid oklch(34% 0.04 150);
	}

	.chip.sage {
		border-color: oklch(76% 0.14 88 / 0.6);
		color: oklch(84% 0.13 90);
	}

	.botanical-shell {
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
		color: oklch(78% 0.13 92);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Fraunces Variable', serif;
		font-weight: 500;
		font-size: clamp(2.3rem, 4.7vw, 4rem);
		line-height: 1.03;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.62;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(78% 0.03 138);
	}

	.spec-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.leaf-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid oklch(36% 0.045 150);
		background: oklch(20% 0.03 154);
		color: oklch(92% 0.02 120);
		font-family: 'Fraunces Variable', serif;
		font-size: 0.95rem;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.leaf-btn.active {
		background: oklch(76% 0.14 88);
		border-color: oklch(76% 0.14 88);
		color: oklch(16% 0.026 155);
		font-weight: 600;
	}

	.herbarium-facts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.fact-box {
		padding: 14px;
		border-radius: 12px;
		border: 1px solid oklch(30% 0.035 152);
		background: oklch(19% 0.028 155);
	}

	.fact-box dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(68% 0.04 140);
		margin-bottom: 6px;
	}

	.fact-box dd {
		margin: 0;
		font-size: 1.02rem;
		font-weight: 600;
	}

	.herbarium-card {
		border-radius: 18px;
		border: 1px solid oklch(32% 0.04 152);
		background: oklch(13% 0.022 156);
		padding: 16px;
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(70% 0.04 140);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(26% 0.03 152);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 700 / 540;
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
		.leaf-btn:hover:not(.active) {
			border-color: oklch(76% 0.14 88);
			background: oklch(24% 0.036 152);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.leaf-btn {
			transition: none;
		}
	}
</style>
