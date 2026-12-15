<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface DriveMode {
		id: string;
		name: string;
		ratio: string;
		torque: string;
		beltPath: string;
	}

	const MODES: DriveMode[] = [
		{
			id: 'direct',
			name: '2:1 Reduction',
			ratio: '2.00 : 1',
			torque: '640 Nm',
			beltPath:
				'M 210 130 L 540 94 C 625 94 676 154 676 230 C 676 306 625 366 540 366 L 210 330 C 138 330 110 282 110 230 C 110 178 138 130 210 130 Z'
		},
		{
			id: 'idler',
			name: 'Tensioned Idler',
			ratio: '2.85 : 1',
			torque: '910 Nm',
			beltPath:
				'M 210 130 L 380 174 L 540 94 C 625 94 676 154 676 230 C 676 306 625 366 540 366 L 380 296 L 210 330 C 138 330 110 282 110 230 C 110 178 138 130 210 130 Z'
		},
		{
			id: 'serpentine',
			name: 'Compound Press',
			ratio: '3.40 : 1',
			torque: '1,180 Nm',
			beltPath:
				'M 210 130 Q 375 56 540 94 C 625 94 676 154 676 230 C 676 306 625 366 540 366 Q 375 404 210 330 C 138 330 110 282 110 230 C 110 178 138 130 210 130 Z'
		}
	];

	function makeGearPath(cx: number, cy: number, rOuter: number, rInner: number, teeth: number): string {
		const pts: string[] = [];
		const step = (Math.PI * 2) / (teeth * 2);
		for (let i = 0; i < teeth * 2; i += 1) {
			const r = i % 2 === 0 ? rOuter : rInner;
			const a = i * step;
			const x = cx + Math.cos(a) * r;
			const y = cy + Math.sin(a) * r;
			pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
		}
		return `${pts.join(' ')} Z`;
	}

	const pinionPath = makeGearPath(210, 230, 86, 68, 12);
	const bullGearPath = makeGearPath(540, 230, 124, 106, 20);

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;
	let beltTween: gsap.core.Tween | null = null;

	const activeMode = $derived(MODES[activeIndex] ?? MODES[0]);

	function startBeltMarker(node: SVGSVGElement) {
		beltTween?.kill();
		const link = node.querySelector<SVGRectElement>('[data-belt-link]');
		const belt = node.querySelector<SVGPathElement>('[data-belt-path]');
		if (!link || !belt || reducedMotion) return;
		beltTween = gsap.to(link, {
			duration: 4.0,
			repeat: -1,
			ease: 'none',
			motionPath: { path: belt, align: belt, alignOrigin: [0.5, 0.5], autoRotate: true }
		});
	}

	function selectMode(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const m = MODES[index];
		if (!svgEl || !m) return;

		const belt = svgEl.querySelector<SVGPathElement>('[data-belt-path]');
		if (reducedMotion) {
			belt?.setAttribute('d', m.beltPath);
			return;
		}

		beltTween?.kill();
		const targetSvg = svgEl;
		if (belt) {
			gsap.to(belt, {
				morphSVG: m.beltPath,
				duration: 0.85,
				ease: 'power3.inOut',
				onComplete: () => {
					if (targetSvg) startBeltMarker(targetSvg);
				}
			});
		}
	}

	const attachGearSvg: Attachment<SVGSVGElement> = (node) => {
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
			const lines = node.querySelectorAll<SVGElement>('[data-gear-draw]');
			gsap.fromTo(
				lines,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.25, stagger: 0.06, ease: 'power2.out' }
			);

			const pinion = node.querySelector<SVGGElement>('[data-pinion]');
			const bull = node.querySelector<SVGGElement>('[data-bull-gear]');
			if (pinion) {
				gsap.to(pinion, {
					rotation: 360,
					transformOrigin: '210px 230px',
					duration: 5.0,
					repeat: -1,
					ease: 'none'
				});
			}
			if (bull) {
				gsap.to(bull, {
					rotation: -360,
					transformOrigin: '540px 230px',
					duration: 8.33,
					repeat: -1,
					ease: 'none'
				});
			}

			startBeltMarker(node);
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
			beltTween?.kill();
			beltTween = null;
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="press-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="gear-tag" aria-hidden="true">ZP</span>
			<div class="brand-text">
				<span class="brand-name">Zahnrad Press</span>
				<span class="brand-sub">MASCHINENBAU &amp; ROTATIONSDRUCK · LEIPZIG</span>
			</div>
		</div>
		<div class="top-chips">
			<span class="chip">{activeMode.ratio}</span>
			<span class="chip yellow">{activeMode.torque}</span>
		</div>
	</header>

	<main class="press-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">DRIVE KINEMATICS · SPEC 14</p>
				<h1>Involute gear train &amp; belt loop.</h1>
				<p class="hero-lead">
					High-torque rotary letterpress cylinders rely on zero-backlash involute gear teeth and
					tensioned timing belts. Switch drive-routing configurations to morph the belt geometry and
					observe continuous transmission motion.
				</p>

				<div class="mode-controls" role="group" aria-label="Gear train belt modes">
					{#each MODES as mode, i (mode.id)}
						<button
							type="button"
							class={['press-btn', { active: i === activeIndex }]}
							onclick={() => selectMode(i)}
						>
							{mode.name}
						</button>
					{/each}
				</div>

				<div class="stat-strip">
					<div class="stat-col">
						<span>GEAR RATIO</span>
						<strong>{activeMode.ratio}</strong>
					</div>
					<div class="stat-col">
						<span>PEAK TORQUE</span>
						<strong>{activeMode.torque}</strong>
					</div>
				</div>
			</div>

			<div class="machine-plate">
				<div class="plate-top">
					<span>DRIVE // {activeMode.name.toUpperCase()}</span>
					<span>12T : 20T MESH</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachGearSvg}
						viewBox="0 0 780 460"
						role="img"
						aria-label="Zahnrad Press industrial gear train MotionPath diagram"
					>
						<!-- Centerline shaft datum -->
						<line x1="60" y1="230" x2="720" y2="230" stroke="oklch(28% 0.01 250)" stroke-width="1.2" stroke-dasharray="6 6" />

						<!-- Morphable timing belt loop -->
						<path
							data-belt-path
							data-gear-draw
							d={MODES[0].beltPath}
							fill="none"
							stroke="oklch(84% 0.18 96)"
							stroke-width="3.5"
						/>

						<!-- Primary Pinion Gear -->
						<g data-pinion>
							<path
								data-gear-draw
								d={pinionPath}
								fill="oklch(22% 0.01 250)"
								stroke="oklch(92% 0.008 95)"
								stroke-width="2"
							/>
							<circle cx="210" cy="230" r="24" fill="oklch(14% 0.006 250)" stroke="oklch(84% 0.18 96)" stroke-width="2" />
						</g>

						<!-- Driven Bull Gear -->
						<g data-bull-gear>
							<path
								data-gear-draw
								d={bullGearPath}
								fill="oklch(22% 0.01 250)"
								stroke="oklch(92% 0.008 95)"
								stroke-width="2"
							/>
							<circle cx="540" cy="230" r="36" fill="oklch(14% 0.006 250)" stroke="oklch(84% 0.18 96)" stroke-width="2" />
						</g>

						<!-- Live belt link marker -->
						<rect
							data-belt-link
							x="202"
							y="122"
							width="16"
							height="10"
							fill="oklch(84% 0.18 96)"
							stroke="oklch(14% 0.006 250)"
							stroke-width="1.5"
						/>

						<text x="150" y="424" class="press-label">DRIVE PINION 12T</text>
						<text x="480" y="424" class="press-label">BULL GEAR 20T</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(14% 0.006 250);
		color: oklch(93% 0.008 95);
		font-family: 'Space Grotesk Variable', sans-serif;
	}

	.press-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(14% 0.006 250);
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
		background: oklch(14% 0.006 250);
		border-bottom: 3px solid oklch(84% 0.18 96);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.gear-tag {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		background: oklch(84% 0.18 96);
		color: oklch(14% 0.006 250);
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.05;
	}

	.brand-name {
		font-family: 'Unbounded Variable', sans-serif;
		font-weight: 700;
		font-size: 0.96rem;
		text-transform: uppercase;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		color: oklch(68% 0.01 95);
	}

	.top-chips {
		display: flex;
		gap: 8px;
	}

	.chip {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		padding: 5px 10px;
		border: 2px solid oklch(40% 0.01 250);
	}

	.chip.yellow {
		background: oklch(84% 0.18 96);
		border-color: oklch(84% 0.18 96);
		color: oklch(14% 0.006 250);
		font-weight: 700;
	}

	.press-shell {
		max-width: 1380px;
		margin: 0 auto;
		padding: clamp(24px, 4vw, 52px) clamp(16px, 3vw, 36px) 56px;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: clamp(24px, 3.5vw, 44px);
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
		color: oklch(84% 0.18 96);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Unbounded Variable', sans-serif;
		font-weight: 700;
		font-size: clamp(2rem, 4.2vw, 3.4rem);
		line-height: 1.05;
		text-transform: uppercase;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.58;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(76% 0.01 95);
	}

	.mode-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.press-btn {
		min-height: 46px;
		min-width: 44px;
		padding: 0 16px;
		border: 2px solid oklch(46% 0.01 250);
		background: oklch(18% 0.008 250);
		color: oklch(92% 0.008 95);
		font-family: 'Space Grotesk Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 700;
		text-transform: uppercase;
		cursor: pointer;
		transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
	}

	.press-btn.active {
		background: oklch(84% 0.18 96);
		border-color: oklch(84% 0.18 96);
		color: oklch(14% 0.006 250);
	}

	.stat-strip {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border: 2px solid oklch(36% 0.01 250);
	}

	.stat-col {
		padding: 14px;
		border-right: 2px solid oklch(36% 0.01 250);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.stat-col:last-child {
		border-right: none;
	}

	.stat-col span {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: oklch(68% 0.01 95);
	}

	.stat-col strong {
		font-size: 1.15rem;
		color: oklch(84% 0.18 96);
	}

	.machine-plate {
		border: 3px solid oklch(36% 0.01 250);
		background: oklch(11% 0.006 250);
		padding: 16px;
	}

	.plate-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: oklch(84% 0.18 96);
		padding-bottom: 10px;
		margin-bottom: 10px;
		border-bottom: 2px solid oklch(28% 0.01 250);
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

	.press-label {
		fill: oklch(72% 0.01 95);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 11px;
		font-weight: 700;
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
		.press-btn:hover:not(.active) {
			border-color: oklch(84% 0.18 96);
			background: oklch(22% 0.01 250);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.press-btn {
			transition: none;
		}
	}
</style>
