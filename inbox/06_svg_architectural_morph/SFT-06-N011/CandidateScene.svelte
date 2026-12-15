<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource/instrument-serif/400-italic.css';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);

	interface GateFormat {
		id: string;
		name: string;
		aspect: string;
		gateDims: string;
		perfs: string;
		maskPath: string;
		reticlePath: string;
	}

	const FORMATS: GateFormat[] = [
		{
			id: 'academy',
			name: '1.37 Academy',
			aspect: '1.37 : 1',
			gateDims: '21.95 × 16.00 mm',
			perfs: '4-Perf Standard',
			maskPath: 'M 190 124 L 470 124 L 470 328 L 190 328 Z',
			reticlePath: 'M 210 144 L 450 144 L 450 308 L 210 308 Z'
		},
		{
			id: 'flat',
			name: '1.85 Flat',
			aspect: '1.85 : 1',
			gateDims: '21.95 × 11.86 mm',
			perfs: '3-Perf / Hard Matte',
			maskPath: 'M 176 150 L 484 150 L 484 302 L 176 302 Z',
			reticlePath: 'M 196 166 L 464 166 L 464 286 L 196 286 Z'
		},
		{
			id: 'scope',
			name: '2.39 Scope',
			aspect: '2.39 : 1',
			gateDims: '21.95 × 18.60 mm (2×)',
			perfs: '4-Perf Anamorphic',
			maskPath: 'M 158 172 L 502 172 L 502 280 L 158 280 Z',
			reticlePath: 'M 178 186 L 482 186 L 482 266 L 178 266 Z'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeFormat = $derived(FORMATS[activeIndex] ?? FORMATS[0]);

	function selectFormat(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const f = FORMATS[index];
		if (!svgEl || !f) return;

		const mask = svgEl.querySelector<SVGPathElement>('[data-gate-mask]');
		const reticle = svgEl.querySelector<SVGPathElement>('[data-gate-reticle]');

		if (reducedMotion) {
			mask?.setAttribute('d', f.maskPath);
			reticle?.setAttribute('d', f.reticlePath);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.8, ease: 'power3.inOut' } });
		if (mask) tl.to(mask, { morphSVG: f.maskPath }, 0);
		if (reticle) tl.to(reticle, { morphSVG: f.reticlePath }, 0.04);
	}

	const attachGateSvg: Attachment<SVGSVGElement> = (node) => {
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
			const lines = node.querySelectorAll<SVGElement>('[data-kino-draw]');
			gsap.fromTo(
				lines,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.4, stagger: 0.05, ease: 'power2.out' }
			);

			const geneva = node.querySelector<SVGGElement>('[data-geneva-wheel]');
			if (geneva) {
				gsap.to(geneva, {
					rotation: 360,
					transformOrigin: '636px 226px',
					duration: 4.0,
					repeat: -1,
					ease: 'none'
				});
			}

			const claw = node.querySelector<SVGRectElement>('[data-claw-pin]');
			if (claw) {
				gsap.to(claw, {
					y: 26,
					duration: 0.8,
					ease: 'power2.inOut',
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

<div class="kino-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="sprocket-mark" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Kino Mechanik</span>
				<span class="brand-sub">INTERMITTENT MOVEMENT &amp; GATE WORKS · DRESDEN</span>
			</div>
		</div>
		<div class="top-status">
			<span class="badge">24.00 FPS</span>
			<span class="badge amber">{activeFormat.aspect}</span>
		</div>
	</header>

	<main class="kino-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">MECHANICAL SCHEMATIC · NO. 11</p>
				<h1>Sprocket gate &amp; Geneva movement.</h1>
				<p class="hero-lead">
					Every 41.6 milliseconds, a steel pull-down claw advances 35mm celluloid four perforations
					and locks it motionless behind the rotary shutter. Switch gate mattes to morph the active
					framing aperture.
				</p>

				<div class="format-controls" role="group" aria-label="Aperture gate formats">
					{#each FORMATS as fmt, i (fmt.id)}
						<button
							type="button"
							class={['kino-btn', { active: i === activeIndex }]}
							onclick={() => selectFormat(i)}
						>
							{fmt.name}
						</button>
					{/each}
				</div>

				<dl class="gate-specs">
					<div class="spec-item">
						<dt>Aperture Window</dt>
						<dd>{activeFormat.gateDims}</dd>
					</div>
					<div class="spec-item">
						<dt>Transport Pitch</dt>
						<dd>{activeFormat.perfs}</dd>
					</div>
				</dl>
			</div>

			<div class="schematic-box">
				<div class="box-bar">
					<span>PLATE 11 // {activeFormat.name.toUpperCase()}</span>
					<span>180° SHUTTER</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachGateSvg}
						viewBox="0 0 780 460"
						role="img"
						aria-label="Kino Mechanik 35mm sprocket gate and Geneva wheel schematic"
					>
						<!-- Vertical 35mm film strip rails -->
						<rect
							data-kino-draw
							x="96"
							y="34"
							width="468"
							height="384"
							fill="oklch(14% 0.01 60)"
							stroke="oklch(44% 0.02 68)"
							stroke-width="1.6"
						/>

						<!-- Left & Right Sprocket Perforations -->
						{#each [64, 126, 188, 250, 312, 374] as py (py)}
							<rect
								x="114"
								y={py}
								width="24"
								height="18"
								rx="3"
								fill="none"
								stroke="oklch(76% 0.14 68 / 0.7)"
								stroke-width="1.4"
							/>
							<rect
								x="522"
								y={py}
								width="24"
								height="18"
								rx="3"
								fill="none"
								stroke="oklch(76% 0.14 68 / 0.7)"
								stroke-width="1.4"
							/>
						{/each}

						<!-- Reciprocating pull-down registration claw -->
						<rect
							data-claw-pin
							x="118"
							y="188"
							width="16"
							height="14"
							rx="2"
							fill="oklch(78% 0.15 66)"
						/>

						<!-- Morphable Aperture Gate Mask -->
						<path
							data-gate-mask
							data-kino-draw
							d={FORMATS[0].maskPath}
							fill="oklch(76% 0.14 68 / 0.14)"
							stroke="oklch(92% 0.02 75)"
							stroke-width="2.2"
						/>

						<!-- Morphable Safe-Action Reticle -->
						<path
							data-gate-reticle
							data-kino-draw
							d={FORMATS[0].reticlePath}
							fill="none"
							stroke="oklch(76% 0.14 68)"
							stroke-width="1.3"
							stroke-dasharray="6 5"
						/>

						<!-- Crosshair center -->
						<line x1="330" y1="208" x2="330" y2="244" stroke="oklch(76% 0.14 68)" stroke-width="1.2" />
						<line x1="312" y1="226" x2="348" y2="226" stroke="oklch(76% 0.14 68)" stroke-width="1.2" />

						<!-- Maltese Cross Geneva Drive Wheel -->
						<g data-geneva-wheel>
							<circle cx="636" cy="226" r="76" fill="none" stroke="oklch(42% 0.02 68)" stroke-width="1.4" stroke-dasharray="4 4" />
							<path
								data-kino-draw
								d="M 636 164 L 652 210 L 698 226 L 652 242 L 636 288 L 620 242 L 574 226 L 620 210 Z"
								fill="oklch(22% 0.02 65)"
								stroke="oklch(78% 0.14 68)"
								stroke-width="2"
							/>
							<circle cx="636" cy="226" r="14" fill="oklch(12% 0.008 60)" stroke="oklch(90% 0.02 75)" stroke-width="1.8" />
						</g>

						<text x="104" y="442" class="kino-label">35MM TRANSPORT GATE</text>
						<text x="580" y="346" class="kino-label">GENEVA CROSS</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(12% 0.008 60);
		color: oklch(92% 0.015 75);
		font-family: 'Archivo Variable', sans-serif;
	}

	.kino-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 28% 24%, oklch(22% 0.03 65 / 0.3), transparent 55%),
			oklch(12% 0.008 60);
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
		background: oklch(12% 0.008 60 / 0.92);
		border-bottom: 1px solid oklch(28% 0.014 65);
		backdrop-filter: blur(10px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.sprocket-mark {
		width: 16px;
		height: 12px;
		border-radius: 2px;
		border: 2px solid oklch(76% 0.14 68);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.08;
	}

	.brand-name {
		font-family: 'Instrument Serif', serif;
		font-size: 1.25rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		letter-spacing: 0.12em;
		color: oklch(66% 0.02 70);
	}

	.top-status {
		display: flex;
		gap: 8px;
	}

	.badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1px solid oklch(32% 0.015 65);
	}

	.badge.amber {
		border-color: oklch(76% 0.14 68 / 0.6);
		color: oklch(82% 0.13 70);
	}

	.kino-shell {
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
		color: oklch(76% 0.14 68);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Instrument Serif', serif;
		font-weight: 400;
		font-size: clamp(2.4rem, 4.9vw, 4.2rem);
		line-height: 1.02;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(76% 0.018 72);
	}

	.format-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.kino-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1px solid oklch(34% 0.018 65);
		background: oklch(16% 0.01 60);
		color: oklch(90% 0.015 75);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		cursor: pointer;
		transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
	}

	.kino-btn.active {
		background: oklch(76% 0.14 68);
		border-color: oklch(76% 0.14 68);
		color: oklch(12% 0.008 60);
		font-weight: 700;
	}

	.gate-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.spec-item {
		padding: 14px;
		border: 1px solid oklch(26% 0.012 65);
		background: oklch(15% 0.01 60);
	}

	.spec-item dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(64% 0.02 68);
		margin-bottom: 6px;
	}

	.spec-item dd {
		margin: 0;
		font-size: 0.95rem;
	}

	.schematic-box {
		border: 1px solid oklch(30% 0.015 65);
		background: oklch(10% 0.008 60);
		padding: 16px;
	}

	.box-bar {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(68% 0.02 70);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(24% 0.012 65);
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

	.kino-label {
		fill: oklch(68% 0.02 70);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 11px;
		letter-spacing: 0.1em;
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
		.kino-btn:hover:not(.active) {
			border-color: oklch(76% 0.14 68);
			background: oklch(20% 0.018 65);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.kino-btn {
			transition: none;
		}
	}
</style>
