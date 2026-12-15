<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface HerbariumCard {
		id: string;
		num: string;
		latin: string;
		common: string;
		harvest: string;
		hue: number;
		xPct: number;
		yPct: number;
		rot: number;
	}

	const TRAIL_CARDS: HerbariumCard[] = [
		{ id: 'hb-1', num: '01', latin: 'Aloysia citrodora', common: 'Lemon Verbena', harvest: 'JUNE · 06:00', hue: 132, xPct: 4, yPct: 8, rot: -4 },
		{ id: 'hb-2', num: '02', latin: 'Lavandula angustifolia', common: 'Highland Lavender', harvest: 'JULY · 07:30', hue: 280, xPct: 24, yPct: 26, rot: 3 },
		{ id: 'hb-3', num: '03', latin: 'Helichrysum italicum', common: 'Corsican Immortelle', harvest: 'AUG · 09:00', hue: 82, xPct: 44, yPct: 10, rot: -2 },
		{ id: 'hb-4', num: '04', latin: 'Ficus carica', common: 'Bordeaux Fig Leaf', harvest: 'SEPT · 16:00', hue: 145, xPct: 62, yPct: 30, rot: 4 },
		{ id: 'hb-5', num: '05', latin: 'Cistus ladanifer', common: 'Amber Rockrose', harvest: 'OCT · 18:15', hue: 46, xPct: 76, yPct: 12, rot: -3 }
	];

	let scrollProg = $state<number>(0);
	let trailCount = $state<number>(1);
	let lenisRef = $state<Lenis | null>(null);

	// Continuous OKLCH hue interpolation across scroll (138deg sage -> 84deg sunlit nectar -> 48deg warm amber)
	const bgHueA = $derived(Math.round(138 - scrollProg * 86));
	const bgHueB = $derived(Math.round(108 - scrollProg * 62));

	function jumpTo(id: string) {
		if (id === 'sec-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) lenisRef.scrollTo(el, { offset: 0, duration: 1.1 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const soleneChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				trailCount = TRAIL_CARDS.length;
				gsap.set(root.querySelectorAll('.sol-line, .hero-bot-card, .trail-card'), { opacity: 1, y: 0, scale: 1 });
				return;
			}

			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.sol-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.06)
				.fromTo('.hero-bot-card', { y: 20, opacity: 0.25 }, { y: 0, opacity: 1, duration: 1.05 }, 0.16);

			// Ambient botanical halo pulse on first fold
			gsap.to('.solar-halo', {
				scale: 1.12,
				duration: 4.5,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			// Global scroll-scrubbed gradient shift
			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					scrollProg = self.progress;
				}
			});

			// Desktop pinned scroll-triggered herbarium trail
			mm.add('(min-width: 768px)', () => {
				const cards = Array.from(root.querySelectorAll<HTMLElement>('.trail-card'));
				const trailTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.sec-trail',
						start: 'top top',
						end: '+=185%',
						pin: true,
						pinType: 'transform',
						scrub: 0.7,
						anticipatePin: 1,
						onUpdate: (self) => {
							trailCount = Math.max(1, Math.min(cards.length, Math.ceil(self.progress * cards.length)));
						}
					}
				});

				cards.forEach((card, idx) => {
					trailTl.fromTo(
						card,
						{ opacity: 0, y: 54, scale: 0.86 },
						{ opacity: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.5 },
						idx * 0.28
					);
				});
			});
		}, root);

		if (!reducedMotion) {
			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.075,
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
				{ order: -1, label: 'lenis-solene' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-solene' }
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

<div
	class="sol-shell"
	style={`background: linear-gradient(155deg, oklch(0.935 0.032 ${bgHueA}) 0%, oklch(0.95 0.026 ${bgHueB}) 100%);`}
	{@attach soleneChoreography}
>
	<header class="sol-header">
		<div class="sol-brand">
			<span class="sol-seal" aria-hidden="true">AS</span>
			<div>
				<span class="sol-name">ATELIER SOLÈNE</span>
				<span class="sol-sub">BORDEAUX · BIODYNAMIC HERBARIUM</span>
			</div>
		</div>

		<nav class="sol-nav" aria-label="Herbarium sections">
			<button type="button" class="sol-tab" onclick={() => jumpTo('sec-hero')}>01 GARDEN</button>
			<button type="button" class="sol-tab active" onclick={() => jumpTo('sec-trail')}>02 TRAIL</button>
		</nav>
	</header>

	<!-- ACT I: First Fold -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<p class="sol-kicker">HARVEST FOLIO XXVI · OKLCH SOLAR SHIFT</p>
				<h1 class="sol-h1">
					<span class="clip-b"><span class="sol-line">Botanical</span></span>
					<span class="clip-b"><span class="sol-line bot-it">Harvest Trail</span></span>
				</h1>
				<p class="sol-lead">
					As you scroll from June verbena to October rockrose, the entire OKLCH greenhouse surface
					warms across the seasonal solar arc while pressed herbarium plates cascade into view.
				</p>

				<div class="hero-actions">
					<button type="button" class="sol-cta" onclick={() => jumpTo('sec-trail')}>
						TRACE 05 SPECIMENS ↓
					</button>
					<span class="hue-badge">SURFACE HUE {bgHueA}° OKLCH</span>
				</div>
			</div>

			<div class="hero-bot-card">
				<div class="solar-halo" aria-hidden="true"></div>
				<div class="card-bar">
					<span>HERBARIUM PLATE · NO. 00</span>
					<span>BORDEAUX</span>
				</div>
				<div class="card-svg-wrap">
					<svg class="bot-svg" viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
						<rect width="480" height="320" fill="#f7f4ec" />
						<circle cx="240" cy="160" r="118" fill={`oklch(0.84 0.08 ${bgHueA})`} opacity="0.48" />
						<path d="M240 284 Q236 175 244 46" fill="none" stroke="#2c4737" stroke-width="2" />
						<path d="M240 206 Q160 174 146 112 Q212 126 240 182" fill="#6b9473" fill-opacity="0.48" stroke="#2c4737" stroke-width="1.2" />
						<path d="M242 158 Q322 128 340 76 Q278 90 242 138" fill="#8bb08d" fill-opacity="0.48" stroke="#2c4737" stroke-width="1.2" />
					</svg>
				</div>
				<div class="card-bar bot-bar">
					<span>SOLAR CHROMA · {Math.round(scrollProg * 100)}% SHIFT</span>
					<span>44.83°N</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned Scroll Specimen Trail -->
	<section id="sec-trail" class="sec-trail">
		<div class="trail-wrap">
			<div class="trail-head">
				<div>
					<p class="sol-kicker">ACT II · SCROLL-TRIGGERED HERBARIUM TRAIL</p>
					<h2 class="sol-h2">Five Pressed <span class="bot-it">Seasonal Plates</span></h2>
				</div>
				<span class="hue-badge">SPECIMENS 0{trailCount} / 05</span>
			</div>

			<div class="trail-canvas">
				{#each TRAIL_CARDS as card (card.id)}
					<article
						class="trail-card"
						style={`--tx: ${card.xPct}%; --ty: ${card.yPct}%; --rot: ${card.rot}deg;`}
					>
						<div class="trail-swatch" style={`background: oklch(0.84 0.075 ${card.hue})`}>
							<span>{card.num}</span>
						</div>
						<div class="trail-body">
							<span class="trail-harv">{card.harvest}</span>
							<h3>{card.common}</h3>
							<em>{card.latin}</em>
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
		background: oklch(0.94 0.028 130);
		color: oklch(0.22 0.04 148);
	}

	.sol-shell {
		--ink: oklch(0.22 0.04 148);
		--muted: oklch(0.42 0.032 135);
		--glass: oklch(0.985 0.012 95 / 0.8);
		--rule: oklch(0.28 0.04 145 / 0.16);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.sol-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.97 0.014 105 / 0.94);
		border-bottom: 1px solid var(--rule);
	}

	.sol-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.sol-seal {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		border: 1px solid var(--ink);
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 600;
	}

	.sol-name {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.sol-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.sol-nav {
		display: flex;
		gap: 0.35rem;
	}

	.sol-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.75rem;
		border-radius: 999px;
		border: 1px solid var(--rule);
		background: var(--glass);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.sol-tab.active {
		background: var(--ink);
		color: oklch(0.98 0.01 95);
		border-color: var(--ink);
	}

	/* Act I Hero */
	.sec-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--rule);
	}

	.hero-grid {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.sol-kicker {
		margin: 0 0 0.6rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.15em;
		color: oklch(0.45 0.09 145);
	}

	.sol-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.6rem, 10vw, 5.2rem);
		line-height: 0.96;
	}

	.clip-b {
		display: block;
		overflow: hidden;
		padding-bottom: 0.12em;
	}

	.sol-line {
		display: inline-block;
	}

	.bot-it {
		font-style: italic;
		color: oklch(0.45 0.1 44);
	}

	.sol-lead {
		margin: 1rem 0 0;
		max-width: 45ch;
		font-size: 0.96rem;
		line-height: 1.64;
		color: var(--muted);
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.sol-cta {
		min-height: 46px;
		padding: 0.72rem 1.4rem;
		border-radius: 999px;
		border: 1px solid var(--ink);
		background: var(--ink);
		color: oklch(0.98 0.01 95);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.hue-badge {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}

	.hero-bot-card {
		position: relative;
		overflow: hidden;
		border-radius: 22px;
		background: var(--glass);
		border: 1px solid oklch(1 0 0 / 0.75);
		box-shadow: 0 24px 55px oklch(0.32 0.04 120 / 0.12);
	}

	.solar-halo {
		position: absolute;
		inset: -15%;
		background: radial-gradient(circle at 60% 30%, oklch(0.95 0.06 90 / 0.35), transparent 60%);
		pointer-events: none;
		z-index: 2;
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.6rem 1rem;
		border-bottom: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bot-bar {
		border-bottom: none;
		border-top: 1px solid var(--rule);
	}

	.card-svg-wrap {
		padding: 0.7rem;
	}

	.bot-svg {
		width: 100%;
		height: auto;
		display: block;
		border-radius: 14px;
	}

	/* Act II Trail */
	.sec-trail {
		padding: 3.5rem 1rem 5rem;
	}

	.trail-wrap {
		width: 100%;
		max-width: 1320px;
		margin: 0 auto;
	}

	.trail-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.sol-h2 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(1.9rem, 5vw, 3.1rem);
		font-weight: 500;
	}

	.trail-canvas {
		display: grid;
		gap: 1rem;
	}

	.trail-card {
		background: var(--glass);
		border: 1px solid oklch(1 0 0 / 0.8);
		border-radius: 18px;
		overflow: hidden;
		box-shadow: 0 18px 40px oklch(0.32 0.04 120 / 0.12);
		will-change: transform, opacity;
	}

	.trail-swatch {
		height: 110px;
		padding: 0.75rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.trail-body {
		padding: 1rem;
	}

	.trail-harv {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.trail-body h3 {
		margin: 0.3rem 0 0.15rem;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.4rem;
		font-weight: 500;
	}

	.trail-body em {
		font-size: 0.82rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.sol-header {
			padding: 0.85rem 2.25rem;
		}

		.sol-sub {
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

		.sec-trail {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.trail-canvas {
			position: relative;
			height: 460px;
			display: block;
		}

		.trail-card {
			position: absolute;
			left: var(--tx);
			top: var(--ty);
			width: 250px;
			transform: rotate(var(--rot));
		}
	}
</style>
