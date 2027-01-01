<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface FlightPass {
		id: string;
		sortie: string;
		airframe: string;
		mach: string;
		altitude: string;
		dynPressure: string;
		notes: string;
	}

	const SORTIES: FlightPass[] = [
		{
			id: 'ks-01',
			sortie: 'FLT-409 · SCHLIEREN',
			airframe: 'Kestrel X-14 Delta',
			mach: 'M 1.84',
			altitude: '52,400 FT',
			dynPressure: '418 PSF',
			notes: 'Oblique bow-shock attachment verified across leading-edge strake during transonic acceleration corridor.'
		},
		{
			id: 'ks-02',
			sortie: 'FLT-417 · THERMAL',
			airframe: 'Kestrel X-14B Testbed',
			mach: 'M 2.31',
			altitude: '64,100 FT',
			dynPressure: '512 PSF',
			notes: 'Titanium-aluminide inlet lip telemetry held within 1.4% of predicted stagnation temperature profile.'
		},
		{
			id: 'ks-03',
			sortie: 'FLT-428 · FLUTTER',
			airframe: 'Kestrel V-9 Glider',
			mach: 'M 0.94',
			altitude: '38,800 FT',
			dynPressure: '296 PSF',
			notes: 'Active aeroelastic wing-tip damping suppressed 14.2 Hz buffet onset across full dynamic envelope.'
		}
	];

	const CELLS = Array.from({ length: 24 }, (_, idx) => {
		const row = Math.floor(idx / 6);
		const col = idx % 6;
		return { idx, parity: (row + col) % 2 === 0 ? 'even' : 'odd' };
	});

	let activeSortie = $state(0);
	let phaseParity = $state<'even' | 'odd'>('even');
	let scrubVal = $state(0);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentSortie = $derived(SORTIES[activeSortie] ?? SORTIES[0]);

	function pulseCheckerboard() {
		phaseParity = phaseParity === 'even' ? 'odd' : 'even';
		if (!rootEl || reducedMotion) return;
		const evenCells = gsap.utils.toArray<HTMLElement>('[data-hero-cell="even"]', rootEl);
		const oddCells = gsap.utils.toArray<HTMLElement>('[data-hero-cell="odd"]', rootEl);
		gsap.to(evenCells, {
			scale: phaseParity === 'even' ? 0.05 : 1,
			opacity: phaseParity === 'even' ? 0 : 0.88,
			duration: 0.55,
			stagger: 0.02,
			ease: 'power2.inOut',
			overwrite: 'auto'
		});
		gsap.to(oddCells, {
			scale: phaseParity === 'odd' ? 0.05 : 1,
			opacity: phaseParity === 'odd' ? 0 : 0.88,
			duration: 0.55,
			stagger: 0.02,
			ease: 'power2.inOut',
			overwrite: 'auto'
		});
	}

	function selectSortie(idx: number) {
		activeSortie = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-sortie-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachTelemetryRig: Attachment<HTMLElement> = (node) => {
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
			duration: 1.1,
			smoothWheel: true,
			wheelMultiplier: 0.95
		});
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const ctx = gsap.context(() => {
			const heroEven = gsap.utils.toArray<HTMLElement>('[data-hero-cell="even"]', node);
			const heroOdd = gsap.utils.toArray<HTMLElement>('[data-hero-cell="odd"]', node);

			const heroTl = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.35 });
			heroTl
				.fromTo(heroEven, { opacity: 0.86, scale: 1 }, { opacity: 0.06, scale: 0.15, duration: 0.9, stagger: 0.025, ease: 'power2.inOut' }, 0)
				.fromTo(heroOdd, { opacity: 0.86, scale: 1 }, { opacity: 0.06, scale: 0.15, duration: 0.9, stagger: 0.025, ease: 'power2.inOut' }, 0.35);

			const rows = gsap.utils.toArray<HTMLElement>('[data-sortie-row]', node);
			rows.forEach((row, idx) => {
				const evens = gsap.utils.toArray<HTMLElement>('[data-check-cell="even"]', row);
				const odds = gsap.utils.toArray<HTMLElement>('[data-check-cell="odd"]', row);
				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: row,
						start: 'top 82%',
						end: 'center 30%',
						scrub: 0.55,
						onEnter: () => {
							activeSortie = idx;
						},
						onEnterBack: () => {
							activeSortie = idx;
						},
						onUpdate: (self) => {
							scrubVal = Math.round(self.progress * 100);
						}
					}
				});
				tl.fromTo(evens, { opacity: 0.95, scale: 1 }, { opacity: 0, scale: 0.06, stagger: 0.02, ease: 'none' }, 0)
					.fromTo(odds, { opacity: 0.95, scale: 1 }, { opacity: 0, scale: 0.06, stagger: 0.02, ease: 'none' }, 0.25);
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			lenis.raf(timeSec * 1000);
		};
		gsap.ticker.add(onTick);

		return () => {
			disposed = true;
			gsap.ticker.remove(onTick);
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootEl = null;
		};
	}
</script>

<div class="hud-root" {@attach attachTelemetryRig}>
	<header class="hud-bar">
		<div class="hud-brand">
			<span class="reticle-icon" aria-hidden="true"></span>
			<div>
				<span class="brand-name">KESTREL AVIONICS</span>
				<span class="brand-sub">FLIGHT-TEST TELEMETRY · MOJAVE</span>
			</div>
		</div>
		<div class="hud-status">
			<span class="hud-chip">PHASE {scrubVal}%</span>
			<span class="hud-chip cyan">{currentSortie.mach}</span>
		</div>
	</header>

	<section class="hero-hud">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">SCHLIEREN OPTICAL ARCHIVE · CHECKERBOARD PHASE REVEAL</span>
				<h1 class="hud-h1">
					Supersonic<br />
					<span class="cyan-txt">Parity</span><br />
					Telemetry.
				</h1>
				<p class="hud-lead">
					Alternating even-and-odd telemetry shutters wipe in staggered checkerboard phases on scroll,
					uncovering Mach bow-shock imagery and live airframe pressure envelopes.
				</p>

				<div class="hud-actions">
					<button type="button" class="hud-cta" onclick={pulseCheckerboard}>
						TOGGLE PARITY MASK ({phaseParity.toUpperCase()})
					</button>
					<div class="sortie-tabs" role="group" aria-label="Select flight sortie">
						{#each SORTIES as s, idx (s.id)}
							{const isCurrent = $derived(idx === activeSortie)}
							<button
								type="button"
								class={['sortie-btn', { active: isCurrent }]}
								onclick={() => selectSortie(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="hud-specs">
					<div><dt>AIRFRAME</dt><dd>{currentSortie.airframe}</dd></div>
					<div><dt>MACH</dt><dd>{currentSortie.mach}</dd></div>
					<div><dt>ALTITUDE</dt><dd>{currentSortie.altitude}</dd></div>
					<div><dt>Q-BAR</dt><dd>{currentSortie.dynPressure}</dd></div>
				</dl>
			</div>

			<div class="hud-scope">
				<div class="scope-frame">
					<svg viewBox="0 0 480 340" class="schlieren-svg" aria-label="{currentSortie.airframe} shockwave telemetry">
						<defs>
							<radialGradient id="shock-glow" cx="35%" cy="50%" r="65%">
								<stop offset="0%" stop-color="oklch(76% 0.14 205)" stop-opacity="0.35" />
								<stop offset="60%" stop-color="oklch(24% 0.04 235)" stop-opacity="0.85" />
								<stop offset="100%" stop-color="oklch(10% 0.015 245)" stop-opacity="1" />
							</radialGradient>
						</defs>
						<rect width="480" height="340" fill="url(#shock-glow)" />
						<!-- Mach cone shockwaves -->
						<path d="M110 170 L450 32 M110 170 L450 308" fill="none" stroke="oklch(78% 0.14 205)" stroke-width="1.8" />
						<path d="M150 170 L460 72 M150 170 L460 268" fill="none" stroke="oklch(76% 0.15 72 / 0.75)" stroke-width="1.2" stroke-dasharray="5 5" />
						<!-- Delta airframe silhouette -->
						<polygon points="116,170 290,144 338,170 290,196" fill="oklch(90% 0.02 220 / 0.9)" />
						<line x1="20" y1="170" x2="460" y2="170" stroke="oklch(78% 0.14 205 / 0.3)" stroke-width="0.9" />
						<circle cx="230" cy="170" r="88" fill="none" stroke="oklch(78% 0.14 205 / 0.32)" stroke-dasharray="3 6" />
					</svg>

					<div class="checker-grid" aria-hidden="true">
						{#each CELLS as cell (cell.idx)}
							<span class={['checker-cell', cell.parity]} data-hero-cell={cell.parity}></span>
						{/each}
					</div>
				</div>
				<div class="scope-foot">
					<span>{currentSortie.sortie}</span>
					<span>6×4 PARITY CHECKER MATRIX</span>
				</div>
			</div>
		</div>
	</section>

	<section class="sortie-archive" aria-label="Scroll checkerboard reveal sorties">
		<div class="sec-head">
			<span class="kicker">02 · TWO-PHASE CHECKERBOARD REVEAL SEQUENCE</span>
			<h2>Three Flight-Test Passes — Even Cells Lead, Odd Cells Follow</h2>
		</div>

		<div class="sortie-list">
			{#each SORTIES as s, idx (s.id)}
				<article class="sortie-row" data-sortie-row={idx}>
					<div class="sortie-info">
						<span class="sortie-code">{s.sortie}</span>
						<h3>{s.airframe}</h3>
						<p class="sortie-metrics">{s.mach} · {s.altitude} · {s.dynPressure}</p>
						<p class="sortie-notes">{s.notes}</p>
					</div>

					<div class="sortie-window">
						<div class="sortie-plate">
							<span class="plate-mach">{s.mach}</span>
							<div class="plate-foot">
								<strong>{s.airframe}</strong>
								<span>{s.altitude}</span>
							</div>
						</div>
						<div class="checker-grid" aria-hidden="true">
							{#each CELLS as cell (cell.idx)}
								<span class={['checker-cell', cell.parity]} data-check-cell={cell.parity}></span>
							{/each}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.hud-root {
		--bg: oklch(11% 0.018 242);
		--panel: oklch(15.5% 0.022 242);
		--ink: oklch(94% 0.012 225);
		--ink-muted: oklch(72% 0.02 230);
		--cyan: oklch(78% 0.14 205);
		--amber: oklch(76% 0.15 72);
		--rule: oklch(78% 0.14 205 / 0.22);
		--font-sans: 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			linear-gradient(to right, oklch(78% 0.14 205 / 0.04) 1px, transparent 1px),
			linear-gradient(to bottom, oklch(78% 0.14 205 / 0.04) 1px, transparent 1px),
			var(--bg);
		background-size: 48px 48px;
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.hud-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(11% 0.018 242 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.hud-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.reticle-icon {
		width: 1.4rem;
		height: 1.4rem;
		border: 1.5px solid var(--cyan);
		position: relative;
		flex-shrink: 0;
	}

	.reticle-icon::after {
		content: '';
		position: absolute;
		inset: 4px;
		background: var(--amber);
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

	.hud-status {
		display: flex;
		gap: 0.45rem;
	}

	.hud-chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.hud-chip.cyan {
		color: var(--cyan);
		border-color: var(--cyan);
	}

	.hero-hud {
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
		color: var(--amber);
	}

	.hud-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.03em;
		min-height: 2.85em;
	}

	.cyan-txt {
		color: var(--cyan);
	}

	.hud-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.hud-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.hud-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--cyan);
		color: oklch(11% 0.018 242);
		border: 1px solid var(--cyan);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.sortie-tabs {
		display: flex;
		gap: 0.35rem;
	}

	.sortie-btn {
		min-width: 44px;
		min-height: 44px;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.sortie-btn.active {
		border-color: var(--amber);
		color: var(--amber);
	}

	.hud-specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.hud-specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.hud-specs dd {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.84rem;
	}

	.hud-scope {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.scope-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 480 / 340;
		overflow: hidden;
		border: 1px solid var(--rule);
	}

	.schlieren-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.checker-grid {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		grid-template-rows: repeat(4, 1fr);
		pointer-events: none;
	}

	.checker-cell {
		border: 0.5px solid oklch(78% 0.14 205 / 0.24);
		will-change: transform, opacity;
	}

	.checker-cell.even {
		background: oklch(14% 0.025 242 / 0.92);
	}

	.checker-cell.odd {
		background: oklch(18% 0.032 232 / 0.92);
	}

	.scope-foot {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--cyan);
	}

	.sortie-archive {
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

	.sortie-list {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.sortie-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: start;
	}

	.sortie-code {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--amber);
	}

	.sortie-info h3 {
		margin: 0.3rem 0 0.2rem;
		font-size: clamp(1.5rem, 3vw, 2.1rem);
	}

	.sortie-metrics {
		margin: 0 0 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--cyan);
	}

	.sortie-notes {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.sortie-window {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 10;
		border: 1px solid var(--rule);
		overflow: hidden;
	}

	.sortie-plate {
		width: 100%;
		height: 100%;
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		background:
			radial-gradient(circle at 24% 48%, oklch(78% 0.14 205 / 0.25), transparent 56%),
			linear-gradient(145deg, oklch(17% 0.03 242), oklch(10% 0.016 248));
	}

	.plate-mach {
		font-family: var(--font-mono);
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		font-weight: 700;
		color: var(--cyan);
	}

	.plate-foot {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.7rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.hud-cta:hover {
			background: var(--amber);
			border-color: var(--amber);
		}

		.sortie-btn:hover {
			border-color: var(--cyan);
		}
	}

	@media (min-width: 768px) {
		.hud-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-hud {
			padding: 2rem 1.75rem 3rem;
		}

		.hud-specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.sortie-archive {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.hud-bar {
			padding: 0 2.5rem;
		}

		.hero-hud {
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

		.sortie-row {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.checker-cell {
			opacity: 0 !important;
			transform: none !important;
		}
	}
</style>
