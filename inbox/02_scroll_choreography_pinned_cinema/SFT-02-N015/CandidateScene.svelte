<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface OpticalProof {
		id: string;
		code: string;
		title: string;
		sensor: string;
		focal: string;
		hue: number;
		notes: string;
	}

	const PROOFS: OpticalProof[] = [
		{ id: 'pc-01', code: 'PC-01', title: 'Chrome Study I', sensor: '100MP MF CMOS', focal: '80mm f/1.9', hue: 215, notes: 'Specular mercury reflection cascade captured at 1/4000s leaf-shutter sync.' },
		{ id: 'pc-02', code: 'PC-02', title: 'Prism Horizon', sensor: '100MP MF CMOS', focal: '55mm f/2.5', hue: 248, notes: 'Dichroic beam-splitter test proof showing zero lateral chromatic fringe.' },
		{ id: 'pc-03', code: 'PC-03', title: 'Silver Caustic', sensor: '150MP Back', focal: '110mm f/2.0', hue: 195, notes: 'Anodized aluminum parabolic dish under polarized strobe sweep.' },
		{ id: 'pc-04', code: 'PC-04', title: 'Aperture Nocturne', sensor: '150MP Back', focal: '45mm f/2.8', hue: 278, notes: 'Long-exposure optical bench calibration plate across 16-bit raw tonality.' },
		{ id: 'pc-05', code: 'PC-05', title: 'Glass Meridian', sensor: '100MP MF CMOS', focal: '90mm f/2.2', hue: 225, notes: 'Borosilicate lens blank immersed in index-matching optical fluid.' }
	];

	let activeProof = $state(0);
	let trailProgress = $state(0.35);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;
	let rootEl: HTMLElement | null = null;

	const currentProof = $derived(PROOFS[activeProof] ?? PROOFS[0]);

	function cycleTrail() {
		activeProof = (activeProof + 1) % PROOFS.length;
		trailProgress = (activeProof + 1) / PROOFS.length;
	}

	const attachTrailRig: Attachment<HTMLElement> = (node) => {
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

		const ctx = gsap.context(() => {
			const heroCards = gsap.utils.toArray<HTMLElement>('[data-hero-trail]', node);
			heroCards.forEach((card, i) => {
				gsap.to(card, {
					y: -14 + i * 3,
					x: (i - 2) * 8,
					duration: 2.0 + i * 0.18,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1
				});
			});

			const track = node.querySelector<HTMLElement>('[data-trail-track]');
			const scrollCards = gsap.utils.toArray<HTMLElement>('[data-scroll-trail]', node);
			if (track && scrollCards.length > 0) {
				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: track,
						start: 'top 78%',
						end: 'bottom 28%',
						scrub: 0.6,
						onUpdate: (self) => {
							trailProgress = self.progress;
							activeProof = Math.min(PROOFS.length - 1, Math.floor(self.progress * PROOFS.length));
						}
					}
				});

				scrollCards.forEach((card, i) => {
					tl.fromTo(
						card,
						{ y: 60 + i * 24, x: -30 + i * 16, opacity: 0.25, scale: 0.9 },
						{ y: 0, x: 0, opacity: 1, scale: 1, ease: 'none' },
						i * 0.1
					);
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

<div class="poly-root" {@attach attachTrailRig}>
	<header class="poly-bar">
		<div class="brand">
			<span class="lens-ring" aria-hidden="true"></span>
			<div>
				<span class="brand-name">POLYCHROME CAMERA</span>
				<span class="brand-sub">MEDIUM-FORMAT OPTICAL LAB · COPENHAGEN</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">TRAIL {Math.round(trailProgress * 100)}%</span>
			<span class="chip cyan">{currentProof.code}</span>
		</div>
	</header>

	<section class="hero-lab">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">OPTICAL BENCH PROOFS · SCROLL IMAGE-TRAIL CASCADE</span>
				<h1 class="poly-h1">
					Silver<br />
					<em>Proof</em><br />
					Cascade.
				</h1>
				<p class="poly-lead">
					Medium-format optical test plates cascade along a staggered chrome trail on scroll—each
					frame carrying sensor bit-depth telemetry and leaf-shutter registration marks.
				</p>

				<div class="actions">
					<button type="button" class="poly-cta" onclick={cycleTrail}>
						ADVANCE PROOF ({currentProof.code}) →
					</button>
					<div class="tabs" role="group" aria-label="Select optical proof">
						{#each PROOFS as p, idx (p.id)}
							{const isCurrent = $derived(idx === activeProof)}
							<button
								type="button"
								class={['tab-btn', { active: isCurrent }]}
								onclick={() => (activeProof = idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="specs">
					<div><dt>PROOF</dt><dd>{currentProof.title}</dd></div>
					<div><dt>SENSOR</dt><dd>{currentProof.sensor}</dd></div>
					<div><dt>OPTIC</dt><dd>{currentProof.focal}</dd></div>
					<div><dt>INDEX</dt><dd>{currentProof.code}</dd></div>
				</dl>
			</div>

			<div class="trail-stage" aria-label="Cascading medium-format proof trail">
				{#each PROOFS as p, idx (p.id)}
					{const isCurrent = $derived(idx === activeProof)}
					<div
						class={['trail-card', { active: isCurrent }]}
						data-hero-trail
						style:--hue={p.hue}
						style:--offset-x="{(idx - 2) * 26}px"
						style:--offset-y="{(idx - 2) * 22}px"
						style:z-index={isCurrent ? 10 : idx + 1}
					>
						<div class="card-head">
							<span>{p.code}</span>
							<span>{p.focal}</span>
						</div>
						<div class="chrome-disc" aria-hidden="true"></div>
						<div class="card-foot">
							<strong>{p.title}</strong>
							<span>{p.sensor}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="trail-section" data-trail-track aria-label="Scroll-scrubbed image trail sequence">
		<div class="sec-head">
			<span class="kicker">02 · STAGGERED SCROLL TRAIL SEQUENCE</span>
			<h2>Five Medium-Format Calibration Plates Cascading Through Depth</h2>
		</div>

		<div class="trail-grid">
			{#each PROOFS as p, idx (p.id)}
				<article class="scroll-proof" data-scroll-trail style:--hue={p.hue}>
					<div class="proof-top">
						<span>{p.code}</span>
						<span>{p.focal}</span>
					</div>
					<h3>{p.title}</h3>
					<p>{p.notes}</p>
					<span class="sensor-tag">{p.sensor}</span>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.poly-root {
		--bg: oklch(10% 0.012 250);
		--panel: oklch(15% 0.016 248);
		--ink: oklch(95% 0.01 240);
		--ink-muted: oklch(72% 0.018 240);
		--cyan: oklch(78% 0.12 215);
		--silver: oklch(85% 0.03 235);
		--rule: oklch(95% 0.01 240 / 0.16);
		--font-display: 'Syne Variable', 'Syne', system-ui, sans-serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(920px 520px at 78% 15%, oklch(26% 0.05 225 / 0.32), transparent 64%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.poly-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(10% 0.012 250 / 0.9);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.lens-ring {
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		border: 2px solid var(--silver);
		box-shadow: inset 0 0 0 3px var(--bg), inset 0 0 0 5px var(--cyan);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: 0.06em;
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

	.hero-lab {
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
		color: var(--cyan);
	}

	.poly-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.4vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.poly-h1 em {
		font-style: normal;
		color: var(--cyan);
	}

	.poly-lead {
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

	.poly-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--silver);
		color: oklch(10% 0.01 250);
		border: 1px solid var(--silver);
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
		border-color: var(--cyan);
		color: var(--cyan);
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

	.trail-stage {
		position: relative;
		min-height: 390px;
		display: grid;
		place-items: center;
		border: 1px solid var(--rule);
		background: oklch(12% 0.015 248);
		overflow: hidden;
		padding: 1.25rem;
	}

	.trail-card {
		grid-area: 1 / 1;
		width: min(260px, 72vw);
		min-height: 230px;
		padding: 0.95rem;
		border: 1px solid oklch(85% 0.04 var(--hue) / 0.35);
		background: linear-gradient(155deg, oklch(21% 0.04 var(--hue)), oklch(11% 0.015 250));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		transform: translate(var(--offset-x), var(--offset-y));
		box-shadow: 0 22px 48px oklch(5% 0.01 250 / 0.75);
		will-change: transform;
	}

	.trail-card.active {
		border-color: var(--cyan);
	}

	.card-head,
	.card-foot {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--ink-muted);
	}

	.card-foot {
		flex-direction: column;
		gap: 0.15rem;
	}

	.card-foot strong {
		font-family: var(--font-display);
		font-size: 1rem;
		color: var(--ink);
	}

	.chrome-disc {
		width: 84px;
		height: 84px;
		margin: 0.5rem auto;
		border-radius: 50%;
		background: conic-gradient(from 45deg, oklch(85% 0.04 var(--hue)), oklch(40% 0.05 var(--hue)), oklch(92% 0.03 220), oklch(32% 0.04 var(--hue)));
		border: 1px solid oklch(95% 0.01 240 / 0.4);
	}

	.trail-section {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.sec-head {
		margin-bottom: 2rem;
	}

	.sec-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-display);
		font-size: clamp(1.6rem, 3.6vw, 2.7rem);
		line-height: 1.08;
	}

	.trail-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.15rem;
	}

	.scroll-proof {
		padding: 1.25rem;
		border: 1px solid var(--rule);
		background: linear-gradient(155deg, oklch(18% 0.03 var(--hue) / 0.75), var(--panel));
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		will-change: transform, opacity;
	}

	.proof-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--cyan);
	}

	.scroll-proof h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.2rem;
	}

	.scroll-proof p {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--ink-muted);
		flex: 1;
	}

	.sensor-tag {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--silver);
	}

	@media (hover: hover) and (pointer: fine) {
		.poly-cta:hover {
			background: var(--cyan);
			border-color: var(--cyan);
		}
	}

	@media (min-width: 768px) {
		.poly-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-lab {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.trail-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.poly-bar {
			padding: 0 2.5rem;
		}

		.hero-lab {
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

		.trail-stage {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.trail-card,
		.scroll-proof {
			transform: none !important;
			opacity: 1 !important;
		}
	}
</style>
