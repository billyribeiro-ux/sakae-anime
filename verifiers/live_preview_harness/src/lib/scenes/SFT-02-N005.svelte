<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface HardwareChapter {
		id: string;
		code: string;
		name: string;
		tolerance: string;
		metric: string;
		summary: string;
		bars: number[];
	}

	const CHAPTERS: HardwareChapter[] = [
		{
			id: 'hw-chassis',
			code: '01 / ENCLOSURE',
			name: '5-Axis Billet Titanium Chassis',
			tolerance: '±0.004 MM CNC',
			metric: '14.2 KG DAMPED MASS',
			summary:
				'Milled from a single solid ingot of Grade-5 titanium to eliminate enclosure resonance below 18 Hz.',
			bars: [42, 56, 68, 74, 82, 86, 84, 78, 72, 66, 60, 54]
		},
		{
			id: 'hw-driver',
			code: '02 / TRANSDUCER',
			name: 'Ultra-Thin Planar Ribbon Array',
			tolerance: '1.8 µM DIAPHRAGM',
			metric: '4 HZ – 92 KHZ',
			summary:
				'Vapor-deposited silver trace suspended between twin N55 neodymium flux bars for instantaneous transient snap.',
			bars: [58, 66, 76, 88, 94, 96, 95, 92, 88, 84, 78, 70]
		},
		{
			id: 'hw-dac',
			code: '03 / CONVERSION',
			name: 'Discrete Dual-Mono R2R Ladder',
			tolerance: '0.005% FOIL RESISTORS',
			metric: '134 dB SNR',
			summary:
				'Galvanically isolated femtosecond clock feeds 192 matched bulk-foil resistors per channel with zero digital oversampling.',
			bars: [70, 74, 78, 82, 85, 86, 86, 85, 84, 82, 80, 78]
		},
		{
			id: 'hw-waveguide',
			code: '04 / OPTICS',
			name: 'Liquid-Chrome Acoustic Waveguide',
			tolerance: 'RA 0.02 MIRROR POLISH',
			metric: '120° DISPERSION',
			summary:
				'Hyperbolic mirror-polished alloy throat aligns high-frequency phase coherence across the entire mastering sweet spot.',
			bars: [50, 62, 74, 84, 90, 92, 94, 96, 94, 90, 86, 80]
		}
	];

	const FREQ_LABELS = ['20', '40', '80', '160', '315', '630', '1.2k', '2.5k', '5k', '10k', '20k', '40k'];

	let activeChapter = $state<number>(0);
	let scrubProgress = $state<number>(0);
	let velocityReadout = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const currentBars = $derived(CHAPTERS[activeChapter]?.bars ?? CHAPTERS[0].bars);

	function jumpTo(id: string, idx?: number) {
		if (typeof idx === 'number') activeChapter = idx;
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) {
			lenisRef.scrollTo(el, { offset: 0, duration: 1.05 });
		} else {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const opticsChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.chrome-line, .hero-optics-stage, .depth-panel'), {
					opacity: 1,
					y: 0,
					scale: 1
				});
				return;
			}

			// First-fold optical chrome entrance
			const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			introTl
				.fromTo('.eyebrow-pill', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.05)
				.fromTo(
					'.chrome-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
					0.12
				)
				.fromTo(
					'.hero-optics-stage',
					{ scale: 0.93, opacity: 0.25 },
					{ scale: 1, opacity: 1, duration: 1.05, ease: 'expo.out' },
					0.18
				)
				.fromTo(
					'.spec-chip',
					{ y: 14, opacity: 0 },
					{ y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
					0.42
				);

			// Continuous metallic sheen rotation & pulse on first fold
			gsap.to('.driver-ring-outer', {
				rotation: 360,
				duration: 28,
				repeat: -1,
				ease: 'none',
				transformOrigin: '50% 50%'
			});

			gsap.to('.specular-glint', {
				xPercent: 140,
				duration: 3.6,
				repeat: -1,
				ease: 'sine.inOut'
			});

			// Desktop pinned exploded-spec storytelling chapters
			mm.add('(min-width: 768px)', () => {
				const explodeTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.exploded-stage',
						start: 'top top',
						end: '+=240%',
						pin: true,
						pinType: 'transform',
						scrub: 0.7,
						anticipatePin: 1,
						onUpdate: (self) => {
							scrubProgress = self.progress;
							activeChapter = Math.min(
								CHAPTERS.length - 1,
								Math.floor(self.progress * CHAPTERS.length)
							);
						}
					}
				});

				explodeTl
					.to('.layer-plate-1', { y: -64, scale: 1.03, ease: 'none' }, 0)
					.to('.layer-plate-2', { y: -20, scale: 1.01, ease: 'none' }, 0)
					.to('.layer-plate-3', { y: 24, scale: 0.99, ease: 'none' }, 0)
					.to('.layer-plate-4', { y: 68, scale: 0.97, ease: 'none' }, 0);
			});
		}, root);

		if (!reducedMotion) {
			const parallaxTargets = Array.from(root.querySelectorAll<HTMLElement>('.velocity-plate'));
			let targetVel = 0;
			let smoothVel = 0;

			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.085,
				smoothWheel: true,
				touchMultiplier: 1.08
			});
			lenisRef = lenis;

			lenis.on('scroll', (inst) => {
				ScrollTrigger.update();
				targetVel = gsap.utils.clamp(-18, 18, inst.velocity * 0.45);
			});

			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			Tempus.play();

			unsubLenis = Tempus.add(
				(state) => {
					lenis?.raf(state.time);
					smoothVel += (targetVel - smoothVel) * 0.14;
					targetVel *= 0.88;
					if (Math.abs(smoothVel) > 0.02) {
						velocityReadout = smoothVel;
						parallaxTargets.forEach((el, i) => {
							const dir = i % 2 === 0 ? 1 : -1;
							el.style.transform = `translate3d(0, ${(smoothVel * dir).toFixed(2)}px, 0)`;
						});
					} else if (velocityReadout !== 0) {
						velocityReadout = 0;
						for (const el of parallaxTargets) el.style.transform = '';
					}
				},
				{ order: -1, label: 'lenis-chrome' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-chrome' }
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

<div class="chrome-shell" {@attach opticsChoreography}>
	<!-- Metallic Top Bar -->
	<header class="chrome-header">
		<div class="brand-row">
			<span class="chrome-disc" aria-hidden="true"></span>
			<span class="brand-label">KLANGWERK ACOUSTICS</span>
			<span class="brand-model">KW-01 REFERENCE</span>
		</div>

		<nav class="chrome-nav" aria-label="Hardware sections">
			<button type="button" class="nav-btn" onclick={() => jumpTo('sec-launch')}>OVERVIEW</button>
			<button type="button" class="nav-btn active" onclick={() => jumpTo('sec-exploded')}>
				EXPLODED SPEC
			</button>
			<button type="button" class="nav-btn" onclick={() => jumpTo('sec-acoustics')}>
				RESPONSE
			</button>
		</nav>
	</header>

	<!-- HERO LAUNCH FOLD -->
	<section id="sec-launch" class="launch-hero">
		<div class="launch-grid">
			<div class="launch-copy">
				<span class="eyebrow-pill">MUNICH ACOUSTIC LAB · SERIES 01 REFERENCE MONITOR</span>
				<h1 class="chrome-h1">
					<span class="mask-line"><span class="chrome-line">MACHINED FOR</span></span>
					<span class="mask-line"><span class="chrome-line chrome-gradient">ZERO DISTORTION</span></span>
				</h1>
				<p class="launch-lead">
					A monolithic planar-magnetic reference monitor milled from solid Grade-5 titanium,
					pairing liquid-chrome hyperbolic waveguides with a discrete dual-mono R2R DAC.
				</p>

				<div class="spec-chips">
					<div class="spec-chip">
						<span class="chip-k">BANDWIDTH</span>
						<span class="chip-v">4 Hz – 92 kHz</span>
					</div>
					<div class="spec-chip">
						<span class="chip-k">DISTORTION</span>
						<span class="chip-v">0.0004% THD</span>
					</div>
					<div class="spec-chip">
						<span class="chip-k">DYNAMIC RANGE</span>
						<span class="chip-v">134 dB SNR</span>
					</div>
				</div>

				<div class="launch-actions">
					<button type="button" class="chrome-cta" onclick={() => jumpTo('sec-exploded', 0)}>
						INSPECT EXPLODED ARCHITECTURE ↓
					</button>
					<span class="vel-badge">PARALLAX VEL {velocityReadout.toFixed(1)}</span>
				</div>
			</div>

			<!-- Glossy Dark-Metallic Acoustic Driver Assembly -->
			<div class="hero-optics-stage velocity-plate">
				<div class="specular-glint" aria-hidden="true"></div>
				<div class="stage-topbar">
					<span>KW-01 · PLANAR TRANSDUCER ASSEMBLY</span>
					<span>GRADE-5 TITANIUM</span>
				</div>

				<div class="driver-visual">
					<svg class="driver-svg" viewBox="0 0 460 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
						<defs>
							<radialGradient id="chrome-bezel" cx="35%" cy="30%" r="72%">
								<stop offset="0%" stop-color="#f3f7fc" />
								<stop offset="28%" stop-color="#8b96a6" />
								<stop offset="56%" stop-color="#20242c" />
								<stop offset="82%" stop-color="#6b7788" />
								<stop offset="100%" stop-color="#111419" />
							</radialGradient>
							<radialGradient id="core-glow" cx="50%" cy="50%" r="55%">
								<stop offset="0%" stop-color="#8ecae6" stop-opacity="0.45" />
								<stop offset="55%" stop-color="#293241" stop-opacity="0.65" />
								<stop offset="100%" stop-color="#0b0d12" stop-opacity="1" />
							</radialGradient>
							<linearGradient id="ribbon-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
								<stop offset="0%" stop-color="#dce7f5" stop-opacity="0.7" />
								<stop offset="50%" stop-color="#4e5968" stop-opacity="0.25" />
								<stop offset="100%" stop-color="#a8d8f0" stop-opacity="0.65" />
							</linearGradient>
						</defs>

						<rect width="460" height="360" fill="#0b0d12" />
						<!-- Outer machined titanium bezel -->
						<circle cx="230" cy="180" r="144" fill="url(#chrome-bezel)" />
						<circle cx="230" cy="180" r="126" fill="#0f1218" stroke="#9eb3c9" stroke-opacity="0.35" stroke-width="1.2" />

						<!-- Rotating optical calibration ring -->
						<g class="driver-ring-outer">
							<circle cx="230" cy="180" r="114" fill="none" stroke="#8ecae6" stroke-opacity="0.42" stroke-width="1" stroke-dasharray="6 8" />
							{#each [0, 45, 90, 135, 180, 225, 270, 315] as deg (deg)}
								<line
									x1="230"
									y1="62"
									x2="230"
									y2="72"
									stroke="#dce7f5"
									stroke-width="1.5"
									transform={`rotate(${deg} 230 180)`}
								/>
							{/each}
						</g>

						<!-- Planar diaphragm cavity -->
						<circle cx="230" cy="180" r="96" fill="url(#core-glow)" stroke="#c7d6e6" stroke-opacity="0.45" stroke-width="1.5" />
						{#each [-64, -48, -32, -16, 0, 16, 32, 48, 64] as offset (offset)}
							<line
								x1={230 + offset}
								y1="102"
								x2={230 + offset}
								y2="258"
								stroke="url(#ribbon-sheen)"
								stroke-width="2"
							/>
						{/each}
						<circle cx="230" cy="180" r="24" fill="url(#chrome-bezel)" />
						<circle cx="230" cy="180" r="8" fill="#8ecae6" />
					</svg>
				</div>

				<div class="stage-footbar">
					<span>PHASE COHERENCE · ±0.2°</span>
					<span>SERIAL · 001 / 250</span>
				</div>
			</div>
		</div>
	</section>

	<!-- PINNED EXPLODED-SPEC STORYTELLING CHAPTERS -->
	<section id="sec-exploded" class="exploded-stage">
		<div class="exploded-grid">
			<div class="exploded-narrative">
				<span class="eyebrow-pill">EXPLODED ARCHITECTURE · CHAPTER 0{activeChapter + 1} / 04</span>
				<h2 class="chapter-h2">{CHAPTERS[activeChapter]?.name}</h2>
				<p class="chapter-summary">{CHAPTERS[activeChapter]?.summary}</p>

				<div class="chapter-selector">
					{#each CHAPTERS as ch, idx (ch.id)}
						<button
							type="button"
							class="chapter-btn"
							class:active={activeChapter === idx}
							onclick={() => (activeChapter = idx)}
						>
							<span class="ch-code">{ch.code}</span>
							<span class="ch-metric">{ch.metric}</span>
						</button>
					{/each}
				</div>
			</div>

			<!-- Glossy Dark-Metallic Depth Panels + Scrubbed Acoustic Response Bars -->
			<div class="exploded-visual-col">
				<div class="depth-stack">
					{#each CHAPTERS as ch, idx (ch.id)}
						<div
							class={`depth-panel layer-plate-${idx + 1}`}
							class:highlighted={activeChapter === idx}
						>
							<div class="panel-left">
								<span class="panel-code">{ch.code}</span>
								<strong class="panel-title">{ch.name}</strong>
							</div>
							<div class="panel-right">
								<span>{ch.tolerance}</span>
								<span class="ice-accent">{ch.metric}</span>
							</div>
						</div>
					{/each}
				</div>

				<!-- Scrubbed Acoustic Response Analyzer -->
				<div id="sec-acoustics" class="acoustic-meter velocity-plate">
					<div class="meter-head">
						<span>SCRUBBED ACOUSTIC RESPONSE · {CHAPTERS[activeChapter]?.code}</span>
						<span>SCRUB {Math.round(scrubProgress * 100)}%</span>
					</div>
					<div class="bars-grid" role="img" aria-label="12-band acoustic frequency response">
						{#each currentBars as val, idx (idx)}
							<div class="bar-col">
								<div class="bar-track">
									<div class="bar-fill" style={`height: ${val}%`}></div>
								</div>
								<span class="bar-hz">{FREQ_LABELS[idx]}</span>
							</div>
						{/each}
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
		background: oklch(0.08 0.01 255);
		color: oklch(0.93 0.012 240);
	}

	.chrome-shell {
		--bg: oklch(0.08 0.01 255);
		--panel: oklch(0.135 0.014 252);
		--panel-hi: oklch(0.18 0.018 248);
		--silver: oklch(0.92 0.012 240);
		--muted: oklch(0.64 0.018 245);
		--ice: oklch(0.78 0.085 220);
		--bevel: oklch(0.84 0.02 238 / 0.22);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background:
			radial-gradient(ellipse 75% 45% at 70% 10%, oklch(0.24 0.04 232 / 0.4), transparent 65%),
			var(--bg);
		color: var(--silver);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.chrome-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.09 0.012 252 / 0.88);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--bevel);
	}

	.brand-row {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.chrome-disc {
		width: 1.35rem;
		height: 1.35rem;
		border-radius: 50%;
		background: conic-gradient(from 45deg, #f0f5fa, #4f5968, #dce6f2, #1c2028, #f0f5fa);
		border: 1px solid var(--bevel);
	}

	.brand-label {
		font-weight: 700;
		font-size: 0.82rem;
		letter-spacing: 0.16em;
	}

	.brand-model {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		color: var(--ice);
		letter-spacing: 0.12em;
	}

	.chrome-nav {
		display: flex;
		gap: 0.35rem;
	}

	.nav-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--bevel);
		background: oklch(0.14 0.014 252 / 0.8);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		cursor: pointer;
	}

	.nav-btn.active {
		color: var(--silver);
		border-color: var(--ice);
		background: oklch(0.78 0.085 220 / 0.14);
	}

	/* Launch Hero */
	.launch-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--bevel);
	}

	.launch-grid {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.eyebrow-pill {
		display: inline-block;
		padding: 0.3rem 0.65rem;
		border: 1px solid var(--bevel);
		background: linear-gradient(135deg, oklch(0.2 0.02 248 / 0.8), oklch(0.12 0.012 252 / 0.8));
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--ice);
	}

	.chrome-h1 {
		margin: 1rem 0 0;
		font-size: clamp(2.4rem, 10vw, 4.9rem);
		font-weight: 700;
		line-height: 0.94;
		letter-spacing: -0.035em;
	}

	.mask-line {
		display: block;
		overflow: hidden;
	}

	.chrome-line {
		display: inline-block;
	}

	.chrome-gradient {
		background: linear-gradient(110deg, oklch(0.98 0.008 240) 0%, oklch(0.78 0.085 220) 48%, oklch(0.66 0.02 245) 100%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.launch-lead {
		margin: 1.1rem 0 0;
		max-width: 46ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.spec-chips {
		margin-top: 1.4rem;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
	}

	.spec-chip {
		padding: 0.7rem 0.75rem;
		border: 1px solid var(--bevel);
		background: linear-gradient(160deg, oklch(0.18 0.016 248 / 0.9), oklch(0.11 0.012 254 / 0.9));
	}

	.chip-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.chip-v {
		display: block;
		margin-top: 0.2rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--silver);
	}

	.launch-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.chrome-cta {
		min-height: 46px;
		padding: 0.75rem 1.35rem;
		border: 1px solid oklch(0.9 0.02 235 / 0.6);
		background: linear-gradient(135deg, oklch(0.94 0.012 240), oklch(0.76 0.04 228));
		color: oklch(0.1 0.01 255);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.vel-badge {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--ice);
		letter-spacing: 0.1em;
	}

	.hero-optics-stage {
		position: relative;
		overflow: hidden;
		border: 1px solid var(--bevel);
		background: linear-gradient(165deg, oklch(0.17 0.018 248), oklch(0.095 0.01 254));
		box-shadow: 0 32px 80px oklch(0.02 0.005 255 / 0.9);
	}

	.specular-glint {
		position: absolute;
		top: 0;
		bottom: 0;
		left: -40%;
		width: 35%;
		background: linear-gradient(90deg, transparent, oklch(0.95 0.03 220 / 0.12), transparent);
		transform: skewX(-18deg);
		pointer-events: none;
		z-index: 2;
	}

	.stage-topbar,
	.stage-footbar {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.6rem 0.9rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.stage-topbar {
		border-bottom: 1px solid var(--bevel);
	}

	.stage-footbar {
		border-top: 1px solid var(--bevel);
		color: var(--silver);
	}

	.driver-visual {
		padding: 0.75rem;
	}

	.driver-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	/* Exploded Stage */
	.exploded-stage {
		padding: 3.5rem 1rem 4.5rem;
		background: linear-gradient(180deg, oklch(0.095 0.012 252) 0%, oklch(0.075 0.01 255) 100%);
	}

	.exploded-grid {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
		align-items: center;
	}

	.chapter-h2 {
		margin: 0.9rem 0 0;
		font-size: clamp(1.85rem, 5vw, 3.1rem);
		font-weight: 700;
		line-height: 1.04;
		letter-spacing: -0.03em;
	}

	.chapter-summary {
		margin: 0.9rem 0 0;
		max-width: 44ch;
		font-size: 0.94rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.chapter-selector {
		margin-top: 1.5rem;
		display: grid;
		gap: 0.55rem;
	}

	.chapter-btn {
		min-height: 48px;
		padding: 0.7rem 0.95rem;
		border: 1px solid var(--bevel);
		background: linear-gradient(155deg, oklch(0.15 0.014 252), oklch(0.105 0.01 255));
		color: var(--silver);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		cursor: pointer;
		text-align: left;
	}

	.chapter-btn.active {
		border-color: var(--ice);
		background: linear-gradient(135deg, oklch(0.24 0.035 232), oklch(0.13 0.016 250));
	}

	.ch-code {
		color: var(--ice);
		font-weight: 700;
	}

	.ch-metric {
		color: var(--muted);
	}

	.exploded-visual-col {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.depth-stack {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.depth-panel {
		padding: 1rem 1.15rem;
		border: 1px solid var(--bevel);
		background: linear-gradient(145deg, oklch(0.19 0.02 246 / 0.92), oklch(0.115 0.012 254 / 0.95));
		box-shadow: 0 14px 36px oklch(0.02 0.005 255 / 0.65);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
		will-change: transform;
	}

	.depth-panel.highlighted {
		border-color: var(--ice);
		box-shadow: 0 0 0 1px oklch(0.78 0.085 220 / 0.35), 0 18px 42px oklch(0.02 0.005 255 / 0.8);
	}

	.panel-left,
	.panel-right {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.panel-code {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.panel-title {
		font-size: 0.98rem;
		font-weight: 600;
	}

	.panel-right {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
		text-align: right;
	}

	.ice-accent {
		color: var(--ice);
		font-weight: 700;
	}

	/* Scrubbed Acoustic Response Analyzer */
	.acoustic-meter {
		border: 1px solid var(--bevel);
		background: linear-gradient(180deg, oklch(0.14 0.014 252), oklch(0.095 0.01 255));
		padding: 1rem 1.15rem;
	}

	.meter-head {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
		margin-bottom: 1rem;
	}

	.bars-grid {
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		gap: 0.35rem;
		align-items: end;
		height: 120px;
	}

	.bar-col {
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.35rem;
	}

	.bar-track {
		flex: 1;
		width: 100%;
		background: oklch(0.2 0.014 250 / 0.55);
		display: flex;
		align-items: flex-end;
		overflow: hidden;
	}

	.bar-fill {
		width: 100%;
		background: linear-gradient(180deg, var(--ice) 0%, oklch(0.55 0.05 230) 100%);
		transition: height 0.35s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.bar-hz {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.55rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.chrome-header {
			padding: 0.85rem 2.25rem;
		}

		.brand-model {
			display: inline;
		}

		.launch-hero {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.launch-grid {
			grid-template-columns: 1.05fr 0.95fr;
			gap: 3.25rem;
		}

		.exploded-stage {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.exploded-grid {
			width: 100%;
			grid-template-columns: 0.9fr 1.1fr;
			gap: 3.5rem;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.chrome-cta:hover {
			filter: brightness(1.08);
		}

		.nav-btn:hover,
		.chapter-btn:hover {
			border-color: var(--ice);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.depth-panel,
		.bar-fill {
			transition: none;
			will-change: auto;
		}
	}
</style>
