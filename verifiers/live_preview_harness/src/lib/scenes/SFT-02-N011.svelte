<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface RestorationReel {
		id: string;
		code: string;
		title: string;
		year: string;
		gauge: string;
		focusMm: string;
		notes: string;
	}

	const REELS: RestorationReel[] = [
		{
			id: 'r-01',
			code: 'MP-65A',
			title: 'La Gare de Minuit',
			year: '1961',
			gauge: '65MM 5-PERF · NITRATE SCAN',
			focusMm: '50mm f/1.2',
			notes: 'Optical wet-gate stabilization across 142,000 silver-halide frames.'
		},
		{
			id: 'r-02',
			code: 'MP-65B',
			title: 'Nocturne sur la Seine',
			year: '1966',
			gauge: '35MM ANAMORPHIC · DOUBLE-X',
			focusMm: '75mm f/1.4',
			notes: 'Hand-graded selenium shadow density preserving original arc-lamp halation.'
		},
		{
			id: 'r-03',
			code: 'MP-65C',
			title: 'L’Ombre du Pont',
			year: '1972',
			gauge: '65MM WIDE · SILVER RETENTION',
			focusMm: '35mm f/2.0',
			notes: 'Tilt-shift optical plane calibrated to recover rain-streaked architectural depth.'
		}
	];

	let curtainPct = $state<number>(0);
	let focusPlanePx = $state<number>(12);
	let activeAct = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const fStopReadout = $derived((1.2 + (curtainPct / 100) * 6.8).toFixed(1));
	const sharpLabel = $derived(focusPlanePx <= 1.2 ? 'CRITICAL FOCUS LOCK' : `DEFOCUS ${focusPlanePx.toFixed(1)} PX`);

	function jumpTo(id: string, idx: number) {
		activeAct = idx;
		if (id === 'act-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		const offset = id === 'act-curtain' && window.innerWidth >= 768 ? Math.round(window.innerHeight * 0.72) : 0;
		if (lenisRef) lenisRef.scrollTo(el, { offset, duration: 1.1 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const noirCurtainChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				curtainPct = 100;
				focusPlanePx = 0;
				gsap.set(root.querySelectorAll('.noir-line, .hero-gate-card'), { opacity: 1, y: 0, scale: 1 });
				return;
			}

			// First-fold optical entrance
			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.kicker-tag', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.05)
				.fromTo(
					'.noir-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
					0.12
				)
				.fromTo(
					'.hero-gate-card',
					{ scale: 0.94, opacity: 0.25 },
					{ scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out' },
					0.18
				);

			// Live rotating optical shutter reticle on first fold
			gsap.to('.focus-ring-svg', {
				rotation: 360,
				duration: 36,
				repeat: -1,
				ease: 'none',
				transformOrigin: '50% 50%'
			});

			// Desktop pinned split-curtain reveal + tilt-shift focus pull
			mm.add('(min-width: 768px)', () => {
				const curtainTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.act-curtain',
						start: 'top top',
						end: '+=155%',
						pin: true,
						pinType: 'transform',
						scrub: 0.65,
						anticipatePin: 1,
						onUpdate: (self) => {
							curtainPct = Math.round(self.progress * 100);
							focusPlanePx = Math.max(0, (1 - self.progress) * 12);
							if (self.progress > 0.05 && self.progress < 0.95) activeAct = 1;
						}
					}
				});

				curtainTl
					.to('.curtain-left', { xPercent: -102, ease: 'power2.inOut', duration: 0.72 }, 0)
					.to('.curtain-right', { xPercent: 102, ease: 'power2.inOut', duration: 0.72 }, 0)
					.fromTo(
						'.tilt-plate',
						{ scale: 1.12, filter: 'blur(10px) contrast(0.85)' },
						{ scale: 1, filter: 'blur(0px) contrast(1.08)', ease: 'power2.out', duration: 0.85 },
						0.12
					)
					.fromTo(
						'.curtain-dossier',
						{ y: 24, opacity: 0 },
						{ y: 0, opacity: 1, ease: 'power2.out', duration: 0.35 },
						0.62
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
				{ order: -1, label: 'lenis-pellicule' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-pellicule' }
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

<div class="pellicule-shell" {@attach noirCurtainChoreography}>
	<!-- Solid Opaque Sticky Masthead -->
	<header class="mp-header">
		<div class="mp-brand">
			<span class="mp-gauge" aria-hidden="true">65</span>
			<div>
				<span class="mp-name">MAISON PELLICULE</span>
				<span class="mp-sub">PARIS · 65MM OPTICAL RESTORATION LAB</span>
			</div>
		</div>

		<nav class="mp-nav" aria-label="Restoration acts">
			<button type="button" class="mp-tab" class:active={activeAct === 0} onclick={() => jumpTo('act-hero', 0)}>
				01 GATE
			</button>
			<button type="button" class="mp-tab" class:active={activeAct === 1} onclick={() => jumpTo('act-curtain', 1)}>
				02 SHUTTER
			</button>
			<button type="button" class="mp-tab" class:active={activeAct === 2} onclick={() => jumpTo('act-ledger', 2)}>
				03 REELS
			</button>
		</nav>
	</header>

	<!-- ACT I: First-Fold 65mm Optical Bench -->
	<section id="act-hero" class="act-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker-tag">WET-GATE TELECINE · 65MM 5-PERF ARCHIVE</span>
				<h1 class="mp-h1">
					<span class="clip-line"><span class="noir-line">SPLIT SHUTTER</span></span>
					<span class="clip-line"><span class="noir-line amber-italic">OPTICAL FOCUS</span></span>
				</h1>
				<p class="mp-lead">
					Maison Pellicule restores lost 65mm silver-halide negatives through precision split-curtain
					aperture gates and tilt-shift optical calibration, recovering shadow density grain by grain.
				</p>

				<div class="lens-strip">
					<div>
						<span class="lbl">APERTURE STOP</span>
						<span class="val amber-txt">f/{fStopReadout}</span>
					</div>
					<div>
						<span class="lbl">SHUTTER OPEN</span>
						<span class="val">{curtainPct}%</span>
					</div>
					<div>
						<span class="lbl">OPTICAL PLANE</span>
						<span class="val">{sharpLabel}</span>
					</div>
				</div>

				<div class="hero-actions">
					<button type="button" class="amber-cta" onclick={() => jumpTo('act-curtain', 1)}>
						PART SPLIT CURTAIN ↓
					</button>
					<button type="button" class="ghost-cta" onclick={() => jumpTo('act-ledger', 2)}>
						INSPECT REELS →
					</button>
				</div>
			</div>

			<div class="hero-gate-card">
				<div class="gate-bar">
					<span>OPTICAL BENCH · 65MM GATE</span>
					<span>TUNGSTEN 3200K</span>
				</div>
				<div class="gate-visual">
					<svg class="bench-svg" viewBox="0 0 540 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
						<defs>
							<radialGradient id="mp-arc" cx="50%" cy="50%" r="62%">
								<stop offset="0%" stop-color="#f0b865" stop-opacity="0.46" />
								<stop offset="52%" stop-color="#7c5628" stop-opacity="0.16" />
								<stop offset="100%" stop-color="#090807" stop-opacity="0" />
							</radialGradient>
						</defs>
						<rect width="540" height="360" fill="#0c0b0a" />
						<rect width="540" height="360" fill="url(#mp-arc)" />
						<!-- Architectural chiaroscuro colonnade shadows -->
						{#each [0, 1, 2, 3, 4, 5, 6] as col (col)}
							<rect x={42 + col * 72} y="24" width="22" height="312" fill="#070605" opacity={0.55 + (col % 2) * 0.2} />
						{/each}
						<!-- Split-shutter center calibration line -->
						<line x1="270" y1="18" x2="270" y2="342" stroke="#e9b464" stroke-opacity="0.65" stroke-dasharray="6 6" />
						<g class="focus-ring-svg">
							<circle cx="270" cy="180" r="108" fill="none" stroke="#f2dec0" stroke-opacity="0.32" stroke-dasharray="10 8" />
							<circle cx="270" cy="180" r="68" fill="none" stroke="#e9b464" stroke-opacity="0.62" stroke-width="1.4" />
						</g>
						<circle cx="270" cy="180" r="12" fill="#e9b464" fill-opacity="0.75" />
					</svg>
				</div>
				<div class="gate-bar bot-gate">
					<span>KODAK 5222 · WET-GATE SCAN</span>
					<span>24.00 FPS</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned Split-Curtain Reveal + Tilt-Shift Focus Pull -->
	<section id="act-curtain" class="act-curtain">
		<div class="curtain-stage">
			<!-- Underlying 65mm architectural plate emerging from tilt-shift blur -->
			<div class="tilt-plate">
				<svg class="plate-svg" viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
					<defs>
						<radialGradient id="night-tungsten" cx="50%" cy="38%" r="60%">
							<stop offset="0%" stop-color="#f2c074" stop-opacity="0.55" />
							<stop offset="48%" stop-color="#4e371b" stop-opacity="0.26" />
							<stop offset="100%" stop-color="#0a0908" stop-opacity="0.95" />
						</radialGradient>
					</defs>
					<rect width="1200" height="620" fill="#0b0a09" />
					<rect width="1200" height="620" fill="url(#night-tungsten)" />
					<!-- Grand nocturnal station vault ribs -->
					{#each [120, 260, 420, 600, 780, 940, 1080] as x (x)}
						<line x1={x} y1="0" x2={x} y2="620" stroke="#f2dec0" stroke-opacity="0.12" stroke-width="2" />
					{/each}
					<path d="M120 620 L120 260 A480 260 0 0 1 1080 260 L1080 620" fill="none" stroke="#e9b464" stroke-opacity="0.45" stroke-width="2" />
					<path d="M240 620 L240 280 A360 210 0 0 1 960 280 L960 620" fill="none" stroke="#f2dec0" stroke-opacity="0.28" stroke-width="1.5" />
					<!-- Perspective wet-platform light rails -->
					<line x1="600" y1="320" x2="80" y2="620" stroke="#e9b464" stroke-opacity="0.5" stroke-width="2" />
					<line x1="600" y1="320" x2="1120" y2="620" stroke="#e9b464" stroke-opacity="0.5" stroke-width="2" />
					<circle cx="600" cy="240" r="34" fill="#f3c57c" fill-opacity="0.5" />
				</svg>

				<div class="curtain-dossier">
					<span class="kicker-tag">PLATE 01 · LA GARE DE MINUIT (1961)</span>
					<h2>Critical Focus Locked at f/{fStopReadout}</h2>
					<p>
						Parting the twin iron-matte curtains pulls the 65mm optical plane from 12px tilt-shift
						defocus into razor-sharp silver-halide grain.
					</p>
				</div>
			</div>

			<!-- Split-Curtain Left & Right Shutters -->
			<div class="curtain-leaf curtain-left" aria-hidden="true">
				<span class="leaf-stamp">SHUTTER A · 65MM</span>
			</div>
			<div class="curtain-leaf curtain-right" aria-hidden="true">
				<span class="leaf-stamp">SHUTTER B · 24FPS</span>
			</div>
		</div>
	</section>

	<!-- ACT III: Restored Reel Ledger -->
	<section id="act-ledger" class="act-ledger">
		<div class="ledger-wrap">
			<div class="ledger-head">
				<span class="kicker-tag">ACT III · RESTORED NEGATIVE LEDGER</span>
				<h2>Current Laboratory Transfers</h2>
			</div>

			<div class="reel-cards">
				{#each REELS as reel (reel.id)}
					<article class="reel-card">
						<div class="reel-top">
							<span class="amber-txt">{reel.code}</span>
							<span>{reel.year}</span>
						</div>
						<h3>{reel.title}</h3>
						<p class="reel-notes">{reel.notes}</p>
						<div class="reel-meta">
							<span>{reel.gauge}</span>
							<span class="amber-txt">{reel.focusMm}</span>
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
		background: oklch(0.085 0.008 60);
		color: oklch(0.93 0.015 80);
	}

	.pellicule-shell {
		--bg: oklch(0.085 0.008 60);
		--elev: oklch(0.125 0.01 62);
		--ink: oklch(0.93 0.015 80);
		--muted: oklch(0.64 0.015 72);
		--amber: oklch(0.78 0.135 74);
		--rule: oklch(0.36 0.02 70 / 0.42);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.mp-header {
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

	.mp-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.mp-gauge {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1px solid var(--amber);
		color: var(--amber);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.76rem;
		font-weight: 700;
	}

	.mp-name {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.mp-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.mp-nav {
		display: flex;
		gap: 0.35rem;
	}

	.mp-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--rule);
		background: var(--elev);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		cursor: pointer;
	}

	.mp-tab.active {
		border-color: var(--amber);
		background: oklch(0.78 0.135 74 / 0.14);
		color: var(--amber);
	}

	/* Act I Hero */
	.act-hero {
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

	.kicker-tag {
		display: inline-block;
		margin-bottom: 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.15em;
		color: var(--amber);
	}

	.mp-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2.5rem, 10vw, 5.2rem);
		line-height: 0.94;
		letter-spacing: -0.02em;
	}

	.clip-line {
		display: block;
		overflow: hidden;
		padding-bottom: 0.08em;
	}

	.noir-line {
		display: inline-block;
	}

	.amber-italic {
		font-style: italic;
		color: var(--amber);
	}

	.amber-txt {
		color: var(--amber);
	}

	.mp-lead {
		margin: 1rem 0 0;
		max-width: 46ch;
		font-size: 0.95rem;
		line-height: 1.62;
		color: oklch(0.76 0.012 75);
	}

	.lens-strip {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.lbl {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.13em;
		color: var(--muted);
	}

	.val {
		display: block;
		margin-top: 0.18rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.76rem;
		font-variant-numeric: tabular-nums;
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.amber-cta,
	.ghost-cta {
		min-height: 46px;
		padding: 0.72rem 1.3rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.amber-cta {
		border: 1px solid var(--amber);
		background: var(--amber);
		color: oklch(0.08 0.008 60);
		font-weight: 700;
	}

	.ghost-cta {
		border: 1px solid var(--rule);
		background: transparent;
		color: var(--ink);
	}

	.hero-gate-card {
		border: 1px solid var(--rule);
		background: var(--elev);
		box-shadow: 0 28px 68px oklch(0.02 0.005 60 / 0.85);
	}

	.gate-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.55rem 0.85rem;
		border-bottom: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.bot-gate {
		border-bottom: none;
		border-top: 1px solid var(--rule);
		color: var(--amber);
	}

	.gate-visual {
		padding: 0.6rem;
	}

	.bench-svg,
	.plate-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	/* Act II Split-Curtain Reveal */
	.act-curtain {
		padding: 3rem 1rem;
		border-bottom: 1px solid var(--rule);
	}

	.curtain-stage {
		position: relative;
		max-width: 1340px;
		margin: 0 auto;
		overflow: hidden;
		border: 1px solid var(--rule);
		background: var(--elev);
	}

	.tilt-plate {
		position: relative;
		width: 100%;
	}

	.curtain-dossier {
		padding: 1.25rem;
		background: oklch(0.1 0.008 60);
		border-top: 1px solid var(--rule);
	}

	.curtain-dossier h2 {
		margin: 0.25rem 0 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(1.65rem, 4.5vw, 2.6rem);
		font-weight: 500;
	}

	.curtain-dossier p {
		margin: 0.5rem 0 0;
		max-width: 56ch;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.curtain-leaf {
		display: none;
	}

	/* Act III Ledger */
	.act-ledger {
		padding: 4rem 1rem 5rem;
	}

	.ledger-wrap {
		max-width: 1340px;
		margin: 0 auto;
	}

	.ledger-head h2 {
		margin: 0 0 1.75rem;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(2rem, 5vw, 3.3rem);
		font-weight: 500;
	}

	.reel-cards {
		display: grid;
		gap: 1.25rem;
	}

	.reel-card {
		padding: 1.4rem;
		border: 1px solid var(--rule);
		background: var(--elev);
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.reel-top,
	.reel-meta {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.reel-card h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.65rem;
		font-weight: 500;
	}

	.reel-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: oklch(0.76 0.012 75);
	}

	.reel-meta {
		margin-top: auto;
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule);
	}

	@media (min-width: 768px) {
		.mp-header {
			padding: 0.85rem 2.25rem;
		}

		.mp-sub {
			display: block;
		}

		.act-hero {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-grid {
			grid-template-columns: 1fr 1.04fr;
			gap: 3.25rem;
		}

		.act-curtain {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.curtain-stage {
			width: 100%;
			height: min(74dvh, 640px);
		}

		.tilt-plate {
			height: 100%;
		}

		.plate-svg {
			height: 100%;
			object-fit: cover;
		}

		.curtain-dossier {
			position: absolute;
			left: 1.75rem;
			bottom: 1.75rem;
			max-width: 540px;
			border: 1px solid var(--amber);
			background: oklch(0.09 0.008 60 / 0.94);
		}

		.curtain-leaf {
			display: flex;
			align-items: center;
			justify-content: center;
			position: absolute;
			top: 0;
			bottom: 0;
			width: 50.5%;
			z-index: 5;
			background: linear-gradient(180deg, oklch(0.11 0.009 60), oklch(0.08 0.007 58));
			will-change: transform;
		}

		.curtain-left {
			left: 0;
			border-right: 2px solid var(--amber);
		}

		.curtain-right {
			right: 0;
			border-left: 2px solid var(--amber);
		}

		.leaf-stamp {
			font-family: 'JetBrains Mono', ui-monospace, monospace;
			font-size: 0.76rem;
			letter-spacing: 0.22em;
			color: var(--amber);
		}

		.reel-cards {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.amber-cta:hover {
			filter: brightness(1.08);
		}

		.ghost-cta:hover,
		.mp-tab:hover {
			border-color: var(--amber);
		}
	}
</style>
