<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

	interface OrbitProfile {
		id: string;
		name: string;
		deltaV: string;
		apogee: string;
		inclination: string;
		orbitPath: string;
		burnArc: string;
	}

	const ORBITS: OrbitProfile[] = [
		{
			id: 'hohmann',
			name: 'Hohmann GTO',
			deltaV: '2,440 m/s',
			apogee: '35,786 km',
			inclination: '28.5°',
			orbitPath:
				'M 210 250 C 210 132 340 94 490 94 C 618 94 670 162 670 250 C 670 338 618 406 490 406 C 340 406 210 368 210 250 Z',
			burnArc: 'M 210 250 C 210 190 255 138 330 112'
		},
		{
			id: 'molniya',
			name: 'Molniya HEO',
			deltaV: '3,120 m/s',
			apogee: '39,870 km',
			inclination: '63.4°',
			orbitPath:
				'M 236 250 C 236 184 360 72 560 72 C 668 72 696 142 664 250 C 632 358 490 422 360 392 C 266 370 236 316 236 250 Z',
			burnArc: 'M 236 250 C 236 200 310 120 420 92'
		},
		{
			id: 'cislunar',
			name: 'Free-Return Loop',
			deltaV: '3,890 m/s',
			apogee: '384,400 km',
			inclination: '5.1°',
			orbitPath:
				'M 192 250 C 192 128 340 128 430 220 C 510 300 662 344 662 250 C 662 156 510 200 430 280 C 340 372 192 372 192 250 Z',
			burnArc: 'M 192 250 C 192 174 260 144 338 164'
		}
	];

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;
	let craftTween: gsap.core.Tween | null = null;

	const activeOrbit = $derived(ORBITS[activeIndex] ?? ORBITS[0]);

	function startCraftOrbit(node: SVGSVGElement) {
		craftTween?.kill();
		const craft = node.querySelector<SVGGElement>('[data-craft]');
		const path = node.querySelector<SVGPathElement>('[data-orbit-path]');
		if (!craft || !path || reducedMotion) return;
		craftTween = gsap.to(craft, {
			duration: 5.4,
			repeat: -1,
			ease: 'none',
			motionPath: {
				path,
				align: path,
				alignOrigin: [0.5, 0.5],
				autoRotate: true
			}
		});
	}

	function selectOrbit(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const o = ORBITS[index];
		if (!svgEl || !o) return;

		const orbitPath = svgEl.querySelector<SVGPathElement>('[data-orbit-path]');
		const burnArc = svgEl.querySelector<SVGPathElement>('[data-burn-arc]');

		if (reducedMotion) {
			orbitPath?.setAttribute('d', o.orbitPath);
			burnArc?.setAttribute('d', o.burnArc);
			return;
		}

		craftTween?.kill();
		const targetSvg = svgEl;
		const tl = gsap.timeline({
			defaults: { duration: 0.9, ease: 'power3.inOut' },
			onComplete: () => {
				if (targetSvg) startCraftOrbit(targetSvg);
			}
		});
		if (orbitPath) tl.to(orbitPath, { morphSVG: o.orbitPath }, 0);
		if (burnArc) tl.to(burnArc, { morphSVG: o.burnArc }, 0.04);
	}

	const attachHudSvg: Attachment<SVGSVGElement> = (node) => {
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
			const rings = node.querySelectorAll<SVGElement>('[data-hud-draw]');
			gsap.fromTo(
				rings,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.35, stagger: 0.06, ease: 'power2.out' }
			);

			startCraftOrbit(node);

			const radarSweep = node.querySelector<SVGLineElement>('[data-radar-sweep]');
			if (radarSweep) {
				gsap.to(radarSweep, {
					rotation: 360,
					transformOrigin: '280px 250px',
					duration: 7.5,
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
			craftTween?.kill();
			craftTween = null;
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="hud-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="telemetry-pip" aria-hidden="true"></span>
			<div class="brand-text">
				<span class="brand-name">Perigee Aero</span>
				<span class="brand-sub">FLIGHT DYNAMICS &amp; ORBITAL TELEMETRY · KOUROU</span>
			</div>
		</div>
		<div class="top-readout">
			<span class="readout-pill">ΔV {activeOrbit.deltaV}</span>
			<span class="readout-pill cyan">INC {activeOrbit.inclination}</span>
		</div>
	</header>

	<main class="hud-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">FLIGHT DYNAMICS · PLOT 09</p>
				<h1>Orbital transfer trajectories in real time.</h1>
				<p class="hero-lead">
					Precision apogee insertion requires exact perigee burn arcs and inclination plane changes.
					Morph the active trajectory spline across three mission envelopes with continuous
					auto-oriented guidance telemetry.
				</p>

				<div class="orbit-controls" role="group" aria-label="Orbital trajectory profiles">
					{#each ORBITS as orb, i (orb.id)}
						<button
							type="button"
							class={['hud-btn', { active: i === activeIndex }]}
							onclick={() => selectOrbit(i)}
						>
							{orb.name}
						</button>
					{/each}
				</div>

				<dl class="telemetry-grid">
					<div class="tel-cell">
						<dt>Required ΔV</dt>
						<dd>{activeOrbit.deltaV}</dd>
					</div>
					<div class="tel-cell">
						<dt>Apogee Altitude</dt>
						<dd>{activeOrbit.apogee}</dd>
					</div>
				</dl>
			</div>

			<div class="radar-frame">
				<div class="frame-bar">
					<span>TRACK // {activeOrbit.name.toUpperCase()}</span>
					<span>EPOCH J2000 · LIVE</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachHudSvg}
						viewBox="0 0 760 500"
						role="img"
						aria-label="Perigee Aero orbital trajectory MotionPath telemetry diagram"
					>
						<!-- Concentric range rings centered at Earth focus (280, 250) -->
						<circle data-hud-draw cx="280" cy="250" r="70" fill="none" stroke="oklch(28% 0.04 245)" stroke-width="1" />
						<circle data-hud-draw cx="280" cy="250" r="145" fill="none" stroke="oklch(26% 0.03 245)" stroke-width="1" stroke-dasharray="4 6" />
						<circle data-hud-draw cx="280" cy="250" r="220" fill="none" stroke="oklch(24% 0.03 245)" stroke-width="1" stroke-dasharray="2 8" />

						<!-- Crosshair axes -->
						<line x1="40" y1="250" x2="720" y2="250" stroke="oklch(25% 0.03 245)" stroke-width="1" />
						<line x1="280" y1="24" x2="280" y2="476" stroke="oklch(25% 0.03 245)" stroke-width="1" />

						<!-- Rotating radar sweep vector -->
						<line
							data-radar-sweep
							x1="280"
							y1="250"
							x2="490"
							y2="250"
							stroke="oklch(78% 0.15 202 / 0.35)"
							stroke-width="1.5"
						/>

						<!-- Primary planetary body -->
						<circle cx="280" cy="250" r="32" fill="oklch(24% 0.06 232)" stroke="oklch(78% 0.15 202)" stroke-width="1.8" />
						<circle cx="280" cy="250" r="6" fill="oklch(78% 0.15 202)" />

						<!-- Morphable orbital trajectory -->
						<path
							data-orbit-path
							data-hud-draw
							d={ORBITS[0].orbitPath}
							fill="none"
							stroke="oklch(78% 0.15 202)"
							stroke-width="2"
						/>

						<!-- Perigee burn window highlight -->
						<path
							data-burn-arc
							d={ORBITS[0].burnArc}
							fill="none"
							stroke="oklch(78% 0.16 74)"
							stroke-width="4"
							stroke-linecap="round"
						/>

						<!-- Auto-oriented spacecraft marker -->
						<g data-craft>
							<polygon
								points="12,0 -8,-7 -4,0 -8,7"
								fill="oklch(82% 0.16 74)"
								stroke="oklch(11% 0.02 252)"
								stroke-width="1.2"
							/>
						</g>

						<text x="150" y="468" class="hud-label">PERIGEE BURN NODE</text>
						<text x="536" y="468" class="hud-label">APOGEE VECTOR</text>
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

	.hud-root {
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 66% 42%, oklch(20% 0.05 232 / 0.4), transparent 56%),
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

	.telemetry-pip {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: oklch(78% 0.15 202);
		box-shadow: 0 0 12px oklch(78% 0.15 202 / 0.8);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.06;
	}

	.brand-name {
		font-weight: 700;
		font-size: 1.08rem;
		letter-spacing: 0.02em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(68% 0.04 230);
	}

	.top-readout {
		display: flex;
		gap: 8px;
	}

	.readout-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 5px 10px;
		border: 1px solid oklch(30% 0.04 242);
	}

	.readout-pill.cyan {
		border-color: oklch(78% 0.15 202 / 0.65);
		color: oklch(82% 0.14 202);
	}

	.hud-shell {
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

	.orbit-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.hud-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1px solid oklch(34% 0.045 240);
		background: oklch(15% 0.025 250);
		color: oklch(90% 0.02 220);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		letter-spacing: 0.05em;
		cursor: pointer;
		transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
	}

	.hud-btn.active {
		background: oklch(78% 0.15 202);
		border-color: oklch(78% 0.15 202);
		color: oklch(11% 0.022 252);
		font-weight: 700;
	}

	.telemetry-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.tel-cell {
		padding: 14px;
		border: 1px solid oklch(28% 0.035 245);
		background: oklch(14% 0.024 250);
	}

	.tel-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(68% 0.04 230);
		margin-bottom: 6px;
	}

	.tel-cell dd {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.08rem;
		color: oklch(84% 0.14 74);
	}

	.radar-frame {
		border: 1px solid oklch(30% 0.04 244);
		background: oklch(9% 0.02 252);
		padding: 16px;
	}

	.frame-bar {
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
		aspect-ratio: 760 / 500;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.hud-label {
		fill: oklch(68% 0.04 230);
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
		.hud-btn:hover:not(.active) {
			border-color: oklch(78% 0.15 202);
			background: oklch(19% 0.035 245);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hud-btn {
			transition: none;
		}
	}
</style>
