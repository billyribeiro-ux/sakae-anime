<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface FolioLeaf {
		id: string;
		pageNum: string;
		frontTitle: string;
		frontSub: string;
		frontBody: string;
		backTitle: string;
		backNote: string;
		stone: string;
	}

	const LEAVES: FolioLeaf[] = [
		{
			id: 'leaf-1',
			pageNum: 'FOLIO I · P. 01–02',
			frontTitle: 'Quarry Vein & Cleavage',
			frontSub: 'PIETRA SERENA · FIESOLE',
			frontBody:
				'Extracted from subterranean Florentine benches where fine quartz grains yield crisp shadow lines under raking studio light.',
			backTitle: 'Plate I — Elevation Study',
			backNote: 'Scale 1:20 · Hand-inked mineral elevation on 300gsm Fabriano cotton.',
			stone: 'FIESOLE SANDSTONE'
		},
		{
			id: 'leaf-2',
			pageNum: 'FOLIO II · P. 03–04',
			frontTitle: 'The Fluted Pilaster',
			frontSub: 'WHITE CARRARA · STATUARIO',
			frontBody:
				'Twelve concave flutes carved by hand-chisel soften midday glare into a continuous alabaster gradient.',
			backTitle: 'Plate II — Section Cut',
			backNote: 'Chisel pitch 4.5 mm · Acoustic absorption calibrated for cloister vaults.',
			stone: 'CARRARA STATUARIO'
		},
		{
			id: 'leaf-3',
			pageNum: 'FOLIO III · P. 05–06',
			frontTitle: 'Meridian Oculus',
			frontSub: 'VOLTERRA ALABASTER · TRANSLUCENT',
			frontBody:
				'Thinly milled 18mm alabaster panes transmit warm honey daylight without casting harsh geometric edges.',
			backTitle: 'Plate III — Zenithal Ratio',
			backNote: 'Aperture 1:3.4 · 4100K natural illumination study.',
			stone: 'VOLTERRA ALABASTER'
		}
	];

	let activeLeaf = $state<number>(0);
	let flipProgress = $state<number>(0);
	let heroFlipped = $state<boolean>(false);
	let lenisRef = $state<Lenis | null>(null);

	function jumpTo(id: string) {
		if (id === 'sec-cover') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) lenisRef.scrollTo(el, { offset: 0, duration: 1.1 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const flipBookChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.ap-line, .hero-flip-stage'), { opacity: 1, y: 0, scale: 1 });
				return;
			}

			// First-fold serene entrance
			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.ap-kicker', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.06)
				.fromTo('.ap-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.12)
				.fromTo('.hero-flip-stage', { y: 20, opacity: 0.25 }, { y: 0, opacity: 1, duration: 1.05 }, 0.18);

			// Subtle living 3D sway on first-fold monograph card
			gsap.to('.hero-card-3d', {
				rotateY: 8,
				duration: 3.8,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			// Desktop pinned 3D scroll-scrubbed flip-book
			mm.add('(min-width: 768px)', () => {
				const leaves = Array.from(root.querySelectorAll<HTMLElement>('.book-leaf'));
				if (leaves.length > 0) {
					const bookTl = gsap.timeline({
						scrollTrigger: {
							trigger: '.sec-flipbook',
							start: 'top top',
							end: () => `+=${leaves.length * 640}`,
							pin: true,
							pinType: 'transform',
							scrub: 0.7,
							anticipatePin: 1,
							onUpdate: (self) => {
								flipProgress = self.progress;
								activeLeaf = Math.min(leaves.length - 1, Math.floor(self.progress * leaves.length));
							}
						}
					});

					leaves.forEach((leaf, idx) => {
						bookTl.to(
							leaf,
							{
								rotateY: -178,
								ease: 'power2.inOut',
								duration: 1
							},
							idx
						);
					});
				}
			});
		}, root);

		if (!reducedMotion) {
			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.08,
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
				{ order: -1, label: 'lenis-ateneo' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-ateneo' }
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

<div class="ap-shell" {@attach flipBookChoreography}>
	<header class="ap-header">
		<div class="ap-brand">
			<span class="ap-title">ATENEO PIETRA</span>
			<span class="ap-city">FIRENZE · SCULPTURAL MONOGRAPH</span>
		</div>

		<nav class="ap-nav" aria-label="Folio navigation">
			<button type="button" class="ap-tab" onclick={() => jumpTo('sec-cover')}>01 COVER</button>
			<button type="button" class="ap-tab active" onclick={() => jumpTo('sec-flipbook')}>02 3D FOLIO</button>
		</nav>
	</header>

	<!-- ACT I: First-Fold Monograph Cover + Interactive 3D Card Flip -->
	<section id="sec-cover" class="sec-cover">
		<div class="cover-grid">
			<div class="cover-copy">
				<p class="ap-kicker">EDITION IV · LETTERPRESS ON 300GSM COTTON RAG</p>
				<h1 class="ap-h1">
					<span class="clip-r"><span class="ap-line">Stone Bound</span></span>
					<span class="clip-r"><span class="ap-line siena-italic">in 3D Folio</span></span>
				</h1>
				<p class="ap-lead">
					A sculptural Florentine monograph whose letterpress alabaster leaves turn smoothly in
					three-dimensional perspective as you scroll through quarry elevations and stone sections.
				</p>

				<div class="cover-actions">
					<button type="button" class="umber-cta" onclick={() => jumpTo('sec-flipbook')}>
						OPEN 3D FLIP-BOOK ↓
					</button>
					<button type="button" class="outline-cta" onclick={() => (heroFlipped = !heroFlipped)}>
						{heroFlipped ? 'VIEW FRONT PLATE ↻' : 'FLIP SPECIMEN CARD ↻'}
					</button>
				</div>
			</div>

			<!-- 3D Flip Specimen Card -->
			<div class="hero-flip-stage">
				<div class="hero-card-3d" class:is-flipped={heroFlipped}>
					<div class="card-face card-front">
						<div class="face-bar">
							<span>SPECIMEN PLATE · 00</span>
							<span>FIRENZE</span>
						</div>
						<div class="face-art">
							<svg class="stone-svg" viewBox="0 0 460 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
								<rect width="460" height="320" fill="#efe8dd" />
								<path d="M120 320 L120 140 A110 110 0 0 1 340 140 L340 320 Z" fill="#dfd3c3" stroke="#b39e88" />
								<rect x="194" y="88" width="72" height="200" fill="#faf6f0" stroke="#bba894" />
								<line x1="230" y1="88" x2="230" y2="288" stroke="#cbbba8" />
							</svg>
						</div>
						<div class="face-bar bot-bar">
							<span>PIETRA SERENA · VOLTERRA</span>
							<span>CLICK TO FLIP</span>
						</div>
					</div>

					<div class="card-face card-back">
						<span class="ap-kicker">COLOPHON · REVERSE SPEC</span>
						<h3>Hand-Set Bembo &amp; Alabaster Relief</h3>
						<p>
							Printed in Florence on an original 1962 cylinder press. Numbered edition of 300 copies
							bound in unbleached linen over bevelled board.
						</p>
						<div class="back-specs">
							<span>PAPER: 300GSM FABRIANO</span>
							<span>PLATES: 03 RELIEF STUDIES</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned 3D Perspective Scroll-Scrubbed Flip-Book -->
	<section id="sec-flipbook" class="sec-flipbook">
		<div class="flipbook-wrap">
			<div class="flipbook-header">
				<div>
					<p class="ap-kicker">ACT II · 3D PERSPECTIVE SCROLL FLIP-BOOK</p>
					<h2 class="ap-h2">Leaf 0{activeLeaf + 1} / 03 · <span class="siena-italic">{LEAVES[activeLeaf]?.stone}</span></h2>
				</div>
				<span class="turn-badge">TURN {Math.round(flipProgress * 100)}%</span>
			</div>

			<div class="book-arena">
				<!-- Left Static Open Page (Inside Cover) -->
				<div class="book-left-base">
					<span class="ap-kicker">ATENEO PIETRA · ARCHIVE</span>
					<h3>Sculptural Notes</h3>
					<p>
						Scroll smoothly to turn each alabaster leaf across the stitched spine. Every recto
						carries the architectural monograph; every verso reveals the technical stone provenance.
					</p>
					<div class="spine-index">FOLIO 0{activeLeaf + 1} ACTIVE</div>
				</div>

				<!-- Right Turning 3D Leaves Stack -->
				<div class="book-right-stack">
					{#each LEAVES as leaf, idx (leaf.id)}
						<article class="book-leaf" style={`z-index: ${LEAVES.length - idx}`}>
							<div class="leaf-face leaf-front">
								<span class="leaf-num">{leaf.pageNum}</span>
								<h3>{leaf.frontTitle}</h3>
								<span class="leaf-sub">{leaf.frontSub}</span>
								<p>{leaf.frontBody}</p>
								<div class="leaf-rule">TURN PAGE →</div>
							</div>

							<div class="leaf-face leaf-back">
								<span class="leaf-num">VERSO · {leaf.stone}</span>
								<h3>{leaf.backTitle}</h3>
								<p>{leaf.backNote}</p>
								<div class="leaf-rule">ARCHIVAL PLATE</div>
							</div>
						</article>
					{/each}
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
		background: oklch(0.945 0.015 78);
		color: oklch(0.22 0.02 58);
	}

	.ap-shell {
		--alabaster: oklch(0.945 0.015 78);
		--card: oklch(0.975 0.011 80);
		--umber: oklch(0.22 0.02 58);
		--muted: oklch(0.46 0.02 62);
		--siena: oklch(0.56 0.095 50);
		--rule: oklch(0.28 0.02 60 / 0.16);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--alabaster);
		color: var(--umber);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.ap-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: var(--alabaster);
		border-bottom: 1px solid var(--rule);
	}

	.ap-title {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.18em;
	}

	.ap-city {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.ap-nav {
		display: flex;
		gap: 0.35rem;
	}

	.ap-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.75rem;
		border: 1px solid var(--rule);
		background: var(--card);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.ap-tab.active {
		background: var(--umber);
		color: var(--card);
		border-color: var(--umber);
	}

	/* Act I Cover */
	.sec-cover {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--rule);
	}

	.cover-grid {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
		align-items: center;
	}

	.ap-kicker {
		margin: 0 0 0.6rem;
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.15em;
		color: var(--siena);
	}

	.ap-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.6rem, 10vw, 5.2rem);
		line-height: 0.94;
	}

	.clip-r {
		display: block;
		overflow: hidden;
		padding-bottom: 0.12em;
	}

	.ap-line {
		display: inline-block;
	}

	.siena-italic {
		font-style: italic;
		color: var(--siena);
	}

	.ap-lead {
		margin: 1rem 0 0;
		max-width: 45ch;
		font-size: 0.96rem;
		line-height: 1.64;
		color: var(--muted);
	}

	.cover-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.umber-cta,
	.outline-cta {
		min-height: 46px;
		padding: 0.72rem 1.3rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.umber-cta {
		border: 1px solid var(--umber);
		background: var(--umber);
		color: var(--card);
	}

	.outline-cta {
		border: 1px solid var(--rule);
		background: var(--card);
		color: var(--umber);
	}

	/* 3D Card Flip */
	.hero-flip-stage {
		perspective: 1200px;
	}

	.hero-card-3d {
		position: relative;
		width: 100%;
		min-height: 360px;
		transform-style: preserve-3d;
		transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.hero-card-3d.is-flipped {
		transform: rotateY(180deg) !important;
	}

	.card-face {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		background: var(--card);
		border: 1px solid var(--rule);
		box-shadow: 0 24px 55px oklch(0.32 0.02 60 / 0.12);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.card-back {
		transform: rotateY(180deg);
		padding: 1.75rem;
		justify-content: center;
		gap: 0.85rem;
	}

	.card-back h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.8rem;
		font-weight: 500;
	}

	.card-back p {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.back-specs {
		margin-top: 0.5rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		color: var(--siena);
	}

	.face-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.6rem 0.9rem;
		border-bottom: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bot-bar {
		border-bottom: none;
		border-top: 1px solid var(--rule);
	}

	.face-art {
		flex: 1;
		padding: 0.65rem;
		overflow: hidden;
	}

	.stone-svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	/* Act II Flip-Book */
	.sec-flipbook {
		padding: 3.5rem 1rem 5rem;
	}

	.flipbook-wrap {
		width: 100%;
		max-width: 1240px;
		margin: 0 auto;
	}

	.flipbook-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.ap-h2 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(1.9rem, 5vw, 3.1rem);
		font-weight: 500;
	}

	.turn-badge {
		padding: 0.4rem 0.75rem;
		border: 1px solid var(--rule);
		background: var(--card);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		font-variant-numeric: tabular-nums;
	}

	.book-arena {
		display: grid;
		gap: 1.25rem;
	}

	.book-left-base {
		padding: 1.75rem;
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.book-left-base h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.9rem;
		font-weight: 500;
	}

	.book-left-base p {
		margin: 0;
		font-size: 0.94rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.spine-index {
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--siena);
	}

	.book-right-stack {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.book-leaf {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 1.5rem;
	}

	.leaf-back {
		display: none;
	}

	.leaf-num {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--siena);
	}

	.leaf-face h3 {
		margin: 0.5rem 0 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.75rem;
		font-weight: 500;
	}

	.leaf-sub {
		display: block;
		margin-top: 0.25rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.leaf-face p {
		margin: 0.9rem 0 0;
		font-size: 0.92rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.leaf-rule {
		margin-top: 1.25rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--umber);
	}

	@media (min-width: 768px) {
		.ap-header {
			padding: 0.85rem 2.25rem;
		}

		.ap-city {
			display: block;
		}

		.sec-cover {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.cover-grid {
			grid-template-columns: 1fr 1.04fr;
			gap: 3.25rem;
		}

		.hero-card-3d {
			min-height: 410px;
		}

		.sec-flipbook {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.book-arena {
			grid-template-columns: 1fr 1fr;
			gap: 0;
			perspective: 1800px;
			min-height: 480px;
			box-shadow: 0 32px 70px oklch(0.3 0.02 60 / 0.14);
		}

		.book-left-base {
			border-right: 2px solid oklch(0.32 0.02 60 / 0.25);
		}

		.book-right-stack {
			position: relative;
			transform-style: preserve-3d;
		}

		.book-leaf {
			position: absolute;
			inset: 0;
			padding: 0;
			border: none;
			background: transparent;
			transform-origin: left center;
			transform-style: preserve-3d;
			will-change: transform;
		}

		.leaf-face {
			position: absolute;
			inset: 0;
			padding: 2rem;
			backface-visibility: hidden;
			background: var(--card);
			border: 1px solid var(--rule);
			display: flex;
			flex-direction: column;
			justify-content: space-between;
		}

		.leaf-back {
			display: flex;
			transform: rotateY(180deg);
			background: oklch(0.955 0.014 78);
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.umber-cta:hover {
			background: var(--siena);
			border-color: var(--siena);
		}

		.outline-cta:hover,
		.ap-tab:hover {
			border-color: var(--umber);
		}
	}
</style>
