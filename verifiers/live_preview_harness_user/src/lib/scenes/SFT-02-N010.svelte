<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface PavilionPlate {
		id: string;
		index: string;
		wavelength: string;
		title: string;
		orientation: string;
		glassSpec: string;
		caption: string;
		gradient: string;
	}

	const NAV_CHAPTERS = [
		{ id: 'sec-atrium', code: '01', label: 'Atrium' },
		{ id: 'sec-refraction', code: '02', label: 'Refraction' },
		{ id: 'sec-gallery', code: '03', label: 'Gallery Run' }
	];

	const PAVILION_PLATES: PavilionPlate[] = [
		{
			id: 'pav-01',
			index: 'STUDY 01',
			wavelength: '445 NM · AZURE',
			title: 'Dichroic Colonnade',
			orientation: 'EAST FACADE · 08:15',
			glassSpec: '24mm Laminated Optical Quartz',
			caption:
				'Thirty-six vertical dichroic fins split low morning sunlight into cool cobalt and ice-cyan bands across honed limestone.',
			gradient:
				'linear-gradient(135deg, oklch(0.86 0.09 215) 0%, oklch(0.84 0.1 280) 52%, oklch(0.95 0.02 240) 100%)'
		},
		{
			id: 'pav-02',
			index: 'STUDY 02',
			wavelength: '518 NM · OPALINE',
			title: 'Prismatic Clerestory',
			orientation: 'ZENITH OCULUS · 12:30',
			glassSpec: 'Vacuum-Deposited Titanium Oxide',
			caption:
				'Micro-thin metallic oxide coatings turn overhead midday glare into shifting opalescent turquoise and mint reflections.',
			gradient:
				'linear-gradient(135deg, oklch(0.88 0.09 180) 0%, oklch(0.85 0.08 235) 52%, oklch(0.93 0.04 95) 100%)'
		},
		{
			id: 'pav-03',
			index: 'STUDY 03',
			wavelength: '590 NM · AMBER-ROSE',
			title: 'Solar Refraction Court',
			orientation: 'SOUTH LOGGIA · 16:40',
			glassSpec: 'Low-Iron Tempered Prism Louvers',
			caption:
				'Angled at 22 degrees to the solstice sun, the loggia casts overlapping rose-gold and magenta interference arcs.',
			gradient:
				'linear-gradient(135deg, oklch(0.88 0.1 35) 0%, oklch(0.84 0.11 345) 55%, oklch(0.89 0.07 285) 100%)'
		},
		{
			id: 'pav-04',
			index: 'STUDY 04',
			wavelength: '640 NM · VIOLET DUSK',
			title: 'Twilight Spectral Atrium',
			orientation: 'WEST PAVILION · 19:10',
			glassSpec: 'Triple-Glazed Acoustic Chromatic Wall',
			caption:
				'At civil twilight, interior warm luminaires invert the dichroic coating, bathing the courtyard in soft iridescent violet.',
			gradient:
				'linear-gradient(135deg, oklch(0.82 0.11 298) 0%, oklch(0.86 0.1 18) 54%, oklch(0.84 0.09 210) 100%)'
		}
	];

	let activeChapter = $state<number>(0);
	let spectrumProgress = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const liveWavelengthNm = $derived(Math.round(420 + spectrumProgress * 260));
	const veilAngleDeg = $derived(Math.round(115 + spectrumProgress * 140));

	function jumpToChapter(id: string, idx: number) {
		activeChapter = idx;
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) {
			lenisRef.scrollTo(el, { offset: 0, duration: 1.1 });
		} else {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const prismChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.prism-line, .hero-pavilion-card, .gallery-plate'), {
					opacity: 1,
					y: 0,
					scale: 1
				});
				return;
			}

			// First-fold luminous entrance
			const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			introTl
				.fromTo('.prism-kicker', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.06)
				.fromTo(
					'.prism-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
					0.12
				)
				.fromTo(
					'.hero-pavilion-card',
					{ y: 20, scale: 0.96, opacity: 0.25 },
					{ y: 0, scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out' },
					0.18
				);

			// Continuous iridescent light refraction shimmer on first fold
			gsap.to('.prism-glint-band', {
				xPercent: 45,
				duration: 4.2,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			// Global scrubbed light-refraction spectrum progress
			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					spectrumProgress = self.progress;
				}
			});

			// Active chapter tracking
			NAV_CHAPTERS.forEach((ch, idx) => {
				const el = root.querySelector(`#${ch.id}`);
				if (!el) return;
				ScrollTrigger.create({
					trigger: el,
					start: 'top 52%',
					end: 'bottom 48%',
					onEnter: () => {
						activeChapter = idx;
					},
					onEnterBack: () => {
						activeChapter = idx;
					}
				});
			});

			// Scrubbed refraction veil band inside Act II
			gsap.fromTo(
				'.refraction-veil-bar',
				{ xPercent: -18 },
				{
					xPercent: 18,
					ease: 'none',
					scrollTrigger: {
						trigger: '.sec-refraction',
						start: 'top bottom',
						end: 'bottom top',
						scrub: 0.6
					}
				}
			);

			// Desktop pinned horizontal gallery run
			mm.add('(min-width: 768px)', () => {
				const track = root.querySelector<HTMLElement>('.gallery-track');
				const stage = root.querySelector<HTMLElement>('.gallery-viewport');
				if (track && stage) {
					const getDist = () => Math.max(0, track.scrollWidth - stage.clientWidth + 48);
					gsap.to(track, {
						x: () => -getDist(),
						ease: 'none',
						scrollTrigger: {
							trigger: '.sec-gallery',
							start: 'top top',
							end: () => `+=${Math.max(920, getDist() * 1.15)}`,
							pin: true,
							pinType: 'transform',
							scrub: 0.7,
							invalidateOnRefresh: true,
							anticipatePin: 1
						}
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
				{ order: -1, label: 'lenis-prism' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-prism' }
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
	class="prism-shell"
	style={`--veil-angle: ${veilAngleDeg}deg;`}
	{@attach prismChoreography}
>
	<!-- Ambient Scrubbed Iridescent Light-Refraction Veil -->
	<div class="spectral-backdrop" aria-hidden="true"></div>

	<!-- Sticky Chapter-Jump Header -->
	<header class="prism-header">
		<div class="brand-group">
			<span class="prism-gem" aria-hidden="true"></span>
			<div>
				<span class="brand-title">PAVILLON VERRE</span>
				<span class="brand-sub">LYON / GENÈVE · DICHROIC ARCHITECTURE</span>
			</div>
		</div>

		<nav class="chapter-pills" aria-label="Pavilion chapters">
			{#each NAV_CHAPTERS as ch, idx (ch.id)}
				<button
					type="button"
					class="prism-pill"
					class:active={activeChapter === idx}
					onclick={() => jumpToChapter(ch.id, idx)}
				>
					<span class="pill-code">{ch.code}</span>
					<span class="pill-label">{ch.label}</span>
				</button>
			{/each}
		</nav>
	</header>

	<!-- ACT I: First-Fold Glass Pavilion Showcase -->
	<section id="sec-atrium" class="sec-atrium">
		<div class="atrium-grid">
			<div class="atrium-copy">
				<p class="prism-kicker">SPECTRAL PAVILION · 420–680 NM DICHROIC LAMINATE</p>
				<h1 class="prism-h1">
					<span class="mask-box"><span class="prism-line">Architecture of</span></span>
					<span class="mask-box"><span class="prism-line spectral-text">Refracted Light</span></span>
				</h1>
				<p class="atrium-lead">
					One hundred forty-four laminated dichroic glass fins turn shifting Alpine daylight
					into a living chromatic sculpture—refracting azure dawn, opaline noon, and violet dusk
					across raw travertine floors.
				</p>

				<div class="optical-metrics">
					<div>
						<span class="opt-k">LIVE WAVELENGTH</span>
						<span class="opt-v">{liveWavelengthNm} NM</span>
					</div>
					<div>
						<span class="opt-k">REFRACTION ANGLE</span>
						<span class="opt-v">{veilAngleDeg}°</span>
					</div>
					<div>
						<span class="opt-k">GLASS FINS</span>
						<span class="opt-v">144 · 24MM QUARTZ</span>
					</div>
				</div>

				<div class="atrium-actions">
					<button
						type="button"
						class="prism-cta"
						onclick={() => jumpToChapter('sec-gallery', 2)}
					>
						ENTER HORIZONTAL GALLERY ↓
					</button>
					<button
						type="button"
						class="prism-ghost"
						onclick={() => jumpToChapter('sec-refraction', 1)}
					>
						SPECTRUM STUDY →
					</button>
				</div>
			</div>

			<!-- Architectural Dichroic Glass Fin Pavilion Specimen -->
			<div class="hero-pavilion-card">
				<div class="prism-glint-band" aria-hidden="true"></div>
				<div class="card-meta-bar">
					<span>ATRIUM ELEVATION · DICHROIC COLONNADE</span>
					<span>{liveWavelengthNm} NM</span>
				</div>
				<div class="pavilion-svg-box">
					<svg class="pavilion-svg" viewBox="0 0 540 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
						<defs>
							<linearGradient id="prism-sky" x1="0%" y1="0%" x2="100%" y2="100%">
								<stop offset="0%" stop-color="#e0f2fe" />
								<stop offset="48%" stop-color="#f3e8ff" />
								<stop offset="100%" stop-color="#ffe4e6" />
							</linearGradient>
							<linearGradient id="fin-cyan" x1="0%" y1="0%" x2="0%" y2="100%">
								<stop offset="0%" stop-color="#38bdf8" stop-opacity="0.72" />
								<stop offset="55%" stop-color="#a78bfa" stop-opacity="0.52" />
								<stop offset="100%" stop-color="#fb7185" stop-opacity="0.65" />
							</linearGradient>
							<linearGradient id="fin-rose" x1="0%" y1="0%" x2="0%" y2="100%">
								<stop offset="0%" stop-color="#f472b6" stop-opacity="0.55" />
								<stop offset="50%" stop-color="#38bdf8" stop-opacity="0.58" />
								<stop offset="100%" stop-color="#fbbf24" stop-opacity="0.45" />
							</linearGradient>
						</defs>

						<rect width="540" height="360" fill="url(#prism-sky)" />
						<!-- Architectural roof canopy & floor datum -->
						<rect x="44" y="62" width="452" height="14" fill="#1e2230" />
						<rect x="44" y="286" width="452" height="18" fill="#e5e7ef" stroke="#94a3b8" stroke-opacity="0.45" />

						<!-- Dichroic laminated glass colonnade fins -->
						{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as fin (fin)}
							<rect
								x={72 + fin * 42}
								y="76"
								width="24"
								height="210"
								fill={fin % 2 === 0 ? 'url(#fin-cyan)' : 'url(#fin-rose)'}
								stroke="#ffffff"
								stroke-opacity="0.75"
								stroke-width="1"
							/>
						{/each}

						<!-- Refracted light caustic reflection on pavilion floor -->
						<ellipse cx="270" cy="304" rx="195" ry="18" fill="url(#fin-cyan)" opacity="0.32" />
					</svg>
				</div>
				<div class="card-meta-bar bot-meta">
					<span>VACUUM-DEPOSITED OXIDE LAMINATE</span>
					<span>LYON, FR</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Scrubbed Light-Refraction Gradient Veil Shifts -->
	<section id="sec-refraction" class="sec-refraction">
		<div class="refraction-inner">
			<div class="refraction-copy">
				<p class="prism-kicker">ACT II · SCRUBBED REFRACTION VEIL</p>
				<h2 class="section-h2">Chromatic Dispersion Across the Solar Arc</h2>
				<p class="refraction-lead">
					As solar incidence sweeps from 14° at dawn to 68° at zenith, thin-film optical
					interference shifts transmitted light continuously across the visible spectrum without
					pigments or artificial LEDs.
				</p>
			</div>

			<div class="refraction-prism-box">
				<div class="refraction-veil-bar" aria-hidden="true"></div>
				<div class="refraction-readout">
					<span class="opt-k">CURRENT TRANSMISSION BAND</span>
					<strong class="wavelength-big">{liveWavelengthNm} NM</strong>
					<span class="opt-k">INCIDENCE {veilAngleDeg}° · ZERO PIGMENT</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT III: Pinned Horizontal Gallery Run -->
	<section id="sec-gallery" class="sec-gallery">
		<div class="gallery-head">
			<div>
				<p class="prism-kicker">ACT III · PINNED HORIZONTAL GALLERY RUN</p>
				<h2 class="section-h2">Four Studies in <span class="spectral-text">Spectral Glass</span></h2>
			</div>
			<span class="wavelength-pill">λ {liveWavelengthNm} NM</span>
		</div>

		<div class="gallery-viewport">
			<div class="gallery-track">
				{#each PAVILION_PLATES as plate (plate.id)}
					<article class="gallery-plate">
						<div class="plate-chromatic-window" style={`background: ${plate.gradient}`}>
							<span class="plate-wl">{plate.wavelength}</span>
							<div class="glass-fin-lines" aria-hidden="true">
								<span></span><span></span><span></span><span></span><span></span>
							</div>
						</div>
						<div class="plate-info">
							<div class="plate-meta-top">
								<span>{plate.index}</span>
								<span>{plate.orientation}</span>
							</div>
							<h3>{plate.title}</h3>
							<p>{plate.caption}</p>
							<div class="plate-spec-line">{plate.glassSpec}</div>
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
		background: oklch(0.968 0.008 260);
		color: oklch(0.16 0.015 265);
	}

	.prism-shell {
		--pearl: oklch(0.968 0.008 260);
		--glass: oklch(0.99 0.005 260 / 0.78);
		--ink: oklch(0.16 0.015 265);
		--muted: oklch(0.45 0.018 262);
		--hairline: oklch(0.24 0.02 265 / 0.14);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--pearl);
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.spectral-backdrop {
		position: fixed;
		inset: 0;
		pointer-events: none;
		z-index: 0;
		opacity: 0.42;
		background:
			radial-gradient(ellipse 65% 45% at 80% 15%, oklch(0.84 0.1 205 / 0.55), transparent 62%),
			radial-gradient(ellipse 55% 45% at 18% 82%, oklch(0.84 0.11 305 / 0.45), transparent 65%),
			linear-gradient(var(--veil-angle, 115deg), oklch(0.9 0.06 200 / 0.22), oklch(0.88 0.08 335 / 0.22), oklch(0.94 0.05 80 / 0.2));
	}

	.prism-header,
	.sec-atrium,
	.sec-refraction,
	.sec-gallery {
		position: relative;
		z-index: 2;
	}

	.prism-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.975 0.008 260 / 0.84);
		backdrop-filter: blur(14px);
		border-bottom: 1px solid var(--hairline);
	}

	.brand-group {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.prism-gem {
		width: 1.55rem;
		height: 1.55rem;
		border-radius: 6px;
		background: conic-gradient(from 45deg, #38bdf8, #a78bfa, #fb7185, #fbbf24, #38bdf8);
		border: 1px solid oklch(1 0 0 / 0.8);
	}

	.brand-title {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.chapter-pills {
		display: flex;
		gap: 0.35rem;
	}

	.prism-pill {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.65rem;
		border-radius: 999px;
		border: 1px solid var(--hairline);
		background: var(--glass);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		cursor: pointer;
	}

	.prism-pill.active {
		background: var(--ink);
		color: oklch(0.98 0.005 260);
		border-color: var(--ink);
	}

	.pill-label {
		display: none;
	}

	/* Act I Atrium Hero */
	.sec-atrium {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--hairline);
	}

	.atrium-grid {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.prism-kicker {
		margin: 0 0 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.15em;
		color: oklch(0.45 0.12 275);
	}

	.prism-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2.55rem, 10vw, 5.1rem);
		line-height: 0.96;
		letter-spacing: -0.02em;
	}

	.mask-box {
		display: block;
		overflow: hidden;
		padding-bottom: 0.12em;
	}

	.prism-line {
		display: inline-block;
	}

	.spectral-text {
		font-style: italic;
		background: linear-gradient(105deg, oklch(0.5 0.16 235) 0%, oklch(0.52 0.18 300) 50%, oklch(0.58 0.17 16) 100%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.atrium-lead {
		margin: 1rem 0 0;
		max-width: 46ch;
		font-size: 0.96rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.optical-metrics {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--hairline);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.opt-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.opt-v {
		display: block;
		margin-top: 0.18rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.76rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.atrium-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.prism-cta,
	.prism-ghost {
		min-height: 46px;
		padding: 0.72rem 1.3rem;
		border-radius: 999px;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		cursor: pointer;
	}

	.prism-cta {
		border: 1px solid var(--ink);
		background: var(--ink);
		color: oklch(0.98 0.005 260);
	}

	.prism-ghost {
		border: 1px solid var(--hairline);
		background: var(--glass);
		color: var(--ink);
	}

	.hero-pavilion-card {
		position: relative;
		overflow: hidden;
		border-radius: 20px;
		border: 1px solid oklch(1 0 0 / 0.85);
		background: var(--glass);
		backdrop-filter: blur(16px);
		box-shadow: 0 28px 65px oklch(0.45 0.06 270 / 0.14);
	}

	.prism-glint-band {
		position: absolute;
		inset: -20%;
		background: linear-gradient(115deg, transparent 35%, oklch(1 0 0 / 0.45) 50%, transparent 65%);
		pointer-events: none;
		z-index: 2;
	}

	.card-meta-bar {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		border-bottom: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.bot-meta {
		border-bottom: none;
		border-top: 1px solid var(--hairline);
	}

	.pavilion-svg-box {
		padding: 0.75rem;
	}

	.pavilion-svg {
		width: 100%;
		height: auto;
		display: block;
		border-radius: 12px;
	}

	/* Act II Refraction Study */
	.sec-refraction {
		padding: 4rem 1rem;
		border-bottom: 1px solid var(--hairline);
	}

	.refraction-inner {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
		align-items: center;
	}

	.section-h2 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2rem, 5.5vw, 3.4rem);
		line-height: 1.02;
	}

	.refraction-lead {
		margin: 1rem 0 0;
		max-width: 48ch;
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.refraction-prism-box {
		position: relative;
		overflow: hidden;
		min-height: 200px;
		border-radius: 20px;
		border: 1px solid oklch(1 0 0 / 0.85);
		background: var(--glass);
		display: grid;
		place-items: center;
		padding: 2rem;
	}

	.refraction-veil-bar {
		position: absolute;
		inset: -20%;
		background: linear-gradient(
			90deg,
			oklch(0.78 0.14 215 / 0.45) 0%,
			oklch(0.75 0.16 295 / 0.5) 35%,
			oklch(0.8 0.14 15 / 0.45) 70%,
			oklch(0.88 0.12 85 / 0.45) 100%
		);
		will-change: transform;
	}

	.refraction-readout {
		position: relative;
		z-index: 2;
		text-align: center;
		padding: 1rem 1.5rem;
		border-radius: 14px;
		background: oklch(0.99 0.005 260 / 0.84);
		backdrop-filter: blur(10px);
	}

	.wavelength-big {
		display: block;
		margin: 0.25rem 0;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: clamp(1.8rem, 4vw, 2.6rem);
		font-variant-numeric: tabular-nums;
	}

	/* Act III Horizontal Gallery Run */
	.sec-gallery {
		padding: 4rem 1rem 5rem;
	}

	.gallery-head {
		max-width: 1340px;
		margin: 0 auto 2rem;
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
	}

	.wavelength-pill {
		padding: 0.4rem 0.8rem;
		border-radius: 999px;
		border: 1px solid var(--hairline);
		background: var(--glass);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-variant-numeric: tabular-nums;
	}

	.gallery-viewport {
		max-width: 1340px;
		margin: 0 auto;
		overflow: hidden;
	}

	.gallery-track {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		will-change: transform;
	}

	.gallery-plate {
		border-radius: 18px;
		overflow: hidden;
		border: 1px solid oklch(1 0 0 / 0.85);
		background: var(--glass);
		backdrop-filter: blur(14px);
		box-shadow: 0 20px 44px oklch(0.45 0.05 270 / 0.1);
		display: flex;
		flex-direction: column;
	}

	.plate-chromatic-window {
		position: relative;
		height: 210px;
		padding: 1rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.plate-wl {
		align-self: flex-start;
		padding: 0.28rem 0.6rem;
		border-radius: 999px;
		background: oklch(0.99 0.005 260 / 0.82);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
	}

	.glass-fin-lines {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 0.6rem;
		height: 110px;
	}

	.glass-fin-lines span {
		background: linear-gradient(180deg, oklch(1 0 0 / 0.55), oklch(1 0 0 / 0.12));
		border: 1px solid oklch(1 0 0 / 0.65);
		border-radius: 6px;
	}

	.plate-info {
		padding: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.plate-meta-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.plate-info h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.55rem;
		font-weight: 500;
	}

	.plate-info p {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.plate-spec-line {
		margin-top: 0.35rem;
		padding-top: 0.65rem;
		border-top: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		color: var(--ink);
	}

	@media (min-width: 768px) {
		.prism-header {
			padding: 0.85rem 2.25rem;
		}

		.brand-sub,
		.pill-label {
			display: inline;
		}

		.sec-atrium {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.atrium-grid {
			grid-template-columns: 1fr 1.04fr;
			gap: 3.25rem;
		}

		.refraction-inner {
			grid-template-columns: 1fr 1fr;
			gap: 3.5rem;
		}

		.sec-gallery {
			min-height: 100dvh;
			display: flex;
			flex-direction: column;
			justify-content: center;
			padding: 4.5rem 2.25rem;
		}

		.gallery-track {
			flex-direction: row;
			width: max-content;
			gap: 1.75rem;
		}

		.gallery-plate {
			width: min(40vw, 480px);
			flex-shrink: 0;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.prism-cta:hover {
			opacity: 0.88;
		}

		.prism-ghost:hover,
		.prism-pill:hover {
			border-color: var(--ink);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.refraction-veil-bar,
		.gallery-track {
			will-change: auto;
		}
	}
</style>
