<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface BridgeMilestone {
		id: string;
		code: string;
		name: string;
		location: string;
		spanMeters: number;
		loadKn: number;
		mpa: number;
		year: number;
		summary: string;
	}

	const MILESTONES: BridgeMilestone[] = [
		{
			id: 'bk-01',
			code: 'BK-01 · VIADUCT',
			name: 'Rheinbogen Cantilever',
			location: 'Basel-Stadt',
			spanMeters: 184,
			loadKn: 42800,
			mpa: 85,
			year: 2019,
			summary: 'Post-tensioned box-girder cantilever poured in 14 balanced traveling-formwork segments over active shipping lanes.'
		},
		{
			id: 'bk-02',
			code: 'BK-02 · ARCH',
			name: 'Gotthard Spine Crossing',
			location: 'Uri Alpine Corridor',
			spanMeters: 246,
			loadKn: 61400,
			mpa: 94,
			year: 2022,
			summary: 'High-strength silica-fume concrete twin-rib arch engineered for 280 km/h crosswind stability and freeze-thaw durability.'
		},
		{
			id: 'bk-03',
			code: 'BK-03 · PAVILION',
			name: 'Aare Monolith Deck',
			location: 'Bernese Oberland',
			spanMeters: 312,
			loadKn: 78950,
			mpa: 108,
			year: 2026,
			summary: 'Ultra-high-performance fiber-reinforced concrete deck suspended on braided brass-sheathed stay tendons.'
		}
	];

	const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

	let activeIdx = $state(0);
	let displaySpan = $state(184);
	let displayLoad = $state(42800);
	let displayMpa = $state(85);
	let scrollPct = $state(0);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;
	let rootEl: HTMLElement | null = null;

	const activeMilestone = $derived(MILESTONES[activeIdx] ?? MILESTONES[0]);
	const spanDigits = $derived(String(Math.round(displaySpan)).padStart(3, '0').split('').map(Number));
	const loadDigits = $derived(String(Math.round(displayLoad)).padStart(5, '0').split('').map(Number));
	const mpaDigits = $derived(String(Math.round(displayMpa)).padStart(3, '0').split('').map(Number));

	function selectMilestone(idx: number) {
		activeIdx = idx;
		const m = MILESTONES[idx];
		if (!m) return;
		if (reducedMotion) {
			displaySpan = m.spanMeters;
			displayLoad = m.loadKn;
			displayMpa = m.mpa;
			return;
		}
		const proxy = { span: displaySpan, load: displayLoad, mpa: displayMpa };
		gsap.to(proxy, {
			span: m.spanMeters,
			load: m.loadKn,
			mpa: m.mpa,
			duration: 0.9,
			ease: 'power3.out',
			onUpdate: () => {
				displaySpan = proxy.span;
				displayLoad = proxy.load;
				displayMpa = proxy.mpa;
			}
		});
		if (rootEl && lenisInstance) {
			const target = rootEl.querySelector<HTMLElement>(`[data-milestone-row="${idx}"]`);
			if (target) lenisInstance.scrollTo(target, { offset: -24, duration: 1.0 });
		}
	}

	const attachOdometerRig: Attachment<HTMLElement> = (node) => {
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
			duration: 1.12,
			smoothWheel: true,
			wheelMultiplier: 0.95
		});
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const ctx = gsap.context(() => {
			// Gentle live calibration sweep on mount so t0 -> t1500 has visible odometer motion
			const introProxy = { span: 120, load: 29400, mpa: 64 };
			gsap.to(introProxy, {
				span: 184,
				load: 42800,
				mpa: 85,
				duration: 1.8,
				ease: 'power2.out',
				onUpdate: () => {
					displaySpan = introProxy.span;
					displayLoad = introProxy.load;
					displayMpa = introProxy.mpa;
				}
			});

			const track = node.querySelector<HTMLElement>('[data-odometer-track]');
			if (track) {
				const scrubProxy = { progress: 0 };
				gsap.to(scrubProxy, {
					progress: 1,
					ease: 'none',
					scrollTrigger: {
						trigger: track,
						start: 'top 75%',
						end: 'bottom 35%',
						scrub: 0.55,
						onUpdate: (self) => {
							const p = self.progress;
							scrollPct = p;
							displaySpan = 184 + p * (312 - 184);
							displayLoad = 42800 + p * (78950 - 42800);
							displayMpa = 85 + p * (108 - 85);
							activeIdx = Math.min(MILESTONES.length - 1, Math.floor(p * MILESTONES.length));
						}
					}
				});
			}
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

<div class="concrete-root" {@attach attachOdometerRig}>
	<header class="concrete-bar">
		<div class="brand-group">
			<span class="brass-bar" aria-hidden="true"></span>
			<div>
				<span class="brand-name">BAUKUNST &amp; SÖHNE</span>
				<span class="brand-sub">STRUCTURAL ENGINEERING · BASEL</span>
			</div>
		</div>
		<div class="bar-right">
			<span class="brass-pill">SCRUB {Math.round(scrollPct * 100)}%</span>
			<span class="brass-pill solid">{activeMilestone.code}</span>
		</div>
	</header>

	<section class="hero-monolith">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">CANTILEVER TELEMETRY · BRASS DRUM ODOMETERS</span>
				<h1 class="mono-h1">
					Cast Mass,<br />
					<span class="brass-txt">Measured</span> to<br />
					the Kilonewton.
				</h1>
				<p class="mono-lead">
					Scroll-scrubbed mechanical digit drums track span length, post-tensioned tendon load, and
					UHPC compressive strength across three Alpine concrete crossings.
				</p>

				<div class="milestone-controls" role="group" aria-label="Select structural crossing">
					{#each MILESTONES as m, idx (m.id)}
						{const isCurrent = $derived(idx === activeIdx)}
						<button
							type="button"
							class={['ms-btn', { active: isCurrent }]}
							onclick={() => selectMilestone(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {m.location.split(' ')[0]}
						</button>
					{/each}
				</div>
			</div>

			<div class="odometer-console" aria-label="Live structural brass odometers">
				<div class="console-top">
					<span>INSTRUMENT PANEL · {activeMilestone.name.toUpperCase()}</span>
					<span>YEAR {activeMilestone.year}</span>
				</div>

				<div class="drum-bank">
					<div class="drum-unit">
						<span class="drum-label">CLEAR CANTILEVER SPAN</span>
						<div class="drum-row" aria-label="{Math.round(displaySpan)} meters">
							{#each spanDigits as d, i (i)}
								<div class="digit-window">
									<div class="digit-strip" style:transform="translateY(-{d * 10}%)">
										{#each DIGITS as n (n)}
											<span>{n}</span>
										{/each}
									</div>
								</div>
							{/each}
							<span class="drum-unit-tag">m</span>
						</div>
					</div>

					<div class="drum-unit">
						<span class="drum-label">POST-TENSION TENDON LOAD</span>
						<div class="drum-row" aria-label="{Math.round(displayLoad)} kilonewtons">
							{#each loadDigits as d, i (i)}
								<div class="digit-window">
									<div class="digit-strip" style:transform="translateY(-{d * 10}%)">
										{#each DIGITS as n (n)}
											<span>{n}</span>
										{/each}
									</div>
								</div>
							{/each}
							<span class="drum-unit-tag">kN</span>
						</div>
					</div>

					<div class="drum-unit">
						<span class="drum-label">COMPRESSIVE STRENGTH</span>
						<div class="drum-row" aria-label="{Math.round(displayMpa)} megapascals">
							{#each mpaDigits as d, i (i)}
								<div class="digit-window">
									<div class="digit-strip" style:transform="translateY(-{d * 10}%)">
										{#each DIGITS as n (n)}
											<span>{n}</span>
										{/each}
									</div>
								</div>
							{/each}
							<span class="drum-unit-tag">MPa</span>
						</div>
					</div>
				</div>

				<div class="blueprint-strip" aria-hidden="true">
					<svg viewBox="0 0 560 92" class="bridge-svg">
						<line x1="12" y1="68" x2="548" y2="68" stroke="oklch(73% 0.115 82)" stroke-width="2" />
						<path d="M40 68 Q180 18 280 68 Q380 18 520 68" fill="none" stroke="oklch(93% 0.01 85 / 0.45)" stroke-width="1.4" />
						<rect x="148" y="42" width="16" height="42" fill="oklch(32% 0.01 75)" stroke="oklch(73% 0.115 82)" />
						<rect x="396" y="42" width="16" height="42" fill="oklch(32% 0.01 75)" stroke="oklch(73% 0.115 82)" />
						<line x1="156" y1="22" x2="50" y2="68" stroke="oklch(73% 0.115 82 / 0.65)" stroke-width="1" />
						<line x1="156" y1="22" x2="262" y2="68" stroke="oklch(73% 0.115 82 / 0.65)" stroke-width="1" />
						<line x1="404" y1="22" x2="298" y2="68" stroke="oklch(73% 0.115 82 / 0.65)" stroke-width="1" />
						<line x1="404" y1="22" x2="510" y2="68" stroke="oklch(73% 0.115 82 / 0.65)" stroke-width="1" />
					</svg>
				</div>
			</div>
		</div>
	</section>

	<section class="milestones-section" data-odometer-track aria-label="Scroll-scrubbed structural ledger">
		<div class="sec-head">
			<span class="kicker">02 · SCROLL-DRIVEN LOAD PROGRESSION</span>
			<h2>Three Monumental Spans Scrubbing From 184m to 312m</h2>
		</div>

		<div class="milestones-grid">
			{#each MILESTONES as m, idx (m.id)}
				{const isCurrent = $derived(idx === activeIdx)}
				<article class={['ms-card', { active: isCurrent }]} data-milestone-row={idx}>
					<div class="ms-card-top">
						<span>{m.code}</span>
						<span>{m.year}</span>
					</div>
					<h3>{m.name}</h3>
					<p class="ms-loc">{m.location}</p>
					<p class="ms-summary">{m.summary}</p>
					<div class="ms-stats">
						<div><span>SPAN</span><strong>{m.spanMeters} m</strong></div>
						<div><span>LOAD</span><strong>{m.loadKn.toLocaleString()} kN</strong></div>
						<div><span>UHPC</span><strong>{m.mpa} MPa</strong></div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.concrete-root {
		--bg: oklch(18% 0.008 75);
		--panel: oklch(23% 0.01 75);
		--panel-deep: oklch(14% 0.007 75);
		--ink: oklch(93% 0.01 85);
		--ink-muted: oklch(72% 0.012 80);
		--brass: oklch(73% 0.115 82);
		--rule: oklch(93% 0.01 85 / 0.16);
		--font-sans: 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(960px 540px at 80% 10%, oklch(32% 0.03 82 / 0.25), transparent 62%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.concrete-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(18% 0.008 75 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand-group {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.brass-bar {
		width: 6px;
		height: 26px;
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
		font-size: 0.6rem;
		color: var(--ink-muted);
	}

	.bar-right {
		display: flex;
		gap: 0.45rem;
	}

	.brass-pill {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.brass-pill.solid {
		border-color: var(--brass);
		color: var(--brass);
	}

	.hero-monolith {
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
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		color: var(--brass);
	}

	.mono-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.4rem, 6.2vw, 4.7rem);
		line-height: 0.96;
		letter-spacing: -0.03em;
		min-height: 2.9em;
	}

	.brass-txt {
		color: var(--brass);
	}

	.mono-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.milestone-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.ms-btn {
		min-height: 44px;
		padding: 0.6rem 0.95rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
		transition: border-color 180ms ease, background 180ms ease, color 180ms ease;
	}

	.ms-btn.active {
		background: var(--brass);
		border-color: var(--brass);
		color: var(--panel-deep);
		font-weight: 700;
	}

	.odometer-console {
		border: 1px solid oklch(73% 0.115 82 / 0.35);
		background: linear-gradient(160deg, var(--panel), var(--panel-deep));
		padding: 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.console-top {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--brass);
		padding-bottom: 0.65rem;
		border-bottom: 1px solid var(--rule);
	}

	.drum-bank {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.drum-unit {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.drum-label {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		color: var(--ink-muted);
	}

	.drum-row {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}

	.digit-window {
		width: 42px;
		height: 54px;
		overflow: hidden;
		border: 1px solid oklch(73% 0.115 82 / 0.45);
		background: oklch(11% 0.006 75);
		box-shadow: inset 0 8px 14px oklch(5% 0.005 75 / 0.8), inset 0 -8px 14px oklch(5% 0.005 75 / 0.8);
	}

	.digit-strip {
		display: flex;
		flex-direction: column;
		transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
		will-change: transform;
	}

	.digit-strip span {
		height: 54px;
		display: grid;
		place-items: center;
		font-family: var(--font-mono);
		font-size: 1.85rem;
		font-weight: 700;
		color: var(--ink);
	}

	.drum-unit-tag {
		margin-left: 0.45rem;
		font-family: var(--font-mono);
		font-size: 0.88rem;
		font-weight: 700;
		color: var(--brass);
	}

	.blueprint-strip {
		border-top: 1px solid var(--rule);
		padding-top: 0.75rem;
	}

	.bridge-svg {
		display: block;
		width: 100%;
		height: 82px;
	}

	.milestones-section {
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

	.milestones-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.ms-card {
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		transition: border-color 180ms ease;
	}

	.ms-card.active {
		border-color: var(--brass);
	}

	.ms-card-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--brass);
	}

	.ms-card h3 {
		margin: 0;
		font-size: 1.35rem;
	}

	.ms-loc {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.ms-summary {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink-muted);
		flex: 1;
	}

	.ms-stats {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.5rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule);
	}

	.ms-stats span {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.ms-stats strong {
		font-family: var(--font-mono);
		font-size: 0.78rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.ms-btn:hover {
			border-color: var(--brass);
		}
	}

	@media (min-width: 768px) {
		.concrete-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-monolith {
			padding: 2rem 1.75rem 3rem;
		}

		.milestones-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.milestones-section {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.concrete-bar {
			padding: 0 2.5rem;
		}

		.hero-monolith {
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

		.digit-window {
			width: 50px;
			height: 62px;
		}

		.digit-strip span {
			height: 62px;
			font-size: 2.15rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.digit-strip {
			transition: none !important;
		}
	}
</style>
