<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface AcousticTuning {
		id: string;
		name: string;
		rt60: string;
		canopyHeight: string;
		canopyPath: string;
		rayPathA: string;
		rayPathB: string;
	}

	const TUNINGS: AcousticTuning[] = [
		{
			id: 'chamber',
			name: 'Chamber 1.4s',
			rt60: '1.42 s',
			canopyHeight: '9.4 m Low',
			canopyPath: 'M 140 218 Q 330 162 560 198',
			rayPathA: 'M 184 352 L 310 184 L 568 308',
			rayPathB: 'M 184 352 L 420 182 L 692 224'
		},
		{
			id: 'symphony',
			name: 'Symphonic 2.1s',
			rt60: '2.08 s',
			canopyHeight: '14.2 m Mid',
			canopyPath: 'M 140 164 Q 360 104 590 156',
			rayPathA: 'M 184 352 L 326 132 L 584 300',
			rayPathB: 'M 184 352 L 456 130 L 698 220'
		},
		{
			id: 'organ',
			name: 'Organ 2.9s',
			rt60: '2.86 s',
			canopyHeight: '19.6 m High',
			canopyPath: 'M 140 112 Q 380 58 620 118',
			rayPathA: 'M 184 352 L 348 86 L 604 294',
			rayPathB: 'M 184 352 L 490 92 L 704 216'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;
	let waveTween: gsap.core.Tween | null = null;

	const activeTuning = $derived(TUNINGS[activeIndex] ?? TUNINGS[0]);

	function startAcousticPulse(node: SVGSVGElement) {
		waveTween?.kill();
		const pulse = node.querySelector<SVGCircleElement>('[data-sound-pulse]');
		const rayA = node.querySelector<SVGPathElement>('[data-ray-a]');
		if (!pulse || !rayA || reducedMotion) return;
		waveTween = gsap.to(pulse, {
			duration: 2.6,
			repeat: -1,
			ease: 'power1.inOut',
			motionPath: { path: rayA, align: rayA, alignOrigin: [0.5, 0.5] }
		});
	}

	function selectTuning(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const t = TUNINGS[index];
		if (!svgEl || !t) return;

		const canopy = svgEl.querySelector<SVGPathElement>('[data-canopy]');
		const rayA = svgEl.querySelector<SVGPathElement>('[data-ray-a]');
		const rayB = svgEl.querySelector<SVGPathElement>('[data-ray-b]');

		if (reducedMotion) {
			canopy?.setAttribute('d', t.canopyPath);
			rayA?.setAttribute('d', t.rayPathA);
			rayB?.setAttribute('d', t.rayPathB);
			return;
		}

		waveTween?.kill();
		const targetSvg = svgEl;
		const tl = gsap.timeline({
			defaults: { duration: 0.9, ease: 'power3.inOut' },
			onComplete: () => {
				if (targetSvg) startAcousticPulse(targetSvg);
			}
		});
		if (canopy) tl.to(canopy, { morphSVG: t.canopyPath }, 0);
		if (rayA) tl.to(rayA, { morphSVG: t.rayPathA }, 0.04);
		if (rayB) tl.to(rayB, { morphSVG: t.rayPathB }, 0.06);
	}

	const attachHallSvg: Attachment<SVGSVGElement> = (node) => {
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
			const draws = node.querySelectorAll<SVGElement>('[data-hall-draw]');
			gsap.fromTo(
				draws,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.45, stagger: 0.06, ease: 'power2.out' }
			);
			startAcousticPulse(node);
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
			waveTween?.kill();
			waveTween = null;
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="hall-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="rib-mark" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Schallhaus</span>
				<span class="brand-sub">RAUMAKUSTIK &amp; KONZERTSAALBAU · WIEN</span>
			</div>
		</div>
		<div class="top-badges">
			<span class="badge">RT60 {activeTuning.rt60}</span>
			<span class="badge brass">{activeTuning.canopyHeight}</span>
		</div>
	</header>

	<main class="hall-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">ACOUSTIC SECTION · NO. 16</p>
				<h1>Variable brass canopies in concrete halls.</h1>
				<p class="hero-lead">
					Suspended parabolic reflector ribs tune early-reflection arrival times to match repertoire
					scale. Morph the canopy elevation to recalculate reverberation decay and ray paths to the
					upper tier.
				</p>

				<div class="tuning-controls" role="group" aria-label="Concert hall acoustic tunings">
					{#each TUNINGS as tune, i (tune.id)}
						<button
							type="button"
							class={['hall-btn', { active: i === activeIndex }]}
							onclick={() => selectTuning(i)}
						>
							{tune.name}
						</button>
					{/each}
				</div>

				<dl class="hall-specs">
					<div class="spec-card">
						<dt>Reverberation RT60</dt>
						<dd>{activeTuning.rt60}</dd>
					</div>
					<div class="spec-card">
						<dt>Canopy Elevation</dt>
						<dd>{activeTuning.canopyHeight}</dd>
					</div>
				</dl>
			</div>

			<div class="section-plate">
				<div class="plate-head">
					<span>LONGITUDINAL SECTION // {activeTuning.name.toUpperCase()}</span>
					<span>1:200 ACOUSTIC RAY</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachHallSvg}
						viewBox="0 0 800 460"
						role="img"
						aria-label="Schallhaus concert hall acoustic shell rib blueprint"
					>
						<!-- Outer Concrete Shell Envelope -->
						<path
							data-hall-draw
							d="M 56 392 L 56 84 Q 400 28 744 104 L 744 392 Z"
							fill="oklch(17% 0.01 80)"
							stroke="oklch(88% 0.012 84)"
							stroke-width="2"
						/>

						<!-- Orchestra stage & tiered audience floor -->
						<path
							data-hall-draw
							d="M 88 392 L 88 352 L 266 352 L 266 374 L 460 342 L 624 300 L 716 268 L 716 392"
							fill="oklch(24% 0.012 80)"
							stroke="oklch(74% 0.11 82)"
							stroke-width="1.6"
						/>
						<!-- Upper balcony cantilever -->
						<path
							data-hall-draw
							d="M 600 236 L 744 216 L 744 242 L 600 250 Z"
							fill="oklch(28% 0.014 80)"
							stroke="oklch(88% 0.012 84)"
							stroke-width="1.4"
						/>

						<!-- Morphable Suspended Brass Acoustic Canopy -->
						<path
							data-canopy
							data-hall-draw
							d={TUNINGS[0].canopyPath}
							fill="none"
							stroke="oklch(78% 0.12 82)"
							stroke-width="5"
							stroke-linecap="round"
						/>

						<!-- Early reflection sound rays -->
						<path
							data-ray-a
							data-hall-draw
							d={TUNINGS[0].rayPathA}
							fill="none"
							stroke="oklch(78% 0.12 82 / 0.85)"
							stroke-width="1.6"
							stroke-dasharray="6 4"
						/>
						<path
							data-ray-b
							data-hall-draw
							d={TUNINGS[0].rayPathB}
							fill="none"
							stroke="oklch(88% 0.03 84 / 0.65)"
							stroke-width="1.4"
							stroke-dasharray="4 5"
						/>

						<!-- Source stage podium point -->
						<circle cx="184" cy="352" r="5" fill="oklch(93% 0.012 84)" />

						<!-- Traveling acoustic impulse pulse -->
						<circle data-sound-pulse cx="184" cy="352" r="6.5" fill="oklch(80% 0.13 82)" />

						<text x="128" y="424" class="hall-label">ORCHESTRA STAGE</text>
						<text x="404" y="424" class="hall-label">PARTERRE</text>
						<text x="614" y="424" class="hall-label">BALCONY</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(21% 0.01 80);
		color: oklch(93% 0.012 84);
		font-family: 'Space Grotesk Variable', sans-serif;
	}

	.hall-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: linear-gradient(180deg, oklch(23% 0.012 80), oklch(18% 0.01 78));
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
		background: oklch(20% 0.01 80 / 0.94);
		border-bottom: 1px solid oklch(36% 0.018 82);
		backdrop-filter: blur(10px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.rib-mark {
		width: 18px;
		height: 10px;
		border-top: 3px solid oklch(74% 0.11 82);
		border-radius: 50% 50% 0 0;
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.06;
	}

	.brand-name {
		font-family: 'Fraunces Variable', serif;
		font-weight: 600;
		font-size: 1.18rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(68% 0.02 82);
	}

	.top-badges {
		display: flex;
		gap: 8px;
	}

	.badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1px solid oklch(38% 0.016 80);
	}

	.badge.brass {
		border-color: oklch(74% 0.11 82 / 0.65);
		color: oklch(78% 0.11 82);
	}

	.hall-shell {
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
		color: oklch(74% 0.11 82);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Fraunces Variable', serif;
		font-weight: 500;
		font-size: clamp(2.25rem, 4.6vw, 3.85rem);
		line-height: 1.04;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(76% 0.014 82);
	}

	.tuning-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.hall-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1px solid oklch(40% 0.018 82);
		background: oklch(24% 0.01 80);
		color: oklch(90% 0.012 84);
		font-family: 'Space Grotesk Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.hall-btn.active {
		background: oklch(74% 0.11 82);
		border-color: oklch(74% 0.11 82);
		color: oklch(18% 0.01 80);
		font-weight: 700;
	}

	.hall-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.spec-card {
		padding: 14px;
		border: 1px solid oklch(34% 0.015 80);
		background: oklch(18% 0.01 80);
	}

	.spec-card dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(66% 0.02 82);
		margin-bottom: 6px;
	}

	.spec-card dd {
		margin: 0;
		font-size: 1.12rem;
		font-weight: 600;
	}

	.section-plate {
		border: 1px solid oklch(38% 0.02 82);
		background: oklch(15% 0.009 80);
		padding: 16px;
	}

	.plate-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(72% 0.04 82);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(30% 0.015 80);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 800 / 460;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.hall-label {
		fill: oklch(68% 0.02 82);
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
		.hall-btn:hover:not(.active) {
			border-color: oklch(74% 0.11 82);
			background: oklch(28% 0.014 80);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hall-btn {
			transition: none;
		}
	}
</style>
