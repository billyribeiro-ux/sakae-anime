<script lang="ts">
	import '@fontsource/cormorant-garamond/500.css';
	import '@fontsource/cormorant-garamond/600-italic.css';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface CastPlate {
		id: string;
		cat: string;
		title: string;
		origin: string;
		focalPlane: string;
		aperture: string;
		notes: string;
	}

	const CASTS: CastPlate[] = [
		{
			id: 'pg-01',
			cat: 'PG-102 · PEDIMENT',
			title: 'Timpano d’Arno',
			origin: 'Florence · 1784 Cast',
			focalPlane: '48% Center Band',
			aperture: 'f/2.8 Tilt +6°',
			notes: 'Scheimpflug focal plane isolates the central fluted pediment while upper and lower gypsum strata dissolve into optical blur.'
		},
		{
			id: 'pg-02',
			cat: 'PG-119 · CAPITAL',
			title: 'Capitello Corinzio IV',
			origin: 'Siena · 1812 Cast',
			focalPlane: '32% Acanthus Band',
			aperture: 'f/2.0 Tilt +8°',
			notes: 'Plaster-of-Paris negative cast illuminated from an elevated clerestory; scrolling sweeps the razor-sharp focus ribbon downward.'
		},
		{
			id: 'pg-03',
			cat: 'PG-145 · METOPE',
			title: 'Metopa del Vento',
			origin: 'Pisa · 1829 Cast',
			focalPlane: '66% Bas-Relief Band',
			aperture: 'f/2.4 Tilt +5°',
			notes: 'Fine chalk relief details sharpen on demand as the bellows plane traverses the limestone plinth.'
		}
	];

	let activeCast = $state(0);
	let focusBandPct = $state(48);
	let tiltDeg = $state(6);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentCast = $derived(CASTS[activeCast] ?? CASTS[0]);

	function cycleFocusBand() {
		focusBandPct = focusBandPct >= 66 ? 28 : focusBandPct + 18;
		tiltDeg = tiltDeg >= 9 ? 4 : tiltDeg + 2;
	}

	function selectCast(idx: number) {
		activeCast = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-cast-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachTiltShift: Attachment<HTMLElement> = (node) => {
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
			const bandProxy = { pct: 32 };
			gsap.to(bandProxy, {
				pct: 66,
				duration: 2.8,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					focusBandPct = Math.round(bandProxy.pct);
				}
			});

			const cards = gsap.utils.toArray<HTMLElement>('[data-cast-row]', node);
			cards.forEach((card, idx) => {
				const stage = card.querySelector<HTMLElement>('[data-tilt-stage]');
				if (!stage) return;
				gsap.fromTo(
					stage,
					{ rotateX: 11, scale: 0.96 },
					{
						rotateX: -7,
						scale: 1.02,
						ease: 'none',
						scrollTrigger: {
							trigger: card,
							start: 'top 82%',
							end: 'bottom 25%',
							scrub: 0.65,
							onEnter: () => {
								activeCast = idx;
							},
							onEnterBack: () => {
								activeCast = idx;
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

<div class="gesso-root" {@attach attachTiltShift}>
	<header class="gesso-bar">
		<div class="brand">
			<span class="plaster-mark" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Palazzo Gesso</span>
				<span class="brand-sub">GIPSOTECA ARCHIVE · FLORENCE</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">PLANE {focusBandPct}%</span>
			<span class="chip warm">TILT +{tiltDeg}°</span>
		</div>
	</header>

	<section class="hero-gesso">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">SCHEIMPFLUG OPTICS · SCROLL TILT-SHIFT GALLERY</span>
				<h1 class="gesso-h1">
					Plaster Casts,<br />
					<em>Selective</em><br />
					Focal Plane.
				</h1>
				<p class="gesso-lead">
					A sweeping optical tilt-shift focal ribbon glides across classical Florentine plaster
					casts—separating razor-sharp sculptural reliefs from soft atmospheric depth.
				</p>

				<div class="actions">
					<button type="button" class="gesso-cta" onclick={cycleFocusBand}>
						SHIFT FOCAL RIBBON ({focusBandPct}%)
					</button>
					<div class="tabs" role="group" aria-label="Select plaster cast">
						{#each CASTS as c, idx (c.id)}
							{const isCurrent = $derived(idx === activeCast)}
							<button
								type="button"
								class={['tab-btn', { active: isCurrent }]}
								onclick={() => selectCast(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="specs">
					<div><dt>CAST</dt><dd>{currentCast.title}</dd></div>
					<div><dt>ORIGIN</dt><dd>{currentCast.origin}</dd></div>
					<div><dt>PLANE</dt><dd>{currentCast.focalPlane}</dd></div>
					<div><dt>BELLOWS</dt><dd>{currentCast.aperture}</dd></div>
				</dl>
			</div>

			<div class="tilt-vessel">
				<div class="tilt-frame" style:--focus-y="{focusBandPct}%">
					<svg viewBox="0 0 480 340" class="cast-svg" aria-label="{currentCast.title} architectural cast">
						<rect width="480" height="340" fill="oklch(88% 0.018 80)" />
						<!-- Classical pediment & colonnade relief -->
						<polygon points="60,118 240,42 420,118" fill="oklch(94% 0.012 84)" stroke="oklch(52% 0.08 62)" stroke-width="1.5" />
						<rect x="64" y="118" width="352" height="22" fill="oklch(82% 0.02 76)" />
						{#each [88, 152, 216, 280, 344] as cx (cx)}
							<rect x={cx} y="140" width="34" height="150" fill="oklch(93% 0.014 82)" stroke="oklch(62% 0.03 70)" />
						{/each}
						<rect x="52" y="290" width="376" height="20" fill="oklch(76% 0.024 72)" />
					</svg>
					<div class="blur-top" aria-hidden="true"></div>
					<div class="blur-bottom" aria-hidden="true"></div>
					<div class="focal-wire" aria-hidden="true">
						<span>FOCAL BAND · {focusBandPct}%</span>
					</div>
				</div>
				<div class="vessel-foot">
					<span>{currentCast.cat}</span>
					<span>{currentCast.aperture}</span>
				</div>
			</div>
		</div>
	</section>

	<section class="casts-section" aria-label="Scroll tilt-shift architectural casts">
		<div class="sec-head">
			<span class="kicker">02 · SCROLL-PITCHED TILT-SHIFT PLATES</span>
			<h2>Three Florentine Gypsum Casts Under Dynamic Optical Pitch</h2>
		</div>

		<div class="casts-list">
			{#each CASTS as c, idx (c.id)}
				<article class="cast-row" data-cast-row={idx}>
					<div class="cast-info">
						<span class="cast-cat">{c.cat}</span>
						<h3>{c.title}</h3>
						<p class="cast-sub">{c.origin} · {c.aperture}</p>
						<p class="cast-notes">{c.notes}</p>
					</div>

					<div class="cast-perspective">
						<div class="cast-tilt-card" data-tilt-stage>
							<span class="card-num">0{idx + 1}</span>
							<div class="card-cap">
								<strong>{c.title}</strong>
								<span>{c.focalPlane}</span>
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.gesso-root {
		--bg: oklch(94.5% 0.014 84);
		--panel: oklch(90.8% 0.017 80);
		--ink: oklch(20% 0.018 55);
		--ink-muted: oklch(45% 0.018 60);
		--bronze: oklch(52% 0.088 62);
		--rule: oklch(20% 0.018 55 / 0.16);
		--font-serif: 'Cormorant Garamond', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.gesso-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(94.5% 0.014 84 / 0.92);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.plaster-mark {
		width: 1.4rem;
		height: 1.4rem;
		border: 1.5px solid var(--bronze);
		transform: rotate(45deg);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.3rem;
		font-weight: 600;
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

	.chip.warm {
		border-color: var(--bronze);
		color: var(--bronze);
	}

	.hero-gesso {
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
		color: var(--bronze);
	}

	.gesso-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 500;
		font-size: clamp(2.7rem, 6.2vw, 5.1rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.gesso-h1 em {
		font-style: italic;
		color: var(--bronze);
	}

	.gesso-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 6.2em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.gesso-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--ink);
		color: var(--bg);
		border: 1px solid var(--ink);
		font-family: var(--font-mono);
		font-size: 0.7rem;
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
		background: var(--bronze);
		border-color: var(--bronze);
		color: var(--bg);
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
		font-weight: 600;
	}

	.tilt-vessel {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.tilt-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 480 / 340;
		overflow: hidden;
		border: 1px solid var(--rule);
	}

	.cast-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.blur-top {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 100%;
		transform: translateY(calc(var(--focus-y, 48%) - 118%));
		backdrop-filter: blur(5px);
		background: oklch(94.5% 0.014 84 / 0.14);
		pointer-events: none;
	}

	.blur-bottom {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 100%;
		transform: translateY(calc(var(--focus-y, 48%) + 18%));
		backdrop-filter: blur(5px);
		background: oklch(94.5% 0.014 84 / 0.14);
		pointer-events: none;
	}

	.focal-wire {
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		height: 100%;
		transform: translateY(var(--focus-y, 48%));
		border-top: 1px dashed var(--bronze);
		padding: 0.25rem 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--bronze);
		pointer-events: none;
	}

	.vessel-foot {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	.casts-section {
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
		font-weight: 500;
		font-size: clamp(1.8rem, 4vw, 3rem);
		line-height: 1.05;
	}

	.casts-list {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.cast-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: start;
	}

	.cast-cat {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--bronze);
	}

	.cast-info h3 {
		margin: 0.3rem 0 0.2rem;
		font-family: var(--font-serif);
		font-size: clamp(1.7rem, 3vw, 2.4rem);
		font-weight: 500;
	}

	.cast-sub {
		margin: 0 0 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.cast-notes {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.cast-perspective {
		perspective: 1100px;
	}

	.cast-tilt-card {
		min-height: 220px;
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: linear-gradient(155deg, oklch(92% 0.016 82), oklch(84% 0.022 76));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		will-change: transform;
	}

	.card-num {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 3.2rem;
		line-height: 1;
		color: var(--bronze);
	}

	.card-cap {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}

	.card-cap strong {
		font-family: var(--font-serif);
		font-size: 1.45rem;
		font-weight: 500;
	}

	.card-cap span {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.gesso-cta:hover {
			background: var(--bronze);
			border-color: var(--bronze);
		}
	}

	@media (min-width: 768px) {
		.gesso-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-gesso {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.casts-section {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.gesso-bar {
			padding: 0 2.5rem;
		}

		.hero-gesso {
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

		.cast-row {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cast-tilt-card {
			transform: none !important;
		}
	}
</style>
