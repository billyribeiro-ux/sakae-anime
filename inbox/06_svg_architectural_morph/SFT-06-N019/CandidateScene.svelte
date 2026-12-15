<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface AirfoilSpec {
		id: string;
		name: string;
		clMax: string;
		mach: string;
		foilPath: string;
		camberPath: string;
		upperFlow: string;
		lowerFlow: string;
	}

	const AIRFOILS: AirfoilSpec[] = [
		{
			id: 'naca-0012',
			name: 'NACA 0012',
			clMax: 'Cl 1.42',
			mach: 'M 0.45',
			foilPath:
				'M 140 230 C 140 164 290 154 640 230 C 290 306 140 296 140 230 Z',
			camberPath: 'M 140 230 Q 380 230 640 230',
			upperFlow: 'M 40 186 C 140 180 220 124 380 132 C 520 140 620 186 740 186',
			lowerFlow: 'M 40 274 C 140 280 220 336 380 328 C 520 320 620 274 740 274'
		},
		{
			id: 'naca-2412',
			name: 'NACA 2412',
			clMax: 'Cl 1.68',
			mach: 'M 0.62',
			foilPath:
				'M 140 242 C 142 152 310 126 640 232 C 360 276 154 282 140 242 Z',
			camberPath: 'M 140 242 Q 350 184 640 232',
			upperFlow: 'M 40 180 C 140 162 230 98 390 112 C 530 126 620 182 740 198',
			lowerFlow: 'M 40 280 C 150 288 260 308 420 296 C 540 288 630 264 740 264'
		},
		{
			id: 'sc2-0714',
			name: 'SC(2) Transonic',
			clMax: 'Cl 1.84',
			mach: 'M 0.82',
			foilPath:
				'M 140 236 C 142 162 320 156 500 176 C 570 184 612 212 640 242 C 540 250 470 284 350 292 C 220 300 140 278 140 236 Z',
			camberPath: 'M 140 236 C 280 218 460 206 640 242',
			upperFlow: 'M 40 176 C 150 168 260 124 460 132 C 570 138 640 186 740 208',
			lowerFlow: 'M 40 284 C 150 298 290 330 450 310 C 560 296 640 270 740 270'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;
	let flowTweenA: gsap.core.Tween | null = null;
	let flowTweenB: gsap.core.Tween | null = null;

	const activeFoil = $derived(AIRFOILS[activeIndex] ?? AIRFOILS[0]);

	function startStreamlines(node: SVGSVGElement) {
		flowTweenA?.kill();
		flowTweenB?.kill();
		const dotA = node.querySelector<SVGCircleElement>('[data-flow-top]');
		const dotB = node.querySelector<SVGCircleElement>('[data-flow-bot]');
		const pathA = node.querySelector<SVGPathElement>('[data-upper-flow]');
		const pathB = node.querySelector<SVGPathElement>('[data-lower-flow]');
		if (reducedMotion) return;

		if (dotA && pathA) {
			flowTweenA = gsap.to(dotA, {
				duration: 2.0,
				repeat: -1,
				ease: 'none',
				motionPath: { path: pathA, align: pathA, alignOrigin: [0.5, 0.5] }
			});
		}
		if (dotB && pathB) {
			flowTweenB = gsap.to(dotB, {
				duration: 2.4,
				repeat: -1,
				ease: 'none',
				motionPath: { path: pathB, align: pathB, alignOrigin: [0.5, 0.5] }
			});
		}
	}

	function selectAirfoil(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const a = AIRFOILS[index];
		if (!svgEl || !a) return;

		const foil = svgEl.querySelector<SVGPathElement>('[data-foil]');
		const camber = svgEl.querySelector<SVGPathElement>('[data-camber]');
		const up = svgEl.querySelector<SVGPathElement>('[data-upper-flow]');
		const lo = svgEl.querySelector<SVGPathElement>('[data-lower-flow]');

		if (reducedMotion) {
			foil?.setAttribute('d', a.foilPath);
			camber?.setAttribute('d', a.camberPath);
			up?.setAttribute('d', a.upperFlow);
			lo?.setAttribute('d', a.lowerFlow);
			return;
		}

		flowTweenA?.kill();
		flowTweenB?.kill();
		const targetSvg = svgEl;
		const tl = gsap.timeline({
			defaults: { duration: 0.9, ease: 'power3.inOut' },
			onComplete: () => {
				if (targetSvg) startStreamlines(targetSvg);
			}
		});
		if (foil) tl.to(foil, { morphSVG: a.foilPath }, 0);
		if (camber) tl.to(camber, { morphSVG: a.camberPath }, 0.03);
		if (up) tl.to(up, { morphSVG: a.upperFlow }, 0.05);
		if (lo) tl.to(lo, { morphSVG: a.lowerFlow }, 0.05);
	}

	const attachFoilSvg: Attachment<SVGSVGElement> = (node) => {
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
			const draws = node.querySelectorAll<SVGElement>('[data-naca-draw]');
			gsap.fromTo(
				draws,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.3, stagger: 0.07, ease: 'power2.out' }
			);
			startStreamlines(node);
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
			flowTweenA?.kill();
			flowTweenB?.kill();
			flowTweenA = null;
			flowTweenB = null;
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="naca-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="wing-pip" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">NACA Atelier</span>
				<span class="brand-sub">SUBSONIC &amp; TRANSONIC AIRFOIL LAB · TOULOUSE</span>
			</div>
		</div>
		<div class="top-badges">
			<span class="badge">{activeFoil.clMax}</span>
			<span class="badge cyan">{activeFoil.mach}</span>
		</div>
	</header>

	<main class="naca-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">WIND-TUNNEL SECTION · NO. 19</p>
				<h1>Airfoil camber &amp; laminar flow morph.</h1>
				<p class="hero-lead">
					Wing section curvature accelerates upper-surface airflow to generate lift while managing
					transonic shock drag. Morph across symmetric, cambered, and supercritical profiles to
					inspect streamline deflection.
				</p>

				<div class="foil-controls" role="group" aria-label="Airfoil wing sections">
					{#each AIRFOILS as foil, i (foil.id)}
						<button
							type="button"
							class={['naca-btn', { active: i === activeIndex }]}
							onclick={() => selectAirfoil(i)}
						>
							{foil.name}
						</button>
					{/each}
				</div>

				<dl class="aero-specs">
					<div class="aero-cell">
						<dt>Max Lift Coeff.</dt>
						<dd>{activeFoil.clMax}</dd>
					</div>
					<div class="aero-cell">
						<dt>Design Mach</dt>
						<dd>{activeFoil.mach}</dd>
					</div>
				</dl>
			</div>

			<div class="tunnel-frame">
				<div class="frame-top">
					<span>PROFILE // {activeFoil.name.toUpperCase()}</span>
					<span>RE = 6.0 × 10⁶</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachFoilSvg}
						viewBox="0 0 780 460"
						role="img"
						aria-label="NACA Atelier airfoil wing-section morph diagram"
					>
						<!-- Wind-tunnel chord datum & quarter-chord axis -->
						<line x1="40" y1="230" x2="740" y2="230" stroke="oklch(26% 0.03 245)" stroke-width="1" stroke-dasharray="5 5" />
						<line x1="265" y1="68" x2="265" y2="392" stroke="oklch(28% 0.04 245)" stroke-width="1" stroke-dasharray="3 5" />

						<!-- Upper & Lower Laminar Streamlines -->
						<path
							data-upper-flow
							data-naca-draw
							d={AIRFOILS[0].upperFlow}
							fill="none"
							stroke="oklch(78% 0.15 202 / 0.78)"
							stroke-width="1.8"
						/>
						<path
							data-lower-flow
							data-naca-draw
							d={AIRFOILS[0].lowerFlow}
							fill="none"
							stroke="oklch(68% 0.1 225 / 0.65)"
							stroke-width="1.6"
						/>

						<!-- Morphable Airfoil Cross-Section -->
						<path
							data-foil
							data-naca-draw
							d={AIRFOILS[0].foilPath}
							fill="oklch(78% 0.15 202 / 0.14)"
							stroke="oklch(93% 0.014 220)"
							stroke-width="2.4"
						/>

						<!-- Mean Camber Line -->
						<path
							data-camber
							d={AIRFOILS[0].camberPath}
							fill="none"
							stroke="oklch(78% 0.16 74)"
							stroke-width="1.8"
							stroke-dasharray="6 4"
						/>

						<!-- Live Streamline Airflow Beads -->
						<circle data-flow-top cx="40" cy="186" r="5" fill="oklch(82% 0.15 202)" />
						<circle data-flow-bot cx="40" cy="274" r="4.5" fill="oklch(78% 0.16 74)" />

						<text x="140" y="424" class="naca-label">LEADING EDGE (0%c)</text>
						<text x="236" y="56" class="naca-label">25%c AC</text>
						<text x="560" y="424" class="naca-label">TRAILING EDGE (100%c)</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(11% 0.022 252);
		color: oklch(93% 0.014 220);
		font-family: 'Space Grotesk Variable', sans-serif;
	}

	.naca-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 64% 38%, oklch(20% 0.05 228 / 0.36), transparent 56%),
			oklch(11% 0.022 252);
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
		background: oklch(11% 0.022 252 / 0.92);
		border-bottom: 1px solid oklch(28% 0.035 245);
		backdrop-filter: blur(10px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.wing-pip {
		width: 18px;
		height: 8px;
		border-radius: 10px 2px 2px 10px;
		background: oklch(78% 0.15 202);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.06;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.08rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(68% 0.04 230);
	}

	.top-badges {
		display: flex;
		gap: 8px;
	}

	.badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1px solid oklch(30% 0.04 242);
	}

	.badge.cyan {
		border-color: oklch(78% 0.15 202 / 0.65);
		color: oklch(82% 0.14 202);
	}

	.naca-shell {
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
		color: oklch(78% 0.15 202);
	}

	h1 {
		margin: 0 0 16px;
		font-weight: 700;
		font-size: clamp(2.2rem, 4.5vw, 3.8rem);
		line-height: 1.03;
		letter-spacing: -0.02em;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.6;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(76% 0.03 232);
	}

	.foil-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.naca-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1px solid oklch(34% 0.045 240);
		background: oklch(15% 0.025 250);
		color: oklch(90% 0.02 220);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.naca-btn.active {
		background: oklch(78% 0.15 202);
		border-color: oklch(78% 0.15 202);
		color: oklch(11% 0.022 252);
		font-weight: 700;
	}

	.aero-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.aero-cell {
		padding: 14px;
		border: 1px solid oklch(28% 0.035 245);
		background: oklch(14% 0.024 250);
	}

	.aero-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(68% 0.04 230);
		margin-bottom: 6px;
	}

	.aero-cell dd {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.08rem;
		color: oklch(84% 0.14 74);
	}

	.tunnel-frame {
		border: 1px solid oklch(30% 0.04 244);
		background: oklch(9% 0.02 252);
		padding: 16px;
	}

	.frame-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: oklch(72% 0.06 218);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(24% 0.03 246);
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

	.naca-label {
		fill: oklch(68% 0.04 230);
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
		.naca-btn:hover:not(.active) {
			border-color: oklch(78% 0.15 202);
			background: oklch(19% 0.035 245);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.naca-btn {
			transition: none;
		}
	}
</style>
