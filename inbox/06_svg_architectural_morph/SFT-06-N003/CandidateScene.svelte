<script lang="ts">
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/600.css';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface DomeStudy {
		id: string;
		name: string;
		city: string;
		span: string;
		rise: string;
		masonry: string;
		extradosPath: string;
		intradosPath: string;
		thrustArc: string;
		oculusPath: string;
	}

	const DOMES: DomeStudy[] = [
		{
			id: 'pantheon',
			name: 'Hemispheric Coffered',
			city: 'Roma · 126 CE',
			span: '43.3 m',
			rise: '21.6 m',
			masonry: 'Graded Pumice Concrete',
			extradosPath: 'M 140 310 C 140 165 245 104 380 104 C 515 104 620 165 620 310',
			intradosPath: 'M 176 310 C 176 190 264 132 380 132 C 496 132 584 190 584 310',
			thrustArc: 'M 158 310 Q 380 90 602 310',
			oculusPath: 'M 342 106 L 418 106 L 418 124 L 342 124 Z'
		},
		{
			id: 'florence',
			name: 'Pointed Octagonal',
			city: 'Firenze · 1436',
			span: '45.5 m',
			rise: '32.0 m',
			masonry: 'Herringbone Brick Double-Shell',
			extradosPath: 'M 150 310 C 160 190 245 92 380 62 C 515 92 600 190 610 310',
			intradosPath: 'M 186 310 C 196 208 268 124 380 96 C 492 124 564 208 574 310',
			thrustArc: 'M 168 310 Q 380 56 592 310',
			oculusPath: 'M 358 34 L 402 34 L 410 72 L 350 72 Z'
		},
		{
			id: 'double-shell',
			name: 'Ribbed Tambour',
			city: 'Vaticano · 1590',
			span: '42.0 m',
			rise: '29.4 m',
			masonry: 'Travertine Ribs & Iron Chains',
			extradosPath: 'M 162 310 C 166 184 252 96 380 78 C 508 96 594 184 598 310',
			intradosPath: 'M 196 310 C 202 204 274 126 380 110 C 486 126 558 204 564 310',
			thrustArc: 'M 178 310 Q 380 70 582 310',
			oculusPath: 'M 354 44 L 406 44 L 412 84 L 348 84 Z'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeDome = $derived(DOMES[activeIndex] ?? DOMES[0]);

	function selectDome(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const d = DOMES[index];
		if (!svgEl || !d) return;

		const ext = svgEl.querySelector<SVGPathElement>('[data-extrados]');
		const intr = svgEl.querySelector<SVGPathElement>('[data-intrados]');
		const thrust = svgEl.querySelector<SVGPathElement>('[data-thrust]');
		const oculus = svgEl.querySelector<SVGPathElement>('[data-oculus]');

		if (reducedMotion) {
			ext?.setAttribute('d', d.extradosPath);
			intr?.setAttribute('d', d.intradosPath);
			thrust?.setAttribute('d', d.thrustArc);
			oculus?.setAttribute('d', d.oculusPath);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.95, ease: 'power3.inOut' } });
		if (ext) tl.to(ext, { morphSVG: d.extradosPath }, 0);
		if (intr) tl.to(intr, { morphSVG: d.intradosPath }, 0.04);
		if (thrust) tl.to(thrust, { morphSVG: d.thrustArc }, 0.06);
		if (oculus) tl.to(oculus, { morphSVG: d.oculusPath }, 0.08);
	}

	function redrawElevation() {
		if (!svgEl || reducedMotion) return;
		const lines = svgEl.querySelectorAll<SVGElement>('[data-cupola-draw]');
		gsap.fromTo(
			lines,
			{ drawSVG: '0%' },
			{ drawSVG: '100%', duration: 1.4, stagger: 0.05, ease: 'power2.out', overwrite: 'auto' }
		);
	}

	const attachDomeSvg: Attachment<SVGSVGElement> = (node) => {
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
			const strokes = node.querySelectorAll<SVGElement>('[data-cupola-draw]');
			gsap.fromTo(
				strokes,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.5, stagger: 0.05, ease: 'power2.out' }
			);

			const solarDot = node.querySelector<SVGCircleElement>('[data-solar-point]');
			const thrust = node.querySelector<SVGPathElement>('[data-thrust]');
			if (solarDot && thrust) {
				gsap.to(solarDot, {
					duration: 4.2,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut',
					motionPath: { path: thrust, align: thrust, alignOrigin: [0.5, 0.5] }
				});
			}

			const plumb = node.querySelector<SVGLineElement>('[data-plumb-line]');
			if (plumb) {
				gsap.to(plumb, {
					opacity: 0.85,
					duration: 1.8,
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

<div class="alabaster-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="arch-mark" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Studio Cupola</span>
				<span class="brand-sub">ARCHIVIO DI SEZIONI CLASSICE · FIRENZE</span>
			</div>
		</div>
		<div class="top-meta">
			<span class="pill">{activeDome.city}</span>
			<span class="pill ochre">SPAN {activeDome.span}</span>
		</div>
	</header>

	<main class="museum-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">PLATE III · MASONRY SECTION STUDY</p>
				<h1>Equilibrium carved in stone vaults.</h1>
				<p class="hero-lead">
					A dome stands when its line of thrust remains wholly within the middle third of its
					masonry shell. Switch between three classical sections to morph the extrados, intrados,
					and catenary load path.
				</p>

				<div class="dome-controls" role="group" aria-label="Dome elevation studies">
					{#each DOMES as dome, i (dome.id)}
						<button
							type="button"
							class={['study-btn', { active: i === activeIndex }]}
							onclick={() => selectDome(i)}
						>
							{dome.name}
						</button>
					{/each}
					<button type="button" class="outline-btn" onclick={redrawElevation}> Redraw Plate </button>
				</div>

				<dl class="dossier-grid">
					<div class="dossier-item">
						<dt>Clear Span</dt>
						<dd>{activeDome.span}</dd>
					</div>
					<div class="dossier-item">
						<dt>Vault Rise</dt>
						<dd>{activeDome.rise}</dd>
					</div>
					<div class="dossier-item wide">
						<dt>Structural Masonry</dt>
						<dd>{activeDome.masonry}</dd>
					</div>
				</dl>
			</div>

			<div class="plate-card">
				<div class="plate-head">
					<span>TAVOLA 03 — SEZIONE LONGITUDINALE</span>
					<span>SCALA 1:250</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachDomeSvg}
						viewBox="0 0 760 540"
						role="img"
						aria-label="Studio Cupola classical dome architectural section drawing"
					>
						<!-- Baseline & ground datum -->
						<line
							data-cupola-draw
							x1="60"
							y1="472"
							x2="700"
							y2="472"
							stroke="oklch(22% 0.02 62)"
							stroke-width="2"
						/>
						<line
							data-cupola-draw
							x1="96"
							y1="310"
							x2="664"
							y2="310"
							stroke="oklch(56% 0.04 64)"
							stroke-width="1"
							stroke-dasharray="6 5"
						/>

						<!-- Central plumb axis -->
						<line
							data-plumb-line
							data-cupola-draw
							x1="380"
							y1="26"
							x2="380"
							y2="496"
							stroke="oklch(56% 0.12 58)"
							stroke-width="1.2"
							stroke-dasharray="4 6"
							opacity="0.45"
						/>

						<!-- Supporting Masonry Drum & Piers -->
						<path
							data-cupola-draw
							d="M 122 472 L 122 310 L 176 310 L 176 472 Z"
							fill="oklch(88% 0.018 78)"
							stroke="oklch(22% 0.02 62)"
							stroke-width="1.6"
						/>
						<path
							data-cupola-draw
							d="M 584 472 L 584 310 L 638 310 L 638 472 Z"
							fill="oklch(88% 0.018 78)"
							stroke="oklch(22% 0.02 62)"
							stroke-width="1.6"
						/>

						<!-- Interior Nave Colonnade Arches -->
						<path
							data-cupola-draw
							d="M 176 472 L 176 382 C 176 346 244 346 244 382 L 244 472 M 266 472 L 266 382 C 266 346 334 346 334 382 L 334 472 M 426 472 L 426 382 C 426 346 494 346 494 382 L 494 472 M 516 472 L 516 382 C 516 346 584 346 584 382 L 584 472"
							fill="none"
							stroke="oklch(34% 0.02 62)"
							stroke-width="1.4"
						/>

						<!-- Morphable Dome Extrados & Intrados -->
						<path
							data-extrados
							data-cupola-draw
							d={DOMES[0].extradosPath}
							fill="none"
							stroke="oklch(22% 0.02 62)"
							stroke-width="2.4"
						/>
						<path
							data-intrados
							data-cupola-draw
							d={DOMES[0].intradosPath}
							fill="none"
							stroke="oklch(36% 0.03 62)"
							stroke-width="1.8"
						/>

						<!-- Catenary Thrust Arc -->
						<path
							data-thrust
							data-cupola-draw
							d={DOMES[0].thrustArc}
							fill="none"
							stroke="oklch(56% 0.12 58)"
							stroke-width="1.8"
							stroke-dasharray="7 4"
						/>

						<!-- Lantern / Oculus -->
						<path
							data-oculus
							data-cupola-draw
							d={DOMES[0].oculusPath}
							fill="oklch(91% 0.016 80)"
							stroke="oklch(22% 0.02 62)"
							stroke-width="1.6"
						/>

						<!-- Moving meridian / thrust equilibrium marker -->
						<circle
							data-solar-point
							cx="158"
							cy="310"
							r="6"
							fill="oklch(56% 0.12 58)"
							stroke="oklch(95% 0.014 82)"
							stroke-width="2"
						/>

						<text x="116" y="502" class="plate-caption">PIER WEST</text>
						<text x="336" y="502" class="plate-caption">NAVE AXIS</text>
						<text x="582" y="502" class="plate-caption">PIER EAST</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(95% 0.014 82);
		color: oklch(22% 0.02 62);
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
	}

	.alabaster-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 20% 10%, oklch(98% 0.012 84), transparent 52%),
			oklch(95% 0.014 82);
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
		background: oklch(95% 0.014 82 / 0.94);
		border-bottom: 1px solid oklch(80% 0.02 76);
		backdrop-filter: blur(8px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.arch-mark {
		width: 14px;
		height: 14px;
		border-radius: 14px 14px 0 0;
		border: 2px solid oklch(56% 0.12 58);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.08;
	}

	.brand-name {
		font-family: 'Cormorant Garamond', serif;
		font-weight: 600;
		font-size: 1.32rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		letter-spacing: 0.12em;
		color: oklch(46% 0.02 64);
	}

	.top-meta {
		display: flex;
		gap: 8px;
	}

	.pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1px solid oklch(76% 0.02 74);
		color: oklch(34% 0.02 62);
	}

	.pill.ochre {
		border-color: oklch(56% 0.12 58);
		color: oklch(46% 0.11 56);
	}

	.museum-shell {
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
		font-size: 0.72rem;
		letter-spacing: 0.15em;
		color: oklch(52% 0.11 58);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Cormorant Garamond', serif;
		font-weight: 600;
		font-size: clamp(2.5rem, 5vw, 4.3rem);
		line-height: 1.02;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.62;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(38% 0.02 62);
	}

	.dome-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.study-btn,
	.outline-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
		font-size: 0.85rem;
		font-weight: 600;
		border: 1px solid oklch(74% 0.02 74);
		background: oklch(97% 0.01 82);
		color: oklch(24% 0.02 62);
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.study-btn.active {
		background: oklch(24% 0.02 62);
		border-color: oklch(24% 0.02 62);
		color: oklch(96% 0.012 82);
	}

	.outline-btn {
		border-style: dashed;
		color: oklch(48% 0.11 56);
	}

	.dossier-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.dossier-item {
		padding: 14px;
		background: oklch(92% 0.016 80);
		border: 1px solid oklch(82% 0.018 76);
	}

	.dossier-item.wide {
		grid-column: span 2;
	}

	.dossier-item dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(46% 0.02 64);
		margin-bottom: 6px;
	}

	.dossier-item dd {
		margin: 0;
		font-family: 'Cormorant Garamond', serif;
		font-size: 1.25rem;
		font-weight: 600;
	}

	.plate-card {
		background: oklch(92% 0.016 80);
		border: 1px solid oklch(78% 0.02 74);
		padding: 16px;
	}

	.plate-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(44% 0.02 64);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(80% 0.02 76);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 760 / 540;
		overflow: hidden;
		background: oklch(96% 0.012 82);
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.plate-caption {
		fill: oklch(44% 0.02 64);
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
		.study-btn:hover:not(.active),
		.outline-btn:hover {
			border-color: oklch(56% 0.12 58);
			background: oklch(93% 0.016 80);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.study-btn,
		.outline-btn {
			transition: none;
		}
	}
</style>
