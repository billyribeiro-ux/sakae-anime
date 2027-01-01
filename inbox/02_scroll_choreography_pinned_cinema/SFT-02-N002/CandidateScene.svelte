<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface SpecimenPlate {
		id: string;
		issue: string;
		family: string;
		weightRange: string;
		glyphs: string;
		year: string;
		glyphSample: string;
		axisLabel: string;
		lead: string;
		metrics: [string, string, string];
	}

	const SPECIMENS: SpecimenPlate[] = [
		{
			id: 'plate-01',
			issue: 'NO. 01 · GROTESK',
			family: 'Limmat Neue',
			weightRange: '100 — 900 VF',
			glyphs: '1,184 Glyphs',
			year: '2026',
			glyphSample: 'Aa',
			axisLabel: 'WDTH 75→125 · WGHT 300→900',
			lead: 'Neo-grotesque cut calibrated for dense Swiss timetable hierarchies, optical micro-sizes, and 72pt exhibition posters.',
			metrics: ['X-HEIGHT 54.2%', 'CAP 712 UPEM', 'TRACKING -0.025em']
		},
		{
			id: 'plate-02',
			issue: 'NO. 02 · MONO',
			family: 'Sihl Tabular',
			weightRange: '300 — 700 VF',
			glyphs: '842 Glyphs',
			year: '2026',
			glyphSample: '09',
			axisLabel: 'ZERO SLASH · TABULAR FIGS',
			lead: 'Fixed-width editorial monospace engineered for architectural schedules, financial ledgers, and exhibition catalogues.',
			metrics: ['ADVANCE 600', 'CAP 700 UPEM', 'LINING FIGURES']
		},
		{
			id: 'plate-03',
			issue: 'NO. 03 · DISPLAY',
			family: 'Banhof Plakat',
			weightRange: '700 — 950 VF',
			glyphs: '612 Glyphs',
			year: '2026',
			glyphSample: 'Rg',
			axisLabel: 'TIGHT APERTURE · POSTER CUT',
			lead: 'High-impact architectural poster grotesque with razor-flat terminals designed for monumental split-curtain title cards.',
			metrics: ['X-HEIGHT 58.0%', 'CAP 740 UPEM', 'CONTRAST 1.18']
		}
	];

	let activePlate = $state(0);
	let curtainOpen = $state(0.32);
	let manualAperture = $state(false);
	let reducedMotion = $state(false);
	let rootNode: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentSpecimen = $derived(SPECIMENS[activePlate] ?? SPECIMENS[0]);

	function selectSpecimen(index: number) {
		activePlate = index;
		if (!rootNode || reducedMotion) return;
		const target = rootNode.querySelector<HTMLElement>(`[data-curtain-section="${index}"]`);
		if (target && lenisInstance) {
			lenisInstance.scrollTo(target, { offset: -20, duration: 1.0 });
		}
	}

	function toggleHeroCurtain() {
		manualAperture = !manualAperture;
		if (!rootNode || reducedMotion) return;
		const leftLeaf = rootNode.querySelector<HTMLElement>('[data-hero-leaf="left"]');
		const rightLeaf = rootNode.querySelector<HTMLElement>('[data-hero-leaf="right"]');
		if (!leftLeaf || !rightLeaf) return;
		const targetShift = manualAperture ? 88 : 16;
		gsap.to(leftLeaf, { xPercent: -targetShift, duration: 0.85, ease: 'power3.inOut', overwrite: 'auto' });
		gsap.to(rightLeaf, { xPercent: targetShift, duration: 0.85, ease: 'power3.inOut', overwrite: 'auto' });
	}

	const attachSwissScroll: Attachment<HTMLElement> = (node) => {
		rootNode = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotionChange);

		if (reducedMotion) {
			curtainOpen = 1;
			return () => {
				mq.removeEventListener('change', onMotionChange);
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
			mq.removeEventListener('change', onMotionChange);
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
			const heroLeft = node.querySelector<HTMLElement>('[data-hero-leaf="left"]');
			const heroRight = node.querySelector<HTMLElement>('[data-hero-leaf="right"]');
			const heroStage = node.querySelector<HTMLElement>('[data-hero-curtain-stage]');

			if (heroLeft && heroRight) {
				gsap.fromTo(
					heroLeft,
					{ xPercent: -8 },
					{ xPercent: -26, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }
				);
				gsap.fromTo(
					heroRight,
					{ xPercent: 8 },
					{ xPercent: 26, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }
				);
			}

			if (heroStage && heroLeft && heroRight) {
				ScrollTrigger.create({
					trigger: heroStage,
					start: 'top top',
					end: 'bottom top',
					scrub: 0.5,
					onUpdate: (self) => {
						curtainOpen = Math.min(1, Math.max(0, self.progress));
					}
				});
			}

			const sections = gsap.utils.toArray<HTMLElement>('[data-curtain-section]', node);
			sections.forEach((sec, idx) => {
				const topShutter = sec.querySelector<HTMLElement>('[data-shutter="top"]');
				const bottomShutter = sec.querySelector<HTMLElement>('[data-shutter="bottom"]');
				const revealPlate = sec.querySelector<HTMLElement>('[data-reveal-plate]');

				if (topShutter && bottomShutter) {
					gsap.fromTo(
						topShutter,
						{ yPercent: 0 },
						{
							yPercent: -102,
							ease: 'none',
							scrollTrigger: {
								trigger: sec,
								start: 'top 80%',
								end: 'center 35%',
								scrub: 0.65,
								onEnter: () => {
									activePlate = idx;
								},
								onEnterBack: () => {
									activePlate = idx;
								}
							}
						}
					);
					gsap.fromTo(
						bottomShutter,
						{ yPercent: 0 },
						{
							yPercent: 102,
							ease: 'none',
							scrollTrigger: {
								trigger: sec,
								start: 'top 80%',
								end: 'center 35%',
								scrub: 0.65
							}
						}
					);
				}

				if (revealPlate) {
					gsap.fromTo(
						revealPlate,
						{ scale: 1.08, y: 18 },
						{
							scale: 1,
							y: 0,
							ease: 'none',
							scrollTrigger: {
								trigger: sec,
								start: 'top 82%',
								end: 'center 30%',
								scrub: 0.65
							}
						}
					);
				}
			});
		}, node);

		const onTick = (timeSec: number) => {
			if (document.hidden) return;
			lenis.raf(timeSec * 1000);
		};
		gsap.ticker.add(onTick);

		return () => {
			gsap.ticker.remove(onTick);
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootNode = null;
		};
	}
</script>

<div class="swiss-root" {@attach attachSwissScroll}>
	<header class="swiss-bar">
		<div class="bar-left">
			<span class="red-square" aria-hidden="true"></span>
			<span class="foundry-name">ZÜRICH SATZBAU</span>
			<span class="foundry-city">TYPOGRAFIE · EST. 1958</span>
		</div>
		<div class="bar-right">
			<span class="mono-tag">APERTURE {Math.round(curtainOpen * 100)}%</span>
			<span class="mono-tag red">PLATE 0{activePlate + 1}/0{SPECIMENS.length}</span>
		</div>
	</header>

	<section class="hero-band" data-hero-curtain-stage>
		<div class="hero-columns">
			<div class="hero-copy">
				<span class="swiss-kicker">MONOGRAFIE 2026 · SPLIT-CURTAIN SPECIMEN</span>
				<h1 class="swiss-h1">
					MODULAR<br />
					SPLIT<br />
					<span class="vermilion">TYPE.</span>
				</h1>
				<p class="swiss-lead">
					Precision editorial shutters part along the vertical and horizontal grid axes on scroll,
					exposing variable grotesque anatomy, tabular metrics, and high-contrast Swiss poster plates.
				</p>

				<div class="hero-controls">
					<button type="button" class="swiss-cta" onclick={toggleHeroCurtain}>
						{manualAperture ? 'CLOSE SHUTTER LEAVES' : 'PART CURTAIN SHUTTER'}
					</button>
					<div class="plate-tabs" role="group" aria-label="Specimen plates">
						{#each SPECIMENS as spec, idx (spec.id)}
							{const isSelected = $derived(idx === activePlate)}
							<button
								type="button"
								class={['plate-tab', { active: isSelected }]}
								onclick={() => selectSpecimen(idx)}
								aria-pressed={isSelected}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<div class="swiss-index-grid">
					<div><span>FAMILY</span><strong>{currentSpecimen.family}</strong></div>
					<div><span>WEIGHTS</span><strong>{currentSpecimen.weightRange}</strong></div>
					<div><span>INVENTORY</span><strong>{currentSpecimen.glyphs}</strong></div>
				</div>
			</div>

			<div class="curtain-viewport" aria-label="Split curtain specimen window">
				<div class="under-specimen">
					<div class="grid-overlay" aria-hidden="true"></div>
					<div class="specimen-meta-top">
						<span>{currentSpecimen.issue}</span>
						<span>{currentSpecimen.year}</span>
					</div>
					<div class="giant-glyph">{currentSpecimen.glyphSample}</div>
					<div class="specimen-meta-bottom">
						<span>{currentSpecimen.axisLabel}</span>
						<span class="vermilion">{currentSpecimen.family.toUpperCase()}</span>
					</div>
				</div>

				<div class="shutter-leaf left" data-hero-leaf="left" aria-hidden="true">
					<span class="leaf-code">AXIS X−</span>
					<span class="leaf-bar"></span>
				</div>
				<div class="shutter-leaf right" data-hero-leaf="right" aria-hidden="true">
					<span class="leaf-bar"></span>
					<span class="leaf-code">AXIS X+</span>
				</div>
			</div>
		</div>
	</section>

	<section class="curtain-plates" aria-label="Scroll-scrubbed split curtain plates">
		<div class="plates-header">
			<span class="swiss-kicker">02 · SCROLL-SCRUBBED TWIN SHUTTER REVEALS</span>
			<h2>Part the Editorial Plates Along the 12-Column Baseline</h2>
		</div>

		<div class="plates-list">
			{#each SPECIMENS as spec, idx (spec.id)}
				<article class="curtain-row" data-curtain-section={idx}>
					<div class="row-info">
						<span class="row-num">0{idx + 1}</span>
						<h3>{spec.family}</h3>
						<p class="row-issue">{spec.issue} · {spec.weightRange}</p>
						<p class="row-lead">{spec.lead}</p>
						<ul class="metric-list">
							{#each spec.metrics as metric (metric)}
								<li>{metric}</li>
							{/each}
						</ul>
					</div>

					<div class="shutter-frame">
						<div class="reveal-plate" data-reveal-plate>
							<div class="plate-grid-bg" aria-hidden="true"></div>
							<span class="plate-glyph">{spec.glyphSample}</span>
							<div class="plate-caption-bar">
								<strong>{spec.family}</strong>
								<span>{spec.axisLabel}</span>
							</div>
						</div>

						<div class="v-shutter top" data-shutter="top" aria-hidden="true">
							<span>SHUTTER UPPER · {spec.issue}</span>
						</div>
						<div class="v-shutter bottom" data-shutter="bottom" aria-hidden="true">
							<span>SCROLL TO PART · 0{idx + 1}</span>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.swiss-root {
		--paper: oklch(96.2% 0.009 88);
		--paper-alt: oklch(92.5% 0.012 85);
		--ink: oklch(13% 0.01 260);
		--ink-muted: oklch(38% 0.012 260);
		--red: oklch(57% 0.22 27);
		--rule: oklch(13% 0.01 260 / 0.16);
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--paper);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.swiss-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 58px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(96.2% 0.009 88 / 0.92);
		backdrop-filter: blur(8px);
		border-bottom: 2px solid var(--ink);
		contain: layout;
	}

	.bar-left {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-width: 0;
	}

	.red-square {
		width: 0.9rem;
		height: 0.9rem;
		background: var(--red);
		flex-shrink: 0;
	}

	.foundry-name {
		font-weight: 800;
		font-size: 0.92rem;
		letter-spacing: 0.06em;
	}

	.foundry-city {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		color: var(--ink-muted);
	}

	.bar-right {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.mono-tag {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.08em;
		padding: 0.3rem 0.55rem;
		border: 1px solid var(--ink);
		font-variant-numeric: tabular-nums;
	}

	.mono-tag.red {
		background: var(--red);
		border-color: var(--red);
		color: var(--paper);
		font-weight: 600;
	}

	.hero-band {
		padding: 1.5rem 1rem 2.5rem;
		border-bottom: 2px solid var(--ink);
	}

	.hero-columns {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: stretch;
	}

	.hero-copy {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.15rem;
	}

	.swiss-kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		color: var(--red);
		font-weight: 600;
	}

	.swiss-h1 {
		margin: 0;
		font-weight: 900;
		font-size: clamp(3rem, 8.2vw, 6rem);
		line-height: 0.9;
		letter-spacing: -0.04em;
		min-height: 2.75em;
	}

	.vermilion {
		color: var(--red);
	}

	.swiss-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.5em;
		font-size: clamp(0.95rem, 1.3vw, 1.08rem);
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.hero-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.7rem;
	}

	.swiss-cta {
		min-height: 44px;
		padding: 0.65rem 1.15rem;
		background: var(--ink);
		color: var(--paper);
		border: 2px solid var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		font-weight: 600;
		cursor: pointer;
		transition: background 180ms ease, color 180ms ease;
	}

	.plate-tabs {
		display: flex;
		gap: 0.35rem;
	}

	.plate-tab {
		min-width: 44px;
		min-height: 44px;
		background: transparent;
		border: 1px solid var(--ink);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 600;
		cursor: pointer;
		transition: background 160ms ease, color 160ms ease;
	}

	.plate-tab.active {
		background: var(--red);
		border-color: var(--red);
		color: var(--paper);
	}

	.swiss-index-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border-top: 1px solid var(--ink);
		padding-top: 0.85rem;
		gap: 0.75rem;
	}

	.swiss-index-grid span {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.swiss-index-grid strong {
		font-size: 0.84rem;
		font-weight: 700;
	}

	.curtain-viewport {
		position: relative;
		min-height: 360px;
		border: 2px solid var(--ink);
		background: var(--ink);
		overflow: hidden;
	}

	.under-specimen {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 1.15rem;
		background: var(--paper-alt);
		color: var(--ink);
	}

	.grid-overlay {
		pointer-events: none;
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(to right, oklch(13% 0.01 260 / 0.08) 1px, transparent 1px),
			linear-gradient(to bottom, oklch(13% 0.01 260 / 0.08) 1px, transparent 1px);
		background-size: 32px 32px;
	}

	.specimen-meta-top,
	.specimen-meta-bottom {
		position: relative;
		z-index: 2;
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		font-weight: 600;
	}

	.giant-glyph {
		position: relative;
		z-index: 2;
		font-weight: 900;
		font-size: clamp(7rem, 22vw, 13.5rem);
		line-height: 0.84;
		letter-spacing: -0.06em;
		text-align: center;
		color: var(--ink);
	}

	.shutter-leaf {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 50%;
		z-index: 5;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1rem;
		background: var(--ink);
		color: var(--paper);
		will-change: transform;
	}

	.shutter-leaf.left {
		left: 0;
		border-right: 2px solid var(--red);
	}

	.shutter-leaf.right {
		right: 0;
		border-left: 2px solid var(--red);
	}

	.leaf-code {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		writing-mode: vertical-rl;
	}

	.leaf-bar {
		width: 6px;
		height: 46%;
		background: var(--red);
	}

	.curtain-plates {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.plates-header {
		margin-bottom: 2rem;
	}

	.plates-header h2 {
		margin: 0.4rem 0 0;
		font-weight: 800;
		font-size: clamp(1.7rem, 4vw, 2.8rem);
		line-height: 1.05;
		letter-spacing: -0.025em;
	}

	.plates-list {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.curtain-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--ink);
		align-items: center;
	}

	.row-num {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--red);
		font-weight: 700;
	}

	.row-info h3 {
		margin: 0.25rem 0;
		font-size: clamp(1.6rem, 3vw, 2.4rem);
		font-weight: 800;
		letter-spacing: -0.03em;
	}

	.row-issue {
		margin: 0 0 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.row-lead {
		margin: 0 0 0.85rem;
		color: var(--ink-muted);
		line-height: 1.5;
		max-width: 44ch;
	}

	.metric-list {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.metric-list li {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--ink);
		background: var(--paper-alt);
	}

	.shutter-frame {
		position: relative;
		min-height: 260px;
		border: 2px solid var(--ink);
		overflow: hidden;
		background: var(--paper-alt);
	}

	.reveal-plate {
		position: relative;
		min-height: 260px;
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		will-change: transform;
	}

	.plate-grid-bg {
		pointer-events: none;
		position: absolute;
		inset: 0;
		background-image: linear-gradient(to right, oklch(13% 0.01 260 / 0.09) 1px, transparent 1px);
		background-size: 25% 100%;
	}

	.plate-glyph {
		position: relative;
		z-index: 2;
		font-size: clamp(5.2rem, 12vw, 8.2rem);
		font-weight: 900;
		line-height: 0.9;
		letter-spacing: -0.05em;
	}

	.plate-caption-bar {
		position: relative;
		z-index: 2;
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.5rem;
		border-top: 1px solid var(--ink);
		padding-top: 0.6rem;
	}

	.plate-caption-bar strong {
		font-weight: 800;
	}

	.plate-caption-bar span {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--red);
	}

	.v-shutter {
		position: absolute;
		left: 0;
		right: 0;
		height: 50%;
		z-index: 4;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--ink);
		color: var(--paper);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		will-change: transform;
	}

	.v-shutter.top {
		top: 0;
		border-bottom: 2px solid var(--red);
	}

	.v-shutter.bottom {
		bottom: 0;
		border-top: 2px solid var(--red);
	}

	@media (hover: hover) and (pointer: fine) {
		.swiss-cta:hover {
			background: var(--red);
			border-color: var(--red);
		}

		.plate-tab:hover {
			background: var(--ink);
			color: var(--paper);
		}
	}

	@media (min-width: 768px) {
		.swiss-bar {
			padding: 0.9rem 1.75rem;
		}

		.foundry-city {
			display: inline;
		}

		.hero-band {
			padding: 2rem 1.75rem 3rem;
		}

		.curtain-viewport {
			min-height: 430px;
		}

		.curtain-plates {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.swiss-bar {
			padding: 0.95rem 2.5rem;
		}

		.hero-band {
			min-height: calc(100dvh - 58px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-columns {
			width: 100%;
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.curtain-viewport {
			min-height: 520px;
		}

		.curtain-row {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}

		.shutter-frame,
		.reveal-plate {
			min-height: 310px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.shutter-leaf,
		.v-shutter {
			display: none;
		}

		.reveal-plate {
			transform: none !important;
		}
	}
</style>
