<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource/instrument-serif/400-italic.css';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface FilmStrip {
		id: string;
		code: string;
		title: string;
		format: string;
		year: string;
		ratio: string;
		tone: [string, string];
		notes: string;
	}

	const STRIPS: FilmStrip[] = [
		{
			id: 'p70-01',
			code: 'P70-01 · 5-PERF',
			title: 'Nuit sur le Viaduc',
			format: '65mm Todd-AO Negative',
			year: '1966',
			ratio: '2.20:1',
			tone: ['oklch(28% 0.03 55)', 'oklch(12% 0.01 260)'],
			notes: 'High-speed dolly tracking shot across wet limestone arches; scroll velocity shears the contact-sheet strip like rapid projector pull-down.'
		},
		{
			id: 'p70-02',
			code: 'P70-02 · 15-PERF',
			title: 'Méridien Blanc',
			format: '70mm Horizontal Vista',
			year: '1972',
			ratio: '1.43:1',
			tone: ['oklch(24% 0.025 235)', 'oklch(11% 0.01 255)'],
			notes: 'Glacial monochrome exterior captured on slow-speed silver stock with custom neutral-density sky graduation.'
		},
		{
			id: 'p70-03',
			code: 'P70-03 · 5-PERF',
			title: 'L’Atelier des Ombres',
			format: '65mm Double-X Cut',
			year: '1978',
			ratio: '2.20:1',
			tone: ['oklch(30% 0.04 42)', 'oklch(12% 0.012 260)'],
			notes: 'Single tungsten Fresnel source raking across kinetic glass partitions during continuous 4-minute crane descent.'
		}
	];

	let activeIdx = $state(0);
	let liveVelocity = $state(0);
	let impulseSkew = $state(0);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentStrip = $derived(STRIPS[activeIdx] ?? STRIPS[0]);

	function triggerVelocityImpulse() {
		if (!rootEl || reducedMotion) return;
		const targets = gsap.utils.toArray<HTMLElement>('[data-skew-item]', rootEl);
		gsap.fromTo(
			targets,
			{ skewY: 6.5 },
			{ skewY: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' }
		);
		impulseSkew = 6.5;
		window.setTimeout(() => {
			impulseSkew = 0;
		}, 400);
	}

	function jumpToStrip(idx: number) {
		activeIdx = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-strip-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachSkewRig: Attachment<HTMLElement> = (node) => {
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
			const heroStrip = node.querySelector<HTMLElement>('[data-hero-skew]');
			if (heroStrip) {
				gsap.fromTo(
					heroStrip,
					{ skewY: -2.6, y: -4 },
					{ skewY: 2.6, y: 4, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }
				);
			}

			const items = gsap.utils.toArray<HTMLElement>('[data-skew-item]', node);
			const setSkew = gsap.quickTo(items, 'skewY', { duration: 0.35, ease: 'power3.out' });

			lenis.on('scroll', (e: { velocity: number }) => {
				const clamped = Math.max(-10, Math.min(10, e.velocity * 0.24));
				liveVelocity = Number(clamped.toFixed(1));
				setSkew(clamped);
			});

			const rows = gsap.utils.toArray<HTMLElement>('[data-strip-row]', node);
			rows.forEach((row, idx) => {
				ScrollTrigger.create({
					trigger: row,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activeIdx = idx;
					},
					onEnterBack: () => {
						activeIdx = idx;
					}
				});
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

<div class="noir-root" {@attach attachSkewRig}>
	<header class="noir-bar">
		<div class="brand">
			<span class="perf-mark" aria-hidden="true">70</span>
			<div>
				<span class="brand-name">Pellicule 70</span>
				<span class="brand-sub">LARGE-FORMAT NITRATE VAULT · LYON</span>
			</div>
		</div>
		<div class="hud">
			<span class="pill">SKEW {liveVelocity || impulseSkew}°</span>
			<span class="pill gold">{currentStrip.code}</span>
		</div>
	</header>

	<section class="hero-vault">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">65MM CONTACT SHEET · VELOCITY SKEW KINEMATICS</span>
				<h1 class="noir-h1">
					Shutter<br />
					<em>Shear</em> in<br />
					70mm.
				</h1>
				<p class="noir-lead">
					Scroll velocity drives elastic vertical shear across large-format nitrate contact plates
					via GSAP quickTo—emulating high-inertia intermittent projector pull-down.
				</p>

				<div class="actions">
					<button type="button" class="gold-cta" onclick={triggerVelocityImpulse}>
						IMPULSE SHEAR (+6.5°)
					</button>
					<div class="tabs" role="group" aria-label="Select 70mm film strip">
						{#each STRIPS as s, idx (s.id)}
							{const isCurrent = $derived(idx === activeIdx)}
							<button
								type="button"
								class={['tab-btn', { active: isCurrent }]}
								onclick={() => jumpToStrip(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="specs">
					<div><dt>REEL</dt><dd>{currentStrip.title}</dd></div>
					<div><dt>FORMAT</dt><dd>{currentStrip.format}</dd></div>
					<div><dt>RATIO</dt><dd>{currentStrip.ratio}</dd></div>
					<div><dt>YEAR</dt><dd>{currentStrip.year}</dd></div>
				</dl>
			</div>

			<div class="contact-stage" data-hero-skew>
				<div class="contact-header">
					<span>{currentStrip.code}</span>
					<span>PULL-DOWN 24 FPS</span>
				</div>
				<div class="contact-frames">
					{#each [1, 2, 3] as frameNum (frameNum)}
						<div class="mini-frame" style:--c0={currentStrip.tone[0]} style:--c1={currentStrip.tone[1]}>
							<span class="frame-idx">F-0{frameNum}</span>
							<div class="frame-line"></div>
							<span class="frame-title">{currentStrip.title}</span>
						</div>
					{/each}
				</div>
				<div class="contact-footer">
					<span>{currentStrip.format}</span>
					<span>ELASTIC SHEAR CLAMP ±10°</span>
				</div>
			</div>
		</div>
	</section>

	<section class="strips-section" aria-label="Velocity-skewed contact strips">
		<div class="sec-head">
			<span class="kicker">02 · VELOCITY-SKEWED CONTACT PLATES</span>
			<h2>Scroll Rapidly to Shear All Three 70mm Vault Transfers</h2>
		</div>

		<div class="strips-list">
			{#each STRIPS as s, idx (s.id)}
				<article class="strip-row" data-strip-row={idx}>
					<div class="strip-info">
						<span class="strip-code">{s.code}</span>
						<h3>{s.title}</h3>
						<p class="strip-sub">{s.format} · {s.ratio} · {s.year}</p>
						<p class="strip-notes">{s.notes}</p>
					</div>

					<div
						class="skew-plate"
						data-skew-item
						style:--c0={s.tone[0]}
						style:--c1={s.tone[1]}
					>
						<span class="plate-big">0{idx + 1}</span>
						<div class="plate-cap">
							<strong>{s.title}</strong>
							<span>{s.format}</span>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.noir-root {
		--bg: oklch(9.5% 0.008 260);
		--panel: oklch(14.5% 0.01 255);
		--ink: oklch(93% 0.014 82);
		--ink-muted: oklch(70% 0.014 78);
		--gold: oklch(74% 0.13 62);
		--rule: oklch(93% 0.014 82 / 0.15);
		--font-serif: 'Instrument Serif', Georgia, serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(940px 540px at 78% 12%, oklch(24% 0.032 58 / 0.32), transparent 62%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.noir-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(9.5% 0.008 260 / 0.9);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.perf-mark {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border: 1.5px solid var(--gold);
		color: var(--gold);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 700;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.25rem;
		line-height: 1;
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

	.pill {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.pill.gold {
		border-color: oklch(74% 0.13 62 / 0.45);
		color: var(--gold);
	}

	.hero-vault {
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
		color: var(--gold);
	}

	.noir-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.8rem, 6.8vw, 5.4rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.noir-h1 em {
		font-style: italic;
		color: var(--gold);
	}

	.noir-lead {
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

	.gold-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--gold);
		color: oklch(11% 0.01 260);
		border: 1px solid var(--gold);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.06em;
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
		border-color: var(--gold);
		color: var(--gold);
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
		font-size: 0.86rem;
	}

	.contact-stage {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		will-change: transform;
	}

	.contact-header,
	.contact-footer {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	.contact-frames {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.mini-frame {
		padding: 1rem;
		min-height: 98px;
		border: 1px solid var(--rule);
		background: linear-gradient(135deg, var(--c0), var(--c1));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.frame-idx {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--gold);
	}

	.frame-line {
		height: 1px;
		background: oklch(93% 0.014 82 / 0.2);
	}

	.frame-title {
		font-family: var(--font-serif);
		font-size: 1.35rem;
	}

	.strips-section {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.sec-head {
		margin-bottom: 2rem;
	}

	.sec-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(1.8rem, 4vw, 3rem);
		line-height: 1.05;
	}

	.strips-list {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.strip-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: start;
	}

	.strip-code {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--gold);
	}

	.strip-info h3 {
		margin: 0.3rem 0 0.2rem;
		font-family: var(--font-serif);
		font-size: clamp(1.7rem, 3vw, 2.4rem);
		font-weight: 400;
	}

	.strip-sub {
		margin: 0 0 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.strip-notes {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.skew-plate {
		min-height: 220px;
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: linear-gradient(145deg, var(--c0), var(--c1));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		will-change: transform;
	}

	.plate-big {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 3.4rem;
		line-height: 1;
		color: var(--gold);
	}

	.plate-cap {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}

	.plate-cap strong {
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: 1.5rem;
	}

	.plate-cap span {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.gold-cta:hover {
			background: var(--ink);
			border-color: var(--ink);
		}

		.tab-btn:hover {
			border-color: var(--gold);
		}
	}

	@media (min-width: 768px) {
		.noir-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-vault {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.strips-section {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.noir-bar {
			padding: 0 2.5rem;
		}

		.hero-vault {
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

		.strip-row {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.contact-stage,
		.skew-plate {
			transform: none !important;
		}
	}
</style>
