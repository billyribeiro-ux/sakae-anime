<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface MissionStage {
		id: string;
		code: string;
		tPlus: string;
		title: string;
		altitudeKm: number;
		velocityKms: number;
		downrangeKm: number;
		gLoad: string;
		brief: string;
	}

	const STAGES: MissionStage[] = [
		{
			id: 'stg-01',
			code: 'STG-01',
			tPlus: 'T+00:58',
			title: 'Liftoff & Max-Q Throttle',
			altitudeKm: 14.2,
			velocityKms: 0.48,
			downrangeKm: 6.4,
			gLoad: '2.1 G',
			brief:
				'Nine methalox engines throttle to 74% through maximum dynamic pressure as VLS-09 pitches onto its 97.4° sun-synchronous azimuth.'
		},
		{
			id: 'stg-02',
			code: 'STG-02',
			tPlus: 'T+02:34',
			title: 'MECO & Pneumatic Stage Separation',
			altitudeKm: 72.8,
			velocityKms: 2.34,
			downrangeKm: 148.0,
			gLoad: '3.6 G',
			brief:
				'Main engine cutoff completes cleanly; carbon-composite pushers separate the reusable first-stage booster for autonomous boostback.'
		},
		{
			id: 'stg-03',
			code: 'STG-03',
			tPlus: 'T+03:18',
			title: 'Composite Fairing Deployment',
			altitudeKm: 118.5,
			velocityKms: 3.92,
			downrangeKm: 392.0,
			gLoad: '1.8 G',
			brief:
				'Above sensible atmosphere, twin acoustic fairing clamshells jettison to expose the optical earth-observation payload.'
		},
		{
			id: 'stg-04',
			code: 'STG-04',
			tPlus: 'T+08:42',
			title: 'SECO & Circular Orbit Insertion',
			altitudeKm: 214.0,
			velocityKms: 7.82,
			downrangeKm: 1480.0,
			gLoad: '0.0 G',
			brief:
				'Vacuum engine shutdown confirms nominal 214 × 216 km parking orbit with ±0.02° inclination accuracy.'
		}
	];

	let missionProgress = $state<number>(0);
	let activeStage = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const liveAltitude = $derived((missionProgress * 214.0).toFixed(1));
	const liveVelocity = $derived((missionProgress * 7.82).toFixed(2));
	const liveDownrange = $derived(Math.round(missionProgress * 1480));
	const liveClock = $derived.by(() => {
		const totalSec = Math.round(missionProgress * 522);
		const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
		const secs = String(totalSec % 60).padStart(2, '0');
		return `T+${mins}:${secs}`;
	});

	function jumpTo(id: string, stageIdx?: number) {
		if (typeof stageIdx === 'number') activeStage = stageIdx;
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) {
			lenisRef.scrollTo(el, { offset: 0, duration: 1.05 });
		} else {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const telemetryChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.hud-line, .schematic-frame'), {
					opacity: 1,
					y: 0,
					scale: 1
				});
				return;
			}

			// First-fold avionics boot entrance
			const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			introTl
				.fromTo('.hud-kicker', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.05)
				.fromTo(
					'.hud-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
					0.1
				)
				.fromTo(
					'.schematic-frame',
					{ scale: 0.95, opacity: 0.25 },
					{ scale: 1, opacity: 1, duration: 1.0, ease: 'expo.out' },
					0.16
				);

			// Live avionics radar sweep & trajectory pulse on first fold
			gsap.to('.radar-sweep', {
				rotation: 360,
				duration: 10,
				repeat: -1,
				ease: 'none',
				transformOrigin: '50% 50%'
			});

			gsap.to('.traj-dash', {
				strokeDashoffset: -48,
				duration: 3.2,
				repeat: -1,
				ease: 'none'
			});

			// Overall mission progress
			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					missionProgress = self.progress;
				}
			});

			// Desktop pinned stage-separation schematic chapters
			mm.add('(min-width: 768px)', () => {
				const sepTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.sec-separation',
						start: 'top top',
						end: '+=240%',
						pin: true,
						pinType: 'transform',
						scrub: 0.65,
						anticipatePin: 1,
						onUpdate: (self) => {
							activeStage = Math.min(
								STAGES.length - 1,
								Math.floor(self.progress * STAGES.length)
							);
						}
					}
				});

				// Stage 1 booster separates downward, fairing splits outward, payload ascends
				sepTl
					.to('.svg-booster', { y: 58, opacity: 0.55, ease: 'power2.inOut' }, 0.22)
					.to('.svg-fairing-l', { x: -34, y: -14, rotation: -12, opacity: 0.45, ease: 'power2.out' }, 0.48)
					.to('.svg-fairing-r', { x: 34, y: -14, rotation: 12, opacity: 0.45, ease: 'power2.out' }, 0.48)
					.to('.svg-upper', { y: -22, ease: 'power1.out' }, 0.55);
			});
		}, root);

		if (!reducedMotion) {
			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.085,
				smoothWheel: true,
				touchMultiplier: 1.05
			});
			lenisRef = lenis;

			lenis.on('scroll', () => {
				ScrollTrigger.update();
			});

			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			Tempus.play();

			unsubLenis = Tempus.add(
				(state) => {
					lenis?.raf(state.time);
				},
				{ order: -1, label: 'lenis-aerospace' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-aerospace' }
			);
		}

		return () => {
			unsubLenis?.();
			unsubGsap?.();
			Tempus.pause();
			lenis?.destroy();
			lenisRef = null;
			ScrollTrigger.disable(false, true);
			mm.revert();
			ctx.revert();
			ScrollTrigger.getAll().forEach((t) => t.kill());
			ScrollTrigger.disable(false, true);
			gsap.killTweensOf('*');
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};
</script>

<div class="hud-shell" {@attach telemetryChoreography}>
	<!-- Live Scroll-Progress Coordinate Header -->
	<header class="hud-header">
		<div class="hud-brand">
			<span class="mission-dot" aria-hidden="true"></span>
			<span class="brand-code">VALKYRIE LAUNCH SYSTEMS</span>
			<span class="vehicle-id">VLS-09 HEAVY</span>
		</div>

		<div class="coord-strip">
			<span class="coord-cell">MET <strong>{liveClock}</strong></span>
			<span class="coord-cell">ALT <strong>{liveAltitude} KM</strong></span>
			<span class="coord-cell desktop-only">VEL <strong>{liveVelocity} KM/S</strong></span>
			<span class="coord-cell desktop-only">DR <strong>{liveDownrange} KM</strong></span>
		</div>
	</header>

	<!-- HERO: Launch Vehicle Mission Overview -->
	<section id="sec-mission" class="sec-mission">
		<div class="mission-grid">
			<div class="mission-copy">
				<span class="hud-kicker">FLIGHT 09 · VANDENBERG SLC-4 · 97.4° SSO AZIMUTH</span>
				<h1 class="hud-h1">
					<span class="mask-row"><span class="hud-line">ASCENT TO</span></span>
					<span class="mask-row"><span class="hud-line cyan-ink">LOW EARTH ORBIT</span></span>
				</h1>
				<p class="hud-lead">
					Real-time scrubbed ascent telemetry for VLS-09 Heavy—tracking nine methalox main
					engines from coastal liftoff through pneumatic stage separation, fairing jettison,
					and 214 km circular orbit insertion.
				</p>

				<!-- Scrubbed Altitude-vs-Stage Telemetry Rail -->
				<div class="telemetry-rail-box">
					<div class="rail-top">
						<span>ALTITUDE-VS-STAGE TELEMETRY RAIL</span>
						<span>{Math.round(missionProgress * 100)}% ASCENT</span>
					</div>
					<div class="rail-track">
						<div class="rail-fill" style={`transform: scaleX(${Math.max(0.06, missionProgress)})`}></div>
					</div>
					<div class="rail-stops">
						{#each STAGES as stg, idx (stg.id)}
							<button
								type="button"
								class="rail-stop-btn"
								class:active={activeStage === idx}
								onclick={() => jumpTo('sec-separation', idx)}
							>
								<span>{stg.code}</span>
								<span class="stop-t">{stg.tPlus}</span>
							</button>
						{/each}
					</div>
				</div>
			</div>

			<!-- Live Trajectory & Radar HUD Frame -->
			<div class="schematic-frame">
				<div class="frame-head">
					<span>TRAJECTORY PLOT · 34.74°N 120.57°W</span>
					<span class="amber-ink">NOMINAL</span>
				</div>
				<div class="frame-svg-box">
					<svg class="hud-svg" viewBox="0 0 520 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
						<rect width="520" height="360" fill="#0b1018" />
						<!-- Avionics coordinate grid -->
						<g stroke="#38bdf8" stroke-opacity="0.14" stroke-width="0.75">
							{#each [65, 130, 195, 260, 325, 390, 455] as x (x)}
								<line x1={x} y1="0" x2={x} y2="360" />
							{/each}
							{#each [60, 120, 180, 240, 300] as y (y)}
								<line x1="0" y1={y} x2="520" y2={y} />
							{/each}
						</g>

						<!-- Earth horizon curvature -->
						<path d="M0 326 Q260 278 520 326 L520 360 L0 360 Z" fill="#132234" stroke="#38bdf8" stroke-opacity="0.45" />

						<!-- Radar reticle -->
						<g class="radar-sweep">
							<circle cx="385" cy="112" r="56" fill="none" stroke="#38bdf8" stroke-opacity="0.28" stroke-dasharray="4 6" />
							<line x1="385" y1="112" x2="441" y2="112" stroke="#38bdf8" stroke-opacity="0.75" stroke-width="1.5" />
						</g>
						<circle cx="385" cy="112" r="24" fill="none" stroke="#f59e0b" stroke-opacity="0.45" />

						<!-- Parabolic ascent curve -->
						<path
							class="traj-dash"
							d="M58 308 Q145 112 464 88"
							fill="none"
							stroke="#38bdf8"
							stroke-width="2.2"
							stroke-dasharray="8 6"
						/>
						<!-- Stage milestone nodes -->
						<circle cx="58" cy="308" r="5" fill="#f59e0b" />
						<circle cx="152" cy="182" r="5" fill="#38bdf8" />
						<circle cx="272" cy="118" r="5" fill="#38bdf8" />
						<circle cx="464" cy="88" r="6" fill="#f59e0b" />

						<!-- Telemetry labels -->
						<g fill="#94a3b8" font-family="monospace" font-size="10">
							<text x="68" y="312">LIFTOFF · 0 KM</text>
							<text x="164" y="186">MECO · 72.8 KM</text>
							<text x="284" y="122">FAIRING · 118.5 KM</text>
							<text x="360" y="76" fill="#f59e0b">SECO · 214 KM</text>
						</g>
					</svg>
				</div>
				<div class="frame-foot">
					<span>INCLINATION 97.4°</span>
					<span>PAYLOAD MASS 18,400 KG</span>
				</div>
			</div>
		</div>
	</section>

	<!-- PINNED STAGE-SEPARATION SCHEMATIC CHAPTERS -->
	<section id="sec-separation" class="sec-separation">
		<div class="sep-grid">
			<div class="sep-schematic-panel">
				<div class="frame-head">
					<span>VEHICLE SEPARATION SCHEMATIC · {STAGES[activeStage]?.code}</span>
					<span class="cyan-ink">{STAGES[activeStage]?.tPlus}</span>
				</div>
				<div class="vehicle-svg-wrap">
					<svg class="vehicle-svg" viewBox="0 0 360 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
						<rect width="360" height="420" fill="#0a0f17" />
						<line x1="180" y1="20" x2="180" y2="400" stroke="#38bdf8" stroke-opacity="0.2" stroke-dasharray="4 6" />

						<!-- Fairing Left & Right Clamshells -->
						<g class="svg-fairing-l">
							<path d="M180 42 Q152 68 152 124 L178 124 L178 42 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3" />
						</g>
						<g class="svg-fairing-r">
							<path d="M180 42 Q208 68 208 124 L182 124 L182 42 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3" />
						</g>

						<!-- Upper Stage + Payload -->
						<g class="svg-upper">
							<rect x="166" y="76" width="28" height="40" fill="#f59e0b" fill-opacity="0.78" stroke="#fde68a" stroke-width="1" />
							<rect x="156" y="128" width="48" height="72" fill="#162336" stroke="#38bdf8" stroke-width="1.4" />
							<polygon points="168,200 192,200 198,218 162,218" fill="#38bdf8" fill-opacity="0.5" />
						</g>

						<!-- Stage 1 Booster -->
						<g class="svg-booster">
							<rect x="152" y="226" width="56" height="128" fill="#121c2b" stroke="#94a3b8" stroke-width="1.4" />
							<line x1="152" y1="252" x2="208" y2="252" stroke="#f59e0b" stroke-width="1.5" />
							<polygon points="152,326 136,354 152,354" fill="#334155" stroke="#94a3b8" />
							<polygon points="208,326 224,354 208,354" fill="#334155" stroke="#94a3b8" />
							<polygon points="160,354 200,354 192,382 168,382" fill="#f59e0b" fill-opacity="0.65" />
						</g>
					</svg>
				</div>
			</div>

			<div class="sep-dossier">
				<span class="hud-kicker">STAGE TELEMETRY · {STAGES[activeStage]?.code} / 04</span>
				<h2 class="sep-h2">{STAGES[activeStage]?.title}</h2>
				<p class="sep-brief">{STAGES[activeStage]?.brief}</p>

				<div class="sep-metrics">
					<div class="sep-metric-box">
						<span class="m-k">ALTITUDE</span>
						<span class="m-v cyan-ink">{STAGES[activeStage]?.altitudeKm} KM</span>
					</div>
					<div class="sep-metric-box">
						<span class="m-k">VELOCITY</span>
						<span class="m-v">{STAGES[activeStage]?.velocityKms} KM/S</span>
					</div>
					<div class="sep-metric-box">
						<span class="m-k">DOWNRANGE</span>
						<span class="m-v">{STAGES[activeStage]?.downrangeKm} KM</span>
					</div>
					<div class="sep-metric-box">
						<span class="m-k">AXIAL LOAD</span>
						<span class="m-v amber-ink">{STAGES[activeStage]?.gLoad}</span>
					</div>
				</div>

				<div class="stage-list">
					{#each STAGES as stg, idx (stg.id)}
						<button
							type="button"
							class="stage-row-btn"
							class:active={activeStage === idx}
							onclick={() => (activeStage = idx)}
						>
							<span class="stg-code">{stg.tPlus}</span>
							<span class="stg-name">{stg.title}</span>
							<span class="stg-alt">{stg.altitudeKm} KM</span>
						</button>
					{/each}
				</div>
			</div>
		</div>
	</section>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		background: oklch(0.085 0.015 255);
		color: oklch(0.94 0.01 230);
	}

	.hud-shell {
		--bg: oklch(0.085 0.015 255);
		--panel: oklch(0.125 0.018 250);
		--ink: oklch(0.94 0.01 230);
		--muted: oklch(0.66 0.02 235);
		--cyan: oklch(0.76 0.12 208);
		--amber: oklch(0.78 0.14 75);
		--grid: oklch(0.68 0.06 218 / 0.22);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background:
			radial-gradient(ellipse 75% 45% at 75% 8%, oklch(0.2 0.05 225 / 0.35), transparent 65%),
			var(--bg);
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.hud-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		background: oklch(0.09 0.016 254 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--grid);
	}

	.hud-brand {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.mission-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--cyan);
		box-shadow: 0 0 10px var(--cyan);
	}

	.brand-code {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.12em;
	}

	.vehicle-id {
		display: none;
		padding: 0.18rem 0.45rem;
		border: 1px solid var(--grid);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--amber);
	}

	.coord-strip {
		display: flex;
		gap: 0.5rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.coord-cell {
		padding: 0.28rem 0.5rem;
		border: 1px solid var(--grid);
		background: var(--panel);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
		min-width: 118px;
		text-align: center;
	}

	.coord-cell strong {
		color: var(--cyan);
	}

	.desktop-only {
		display: none;
	}

	/* Hero */
	.sec-mission {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--grid);
	}

	.mission-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.hud-kicker {
		display: inline-block;
		margin-bottom: 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.14em;
		color: var(--amber);
	}

	.hud-h1 {
		margin: 0;
		font-size: clamp(2.35rem, 10vw, 4.9rem);
		font-weight: 800;
		line-height: 0.94;
		letter-spacing: -0.03em;
	}

	.mask-row {
		display: block;
		overflow: hidden;
	}

	.hud-line {
		display: inline-block;
	}

	.cyan-ink {
		color: var(--cyan);
	}

	.amber-ink {
		color: var(--amber);
	}

	.hud-lead {
		margin: 1rem 0 0;
		max-width: 48ch;
		font-size: 0.94rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.telemetry-rail-box {
		margin-top: 1.5rem;
		padding: 1rem;
		border: 1px solid var(--grid);
		background: var(--panel);
	}

	.rail-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
		margin-bottom: 0.65rem;
	}

	.rail-track {
		width: 100%;
		height: 4px;
		background: oklch(0.22 0.02 248);
		margin-bottom: 0.85rem;
	}

	.rail-fill {
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), var(--amber));
		transform-origin: left center;
	}

	.rail-stops {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.45rem;
	}

	.rail-stop-btn {
		min-height: 44px;
		padding: 0.45rem 0.65rem;
		border: 1px solid var(--grid);
		background: oklch(0.1 0.016 254);
		color: var(--ink);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		cursor: pointer;
	}

	.rail-stop-btn.active {
		border-color: var(--cyan);
		background: oklch(0.76 0.12 208 / 0.14);
		color: var(--cyan);
	}

	.stop-t {
		color: var(--muted);
	}

	.schematic-frame {
		border: 1px solid var(--grid);
		background: var(--panel);
		box-shadow: 0 26px 65px oklch(0.02 0.01 255 / 0.85);
	}

	.frame-head,
	.frame-foot {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.55rem 0.85rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.frame-head {
		border-bottom: 1px solid var(--grid);
	}

	.frame-foot {
		border-top: 1px solid var(--grid);
	}

	.frame-svg-box {
		padding: 0.55rem;
	}

	.hud-svg,
	.vehicle-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	/* Stage Separation Section */
	.sec-separation {
		padding: 3.5rem 1rem 5rem;
	}

	.sep-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
		align-items: center;
	}

	.sep-schematic-panel {
		border: 1px solid var(--grid);
		background: var(--panel);
	}

	.vehicle-svg-wrap {
		padding: 0.75rem;
	}

	.sep-h2 {
		margin: 0;
		font-size: clamp(1.8rem, 5vw, 3rem);
		font-weight: 800;
		line-height: 1.05;
		letter-spacing: -0.025em;
		min-height: 2.2em;
	}

	.sep-brief {
		margin: 0.9rem 0 0;
		max-width: 48ch;
		font-size: 0.94rem;
		line-height: 1.62;
		color: var(--muted);
		min-height: 4.9em;
	}

	.sep-metrics {
		margin-top: 1.35rem;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.sep-metric-box {
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--grid);
		background: var(--panel);
	}

	.m-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.m-v {
		display: block;
		margin-top: 0.2rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.92rem;
		font-weight: 700;
	}

	.stage-list {
		margin-top: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.stage-row-btn {
		min-height: 46px;
		padding: 0.65rem 0.9rem;
		border: 1px solid var(--grid);
		background: var(--panel);
		color: var(--ink);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		display: grid;
		grid-template-columns: 68px 1fr auto;
		gap: 0.65rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.stage-row-btn.active {
		border-color: var(--cyan);
		background: oklch(0.76 0.12 208 / 0.12);
	}

	.stg-code {
		color: var(--amber);
		font-weight: 700;
	}

	.stg-alt {
		color: var(--cyan);
	}

	@media (min-width: 768px) {
		.hud-header {
			padding: 0.8rem 2.25rem;
		}

		.vehicle-id,
		.desktop-only {
			display: inline-block;
		}

		.sec-mission {
			min-height: calc(100dvh - 64px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.mission-grid {
			grid-template-columns: 1.05fr 0.95fr;
			gap: 3rem;
		}

		.rail-stops {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.sec-separation {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.sep-grid {
			width: 100%;
			grid-template-columns: 0.82fr 1.18fr;
			gap: 3.25rem;
		}

		.sep-metrics {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.rail-stop-btn:hover,
		.stage-row-btn:hover {
			border-color: var(--cyan);
		}
	}
</style>
