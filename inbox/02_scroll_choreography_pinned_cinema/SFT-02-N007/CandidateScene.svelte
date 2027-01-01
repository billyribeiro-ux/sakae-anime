<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface VesselPlate {
		id: string;
		kanji: string;
		name: string;
		firing: string;
		clay: string;
		temp: string;
		ashTone: [string, string, string];
		notes: string;
	}

	const VESSELS: VesselPlate[] = [
		{
			id: 'shig-01',
			kanji: '壺',
			name: 'Anagama Tsubo IV',
			firing: '7-Day Red Pine Firing',
			clay: 'Coarse Feldspar Shigaraki',
			temp: '1,290 °C',
			ashTone: ['oklch(78% 0.032 76)', 'oklch(54% 0.055 62)', 'oklch(28% 0.025 58)'],
			notes: 'Natural pine-ash biidoro glaze pools along the shoulder where flame crossed the front firebox flue.'
		},
		{
			id: 'shig-02',
			kanji: '碗',
			name: 'Kuro-Ash Chawan',
			firing: 'Reduction Chamber Rear',
			clay: 'Iron-Bearing Mountain Clay',
			temp: '1,260 °C',
			ashTone: ['oklch(62% 0.03 128)', 'oklch(38% 0.028 95)', 'oklch(21% 0.015 65)'],
			notes: 'Carbon-trapped stoneware surface with quiet feldspar burst marks and hand-carved bamboo-node footring.'
		},
		{
			id: 'shig-03',
			kanji: '花',
			name: 'Hi-Iro Hanaire',
			firing: 'Ember-Buried Side Shelf',
			clay: 'Unwashed Riverbed Clay',
			temp: '1,310 °C',
			ashTone: ['oklch(72% 0.08 48)', 'oklch(50% 0.075 44)', 'oklch(25% 0.025 50)'],
			notes: 'Scorched persimmon-red hi-iro blush formed without applied glaze during ninety-six hours of slow ember cooling.'
		}
	];

	let activeIdx = $state(0);
	let scrollDepth = $state(0);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;
	let rootEl: HTMLElement | null = null;

	const currentVessel = $derived(VESSELS[activeIdx] ?? VESSELS[0]);

	function jumpToVessel(idx: number) {
		activeIdx = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-vessel-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.05 });
	}

	const attachWabiScroll: Attachment<HTMLElement> = (node) => {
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
			duration: 1.2,
			smoothWheel: true,
			wheelMultiplier: 0.92
		});
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const ctx = gsap.context(() => {
			const heroInner = node.querySelector<HTMLElement>('[data-hero-parallax]');
			if (heroInner) {
				gsap.fromTo(
					heroInner,
					{ yPercent: -5, scale: 1.09 },
					{ yPercent: 5, scale: 1.03, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }
				);
			}

			const frames = gsap.utils.toArray<HTMLElement>('[data-parallax-frame]', node);
			frames.forEach((frame, idx) => {
				const inner = frame.querySelector<HTMLElement>('[data-parallax-inner]');
				if (!inner) return;
				gsap.fromTo(
					inner,
					{ yPercent: -16, scale: 1.22 },
					{
						yPercent: 16,
						scale: 1.06,
						ease: 'none',
						scrollTrigger: {
							trigger: frame,
							start: 'top 90%',
							end: 'bottom 10%',
							scrub: 0.7,
							onEnter: () => {
								activeIdx = idx;
							},
							onEnterBack: () => {
								activeIdx = idx;
							}
						}
					}
				);
			});
		}, node);

		lenis.on('scroll', (e: { progress: number }) => {
			scrollDepth = e.progress;
		});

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

<div class="wabi-root" {@attach attachWabiScroll}>
	<header class="wabi-bar">
		<div class="wabi-brand">
			<span class="kiln-seal" aria-hidden="true">窯</span>
			<div>
				<span class="brand-name">Shigaraki Kiln</span>
				<span class="brand-sub">ANAGAMA STONEWARE ARCHIVE · SHIGA</span>
			</div>
		</div>
		<div class="wabi-status">
			<span class="pill">{currentVessel.temp}</span>
			<span class="pill moss">VESSEL 0{activeIdx + 1}/0{VESSELS.length}</span>
		</div>
	</header>

	<section class="hero-atelier">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">WOOD-FIRED ARCHIVE · INNER-PARALLAX APERTURES</span>
				<h1 class="wabi-h1">
					Ash, Flame,<br />
					<em>Unrushed</em><br />
					Stoneware.
				</h1>
				<p class="wabi-lead">
					Each wood-fired vessel rests inside a timber-proportioned aperture; scrolling glides the
					glazed stoneware interior in counter-parallax against raw washi margins.
				</p>

				<div class="vessel-tabs" role="group" aria-label="Select stoneware vessel">
					{#each VESSELS as v, idx (v.id)}
						{const isCurrent = $derived(idx === activeIdx)}
						<button
							type="button"
							class={['v-tab', { active: isCurrent }]}
							onclick={() => jumpToVessel(idx)}
							aria-pressed={isCurrent}
						>
							<span class="v-kanji">{v.kanji}</span>
							<span>0{idx + 1}</span>
						</button>
					{/each}
				</div>

				<dl class="kiln-ledger">
					<div><dt>VESSEL</dt><dd>{currentVessel.name}</dd></div>
					<div><dt>FIRING</dt><dd>{currentVessel.firing}</dd></div>
					<div><dt>CLAY</dt><dd>{currentVessel.clay}</dd></div>
					<div><dt>SCROLL</dt><dd>{Math.round(scrollDepth * 100)}%</dd></div>
				</dl>
			</div>

			<div class="hero-aperture">
				<div class="aperture-window">
					<div
						class="aperture-inner"
						data-hero-parallax
						style:--t0={currentVessel.ashTone[0]}
						style:--t1={currentVessel.ashTone[1]}
						style:--t2={currentVessel.ashTone[2]}
					>
						<svg viewBox="0 0 460 360" class="vessel-svg" aria-label="{currentVessel.name} stoneware silhouette">
							<defs>
								<radialGradient id="kiln-glow" cx="44%" cy="32%" r="65%">
									<stop offset="0%" stop-color="oklch(88% 0.04 75)" stop-opacity="0.7" />
									<stop offset="55%" stop-color="oklch(52% 0.06 58)" stop-opacity="0.5" />
									<stop offset="100%" stop-color="oklch(22% 0.02 60)" stop-opacity="0.92" />
								</radialGradient>
							</defs>
							<rect width="460" height="360" fill="url(#kiln-glow)" />
							<!-- Hand-thrown tsubo stoneware vessel -->
							<path
								d="M192 64 C192 84, 134 118, 138 198 C142 268, 174 306, 186 318 L274 318 C286 306, 318 268, 322 198 C326 118, 268 84, 268 64 Z"
								fill="oklch(28% 0.025 58)"
								stroke="oklch(84% 0.03 78 / 0.5)"
								stroke-width="1.4"
							/>
							<ellipse cx="230" cy="64" rx="38" ry="10" fill="oklch(18% 0.015 60)" stroke="oklch(80% 0.03 75 / 0.6)" />
							<!-- Natural pine-ash glaze drip -->
							<path
								d="M170 112 C188 142, 205 162, 224 146 C244 130, 268 158, 294 122 C276 96, 256 80, 230 80 C204 80, 184 94, 170 112 Z"
								fill="oklch(62% 0.055 125 / 0.68)"
							/>
							<!-- Concentric wheel-throwing ribs -->
							<path d="M148 186 Q230 198 312 186" fill="none" stroke="oklch(88% 0.02 80 / 0.28)" stroke-width="1" />
							<path d="M154 226 Q230 236 306 226" fill="none" stroke="oklch(88% 0.02 80 / 0.22)" stroke-width="1" />
						</svg>
					</div>
				</div>
				<div class="aperture-caption">
					<span>{currentVessel.kanji} · {currentVessel.name}</span>
					<span>{currentVessel.temp} ANAGAMA</span>
				</div>
			</div>
		</div>
	</section>

	<section class="vessel-corridor" aria-label="Scroll inner-parallax stoneware gallery">
		<div class="corridor-head">
			<span class="kicker">02 · SCRUBBED INNER-PARALLAX PLATES</span>
			<h2>Three Wood-Fired Vessels — Gliding Inside Architectural Apertures</h2>
		</div>

		<div class="vessel-list">
			{#each VESSELS as v, idx (v.id)}
				<article class="vessel-row" data-vessel-row={idx}>
					<div class="vessel-info">
						<span class="vessel-mark">{v.kanji} · 0{idx + 1}</span>
						<h3>{v.name}</h3>
						<p class="vessel-sub">{v.firing} · {v.temp}</p>
						<p class="vessel-notes">{v.notes}</p>
						<span class="clay-chip">{v.clay}</span>
					</div>

					<div class="parallax-frame" data-parallax-frame>
						<div
							class="parallax-inner"
							data-parallax-inner
							style:--t0={v.ashTone[0]}
							style:--t1={v.ashTone[1]}
							style:--t2={v.ashTone[2]}
						>
							<div class="glaze-orb" aria-hidden="true"></div>
							<span class="inner-kanji" aria-hidden="true">{v.kanji}</span>
							<div class="inner-label">
								<strong>{v.name}</strong>
								<span>{v.temp} · {v.clay}</span>
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.wabi-root {
		--bg: oklch(93.5% 0.014 84);
		--panel: oklch(89.5% 0.017 80);
		--ink: oklch(18% 0.014 62);
		--ink-muted: oklch(43% 0.016 65);
		--moss: oklch(46% 0.048 128);
		--clay: oklch(54% 0.1 45);
		--rule: oklch(18% 0.014 62 / 0.16);
		--font-serif: 'Newsreader Variable', 'Newsreader', Georgia, serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.wabi-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(93.5% 0.014 84 / 0.92);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.wabi-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.kiln-seal {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border: 1.5px solid var(--clay);
		color: var(--clay);
		font-family: var(--font-serif);
		font-size: 0.95rem;
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.2rem;
		font-weight: 500;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		letter-spacing: 0.1em;
		color: var(--ink-muted);
	}

	.wabi-status {
		display: flex;
		gap: 0.45rem;
	}

	.pill {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.pill.moss {
		border-color: var(--moss);
		color: var(--moss);
	}

	.hero-atelier {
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
		color: var(--clay);
	}

	.wabi-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.6rem, 6.2vw, 5rem);
		line-height: 0.96;
		letter-spacing: -0.02em;
		min-height: 2.9em;
	}

	.wabi-h1 em {
		font-style: italic;
		color: var(--moss);
	}

	.wabi-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.vessel-tabs {
		display: flex;
		gap: 0.5rem;
	}

	.v-tab {
		min-width: 72px;
		min-height: 44px;
		padding: 0 0.85rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.v-tab.active {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--bg);
	}

	.v-kanji {
		font-family: var(--font-serif);
		font-size: 1rem;
	}

	.kiln-ledger {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.kiln-ledger dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.kiln-ledger dd {
		margin: 0;
		font-size: 0.86rem;
		font-weight: 500;
	}

	.hero-aperture {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.aperture-window {
		width: 100%;
		aspect-ratio: 460 / 360;
		overflow: hidden;
		border: 1px solid var(--rule);
	}

	.aperture-inner {
		width: 100%;
		height: 100%;
		background: linear-gradient(145deg, var(--t0), var(--t1), var(--t2));
		will-change: transform;
	}

	.vessel-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.aperture-caption {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	.vessel-corridor {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.corridor-head {
		margin-bottom: 2rem;
	}

	.corridor-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(1.8rem, 4vw, 3rem);
		line-height: 1.05;
	}

	.vessel-list {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.vessel-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: start;
	}

	.vessel-mark {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--clay);
	}

	.vessel-info h3 {
		margin: 0.3rem 0 0.2rem;
		font-family: var(--font-serif);
		font-size: clamp(1.65rem, 3vw, 2.35rem);
		font-weight: 400;
	}

	.vessel-sub {
		margin: 0 0 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.vessel-notes {
		margin: 0 0 0.85rem;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.clay-chip {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
	}

	.parallax-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		border: 1px solid var(--rule);
	}

	.parallax-inner {
		position: relative;
		width: 100%;
		height: 100%;
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		background:
			radial-gradient(circle at 72% 30%, var(--t0), transparent 58%),
			linear-gradient(155deg, var(--t1), var(--t2));
		color: oklch(95% 0.01 84);
		will-change: transform;
	}

	.glaze-orb {
		position: absolute;
		right: 12%;
		top: 14%;
		width: 110px;
		height: 110px;
		border-radius: 50%;
		border: 1px solid oklch(95% 0.01 84 / 0.35);
		background: radial-gradient(circle at 35% 35%, oklch(92% 0.03 84 / 0.35), transparent 70%);
	}

	.inner-kanji {
		font-family: var(--font-serif);
		font-size: 3.6rem;
		line-height: 1;
		opacity: 0.85;
	}

	.inner-label {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.inner-label strong {
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: 1.45rem;
	}

	.inner-label span {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		opacity: 0.82;
	}

	@media (hover: hover) and (pointer: fine) {
		.v-tab:hover {
			border-color: var(--ink);
		}
	}

	@media (min-width: 768px) {
		.wabi-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-atelier {
			padding: 2rem 1.75rem 3rem;
		}

		.kiln-ledger {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.vessel-corridor {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.wabi-bar {
			padding: 0 2.5rem;
		}

		.hero-atelier {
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

		.vessel-row {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.aperture-inner,
		.parallax-inner {
			transform: none !important;
		}
	}
</style>
