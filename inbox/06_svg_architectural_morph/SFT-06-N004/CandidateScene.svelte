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

	interface TrussConfig {
		id: string;
		name: string;
		code: string;
		span: string;
		loadClass: string;
		steelGrade: string;
		topChord: string;
		webMembers: string;
		momentCurve: string;
	}

	const TRUSSES: TrussConfig[] = [
		{
			id: 'pratt',
			name: 'Pratt Tension',
			code: 'TB-09-PR',
			span: '64.0 m',
			loadClass: '420 kN/m',
			steelGrade: 'S355J2',
			topChord: 'M 70 310 L 160 150 L 640 150 L 730 310',
			webMembers:
				'M 160 150 L 160 310 L 280 150 L 280 310 L 400 150 L 400 310 L 520 150 L 520 310 L 640 150 L 640 310',
			momentCurve: 'M 70 350 Q 400 428 730 350'
		},
		{
			id: 'warren',
			name: 'Warren Zigzag',
			code: 'TB-09-WR',
			span: '72.0 m',
			loadClass: '485 kN/m',
			steelGrade: 'S460ML',
			topChord: 'M 70 310 L 130 140 L 670 140 L 730 310',
			webMembers:
				'M 130 140 L 220 310 L 310 140 L 400 310 L 490 140 L 580 310 L 670 140',
			momentCurve: 'M 70 350 Q 400 410 730 350'
		},
		{
			id: 'bowstring',
			name: 'Bowstring Arch',
			code: 'TB-09-BW',
			span: '88.0 m',
			loadClass: '540 kN/m',
			steelGrade: 'S460QL',
			topChord: 'M 70 310 Q 400 48 730 310',
			webMembers:
				'M 170 218 L 170 310 L 270 162 L 270 310 L 400 130 L 400 310 L 530 162 L 530 310 L 630 218 L 630 310',
			momentCurve: 'M 70 350 Q 400 385 730 350'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeTruss = $derived(TRUSSES[activeIndex] ?? TRUSSES[0]);

	function selectTruss(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const t = TRUSSES[index];
		if (!svgEl || !t) return;

		const chord = svgEl.querySelector<SVGPathElement>('[data-top-chord]');
		const web = svgEl.querySelector<SVGPathElement>('[data-web-members]');
		const moment = svgEl.querySelector<SVGPathElement>('[data-moment-curve]');

		if (reducedMotion) {
			chord?.setAttribute('d', t.topChord);
			web?.setAttribute('d', t.webMembers);
			moment?.setAttribute('d', t.momentCurve);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.85, ease: 'power3.inOut' } });
		if (chord) tl.to(chord, { morphSVG: t.topChord }, 0);
		if (web) tl.to(web, { morphSVG: t.webMembers }, 0.04);
		if (moment) tl.to(moment, { morphSVG: t.momentCurve }, 0.06);
	}

	const attachTrussSvg: Attachment<SVGSVGElement> = (node) => {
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
			const beams = node.querySelectorAll<SVGElement>('[data-truss-draw]');
			gsap.fromTo(
				beams,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.2, stagger: 0.06, ease: 'power2.out' }
			);

			const carriage = node.querySelector<SVGGElement>('[data-load-carriage]');
			const chord = node.querySelector<SVGPathElement>('[data-top-chord]');
			if (carriage && chord) {
				gsap.to(carriage, {
					duration: 3.2,
					repeat: -1,
					yoyo: true,
					ease: 'power1.inOut',
					motionPath: { path: chord, align: chord, alignOrigin: [0.5, 0.5] }
				});
			}

			const stressPulse = node.querySelector<SVGPathElement>('[data-moment-curve]');
			if (stressPulse) {
				gsap.to(stressPulse, {
					strokeDashoffset: -48,
					duration: 2.2,
					repeat: -1,
					ease: 'none'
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

<div class="brut-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="hazard-block" aria-hidden="true">09</span>
			<div class="brand-text">
				<span class="brand-name">Trägerbau 09</span>
				<span class="brand-sub">STAHLBAU &amp; STATIK · DORTMUND</span>
			</div>
		</div>
		<div class="top-tags">
			<span class="tag">{activeTruss.code}</span>
			<span class="tag signal">{activeTruss.steelGrade}</span>
		</div>
	</header>

	<main class="brut-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">STRUCTURAL STATICS · SPEC 04</p>
				<h1>Steel trusses under live load.</h1>
				<p class="hero-lead">
					Triangulated steel chords resolve massive vertical shear into pure axial compression and
					tension. Morph between Pratt, Warren, and Bowstring spans to inspect web geometry and the
					bending-moment envelope.
				</p>

				<div class="btn-group" role="group" aria-label="Truss topology presets">
					{#each TRUSSES as truss, i (truss.id)}
						<button
							type="button"
							class={['truss-btn', { active: i === activeIndex }]}
							onclick={() => selectTruss(i)}
						>
							{truss.name}
						</button>
					{/each}
				</div>

				<div class="metrics-bar">
					<div class="metric">
						<span>CLEAR SPAN</span>
						<strong>{activeTruss.span}</strong>
					</div>
					<div class="metric">
						<span>DESIGN LOAD</span>
						<strong>{activeTruss.loadClass}</strong>
					</div>
					<div class="metric">
						<span>ALLOY</span>
						<strong>{activeTruss.steelGrade}</strong>
					</div>
				</div>
			</div>

			<div class="steel-board">
				<div class="board-head">
					<span>ELEVATION // {activeTruss.name.toUpperCase()}</span>
					<span>LIVE LOAD CARRIAGE</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachTrussSvg}
						viewBox="0 0 800 460"
						role="img"
						aria-label="Trägerbau 09 structural steel truss morph diagram"
					>
						<!-- Industrial drafting grid -->
						{#each [100, 200, 300, 400, 500, 600, 700] as gx (gx)}
							<line x1={gx} y1="30" x2={gx} y2="430" stroke="oklch(82% 0.006 95)" stroke-width="1" />
						{/each}

						<!-- Abutment bearings -->
						<polygon points="70,310 46,352 94,352" fill="oklch(14% 0.006 250)" />
						<polygon points="730,310 706,352 754,352" fill="oklch(14% 0.006 250)" />

						<!-- Bottom tension chord -->
						<line
							data-truss-draw
							x1="70"
							y1="310"
							x2="730"
							y2="310"
							stroke="oklch(14% 0.006 250)"
							stroke-width="6"
						/>

						<!-- Morphable top compression chord -->
						<path
							data-top-chord
							data-truss-draw
							d={TRUSSES[0].topChord}
							fill="none"
							stroke="oklch(14% 0.006 250)"
							stroke-width="6"
							stroke-linejoin="miter"
						/>

						<!-- Morphable diagonal web members -->
						<path
							data-web-members
							data-truss-draw
							d={TRUSSES[0].webMembers}
							fill="none"
							stroke="oklch(28% 0.01 250)"
							stroke-width="3"
							stroke-linejoin="miter"
						/>

						<!-- Bending moment envelope -->
						<path
							data-moment-curve
							d={TRUSSES[0].momentCurve}
							fill="none"
							stroke="oklch(68% 0.2 44)"
							stroke-width="2.5"
							stroke-dasharray="10 6"
						/>

						<!-- Moving crane load carriage -->
						<g data-load-carriage>
							<rect
								x="56"
								y="296"
								width="28"
								height="28"
								fill="oklch(74% 0.19 52)"
								stroke="oklch(14% 0.006 250)"
								stroke-width="2.5"
							/>
						</g>

						<text x="52" y="424" class="steel-label">PIN SUPPORT A</text>
						<text x="334" y="424" class="steel-label">MOMENT ENVELOPE M(x)</text>
						<text x="640" y="424" class="steel-label">ROLLER B</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(91% 0.006 95);
		color: oklch(14% 0.006 250);
		font-family: 'Space Grotesk Variable', sans-serif;
	}

	.brut-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(91% 0.006 95);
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
		background: oklch(91% 0.006 95);
		border-bottom: 3px solid oklch(14% 0.006 250);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.hazard-block {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		background: oklch(74% 0.19 52);
		border: 2px solid oklch(14% 0.006 250);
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
		font-size: 0.65rem;
		letter-spacing: 0.08em;
		color: oklch(38% 0.008 250);
	}

	.top-tags {
		display: flex;
		gap: 8px;
	}

	.tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 600;
		padding: 5px 10px;
		border: 2px solid oklch(14% 0.006 250);
	}

	.tag.signal {
		background: oklch(14% 0.006 250);
		color: oklch(74% 0.19 52);
	}

	.brut-shell {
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
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		color: oklch(54% 0.18 44);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Unbounded Variable', sans-serif;
		font-weight: 700;
		font-size: clamp(2rem, 4.2vw, 3.5rem);
		line-height: 1.04;
		letter-spacing: -0.03em;
		min-height: 2.85em;
		text-transform: uppercase;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 1rem;
		line-height: 1.56;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(28% 0.008 250);
	}

	.btn-group {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.truss-btn {
		min-height: 46px;
		min-width: 44px;
		padding: 0 16px;
		border: 2px solid oklch(14% 0.006 250);
		background: oklch(96% 0.004 95);
		color: oklch(14% 0.006 250);
		font-family: 'Space Grotesk Variable', sans-serif;
		font-size: 0.9rem;
		font-weight: 700;
		text-transform: uppercase;
		cursor: pointer;
		transition: background-color 0.18s ease, transform 0.18s ease;
	}

	.truss-btn.active {
		background: oklch(74% 0.19 52);
		box-shadow: 4px 4px 0 oklch(14% 0.006 250);
	}

	.metrics-bar {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border: 2px solid oklch(14% 0.006 250);
		background: oklch(96% 0.004 95);
	}

	.metric {
		padding: 12px;
		border-right: 2px solid oklch(14% 0.006 250);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.metric:last-child {
		border-right: none;
	}

	.metric span {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		color: oklch(40% 0.008 250);
	}

	.metric strong {
		font-size: 1rem;
	}

	.steel-board {
		border: 3px solid oklch(14% 0.006 250);
		background: oklch(96% 0.004 95);
		padding: 14px;
		box-shadow: 8px 8px 0 oklch(14% 0.006 250);
	}

	.board-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		padding-bottom: 10px;
		margin-bottom: 10px;
		border-bottom: 2px solid oklch(14% 0.006 250);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 800 / 460;
		overflow: hidden;
		background: oklch(94% 0.005 95);
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.steel-label {
		fill: oklch(26% 0.008 250);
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
		.truss-btn:hover:not(.active) {
			background: oklch(86% 0.01 95);
			transform: translate(-2px, -2px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.truss-btn {
			transition: none;
		}
	}
</style>
