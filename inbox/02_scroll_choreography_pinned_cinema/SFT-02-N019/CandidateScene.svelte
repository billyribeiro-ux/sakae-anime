<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface LaunchBay {
		id: string;
		bay: string;
		vehicle: string;
		orbit: string;
		mass: string;
		window: string;
		notes: string;
	}

	const BAYS: LaunchBay[] = [
		{ id: 'sl-01', bay: 'BAY 01 · FAIRING', vehicle: 'Stratos-IV Block B', orbit: '520 km SSO', mass: '4,280 kg', window: 'T−00:14:00', notes: 'Acoustic-damped carbon payload fairing clears the vertical integration curtain prior to cryogenic chilldown.' },
		{ id: 'sl-02', bay: 'BAY 02 · STAGE 2', vehicle: 'Methalox Upper Stage', orbit: 'GTO Transfer', mass: '1,940 kg', window: 'T−00:08:30', notes: 'Vacuum-nozzle gimbal sweep verified across ±6.5° pitch and yaw axes behind blast-curtain interlocks.' },
		{ id: 'sl-03', bay: 'BAY 03 · PAD 4E', vehicle: 'Booster Core B19', orbit: 'RTLS Recovery', mass: '18,600 kg', window: 'T−00:00:45', notes: 'Nine-engine octagonal thrust puck pressurized and cleared for final scroll-curtain retraction.' }
	];

	let activeBay = $state(0);
	let curtainLift = $state(24);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentBay = $derived(BAYS[activeBay] ?? BAYS[0]);

	function toggleBlastCurtain() {
		curtainLift = curtainLift > 65 ? 18 : 92;
		if (!rootEl || reducedMotion) return;
		const blades = gsap.utils.toArray<HTMLElement>('[data-hero-blade]', rootEl);
		gsap.to(blades, {
			scaleY: curtainLift > 65 ? 0.08 : 0.72,
			duration: 0.75,
			stagger: 0.06,
			ease: 'power3.inOut',
			overwrite: 'auto'
		});
	}

	function selectBay(idx: number) {
		activeBay = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-bay-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachCurtainRig: Attachment<HTMLElement> = (node) => {
		rootEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			curtainLift = 100;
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
		const lenis = new Lenis({ duration: 1.12, smoothWheel: true, wheelMultiplier: 0.95 });
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const ctx = gsap.context(() => {
			const heroBlades = gsap.utils.toArray<HTMLElement>('[data-hero-blade]', node);
			gsap.fromTo(
				heroBlades,
				{ scaleY: 0.85 },
				{ scaleY: 0.14, duration: 1.6, stagger: 0.08, ease: 'power2.inOut', yoyo: true, repeat: -1, repeatDelay: 0.35 }
			);

			const rows = gsap.utils.toArray<HTMLElement>('[data-bay-row]', node);
			rows.forEach((row, idx) => {
				const blades = gsap.utils.toArray<HTMLElement>('[data-scroll-blade]', row);
				gsap.fromTo(
					blades,
					{ scaleY: 1 },
					{
						scaleY: 0,
						ease: 'none',
						stagger: 0.08,
						scrollTrigger: {
							trigger: row,
							start: 'top 82%',
							end: 'center 30%',
							scrub: 0.55,
							onEnter: () => {
								activeBay = idx;
							},
							onEnterBack: () => {
								activeBay = idx;
							},
							onUpdate: (self) => {
								curtainLift = Math.round(self.progress * 100);
							}
						}
					}
				);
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

<div class="stratos-root" {@attach attachCurtainRig}>
	<header class="stratos-bar">
		<div class="brand">
			<span class="pad-mark" aria-hidden="true">▲</span>
			<div>
				<span class="brand-name">STRATOS LAUNCH</span>
				<span class="brand-sub">PAYLOAD INTEGRATION · KIRUNA · VANDENBERG</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">CURTAIN {curtainLift}%</span>
			<span class="chip cyan">{currentBay.window}</span>
		</div>
	</header>

	<section class="hero-pad">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">INTEGRATION HANGAR · TRANSITION SCROLL CURTAIN</span>
				<h1 class="stratos-h1">
					Vertical<br />
					<span class="cyan-txt">Blast</span><br />
					Curtain.
				</h1>
				<p class="stratos-lead">
					Five staggered blast-curtain blades retract upward on scroll, unveiling flight-ready
					fairing stacks, cryogenic upper stages, and orbital pad telemetry bays.
				</p>

				<div class="actions">
					<button type="button" class="stratos-cta" onclick={toggleBlastCurtain}>
						{curtainLift > 65 ? 'LOWER HANGAR CURTAIN' : 'RETRACT BLAST CURTAIN'}
					</button>
					<div class="tabs" role="group" aria-label="Select integration bay">
						{#each BAYS as b, idx (b.id)}
							{const isCurrent = $derived(idx === activeBay)}
							<button
								type="button"
								class={['tab-btn', { active: isCurrent }]}
								onclick={() => selectBay(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="specs">
					<div><dt>VEHICLE</dt><dd>{currentBay.vehicle}</dd></div>
					<div><dt>ORBIT</dt><dd>{currentBay.orbit}</dd></div>
					<div><dt>PAYLOAD</dt><dd>{currentBay.mass}</dd></div>
					<div><dt>CLOCK</dt><dd>{currentBay.window}</dd></div>
				</dl>
			</div>

			<div class="hangar-window">
				<div class="hangar-stage">
					<svg viewBox="0 0 460 340" class="rocket-svg" aria-label="{currentBay.vehicle} vertical stack">
						<rect width="460" height="340" fill="oklch(12% 0.02 242)" />
						<!-- Launch gantry & vehicle silhouette -->
						<line x1="90" y1="310" x2="370" y2="310" stroke="oklch(78% 0.14 205)" stroke-width="2" />
						<rect x="206" y="88" width="48" height="222" fill="oklch(88% 0.015 230)" />
						<path d="M206 88 Q230 24 254 88 Z" fill="oklch(76% 0.15 72)" />
						<rect x="136" y="48" width="12" height="262" fill="oklch(28% 0.03 242)" />
						<line x1="148" y1="112" x2="206" y2="112" stroke="oklch(78% 0.14 205)" stroke-width="1.5" />
						<line x1="148" y1="184" x2="206" y2="184" stroke="oklch(78% 0.14 205)" stroke-width="1.5" />
					</svg>
					<div class="curtain-blades" aria-hidden="true">
						{#each [0, 1, 2, 3, 4] as b (b)}
							<span class="blade" data-hero-blade></span>
						{/each}
					</div>
				</div>
				<div class="hangar-foot">
					<span>{currentBay.bay}</span>
					<span>5-BLADE SCROLL CURTAIN</span>
				</div>
			</div>
		</div>
	</section>

	<section class="bays-section" aria-label="Scroll-curtain integration bays">
		<div class="sec-head">
			<span class="kicker">02 · STAGGERED SCROLL-CURTAIN BAY REVEALS</span>
			<h2>Three Orbital Integration Bays — Retracting Blades on Scroll</h2>
		</div>

		<div class="bays-list">
			{#each BAYS as b, idx (b.id)}
				<article class="bay-row" data-bay-row={idx}>
					<div class="bay-info">
						<span class="bay-code">{b.bay}</span>
						<h3>{b.vehicle}</h3>
						<p class="bay-sub">{b.orbit} · {b.mass} · {b.window}</p>
						<p class="bay-notes">{b.notes}</p>
					</div>

					<div class="bay-curtain-frame">
						<div class="bay-under">
							<span class="bay-clock">{b.window}</span>
							<div class="bay-cap">
								<strong>{b.vehicle}</strong>
								<span>{b.orbit}</span>
							</div>
						</div>
						<div class="curtain-blades" aria-hidden="true">
							{#each [0, 1, 2, 3, 4] as bl (bl)}
								<span class="blade" data-scroll-blade></span>
							{/each}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.stratos-root {
		--bg: oklch(11% 0.018 242);
		--panel: oklch(16% 0.022 242);
		--ink: oklch(94% 0.012 225);
		--ink-muted: oklch(72% 0.02 230);
		--cyan: oklch(78% 0.14 205);
		--amber: oklch(76% 0.15 72);
		--rule: oklch(78% 0.14 205 / 0.22);
		--font-sans: 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.stratos-bar {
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

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.pad-mark {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border: 1.5px solid var(--cyan);
		color: var(--amber);
		font-size: 0.78rem;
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

	.chip.cyan {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.hero-pad {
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

	.stratos-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.cyan-txt {
		color: var(--cyan);
	}

	.stratos-lead {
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

	.stratos-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--cyan);
		color: oklch(11% 0.018 242);
		border: 1px solid var(--cyan);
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
		border-color: var(--amber);
		color: var(--amber);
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
		font-family: var(--font-mono);
		font-size: 0.84rem;
	}

	.hangar-window {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.hangar-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 460 / 340;
		overflow: hidden;
		border: 1px solid var(--rule);
	}

	.rocket-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.curtain-blades {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		pointer-events: none;
	}

	.blade {
		background: oklch(15% 0.025 242);
		border-right: 1px solid oklch(78% 0.14 205 / 0.28);
		border-bottom: 2px solid var(--amber);
		transform-origin: top center;
		will-change: transform;
	}

	.hangar-foot {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--cyan);
	}

	.bays-section {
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

	.bays-list {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.bay-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: start;
	}

	.bay-code {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--amber);
	}

	.bay-info h3 {
		margin: 0.3rem 0 0.2rem;
		font-size: clamp(1.5rem, 3vw, 2.1rem);
	}

	.bay-sub {
		margin: 0 0 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--cyan);
	}

	.bay-notes {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.bay-curtain-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 10;
		border: 1px solid var(--rule);
		overflow: hidden;
	}

	.bay-under {
		width: 100%;
		height: 100%;
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		background: linear-gradient(145deg, oklch(18% 0.032 242), oklch(10% 0.016 248));
	}

	.bay-clock {
		font-family: var(--font-mono);
		font-size: clamp(2rem, 4.5vw, 3rem);
		font-weight: 700;
		color: var(--cyan);
	}

	.bay-cap {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.7rem;
	}

	@media (min-width: 768px) {
		.stratos-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-pad {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.stratos-bar {
			padding: 0 2.5rem;
		}

		.hero-pad {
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

		.bay-row {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.blade {
			transform: scaleY(0) !important;
		}
	}
</style>
