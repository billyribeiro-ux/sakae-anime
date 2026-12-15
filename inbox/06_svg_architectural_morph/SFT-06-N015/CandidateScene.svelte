<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { curveCatmullRom, line } from 'd3-shape';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface PhasePreset {
		id: string;
		name: string;
		phaseDeg: string;
		fringeVisibility: string;
		phaseRad: number;
		freqMult: number;
	}

	const PRESETS: PhasePreset[] = [
		{
			id: 'constructive',
			name: '0° Constructive',
			phaseDeg: '0.00 rad',
			fringeVisibility: 'V = 0.998',
			phaseRad: 0,
			freqMult: 1
		},
		{
			id: 'quadrature',
			name: '90° Quadrature',
			phaseDeg: 'π / 2 rad',
			fringeVisibility: 'V = 0.707',
			phaseRad: Math.PI / 2,
			freqMult: 1.25
		},
		{
			id: 'destructive',
			name: '180° Null Fringe',
			phaseDeg: 'π rad',
			fringeVisibility: 'V = 0.012',
			phaseRad: Math.PI,
			freqMult: 1
		}
	];

	const SAMPLES = 48;
	const xScale = scaleLinear().domain([0, SAMPLES - 1]).range([54, 726]);
	const waveGen = line<[number, number]>()
		.x((d) => xScale(d[0]))
		.y((d) => d[1])
		.curve(curveCatmullRom.alpha(0.5));

	function buildWaves(phaseRad: number, freqMult: number) {
		const refPts: [number, number][] = [];
		const testPts: [number, number][] = [];
		const sumPts: [number, number][] = [];
		for (let i = 0; i < SAMPLES; i += 1) {
			const t = (i / (SAMPLES - 1)) * Math.PI * 6;
			const yRef = Math.sin(t) * 52;
			const yTest = Math.sin(t * freqMult + phaseRad) * 52;
			const ySum = (yRef + yTest) * 0.85;
			refPts.push([i, 126 + yRef]);
			testPts.push([i, 230 + yTest]);
			sumPts.push([i, 356 + ySum]);
		}
		return {
			refPath: waveGen(refPts) ?? '',
			testPath: waveGen(testPts) ?? '',
			sumPath: waveGen(sumPts) ?? ''
		};
	}

	const INITIAL_WAVES = buildWaves(PRESETS[0].phaseRad, PRESETS[0].freqMult);

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;
	let pulseTween: gsap.core.Tween | null = null;

	const activePreset = $derived(PRESETS[activeIndex] ?? PRESETS[0]);

	function startWavePulse(node: SVGSVGElement) {
		pulseTween?.kill();
		const dot = node.querySelector<SVGCircleElement>('[data-crest-dot]');
		const sum = node.querySelector<SVGPathElement>('[data-wave-sum]');
		if (!dot || !sum || reducedMotion) return;
		pulseTween = gsap.to(dot, {
			duration: 3.0,
			repeat: -1,
			ease: 'none',
			motionPath: { path: sum, align: sum, alignOrigin: [0.5, 0.5] }
		});
	}

	function selectPreset(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const p = PRESETS[index];
		if (!svgEl || !p) return;

		const next = buildWaves(p.phaseRad, p.freqMult);
		const testEl = svgEl.querySelector<SVGPathElement>('[data-wave-test]');
		const sumEl = svgEl.querySelector<SVGPathElement>('[data-wave-sum]');

		if (reducedMotion) {
			testEl?.setAttribute('d', next.testPath);
			sumEl?.setAttribute('d', next.sumPath);
			return;
		}

		pulseTween?.kill();
		const targetSvg = svgEl;
		const tl = gsap.timeline({
			defaults: { duration: 0.9, ease: 'power3.inOut' },
			onComplete: () => {
				if (targetSvg) startWavePulse(targetSvg);
			}
		});
		if (testEl) tl.to(testEl, { morphSVG: next.testPath }, 0);
		if (sumEl) tl.to(sumEl, { morphSVG: next.sumPath }, 0.05);
	}

	const attachInterferometerSvg: Attachment<SVGSVGElement> = (node) => {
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
			const draws = node.querySelectorAll<SVGElement>('[data-wave-draw]');
			gsap.fromTo(
				draws,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.35, stagger: 0.08, ease: 'power2.out' }
			);
			startWavePulse(node);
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
			pulseTween?.kill();
			pulseTween = null;
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="fizeau-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="fringe-dot" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Fizeau Optics</span>
				<span class="brand-sub">LASER INTERFEROMETRY &amp; FLATS · JENA</span>
			</div>
		</div>
		<div class="top-readouts">
			<span class="pill">{activePreset.phaseDeg}</span>
			<span class="pill cyan">{activePreset.fringeVisibility}</span>
		</div>
	</header>

	<main class="fizeau-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">METROLOGY BENCH · NO. 15</p>
				<h1>Interferometer wave superposition.</h1>
				<p class="hero-lead">
					A Fizeau cavity compares a reference optical flat against a test surface at 632.8 nm.
					Shift the phase delay to morph the test beam and watch the superposed interference fringe
					amplify or cancel.
				</p>

				<div class="phase-controls" role="group" aria-label="Interferometer phase presets">
					{#each PRESETS as preset, i (preset.id)}
						<button
							type="button"
							class={['optic-btn', { active: i === activeIndex }]}
							onclick={() => selectPreset(i)}
						>
							{preset.name}
						</button>
					{/each}
				</div>

				<dl class="bench-specs">
					<div class="spec-box">
						<dt>Phase Shift Δφ</dt>
						<dd>{activePreset.phaseDeg}</dd>
					</div>
					<div class="spec-box">
						<dt>Fringe Visibility</dt>
						<dd>{activePreset.fringeVisibility}</dd>
					</div>
				</dl>
			</div>

			<div class="wave-panel">
				<div class="panel-head">
					<span>CAVITY // {activePreset.name.toUpperCase()}</span>
					<span>λ = 632.8 NM He-Ne</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachInterferometerSvg}
						viewBox="0 0 780 460"
						role="img"
						aria-label="Fizeau Optics optical interferometer wave superposition morph diagram"
					>
						<defs>
							<linearGradient id="fz-sum" x1="0" y1="0" x2="1" y2="0">
								<stop offset="0%" stop-color="oklch(76% 0.16 208)" />
								<stop offset="50%" stop-color="oklch(95% 0.01 240)" />
								<stop offset="100%" stop-color="oklch(72% 0.17 305)" />
							</linearGradient>
						</defs>

						<!-- Zero-crossing baseline axes -->
						<line x1="54" y1="126" x2="726" y2="126" stroke="oklch(26% 0.02 250)" stroke-width="1" stroke-dasharray="4 6" />
						<line x1="54" y1="230" x2="726" y2="230" stroke="oklch(26% 0.02 250)" stroke-width="1" stroke-dasharray="4 6" />
						<line x1="54" y1="356" x2="726" y2="356" stroke="oklch(30% 0.03 250)" stroke-width="1.2" />

						<!-- Reference Wave -->
						<path
							data-wave-draw
							d={INITIAL_WAVES.refPath}
							fill="none"
							stroke="oklch(76% 0.15 212)"
							stroke-width="2"
						/>

						<!-- Phase-Shifted Test Wave -->
						<path
							data-wave-test
							data-wave-draw
							d={INITIAL_WAVES.testPath}
							fill="none"
							stroke="oklch(72% 0.17 305)"
							stroke-width="2"
						/>

						<!-- Superposed Interference Resultant -->
						<path
							data-wave-sum
							data-wave-draw
							d={INITIAL_WAVES.sumPath}
							fill="none"
							stroke="url(#fz-sum)"
							stroke-width="3.2"
						/>

						<!-- Traveling coherent phase crest -->
						<circle data-crest-dot cx="54" cy="356" r="6" fill="oklch(96% 0.02 220)" />

						<text x="54" y="64" class="wave-label">REF BEAM E₁(x)</text>
						<text x="54" y="180" class="wave-label">TEST BEAM E₂(x + Δφ)</text>
						<text x="54" y="294" class="wave-label">SUPERPOSITION E₁ + E₂</text>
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

	.fizeau-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 75% 22%, oklch(24% 0.05 225 / 0.35), transparent 52%),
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
		background: oklch(11% 0.014 255 / 0.92);
		border-bottom: 1px solid oklch(26% 0.025 250);
		backdrop-filter: blur(12px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.fringe-dot {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		border: 2px solid oklch(76% 0.16 208);
		box-shadow: inset 0 0 6px oklch(72% 0.17 305);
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
		color: oklch(66% 0.03 245);
	}

	.top-readouts {
		display: flex;
		gap: 8px;
	}

	.pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border-radius: 999px;
		border: 1px solid oklch(30% 0.03 250);
	}

	.pill.cyan {
		border-color: oklch(76% 0.15 212 / 0.6);
		color: oklch(82% 0.14 212);
	}

	.fizeau-shell {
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
		color: oklch(76% 0.15 212);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Syne Variable', sans-serif;
		font-weight: 700;
		font-size: clamp(2.15rem, 4.5vw, 3.75rem);
		line-height: 1.03;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(76% 0.02 245);
	}

	.phase-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.optic-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border-radius: 999px;
		border: 1px solid oklch(34% 0.03 250);
		background: oklch(16% 0.018 255);
		color: oklch(90% 0.015 240);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.optic-btn.active {
		background: linear-gradient(135deg, oklch(80% 0.14 212), oklch(76% 0.16 305));
		border-color: transparent;
		color: oklch(11% 0.014 255);
		font-weight: 700;
	}

	.bench-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.spec-box {
		padding: 14px;
		border-radius: 12px;
		border: 1px solid oklch(28% 0.03 250);
		background: oklch(14% 0.016 255);
	}

	.spec-box dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(64% 0.03 245);
		margin-bottom: 6px;
	}

	.spec-box dd {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
		color: oklch(86% 0.11 212);
	}

	.wave-panel {
		border-radius: 16px;
		border: 1px solid oklch(28% 0.03 250);
		background: oklch(9% 0.012 255);
		padding: 16px;
	}

	.panel-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(68% 0.03 245);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(22% 0.02 250);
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

	.wave-label {
		fill: oklch(68% 0.03 245);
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
		.optic-btn:hover:not(.active) {
			border-color: oklch(76% 0.15 212);
			background: oklch(20% 0.024 250);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.optic-btn {
			transition: none;
		}
	}
</style>
