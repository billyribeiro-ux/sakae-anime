<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
	import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

	interface OrbitProfile {
		id: string;
		code: string;
		name: string;
		summary: string;
		deltaV: string;
		apogee: string;
		inclination: string;
		period: string;
		pathD: string;
		burnPoint: { x: number; y: number; label: string };
		duration: number;
	}

	const PROFILES: readonly OrbitProfile[] = [
		{
			id: 'hohmann',
			code: 'TRJ-01',
			name: 'Hohmann Transfer',
			summary: 'Minimum-energy bi-elliptic injection from LEO parking ring to lunar capture',
			deltaV: '3,124 m/s',
			apogee: '384,400 km',
			inclination: '28.45° INC',
			period: '112.4 HRS',
			pathD:
				'M158,240 C158,128 310,64 468,94 C582,116 626,184 612,248 C596,322 504,386 354,394 C228,400 158,334 158,240 Z',
			burnPoint: { x: 158, y: 240, label: 'TLI BURN · +3.12 KM/S' },
			duration: 7.5
		},
		{
			id: 'free-return',
			code: 'TRJ-02',
			name: 'Free-Return Figure-8',
			summary: 'Gravity-assisted translunar loop guaranteeing passive terrestrial re-entry',
			deltaV: '3,280 m/s',
			apogee: '402,150 km',
			inclination: '31.10° INC',
			period: '146.0 HRS',
			pathD:
				'M142,240 C142,148 258,122 360,218 C452,306 532,348 598,298 C646,262 644,194 592,162 C522,120 438,176 356,262 C264,358 142,334 142,240 Z',
			burnPoint: { x: 598, y: 298, label: 'PERILUNE ASSIST · 180 KM' },
			duration: 8.6
		},
		{
			id: 'l2-halo',
			code: 'TRJ-03',
			name: 'L2 Halo Insertion',
			summary: 'Three-body libration manifold spiraling into far-side Earth-Moon L2 relay',
			deltaV: '3,415 m/s',
			apogee: '448,900 km',
			inclination: '14.80° INC',
			period: '288.0 HRS',
			pathD:
				'M166,240 C166,164 252,102 384,116 C496,128 548,188 574,148 C606,98 666,144 654,236 C642,330 572,388 524,332 C486,288 424,368 298,366 C204,364 166,306 166,240 Z',
			burnPoint: { x: 654, y: 236, label: 'L2 MANIFOLD LOCK' },
			duration: 9.2
		}
	];

	const SPEEDS: readonly number[] = [0.5, 1, 2];

	let activeIndex = $state(0);
	let isPlaying = $state(true);
	let speed = $state(1);
	let phase = $state(0);
	let showWake = $state(true);
	let reducedMotion = $state(false);

	const activeProfile = $derived(PROFILES[activeIndex] ?? PROFILES[0]);

	interface FlightEngine {
		loadProfile: (idx: number) => void;
		togglePlay: () => void;
		scrub: (val: number) => void;
		setSpeed: (s: number) => void;
	}

	let flight: FlightEngine | null = null;

	const attachConsole: Attachment<HTMLElement> = (rootEl) => {
		gsap.registerPlugin(MotionPathPlugin, DrawSVGPlugin, ScrambleTextPlugin);
		gsap.ticker.wake();

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const pathEl = rootEl.querySelector<SVGPathElement>('[data-orbit-path]');
		const wakeEl = rootEl.querySelector<SVGPathElement>('[data-orbit-wake]');
		const probeMain = rootEl.querySelector<SVGGElement>('[data-probe-main]');
		const probeRelay = rootEl.querySelector<SVGGElement>('[data-probe-relay]');
		const dvEl = rootEl.querySelector<HTMLElement>('[data-tele-dv]');
		const apoEl = rootEl.querySelector<HTMLElement>('[data-tele-apo]');
		const incEl = rootEl.querySelector<HTMLElement>('[data-tele-inc]');
		const perEl = rootEl.querySelector<HTMLElement>('[data-tele-per]');

		let orbitTl: gsap.core.Timeline | null = null;
		let scrambleTl: gsap.core.Timeline | null = null;

		const ctx = gsap.context(() => {
			const decodeTelemetry = (profile: OrbitProfile) => {
				if (scrambleTl) {
					scrambleTl.kill();
					scrambleTl = null;
				}
				if (reducedMotion) {
					if (dvEl) dvEl.textContent = profile.deltaV;
					if (apoEl) apoEl.textContent = profile.apogee;
					if (incEl) incEl.textContent = profile.inclination;
					if (perEl) perEl.textContent = profile.period;
					return;
				}
				scrambleTl = gsap.timeline();
				const fields: Array<[HTMLElement | null, string, number]> = [
					[dvEl, profile.deltaV, 0],
					[apoEl, profile.apogee, 0.06],
					[incEl, profile.inclination, 0.12],
					[perEl, profile.period, 0.18]
				];
				for (const [el, text, at] of fields) {
					if (!el) continue;
					scrambleTl.to(
						el,
						{
							duration: 0.75,
							scrambleText: { text, chars: '0123456789.-°', speed: 0.6 }
						},
						at
					);
				}
			};

			const buildOrbit = (idx: number) => {
				const profile = PROFILES[idx] ?? PROFILES[0];
				if (orbitTl) {
					orbitTl.kill();
					orbitTl = null;
				}
				if (pathEl) pathEl.setAttribute('d', profile.pathD);
				if (wakeEl) wakeEl.setAttribute('d', profile.pathD);
				decodeTelemetry(profile);

				if (!pathEl || !probeMain || !probeRelay) return;

				if (reducedMotion) {
					gsap.set(probeMain, {
						motionPath: {
							path: pathEl,
							align: pathEl,
							alignOrigin: [0.5, 0.5],
							autoRotate: true,
							start: 0.34,
							end: 0.34
						}
					});
					gsap.set(probeRelay, {
						motionPath: {
							path: pathEl,
							align: pathEl,
							alignOrigin: [0.5, 0.5],
							autoRotate: true,
							start: 0.72,
							end: 0.72
						}
					});
					if (wakeEl) gsap.set(wakeEl, { drawSVG: '0% 34%' });
					phase = 0.34;
					isPlaying = false;
					return;
				}

				orbitTl = gsap.timeline({
					repeat: -1,
					defaults: { ease: 'none' },
					onUpdate: () => {
						if (orbitTl) {
							phase = orbitTl.progress();
						}
					}
				});

				orbitTl.to(
					probeMain,
					{
						duration: profile.duration,
						motionPath: {
							path: pathEl,
							align: pathEl,
							alignOrigin: [0.5, 0.5],
							autoRotate: true
						}
					},
					0
				);

				orbitTl.to(
					probeRelay,
					{
						duration: profile.duration,
						motionPath: {
							path: pathEl,
							align: pathEl,
							alignOrigin: [0.5, 0.5],
							autoRotate: true,
							start: 0.5,
							end: 1.5
						}
					},
					0
				);

				if (wakeEl) {
					orbitTl.fromTo(
						wakeEl,
						{ drawSVG: '0% 4%' },
						{ drawSVG: '0% 100%', duration: profile.duration },
						0
					);
				}

				orbitTl.timeScale(speed);
				orbitTl.progress(0.18);
				isPlaying = true;
			};

			flight = {
				loadProfile: (idx) => {
					buildOrbit(idx);
				},
				togglePlay: () => {
					if (!orbitTl || reducedMotion) return;
					if (orbitTl.paused()) {
						orbitTl.play();
						isPlaying = true;
					} else {
						orbitTl.pause();
						isPlaying = false;
					}
				},
				scrub: (val) => {
					if (!orbitTl || reducedMotion) return;
					orbitTl.pause();
					orbitTl.progress(val);
					phase = val;
					isPlaying = false;
				},
				setSpeed: (s) => {
					if (orbitTl) {
						orbitTl.timeScale(s);
					}
				}
			};

			buildOrbit(activeIndex);
		}, rootEl);

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			flight?.loadProfile(activeIndex);
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			mq.removeEventListener('change', onMotionChange);
			flight = null;
			if (orbitTl) {
				orbitTl.kill();
				orbitTl = null;
			}
			if (scrambleTl) {
				scrambleTl.kill();
				scrambleTl = null;
			}
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};

	function selectProfile(idx: number) {
		activeIndex = idx;
		flight?.loadProfile(idx);
	}

	function selectSpeed(s: number) {
		speed = s;
		flight?.setSpeed(s);
	}

	function handlePhaseScrub(ev: Event) {
		const input = ev.currentTarget as HTMLInputElement;
		const val = Number.parseFloat(input.value);
		if (!Number.isNaN(val)) {
			flight?.scrub(val);
		}
	}
</script>

<main class="mission-room" {@attach attachConsole}>
	<!-- Top Mission Telemetry Strip -->
	<header class="mission-bar">
		<div class="mission-brand">
			<span class="beacon" aria-hidden="true"></span>
			<span class="brand-main">MERIDIAN ASTRODYNAMICS</span>
			<span class="brand-tag mono">CISLUNAR FLIGHT DYNAMICS</span>
		</div>

		<div class="manifold-tabs" role="tablist" aria-label="Transfer orbit profiles">
			{#each PROFILES as prof, idx (prof.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeIndex === idx}
					class={['manifold-btn mono', { 'is-active': activeIndex === idx }]}
					onclick={() => selectProfile(idx)}
				>
					<span class="m-code">{prof.code}</span>
					<span>{prof.name.split(' ')[0]}</span>
				</button>
			{/each}
		</div>

		<div class="epoch-badge mono">
			<span>EPOCH 2026.345</span>
			<span class="sep">·</span>
			<span class="cyan">{Math.round(phase * 100)}%</span>
		</div>
	</header>

	<!-- Full-Bleed Widescreen Radar Display -->
	<section class="radar-canvas" aria-label="Cislunar Trajectory Radar">
		<div class="radar-overlay-head">
			<p class="eyebrow mono">{activeProfile.code} · {activeProfile.burnPoint.label}</p>
			<h1 class="orbit-title">{activeProfile.name}</h1>
			<p class="orbit-summary">{activeProfile.summary}</p>
		</div>

		<div class="plot-viewport">
			<svg
				class="orbit-svg"
				viewBox="0 0 720 480"
				role="img"
				aria-label={`Cislunar orbital trajectory plot for ${activeProfile.name}`}
			>
				<defs>
					<radialGradient id="earth-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="oklch(0.79 0.12 205 / 0.34)" />
						<stop offset="100%" stop-color="oklch(0.79 0.12 205 / 0)" />
					</radialGradient>
					<radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="oklch(0.84 0.08 82 / 0.28)" />
						<stop offset="100%" stop-color="oklch(0.84 0.08 82 / 0)" />
					</radialGradient>
				</defs>

				<line x1="24" y1="240" x2="696" y2="240" class="grid-axis" />
				<line x1="224" y1="24" x2="224" y2="456" class="grid-axis" />
				<line x1="564" y1="24" x2="564" y2="456" class="grid-axis" />
				<circle cx="224" cy="240" r="118" class="range-ring" />
				<circle cx="224" cy="240" r="214" class="range-ring" />
				<circle cx="564" cy="240" r="76" class="range-ring" />

				<circle cx="224" cy="240" r="46" fill="url(#earth-glow)" />
				<circle cx="224" cy="240" r="22" class="earth-body" />
				<circle cx="224" cy="240" r="32" class="parking-orbit" />
				<text x="224" y="294" text-anchor="middle" class="body-label">EARTH · LEO</text>

				<circle cx="564" cy="240" r="32" fill="url(#moon-glow)" />
				<circle cx="564" cy="240" r="13" class="moon-body" />
				<text x="564" y="274" text-anchor="middle" class="body-label">LUNA · LLO</text>

				<path d="M648,234 L654,240 L648,246 L642,240 Z" class="l2-marker" />
				<text x="654" y="264" text-anchor="middle" class="body-label">L2</text>

				<path d={PROFILES[0].pathD} class="orbit-track" data-orbit-path />
				<path d={PROFILES[0].pathD} class={['orbit-wake', { 'is-hidden': !showWake }]} data-orbit-wake />

				<circle cx={activeProfile.burnPoint.x} cy={activeProfile.burnPoint.y} r="6" class="burn-node" />

				<g data-probe-relay>
					<circle cx="0" cy="0" r="5" class="relay-core" />
					<circle cx="0" cy="0" r="9.5" class="relay-ring" />
				</g>

				<g data-probe-main>
					<polygon points="14,0 -8,-7 -4,0 -8,7" class="probe-hull" />
					<line x1="-13" y1="0" x2="-4" y2="0" class="probe-plume" />
				</g>
			</svg>
		</div>
	</section>

	<!-- Bottom Horizontal Telemetry & Flight Instrument Deck -->
	<footer class="instrument-deck" aria-label="Mission Telemetry and Flight Controls">
		<dl class="tele-readouts mono">
			<div class="tele-cell">
				<dt>DELTA-V</dt>
				<dd class="cyan" data-tele-dv>{activeProfile.deltaV}</dd>
			</div>
			<div class="tele-cell">
				<dt>APOGEE</dt>
				<dd data-tele-apo>{activeProfile.apogee}</dd>
			</div>
			<div class="tele-cell">
				<dt>INCLINATION</dt>
				<dd data-tele-inc>{activeProfile.inclination}</dd>
			</div>
			<div class="tele-cell">
				<dt>PERIOD</dt>
				<dd class="amber" data-tele-per>{activeProfile.period}</dd>
			</div>
		</dl>

		<div class="flight-controls">
			<label class="phase-control mono">
				<span>PHASE {Math.round(phase * 100)}%</span>
				<input
					type="range"
					min="0"
					max="1"
					step="0.002"
					value={phase}
					oninput={handlePhaseScrub}
					class="hud-slider"
					aria-label="Scrub orbital phase"
				/>
			</label>

			<div class="control-buttons">
				<div class="speed-group">
					{#each SPEEDS as s (s)}
						<button
							type="button"
							class={['hud-btn mono', { 'is-active': speed === s }]}
							onclick={() => selectSpeed(s)}
						>
							{s}×
						</button>
					{/each}
				</div>
				<button type="button" class="hud-btn primary mono" onclick={() => flight?.togglePlay()}>
					{isPlaying ? 'HOLD' : 'BURN'}
				</button>
				<button
					type="button"
					class={['hud-btn mono', { 'is-active': showWake }]}
					aria-pressed={showWake}
					onclick={() => (showWake = !showWake)}
				>
					WAKE
				</button>
			</div>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.125 0.022 248);
		color: oklch(0.94 0.01 230);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.mission-room {
		--bg: oklch(0.125 0.022 248);
		--deep: oklch(0.1 0.02 248);
		--cyan: oklch(0.79 0.12 205);
		--amber: oklch(0.78 0.14 72);
		--ink: oklch(0.94 0.01 230);
		--muted: oklch(0.66 0.025 240);
		--line: oklch(0.79 0.12 205 / 0.22);
		--line-strong: oklch(0.79 0.12 205 / 0.42);

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.mission-room *,
	.mission-room *::before,
	.mission-room *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.cyan {
		color: var(--cyan);
	}

	.amber {
		color: var(--amber);
	}

	.mission-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.8rem 1.1rem;
		background: var(--deep);
		border-bottom: 1px solid var(--line);
	}

	.mission-brand {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.beacon {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		background: var(--cyan);
		box-shadow: 0 0 10px var(--cyan);
	}

	.brand-main {
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.brand-tag {
		display: none;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.manifold-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.manifold-btn,
	.hud-btn {
		min-width: 44px;
		min-height: 44px;
		padding: 0.4rem 0.68rem;
		border: 1px solid var(--line-strong);
		background: transparent;
		color: var(--ink);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.m-code {
		color: var(--cyan);
	}

	.manifold-btn.is-active,
	.hud-btn.is-active,
	.hud-btn.primary {
		background: var(--cyan);
		color: oklch(0.11 0.02 248);
		border-color: var(--cyan);
	}

	.manifold-btn.is-active .m-code {
		color: oklch(0.11 0.02 248);
	}

	.epoch-badge {
		display: none;
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		color: var(--muted);
		gap: 0.45rem;
	}

	.sep {
		color: var(--line-strong);
	}

	.radar-canvas {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 1rem;
		min-height: 420px;
	}

	.radar-overlay-head {
		width: 100%;
		max-width: 1360px;
		margin-bottom: 0.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--amber);
		font-weight: 700;
	}

	.orbit-title {
		margin: 0;
		font-size: clamp(1.5rem, 3.6vw, 2.2rem);
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.orbit-summary {
		margin: 0;
		font-size: 0.8rem;
		color: var(--muted);
		max-width: 48ch;
	}

	.plot-viewport {
		width: 100%;
		max-width: 860px;
		display: grid;
		place-items: center;
	}

	.orbit-svg {
		width: 100%;
		height: auto;
		max-height: 520px;
		display: block;
	}

	.grid-axis {
		stroke: oklch(0.79 0.12 205 / 0.14);
		stroke-width: 1;
		stroke-dasharray: 4 6;
	}

	.range-ring {
		fill: none;
		stroke: oklch(0.79 0.12 205 / 0.14);
		stroke-width: 1;
	}

	.earth-body {
		fill: oklch(0.55 0.12 225);
		stroke: var(--cyan);
		stroke-width: 1.5;
	}

	.parking-orbit {
		fill: none;
		stroke: oklch(0.79 0.12 205 / 0.45);
		stroke-width: 1;
		stroke-dasharray: 3 4;
	}

	.moon-body {
		fill: oklch(0.76 0.04 82);
		stroke: var(--amber);
		stroke-width: 1.2;
	}

	.l2-marker {
		fill: none;
		stroke: var(--amber);
		stroke-width: 1.4;
	}

	.body-label {
		fill: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 9px;
		letter-spacing: 0.1em;
	}

	.orbit-track {
		fill: none;
		stroke: oklch(0.79 0.12 205 / 0.25);
		stroke-width: 1.5;
		stroke-dasharray: 5 5;
	}

	.orbit-wake {
		fill: none;
		stroke: var(--cyan);
		stroke-width: 2.4;
		transition: opacity 200ms ease;
	}

	.orbit-wake.is-hidden {
		opacity: 0;
	}

	.burn-node {
		fill: var(--amber);
		stroke: oklch(0.95 0.05 82);
		stroke-width: 1.5;
	}

	.relay-core {
		fill: var(--amber);
	}

	.relay-ring {
		fill: none;
		stroke: oklch(0.78 0.14 72 / 0.55);
		stroke-width: 1.2;
	}

	.probe-hull {
		fill: var(--ink);
		stroke: var(--cyan);
		stroke-width: 1.5;
	}

	.probe-plume {
		stroke: var(--amber);
		stroke-width: 2.5;
	}

	.instrument-deck {
		background: var(--deep);
		border-top: 1px solid var(--line);
		padding: 0.9rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.tele-readouts {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.tele-cell dt {
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
		margin-bottom: 0.15rem;
	}

	.tele-cell dd {
		margin: 0;
		font-size: 0.8rem;
		font-weight: 700;
	}

	.flight-controls {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.phase-control {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.hud-slider {
		flex: 1;
		accent-color: var(--cyan);
		cursor: pointer;
	}

	.control-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.speed-group {
		display: inline-flex;
		gap: 0.25rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.manifold-btn:not(.is-active):hover,
		.hud-btn:not(.is-active):not(.primary):hover {
			border-color: var(--cyan);
			background: oklch(0.18 0.03 245);
		}
	}

	@media (min-width: 900px) {
		.mission-bar {
			padding: 0.85rem 2.25rem;
		}

		.brand-tag,
		.epoch-badge {
			display: inline-flex;
		}

		.radar-canvas {
			padding: 1.5rem 2.25rem;
		}

		.radar-overlay-head {
			position: absolute;
			top: 1.75rem;
			left: 2.25rem;
			width: auto;
			pointer-events: none;
		}

		.instrument-deck {
			padding: 0.95rem 2.25rem;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 2rem;
		}

		.tele-readouts {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 1.75rem;
		}

		.flight-controls {
			flex-direction: row;
			align-items: center;
			gap: 1.25rem;
		}

		.phase-control {
			width: 210px;
		}
	}
</style>
