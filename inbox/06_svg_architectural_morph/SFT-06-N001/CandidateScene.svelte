<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource/instrument-serif/400-italic.css';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface LensSpec {
		id: string;
		label: string;
		focal: string;
		squeeze: string;
		tStop: string;
		elements: string;
		minFocus: string;
		flare: string;
		frontCylPath: string;
		relayPath: string;
		rearGroupPath: string;
		upperRay: string;
		lowerRay: string;
		irisRadius: number;
		focusRingX: number;
	}

	const LENSES: LensSpec[] = [
		{
			id: 'kw-40',
			label: '40mm T2.0',
			focal: '40 mm',
			squeeze: '2.00x',
			tStop: 'T2.0',
			elements: '11 / 8 Groups',
			minFocus: '0.68 m',
			flare: 'Amber Tungsten Streak',
			frontCylPath: 'M 155 110 C 122 165 122 275 155 330 L 208 320 C 185 268 185 172 208 120 Z',
			relayPath: 'M 332 146 C 362 185 362 255 332 294 L 372 294 C 392 255 392 185 372 146 Z',
			rearGroupPath: 'M 548 164 C 528 198 528 242 548 276 L 596 270 C 610 242 610 198 596 170 Z',
			upperRay: 'M 52 138 L 146 138 L 202 152 L 348 176 L 456 196 L 570 184 L 716 218',
			lowerRay: 'M 52 302 L 146 302 L 202 288 L 348 264 L 456 244 L 570 256 L 716 222',
			irisRadius: 46,
			focusRingX: 258
		},
		{
			id: 'kw-75',
			label: '75mm T1.8',
			focal: '75 mm',
			squeeze: '2.00x',
			tStop: 'T1.8',
			elements: '13 / 9 Groups',
			minFocus: '0.85 m',
			flare: 'Warm Gold Anamorphic',
			frontCylPath: 'M 138 100 C 102 162 102 278 138 340 L 198 332 C 166 274 166 166 198 108 Z',
			relayPath: 'M 312 136 C 348 182 348 258 312 304 L 364 300 C 394 256 394 184 364 140 Z',
			rearGroupPath: 'M 562 156 C 538 194 538 246 562 284 L 614 274 C 632 244 632 196 614 166 Z',
			upperRay: 'M 52 124 L 128 124 L 188 144 L 336 162 L 456 184 L 584 176 L 716 216',
			lowerRay: 'M 52 316 L 128 316 L 188 296 L 336 278 L 456 256 L 584 264 L 716 224',
			irisRadius: 56,
			focusRingX: 286
		},
		{
			id: 'kw-100',
			label: '100mm Macro',
			focal: '100 mm',
			squeeze: '1.85x',
			tStop: 'T2.4',
			elements: '14 / 10 Groups',
			minFocus: '0.42 m',
			flare: 'Silver Halide Halo',
			frontCylPath: 'M 176 122 C 154 172 154 268 176 318 L 228 312 C 214 266 214 174 228 128 Z',
			relayPath: 'M 358 154 C 386 188 386 252 358 286 L 404 282 C 420 250 420 190 404 158 Z',
			rearGroupPath: 'M 530 172 C 514 200 514 240 530 268 L 578 264 C 590 238 590 202 578 176 Z',
			upperRay: 'M 52 150 L 166 150 L 222 162 L 378 188 L 456 206 L 552 196 L 716 219',
			lowerRay: 'M 52 290 L 166 290 L 222 278 L 378 252 L 456 234 L 552 244 L 716 221',
			irisRadius: 34,
			focusRingX: 314
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let redrawCount = $state(1);
	let svgEl: SVGSVGElement | null = null;

	const activeLens = $derived(LENSES[activeIndex] ?? LENSES[0]);

	function selectLens(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const spec = LENSES[index];
		if (!svgEl || !spec) return;

		const frontEl = svgEl.querySelector<SVGPathElement>('[data-front-cyl]');
		const relayEl = svgEl.querySelector<SVGPathElement>('[data-relay-group]');
		const rearEl = svgEl.querySelector<SVGPathElement>('[data-rear-group]');
		const rayTop = svgEl.querySelector<SVGPathElement>('[data-ray-top]');
		const rayBot = svgEl.querySelector<SVGPathElement>('[data-ray-bot]');
		const irisTop = svgEl.querySelector<SVGLineElement>('[data-iris-top]');
		const irisBot = svgEl.querySelector<SVGLineElement>('[data-iris-bot]');
		const focusMarker = svgEl.querySelector<SVGGElement>('[data-focus-carriage]');

		if (reducedMotion) {
			frontEl?.setAttribute('d', spec.frontCylPath);
			relayEl?.setAttribute('d', spec.relayPath);
			rearEl?.setAttribute('d', spec.rearGroupPath);
			rayTop?.setAttribute('d', spec.upperRay);
			rayBot?.setAttribute('d', spec.lowerRay);
			irisTop?.setAttribute('y2', String(220 - spec.irisRadius));
			irisBot?.setAttribute('y1', String(220 + spec.irisRadius));
			if (focusMarker) {
				focusMarker.setAttribute('transform', `translate(${spec.focusRingX}, 0)`);
			}
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.inOut' } });
		if (frontEl) tl.to(frontEl, { morphSVG: spec.frontCylPath }, 0);
		if (relayEl) tl.to(relayEl, { morphSVG: spec.relayPath }, 0.04);
		if (rearEl) tl.to(rearEl, { morphSVG: spec.rearGroupPath }, 0.08);
		if (rayTop) tl.to(rayTop, { morphSVG: spec.upperRay }, 0.04);
		if (rayBot) tl.to(rayBot, { morphSVG: spec.lowerRay }, 0.04);
		if (irisTop) tl.to(irisTop, { attr: { y2: 220 - spec.irisRadius } }, 0.06);
		if (irisBot) tl.to(irisBot, { attr: { y1: 220 + spec.irisRadius } }, 0.06);
		if (focusMarker) tl.to(focusMarker, { x: spec.focusRingX - LENSES[0].focusRingX }, 0);
	}

	function replayBlueprintDraw() {
		redrawCount += 1;
		if (!svgEl || reducedMotion) return;
		const strokes = svgEl.querySelectorAll<SVGElement>('[data-draw-line]');
		gsap.fromTo(
			strokes,
			{ drawSVG: '0%' },
			{ drawSVG: '100%', duration: 1.35, stagger: 0.045, ease: 'power2.out', overwrite: 'auto' }
		);
	}

	const attachLensBlueprint: Attachment<SVGSVGElement> = (node) => {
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
			const drawLines = node.querySelectorAll<SVGElement>('[data-draw-line]');
			gsap.fromTo(
				drawLines,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.5, stagger: 0.05, ease: 'power3.out' }
			);

			const topPhoton = node.querySelector<SVGCircleElement>('[data-photon-top]');
			const botPhoton = node.querySelector<SVGCircleElement>('[data-photon-bot]');
			const rayTop = node.querySelector<SVGPathElement>('[data-ray-top]');
			const rayBot = node.querySelector<SVGPathElement>('[data-ray-bot]');

			if (topPhoton && rayTop) {
				gsap.to(topPhoton, {
					duration: 2.8,
					repeat: -1,
					ease: 'none',
					motionPath: { path: rayTop, align: rayTop, alignOrigin: [0.5, 0.5] }
				});
			}

			if (botPhoton && rayBot) {
				gsap.to(botPhoton, {
					duration: 2.8,
					delay: 0.9,
					repeat: -1,
					ease: 'none',
					motionPath: { path: rayBot, align: rayBot, alignOrigin: [0.5, 0.5] }
				});
			}

			const scanLine = node.querySelector<SVGLineElement>('[data-optical-scan]');
			if (scanLine) {
				gsap.fromTo(
					scanLine,
					{ attr: { x1: 92, x2: 92 }, opacity: 0.2 },
					{
						attr: { x1: 716, x2: 716 },
						opacity: 0.65,
						duration: 3.6,
						ease: 'sine.inOut',
						yoyo: true,
						repeat: -1
					}
				);
			}

			const gatePulse = node.querySelector<SVGRectElement>('[data-film-gate]');
			if (gatePulse) {
				gsap.to(gatePulse, {
					opacity: 0.95,
					duration: 1.4,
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

<div class="noir-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="brand-dot" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Kamera Werft</span>
				<span class="brand-sub">OPTISCHE ANSTALT · MÜNCHEN · 35MM ANAMORPHIC</span>
			</div>
		</div>
		<div class="status-strip">
			<span class="mono-badge">{activeLens.focal}</span>
			<span class="mono-badge accent">{activeLens.squeeze} SQUEEZE</span>
		</div>
	</header>

	<main class="page-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">OPTICAL BLUEPRINT PLATE · NO. 01</p>
				<h1>Anamorphic glass, cut in section.</h1>
				<p class="hero-lead">
					Every cylindrical front doublet is ground to compress a 2.39:1 widescreen horizon onto
					standard 35mm academy perforations. Switch focal groups to morph the meniscus curvature
					and live marginal ray trace.
				</p>

				<div class="controls-row" role="group" aria-label="Focal length presets">
					{#each LENSES as lens, i (lens.id)}
						<button
							type="button"
							class={['preset-btn', { active: i === activeIndex }]}
							onclick={() => selectLens(i)}
						>
							{lens.label}
						</button>
					{/each}
					<button type="button" class="ghost-btn" onclick={replayBlueprintDraw}>
						Redraw ({redrawCount})
					</button>
				</div>

				<dl class="spec-grid">
					<div class="spec-cell">
						<dt>Aperture</dt>
						<dd>{activeLens.tStop}</dd>
					</div>
					<div class="spec-cell">
						<dt>Construction</dt>
						<dd>{activeLens.elements}</dd>
					</div>
					<div class="spec-cell">
						<dt>Close Focus</dt>
						<dd>{activeLens.minFocus}</dd>
					</div>
					<div class="spec-cell">
						<dt>Flare Profile</dt>
						<dd>{activeLens.flare}</dd>
					</div>
				</dl>
			</div>

			<div class="blueprint-frame">
				<div class="frame-header">
					<span>FIG. 01 — AXIAL CROSS-SECTION</span>
					<span>SCALE 1:1 · PL MOUNT</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachLensBlueprint}
						viewBox="0 0 800 440"
						role="img"
						aria-label="Kamera Werft 35mm anamorphic lens blueprint cross-section"
					>
						<defs>
							<pattern id="kw-grid" width="40" height="40" patternUnits="userSpaceOnUse">
								<path
									d="M 40 0 L 0 0 0 40"
									fill="none"
									stroke="oklch(28% 0.012 65)"
									stroke-width="0.6"
								/>
							</pattern>
							<linearGradient id="kw-glass" x1="0" y1="0" x2="1" y2="1">
								<stop offset="0%" stop-color="oklch(76% 0.14 68 / 0.26)" />
								<stop offset="50%" stop-color="oklch(92% 0.02 75 / 0.08)" />
								<stop offset="100%" stop-color="oklch(76% 0.14 68 / 0.18)" />
							</linearGradient>
						</defs>

						<rect x="0" y="0" width="800" height="440" fill="url(#kw-grid)" />

						<!-- Optical axis -->
						<line
							data-draw-line
							x1="36"
							y1="220"
							x2="758"
							y2="220"
							stroke="oklch(52% 0.04 68)"
							stroke-width="1"
							stroke-dasharray="8 6"
						/>

						<!-- Outer anodized barrel housing -->
						<path
							data-draw-line
							d="M 102 82 L 424 82 L 444 106 L 642 106 L 642 140 L 682 140 L 682 300 L 642 300 L 642 334 L 444 334 L 424 358 L 102 358 Z"
							fill="none"
							stroke="oklch(86% 0.02 72)"
							stroke-width="1.6"
						/>
						<path
							data-draw-line
							d="M 102 98 L 418 98 M 102 342 L 418 342"
							fill="none"
							stroke="oklch(48% 0.02 68)"
							stroke-width="1"
						/>

						<!-- Focus gear carriage -->
						<g data-focus-carriage>
							<rect
								data-draw-line
								x="258"
								y="68"
								width="52"
								height="14"
								fill="none"
								stroke="oklch(76% 0.14 68)"
								stroke-width="1.2"
							/>
							<rect
								data-draw-line
								x="258"
								y="358"
								width="52"
								height="14"
								fill="none"
								stroke="oklch(76% 0.14 68)"
								stroke-width="1.2"
							/>
						</g>

						<!-- Morphable Glass Elements -->
						<path
							data-front-cyl
							data-draw-line
							d={LENSES[0].frontCylPath}
							fill="url(#kw-glass)"
							stroke="oklch(84% 0.11 70)"
							stroke-width="1.8"
						/>
						<path
							data-relay-group
							data-draw-line
							d={LENSES[0].relayPath}
							fill="url(#kw-glass)"
							stroke="oklch(88% 0.04 75)"
							stroke-width="1.6"
						/>
						<path
							data-rear-group
							data-draw-line
							d={LENSES[0].rearGroupPath}
							fill="url(#kw-glass)"
							stroke="oklch(84% 0.11 70)"
							stroke-width="1.6"
						/>

						<!-- Iris Diaphragm -->
						<line
							data-iris-top
							x1="456"
							y1="108"
							x2="456"
							y2={220 - LENSES[0].irisRadius}
							stroke="oklch(76% 0.14 68)"
							stroke-width="3"
						/>
						<line
							data-iris-bot
							x1="456"
							y1={220 + LENSES[0].irisRadius}
							x2="456"
							y2="332"
							stroke="oklch(76% 0.14 68)"
							stroke-width="3"
						/>

						<!-- 35mm Film Gate Plane -->
						<rect
							data-film-gate
							x="714"
							y="168"
							width="8"
							height="104"
							fill="oklch(76% 0.14 68)"
							opacity="0.45"
						/>
						<line
							data-draw-line
							x1="718"
							y1="120"
							x2="718"
							y2="320"
							stroke="oklch(76% 0.14 68)"
							stroke-width="1.4"
						/>

						<!-- Ray paths -->
						<path
							data-ray-top
							data-draw-line
							d={LENSES[0].upperRay}
							fill="none"
							stroke="oklch(78% 0.15 66)"
							stroke-width="1.5"
						/>
						<path
							data-ray-bot
							data-draw-line
							d={LENSES[0].lowerRay}
							fill="none"
							stroke="oklch(78% 0.15 66)"
							stroke-width="1.5"
						/>

						<!-- Ambient optical scanline -->
						<line
							data-optical-scan
							x1="92"
							y1="72"
							x2="92"
							y2="368"
							stroke="oklch(76% 0.14 68)"
							stroke-width="1"
							opacity="0.35"
						/>

						<!-- Animated photon packets on motion paths -->
						<circle data-photon-top cx="52" cy="138" r="4.5" fill="oklch(92% 0.12 76)" />
						<circle data-photon-bot cx="52" cy="302" r="4.5" fill="oklch(92% 0.12 76)" />

						<!-- Dimension annotations -->
						<text x="148" y="392" class="svg-label">G1 CYLINDRICAL</text>
						<text x="328" y="392" class="svg-label">G2 RELAY</text>
						<text x="440" y="392" class="svg-label">IRIS</text>
						<text x="688" y="392" class="svg-label">35MM GATE</text>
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

	.noir-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 75% 22%, oklch(24% 0.04 64 / 0.35), transparent 55%),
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

	.brand-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: oklch(76% 0.14 68);
		box-shadow: 0 0 12px oklch(76% 0.14 68 / 0.7);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.1;
	}

	.brand-name {
		font-family: 'Instrument Serif', serif;
		font-size: 1.25rem;
		letter-spacing: 0.02em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		color: oklch(68% 0.02 70);
	}

	.status-strip {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.mono-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		padding: 5px 10px;
		border: 1px solid oklch(32% 0.015 65);
		color: oklch(84% 0.02 75);
	}

	.mono-badge.accent {
		border-color: oklch(76% 0.14 68 / 0.55);
		color: oklch(82% 0.13 70);
	}

	.page-shell {
		max-width: 1380px;
		margin: 0 auto;
		padding: clamp(24px, 4vw, 56px) clamp(16px, 3vw, 36px) 56px;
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
		font-size: 0.75rem;
		letter-spacing: 0.16em;
		color: oklch(76% 0.14 68);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Instrument Serif', serif;
		font-weight: 400;
		font-size: clamp(2.5rem, 5vw, 4.4rem);
		line-height: 1.02;
		min-height: 2.85em;
		color: oklch(95% 0.012 78);
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 1rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 52ch;
		color: oklch(76% 0.018 72);
	}

	.controls-row {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 28px;
	}

	.preset-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		letter-spacing: 0.06em;
		border: 1px solid oklch(34% 0.018 65);
		background: oklch(16% 0.01 60);
		color: oklch(88% 0.015 75);
		cursor: pointer;
		transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
	}

	.preset-btn.active {
		background: oklch(76% 0.14 68);
		border-color: oklch(76% 0.14 68);
		color: oklch(12% 0.008 60);
		font-weight: 600;
	}

	.ghost-btn {
		border-style: dashed;
		color: oklch(76% 0.14 68);
	}

	.spec-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.spec-cell {
		padding: 14px;
		border: 1px solid oklch(26% 0.012 65);
		background: oklch(15% 0.01 60 / 0.85);
	}

	.spec-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: oklch(64% 0.02 68);
		margin-bottom: 6px;
	}

	.spec-cell dd {
		margin: 0;
		font-size: 0.98rem;
		color: oklch(93% 0.012 75);
	}

	.blueprint-frame {
		border: 1px solid oklch(30% 0.015 65);
		background: oklch(10% 0.008 60);
		padding: 16px;
	}

	.frame-header {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(68% 0.02 70);
		padding-bottom: 12px;
		border-bottom: 1px solid oklch(24% 0.012 65);
		margin-bottom: 14px;
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 800 / 440;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.svg-label {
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
		.preset-btn:hover:not(.active),
		.ghost-btn:hover {
			border-color: oklch(76% 0.14 68);
			background: oklch(20% 0.018 65);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.preset-btn,
		.ghost-btn {
			transition: none;
		}
	}
</style>
