<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface ApertureStudy {
		id: string;
		code: string;
		title: string;
		orientation: string;
		note: string;
		motif: 'colonnade' | 'pool' | 'stair';
	}

	const APERTURES: ApertureStudy[] = [
		{
			id: 'ap-1',
			code: 'WIN-01',
			title: 'Limestone Colonnade',
			orientation: 'SOUTH COURTYARD · 11:20',
			note: 'Hand-quarried marès limestone piers frame deep Balearic shade along the forty-meter loggia.',
			motif: 'colonnade'
		},
		{
			id: 'ap-2',
			code: 'WIN-02',
			title: 'Reflecting Basin',
			orientation: 'CENTRAL ATRIUM · 15:45',
			note: 'Black basalt water mirrors the brushed-brass soffit, doubling the vertical volume of the court.',
			motif: 'pool'
		},
		{
			id: 'ap-3',
			code: 'WIN-03',
			title: 'Cantilevered Brass Stair',
			orientation: 'WEST GALLERY · 18:10',
			note: 'Folded 14mm marine-brass treads emerge directly from the board-formed concrete spine wall.',
			motif: 'stair'
		}
	];

	let curtainPct = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	function jumpTo(id: string) {
		if (id === 'sec-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) lenisRef.scrollTo(el, { offset: 0, duration: 1.05 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const calizaChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				curtainPct = 100;
				gsap.set(root.querySelectorAll('.vc-line, .hero-aperture'), { opacity: 1, y: 0 });
				return;
			}

			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.vc-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.06)
				.fromTo('.hero-aperture', { y: 20, opacity: 0.25 }, { y: 0, opacity: 1, duration: 1.05 }, 0.16);

			// Ambient sunbeam drift on first-fold aperture
			gsap.to('.hero-sun-sweep', {
				xPercent: 26,
				duration: 4.4,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			// Inner-frame parallax scrub on all architectural aperture windows
			const innerPlates = Array.from(root.querySelectorAll<HTMLElement>('.inner-parallax-plate'));
			innerPlates.forEach((plate) => {
				const frame = plate.closest<HTMLElement>('.aperture-window');
				if (!frame) return;
				gsap.fromTo(
					plate,
					{ yPercent: -14 },
					{
						yPercent: 14,
						ease: 'none',
						scrollTrigger: {
							trigger: frame,
							start: 'top bottom',
							end: 'bottom top',
							scrub: 0.65
						}
					}
				);
			});

			// Desktop pinned scroll-curtain transition from exterior to reflecting atrium
			mm.add('(min-width: 768px)', () => {
				gsap.fromTo(
					'.curtain-wipe-layer',
					{ clipPath: 'inset(100% 0% 0% 0%)' },
					{
						clipPath: 'inset(0% 0% 0% 0%)',
						ease: 'none',
						scrollTrigger: {
							trigger: '.sec-curtain',
							start: 'top top',
							end: '+=140%',
							pin: true,
							pinType: 'transform',
							scrub: 0.6,
							anticipatePin: 1,
							onUpdate: (self) => {
								curtainPct = Math.round(self.progress * 100);
							}
						}
					}
				);
			});
		}, root);

		if (!reducedMotion) {
			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.085,
				smoothWheel: true,
				touchMultiplier: 1.05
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
				{ order: -1, label: 'lenis-caliza' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-caliza' }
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

{#snippet courtyardSvg(motif: ApertureStudy['motif'])}
	<svg class="vc-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
		<rect width="600" height="420" fill="#1c1a17" />
		{#if motif === 'colonnade'}
			<rect x="0" y="0" width="600" height="86" fill="#777268" />
			<rect x="0" y="86" width="600" height="6" fill="#d4b578" />
			{#each [60, 175, 290, 405, 520] as x (x)}
				<rect {x} y="92" width="32" height="248" fill="#5e5a52" />
			{/each}
			<rect x="0" y="340" width="600" height="80" fill="#2c2822" />
		{:else if motif === 'pool'}
			<rect x="0" y="0" width="600" height="230" fill="#29251f" />
			<rect x="90" y="72" width="420" height="12" fill="#d4b578" />
			<rect x="0" y="230" width="600" height="190" fill="#14171c" />
			<line x1="60" y1="278" x2="540" y2="278" stroke="#d4b578" stroke-opacity="0.4" />
			<line x1="120" y1="322" x2="480" y2="322" stroke="#d4b578" stroke-opacity="0.25" />
		{:else}
			<rect x="0" y="0" width="170" height="420" fill="#5a564f" />
			{#each [0, 1, 2, 3, 4, 5, 6] as step (step)}
				<rect x="170" y={88 + step * 40} width={220 - step * 14} height="12" fill="#d4b578" />
			{/each}
		{/if}
	</svg>
{/snippet}

<div class="vc-shell" {@attach calizaChoreography}>
	<header class="vc-header">
		<div class="vc-brand">
			<span class="vc-mono" aria-hidden="true">VC</span>
			<div>
				<span class="vc-name">VILLA CALIZA</span>
				<span class="vc-loc">MENORCA · MARÈS LIMESTONE &amp; BRASS</span>
			</div>
		</div>

		<nav class="vc-nav" aria-label="Courtyard sections">
			<button type="button" class="vc-tab" onclick={() => jumpTo('sec-hero')}>01 LOGGIA</button>
			<button type="button" class="vc-tab" onclick={() => jumpTo('sec-apertures')}>02 PARALLAX</button>
			<button type="button" class="vc-tab active" onclick={() => jumpTo('sec-curtain')}>03 CURTAIN</button>
		</nav>
	</header>

	<!-- ACT I: First Fold -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<p class="vc-kicker">BALEARIC COURTYARD RESIDENCE · 39.95°N 4.11°E</p>
				<h1 class="vc-h1">
					<span class="clip-line"><span class="vc-line">RECESSED IN</span></span>
					<span class="clip-line"><span class="vc-line brass-it">LIMESTONE &amp; BRASS</span></span>
				</h1>
				<p class="vc-lead">
					A monolithic Menorcan courtyard where deep inner-frame parallax apertures track Mediterranean
					light across marès stone colonnades and folded marine-brass stairs.
				</p>

				<div class="hero-actions">
					<button type="button" class="brass-btn" onclick={() => jumpTo('sec-apertures')}>
						EXPLORE INNER PARALLAX ↓
					</button>
					<span class="curtain-stat">CURTAIN WIPE {curtainPct}%</span>
				</div>
			</div>

			<div class="hero-aperture aperture-window">
				<div class="hero-sun-sweep" aria-hidden="true"></div>
				<div class="inner-parallax-plate">
					{@render courtyardSvg('colonnade')}
				</div>
				<span class="aperture-badge">SOUTH LOGGIA · INNER PARALLAX</span>
			</div>
		</div>
	</section>

	<!-- ACT II: Inner-Frame Parallax Apertures -->
	<section id="sec-apertures" class="sec-apertures">
		<div class="ap-wrap">
			<p class="vc-kicker">ACT II · SCRUBBED INNER-FRAME PARALLAX</p>
			<h2 class="vc-h2">Three Architectural <span class="brass-it">Light Apertures</span></h2>

			<div class="ap-grid">
				{#each APERTURES as ap (ap.id)}
					<article class="ap-card">
						<div class="aperture-window">
							<div class="inner-parallax-plate">
								{@render courtyardSvg(ap.motif)}
							</div>
							<span class="aperture-badge">{ap.code}</span>
						</div>
						<div class="ap-body">
							<span class="ap-orient">{ap.orientation}</span>
							<h3>{ap.title}</h3>
							<p>{ap.note}</p>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- ACT III: Pinned Vertical Scroll-Curtain Transition -->
	<section id="sec-curtain" class="sec-curtain">
		<div class="curtain-wrap">
			<div class="curtain-stage">
				<!-- Base Exterior Layer -->
				<div class="curtain-base-layer">
					{@render courtyardSvg('colonnade')}
					<div class="curtain-caption">
						<span class="vc-kicker">EXTERIOR COLONNADE · 34°C</span>
						<h3>Dry Marès Stone &amp; Deep Shade</h3>
					</div>
				</div>

				<!-- Vertical Rising Scroll-Curtain Layer -->
				<div class="curtain-wipe-layer">
					{@render courtyardSvg('pool')}
					<div class="curtain-caption brass-border">
						<span class="vc-kicker">INTERIOR REFLECTING COURT · 22°C</span>
						<h3>Still Basalt Water &amp; Brushed Brass Soffit</h3>
					</div>
				</div>
			</div>
		</div>
	</section>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		background: oklch(0.14 0.008 78);
		color: oklch(0.91 0.012 82);
	}

	.vc-shell {
		--bg: oklch(0.14 0.008 78);
		--elev: oklch(0.2 0.01 80);
		--sand: oklch(0.91 0.012 82);
		--muted: oklch(0.65 0.012 80);
		--brass: oklch(0.76 0.11 80);
		--rule: oklch(0.76 0.11 80 / 0.28);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
		color: var(--sand);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.vc-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: var(--bg);
		border-bottom: 1px solid var(--rule);
	}

	.vc-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.vc-mono {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1px solid var(--brass);
		color: var(--brass);
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 600;
	}

	.vc-name {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.02rem;
		font-weight: 600;
		letter-spacing: 0.18em;
	}

	.vc-loc {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.vc-nav {
		display: flex;
		gap: 0.35rem;
	}

	.vc-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--rule);
		background: var(--elev);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.vc-tab.active {
		background: var(--brass);
		color: oklch(0.12 0.008 78);
		border-color: var(--brass);
		font-weight: 700;
	}

	/* Act I Hero */
	.sec-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--rule);
	}

	.hero-grid {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.vc-kicker {
		margin: 0 0 0.6rem;
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.15em;
		color: var(--brass);
	}

	.vc-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2.5rem, 10vw, 5.1rem);
		line-height: 0.94;
	}

	.clip-line {
		display: block;
		overflow: hidden;
		padding-bottom: 0.08em;
	}

	.vc-line {
		display: inline-block;
	}

	.brass-it {
		font-style: italic;
		color: var(--brass);
	}

	.vc-lead {
		margin: 1rem 0 0;
		max-width: 46ch;
		font-size: 0.95rem;
		line-height: 1.62;
		color: oklch(0.76 0.012 80);
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.brass-btn {
		min-height: 46px;
		padding: 0.72rem 1.35rem;
		border: 1px solid var(--brass);
		background: var(--brass);
		color: oklch(0.12 0.008 78);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.curtain-stat {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.aperture-window {
		position: relative;
		overflow: hidden;
		aspect-ratio: 4 / 3;
		border: 1px solid var(--rule);
		background: var(--elev);
	}

	.hero-sun-sweep {
		position: absolute;
		inset: -10%;
		background: linear-gradient(120deg, transparent 35%, oklch(0.84 0.11 80 / 0.14) 50%, transparent 65%);
		z-index: 2;
		pointer-events: none;
	}

	.inner-parallax-plate {
		position: absolute;
		top: -18%;
		left: 0;
		right: 0;
		height: 136%;
		will-change: transform;
	}

	.vc-svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.aperture-badge {
		position: absolute;
		left: 0.75rem;
		bottom: 0.75rem;
		z-index: 3;
		padding: 0.3rem 0.6rem;
		background: oklch(0.12 0.008 78 / 0.88);
		border: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		color: var(--brass);
	}

	/* Act II Apertures */
	.sec-apertures {
		padding: 3.5rem 1rem 4rem;
		border-bottom: 1px solid var(--rule);
	}

	.ap-wrap {
		max-width: 1340px;
		margin: 0 auto;
	}

	.vc-h2 {
		margin: 0 0 1.75rem;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(2rem, 5vw, 3.3rem);
		font-weight: 500;
	}

	.ap-grid {
		display: grid;
		gap: 1.5rem;
	}

	.ap-card {
		background: var(--elev);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.ap-body {
		padding: 1.15rem;
	}

	.ap-orient {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		color: var(--brass);
	}

	.ap-body h3 {
		margin: 0.35rem 0 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.55rem;
		font-weight: 500;
	}

	.ap-body p {
		margin: 0.5rem 0 0;
		font-size: 0.88rem;
		line-height: 1.55;
		color: var(--muted);
	}

	/* Act III Scroll Curtain */
	.sec-curtain {
		padding: 3.5rem 1rem 5rem;
	}

	.curtain-wrap {
		width: 100%;
		max-width: 1340px;
		margin: 0 auto;
	}

	.curtain-stage {
		position: relative;
		aspect-ratio: 16 / 9;
		min-height: 300px;
		border: 1px solid var(--rule);
		overflow: hidden;
	}

	.curtain-base-layer,
	.curtain-wipe-layer {
		position: absolute;
		inset: 0;
	}

	.curtain-caption {
		position: absolute;
		left: 1rem;
		bottom: 1rem;
		padding: 0.9rem 1.15rem;
		background: oklch(0.12 0.008 78 / 0.92);
		border: 1px solid var(--rule);
	}

	.curtain-caption.brass-border {
		border-color: var(--brass);
	}

	.curtain-caption h3 {
		margin: 0.2rem 0 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(1.3rem, 3.5vw, 2rem);
		font-weight: 500;
	}

	@media (min-width: 768px) {
		.vc-header {
			padding: 0.85rem 2.25rem;
		}

		.vc-loc {
			display: block;
		}

		.sec-hero {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-grid {
			grid-template-columns: 1fr 1.04fr;
			gap: 3.25rem;
		}

		.ap-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.sec-curtain {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.curtain-stage {
			max-height: 70dvh;
			width: 100%;
		}
	}
</style>
