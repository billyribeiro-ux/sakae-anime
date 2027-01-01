<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface RailRoute {
		id: string;
		train: string;
		corridor: string;
		vmax: string;
		departure: string;
		tunnel: string;
		notes: string;
	}

	const ROUTES: RailRoute[] = [
		{
			id: 'bz-01',
			train: 'IC 812 · BERNINA',
			corridor: 'Zürich HB → Lugano',
			vmax: '250 KM/H',
			departure: '07:05',
			tunnel: 'Gotthard Base · 57.1 km',
			notes: 'High-velocity slipstream vectors stretch across the procedural canvas as the train enters the 57 km Alpine base bore.'
		},
		{
			id: 'bz-02',
			train: 'EC 151 · LÖTSCHBERG',
			corridor: 'Basel SBB → Brig',
			vmax: '220 KM/H',
			departure: '08:28',
			tunnel: 'Lötschberg Base · 34.6 km',
			notes: 'Precision Swiss interval timetable synced to scroll speed-line density and real-time velocity readout.'
		},
		{
			id: 'bz-03',
			train: 'IR 90 · RHONE',
			corridor: 'Genève → Visp',
			vmax: '200 KM/H',
			departure: '09:42',
			tunnel: 'Simplon Portal · 19.8 km',
			notes: 'Cantonal traction schedule calibrated to 30-minute clock-face headways across the Valais corridor.'
		}
	];

	let activeRoute = $state(0);
	let speedKmh = $state(184);
	let boostActive = $state(false);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;
	let rootEl: HTMLElement | null = null;

	const currentRoute = $derived(ROUTES[activeRoute] ?? ROUTES[0]);

	function toggleBoost() {
		boostActive = !boostActive;
		speedKmh = boostActive ? 250 : 184;
	}

	function jumpToRoute(idx: number) {
		activeRoute = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-route-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachSpeedRig: Attachment<HTMLElement> = (node) => {
		rootEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		// The plugin starts a persistent RAF on import, even without any triggers.
		let detached = false;
		let stop: (() => void) | undefined;
		const { globals } = gsap.core as typeof gsap.core & { globals?: () => { ScrollTrigger?: unknown } };
		const firstRegistration = globals && !globals().ScrollTrigger;
		void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
			const runtime = ScrollTrigger as typeof ScrollTrigger & { cinemaPaused?: boolean };
			const owned = firstRegistration || runtime.cinemaPaused;
			gsap.registerPlugin(ScrollTrigger);
			if (runtime.cinemaPaused) {
				ScrollTrigger.enable();
				delete runtime.cinemaPaused;
			}

			const release = () => {
				// A pre-existing plugin, another trigger or another ticker user belongs to the host.
				if (!owned || ScrollTrigger.getAll().length) return;
				const { _listeners } = gsap.ticker as gsap.Ticker & { _listeners?: unknown[] };
				if (!_listeners?.every((fn) => fn === gsap.updateRoot)) return;
				ScrollTrigger.disable(false, false);
				runtime.cinemaPaused = true;
				if (!gsap.globalTimeline.getChildren().some((item) => !item.paused())) gsap.ticker.sleep();
			};
			if (detached) return release();
			const dispose = startMotion(node, ScrollTrigger);
			stop = () => {
				dispose();
				release();
			};
		});

		return () => {
			detached = true;
			mq.removeEventListener('change', onMotion);
			stop?.();
		};
	};

	function startMotion(node: HTMLElement, ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger) {
		const lenis = new Lenis({
			duration: 1.08,
			smoothWheel: true,
			wheelMultiplier: 0.95
		});
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const canvas = node.querySelector<HTMLCanvasElement>('[data-speed-canvas]');
		const ctx2d = canvas?.getContext('2d') ?? null;

		const streaks = Array.from({ length: 48 }, (_, i) => ({
			x: ((i * 73) % 100) / 100,
			y: ((i * 29 + 11) % 100) / 100,
			len: 0.08 + ((i * 17) % 22) / 100,
			speed: 0.35 + ((i * 13) % 18) / 25,
			accent: i % 5 === 0
		}));

		const resizeCanvas = () => {
			if (!canvas) return;
			const rect = canvas.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.max(1, Math.round(rect.width * dpr));
			canvas.height = Math.max(1, Math.round(rect.height * dpr));
		};
		resizeCanvas();
		window.addEventListener('resize', resizeCanvas);

		let scrollVel = 0;
		lenis.on('scroll', (e: { velocity: number }) => {
			scrollVel = Math.min(40, Math.abs(e.velocity));
			speedKmh = Math.min(285, Math.round((boostActive ? 250 : 184) + scrollVel * 2.4));
		});

		const ctx = gsap.context(() => {
			const rows = gsap.utils.toArray<HTMLElement>('[data-route-row]', node);
			rows.forEach((row, idx) => {
				ScrollTrigger.create({
					trigger: row,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activeRoute = idx;
					},
					onEnterBack: () => {
						activeRoute = idx;
					}
				});
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			lenis.raf(timeSec * 1000);
			scrollVel *= 0.92;

			if (canvas && ctx2d) {
				const w = canvas.width;
				const h = canvas.height;
				ctx2d.fillStyle = '#f2efe9';
				ctx2d.fillRect(0, 0, w, h);

				// Subtle timetable gridlines
				ctx2d.strokeStyle = 'rgba(20, 20, 24, 0.08)';
				ctx2d.lineWidth = 1;
				for (let gx = 0; gx < w; gx += Math.max(36, Math.round(w / 10))) {
					ctx2d.beginPath();
					ctx2d.moveTo(gx, 0);
					ctx2d.lineTo(gx, h);
					ctx2d.stroke();
				}

				const mult = (boostActive ? 1.8 : 1.0) + scrollVel * 0.14;
				for (const s of streaks) {
					s.x -= 0.011 * s.speed * mult;
					if (s.x + s.len < 0) s.x = 1.05;
					const sx = s.x * w;
					const sy = s.y * h;
					const sw = s.len * w * (0.8 + mult * 0.45);
					ctx2d.fillStyle = s.accent ? '#d93829' : '#16161a';
					ctx2d.fillRect(sx, sy, sw, s.accent ? 3.5 : 2);
				}
			}
		};
		gsap.ticker.add(onTick);

		return () => {
			disposed = true;
			window.removeEventListener('resize', resizeCanvas);
			gsap.ticker.remove(onTick);
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootEl = null;
		};
	}
</script>

<div class="rail-root" {@attach attachSpeedRig}>
	<header class="rail-bar">
		<div class="brand">
			<span class="swiss-cross" aria-hidden="true">+</span>
			<span class="brand-name">BAHNZEIT</span>
			<span class="brand-sub">ALPINE TIMETABLE PRESS · BERN</span>
		</div>
		<div class="status">
			<span class="tag">{speedKmh} KM/H</span>
			<span class="tag red">{currentRoute.departure} DEP</span>
		</div>
	</header>

	<section class="hero-rail">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">TAKTFAHRPLAN 2026 · SCROLL SPEED-LINES CANVAS</span>
				<h1 class="rail-h1">
					ALPINE<br />
					VELOCITY<br />
					<span class="red-txt">LINES.</span>
				</h1>
				<p class="rail-lead">
					A real-time Canvas2D slipstream field accelerates with scroll momentum alongside Swiss
					clock-face railway timetables and base-tunnel telemetry.
				</p>

				<div class="actions">
					<button type="button" class="rail-cta" onclick={toggleBoost}>
						{boostActive ? 'CRUISE 184 KM/H' : 'ENGAGE 250 KM/H BOOST'}
					</button>
					<div class="tabs" role="group" aria-label="Select railway corridor">
						{#each ROUTES as r, idx (r.id)}
							{const isCurrent = $derived(idx === activeRoute)}
							<button
								type="button"
								class={['tab-btn', { active: isCurrent }]}
								onclick={() => jumpToRoute(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="specs">
					<div><dt>SERVICE</dt><dd>{currentRoute.train}</dd></div>
					<div><dt>CORRIDOR</dt><dd>{currentRoute.corridor}</dd></div>
					<div><dt>TUNNEL</dt><dd>{currentRoute.tunnel}</dd></div>
					<div><dt>VMAX</dt><dd>{currentRoute.vmax}</dd></div>
				</dl>
			</div>

			<div class="speed-stage">
				<canvas class="speed-canvas" data-speed-canvas aria-hidden="true"></canvas>
				<div class="speed-overlay">
					<span class="big-kmh">{speedKmh}</span>
					<span class="kmh-unit">KM/H · {currentRoute.corridor.toUpperCase()}</span>
				</div>
			</div>
		</div>
	</section>

	<section class="timetable-section" aria-label="Alpine railway corridor timetable">
		<div class="sec-head">
			<span class="kicker">02 · CLOCK-FACE CORRIDOR LEDGER</span>
			<h2>Three High-Speed Alpine Crossings — Scroll to Accelerate Slipstream</h2>
		</div>

		<div class="route-list">
			{#each ROUTES as r, idx (r.id)}
				{const isCurrent = $derived(idx === activeRoute)}
				<article class={['route-row', { active: isCurrent }]} data-route-row={idx}>
					<div class="row-time">{r.departure}</div>
					<div class="row-main">
						<span class="row-code">{r.train}</span>
						<h3>{r.corridor}</h3>
						<p>{r.notes}</p>
					</div>
					<div class="row-meta">
						<span>{r.tunnel}</span>
						<strong>{r.vmax}</strong>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.rail-root {
		--paper: oklch(95.5% 0.009 88);
		--paper-alt: oklch(91.5% 0.012 86);
		--ink: oklch(13% 0.01 260);
		--ink-muted: oklch(40% 0.012 260);
		--red: oklch(57% 0.22 27);
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--paper);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.rail-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 58px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(95.5% 0.009 88 / 0.92);
		backdrop-filter: blur(8px);
		border-bottom: 2px solid var(--ink);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.swiss-cross {
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		background: var(--red);
		color: var(--paper);
		font-weight: 900;
		font-size: 1rem;
	}

	.brand-name {
		font-weight: 800;
		font-size: 0.92rem;
		letter-spacing: 0.08em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--ink-muted);
	}

	.status {
		display: flex;
		gap: 0.45rem;
	}

	.tag {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--ink);
		font-variant-numeric: tabular-nums;
	}

	.tag.red {
		background: var(--red);
		border-color: var(--red);
		color: var(--paper);
		font-weight: 700;
	}

	.hero-rail {
		padding: 1.5rem 1rem 2.5rem;
		border-bottom: 2px solid var(--ink);
	}

	.hero-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.hero-copy {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		color: var(--red);
		font-weight: 700;
	}

	.rail-h1 {
		margin: 0;
		font-weight: 900;
		font-size: clamp(2.8rem, 8vw, 5.8rem);
		line-height: 0.88;
		letter-spacing: -0.04em;
		min-height: 2.75em;
	}

	.red-txt {
		color: var(--red);
	}

	.rail-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.6em;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.rail-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--ink);
		color: var(--paper);
		border: 2px solid var(--ink);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.tabs {
		display: flex;
		gap: 0.35rem;
	}

	.tab-btn {
		min-width: 44px;
		min-height: 44px;
		background: transparent;
		border: 1px solid var(--ink);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		font-weight: 700;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--red);
		border-color: var(--red);
		color: var(--paper);
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--ink);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.15rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.speed-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 2px solid var(--ink);
		background: var(--paper-alt);
		overflow: hidden;
	}

	.speed-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.speed-overlay {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		display: flex;
		flex-direction: column;
		padding: 0.75rem 1rem;
		background: oklch(95.5% 0.009 88 / 0.88);
		border: 1px solid var(--ink);
	}

	.big-kmh {
		font-family: var(--font-mono);
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		font-weight: 800;
		line-height: 1;
		font-variant-numeric: tabular-nums;
	}

	.kmh-unit {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--red);
		font-weight: 700;
	}

	.timetable-section {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.sec-head {
		margin-bottom: 2rem;
	}

	.sec-head h2 {
		margin: 0.4rem 0 0;
		font-size: clamp(1.6rem, 3.6vw, 2.7rem);
		font-weight: 800;
		line-height: 1.08;
	}

	.route-list {
		display: flex;
		flex-direction: column;
		border-top: 2px solid var(--ink);
	}

	.route-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.85rem;
		padding: 1.5rem 0;
		border-bottom: 1px solid var(--ink);
		align-items: baseline;
	}

	.route-row.active .row-time {
		color: var(--red);
	}

	.row-time {
		font-family: var(--font-mono);
		font-size: 2rem;
		font-weight: 800;
	}

	.row-code {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--red);
		font-weight: 700;
	}

	.row-main h3 {
		margin: 0.2rem 0 0.45rem;
		font-size: 1.45rem;
		font-weight: 800;
	}

	.row-main p {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.5;
		max-width: 52ch;
	}

	.row-meta {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.rail-cta:hover {
			background: var(--red);
			border-color: var(--red);
		}
	}

	@media (min-width: 768px) {
		.rail-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: inline;
		}

		.hero-rail {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.route-row {
			grid-template-columns: 120px minmax(0, 1fr) 220px;
		}

		.row-meta {
			flex-direction: column;
			align-items: flex-end;
		}
	}

	@media (min-width: 1200px) {
		.rail-bar {
			padding: 0 2.5rem;
		}

		.hero-rail {
			min-height: calc(100dvh - 58px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.speed-stage {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.speed-canvas {
			display: none;
		}
	}
</style>
