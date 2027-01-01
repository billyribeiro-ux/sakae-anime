<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface AcousticHall {
		id: string;
		code: string;
		name: string;
		city: string;
		rt60: string;
		freqHz: number;
		seats: string;
		notes: string;
	}

	const HALLS: AcousticHall[] = [
		{
			id: 'kk-01',
			code: 'KK-01 · SYMPHONY',
			name: 'Elbklang Großer Saal',
			city: 'Hamburg',
			rt60: '2.15 s RT60',
			freqHz: 440,
			seats: '2,100 Seats',
			notes: 'Milled gypsum-fiber acoustic skin diffuses early reflections within 22ms across terraced vineyard tiers.'
		},
		{
			id: 'kk-02',
			code: 'KK-02 · CHAMBER',
			name: 'Murhalle Kammer',
			city: 'Graz',
			rt60: '1.62 s RT60',
			freqHz: 620,
			seats: '680 Seats',
			notes: 'Cast architectural concrete ribs paired with brass Helmholtz resonators tuned to warm low-mid string decay.'
		},
		{
			id: 'kk-03',
			code: 'KK-03 · ANECHOIC',
			name: 'Freifeld Lab IV',
			city: 'Vienna',
			rt60: '0.08 s RT60',
			freqHz: 880,
			seats: 'Calibration Rig',
			notes: 'Wedge-lined reference chamber measuring impulse decay envelopes down to -84 dBA noise floor.'
		}
	];

	let activeHall = $state(0);
	let scrubProgress = $state(0.25);
	let harmonicBoost = $state(false);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;
	let rootEl: HTMLElement | null = null;

	const currentHall = $derived(HALLS[activeHall] ?? HALLS[0]);

	function toggleHarmonic() {
		harmonicBoost = !harmonicBoost;
	}

	function selectHall(idx: number) {
		activeHall = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-hall-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachWaveRig: Attachment<HTMLElement> = (node) => {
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
			duration: 1.15,
			smoothWheel: true,
			wheelMultiplier: 0.95
		});
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const canvas = node.querySelector<HTMLCanvasElement>('[data-wave-canvas]');
		const ctx2d = canvas?.getContext('2d') ?? null;

		const syncCanvas = () => {
			if (!canvas) return;
			const host = canvas.parentElement ?? canvas;
			const rect = host.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.max(1, Math.round(rect.width * dpr));
			canvas.height = Math.max(1, Math.round(rect.height * dpr));
		};
		syncCanvas();
		const ro = new ResizeObserver(syncCanvas);
		if (canvas?.parentElement) ro.observe(canvas.parentElement);

		lenis.on('scroll', (e: { progress: number }) => {
			scrubProgress = e.progress;
		});

		const ctx = gsap.context(() => {
			const rows = gsap.utils.toArray<HTMLElement>('[data-hall-row]', node);
			rows.forEach((row, idx) => {
				ScrollTrigger.create({
					trigger: row,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activeHall = idx;
					},
					onEnterBack: () => {
						activeHall = idx;
					}
				});
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			lenis.raf(timeSec * 1000);

			if (canvas && ctx2d) {
				const w = canvas.width;
				const h = canvas.height;
				ctx2d.fillStyle = '#191714';
				ctx2d.fillRect(0, 0, w, h);

				// Acoustic reference axis
				ctx2d.strokeStyle = 'rgba(235, 228, 214, 0.14)';
				ctx2d.lineWidth = 1;
				ctx2d.beginPath();
				ctx2d.moveTo(0, h * 0.5);
				ctx2d.lineTo(w, h * 0.5);
				ctx2d.stroke();

				const freq = (activeHall + 1) * 2.2 + scrubProgress * 4.5 + (harmonicBoost ? 2.5 : 0);
				const amp = h * (harmonicBoost ? 0.34 : 0.24);

				// 3 layered harmonic waveforms
				const colors = ['rgba(202, 162, 92, 0.92)', 'rgba(235, 228, 214, 0.55)', 'rgba(202, 162, 92, 0.32)'];
				for (let layer = 0; layer < 3; layer++) {
					ctx2d.beginPath();
					ctx2d.strokeStyle = colors[layer];
					ctx2d.lineWidth = layer === 0 ? 2.6 : 1.3;
					for (let x = 0; x <= w; x += 4) {
						const nx = x / w;
						const env = Math.sin(nx * Math.PI);
						const y =
							h * 0.5 +
							Math.sin(nx * Math.PI * (freq + layer * 1.6) + timeSec * (2.2 + layer * 0.5) + scrubProgress * 8) *
								amp *
								env *
								(1 - layer * 0.22);
						if (x === 0) ctx2d.moveTo(x, y);
						else ctx2d.lineTo(x, y);
					}
					ctx2d.stroke();
				}
			}
		};
		gsap.ticker.add(onTick);

		return () => {
			disposed = true;
			ro.disconnect();
			gsap.ticker.remove(onTick);
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootEl = null;
		};
	}
</script>

<div class="klang-root" {@attach attachWaveRig}>
	<header class="klang-bar">
		<div class="brand">
			<span class="brass-mark" aria-hidden="true"></span>
			<div>
				<span class="brand-name">KLANGKÖRPER</span>
				<span class="brand-sub">ACOUSTIC HALL ENGINEERING · HAMBURG</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">{currentHall.freqHz} HZ</span>
			<span class="chip brass">{currentHall.rt60}</span>
		</div>
	</header>

	<section class="hero-hall">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">IMPULSE RESPONSE · SCROLL CANVAS WAVEFORM SCRUB</span>
				<h1 class="klang-h1">
					Acoustic<br />
					<span class="brass-txt">Harmonic</span><br />
					Envelope.
				</h1>
				<p class="klang-lead">
					A real-time Canvas2D harmonic oscilloscope scrubs through early-reflection impulse
					envelopes as you scroll across three engineered concrete and brass concert halls.
				</p>

				<div class="actions">
					<button type="button" class="klang-cta" onclick={toggleHarmonic}>
						{harmonicBoost ? 'NORMALIZE OVERTONES' : 'BOOST 3RD HARMONIC'}
					</button>
					<div class="tabs" role="group" aria-label="Select acoustic hall">
						{#each HALLS as h, idx (h.id)}
							{const isCurrent = $derived(idx === activeHall)}
							<button
								type="button"
								class={['tab-btn', { active: isCurrent }]}
								onclick={() => selectHall(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="specs">
					<div><dt>HALL</dt><dd>{currentHall.name}</dd></div>
					<div><dt>CITY</dt><dd>{currentHall.city}</dd></div>
					<div><dt>DECAY</dt><dd>{currentHall.rt60}</dd></div>
					<div><dt>CAPACITY</dt><dd>{currentHall.seats}</dd></div>
				</dl>
			</div>

			<div class="scope-vessel">
				<canvas class="wave-canvas" data-wave-canvas aria-hidden="true"></canvas>
				<div class="scope-caption">
					<span>{currentHall.code}</span>
					<span>SCRUB {Math.round(scrubProgress * 100)}% · {currentHall.rt60}</span>
				</div>
			</div>
		</div>
	</section>

	<section class="halls-section" aria-label="Acoustic hall impulse monographs">
		<div class="sec-head">
			<span class="kicker">02 · REVERBERATION &amp; IMPULSE ARCHIVE</span>
			<h2>Three Acoustic Spaces — Scrubbing Harmonic Density on Scroll</h2>
		</div>

		<div class="halls-grid">
			{#each HALLS as h, idx (h.id)}
				{const isCurrent = $derived(idx === activeHall)}
				<article class={['hall-card', { active: isCurrent }]} data-hall-row={idx}>
					<div class="hall-top">
						<span>{h.code}</span>
						<span>{h.city}</span>
					</div>
					<h3>{h.name}</h3>
					<p class="hall-sub">{h.rt60} · {h.seats}</p>
					<p class="hall-notes">{h.notes}</p>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.klang-root {
		--bg: oklch(17.5% 0.008 75);
		--panel: oklch(22.5% 0.01 75);
		--ink: oklch(93% 0.01 84);
		--ink-muted: oklch(72% 0.012 80);
		--brass: oklch(73% 0.115 82);
		--rule: oklch(93% 0.01 84 / 0.16);
		--font-sans: 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.klang-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(17.5% 0.008 75 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.brass-mark {
		width: 6px;
		height: 24px;
		background: var(--brass);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: 0.08em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.hud {
		display: flex;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.chip.brass {
		border-color: var(--brass);
		color: var(--brass);
	}

	.hero-hall {
		padding: 1.5rem 1rem 2.5rem;
		border-bottom: 1px solid var(--rule);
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
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--brass);
	}

	.klang-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.brass-txt {
		color: var(--brass);
	}

	.klang-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.klang-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--brass);
		color: oklch(14% 0.008 75);
		border: 1px solid var(--brass);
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
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		border-color: var(--brass);
		color: var(--brass);
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.85rem;
	}

	.scope-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid oklch(73% 0.115 82 / 0.38);
		background: oklch(12% 0.007 75);
		overflow: hidden;
	}

	.wave-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.scope-caption {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--brass);
		pointer-events: none;
	}

	.halls-section {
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
		line-height: 1.08;
	}

	.halls-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.hall-card {
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.hall-card.active {
		border-color: var(--brass);
	}

	.hall-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--brass);
	}

	.hall-card h3 {
		margin: 0;
		font-size: 1.3rem;
	}

	.hall-sub {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.hall-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.klang-cta:hover {
			background: var(--ink);
			border-color: var(--ink);
		}
	}

	@media (min-width: 768px) {
		.klang-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-hall {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.halls-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.klang-bar {
			padding: 0 2.5rem;
		}

		.hero-hall {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.scope-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.wave-canvas {
			display: none;
		}
	}
</style>
