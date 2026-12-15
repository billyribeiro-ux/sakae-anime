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

	interface GlassMedium {
		id: string;
		name: string;
		abbe: string;
		indexNd: string;
		prismPath: string;
		rays: [string, string, string, string, string];
	}

	const MEDIA: GlassMedium[] = [
		{
			id: 'bk7',
			name: 'Crown BK7',
			abbe: 'Vd = 64.2',
			indexNd: 'n = 1.517',
			prismPath: 'M 340 84 L 496 368 L 184 368 Z',
			rays: [
				'M 42 260 L 258 232 L 420 228 L 738 194',
				'M 42 260 L 258 232 L 426 240 L 738 234',
				'M 42 260 L 258 232 L 432 252 L 738 274',
				'M 42 260 L 258 232 L 438 264 L 738 314',
				'M 42 260 L 258 232 L 444 276 L 738 354'
			]
		},
		{
			id: 'sf11',
			name: 'Dense Flint SF11',
			abbe: 'Vd = 25.8',
			indexNd: 'n = 1.785',
			prismPath: 'M 340 68 L 516 376 L 164 376 Z',
			rays: [
				'M 42 260 L 250 232 L 426 220 L 738 148',
				'M 42 260 L 250 232 L 434 238 L 738 210',
				'M 42 260 L 250 232 L 442 256 L 738 272',
				'M 42 260 L 250 232 L 450 274 L 738 334',
				'M 42 260 L 250 232 L 458 292 L 738 396'
			]
		},
		{
			id: 'diamond',
			name: 'Optical Diamond',
			abbe: 'Vd = 55.3',
			indexNd: 'n = 2.418',
			prismPath: 'M 340 96 L 478 238 L 340 384 L 202 238 Z',
			rays: [
				'M 42 260 L 232 232 L 438 202 L 738 106',
				'M 42 260 L 232 232 L 444 224 L 738 186',
				'M 42 260 L 232 232 L 450 246 L 738 268',
				'M 42 260 L 232 232 L 444 268 L 738 350',
				'M 42 260 L 232 232 L 434 290 L 738 424'
			]
		}
	];

	const RAY_COLORS = [
		'oklch(68% 0.22 28)',
		'oklch(82% 0.18 88)',
		'oklch(76% 0.18 148)',
		'oklch(74% 0.17 215)',
		'oklch(66% 0.22 315)'
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;
	let photonTweens: gsap.core.Tween[] = [];

	const activeMedium = $derived(MEDIA[activeIndex] ?? MEDIA[0]);

	function clearPhotons() {
		photonTweens.forEach((tw) => tw.kill());
		photonTweens = [];
	}

	function startPhotons(node: SVGSVGElement) {
		clearPhotons();
		if (reducedMotion) return;
		const rays = node.querySelectorAll<SVGPathElement>('[data-spec-ray]');
		const dots = node.querySelectorAll<SVGCircleElement>('[data-spec-photon]');
		dots.forEach((dot, idx) => {
			const ray = rays[idx * 2];
			if (!ray) return;
			const tw = gsap.to(dot, {
				duration: 2.6 + idx * 0.25,
				delay: idx * 0.4,
				repeat: -1,
				ease: 'none',
				motionPath: { path: ray, align: ray, alignOrigin: [0.5, 0.5] }
			});
			photonTweens.push(tw);
		});
	}

	function selectMedium(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const m = MEDIA[index];
		if (!svgEl || !m) return;

		const prism = svgEl.querySelector<SVGPathElement>('[data-prism-body]');
		const rays = svgEl.querySelectorAll<SVGPathElement>('[data-spec-ray]');

		if (reducedMotion) {
			prism?.setAttribute('d', m.prismPath);
			rays.forEach((el, idx) => {
				if (m.rays[idx]) el.setAttribute('d', m.rays[idx]);
			});
			return;
		}

		clearPhotons();
		const targetSvg = svgEl;
		const tl = gsap.timeline({
			defaults: { duration: 0.9, ease: 'power3.inOut' },
			onComplete: () => {
				if (targetSvg) startPhotons(targetSvg);
			}
		});
		if (prism) tl.to(prism, { morphSVG: m.prismPath }, 0);
		rays.forEach((el, idx) => {
			const targetRay = m.rays[idx];
			if (targetRay) tl.to(el, { morphSVG: targetRay }, 0.03 + idx * 0.02);
		});
	}

	const attachDispersionSvg: Attachment<SVGSVGElement> = (node) => {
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
			const draws = node.querySelectorAll<SVGElement>('[data-fresnel-draw]');
			gsap.fromTo(
				draws,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.35, stagger: 0.06, ease: 'power2.out' }
			);
			startPhotons(node);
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
			clearPhotons();
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="fresnel-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="spectrum-bar" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Fresnel Pavillon</span>
				<span class="brand-sub">SPECTRAL DISPERSION OPTICS · PARIS</span>
			</div>
		</div>
		<div class="top-chips">
			<span class="chip">{activeMedium.indexNd}</span>
			<span class="chip prism">{activeMedium.abbe}</span>
		</div>
	</header>

	<main class="fresnel-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">CAUCHY DISPERSION · PLATE 20</p>
				<h1>Spectral dispersion through glass.</h1>
				<p class="hero-lead">
					Shorter violet wavelengths experience a higher refractive index than long crimson rays,
					fanning collimated white light into a calibrated spectrum. Switch optical media to morph
					the prism geometry and dispersion angle.
				</p>

				<div class="medium-controls" role="group" aria-label="Optical glass media">
					{#each MEDIA as med, i (med.id)}
						<button
							type="button"
							class={['fresnel-btn', { active: i === activeIndex }]}
							onclick={() => selectMedium(i)}
						>
							{med.name}
						</button>
					{/each}
				</div>

				<dl class="glass-specs">
					<div class="glass-cell">
						<dt>Refractive Index</dt>
						<dd>{activeMedium.indexNd}</dd>
					</div>
					<div class="glass-cell">
						<dt>Abbe Number</dt>
						<dd>{activeMedium.abbe}</dd>
					</div>
				</dl>
			</div>

			<div class="bench-stage">
				<div class="stage-top">
					<span>MEDIUM // {activeMedium.name.toUpperCase()}</span>
					<span>420 NM — 650 NM</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachDispersionSvg}
						viewBox="0 0 780 480"
						role="img"
						aria-label="Fresnel Pavillon spectral dispersion ray diagram"
					>
						<defs>
							<linearGradient id="fp-prism" x1="0" y1="0" x2="1" y2="1">
								<stop offset="0%" stop-color="oklch(82% 0.14 210 / 0.2)" />
								<stop offset="50%" stop-color="oklch(96% 0.01 280 / 0.1)" />
								<stop offset="100%" stop-color="oklch(70% 0.2 330 / 0.24)" />
							</linearGradient>
						</defs>

						<!-- Optical bench baseline -->
						<line x1="36" y1="240" x2="744" y2="240" stroke="oklch(24% 0.02 285)" stroke-width="1" stroke-dasharray="4 6" />

						<!-- Five Dispersed Spectral Rays -->
						{#each MEDIA[0].rays as rayD, idx (RAY_COLORS[idx])}
							<path
								data-spec-ray
								data-fresnel-draw
								d={rayD}
								fill="none"
								stroke={RAY_COLORS[idx]}
								stroke-width="2.4"
								stroke-linecap="round"
							/>
						{/each}

						<!-- Collimated White Incident Beam -->
						<line
							data-fresnel-draw
							x1="42"
							y1="260"
							x2="258"
							y2="232"
							stroke="oklch(98% 0.005 280)"
							stroke-width="4"
							stroke-linecap="round"
						/>

						<!-- Morphable Optical Prism Body -->
						<path
							data-prism-body
							data-fresnel-draw
							d={MEDIA[0].prismPath}
							fill="url(#fp-prism)"
							stroke="oklch(90% 0.04 260)"
							stroke-width="2.2"
						/>

						<!-- Live Chromatic Photon Pulses -->
						<circle data-spec-photon cx="42" cy="260" r="5" fill={RAY_COLORS[0]} />
						<circle data-spec-photon cx="42" cy="260" r="5" fill={RAY_COLORS[2]} />
						<circle data-spec-photon cx="42" cy="260" r="5" fill={RAY_COLORS[4]} />

						<text x="42" y="446" class="fp-label">COLLIMATED WHITE SOURCE</text>
						<text x="582" y="446" class="fp-label">DISPERSED SPECTRUM</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(12% 0.018 285);
		color: oklch(95% 0.01 280);
		font-family: 'Bricolage Grotesque Variable', sans-serif;
	}

	.fresnel-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 72% 30%, oklch(24% 0.07 325 / 0.3), transparent 52%),
			radial-gradient(circle at 26% 76%, oklch(22% 0.07 215 / 0.28), transparent 52%),
			oklch(12% 0.018 285);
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
		background: oklch(12% 0.018 285 / 0.92);
		border-bottom: 1px solid oklch(28% 0.03 285);
		backdrop-filter: blur(12px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.spectrum-bar {
		width: 20px;
		height: 8px;
		border-radius: 999px;
		background: linear-gradient(90deg, oklch(68% 0.22 28), oklch(82% 0.18 88), oklch(74% 0.17 215), oklch(66% 0.22 315));
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.06;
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
		color: oklch(70% 0.03 280);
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
		border: 1px solid oklch(32% 0.03 285);
	}

	.chip.prism {
		border-color: oklch(72% 0.18 330 / 0.6);
		color: oklch(82% 0.15 330);
	}

	.fresnel-shell {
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
		color: oklch(78% 0.16 210);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Syne Variable', sans-serif;
		font-weight: 700;
		font-size: clamp(2.2rem, 4.6vw, 3.85rem);
		line-height: 1.03;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(78% 0.02 280);
	}

	.medium-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.fresnel-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid oklch(34% 0.035 285);
		background: oklch(16% 0.022 285);
		color: oklch(92% 0.012 280);
		font-family: 'Bricolage Grotesque Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.fresnel-btn.active {
		background: linear-gradient(135deg, oklch(74% 0.17 215), oklch(68% 0.22 330));
		border-color: transparent;
		color: oklch(11% 0.015 285);
		font-weight: 700;
	}

	.glass-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.glass-cell {
		padding: 14px;
		border-radius: 14px;
		border: 1px solid oklch(28% 0.03 285);
		background: oklch(15% 0.02 285);
	}

	.glass-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(68% 0.03 280);
		margin-bottom: 6px;
	}

	.glass-cell dd {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.05rem;
		color: oklch(86% 0.12 210);
	}

	.bench-stage {
		border-radius: 18px;
		border: 1px solid oklch(30% 0.035 285);
		background: oklch(9% 0.014 285);
		padding: 16px;
	}

	.stage-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(70% 0.03 280);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(24% 0.025 285);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 780 / 480;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.fp-label {
		fill: oklch(68% 0.03 280);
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
		.fresnel-btn:hover:not(.active) {
			border-color: oklch(74% 0.17 215);
			background: oklch(20% 0.03 285);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.fresnel-btn {
			transition: none;
		}
	}
</style>
