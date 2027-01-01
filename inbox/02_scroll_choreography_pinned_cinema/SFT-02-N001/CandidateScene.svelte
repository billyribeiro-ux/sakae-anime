<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource/instrument-serif/400-italic.css';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import type { Attachment } from 'svelte/attachments';

	interface ArchivalReel {
		id: string;
		code: string;
		title: string;
		director: string;
		year: string;
		gauge: string;
		stock: string;
		ratio: string;
		framesRestored: string;
		density: string;
		notes: string;
		palette: [string, string, string];
		waveform: number[];
	}

	const REELS: ArchivalReel[] = [
		{
			id: 'reel-01',
			code: 'CV-1962-A',
			title: 'La Traversée Nocturne',
			director: 'Henriette Delacroix',
			year: '1962',
			gauge: '35mm Nitrate',
			stock: 'Kodak Double-X 5222',
			ratio: '1.66:1',
			framesRestored: '142,840',
			density: '2.18 Dmax',
			notes: 'Wet-gate 4K scan from original camera negative; silver-halide grain curve preserved across night exterior reels.',
			palette: ['oklch(24% 0.015 55)', 'oklch(52% 0.08 55)', 'oklch(76% 0.13 58)'],
			waveform: [22, 48, 34, 72, 61, 88, 52, 40, 79, 64, 30, 58]
		},
		{
			id: 'reel-02',
			code: 'CV-1968-B',
			title: 'Les Quais de Brume',
			director: 'Marcelin Roche',
			year: '1968',
			gauge: '35mm Acetate',
			stock: 'Ilford FP4 Cine',
			ratio: '1.85:1',
			framesRestored: '118,320',
			density: '2.04 Dmax',
			notes: 'Stabilized shrunken perforations (+0.65% pitch compensation) and optical soundtrack de-hissed at 96kHz.',
			palette: ['oklch(20% 0.012 245)', 'oklch(44% 0.05 235)', 'oklch(74% 0.09 65)'],
			waveform: [38, 62, 55, 41, 84, 76, 49, 66, 91, 52, 44, 68]
		},
		{
			id: 'reel-03',
			code: 'CV-1974-C',
			title: 'Chambre Claire IV',
			director: 'Soline Vasseur',
			year: '1974',
			gauge: '35mm Techniscope',
			stock: 'Eastman 5247',
			ratio: '2.35:1',
			framesRestored: '168,910',
			density: '2.31 Dmax',
			notes: 'Two-perf anamorphic desqueeze calibrated against archival tungsten print timing sheets from Laboratoire Éclair.',
			palette: ['oklch(22% 0.02 35)', 'oklch(48% 0.09 42)', 'oklch(78% 0.14 55)'],
			waveform: [18, 35, 68, 82, 45, 59, 93, 71, 38, 62, 74, 42]
		},
		{
			id: 'reel-04',
			code: 'CV-1979-D',
			title: 'Chronique du Silo',
			director: 'Étienne Moreau-Vial',
			year: '1979',
			gauge: '35mm Tri-X',
			stock: 'Orwo UN54',
			ratio: '1.37:1',
			framesRestored: '96,450',
			density: '2.42 Dmax',
			notes: 'High-contrast silver print matched via custom 1D archival LUT; splice shadows retained as provenance markers.',
			palette: ['oklch(19% 0.01 260)', 'oklch(40% 0.03 80)', 'oklch(72% 0.11 60)'],
			waveform: [44, 78, 60, 29, 53, 86, 68, 41, 73, 89, 51, 36]
		}
	];

	let activeIndex = $state(0);
	let scrollProgress = $state(0);
	let manualFlipped = $state(false);
	let frameCount = $state(10842);
	let reducedMotion = $state(false);
	let cardHoverTilt = $state({ rx: 0, ry: 0 });
	let stageEl: HTMLElement | null = null;
	let heroFlipCardEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const activeReel = $derived(REELS[activeIndex] ?? REELS[0]);
	const timecode = $derived.by(() => {
		const totalFrames = frameCount;
		const f = totalFrames % 24;
		const totalSec = Math.floor(totalFrames / 24);
		const s = totalSec % 60;
		const m = Math.floor(totalSec / 60) % 60;
		const h = Math.floor(totalSec / 3600);
		const pad = (n: number) => String(n).padStart(2, '0');
		return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
	});

	function jumpToReel(index: number) {
		activeIndex = index;
		manualFlipped = !manualFlipped;
		if (stageEl && !reducedMotion) {
			const target = stageEl.querySelector<HTMLElement>(`[data-reel-anchor="${index}"]`);
			if (target && lenisInstance) {
				lenisInstance.scrollTo(target, { offset: -24, duration: 1.05 });
			}
		}
	}

	function toggleHeroPlate() {
		manualFlipped = !manualFlipped;
		if (heroFlipCardEl && !reducedMotion) {
			gsap.to(heroFlipCardEl, {
				rotateY: manualFlipped ? 180 : 0,
				duration: 0.9,
				ease: 'power3.inOut',
				overwrite: 'auto'
			});
		}
	}

	function handlePlatePointerMove(event: PointerEvent) {
		if (reducedMotion || event.pointerType !== 'mouse') return;
		const el = event.currentTarget as HTMLElement;
		const rect = el.getBoundingClientRect();
		const nx = (event.clientX - rect.left) / rect.width - 0.5;
		const ny = (event.clientY - rect.top) / rect.height - 0.5;
		cardHoverTilt = { rx: -ny * 10, ry: nx * 12 };
	}

	function handlePlatePointerLeave() {
		cardHoverTilt = { rx: 0, ry: 0 };
	}

	const attachCinemaRig: Attachment<HTMLElement> = (node) => {
		stageEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const handleMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', handleMotionChange);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', handleMotionChange);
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
			mq.removeEventListener('change', handleMotionChange);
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
		heroFlipCardEl = node.querySelector<HTMLElement>('[data-hero-flip]');

		let mm: gsap.MatchMedia | null = null;
		const ctx = gsap.context(() => {
			mm = gsap.matchMedia();

			mm.add('(min-width: 1024px)', () => {
				const cards = gsap.utils.toArray<HTMLElement>('[data-flip-card]', node);
				cards.forEach((card, idx) => {
					const inner = card.querySelector<HTMLElement>('[data-flip-inner]');
					const glare = card.querySelector<HTMLElement>('[data-flip-glare]');
					if (!inner) return;

					gsap.fromTo(
						inner,
						{ rotateY: -18, rotateX: 8, y: 24 },
						{
							rotateY: 180,
							rotateX: 0,
							y: 0,
							ease: 'none',
							scrollTrigger: {
								trigger: card,
								start: 'top 78%',
								end: 'bottom 24%',
								scrub: 0.65,
								onEnter: () => {
									activeIndex = idx;
								},
								onEnterBack: () => {
									activeIndex = idx;
								}
							}
						}
					);

					if (glare) {
						gsap.fromTo(
							glare,
							{ xPercent: -120, opacity: 0.1 },
							{
								xPercent: 140,
								opacity: 0.45,
								ease: 'none',
								scrollTrigger: {
									trigger: card,
									start: 'top 80%',
									end: 'bottom 20%',
									scrub: 0.5
								}
							}
						);
					}
				});

				const track = node.querySelector<HTMLElement>('[data-pinned-vault]');
				const heroInner = node.querySelector<HTMLElement>('[data-hero-flip]');
				if (track && heroInner) {
					gsap.to(heroInner, {
						rotateY: 180,
						ease: 'none',
						scrollTrigger: {
							trigger: track,
							start: 'top top',
							end: 'bottom bottom',
							scrub: 0.55,
							onUpdate: (self) => {
								scrollProgress = self.progress;
								const idx = Math.min(REELS.length - 1, Math.floor(self.progress * REELS.length));
								activeIndex = idx;
							}
						}
					});
				}
			});

			mm.add('(max-width: 1023px)', () => {
				const cards = gsap.utils.toArray<HTMLElement>('[data-flip-card]', node);
				cards.forEach((card, idx) => {
					const inner = card.querySelector<HTMLElement>('[data-flip-inner]');
					if (!inner) return;
					gsap.fromTo(
						inner,
						{ rotateY: 0, y: 18 },
						{
							rotateY: 180,
							y: 0,
							ease: 'none',
							scrollTrigger: {
								trigger: card,
								start: 'top 82%',
								end: 'bottom 32%',
								scrub: 0.5,
								onEnter: () => {
									activeIndex = idx;
								},
								onEnterBack: () => {
									activeIndex = idx;
								}
							}
						}
					);
				});
			});

			// Subtle live gate projection breath on hero card so initial load feels alive
			if (heroFlipCardEl) {
				gsap.to(heroFlipCardEl, {
					rotateY: 14,
					rotateX: -3,
					duration: 2.6,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1
				});
			}
		}, node);

		let disposed = false;
		let lastFrameTick = 0;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			const timeMs = timeSec * 1000;
			lenis.raf(timeMs);
			if (timeMs - lastFrameTick >= 41.6) {
				lastFrameTick = timeMs;
				frameCount += 1;
			}
		};
		gsap.ticker.add(onTick);

		return () => {
			disposed = true;
			gsap.ticker.remove(onTick);
			mm?.revert();
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			heroFlipCardEl = null;
			stageEl = null;
		};
	}
</script>

<div class="cinema-root" {@attach attachCinemaRig}>
	<div class="grain-layer" aria-hidden="true"></div>

	<header class="topbar">
		<div class="brand-lockup">
			<span class="aperture-mark" aria-hidden="true"></span>
			<div class="brand-copy">
				<span class="brand-name">Cinematek Varda</span>
				<span class="brand-sub">35MM ARCHIVAL RESTORATION VAULT · PARIS</span>
			</div>
		</div>

		<div class="telemetry-strip">
			<span class="mono-pill">TC {timecode}</span>
			<span class="mono-pill accent">REEL 0{activeIndex + 1} / 0{REELS.length}</span>
			<span class="mono-pill hide-sm">{Math.round(scrollProgress * 100)}% SCRUB</span>
		</div>
	</header>

	<section class="hero-vault" data-pinned-vault>
		<div class="hero-grid">
			<div class="hero-editorial">
				<div class="eyebrow">
					<span class="dot"></span>
					<span>CATALOGUE NO. 1962—1979 · SILVER GELATIN PRESERVATION</span>
				</div>

				<h1 class="display-title">
					Nitrate Memory,<br />
					<em>Reversibly</em> Framed.
				</h1>

				<p class="lead-copy">
					Scroll to rotate each 35mm restoration plate through its 180° optical axis—from raw
					contact-print positive to calibrated laboratory timing sheet and silver-halide densitometry.
				</p>

				<div class="control-row" role="group" aria-label="Archival reel controls">
					<button type="button" class="cta-btn primary" onclick={toggleHeroPlate}>
						<span>{manualFlipped ? 'Return to Positive Frame' : 'Inspect Lab Timing Back'}</span>
						<span class="btn-arrow" aria-hidden="true">↻</span>
					</button>

					<div class="chapter-pills">
						{#each REELS as reel, idx (reel.id)}
							{const isCurrent = $derived(idx === activeIndex)}
							<button
								type="button"
								class={['chapter-btn', { active: isCurrent }]}
								onclick={() => jumpToReel(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="spec-bar">
					<div class="spec-cell">
						<dt>ACTIVE TITLE</dt>
						<dd>{activeReel.title}</dd>
					</div>
					<div class="spec-cell">
						<dt>FILM STOCK</dt>
						<dd>{activeReel.stock}</dd>
					</div>
					<div class="spec-cell">
						<dt>DENSITY PEAK</dt>
						<dd>{activeReel.density}</dd>
					</div>
					<div class="spec-cell">
						<dt>FRAMES SCANNED</dt>
						<dd>{activeReel.framesRestored}</dd>
					</div>
				</dl>
			</div>

			<div
				class="hero-stage"
				onpointermove={handlePlatePointerMove}
				onpointerleave={handlePlatePointerLeave}
				role="region"
				aria-label="Interactive 35mm archival flip plate"
			>
				<div class="sprocket-rail left" aria-hidden="true">
					{#each Array.from({ length: 10 }) as _, i (i)}
						<span class="sprocket"></span>
					{/each}
				</div>

				<div
					class="plate-perspective"
					style:--tilt-x="{cardHoverTilt.rx}deg"
					style:--tilt-y="{cardHoverTilt.ry}deg"
				>
					<div
						class={['flip-card-inner', { 'is-flipped': manualFlipped }]}
						data-hero-flip
					>
						<!-- FRONT: 35mm Contact Positive -->
						<div class="plate-face plate-front">
							<div class="plate-header">
								<span>{activeReel.code}</span>
								<span>{activeReel.ratio} · {activeReel.year}</span>
							</div>

							<div
								class="film-frame-art"
								style:--c0={activeReel.palette[0]}
								style:--c1={activeReel.palette[1]}
								style:--c2={activeReel.palette[2]}
							>
								<svg viewBox="0 0 420 260" class="frame-svg" aria-hidden="true">
									<defs>
										<radialGradient id="spot-varda" cx="56%" cy="38%" r="64%">
											<stop offset="0%" stop-color="oklch(82% 0.12 60)" stop-opacity="0.72" />
											<stop offset="48%" stop-color="oklch(38% 0.05 55)" stop-opacity="0.48" />
											<stop offset="100%" stop-color="oklch(11% 0.01 260)" stop-opacity="0.96" />
										</radialGradient>
										<linearGradient id="beam-varda" x1="0" y1="0" x2="1" y2="1">
											<stop offset="0%" stop-color="oklch(92% 0.04 75)" stop-opacity="0.28" />
											<stop offset="100%" stop-color="oklch(14% 0.01 260)" stop-opacity="0" />
										</linearGradient>
									</defs>
									<rect width="420" height="260" fill="url(#spot-varda)" />
									<polygon points="40,260 190,18 265,18 390,260" fill="url(#beam-varda)" />
									<!-- Architectural noir columns & horizon -->
									<rect x="0" y="182" width="420" height="78" fill="oklch(10% 0.008 260)" opacity="0.86" />
									<rect x="46" y="34" width="26" height="168" fill="oklch(12% 0.01 260)" opacity="0.82" />
									<rect x="342" y="24" width="32" height="178" fill="oklch(11% 0.01 260)" opacity="0.88" />
									<!-- Optical registration reticule -->
									<circle cx="210" cy="122" r="56" fill="none" stroke="oklch(88% 0.06 65)" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.72" />
									<circle cx="210" cy="122" r="22" fill="none" stroke="oklch(92% 0.02 80)" stroke-width="0.8" opacity="0.6" />
									<line x1="138" y1="122" x2="282" y2="122" stroke="oklch(90% 0.05 65)" stroke-width="0.7" opacity="0.5" />
									<line x1="210" y1="54" x2="210" y2="190" stroke="oklch(90% 0.05 65)" stroke-width="0.7" opacity="0.5" />
									<!-- Framing crop brackets -->
									<path d="M18 32 V16 H38 M382 16 H402 V32 M18 228 V244 H38 M382 244 H402 V228" fill="none" stroke="oklch(92% 0.02 80)" stroke-width="1.2" opacity="0.65" />
								</svg>
								<div class="frame-caption">
									<span class="frame-title">{activeReel.title}</span>
									<span class="frame-dir">Dir. {activeReel.director}</span>
								</div>
							</div>

							<div class="plate-footer">
								<span>{activeReel.gauge}</span>
								<span class="optical-wave" aria-hidden="true">
									{#each activeReel.waveform as bar, i (i)}
										<i style:height="{Math.max(18, bar)}%"></i>
									{/each}
								</span>
								<span>GATE 24.00 FPS</span>
							</div>
						</div>

						<!-- BACK: Photometric Timing Sheet -->
						<div class="plate-face plate-back">
							<div class="plate-header">
								<span>LAB TIMING SHEET</span>
								<span>{activeReel.code} · REV. B</span>
							</div>

							<div class="back-body">
								<h2 class="back-title">{activeReel.title}</h2>
								<p class="back-notes">{activeReel.notes}</p>

								<div class="curve-box" aria-hidden="true">
									<svg viewBox="0 0 360 96" class="curve-svg">
										<path
											d="M8 84 C70 82, 118 68, 176 42 C228 19, 286 14, 352 12"
											fill="none"
											stroke="oklch(75% 0.14 58)"
											stroke-width="2"
										/>
										<path
											d="M8 88 C90 84, 150 72, 210 50 C268 28, 314 22, 352 19"
											fill="none"
											stroke="oklch(86% 0.02 80)"
											stroke-width="1"
											stroke-dasharray="3 3"
											opacity="0.65"
										/>
										<line x1="8" y1="88" x2="352" y2="88" stroke="oklch(45% 0.02 70)" stroke-width="1" />
									</svg>
									<span class="curve-label">H&amp;D CHARACTERISTIC DENSITY CURVE · {activeReel.density}</span>
								</div>

								<div class="back-metrics">
									<div><span>STOCK</span><strong>{activeReel.stock}</strong></div>
									<div><span>RATIO</span><strong>{activeReel.ratio}</strong></div>
									<div><span>FRAMES</span><strong>{activeReel.framesRestored}</strong></div>
								</div>
							</div>

							<div class="plate-footer">
								<span>WET-GATE 4K</span>
								<span>ARCHIVAL PROVENANCE VERIFIED</span>
							</div>
						</div>
					</div>
				</div>

				<div class="sprocket-rail right" aria-hidden="true">
					{#each Array.from({ length: 10 }) as _, i (i)}
						<span class="sprocket"></span>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<section class="reel-sequence" aria-label="Scroll-scrubbed 3D card-flip archive">
		<div class="section-head">
			<span class="eyebrow-tag">02 · SCROLL-DRIVEN 180° PLATE FLIP SEQUENCE</span>
			<h2>Four Restored Reels — Scrub Through Positive &amp; Photometric Back</h2>
		</div>

		<div class="cards-stack">
			{#each REELS as reel, idx (reel.id)}
				<article
					class="reel-card-wrap"
					data-flip-card
					data-reel-anchor={idx}
				>
					<div class="reel-meta-col">
						<span class="reel-index">REEL 0{idx + 1}</span>
						<h3>{reel.title}</h3>
						<p class="reel-sub">{reel.director} · {reel.year} · {reel.gauge}</p>
						<p class="reel-desc">{reel.notes}</p>
						<div class="reel-tags">
							<span>{reel.stock}</span>
							<span>{reel.ratio}</span>
							<span>{reel.density}</span>
						</div>
					</div>

					<div class="reel-3d-stage">
						<div class="reel-flip-inner" data-flip-inner>
							<div class="plate-face plate-front compact">
								<div class="flip-glare" data-flip-glare aria-hidden="true"></div>
								<div class="plate-header">
									<span>{reel.code}</span>
									<span>POSITIVE CONTACT</span>
								</div>
								<div
									class="compact-visual"
									style:--c0={reel.palette[0]}
									style:--c1={reel.palette[1]}
									style:--c2={reel.palette[2]}
								>
									<span class="big-num">0{idx + 1}</span>
									<div class="compact-caption">
										<strong>{reel.title}</strong>
										<span>{reel.framesRestored} frames · {reel.ratio}</span>
									</div>
								</div>
								<div class="plate-footer">
									<span>{reel.stock}</span>
									<span>SCROLL TO FLIP 180°</span>
								</div>
							</div>

							<div class="plate-face plate-back compact">
								<div class="plate-header">
									<span>TIMING SHEET · {reel.code}</span>
									<span>{reel.density}</span>
								</div>
								<div class="compact-back-body">
									<p>{reel.notes}</p>
									<div class="mini-bars" aria-hidden="true">
										{#each reel.waveform as bar, bIdx (bIdx)}
											<span style:height="{bar}%"></span>
										{/each}
									</div>
								</div>
								<div class="plate-footer">
									<span>LABORATOIRE VARDA</span>
									<span>VERIFIED MASTER</span>
								</div>
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.cinema-root {
		--bg: oklch(10% 0.008 260);
		--surface: oklch(14% 0.01 255);
		--surface-raised: oklch(17.5% 0.012 250);
		--ink: oklch(93% 0.015 80);
		--ink-muted: oklch(72% 0.014 75);
		--amber: oklch(74% 0.14 58);
		--amber-soft: oklch(74% 0.14 58 / 0.18);
		--rule: oklch(93% 0.015 80 / 0.14);
		--font-serif: 'Instrument Serif', Georgia, serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		position: relative;
		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(1100px 620px at 78% 14%, oklch(24% 0.035 55 / 0.35), transparent 64%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.grain-layer {
		pointer-events: none;
		position: fixed;
		inset: 0;
		z-index: 40;
		opacity: 0.05;
		background-image: radial-gradient(oklch(95% 0.01 80) 0.6px, transparent 0.6px);
		background-size: 4px 4px;
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(10% 0.008 260 / 0.88);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		min-width: 0;
	}

	.aperture-mark {
		width: 1.55rem;
		height: 1.55rem;
		border-radius: 50%;
		border: 1.5px solid var(--amber);
		box-shadow: inset 0 0 0 4px var(--bg), inset 0 0 0 5.5px var(--ink-muted);
		flex-shrink: 0;
	}

	.brand-copy {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.brand-name {
		font-family: var(--font-serif);
		font-size: 1.25rem;
		line-height: 1;
		letter-spacing: 0.01em;
	}

	.brand-sub {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		color: var(--ink-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.telemetry-strip {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		flex-shrink: 0;
	}

	.mono-pill {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.06em;
		padding: 0.32rem 0.58rem;
		border: 1px solid var(--rule);
		border-radius: 2px;
		background: var(--surface);
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.mono-pill.accent {
		color: var(--amber);
		border-color: oklch(74% 0.14 58 / 0.4);
		background: var(--amber-soft);
	}

	.hide-sm {
		display: none;
	}

	.hero-vault {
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

	.hero-editorial {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		color: var(--amber);
	}

	.dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--amber);
		flex-shrink: 0;
	}

	.display-title {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.6rem, 6.4vw, 5.1rem);
		line-height: 0.96;
		letter-spacing: -0.02em;
		min-height: 2.05em;
	}

	.display-title em {
		font-style: italic;
		color: var(--amber);
	}

	.lead-copy {
		margin: 0;
		max-width: 48ch;
		min-height: 4.8em;
		font-size: clamp(0.95rem, 1.3vw, 1.08rem);
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.control-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}

	.cta-btn {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.74rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		border: 1px solid var(--amber);
		background: var(--amber);
		color: oklch(12% 0.01 260);
		font-weight: 600;
		border-radius: 2px;
		cursor: pointer;
		transition: background 180ms ease, color 180ms ease, transform 180ms ease;
	}

	.chapter-pills {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}

	.chapter-btn {
		min-width: 44px;
		min-height: 44px;
		border: 1px solid var(--rule);
		background: var(--surface);
		color: var(--ink-muted);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		border-radius: 2px;
		cursor: pointer;
		transition: border-color 180ms ease, color 180ms ease, background 180ms ease;
	}

	.chapter-btn.active {
		border-color: var(--amber);
		color: var(--amber);
		background: var(--amber-soft);
	}

	.spec-bar {
		margin: 0.35rem 0 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rule);
	}

	.spec-cell dt {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.spec-cell dd {
		margin: 0;
		font-size: 0.88rem;
		font-weight: 500;
		color: var(--ink);
	}

	.hero-stage {
		display: grid;
		grid-template-columns: 18px minmax(0, 1fr) 18px;
		gap: 0.6rem;
		align-items: stretch;
	}

	.sprocket-rail {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 0.5rem 0;
		border-inline: 1px solid var(--rule);
	}

	.sprocket {
		display: block;
		width: 10px;
		height: 16px;
		margin: 0 auto;
		border-radius: 2px;
		border: 1px solid oklch(93% 0.015 80 / 0.22);
		background: oklch(8% 0.006 260);
	}

	.plate-perspective {
		perspective: 1600px;
		transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
		transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.flip-card-inner {
		position: relative;
		width: 100%;
		min-height: 390px;
		transform-style: preserve-3d;
		will-change: transform;
	}

	.flip-card-inner.is-flipped {
		transform: rotateY(180deg);
	}

	.plate-face {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 1rem;
		border: 1px solid oklch(93% 0.015 80 / 0.2);
		background: linear-gradient(160deg, var(--surface-raised), var(--surface));
		box-shadow: 0 24px 60px oklch(4% 0.005 260 / 0.65);
		overflow: hidden;
	}

	.plate-back {
		transform: rotateY(180deg);
		background: linear-gradient(155deg, oklch(16% 0.018 55), oklch(12% 0.01 255));
	}

	.plate-header,
	.plate-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		color: var(--ink-muted);
	}

	.film-frame-art {
		position: relative;
		margin: 0.75rem 0;
		aspect-ratio: 420 / 260;
		border: 1px solid var(--rule);
		background: linear-gradient(135deg, var(--c0), var(--c1));
		overflow: hidden;
	}

	.frame-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.frame-caption {
		position: absolute;
		left: 1.45rem;
		right: 1.45rem;
		bottom: 1.05rem;
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.5rem;
	}

	.frame-title {
		font-family: var(--font-serif);
		font-size: clamp(1.3rem, 2.2vw, 1.85rem);
		color: var(--ink);
	}

	.frame-dir {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--amber);
	}

	.optical-wave {
		display: inline-flex;
		align-items: flex-end;
		gap: 3px;
		height: 16px;
	}

	.optical-wave i {
		display: block;
		width: 2px;
		background: var(--amber);
		opacity: 0.8;
	}

	.back-body {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		margin: 0.6rem 0;
	}

	.back-title {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: 1.75rem;
		color: var(--amber);
	}

	.back-notes {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.curve-box {
		padding: 0.65rem;
		border: 1px solid var(--rule);
		background: oklch(9% 0.008 260 / 0.7);
	}

	.curve-svg {
		display: block;
		width: 100%;
		height: 76px;
	}

	.curve-label {
		display: block;
		margin-top: 0.35rem;
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		color: var(--ink-muted);
	}

	.back-metrics {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.back-metrics div {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 0.5rem;
		border: 1px solid var(--rule);
		background: oklch(11% 0.008 260 / 0.6);
	}

	.back-metrics span {
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.back-metrics strong {
		font-size: 0.76rem;
		font-weight: 600;
	}

	.reel-sequence {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4rem;
	}

	.section-head {
		margin-bottom: 2rem;
	}

	.eyebrow-tag {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		color: var(--amber);
		margin-bottom: 0.45rem;
	}

	.section-head h2 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(1.8rem, 4vw, 3rem);
		line-height: 1.05;
	}

	.cards-stack {
		display: flex;
		flex-direction: column;
		gap: 2.25rem;
	}

	.reel-card-wrap {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: center;
	}

	.reel-index {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.14em;
		color: var(--amber);
	}

	.reel-meta-col h3 {
		margin: 0.35rem 0 0.25rem;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(1.6rem, 3vw, 2.3rem);
	}

	.reel-sub {
		margin: 0 0 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--ink-muted);
	}

	.reel-desc {
		margin: 0 0 0.9rem;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.reel-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.reel-tags span {
		font-family: var(--font-mono);
		font-size: 0.65rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--surface);
		color: var(--ink);
	}

	.reel-3d-stage {
		perspective: 1400px;
	}

	.reel-flip-inner {
		position: relative;
		width: 100%;
		min-height: 270px;
		transform-style: preserve-3d;
		will-change: transform;
	}

	.plate-face.compact {
		min-height: 270px;
	}

	.flip-glare {
		pointer-events: none;
		position: absolute;
		inset: -20%;
		background: linear-gradient(108deg, transparent 40%, oklch(96% 0.04 70 / 0.22) 50%, transparent 60%);
	}

	.compact-visual {
		flex: 1;
		margin: 0.65rem 0;
		padding: 1rem;
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		border: 1px solid var(--rule);
		background:
			radial-gradient(circle at 80% 25%, var(--c2), transparent 55%),
			linear-gradient(135deg, var(--c0), var(--c1));
	}

	.big-num {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 3.4rem;
		line-height: 0.85;
		color: oklch(96% 0.02 80 / 0.85);
	}

	.compact-caption {
		display: flex;
		flex-direction: column;
		text-align: right;
	}

	.compact-caption strong {
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: 1.35rem;
	}

	.compact-caption span {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	.compact-back-body {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
		margin: 0.75rem 0;
	}

	.compact-back-body p {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.mini-bars {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		align-items: end;
		gap: 5px;
		height: 62px;
		padding: 0.5rem;
		border: 1px solid var(--rule);
		background: oklch(9% 0.008 260 / 0.6);
	}

	.mini-bars span {
		display: block;
		background: var(--amber);
		opacity: 0.85;
	}

	@media (hover: hover) and (pointer: fine) {
		.cta-btn:hover {
			background: var(--ink);
			border-color: var(--ink);
			transform: translateY(-1px);
		}

		.chapter-btn:hover {
			border-color: var(--amber);
			color: var(--ink);
		}
	}

	@media (min-width: 768px) {
		.topbar {
			padding: 0.9rem 1.75rem;
		}

		.hide-sm {
			display: inline-block;
		}

		.hero-vault {
			padding: 2rem 1.75rem 3rem;
		}

		.spec-bar {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.flip-card-inner {
			min-height: 440px;
		}

		.reel-sequence {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.topbar {
			padding: 0.95rem 2.5rem;
		}

		.hero-vault {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-grid {
			width: 100%;
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
			gap: 3rem;
		}

		.flip-card-inner {
			min-height: 500px;
		}

		.reel-card-wrap {
			grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
			gap: 2.5rem;
			padding-top: 2.5rem;
		}

		.reel-flip-inner,
		.plate-face.compact {
			min-height: 310px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.plate-perspective,
		.flip-card-inner,
		.reel-flip-inner {
			transform: none !important;
			transition: none !important;
		}
	}
</style>
