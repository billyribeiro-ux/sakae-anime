<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface PressEdition {
		id: string;
		issue: string;
		title: string;
		pages: string;
		binding: string;
		weight: string;
		blurb: string;
		accent: 'vermilion' | 'concrete';
	}

	const EDITIONS: PressEdition[] = [
		{
			id: 'ed-01',
			issue: 'ED. 041',
			title: 'BETON & BLEI',
			pages: '412 PP',
			binding: 'EXPOSED SMYTH-SEWN',
			weight: '2.4 KG',
			blurb:
				'Brutalist postwar civic formwork documented in high-contrast duotone plates on raw greyboard.',
			accent: 'vermilion'
		},
		{
			id: 'ed-02',
			issue: 'ED. 042',
			title: 'SCHWERDRUCK IX',
			pages: '328 PP',
			binding: 'CAST IRON SPINE',
			weight: '1.9 KG',
			blurb:
				'Experimental grotesque woodblock specimens struck directly from salvaged 1966 Viennese press cylinders.',
			accent: 'concrete'
		},
		{
			id: 'ed-03',
			issue: 'ED. 043',
			title: 'RASTERGEWALT',
			pages: '504 PP',
			binding: 'SWISS LAY-FLAT',
			weight: '2.8 KG',
			blurb:
				'Structural grid systems for transit bunkers, brutalist auditoriums, and monumental exhibition signage.',
			accent: 'vermilion'
		},
		{
			id: 'ed-04',
			issue: 'ED. 044',
			title: 'MONOLITH 1974',
			pages: '280 PP',
			binding: 'RAW LINEN BOARD',
			weight: '1.7 KG',
			blurb:
				'Photogrammetric elevations of cantilevered concrete towers across Vienna, Zurich, and Berlin.',
			accent: 'concrete'
		}
	];

	const MARQUEE_TERMS = [
		'KRAGSTEIN PRESS',
		'HOT-METAL LEAD',
		'POURED CONCRETE',
		'EDITION 041–044',
		'BERLIN / WIEN',
		'HEAVY INK'
	];

	let activeSection = $state<number>(0);
	let portalScalePct = $state<number>(100);
	let lenisRef = $state<Lenis | null>(null);

	function jumpTo(id: string, idx: number) {
		activeSection = idx;
		if (id === 'sec-monolith') {
			if (lenisRef) {
				lenisRef.scrollTo(0, { duration: 1.0 });
			} else {
				window.scrollTo({ top: 0, behavior: 'smooth' });
			}
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		const extraOffset = id === 'sec-portal' && window.innerWidth >= 768 ? Math.round(window.innerHeight * 0.92) : 0;
		if (lenisRef) {
			lenisRef.scrollTo(el, { offset: extraOffset, duration: 1.05 });
		} else {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const brutalistChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.slab-line, .hero-block, .edition-slab'), {
					opacity: 1,
					y: 0,
					scale: 1
				});
				return;
			}

			// Immediate heavy press entrance
			const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
			introTl
				.fromTo(
					'.slab-line',
					{ yPercent: 108, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.09 },
					0.06
				)
				.fromTo(
					'.hero-block',
					{ y: 26, opacity: 0.2 },
					{ y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
					0.2
				);

			// Continuous kinetic ticker on the first fold
			gsap.to('.ticker-track', {
				xPercent: -50,
				duration: 18,
				repeat: -1,
				ease: 'none'
			});

			// Desktop pinned portal + horizontal marquee runway
			mm.add('(min-width: 768px)', () => {
				// Oversized typographic scale portal (clean handoff: portal zooms out before panel locks in)
				const portalTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.portal-chamber',
						start: 'top top',
						end: '+=115%',
						pin: true,
						pinType: 'transform',
						scrub: 0.6,
						anticipatePin: 1,
						onUpdate: (self) => {
							portalScalePct = Math.round(100 + self.progress * 320);
							if (self.progress > 0.02 && self.progress < 0.98) activeSection = 1;
						}
					}
				});

				portalTl
					.fromTo(
						'.portal-word',
						{ scale: 1, opacity: 1 },
						{
							scale: 3.8,
							opacity: 0,
							ease: 'power2.in',
							duration: 0.45
						},
						0
					)
					.fromTo(
						'.portal-reveal-panel',
						{ scale: 0.9, y: 28, opacity: 0 },
						{ scale: 1, y: 0, opacity: 1, ease: 'power2.out', duration: 0.45 },
						0.36
					);

				// Pinned horizontal kinetic marquee + edition strip
				const track = root.querySelector<HTMLElement>('.editions-track');
				const stage = root.querySelector<HTMLElement>('.editions-viewport');
				if (track && stage) {
					const getDist = () => Math.max(0, track.scrollWidth - stage.clientWidth + 48);

					gsap.to(track, {
						x: () => -getDist(),
						ease: 'none',
						scrollTrigger: {
							trigger: '.marquee-runway',
							start: 'top top',
							end: () => `+=${Math.max(900, getDist() * 1.15)}`,
							pin: true,
							pinType: 'transform',
							scrub: 0.7,
							invalidateOnRefresh: true,
							anticipatePin: 1,
							onEnter: () => {
								activeSection = 2;
							},
							onEnterBack: () => {
								activeSection = 2;
							}
						}
					});

					gsap.to('.counter-marquee-rail', {
						xPercent: -24,
						ease: 'none',
						scrollTrigger: {
							trigger: '.marquee-runway',
							start: 'top bottom',
							end: 'bottom top',
							scrub: 0.5
						}
					});
				}
			});
		}, root);

		if (!reducedMotion) {
			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.09,
				smoothWheel: true,
				touchMultiplier: 1.1
			});
			lenisRef = lenis;

			lenis.on('scroll', () => {
				ScrollTrigger.update();
			});

			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			Tempus.play();

			unsubLenis = Tempus.add(
				(state) => {
					lenis?.raf(state.time);
				},
				{ order: -1, label: 'lenis-brutalist' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-brutalist' }
			);
		}

		return () => {
			unsubLenis?.();
			unsubGsap?.();
			Tempus.pause();
			lenis?.destroy();
			lenisRef = null;
			ScrollTrigger.disable(false, true);
			mm.revert();
			ctx.revert();
			ScrollTrigger.getAll().forEach((t) => t.kill());
			ScrollTrigger.disable(false, true);
			gsap.killTweensOf('*');
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};
</script>

<div class="brut-shell" {@attach brutalistChoreography}>
	<!-- Heavy Concrete Top Rail -->
	<header class="brut-header">
		<div class="brut-brand">
			<span class="vermilion-block" aria-hidden="true">K</span>
			<span class="brand-word">KRAGSTEIN PRESS</span>
			<span class="brand-coords">52.52°N · BERLIN / WIEN</span>
		</div>

		<nav class="brut-nav" aria-label="Press chapters">
			<button
				type="button"
				class="brut-tab"
				class:active={activeSection === 0}
				onclick={() => jumpTo('sec-monolith', 0)}
			>
				01 PRESS
			</button>
			<button
				type="button"
				class="brut-tab"
				class:active={activeSection === 1}
				onclick={() => jumpTo('sec-portal', 1)}
			>
				02 PORTAL
			</button>
			<button
				type="button"
				class="brut-tab"
				class:active={activeSection === 2}
				onclick={() => jumpTo('sec-editions', 2)}
			>
				03 EDITIONS
			</button>
		</nav>
	</header>

	<!-- ACT I: Monolithic First Fold -->
	<section id="sec-monolith" class="sec-monolith">
		<div class="monolith-grid">
			<div class="monolith-left">
				<div class="stamp-bar">
					<span class="stamp-tag">ISSUE XXVI · WINTER 2026</span>
					<span class="stamp-tag vermilion-tag">VERMILION &amp; CONCRETE</span>
				</div>

				<h1 class="brut-h1">
					<span class="line-box"><span class="slab-line">CAST IN</span></span>
					<span class="line-box"><span class="slab-line">POURED</span></span>
					<span class="line-box"><span class="slab-line vermilion-ink">HEAVY INK</span></span>
				</h1>

				<p class="brut-lead">
					Kragstein Press publishes architectural monographs, brutalist formwork surveys, and
					uncompromising grotesque type specimens bound in raw linen and cast board.
				</p>

				<div class="hero-cta-bar">
					<button
						type="button"
						class="heavy-cta"
						onclick={() => jumpTo('sec-portal', 1)}
					>
						ENTER SCALE PORTAL ↓
					</button>
					<div class="scale-meter">
						<span class="meter-k">PORTAL SCALE</span>
						<span class="meter-v">{portalScalePct}%</span>
					</div>
				</div>
			</div>

			<div class="monolith-right">
				<div class="hero-block specimen-slab">
					<div class="slab-head">
						<span>SPECIMEN · NO. 042</span>
						<span>240 GSM UNCOATED</span>
					</div>
					<div class="slab-graphic">
						<svg class="brut-svg" viewBox="0 0 480 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
							<rect width="480" height="340" fill="#18191c" />
							<!-- Poured concrete formwork joints -->
							<g stroke="#3e4148" stroke-width="1">
								<line x1="0" y1="85" x2="480" y2="85" />
								<line x1="0" y1="170" x2="480" y2="170" />
								<line x1="0" y1="255" x2="480" y2="255" />
								<line x1="120" y1="0" x2="120" y2="340" />
								<line x1="240" y1="0" x2="240" y2="340" />
								<line x1="360" y1="0" x2="360" y2="340" />
							</g>
							<!-- Monolithic cantilevered architectural slabs -->
							<rect x="42" y="42" width="176" height="256" fill="#2c2e33" stroke="#53565e" stroke-width="1.5" />
							<rect x="164" y="96" width="274" height="74" fill="#d93b26" />
							<rect x="240" y="170" width="198" height="128" fill="#eceae4" />
							<rect x="268" y="198" width="142" height="16" fill="#18191c" />
							<rect x="268" y="226" width="96" height="16" fill="#18191c" />
							<!-- Tie-rod concrete form holes -->
							{#each [72, 188] as cx (cx)}
								{#each [72, 156, 240] as cy (cy)}
									<circle {cx} {cy} r="4.5" fill="#141518" stroke="#53565e" stroke-width="1" />
								{/each}
							{/each}
						</svg>
					</div>
					<div class="slab-foot">
						<span>CANTILEVER FORMWORK STUDY</span>
						<span>WIEN · 1974</span>
					</div>
				</div>

				<div class="hero-block metrics-row">
					<div class="metric-box">
						<span class="meter-k">BINDING</span>
						<span class="meter-v">SMYTH-SEWN</span>
					</div>
					<div class="metric-box">
						<span class="meter-k">PRINT RUN</span>
						<span class="meter-v">500 NUMBERED</span>
					</div>
					<div class="metric-box">
						<span class="meter-k">INK SPEC</span>
						<span class="meter-v">CARBON + VERMILION</span>
					</div>
				</div>
			</div>
		</div>

		<!-- Kinetic Ticker Strip -->
		<div class="ticker-band" aria-hidden="true">
			<div class="ticker-track">
				{#each [...MARQUEE_TERMS, ...MARQUEE_TERMS] as term, idx (idx)}
					<span class="ticker-item">{term}</span>
					<span class="ticker-sep">■</span>
				{/each}
			</div>
		</div>
	</section>

	<!-- ACT II: Scroll-Scrubbed Oversized Typographic Scale Portal -->
	<section id="sec-portal" class="portal-chamber">
		<div class="portal-stage">
			<div class="portal-word" aria-hidden="true">KRAGSTEIN</div>
			<div class="portal-reveal-panel">
				<span class="stamp-tag vermilion-tag">ACT II · TYPOGRAPHIC SCALE PORTAL</span>
				<h2 class="portal-heading">ARCHITECTURE IS PRINTED AT 1:1 SCALE</h2>
				<p class="portal-copy">
					Every Kragstein monograph treats the spread as a load-bearing concrete slab: dense black
					grotesque columns, exposed structural margins, and vermilion tension markers that guide the
					eye without ornament.
				</p>
				<div class="portal-stats">
					<div>
						<span class="meter-k">PAPER STOCK</span>
						<span class="meter-v">MUNKEN POLAR 240G</span>
					</div>
					<div>
						<span class="meter-k">PRESS</span>
						<span class="meter-v">HEIDELBERG SPEEDMASTER</span>
					</div>
					<div>
						<span class="meter-k">ARCHIVE</span>
						<span class="meter-v">BERLIN · WIEN</span>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT III: Pinned Horizontal Kinetic Marquee Showcase -->
	<section id="sec-editions" class="marquee-runway">
		<div class="runway-top">
			<div>
				<span class="stamp-tag">ACT III · HORIZONTAL EDITION RUNWAY</span>
				<h2 class="runway-title">CURRENT PRESS CATALOGUE</h2>
			</div>
			<div class="counter-marquee-wrap" aria-hidden="true">
				<div class="counter-marquee-rail">
					{#each [0, 1, 2, 3] as rep (rep)}
						<span>BETON &amp; BLEI — SCHWERDRUCK IX — RASTERGEWALT — MONOLITH 1974 —&nbsp;</span>
					{/each}
				</div>
			</div>
		</div>

		<div class="editions-viewport">
			<div class="editions-track">
				{#each EDITIONS as ed (ed.id)}
					<article class="edition-slab" class:vermilion-slab={ed.accent === 'vermilion'}>
						<div class="ed-head">
							<span>{ed.issue}</span>
							<span>{ed.pages}</span>
						</div>
						<h3 class="ed-title">{ed.title}</h3>
						<p class="ed-blurb">{ed.blurb}</p>
						<div class="ed-specs">
							<div>
								<span class="meter-k">BINDING</span>
								<span class="meter-v">{ed.binding}</span>
							</div>
							<div>
								<span class="meter-k">MASS</span>
								<span class="meter-v">{ed.weight}</span>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		background: oklch(0.11 0.006 250);
		color: oklch(0.93 0.01 82);
	}

	.brut-shell {
		--obsidian: oklch(0.11 0.006 250);
		--concrete: oklch(0.2 0.008 245);
		--concrete-hi: oklch(0.28 0.009 245);
		--bone: oklch(0.93 0.01 82);
		--muted: oklch(0.64 0.01 245);
		--vermilion: oklch(0.57 0.21 26);
		--rule: oklch(0.42 0.01 245 / 0.55);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--obsidian);
		color: var(--bone);
		font-family: 'Helvetica Neue', 'Inter', Arial, sans-serif;
	}

	.brut-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		background: var(--obsidian);
		border-bottom: 2px solid var(--rule);
	}

	.brut-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.vermilion-block {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		background: var(--vermilion);
		color: var(--bone);
		font-weight: 900;
		font-size: 1rem;
	}

	.brand-word {
		font-weight: 900;
		font-size: 0.9rem;
		letter-spacing: 0.14em;
	}

	.brand-coords {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.brut-nav {
		display: flex;
		gap: 0.35rem;
	}

	.brut-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.4rem 0.65rem;
		border: 1px solid var(--rule);
		background: var(--concrete);
		color: var(--bone);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.brut-tab.active {
		background: var(--vermilion);
		border-color: var(--vermilion);
		color: var(--bone);
	}

	/* Act I: Monolith Hero */
	.sec-monolith {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		border-bottom: 2px solid var(--rule);
	}

	.monolith-grid {
		max-width: 1380px;
		width: 100%;
		margin: 0 auto;
		padding: 1.5rem 1rem 2rem;
		box-sizing: border-box;
		display: grid;
		gap: 1.5rem;
	}

	.stamp-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.stamp-tag {
		display: inline-block;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--concrete);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.12em;
		color: var(--bone);
	}

	.vermilion-tag {
		border-color: var(--vermilion);
		background: oklch(0.57 0.21 26 / 0.16);
		color: oklch(0.75 0.17 26);
	}

	.brut-h1 {
		margin: 0;
		font-size: clamp(2.8rem, 12vw, 6.2rem);
		font-weight: 900;
		line-height: 0.88;
		letter-spacing: -0.04em;
		text-transform: uppercase;
	}

	.line-box {
		display: block;
		overflow: hidden;
	}

	.slab-line {
		display: inline-block;
	}

	.vermilion-ink {
		color: var(--vermilion);
	}

	.brut-lead {
		margin: 1.15rem 0 0;
		max-width: 44ch;
		font-size: 0.96rem;
		line-height: 1.55;
		color: oklch(0.76 0.01 82);
	}

	.hero-cta-bar {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.5rem;
	}

	.heavy-cta {
		min-height: 48px;
		padding: 0.8rem 1.4rem;
		border: 2px solid var(--bone);
		background: var(--bone);
		color: var(--obsidian);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.76rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		cursor: pointer;
		transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
	}

	.scale-meter {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
	}

	.meter-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.meter-v {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.78rem;
		font-weight: 700;
		color: var(--bone);
	}

	.monolith-right {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.specimen-slab {
		border: 2px solid var(--rule);
		background: var(--concrete);
	}

	.slab-head,
	.slab-foot {
		display: flex;
		justify-content: space-between;
		padding: 0.5rem 0.75rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.slab-head {
		border-bottom: 1px solid var(--rule);
	}

	.slab-foot {
		border-top: 1px solid var(--rule);
		color: var(--bone);
	}

	.slab-graphic {
		padding: 0.65rem;
		background: var(--obsidian);
	}

	.brut-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.metrics-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border: 2px solid var(--rule);
		background: var(--concrete);
	}

	.metric-box {
		padding: 0.7rem 0.65rem;
		border-right: 1px solid var(--rule);
	}

	.metric-box:last-child {
		border-right: none;
	}

	/* Ticker */
	.ticker-band {
		width: 100%;
		overflow: hidden;
		border-top: 2px solid var(--rule);
		background: var(--concrete);
		padding: 0.65rem 0;
	}

	.ticker-track {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		width: max-content;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.ticker-sep {
		color: var(--vermilion);
	}

	/* Act II: Portal Chamber */
	.portal-chamber {
		position: relative;
		min-height: 82dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 3.5rem 1rem;
		overflow: hidden;
		border-bottom: 2px solid var(--rule);
		background:
			linear-gradient(180deg, oklch(0.14 0.007 248) 0%, oklch(0.095 0.005 250) 100%);
	}

	.portal-stage {
		position: relative;
		max-width: 1100px;
		width: 100%;
		display: grid;
		place-items: center;
	}

	.portal-word {
		position: absolute;
		font-size: clamp(3.6rem, 15vw, 11.5rem);
		font-weight: 900;
		letter-spacing: -0.05em;
		color: oklch(0.93 0.01 82 / 0.88);
		pointer-events: none;
		user-select: none;
		white-space: nowrap;
		will-change: transform, opacity;
	}

	.portal-reveal-panel {
		position: relative;
		z-index: 2;
		width: 100%;
		max-width: 960px;
		padding: 2.25rem;
		border: 2px solid var(--bone);
		background: oklch(0.14 0.007 248);
		box-shadow: 12px 12px 0 var(--vermilion);
		box-sizing: border-box;
	}

	.portal-heading {
		margin: 0.9rem 0 0;
		font-size: clamp(1.8rem, 5vw, 3.2rem);
		font-weight: 900;
		line-height: 0.96;
		letter-spacing: -0.03em;
	}

	.portal-copy {
		margin: 1rem 0 0;
		font-size: 0.95rem;
		line-height: 1.6;
		color: oklch(0.78 0.01 82);
	}

	.portal-stats {
		margin-top: 1.5rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	/* Act III: Editions Runway */
	.marquee-runway {
		padding: 4rem 1rem 5rem;
		background: var(--obsidian);
	}

	.runway-top {
		width: 100%;
		max-width: 1380px;
		margin: 0 auto 2rem;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.runway-title {
		margin: 0.65rem 0 0;
		font-size: clamp(2rem, 6vw, 3.8rem);
		font-weight: 900;
		line-height: 0.94;
		letter-spacing: -0.03em;
	}

	.counter-marquee-wrap {
		width: 100%;
		overflow: hidden;
		border-top: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
		padding: 0.5rem 0;
	}

	.counter-marquee-rail {
		display: inline-block;
		width: max-content;
		white-space: nowrap;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.18em;
		color: var(--muted);
	}

	.editions-viewport {
		width: 100%;
		max-width: 1380px;
		margin: 0 auto;
		box-sizing: border-box;
		overflow: hidden;
	}

	.editions-track {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		will-change: transform;
	}

	.edition-slab {
		border: 2px solid var(--rule);
		background: var(--concrete);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.edition-slab.vermilion-slab {
		border-color: var(--vermilion);
		background: linear-gradient(160deg, oklch(0.24 0.04 26) 0%, var(--concrete) 55%);
	}

	.ed-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: oklch(0.76 0.16 26);
		font-weight: 700;
	}

	.ed-title {
		margin: 0;
		font-size: clamp(1.7rem, 4vw, 2.5rem);
		font-weight: 900;
		letter-spacing: -0.03em;
	}

	.ed-blurb {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: oklch(0.8 0.01 82);
	}

	.ed-specs {
		padding-top: 1rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	@media (min-width: 768px) {
		.brut-header {
			padding: 0.75rem 2rem;
		}

		.brand-coords {
			display: inline;
		}

		.sec-monolith {
			min-height: calc(100dvh - 66px);
		}

		.monolith-grid {
			flex: 1;
			padding: 2.5rem 2rem;
			grid-template-columns: 1.05fr 0.95fr;
			align-items: center;
			gap: 3rem;
		}

		.portal-chamber {
			min-height: 100dvh;
		}

		.marquee-runway {
			min-height: 100dvh;
			padding: 5rem 2rem;
			display: flex;
			flex-direction: column;
			justify-content: center;
		}

		.editions-track {
			flex-direction: row;
			width: max-content;
			gap: 1.75rem;
		}

		.edition-slab {
			width: min(40vw, 480px);
			min-height: 360px;
			flex-shrink: 0;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.heavy-cta:hover {
			background: var(--vermilion);
			border-color: var(--vermilion);
			color: var(--bone);
		}

		.brut-tab:hover {
			border-color: var(--bone);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.portal-word,
		.editions-track,
		.ticker-track {
			will-change: auto;
		}
	}
</style>
