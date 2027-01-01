<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface MorphStage {
		id: string;
		code: string;
		title: string;
		topology: string;
		count: string;
		notes: string;
	}

	const STAGES: MorphStage[] = [
		{ id: 'mp-01', code: 'STAGE 01 · SPIRAL', title: 'Phyllotaxis Seed Head', topology: 'Golden Angle 137.5°', count: '360 Spores', notes: 'Particles arrange along Vogel’s golden-angle spiral before dispersing into airborne wind currents.' },
		{ id: 'mp-02', code: 'STAGE 02 · BURST', title: 'Canopy Spore Cloud', topology: 'Radial Drift Field', count: '360 Spores', notes: 'Scroll progress interpolates every particle into an expanding radial dispersal cloud with curl jitter.' },
		{ id: 'mp-03', code: 'STAGE 03 · RING', title: 'Mycelial Hyphae Ring', topology: 'Dual Concentric Torus', count: '360 Spores', notes: 'Spores re-coalesce into twin concentric mycelial colony rings mapped to subterranean nutrient bands.' }
	];

	let activeStage = $state(0);
	let morphValue = $state(0);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentStage = $derived(STAGES[activeStage] ?? STAGES[0]);

	function selectStage(idx: number) {
		activeStage = idx;
		morphValue = idx / (STAGES.length - 1);
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-stage-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachParticleMorph: Attachment<HTMLElement> = (node) => {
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
		const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const canvas = node.querySelector<HTMLCanvasElement>('[data-morph-canvas]');
		const ctx2d = canvas?.getContext('2d') ?? null;

		const N = 360;
		const goldenAngle = Math.PI * (3 - Math.sqrt(5));
		const pts = Array.from({ length: N }, (_, i) => {
			const t = i / N;
			// Shape A: Golden-angle phyllotaxis spiral
			const rA = Math.sqrt(t) * 0.42;
			const aA = i * goldenAngle;
			const ax = 0.5 + Math.cos(aA) * rA;
			const ay = 0.5 + Math.sin(aA) * rA;

			// Shape B: Radial wind dispersal burst
			const rB = 0.14 + ((i * 37) % 100) / 280;
			const aB = (i / N) * Math.PI * 2 * 3;
			const bx = 0.5 + Math.cos(aB) * rB * 1.18;
			const by = 0.5 + Math.sin(aB) * rB * 0.88;

			// Shape C: Dual concentric mycelial rings
			const ringR = i % 2 === 0 ? 0.36 : 0.21;
			const aC = (i / N) * Math.PI * 2;
			const cx = 0.5 + Math.cos(aC) * ringR;
			const cy = 0.5 + Math.sin(aC) * ringR;

			return { ax, ay, bx, by, cx, cy, size: 1.6 + (i % 4) * 0.65, gold: i % 5 === 0 };
		});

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
			morphValue = e.progress;
		});

		const ctx = gsap.context(() => {
			const rows = gsap.utils.toArray<HTMLElement>('[data-stage-row]', node);
			rows.forEach((row, idx) => {
				ScrollTrigger.create({
					trigger: row,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activeStage = idx;
					},
					onEnterBack: () => {
						activeStage = idx;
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
				ctx2d.fillStyle = '#111b15';
				ctx2d.fillRect(0, 0, w, h);

				const m = (morphValue + (Math.sin(timeSec * 0.55) * 0.14 + 0.14)) % 1;
				const phase = m * 2;
				for (let i = 0; i < N; i++) {
					const p = pts[i];
					let nx: number;
					let ny: number;
					if (phase < 1) {
						nx = p.ax + (p.bx - p.ax) * phase;
						ny = p.ay + (p.by - p.ay) * phase;
					} else {
						const k = phase - 1;
						nx = p.bx + (p.cx - p.bx) * k;
						ny = p.by + (p.cy - p.by) * k;
					}
					const px = nx * w + Math.sin(timeSec * 1.4 + i) * 2.2;
					const py = ny * h + Math.cos(timeSec * 1.2 + i) * 2.2;
					ctx2d.fillStyle = p.gold ? '#d8b461' : '#80b58a';
					ctx2d.beginPath();
					ctx2d.arc(px, py, p.size, 0, Math.PI * 2);
					ctx2d.fill();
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

<div class="myco-root" {@attach attachParticleMorph}>
	<header class="myco-bar">
		<div class="brand">
			<span class="spore-dot" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Mycelium Press</span>
				<span class="brand-sub">SPORE DISPERSAL ATLAS · GOTHENBURG</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">MORPH {Math.round(morphValue * 100)}%</span>
			<span class="chip sage">{currentStage.code}</span>
		</div>
	</header>

	<section class="hero-myco">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">BOTANICAL TOPOLOGY · SCROLL PARTICLE MORPH SCRUB</span>
				<h1 class="myco-h1">
					Spore<br />
					<em>Morphology</em><br />
					in Drift.
				</h1>
				<p class="myco-lead">
					Three hundred and sixty luminous botanical particles morph seamlessly from golden-angle
					phyllotaxis spirals into radial spore clouds and concentric mycelial rings on scroll.
				</p>

				<div class="tabs" role="group" aria-label="Select particle topology stage">
					{#each STAGES as s, idx (s.id)}
						{const isCurrent = $derived(idx === activeStage)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => selectStage(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {s.title.split(' ')[0]}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>STAGE</dt><dd>{currentStage.title}</dd></div>
					<div><dt>TOPOLOGY</dt><dd>{currentStage.topology}</dd></div>
					<div><dt>FIELD</dt><dd>{currentStage.count}</dd></div>
					<div><dt>SCRUB</dt><dd>{Math.round(morphValue * 100)}%</dd></div>
				</dl>
			</div>

			<div class="morph-vessel">
				<canvas class="morph-canvas" data-morph-canvas aria-hidden="true"></canvas>
				<div class="vessel-foot">
					<span>{currentStage.topology.toUpperCase()}</span>
					<span>360-SPORE CANVAS2D MORPH</span>
				</div>
			</div>
		</div>
	</section>

	<section class="stages-section" aria-label="Botanical particle morph stages">
		<div class="sec-head">
			<span class="kicker">02 · THREE-TOPOLOGY DISPERSAL LEDGER</span>
			<h2>Scroll to Morph Spores Across Spiral, Cloud, and Mycelial Ring</h2>
		</div>

		<div class="stages-grid">
			{#each STAGES as s, idx (s.id)}
				{const isCurrent = $derived(idx === activeStage)}
				<article class={['stage-card', { active: isCurrent }]} data-stage-row={idx}>
					<span class="card-code">{s.code}</span>
					<h3>{s.title}</h3>
					<p class="card-topo">{s.topology} · {s.count}</p>
					<p class="card-notes">{s.notes}</p>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.myco-root {
		--bg: oklch(15.5% 0.025 152);
		--panel: oklch(20.5% 0.028 150);
		--ink: oklch(94% 0.014 95);
		--ink-muted: oklch(73% 0.024 138);
		--sage: oklch(71% 0.08 142);
		--amber: oklch(77% 0.12 85);
		--rule: oklch(94% 0.014 95 / 0.16);
		--font-serif: 'Fraunces Variable', 'Fraunces', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.myco-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(15.5% 0.025 152 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.spore-dot {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		border: 1.5px solid var(--sage);
		background: radial-gradient(circle, var(--amber) 32%, transparent 36%);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.18rem;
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

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.chip.sage {
		border-color: var(--sage);
		color: var(--sage);
	}

	.hero-myco {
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

	.myco-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.myco-h1 em {
		font-style: italic;
		color: var(--sage);
	}

	.myco-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tab-btn {
		min-height: 44px;
		padding: 0.6rem 0.95rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--amber);
		border-color: var(--amber);
		color: oklch(14% 0.02 150);
		font-weight: 700;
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

	.morph-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: oklch(12% 0.02 152);
		overflow: hidden;
	}

	.morph-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.vessel-foot {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--sage);
		pointer-events: none;
	}

	.stages-section {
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

	.stages-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.stage-card {
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.stage-card.active {
		border-color: var(--sage);
	}

	.card-code {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--amber);
	}

	.stage-card h3 {
		margin: 0;
		font-family: var(--font-serif);
		font-size: 1.4rem;
		font-weight: 400;
	}

	.card-topo {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--sage);
	}

	.card-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.myco-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-myco {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.stages-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.myco-bar {
			padding: 0 2.5rem;
		}

		.hero-myco {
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

		.morph-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.morph-canvas {
			display: none;
		}
	}
</style>
