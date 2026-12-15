<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface CausticForm {
		id: string;
		name: string;
		equation: string;
		indexN: string;
		cusps: string;
		corePath: string;
		outerHalo: string;
		rayBundle: string;
	}

	const FORMS: CausticForm[] = [
		{
			id: 'nephroid',
			name: 'Nephroid Cusp',
			equation: '(x² + y² − a²)³ = 4a²y²',
			indexN: 'n = 1.62',
			cusps: '2 Axial Cusps',
			corePath:
				'M 380 120 C 495 120 560 198 560 260 C 560 322 495 400 380 400 C 430 330 430 190 380 120 C 330 190 330 330 380 400 C 265 400 200 322 200 260 C 200 198 265 120 380 120 Z',
			outerHalo: 'M 380 76 C 530 76 618 164 618 260 C 618 356 530 444 380 444 C 230 444 142 356 142 260 C 142 164 230 76 380 76 Z',
			rayBundle: 'M 110 150 L 380 260 L 650 150 M 110 370 L 380 260 L 650 370'
		},
		{
			id: 'cardioid',
			name: 'Cardioid Focus',
			equation: 'r = 2a(1 − cos θ)',
			indexN: 'n = 1.78',
			cusps: '1 Focal Singularity',
			corePath:
				'M 380 260 C 420 140 580 120 600 260 C 580 400 420 380 380 260 C 310 390 165 360 165 260 C 165 160 310 130 380 260 Z',
			outerHalo: 'M 380 86 C 546 94 636 176 636 260 C 636 344 546 426 380 434 C 220 426 130 344 130 260 C 130 176 220 94 380 86 Z',
			rayBundle: 'M 110 110 L 380 260 L 650 260 M 110 410 L 380 260 L 650 260'
		},
		{
			id: 'astroid',
			name: 'Astroid Envelope',
			equation: 'x^(2/3) + y^(2/3) = a^(2/3)',
			indexN: 'n = 1.94',
			cusps: '4 Orthogonal Cusps',
			corePath:
				'M 380 88 C 392 214 426 248 592 260 C 426 272 392 306 380 432 C 368 306 334 272 168 260 C 334 248 368 214 380 88 Z',
			outerHalo: 'M 380 64 C 504 128 576 188 632 260 C 576 332 504 392 380 456 C 256 392 184 332 128 260 C 184 188 256 128 380 64 Z',
			rayBundle: 'M 140 120 L 620 400 M 140 400 L 620 120'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeForm = $derived(FORMS[activeIndex] ?? FORMS[0]);

	function selectForm(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const f = FORMS[index];
		if (!svgEl || !f) return;

		const cyan = svgEl.querySelector<SVGPathElement>('[data-caustic-cyan]');
		const core = svgEl.querySelector<SVGPathElement>('[data-caustic-core]');
		const violet = svgEl.querySelector<SVGPathElement>('[data-caustic-violet]');
		const halo = svgEl.querySelector<SVGPathElement>('[data-caustic-halo]');
		const rays = svgEl.querySelector<SVGPathElement>('[data-ray-bundle]');

		if (reducedMotion) {
			cyan?.setAttribute('d', f.corePath);
			core?.setAttribute('d', f.corePath);
			violet?.setAttribute('d', f.corePath);
			halo?.setAttribute('d', f.outerHalo);
			rays?.setAttribute('d', f.rayBundle);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 1.0, ease: 'power3.inOut' } });
		if (cyan) tl.to(cyan, { morphSVG: f.corePath }, 0);
		if (core) tl.to(core, { morphSVG: f.corePath }, 0.05);
		if (violet) tl.to(violet, { morphSVG: f.corePath }, 0.1);
		if (halo) tl.to(halo, { morphSVG: f.outerHalo }, 0.04);
		if (rays) tl.to(rays, { morphSVG: f.rayBundle }, 0.02);
	}

	const attachCausticSvg: Attachment<SVGSVGElement> = (node) => {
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
			const draws = node.querySelectorAll<SVGElement>('[data-chrome-draw]');
			gsap.fromTo(
				draws,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.4, stagger: 0.07, ease: 'power2.out' }
			);

			const glintA = node.querySelector<SVGCircleElement>('[data-glint-a]');
			const glintB = node.querySelector<SVGCircleElement>('[data-glint-b]');
			const core = node.querySelector<SVGPathElement>('[data-caustic-core]');
			const halo = node.querySelector<SVGPathElement>('[data-caustic-halo]');

			if (glintA && core) {
				gsap.to(glintA, {
					duration: 4.5,
					repeat: -1,
					ease: 'none',
					motionPath: { path: core, align: core, alignOrigin: [0.5, 0.5] }
				});
			}

			if (glintB && halo) {
				gsap.to(glintB, {
					duration: 6.2,
					repeat: -1,
					ease: 'none',
					motionPath: { path: halo, align: halo, alignOrigin: [0.5, 0.5] }
				});
			}

			const sheen = node.querySelector<SVGPathElement>('[data-caustic-cyan]');
			if (sheen) {
				gsap.to(sheen, {
					x: 5,
					y: -3,
					duration: 2.1,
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

<div class="chrome-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="mercury-orb" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Spiegelform</span>
				<span class="brand-sub">CATOPTRIC OPTICS &amp; CHROME CAUSTICS · ZÜRICH</span>
			</div>
		</div>
		<div class="hud-pills">
			<span class="pill">{activeForm.indexN}</span>
			<span class="pill cyan">{activeForm.cusps}</span>
		</div>
	</header>

	<main class="chrome-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">CATOPTRIC ENVELOPE · PLATE 05</p>
				<h1>Liquid chrome caustic envelopes.</h1>
				<p class="hero-lead">
					When collimated rays strike a specular chrome cavity, their reflected normals fold into
					singular chromatic caustics. Morph the surface envelope to watch cyan, silver, and violet
					dispersion channels phase-shift in real time.
				</p>

				<div class="form-controls" role="group" aria-label="Caustic envelope curves">
					{#each FORMS as form, i (form.id)}
						<button
							type="button"
							class={['chrome-btn', { active: i === activeIndex }]}
							onclick={() => selectForm(i)}
						>
							{form.name}
						</button>
					{/each}
				</div>

				<div class="formula-card">
					<span class="formula-label">IMPLICIT CAUSTIC LOCUS</span>
					<code>{activeForm.equation}</code>
				</div>
			</div>

			<div class="optic-panel">
				<div class="panel-top">
					<span>BENCH 05 // {activeForm.name.toUpperCase()}</span>
					<span>λ 460–620 NM</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachCausticSvg}
						viewBox="0 0 760 520"
						role="img"
						aria-label="Spiegelform chromatic caustic SVG path morph diagram"
					>
						<defs>
							<linearGradient id="sf-silver" x1="0" y1="0" x2="1" y2="1">
								<stop offset="0%" stop-color="oklch(96% 0.01 230)" />
								<stop offset="50%" stop-color="oklch(76% 0.14 215)" />
								<stop offset="100%" stop-color="oklch(72% 0.16 305)" />
							</linearGradient>
						</defs>

						<!-- Polar reference rings -->
						<circle cx="380" cy="260" r="196" fill="none" stroke="oklch(24% 0.02 255)" stroke-width="1" />
						<circle cx="380" cy="260" r="128" fill="none" stroke="oklch(24% 0.02 255)" stroke-width="1" stroke-dasharray="4 6" />
						<line x1="84" y1="260" x2="676" y2="260" stroke="oklch(24% 0.02 255)" stroke-width="1" />
						<line x1="380" y1="44" x2="380" y2="476" stroke="oklch(24% 0.02 255)" stroke-width="1" />

						<!-- Ray normals -->
						<path
							data-ray-bundle
							data-chrome-draw
							d={FORMS[0].rayBundle}
							fill="none"
							stroke="oklch(48% 0.04 245)"
							stroke-width="1.2"
							stroke-dasharray="5 5"
						/>

						<!-- Outer mirror halo -->
						<path
							data-caustic-halo
							data-chrome-draw
							d={FORMS[0].outerHalo}
							fill="none"
							stroke="oklch(52% 0.04 240)"
							stroke-width="1.4"
						/>

						<!-- Chromatic dispersion channels -->
						<path
							data-caustic-cyan
							d={FORMS[0].corePath}
							fill="none"
							stroke="oklch(76% 0.16 208 / 0.72)"
							stroke-width="2.4"
							transform="translate(-4, 2)"
						/>
						<path
							data-caustic-violet
							d={FORMS[0].corePath}
							fill="none"
							stroke="oklch(70% 0.18 308 / 0.72)"
							stroke-width="2.4"
							transform="translate(4, -2)"
						/>
						<path
							data-caustic-core
							data-chrome-draw
							d={FORMS[0].corePath}
							fill="oklch(78% 0.05 245 / 0.07)"
							stroke="url(#sf-silver)"
							stroke-width="2.6"
						/>

						<!-- Specular beads orbiting the caustic -->
						<circle data-glint-a cx="380" cy="120" r="5.5" fill="oklch(96% 0.02 220)" />
						<circle data-glint-b cx="380" cy="76" r="4" fill="oklch(76% 0.16 208)" />
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(11% 0.014 255);
		color: oklch(92% 0.012 240);
		font-family: 'Inter Variable', sans-serif;
	}

	.chrome-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 72% 28%, oklch(26% 0.06 235 / 0.35), transparent 52%),
			radial-gradient(circle at 22% 80%, oklch(24% 0.07 305 / 0.25), transparent 50%),
			oklch(11% 0.014 255);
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
		background: oklch(11% 0.014 255 / 0.9);
		border-bottom: 1px solid oklch(26% 0.025 250);
		backdrop-filter: blur(12px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.mercury-orb {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: linear-gradient(135deg, oklch(96% 0.01 230), oklch(70% 0.16 215), oklch(68% 0.18 305));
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
		letter-spacing: 0.02em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		letter-spacing: 0.12em;
		color: oklch(68% 0.03 245);
	}

	.hud-pills {
		display: flex;
		gap: 8px;
	}

	.pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		padding: 5px 10px;
		border: 1px solid oklch(30% 0.03 250);
		border-radius: 999px;
	}

	.pill.cyan {
		border-color: oklch(74% 0.14 215 / 0.55);
		color: oklch(80% 0.13 212);
	}

	.chrome-shell {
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
		letter-spacing: 0.15em;
		color: oklch(76% 0.14 215);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Syne Variable', sans-serif;
		font-weight: 700;
		font-size: clamp(2.2rem, 4.6vw, 3.9rem);
		line-height: 1.02;
		letter-spacing: -0.02em;
		min-height: 2.85em;
		color: oklch(96% 0.01 235);
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(76% 0.02 245);
	}

	.form-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.chrome-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid oklch(34% 0.03 250);
		background: oklch(16% 0.018 255);
		color: oklch(90% 0.015 240);
		font-family: 'Inter Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 500;
		cursor: pointer;
		transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
	}

	.chrome-btn.active {
		background: linear-gradient(135deg, oklch(86% 0.08 215), oklch(82% 0.1 295));
		border-color: transparent;
		color: oklch(12% 0.015 255);
		font-weight: 700;
	}

	.formula-card {
		padding: 16px;
		border-radius: 12px;
		border: 1px solid oklch(28% 0.03 250);
		background: oklch(14% 0.016 255 / 0.9);
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.formula-label {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		color: oklch(64% 0.03 245);
	}

	.formula-card code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
		color: oklch(86% 0.11 215);
	}

	.optic-panel {
		border-radius: 16px;
		border: 1px solid oklch(28% 0.03 250);
		background: oklch(9% 0.012 255);
		padding: 16px;
	}

	.panel-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(66% 0.03 245);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(22% 0.02 250);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 760 / 520;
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
		.chrome-btn:hover:not(.active) {
			border-color: oklch(74% 0.14 215);
			background: oklch(20% 0.024 250);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.chrome-btn {
			transition: none;
		}
	}
</style>
