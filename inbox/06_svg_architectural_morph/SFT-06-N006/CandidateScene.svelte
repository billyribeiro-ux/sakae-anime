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

	interface BridgeElevation {
		id: string;
		name: string;
		valley: string;
		mainSpan: string;
		pierHeight: string;
		soffitPath: string;
		upperStructure: string;
		datumArc: string;
	}

	const BRIDGES: BridgeElevation[] = [
		{
			id: 'box-girder',
			name: 'Balanced Box-Girder',
			valley: 'Graubünden · 184m',
			mainSpan: '184 m',
			pierHeight: '92 m',
			soffitPath:
				'M 40 198 Q 160 206 236 278 L 264 278 Q 340 202 400 202 Q 460 202 536 278 L 564 278 Q 640 206 760 198',
			upperStructure: 'M 40 176 L 760 176',
			datumArc: 'M 250 278 Q 400 184 550 278'
		},
		{
			id: 'extradosed',
			name: 'Extradosed Stay',
			valley: 'Tessin · 220m',
			mainSpan: '220 m',
			pierHeight: '108 m',
			soffitPath:
				'M 40 194 Q 170 200 236 246 L 264 246 Q 340 198 400 198 Q 460 198 536 246 L 564 246 Q 630 200 760 194',
			upperStructure:
				'M 120 176 L 250 86 L 380 176 M 420 176 L 550 86 L 680 176 M 250 86 L 250 176 M 550 86 L 550 176',
			datumArc: 'M 250 86 Q 400 160 550 86'
		},
		{
			id: 'maillart',
			name: 'Hollow Arch Rib',
			valley: 'Uri · 148m',
			mainSpan: '148 m',
			pierHeight: '78 m',
			soffitPath:
				'M 40 192 L 236 192 L 250 320 Q 400 162 550 320 L 564 192 L 760 192',
			upperStructure:
				'M 40 176 L 760 176 M 300 176 L 300 248 M 350 176 L 350 214 M 400 176 L 400 202 M 450 176 L 450 214 M 500 176 L 500 248',
			datumArc: 'M 250 320 Q 400 162 550 320'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeBridge = $derived(BRIDGES[activeIndex] ?? BRIDGES[0]);

	function selectBridge(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const b = BRIDGES[index];
		if (!svgEl || !b) return;

		const soffit = svgEl.querySelector<SVGPathElement>('[data-soffit]');
		const upper = svgEl.querySelector<SVGPathElement>('[data-upper-struct]');
		const datum = svgEl.querySelector<SVGPathElement>('[data-datum-arc]');

		if (reducedMotion) {
			soffit?.setAttribute('d', b.soffitPath);
			upper?.setAttribute('d', b.upperStructure);
			datum?.setAttribute('d', b.datumArc);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.95, ease: 'power3.inOut' } });
		if (soffit) tl.to(soffit, { morphSVG: b.soffitPath }, 0);
		if (upper) tl.to(upper, { morphSVG: b.upperStructure }, 0.05);
		if (datum) tl.to(datum, { morphSVG: b.datumArc }, 0.04);
	}

	const attachBridgeSvg: Attachment<SVGSVGElement> = (node) => {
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
			const draws = node.querySelectorAll<SVGElement>('[data-bridge-draw]');
			gsap.fromTo(
				draws,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.4, stagger: 0.06, ease: 'power2.out' }
			);

			const traveler = node.querySelector<SVGRectElement>('[data-formwork-traveler]');
			const soffit = node.querySelector<SVGPathElement>('[data-soffit]');
			if (traveler && soffit) {
				gsap.to(traveler, {
					duration: 4.4,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut',
					motionPath: { path: soffit, align: soffit, alignOrigin: [0.5, 0.5] }
				});
			}

			const datum = node.querySelector<SVGPathElement>('[data-datum-arc]');
			if (datum) {
				gsap.to(datum, {
					strokeDashoffset: -36,
					duration: 2.5,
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

<div class="concrete-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="brass-bar" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Brückenbau AG</span>
				<span class="brand-sub">INGENIEURBAU · CHUR · GRAUBÜNDEN</span>
			</div>
		</div>
		<div class="top-badges">
			<span class="badge">{activeBridge.valley}</span>
			<span class="badge brass">PIER {activeBridge.pierHeight}</span>
		</div>
	</header>

	<main class="bridge-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">ELEVATION DOSSIER · NO. 06</p>
				<h1>Cantilever spans in poured concrete.</h1>
				<p class="hero-lead">
					Balanced alpine viaducts grow symmetrically outward from twin concrete piers, locking at
					midspan under post-tensioned brass tendons. Morph the structural elevation across three
					classic Swiss civil typologies.
				</p>

				<div class="span-controls" role="group" aria-label="Bridge elevation typologies">
					{#each BRIDGES as b, i (b.id)}
						<button
							type="button"
							class={['span-btn', { active: i === activeIndex }]}
							onclick={() => selectBridge(i)}
						>
							{b.name}
						</button>
					{/each}
				</div>

				<dl class="elev-stats">
					<div class="stat-box">
						<dt>Main Span</dt>
						<dd>{activeBridge.mainSpan}</dd>
					</div>
					<div class="stat-box">
						<dt>Pier Elevation</dt>
						<dd>{activeBridge.pierHeight}</dd>
					</div>
				</dl>
			</div>

			<div class="blueprint-slab">
				<div class="slab-head">
					<span>SECTION A-A · {activeBridge.name.toUpperCase()}</span>
					<span>ELEV. +1,420 M</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachBridgeSvg}
						viewBox="0 0 800 450"
						role="img"
						aria-label="Brückenbau AG concrete and brass cantilever bridge elevation blueprint"
					>
						<!-- Valley gorge contour -->
						<path
							data-bridge-draw
							d="M 20 220 L 140 280 L 236 390 L 564 390 L 660 280 L 780 220"
							fill="none"
							stroke="oklch(38% 0.015 80)"
							stroke-width="1.2"
							stroke-dasharray="5 5"
						/>

						<!-- Twin Board-Formed Concrete Piers -->
						<rect
							data-bridge-draw
							x="236"
							y="196"
							width="28"
							height="194"
							fill="oklch(28% 0.012 80)"
							stroke="oklch(74% 0.11 82)"
							stroke-width="1.4"
						/>
						<rect
							data-bridge-draw
							x="536"
							y="196"
							width="28"
							height="194"
							fill="oklch(28% 0.012 80)"
							stroke="oklch(74% 0.11 82)"
							stroke-width="1.4"
						/>

						<!-- Roadway Deck Line -->
						<line
							data-bridge-draw
							x1="40"
							y1="176"
							x2="760"
							y2="176"
							stroke="oklch(93% 0.012 84)"
							stroke-width="3"
						/>

						<!-- Morphable Upper Stay / Spandrel Structure -->
						<path
							data-upper-struct
							data-bridge-draw
							d={BRIDGES[0].upperStructure}
							fill="none"
							stroke="oklch(74% 0.11 82)"
							stroke-width="2"
						/>

						<!-- Morphable Haunched Soffit Profile -->
						<path
							data-soffit
							data-bridge-draw
							d={BRIDGES[0].soffitPath}
							fill="none"
							stroke="oklch(93% 0.012 84)"
							stroke-width="2.4"
						/>

						<!-- Post-tensioned brass tendon datum -->
						<path
							data-datum-arc
							d={BRIDGES[0].datumArc}
							fill="none"
							stroke="oklch(74% 0.11 82)"
							stroke-width="1.4"
							stroke-dasharray="8 6"
						/>

						<!-- Brass formwork traveler -->
						<rect
							data-formwork-traveler
							x="40"
							y="192"
							width="16"
							height="12"
							fill="oklch(78% 0.12 82)"
							stroke="oklch(18% 0.01 80)"
							stroke-width="1.5"
						/>

						<text x="216" y="420" class="elev-label">PIER 01</text>
						<text x="364" y="420" class="elev-label">MIDSPAN KEY</text>
						<text x="518" y="420" class="elev-label">PIER 02</text>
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

	.concrete-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			linear-gradient(180deg, oklch(23% 0.012 80), oklch(18% 0.01 78));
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

	.brass-bar {
		width: 4px;
		height: 22px;
		background: oklch(74% 0.11 82);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.08;
	}

	.brand-name {
		font-family: 'Fraunces Variable', serif;
		font-weight: 600;
		font-size: 1.15rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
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

	.bridge-shell {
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
		font-size: clamp(2.25rem, 4.6vw, 3.9rem);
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

	.span-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.span-btn {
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
		transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
	}

	.span-btn.active {
		background: oklch(74% 0.11 82);
		border-color: oklch(74% 0.11 82);
		color: oklch(18% 0.01 80);
		font-weight: 700;
	}

	.elev-stats {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.stat-box {
		padding: 14px;
		border: 1px solid oklch(34% 0.015 80);
		background: oklch(18% 0.01 80);
	}

	.stat-box dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(66% 0.02 82);
		margin-bottom: 6px;
	}

	.stat-box dd {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 600;
		color: oklch(94% 0.012 84);
	}

	.blueprint-slab {
		border: 1px solid oklch(38% 0.02 82);
		background: oklch(16% 0.009 80);
		padding: 16px;
	}

	.slab-head {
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
		aspect-ratio: 800 / 450;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.elev-label {
		fill: oklch(68% 0.02 82);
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
		.span-btn:hover:not(.active) {
			border-color: oklch(74% 0.11 82);
			background: oklch(28% 0.014 80);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.span-btn {
			transition: none;
		}
	}
</style>
