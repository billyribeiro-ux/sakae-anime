<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface FloraSpecimen {
		id: string;
		latin: string;
		common: string;
		folio: string;
		habitat: string;
		collected: string;
		hue: string;
		notes: string;
	}

	const SPECIMENS: FloraSpecimen[] = [
		{
			id: 'hl-01',
			latin: 'Linnaea borealis',
			common: 'Nordic Twinflower',
			folio: 'FOLIO 114 · UPPSALA',
			habitat: 'Boreal Conifer Moss Floor',
			collected: 'June 1924 · Preserved',
			hue: 'oklch(68% 0.09 145)',
			notes: 'Paired nodding campanulate blossoms pressed under linen blotters; cellular venation catalogued across 24 mosaic quadrants.'
		},
		{
			id: 'hl-02',
			latin: 'Dryopteris filix-mas',
			common: 'Woodland Shield Fern',
			folio: 'FOLIO 208 · DALARNA',
			habitat: 'Shaded Granite Ravine',
			collected: 'August 1931 · Preserved',
			hue: 'oklch(62% 0.11 132)',
			notes: 'Bipinnate frond geometry mapped for spore-sori distribution; stochastic block unveil mirrors canopy light shafts.'
		},
		{
			id: 'hl-03',
			latin: 'Eriophorum vaginatum',
			common: 'Tussock Cottongrass',
			folio: 'FOLIO 319 · ABISKO',
			habitat: 'Subarctic Peat Mire',
			collected: 'July 1938 · Preserved',
			hue: 'oklch(75% 0.12 86)',
			notes: 'Silky perianth bristles digitized from archival herbarium sheets with zero pigment degradation.'
		}
	];

	const BLOCKS = Array.from({ length: 24 }, (_, i) => i);

	let activeSpec = $state(0);
	let revealPct = $state(58);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentSpec = $derived(SPECIMENS[activeSpec] ?? SPECIMENS[0]);

	function triggerReshuffle() {
		if (!rootEl || reducedMotion) return;
		const tiles = gsap.utils.toArray<HTMLElement>('[data-hero-tile]', rootEl);
		gsap.killTweensOf(tiles);
		gsap.set(tiles, { scale: 1, opacity: 0.92 });
		gsap.to(tiles, {
			scale: 0.04,
			opacity: 0,
			duration: 0.65,
			ease: 'power2.inOut',
			stagger: { amount: 0.85, from: 'random' },
			onUpdate: () => {
				revealPct = Math.min(100, revealPct + 1);
			}
		});
	}

	function jumpToSpecimen(idx: number) {
		activeSpec = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-flora-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachBotanicalRig: Attachment<HTMLElement> = (node) => {
		rootEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			revealPct = 100;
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
			const heroTiles = gsap.utils.toArray<HTMLElement>('[data-hero-tile]', node);
			if (heroTiles.length > 0) {
				gsap.fromTo(
					heroTiles,
					{ opacity: 0.9, scale: 1 },
					{
						opacity: 0.05,
						scale: 0.12,
						duration: 1.6,
						ease: 'power2.inOut',
						stagger: { amount: 1.1, from: 'random' },
						yoyo: true,
						repeat: -1,
						repeatDelay: 0.5
					}
				);
			}

			const rows = gsap.utils.toArray<HTMLElement>('[data-flora-row]', node);
			rows.forEach((row, idx) => {
				const tiles = gsap.utils.toArray<HTMLElement>('[data-scroll-tile]', row);
				if (tiles.length === 0) return;
				gsap.fromTo(
					tiles,
					{ opacity: 0.96, scale: 1 },
					{
						opacity: 0,
						scale: 0.08,
						ease: 'none',
						stagger: { amount: 0.9, from: 'random' },
						scrollTrigger: {
							trigger: row,
							start: 'top 82%',
							end: 'center 32%',
							scrub: 0.6,
							onEnter: () => {
								activeSpec = idx;
							},
							onEnterBack: () => {
								activeSpec = idx;
							},
							onUpdate: (self) => {
								revealPct = Math.round(self.progress * 100);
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

<div class="flora-root" {@attach attachBotanicalRig}>
	<header class="flora-bar">
		<div class="flora-brand">
			<span class="leaf-mark" aria-hidden="true"></span>
			<div>
				<span class="brand-title">Herbarium Lindqvist</span>
				<span class="brand-sub">NORDIC PRESSED FLORA · UPPSALA</span>
			</div>
		</div>
		<div class="flora-chips">
			<span class="chip">UNVEILED {revealPct}%</span>
			<span class="chip sage">{currentSpec.folio}</span>
		</div>
	</header>

	<section class="hero-herbarium">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">BOTANICAL SPECIMEN INDEX · RANDOM BLOCKS REVEAL</span>
				<h1 class="flora-h1">
					Pressed Flora,<br />
					<em>Stochastically</em><br />
					Unveiled.
				</h1>
				<p class="flora-lead">
					Twenty-four translucent glassine mosaic blocks dissolve in randomized scroll waves,
					exposing hand-mounted Nordic herbarium specimens and cellular venation plates.
				</p>

				<div class="flora-actions">
					<button type="button" class="flora-cta" onclick={triggerReshuffle}>
						RESHUFFLE GLASSINE MOSAIC
					</button>
					<div class="spec-tabs" role="group" aria-label="Select botanical specimen">
						{#each SPECIMENS as spec, idx (spec.id)}
							{const isCurrent = $derived(idx === activeSpec)}
							<button
								type="button"
								class={['spec-tab', { active: isCurrent }]}
								onclick={() => jumpToSpecimen(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="flora-meta">
					<div><dt>SPECIES</dt><dd><em>{currentSpec.latin}</em></dd></div>
					<div><dt>COMMON</dt><dd>{currentSpec.common}</dd></div>
					<div><dt>HABITAT</dt><dd>{currentSpec.habitat}</dd></div>
					<div><dt>COLLECTED</dt><dd>{currentSpec.collected}</dd></div>
				</dl>
			</div>

			<div class="mosaic-stage">
				<div class="specimen-sheet">
					<svg viewBox="0 0 460 360" class="botanical-svg" aria-label="{currentSpec.latin} pressed specimen">
						<rect width="460" height="360" fill="oklch(92% 0.018 94)" />
						<!-- Archival mounting grid -->
						<path d="M24 24 H436 V336 H24 Z" fill="none" stroke="oklch(28% 0.03 148 / 0.25)" stroke-width="1" />
						<!-- Botanical stem & paired fronds -->
						<path d="M230 318 C228 242, 212 184, 232 62" fill="none" stroke="oklch(32% 0.06 145)" stroke-width="2.6" />
						<path d="M226 250 C174 236, 134 202, 106 164 C150 174, 192 204, 226 236 Z" fill="oklch(48% 0.08 145 / 0.85)" />
						<path d="M228 228 C282 214, 326 182, 354 146 C308 158, 266 188, 228 214 Z" fill="oklch(54% 0.085 140 / 0.82)" />
						<path d="M224 172 C178 152, 146 122, 128 88 C168 102, 198 130, 224 160 Z" fill="oklch(58% 0.09 136 / 0.8)" />
						<path d="M228 152 C276 134, 308 104, 330 74 C290 90, 258 118, 228 142 Z" fill="oklch(44% 0.075 148 / 0.84)" />
						<circle cx="232" cy="60" r="14" fill="oklch(75% 0.13 85)" />
						<circle cx="206" cy="82" r="9" fill="oklch(72% 0.11 82 / 0.85)" />
						<circle cx="258" cy="78" r="9" fill="oklch(72% 0.11 82 / 0.85)" />
					</svg>

					<div class="block-grid" aria-hidden="true">
						{#each BLOCKS as b (b)}
							<span class="mosaic-tile" data-hero-tile></span>
						{/each}
					</div>
				</div>
				<div class="sheet-caption">
					<span><em>{currentSpec.latin}</em></span>
					<span>24-CELL STOCHASTIC MATRIX</span>
				</div>
			</div>
		</div>
	</section>

	<section class="flora-archive" aria-label="Scroll random-blocks reveal specimens">
		<div class="archive-head">
			<span class="kicker">02 · SCROLL-SCRUBBED RANDOM BLOCK MATRICES</span>
			<h2>Three Archival Herbarium Plates Emerging Through Glassine Tiles</h2>
		</div>

		<div class="flora-list">
			{#each SPECIMENS as spec, idx (spec.id)}
				<article class="flora-row" data-flora-row={idx}>
					<div class="flora-info">
						<span class="folio-tag">{spec.folio}</span>
						<h3><em>{spec.latin}</em></h3>
						<p class="common-name">{spec.common} · {spec.habitat}</p>
						<p class="flora-notes">{spec.notes}</p>
						<span class="date-chip">{spec.collected}</span>
					</div>

					<div class="scroll-mosaic-frame">
						<div class="scroll-plate-art" style:--hue={spec.hue}>
							<span class="plate-num">0{idx + 1}</span>
							<div class="plate-bottom">
								<strong><em>{spec.latin}</em></strong>
								<span>{spec.common}</span>
							</div>
						</div>
						<div class="block-grid" aria-hidden="true">
							{#each BLOCKS as b (b)}
								<span class="mosaic-tile dark" data-scroll-tile></span>
							{/each}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.flora-root {
		--bg: oklch(16.5% 0.026 152);
		--panel: oklch(21.5% 0.03 150);
		--parchment: oklch(93.5% 0.016 95);
		--ink: oklch(94% 0.014 94);
		--ink-muted: oklch(74% 0.025 135);
		--sage: oklch(70% 0.08 142);
		--amber: oklch(77% 0.13 86);
		--rule: oklch(94% 0.014 94 / 0.15);
		--font-serif: 'Fraunces Variable', 'Fraunces', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(920px 520px at 78% 12%, oklch(29% 0.055 146 / 0.45), transparent 64%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.flora-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(16.5% 0.026 152 / 0.9);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.flora-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.leaf-mark {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 0 70% 0 70%;
		background: linear-gradient(135deg, var(--sage), var(--amber));
		flex-shrink: 0;
	}

	.brand-title {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.18rem;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		letter-spacing: 0.1em;
		color: var(--ink-muted);
	}

	.flora-chips {
		display: flex;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.chip.sage {
		border-color: oklch(70% 0.08 142 / 0.45);
		color: var(--sage);
	}

	.hero-herbarium {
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

	.flora-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.96;
		letter-spacing: -0.02em;
		min-height: 2.9em;
	}

	.flora-h1 em {
		font-style: italic;
		color: var(--sage);
	}

	.flora-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.flora-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.flora-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--amber);
		color: oklch(14% 0.02 150);
		border: 1px solid var(--amber);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.spec-tabs {
		display: flex;
		gap: 0.35rem;
	}

	.spec-tab {
		min-width: 44px;
		min-height: 44px;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.spec-tab.active {
		border-color: var(--sage);
		color: var(--sage);
		background: oklch(70% 0.08 142 / 0.16);
	}

	.flora-meta {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.flora-meta dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.flora-meta dd {
		margin: 0;
		font-size: 0.85rem;
	}

	.mosaic-stage {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.specimen-sheet {
		position: relative;
		width: 100%;
		aspect-ratio: 460 / 360;
		overflow: hidden;
		border: 1px solid var(--rule);
	}

	.botanical-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.block-grid {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		grid-template-rows: repeat(4, 1fr);
		pointer-events: none;
	}

	.mosaic-tile {
		background: oklch(20% 0.032 150 / 0.92);
		border: 0.5px solid oklch(70% 0.08 142 / 0.25);
		will-change: transform, opacity;
	}

	.mosaic-tile.dark {
		background: oklch(14% 0.025 152);
	}

	.sheet-caption {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	.flora-archive {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.archive-head {
		margin-bottom: 2rem;
	}

	.archive-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(1.8rem, 4vw, 3rem);
		line-height: 1.05;
	}

	.flora-list {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.flora-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: start;
	}

	.folio-tag {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--amber);
	}

	.flora-info h3 {
		margin: 0.3rem 0 0.2rem;
		font-family: var(--font-serif);
		font-size: clamp(1.65rem, 3vw, 2.35rem);
		font-weight: 400;
	}

	.common-name {
		margin: 0 0 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.flora-notes {
		margin: 0 0 0.85rem;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.date-chip {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
	}

	.scroll-mosaic-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 10;
		border: 1px solid var(--rule);
		overflow: hidden;
	}

	.scroll-plate-art {
		width: 100%;
		height: 100%;
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		background:
			radial-gradient(circle at 75% 28%, var(--hue), transparent 58%),
			linear-gradient(150deg, oklch(24% 0.04 148), oklch(15% 0.025 154));
	}

	.plate-num {
		font-family: var(--font-serif);
		font-size: 3.4rem;
		line-height: 1;
		color: oklch(94% 0.015 95 / 0.82);
	}

	.plate-bottom {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.plate-bottom strong {
		font-family: var(--font-serif);
		font-size: 1.45rem;
		font-weight: 400;
	}

	.plate-bottom span {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--amber);
	}

	@media (hover: hover) and (pointer: fine) {
		.flora-cta:hover {
			background: var(--sage);
			border-color: var(--sage);
		}

		.spec-tab:hover {
			border-color: var(--sage);
		}
	}

	@media (min-width: 768px) {
		.flora-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-herbarium {
			padding: 2rem 1.75rem 3rem;
		}

		.flora-meta {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.flora-archive {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.flora-bar {
			padding: 0 2.5rem;
		}

		.hero-herbarium {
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

		.flora-row {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.mosaic-tile {
			opacity: 0 !important;
			transform: none !important;
		}
	}
</style>
