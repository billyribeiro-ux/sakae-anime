<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface FloorLevel {
		id: string;
		code: string;
		elev: string;
		name: string;
		area: string;
		material: string;
	}

	const LEVELS: FloorLevel[] = [
		{
			id: 'sec-hero',
			code: 'L-00',
			elev: '+0.00 M',
			name: 'Cliff Plinth',
			area: '180 SQM',
			material: 'Board-Formed Concrete'
		},
		{
			id: 'sec-elevation',
			code: 'L-01',
			elev: '+4.20 M',
			name: 'Living Pavilion',
			area: '340 SQM',
			material: 'Brushed Brass & Limestone'
		},
		{
			id: 'sec-shutter',
			code: 'L-02',
			elev: '+8.80 M',
			name: 'Daylight Terrace',
			area: '260 SQM',
			material: 'Cantilever Louvers'
		}
	];

	const SECTION_SPECS = [
		{ code: 'SEC-A', label: 'CANTILEVER SPAN', val: '11.4 M POST-TENSIONED' },
		{ code: 'SEC-B', label: 'BRASS BRISE-SOLEIL', val: '42 MOTORIZED FINS' },
		{ code: 'SEC-C', label: 'OCEAN SETBACK', val: '28 M ABOVE ATLANTIC' }
	];

	let activeLevel = $state<number>(0);
	let shutterPct = $state<number>(48);
	let sectionRevealPct = $state<number>(100);
	let lenisRef = $state<Lenis | null>(null);

	function jumpToLevel(idx: number) {
		activeLevel = idx;
		const el = document.getElementById(LEVELS[idx]?.id ?? 'sec-hero');
		if (!el) return;
		if (lenisRef) {
			lenisRef.scrollTo(el, { offset: 0, duration: 1.05 });
		} else {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const residenceChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.arch-line, .hero-blueprint-card, .section-cut-layer'), {
					opacity: 1,
					y: 0,
					scale: 1,
					clearProps: 'clipPath'
				});
				return;
			}

			// First-fold architectural entrance
			const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			introTl
				.fromTo('.arch-kicker', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.06)
				.fromTo(
					'.arch-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
					0.12
				)
				.fromTo(
					'.hero-blueprint-card',
					{ y: 20, opacity: 0.25 },
					{ y: 0, opacity: 1, duration: 1.05, ease: 'expo.out' },
					0.18
				)
				.fromTo(
					'.brass-sweep',
					{ xPercent: -100 },
					{ xPercent: 120, duration: 2.2, ease: 'sine.inOut' },
					0.2
				);

			// Continuous subtle sun azimuth drift on elevation drawing
			gsap.to('.sun-azimuth-arc', {
				strokeDashoffset: -36,
				duration: 6,
				repeat: -1,
				ease: 'none'
			});

			// Track active floor level
			LEVELS.forEach((lvl, idx) => {
				const el = root.querySelector(`#${lvl.id}`);
				if (!el) return;
				ScrollTrigger.create({
					trigger: el,
					start: 'top 50%',
					end: 'bottom 50%',
					onEnter: () => {
						activeLevel = idx;
					},
					onEnterBack: () => {
						activeLevel = idx;
					}
				});
			});

			// Act II: Scrubbed elevation cross-section reveal
			gsap.fromTo(
				'.section-cut-layer',
				{ clipPath: 'inset(0% 100% 0% 0%)' },
				{
					clipPath: 'inset(0% 0% 0% 0%)',
					ease: 'none',
					scrollTrigger: {
						trigger: '.sec-elevation',
						start: 'top 75%',
						end: 'center 35%',
						scrub: 0.6,
						onUpdate: (self) => {
							sectionRevealPct = Math.round(self.progress * 100);
						}
					}
				}
			);

			// Act III: Pinned before/after daylight comparison shutter on desktop
			mm.add('(min-width: 768px)', () => {
				ScrollTrigger.create({
					trigger: '.sec-shutter',
					start: 'top top',
					end: '+=130%',
					pin: true,
					pinType: 'transform',
					scrub: 0.6,
					anticipatePin: 1,
					onUpdate: (self) => {
						shutterPct = Math.round(12 + self.progress * 76);
					}
				});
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
				{ order: -1, label: 'lenis-concrete' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-concrete' }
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

<div class="concrete-shell" {@attach residenceChoreography}>
	<!-- Top Monograph Header -->
	<header class="arch-header">
		<div class="brand-id">
			<span class="brass-monogram" aria-hidden="true">CS</span>
			<div>
				<span class="brand-main">CASA SALINA</span>
				<span class="brand-loc">COMPORTA · ATLANTIC COAST</span>
			</div>
		</div>

		<!-- Brushed-Brass Sticky Floor-Level Indicator -->
		<nav class="level-indicator" aria-label="Floor level navigation">
			{#each LEVELS as lvl, idx (lvl.id)}
				<button
					type="button"
					class="level-btn"
					class:active={activeLevel === idx}
					onclick={() => jumpToLevel(idx)}
				>
					<span class="lvl-code">{lvl.code}</span>
					<span class="lvl-elev">{lvl.elev}</span>
				</button>
			{/each}
		</nav>
	</header>

	<!-- ACT I: Coastal Residence Monograph Hero -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-layout">
			<div class="hero-text">
				<p class="arch-kicker">ARCHITECTURAL MONOGRAPH · 38.37°N 8.78°W</p>
				<h1 class="arch-h1">
					<span class="clip-row"><span class="arch-line">HORIZON CAST IN</span></span>
					<span class="clip-row"><span class="arch-line brass-italic">CONCRETE &amp; BRASS</span></span>
				</h1>
				<p class="arch-lead">
					Cantilevered eleven meters over Atlantic limestone cliffs, Casa Salina pairs raw
					board-formed coastal concrete with hand-brushed marine brass louvers that calibrate
					the sun from dawn mist to amber dusk.
				</p>

				<div class="hero-specs">
					<div>
						<span class="meta-k">FLOOR AREA</span>
						<span class="meta-v">780 SQM · 3 LEVELS</span>
					</div>
					<div>
						<span class="meta-k">ACTIVE DATUM</span>
						<span class="meta-v brass-val">{LEVELS[activeLevel]?.code} · {LEVELS[activeLevel]?.elev}</span>
					</div>
					<div>
						<span class="meta-k">STRUCTURE</span>
						<span class="meta-v">POST-TENSIONED SLAB</span>
					</div>
				</div>

				<div class="hero-cta-wrap">
					<button type="button" class="brass-cta" onclick={() => jumpToLevel(1)}>
						REVEAL CROSS-SECTION ↓
					</button>
					<button type="button" class="ghost-cta" onclick={() => jumpToLevel(2)}>
						DAYLIGHT SHUTTER →
					</button>
				</div>
			</div>

			<!-- Elevation Blueprint Specimen -->
			<div class="hero-blueprint-card">
				<div class="brass-sweep" aria-hidden="true"></div>
				<div class="card-bar">
					<span>SOUTH ELEVATION · SCALE 1:100</span>
					<span>+8.80 M DATUM</span>
				</div>
				<div class="blueprint-wrap">
					<svg class="arch-svg" viewBox="0 0 560 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
						<defs>
							<linearGradient id="coastal-sky" x1="0%" y1="0%" x2="0%" y2="100%">
								<stop offset="0%" stop-color="#22201d" />
								<stop offset="65%" stop-color="#312c25" />
								<stop offset="100%" stop-color="#191816" />
							</linearGradient>
							<linearGradient id="brass-grad" x1="0%" y1="0%" x2="100%" y2="0%">
								<stop offset="0%" stop-color="#b49257" />
								<stop offset="50%" stop-color="#e3c88e" />
								<stop offset="100%" stop-color="#9e7d46" />
							</linearGradient>
						</defs>
						<rect width="560" height="360" fill="url(#coastal-sky)" />
						<!-- Solar azimuth arc -->
						<path
							class="sun-azimuth-arc"
							d="M40 245 Q280 28 520 245"
							fill="none"
							stroke="#d8ba7c"
							stroke-opacity="0.45"
							stroke-width="1.2"
							stroke-dasharray="6 6"
						/>
						<!-- Elevation datum hairlines -->
						<g stroke="#d8ba7c" stroke-opacity="0.22" stroke-width="0.8">
							<line x1="0" y1="118" x2="560" y2="118" />
							<line x1="0" y1="196" x2="560" y2="196" />
							<line x1="0" y1="274" x2="560" y2="274" />
						</g>
						<!-- Cantilevered concrete upper slab -->
						<rect x="76" y="118" width="408" height="22" fill="#8b877f" />
						<rect x="76" y="140" width="408" height="4" fill="url(#brass-grad)" />
						<!-- Living pavilion glass & brushed brass louvers -->
						<rect x="120" y="144" width="320" height="52" fill="#2c2924" stroke="#6f6a62" stroke-width="1" />
						{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as fin (fin)}
							<line
								x1={144 + fin * 27}
								y1="144"
								x2={144 + fin * 27}
								y2="196"
								stroke="#d4b578"
								stroke-opacity="0.65"
								stroke-width="2"
							/>
						{/each}
						<!-- Lower plinth & cantilevered cliff base -->
						<rect x="110" y="196" width="340" height="24" fill="#6f6b64" />
						<polygon points="0,274 220,274 252,220 432,220 458,274 560,274 560,360 0,360" fill="#171614" />
						<line x1="0" y1="306" x2="560" y2="306" stroke="#d8ba7c" stroke-opacity="0.28" stroke-dasharray="14 8" />
					</svg>
				</div>
				<div class="card-bar bottom-bar">
					<span>BOARD-FORMED CONCRETE · MARINE BRASS</span>
					<span>COMPORTA, PT</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Scrubbed Elevation Cross-Section Reveal -->
	<section id="sec-elevation" class="sec-elevation">
		<div class="elevation-inner">
			<div class="elevation-head">
				<div>
					<p class="arch-kicker">LEVEL L-01 · SCRUBBED CROSS-SECTION REVEAL</p>
					<h2 class="section-h2">Structural <span class="brass-italic">Section Cut A–A</span></h2>
				</div>
				<span class="reveal-chip">SECTION REVEAL {sectionRevealPct}%</span>
			</div>

			<div class="cross-section-stage">
				<!-- Base wireframe elevation -->
				<div class="section-base-layer">
					<svg class="arch-svg" viewBox="0 0 960 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
						<rect width="960" height="320" fill="#161513" />
						<g stroke="#d4b578" stroke-opacity="0.25" stroke-width="1" fill="none">
							<rect x="90" y="72" width="780" height="28" />
							<rect x="160" y="100" width="620" height="96" />
							<rect x="130" y="196" width="700" height="32" />
							<line x1="220" y1="228" x2="220" y2="300" />
							<line x1="480" y1="228" x2="480" y2="300" />
							<line x1="740" y1="228" x2="740" y2="300" />
						</g>
					</svg>
				</div>

				<!-- Scrub-revealed solid architectural cut -->
				<div class="section-cut-layer">
					<svg class="arch-svg" viewBox="0 0 960 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
						<rect width="960" height="320" fill="#211f1c" />
						<!-- Roof slab + skylight oculus -->
						<rect x="90" y="72" width="320" height="28" fill="#8b867d" />
						<rect x="490" y="72" width="380" height="28" fill="#8b867d" />
						<polygon points="410,72 490,72 540,196 360,196" fill="#d8ba7c" fill-opacity="0.16" />
						<!-- Interior gallery & brass partitions -->
						<rect x="160" y="100" width="620" height="96" fill="#2c2822" stroke="#d4b578" stroke-width="1.2" />
						<rect x="310" y="100" width="12" height="96" fill="#c9a868" />
						<rect x="618" y="100" width="12" height="96" fill="#c9a868" />
						<!-- Floor slab & concrete piers -->
						<rect x="130" y="196" width="700" height="32" fill="#77736b" />
						<rect x="208" y="228" width="24" height="84" fill="#5e5a53" />
						<rect x="468" y="228" width="24" height="84" fill="#5e5a53" />
						<rect x="728" y="228" width="24" height="84" fill="#5e5a53" />
					</svg>
				</div>
			</div>

			<div class="section-spec-grid">
				{#each SECTION_SPECS as spec (spec.code)}
					<div class="section-spec-card">
						<span class="meta-k">{spec.code} · {spec.label}</span>
						<span class="meta-v">{spec.val}</span>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- ACT III: Pinned Before/After Daylight Comparison Shutter -->
	<section id="sec-shutter" class="sec-shutter">
		<div class="shutter-inner">
			<div class="shutter-header">
				<div>
					<p class="arch-kicker">LEVEL L-02 · PINNED DAYLIGHT COMPARISON SHUTTER</p>
					<h2 class="section-h2">Dawn Mist <span class="brass-italic">vs. Atlantic Dusk</span></h2>
				</div>

				<div class="shutter-controls">
					<button
						type="button"
						class="shutter-preset"
						class:active={shutterPct < 35}
						onclick={() => (shutterPct = 18)}
					>
						06:30 DAWN
					</button>
					<button
						type="button"
						class="shutter-preset"
						class:active={shutterPct >= 35 && shutterPct <= 65}
						onclick={() => (shutterPct = 50)}
					>
						50 / 50 SPLIT
					</button>
					<button
						type="button"
						class="shutter-preset"
						class:active={shutterPct > 65}
						onclick={() => (shutterPct = 84)}
					>
						18:45 DUSK
					</button>
				</div>
			</div>

			<div class="shutter-frame">
				<!-- AFTER layer: Golden Atlantic Dusk -->
				<div class="daylight-panel dusk-panel">
					<span class="daylight-badge right-badge">18:45 · GOLDEN ATLANTIC DUSK · 2900K</span>
					<div class="pavilion-silhouette">
						<div class="pavilion-roof"></div>
						<div class="pavilion-glow dusk-glow"></div>
						<div class="pavilion-deck"></div>
					</div>
				</div>

				<!-- BEFORE layer: Dawn Marine Mist (clipped by brushed-brass shutter) -->
				<div
					class="daylight-panel dawn-panel"
					style={`clip-path: inset(0 ${100 - shutterPct}% 0 0)`}
				>
					<span class="daylight-badge left-badge">06:30 · DAWN MARINE MIST · 6400K</span>
					<div class="pavilion-silhouette">
						<div class="pavilion-roof"></div>
						<div class="pavilion-glow dawn-glow"></div>
						<div class="pavilion-deck"></div>
					</div>
				</div>

				<!-- Brushed Brass Divider Handle -->
				<div class="brass-shutter-bar" style={`left: ${shutterPct}%`} aria-hidden="true">
					<span class="shutter-knob">{shutterPct}%</span>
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

	.concrete-shell {
		--bg-dark: oklch(0.14 0.008 78);
		--concrete: oklch(0.2 0.01 80);
		--sand: oklch(0.91 0.012 82);
		--muted: oklch(0.65 0.012 80);
		--brass: oklch(0.76 0.11 80);
		--hairline: oklch(0.76 0.11 80 / 0.28);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background:
			radial-gradient(ellipse 75% 45% at 80% 0%, oklch(0.26 0.03 78 / 0.4), transparent 65%),
			var(--bg-dark);
		color: var(--sand);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.arch-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.14 0.008 78 / 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--hairline);
	}

	.brand-id {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.brass-monogram {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1px solid var(--brass);
		color: var(--brass);
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 0.95rem;
		font-weight: 600;
	}

	.brand-main {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: 0.18em;
	}

	.brand-loc {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.level-indicator {
		display: flex;
		gap: 0.35rem;
	}

	.level-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--hairline);
		background: oklch(0.18 0.01 80 / 0.85);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		cursor: pointer;
	}

	.level-btn.active {
		background: linear-gradient(135deg, oklch(0.79 0.115 80), oklch(0.66 0.1 76));
		color: oklch(0.12 0.008 78);
		border-color: var(--brass);
		font-weight: 700;
	}

	.lvl-elev {
		display: none;
	}

	/* Act I Hero */
	.sec-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--hairline);
	}

	.hero-layout {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.arch-kicker {
		margin: 0 0 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.16em;
		color: var(--brass);
	}

	.arch-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2.4rem, 10vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.02em;
	}

	.clip-row {
		display: block;
		overflow: hidden;
	}

	.arch-line {
		display: inline-block;
	}

	.brass-italic {
		font-style: italic;
		color: var(--brass);
	}

	.arch-lead {
		margin: 1.1rem 0 0;
		max-width: 46ch;
		font-size: 0.95rem;
		line-height: 1.62;
		color: oklch(0.76 0.012 80);
	}

	.hero-specs {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--hairline);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.meta-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.13em;
		color: var(--muted);
	}

	.meta-v {
		display: block;
		margin-top: 0.18rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--sand);
	}

	.brass-val {
		color: var(--brass);
	}

	.hero-cta-wrap {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.brass-cta,
	.ghost-cta {
		min-height: 46px;
		padding: 0.7rem 1.25rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.brass-cta {
		border: 1px solid var(--brass);
		background: linear-gradient(135deg, oklch(0.79 0.115 80), oklch(0.65 0.1 76));
		color: oklch(0.12 0.008 78);
		font-weight: 700;
	}

	.ghost-cta {
		border: 1px solid var(--hairline);
		background: transparent;
		color: var(--sand);
	}

	.hero-blueprint-card {
		position: relative;
		overflow: hidden;
		border: 1px solid var(--hairline);
		background: var(--concrete);
		box-shadow: 0 28px 65px oklch(0.04 0.005 78 / 0.75);
	}

	.brass-sweep {
		position: absolute;
		inset: 0;
		width: 40%;
		background: linear-gradient(90deg, transparent, oklch(0.82 0.11 80 / 0.14), transparent);
		pointer-events: none;
		z-index: 2;
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.55rem 0.85rem;
		border-bottom: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.63rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.bottom-bar {
		border-bottom: none;
		border-top: 1px solid var(--hairline);
		color: var(--brass);
	}

	.blueprint-wrap {
		padding: 0.65rem;
	}

	.arch-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	/* Act II Elevation Cross-Section */
	.sec-elevation {
		padding: 4rem 1rem;
		border-bottom: 1px solid var(--hairline);
	}

	.elevation-inner {
		max-width: 1340px;
		margin: 0 auto;
	}

	.elevation-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.section-h2 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2rem, 6vw, 3.4rem);
		line-height: 1;
	}

	.reveal-chip {
		padding: 0.4rem 0.75rem;
		border: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--brass);
	}

	.cross-section-stage {
		position: relative;
		border: 1px solid var(--hairline);
		overflow: hidden;
	}

	.section-cut-layer {
		position: absolute;
		inset: 0;
	}

	.section-spec-grid {
		margin-top: 1.25rem;
		display: grid;
		gap: 0.75rem;
	}

	.section-spec-card {
		padding: 0.9rem 1rem;
		border: 1px solid var(--hairline);
		background: var(--concrete);
	}

	/* Act III Daylight Shutter */
	.sec-shutter {
		padding: 4rem 1rem 5rem;
	}

	.shutter-inner {
		max-width: 1340px;
		margin: 0 auto;
	}

	.shutter-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.shutter-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.shutter-preset {
		min-height: 44px;
		padding: 0.45rem 0.8rem;
		border: 1px solid var(--hairline);
		background: var(--concrete);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		cursor: pointer;
	}

	.shutter-preset.active {
		border-color: var(--brass);
		color: var(--brass);
		background: oklch(0.76 0.11 80 / 0.12);
	}

	.shutter-frame {
		position: relative;
		aspect-ratio: 16 / 9;
		min-height: 260px;
		border: 1px solid var(--hairline);
		overflow: hidden;
	}

	.daylight-panel {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		padding: 1.5rem;
	}

	.dusk-panel {
		background: linear-gradient(180deg, oklch(0.24 0.05 45) 0%, oklch(0.46 0.12 58) 55%, oklch(0.18 0.02 60) 100%);
	}

	.dawn-panel {
		background: linear-gradient(180deg, oklch(0.32 0.03 235) 0%, oklch(0.58 0.035 225) 55%, oklch(0.22 0.015 240) 100%);
	}

	.daylight-badge {
		position: absolute;
		top: 0.85rem;
		padding: 0.35rem 0.65rem;
		background: oklch(0.12 0.008 78 / 0.82);
		border: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--sand);
	}

	.left-badge {
		left: 0.85rem;
	}

	.right-badge {
		right: 0.85rem;
	}

	.pavilion-silhouette {
		width: min(82%, 760px);
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.pavilion-roof {
		height: 18px;
		background: oklch(0.22 0.01 80);
		border-bottom: 3px solid var(--brass);
	}

	.pavilion-glow {
		height: 92px;
		margin: 0 6%;
		border-left: 8px solid oklch(0.2 0.01 80);
		border-right: 8px solid oklch(0.2 0.01 80);
	}

	.dusk-glow {
		background: linear-gradient(180deg, oklch(0.84 0.14 75 / 0.72), oklch(0.62 0.12 60 / 0.35));
	}

	.dawn-glow {
		background: linear-gradient(180deg, oklch(0.86 0.03 220 / 0.55), oklch(0.65 0.03 225 / 0.25));
	}

	.pavilion-deck {
		height: 24px;
		background: oklch(0.16 0.008 78);
	}

	.brass-shutter-bar {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 2px;
		background: var(--brass);
		z-index: 5;
		pointer-events: none;
	}

	.shutter-knob {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		padding: 0.3rem 0.5rem;
		background: var(--brass);
		color: oklch(0.12 0.008 78);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		font-weight: 700;
	}

	@media (min-width: 768px) {
		.arch-header {
			padding: 0.85rem 2.25rem;
		}

		.brand-loc,
		.lvl-elev {
			display: inline;
		}

		.sec-hero {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-layout {
			grid-template-columns: 1fr 1.05fr;
			gap: 3.25rem;
		}

		.section-spec-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.sec-shutter {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.shutter-inner {
			width: 100%;
		}

		.shutter-frame {
			max-height: 62dvh;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.brass-cta:hover {
			filter: brightness(1.08);
		}

		.ghost-cta:hover,
		.level-btn:hover,
		.shutter-preset:hover {
			border-color: var(--brass);
		}
	}
</style>
