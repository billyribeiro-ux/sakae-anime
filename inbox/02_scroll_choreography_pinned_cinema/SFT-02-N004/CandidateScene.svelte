<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface PressPlate {
		id: string;
		cat: string;
		title: string;
		rpm: string;
		lacquer: string;
		dbPeak: string;
		duration: string;
		accent: string;
		grooveRings: number[];
	}

	const PLATES: PressPlate[] = [
		{
			id: 'w44-01',
			cat: 'W44-001',
			title: 'SCHALLDRUCK I',
			rpm: '45 RPM · 180G',
			lacquer: 'Neumann VMS-70',
			dbPeak: '+4.2 dBu',
			duration: '14:22',
			accent: 'oklch(60% 0.2 252)',
			grooveRings: [84, 72, 60, 48, 36]
		},
		{
			id: 'w44-02',
			cat: 'W44-002',
			title: 'BETON RESONANZ',
			rpm: '33 RPM · DMM',
			lacquer: 'Copper Direct Cut',
			dbPeak: '+3.8 dBu',
			duration: '21:08',
			accent: 'oklch(58% 0.21 25)',
			grooveRings: [86, 75, 62, 46, 32]
		},
		{
			id: 'w44-03',
			cat: 'W44-003',
			title: 'TURBINE MONO',
			rpm: '45 RPM · HALF-SPEED',
			lacquer: 'Acetate Master',
			dbPeak: '+5.1 dBu',
			duration: '11:45',
			accent: 'oklch(72% 0.08 85)',
			grooveRings: [82, 68, 56, 44, 30]
		},
		{
			id: 'w44-04',
			cat: 'W44-004',
			title: 'EISENWERK DUB',
			rpm: '33 RPM · 200G',
			lacquer: 'Neumann VMS-80',
			dbPeak: '+4.6 dBu',
			duration: '18:54',
			accent: 'oklch(60% 0.2 252)',
			grooveRings: [88, 74, 58, 42, 28]
		},
		{
			id: 'w44-05',
			cat: 'W44-005',
			title: 'STAHLIMPULS V',
			rpm: '45 RPM · TEST CUT',
			lacquer: 'Sapphire Stylus',
			dbPeak: '+5.4 dBu',
			duration: '09:37',
			accent: 'oklch(58% 0.21 25)',
			grooveRings: [85, 70, 54, 40, 26]
		}
	];

	let activeCard = $state(2);
	let fanSpread = $state(0.45);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;
	let rootEl: HTMLElement | null = null;

	const selectedPlate = $derived(PLATES[activeCard] ?? PLATES[0]);

	function selectPlate(idx: number) {
		activeCard = idx;
		fanSpread = Math.min(1, 0.35 + idx * 0.16);
	}

	function toggleFanSpread() {
		fanSpread = fanSpread > 0.65 ? 0.22 : 1;
	}

	const attachFanRig: Attachment<HTMLElement> = (node) => {
		rootEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			fanSpread = 0.85;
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

		let mm: gsap.MatchMedia | null = null;
		const ctx = gsap.context(() => {
			mm = gsap.matchMedia();

			const heroCards = gsap.utils.toArray<HTMLElement>('[data-hero-fan-card]', node);
			heroCards.forEach((card, i) => {
				const offset = i - 2;
				gsap.to(card, {
					rotation: offset * 9,
					x: offset * 28,
					y: Math.abs(offset) * 14,
					duration: 2.1,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1
				});
			});

			const fanTrack = node.querySelector<HTMLElement>('[data-fan-track]');
			const deckCards = gsap.utils.toArray<HTMLElement>('[data-deck-card]', node);

			mm.add('(min-width: 1024px)', () => {
				if (!fanTrack || deckCards.length === 0) return;
				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: fanTrack,
						start: 'top 72%',
						end: 'bottom 30%',
						scrub: 0.6,
						onUpdate: (self) => {
							fanSpread = self.progress;
							activeCard = Math.min(PLATES.length - 1, Math.floor(self.progress * PLATES.length));
						}
					}
				});

				deckCards.forEach((card, i) => {
					const offset = i - 2;
					tl.fromTo(
						card,
						{ rotation: offset * 3, xPercent: offset * 8, y: Math.abs(offset) * 6 },
						{
							rotation: offset * 14,
							xPercent: offset * 52,
							y: Math.abs(offset) * 26,
							ease: 'none'
						},
						0
					);
				});
			});

			mm.add('(max-width: 1023px)', () => {
				if (!fanTrack || deckCards.length === 0) return;
				deckCards.forEach((card, i) => {
					const offset = i - 2;
					gsap.fromTo(
						card,
						{ rotation: offset * 2, y: 20 },
						{
							rotation: offset * 7,
							y: 0,
							ease: 'none',
							scrollTrigger: {
								trigger: card,
								start: 'top 85%',
								end: 'bottom 45%',
								scrub: 0.5,
								onEnter: () => {
									activeCard = i;
								}
							}
						}
					);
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
			mm?.revert();
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootEl = null;
		};
	}
</script>

<div class="brut-root" {@attach attachFanRig}>
	<header class="brut-bar">
		<div class="bar-id">
			<span class="stamp">44</span>
			<span class="brand-word">WERKSTATT 44</span>
			<span class="brand-city">LATHE MASTERING · BERLIN</span>
		</div>
		<div class="bar-metrics">
			<span class="chip">FAN {Math.round(fanSpread * 100)}%</span>
			<span class="chip cobalt">{selectedPlate.cat}</span>
		</div>
	</header>

	<section class="hero-press">
		<div class="hero-grid">
			<div class="hero-left">
				<span class="kicker">MASTERING PRESS ARCHIVE · SCROLL FAN DECK</span>
				<h1 class="brut-h1">
					LATHE<br />
					CUT<br />
					<span class="cobalt-txt">FAN.</span>
				</h1>
				<p class="brut-lead">
					Five direct-to-metal copper and acetate test pressings fan radially across a 56° mechanical
					arc on scroll—exposing groove pitch, stylus peak gain, and Neumann lathe specifications.
				</p>

				<div class="controls-row">
					<button type="button" class="brut-cta" onclick={toggleFanSpread}>
						{fanSpread > 0.65 ? 'COLLAPSE DECK' : 'SPREAD RADIAL FAN'}
					</button>
					<div class="idx-tabs" role="group" aria-label="Select mastering plate">
						{#each PLATES as plate, idx (plate.id)}
							{const isCurrent = $derived(idx === activeCard)}
							<button
								type="button"
								class={['idx-btn', { active: isCurrent }]}
								onclick={() => selectPlate(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="lathe-specs">
					<div><dt>CUT</dt><dd>{selectedPlate.title}</dd></div>
					<div><dt>LATHE</dt><dd>{selectedPlate.lacquer}</dd></div>
					<div><dt>PEAK</dt><dd>{selectedPlate.dbPeak}</dd></div>
					<div><dt>SPEED</dt><dd>{selectedPlate.rpm}</dd></div>
				</dl>
			</div>

			<div class="hero-fan-stage" aria-label="Radial fanned mastering plates">
				{#each PLATES as plate, idx (plate.id)}
					{const offset = $derived(idx - 2)}
					{const isFocused = $derived(idx === activeCard)}
					<button
						type="button"
						class={['fan-plate', { focused: isFocused }]}
						data-hero-fan-card
						style:--accent={plate.accent}
						style:--base-rot="{offset * (4 + fanSpread * 11)}deg"
						style:--base-x="{offset * (10 + fanSpread * 24)}px"
						style:--base-y="{Math.abs(offset) * 12}px"
						style:z-index={isFocused ? 12 : 5 - Math.abs(offset)}
						onclick={() => selectPlate(idx)}
					>
						<div class="plate-top">
							<span>{plate.cat}</span>
							<span>{plate.duration}</span>
						</div>
						<div class="vinyl-disc" aria-hidden="true">
							<svg viewBox="0 0 200 200" class="disc-svg">
								<circle cx="100" cy="100" r="94" fill="oklch(12% 0.008 250)" stroke="oklch(93% 0.006 90 / 0.25)" stroke-width="2" />
								{#each plate.grooveRings as r (r)}
									<circle cx="100" cy="100" {r} fill="none" stroke="oklch(93% 0.006 90 / 0.22)" stroke-width="1" />
								{/each}
								<circle cx="100" cy="100" r="22" fill={plate.accent} />
								<circle cx="100" cy="100" r="5" fill="oklch(12% 0.008 250)" />
							</svg>
						</div>
						<div class="plate-bottom">
							<strong>{plate.title}</strong>
							<span>{plate.rpm}</span>
						</div>
					</button>
				{/each}
			</div>
		</div>
	</section>

	<section class="scroll-fan-section" data-fan-track aria-label="Scroll-scrubbed radial fan gallery">
		<div class="section-bar">
			<span class="kicker">02 · SCROLL-SCRUBBED RADIAL SPREAD</span>
			<h2>Scrub to Fan All Five Master Pressings Across 56°</h2>
		</div>

		<div class="deck-arena">
			{#each PLATES as plate, idx (plate.id)}
				{const isFocused = $derived(idx === activeCard)}
				<article class={['deck-card', { focused: isFocused }]} data-deck-card style:--accent={plate.accent}>
					<div class="deck-head">
						<span>{plate.cat}</span>
						<span class="dot-accent"></span>
					</div>
					<h3>{plate.title}</h3>
					<p class="deck-lathe">{plate.lacquer}</p>
					<div class="deck-meta">
						<span>{plate.rpm}</span>
						<span>{plate.dbPeak}</span>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.brut-root {
		--bg: oklch(15% 0.008 250);
		--panel: oklch(20% 0.01 250);
		--ink: oklch(94% 0.006 90);
		--ink-muted: oklch(72% 0.008 250);
		--cobalt: oklch(62% 0.19 252);
		--crimson: oklch(58% 0.21 25);
		--rule: oklch(94% 0.006 90 / 0.22);
		--font-display: 'Unbounded Variable', 'Unbounded', system-ui, sans-serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			linear-gradient(to right, oklch(94% 0.006 90 / 0.04) 1px, transparent 1px),
			var(--bg);
		background-size: 64px 64px;
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.brut-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 58px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(15% 0.008 250 / 0.94);
		border-bottom: 2px solid var(--ink);
		contain: layout;
	}

	.bar-id {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.stamp {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		background: var(--cobalt);
		color: var(--ink);
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.78rem;
	}

	.brand-word {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.85rem;
		letter-spacing: 0.04em;
	}

	.brand-city {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	.bar-metrics {
		display: flex;
		gap: 0.4rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.chip.cobalt {
		background: var(--cobalt);
		border-color: var(--cobalt);
		color: var(--ink);
		font-weight: 600;
	}

	.hero-press {
		padding: 1.5rem 1rem 2.5rem;
		border-bottom: 2px solid var(--ink);
	}

	.hero-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
		align-items: start;
	}

	.hero-left {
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
		color: var(--cobalt);
		font-weight: 600;
	}

	.brut-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(2.4rem, 7vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.04em;
		min-height: 2.85em;
	}

	.cobalt-txt {
		color: var(--cobalt);
	}

	.brut-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.6em;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.controls-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.brut-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--ink);
		color: var(--bg);
		border: 2px solid var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.idx-tabs {
		display: flex;
		gap: 0.35rem;
	}

	.idx-btn {
		min-width: 44px;
		min-height: 44px;
		background: var(--panel);
		color: var(--ink);
		border: 1px solid var(--rule);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		font-weight: 700;
		cursor: pointer;
	}

	.idx-btn.active {
		background: var(--cobalt);
		border-color: var(--cobalt);
	}

	.lathe-specs {
		margin: 0.2rem 0 0;
		padding-top: 0.9rem;
		border-top: 2px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.lathe-specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.15rem;
	}

	.lathe-specs dd {
		margin: 0;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.hero-fan-stage {
		position: relative;
		min-height: 390px;
		display: grid;
		place-items: center;
		overflow: hidden;
		border: 2px solid var(--rule);
		background: oklch(12% 0.008 250 / 0.8);
		padding: 1.5rem 0.5rem;
	}

	.fan-plate {
		grid-area: 1 / 1;
		width: min(230px, 68vw);
		padding: 0.85rem;
		border: 2px solid var(--ink);
		background: var(--panel);
		color: var(--ink);
		text-align: left;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		cursor: pointer;
		transform-origin: 50% 115%;
		transform: translate(var(--base-x), var(--base-y)) rotate(var(--base-rot));
		transition: border-color 180ms ease, box-shadow 180ms ease;
		box-shadow: 0 18px 36px oklch(5% 0.005 250 / 0.7);
		will-change: transform;
	}

	.fan-plate.focused {
		border-color: var(--accent);
		box-shadow: 0 24px 48px oklch(5% 0.005 250 / 0.85);
	}

	.plate-top,
	.plate-bottom {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.4rem;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--ink-muted);
	}

	.plate-bottom {
		flex-direction: column;
		gap: 0.15rem;
	}

	.plate-bottom strong {
		font-family: var(--font-display);
		font-size: 0.78rem;
		color: var(--ink);
	}

	.vinyl-disc {
		width: 100%;
		aspect-ratio: 1;
	}

	.disc-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.scroll-fan-section {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 5rem;
	}

	.section-bar {
		margin-bottom: 2rem;
	}

	.section-bar h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-display);
		font-size: clamp(1.4rem, 3.4vw, 2.3rem);
		line-height: 1.1;
	}

	.deck-arena {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	.deck-card {
		padding: 1.15rem;
		border: 2px solid var(--rule);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		will-change: transform;
	}

	.deck-card.focused {
		border-color: var(--accent);
	}

	.deck-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--ink-muted);
	}

	.dot-accent {
		width: 10px;
		height: 10px;
		background: var(--accent);
	}

	.deck-card h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.05rem;
	}

	.deck-lathe {
		margin: 0;
		font-size: 0.85rem;
		color: var(--ink-muted);
	}

	.deck-meta {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		padding-top: 0.6rem;
		border-top: 1px solid var(--rule);
	}

	@media (hover: hover) and (pointer: fine) {
		.brut-cta:hover {
			background: var(--cobalt);
			border-color: var(--cobalt);
			color: var(--ink);
		}

		.idx-btn:hover {
			border-color: var(--cobalt);
		}
	}

	@media (min-width: 768px) {
		.brut-bar {
			padding: 0 1.75rem;
		}

		.brand-city {
			display: inline;
		}

		.hero-press {
			padding: 2rem 1.75rem 3rem;
		}

		.lathe-specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.hero-fan-stage {
			min-height: 450px;
		}

		.deck-arena {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.brut-bar {
			padding: 0 2.5rem;
		}

		.hero-press {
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

		.hero-fan-stage {
			min-height: 520px;
		}

		.deck-arena {
			position: relative;
			min-height: 360px;
			display: grid;
			place-items: center;
			padding: 2rem 0;
		}

		.deck-card {
			grid-area: 1 / 1;
			width: 245px;
			min-height: 250px;
			justify-content: space-between;
			transform-origin: 50% 130%;
			box-shadow: 0 20px 44px oklch(5% 0.005 250 / 0.65);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.fan-plate,
		.deck-card {
			transform: none !important;
			transition: none !important;
		}
	}
</style>
