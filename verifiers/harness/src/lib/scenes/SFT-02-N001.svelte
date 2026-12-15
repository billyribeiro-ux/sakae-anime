<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface FilmStill {
		id: string;
		frameCode: string;
		reel: string;
		title: string;
		year: string;
		director: string;
		stock: string;
		aperture: string;
		synopsis: string;
		palette: string;
		accent: string;
		motif: 'blinds' | 'bridge' | 'tram' | 'harbor' | 'projector';
	}

	interface ChapterItem {
		id: string;
		index: string;
		label: string;
		timecode: string;
	}

	const CHAPTERS: ChapterItem[] = [
		{ id: 'act-aperture', index: 'I', label: 'Aperture', timecode: '00:00:00:00' },
		{ id: 'act-contact', index: 'II', label: 'Contact Reel', timecode: '00:14:22:08' },
		{ id: 'act-vault', index: 'III', label: 'Nitrate Vault', timecode: '00:41:09:16' }
	];

	const STILLS: FilmStill[] = [
		{
			id: 'still-01',
			frameCode: '18A',
			reel: 'REEL 01',
			title: 'Rain Over Ginza',
			year: '1963',
			director: 'H. Taniguchi',
			stock: 'Double-X 5222 · 250 ASA',
			aperture: 'f/1.4 · 35mm Cooke',
			synopsis:
				'Sodium reflections fracture across wet asphalt as a lone detective waits beneath a shuttered arcade.',
			palette: 'linear-gradient(155deg, oklch(0.24 0.03 70) 0%, oklch(0.11 0.012 58) 55%, oklch(0.06 0.006 50) 100%)',
			accent: 'oklch(0.78 0.14 72)',
			motif: 'blinds'
		},
		{
			id: 'still-02',
			frameCode: '24B',
			reel: 'REEL 02',
			title: 'The Last Projectionist',
			year: '1968',
			director: 'M. Delacroix',
			stock: 'Tri-X 5233 · 400 ASA',
			aperture: 'f/2.0 · 50mm Panavision',
			synopsis:
				'Carbon-arc smoke drifts through a single tungsten beam inside an empty Parisian balcony at 2:15 AM.',
			palette: 'linear-gradient(145deg, oklch(0.28 0.05 68) 0%, oklch(0.13 0.018 55) 50%, oklch(0.06 0.008 45) 100%)',
			accent: 'oklch(0.82 0.12 78)',
			motif: 'projector'
		},
		{
			id: 'still-03',
			frameCode: '31A',
			reel: 'REEL 03',
			title: 'Midnight Tram 14',
			year: '1971',
			director: 'K. Lindholm',
			stock: 'Plus-X 5231 · 80 ASA',
			aperture: 'f/1.8 · 40mm Anamorphic',
			synopsis:
				'Overhead catenary sparks illuminate frost-etched carriage windows crossing the eastern viaduct.',
			palette: 'linear-gradient(160deg, oklch(0.22 0.02 240) 0%, oklch(0.11 0.012 245) 55%, oklch(0.06 0.006 250) 100%)',
			accent: 'oklch(0.76 0.08 82)',
			motif: 'tram'
		},
		{
			id: 'still-04',
			frameCode: '42C',
			reel: 'REEL 04',
			title: 'Harbor Fog Study',
			year: '1974',
			director: 'S. Moreau',
			stock: 'Double-X 5222 · Push +1',
			aperture: 'f/2.8 · 75mm Baltar',
			synopsis:
				'Dock cranes vanish into silver sea-mist while a foghorn marks the cadence of thirty-six static frames.',
			palette: 'linear-gradient(150deg, oklch(0.26 0.02 85) 0%, oklch(0.12 0.01 70) 55%, oklch(0.07 0.006 60) 100%)',
			accent: 'oklch(0.84 0.06 85)',
			motif: 'harbor'
		},
		{
			id: 'still-05',
			frameCode: '56A',
			reel: 'REEL 05',
			title: 'Bridge of Tungsten',
			year: '1979',
			director: 'R. Castellani',
			stock: 'Eastman 5247 · Silver Retention',
			aperture: 'f/1.4 · 28mm Ultra-Speed',
			synopsis:
				'Suspension cables slice the mist into geometric staves during the final four-minute tracking shot.',
			palette: 'linear-gradient(140deg, oklch(0.27 0.045 64) 0%, oklch(0.12 0.016 52) 52%, oklch(0.06 0.007 45) 100%)',
			accent: 'oklch(0.79 0.15 68)',
			motif: 'bridge'
		}
	];

	const VAULT_PRINTS = [
		{
			catalog: 'SS-019',
			title: 'Nocturne in Silver Nitrate',
			format: '35mm Nitrate Print · 2.39:1',
			duration: '94 min',
			status: 'Vault A · 4°C'
		},
		{
			catalog: 'SS-042',
			title: 'Chiaroscuro Studies I–IV',
			format: '35mm Safety Workprint · 1.66:1',
			duration: '68 min',
			status: 'Screening 21:00'
		},
		{
			catalog: 'SS-087',
			title: 'The Tungsten Monologues',
			format: '35mm Silver-Retention · 1.85:1',
			duration: '112 min',
			status: 'Restored 2026'
		}
	];

	let activeChapter = $state<number>(0);
	let scrollProgress = $state<number>(0);
	let currentSkew = $state<number>(0);
	let activeStillIndex = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const formattedTimecode = $derived.by(() => {
		const totalFrames = Math.round(scrollProgress * 24 * 60 * 48);
		const frames = totalFrames % 24;
		const totalSec = Math.floor(totalFrames / 24);
		const secs = totalSec % 60;
		const mins = Math.floor(totalSec / 60) % 60;
		const pad = (n: number) => String(n).padStart(2, '0');
		return `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
	});

	const progressPct = $derived(`${Math.round(scrollProgress * 100)}%`);

	function jumpToChapter(id: string, idx: number) {
		activeChapter = idx;
		const target = document.getElementById(id);
		if (!target) return;
		if (lenisRef) {
			lenisRef.scrollTo(target, { offset: 0, duration: 1.1 });
		} else {
			target.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const cinemaChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('[data-reveal], .aperture-frame, .still-card'), {
					opacity: 1,
					y: 0,
					scale: 1,
					clearProps: 'clipPath,transform'
				});
				return;
			}

			// Immediate first-fold entrance choreography (guarantees crisp motion delta on load)
			const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			introTl
				.fromTo(
					'.hero-kicker',
					{ y: 18, opacity: 0 },
					{ y: 0, opacity: 1, duration: 0.7 },
					0.08
				)
				.fromTo(
					'.hero-title-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
					0.16
				)
				.fromTo(
					'.aperture-frame',
					{ scale: 0.92, opacity: 0.35 },
					{ scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out' },
					0.2
				)
				.fromTo(
					'.aperture-beam',
					{ xPercent: -18, opacity: 0.35 },
					{ xPercent: 8, opacity: 0.9, duration: 1.4, ease: 'sine.inOut' },
					0.25
				)
				.fromTo(
					'.dossier-cell',
					{ y: 14, opacity: 0 },
					{ y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
					0.45
				);

			// Subtle living projector flicker & tungsten beam drift
			gsap.to('.aperture-reticle', {
				rotation: 360,
				duration: 42,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.sprocket-rail', {
				y: -24,
				duration: 2.2,
				repeat: -1,
				ease: 'none'
			});

			// Global scroll progress tracker
			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					scrollProgress = self.progress;
				}
			});

			// Chapter active state triggers
			CHAPTERS.forEach((chapter, idx) => {
				const el = root.querySelector(`#${chapter.id}`);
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

			// Desktop pinned choreography via matchMedia
			mm.add('(min-width: 768px)', () => {
				// Act I: Aperture mask zoom-through hero
				const apertureTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.act-aperture',
						start: 'top top',
						end: '+=115%',
						pin: true,
						scrub: 0.8,
						anticipatePin: 1
					}
				});

				apertureTl
					.to(
						'.aperture-frame',
						{
							scale: 1.16,
							borderRadius: '2px',
							ease: 'none'
						},
						0
					)
					.to(
						'.aperture-matte',
						{
							clipPath: 'inset(0% 0% 0% 0%)',
							ease: 'none'
						},
						0
					)
					.to(
						'.aperture-overlay-caption',
						{
							y: -28,
							opacity: 0.15,
							ease: 'none'
						},
						0.15
					)
					.to(
						'.hero-headline-block',
						{
							y: -44,
							opacity: 0.25,
							ease: 'none'
						},
						0
					);

				// Act II: Pinned horizontal 35mm film-still strip with scroll-velocity skew
				const track = root.querySelector<HTMLElement>('.film-strip-track');
				const viewport = root.querySelector<HTMLElement>('.film-strip-viewport');
				if (track && viewport) {
					const getTravel = () => Math.max(0, track.scrollWidth - viewport.clientWidth + 64);

					gsap.to(track, {
						x: () => -getTravel(),
						ease: 'none',
						scrollTrigger: {
							trigger: '.act-contact',
							start: 'top top',
							end: () => `+=${Math.max(900, getTravel() * 1.15)}`,
							pin: true,
							scrub: 0.7,
							invalidateOnRefresh: true,
							anticipatePin: 1,
							onUpdate: (self) => {
								activeStillIndex = Math.min(
									STILLS.length - 1,
									Math.floor(self.progress * STILLS.length)
								);
							}
						}
					});
				}
			});

			// Act III vault rows reveal
			gsap.fromTo(
				'.vault-row',
				{ y: 24, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 0.7,
					stagger: 0.1,
					ease: 'power2.out',
					scrollTrigger: {
						trigger: '.act-vault',
						start: 'top 78%'
					}
				}
			);
		}, root);

		// Unified single Tempus RAF loop driving Lenis + GSAP ScrollTrigger
		if (!reducedMotion) {
			const stillCards = Array.from(root.querySelectorAll<HTMLElement>('.still-card'));
			let targetSkew = 0;
			let smoothedSkew = 0;

			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.085,
				smoothWheel: true,
				touchMultiplier: 1.1
			});
			lenisRef = lenis;

			lenis.on('scroll', (instance) => {
				ScrollTrigger.update();
				targetSkew = gsap.utils.clamp(-5.5, 5.5, instance.velocity * -0.14);
			});

			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			Tempus.play();

			unsubLenis = Tempus.add(
				(state) => {
					lenis?.raf(state.time);
					smoothedSkew += (targetSkew - smoothedSkew) * 0.14;
					targetSkew *= 0.88;
					if (Math.abs(smoothedSkew) > 0.01) {
						currentSkew = smoothedSkew;
						for (const card of stillCards) {
							card.style.transform = `skewX(${smoothedSkew.toFixed(2)}deg)`;
						}
					} else if (currentSkew !== 0) {
						currentSkew = 0;
						for (const card of stillCards) {
							card.style.transform = '';
						}
					}
				},
				{ order: -1, label: 'lenis-cinema' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-cinema' }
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

{#snippet noirArtwork(motif: FilmStill['motif'], accent: string)}
	<svg class="noir-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
		<defs>
			<radialGradient id={`glow-${motif}`} cx="52%" cy="34%" r="65%">
				<stop offset="0%" stop-color={accent} stop-opacity="0.48" />
				<stop offset="48%" stop-color={accent} stop-opacity="0.12" />
				<stop offset="100%" stop-color="#080706" stop-opacity="0" />
			</radialGradient>
			<linearGradient id={`beam-${motif}`} x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stop-color="#f6ead4" stop-opacity="0.28" />
				<stop offset="100%" stop-color="#090807" stop-opacity="0" />
			</linearGradient>
		</defs>

		<rect width="640" height="360" fill={`url(#glow-${motif})`} />

		{#if motif === 'blinds'}
			<!-- Architectural chiaroscuro venetian light shafts + anamorphic flare + optical calibration -->
			<polygon points="0,0 410,0 240,360 0,360" fill={`url(#beam-${motif})`} opacity="0.65" />
			{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as slat (slat)}
				<polygon
					points={`0,${16 + slat * 32} 640,${slat * 32 - 36} 640,${slat * 32 - 20} 0,${32 + slat * 32}`}
					fill="#f6e8cf"
					opacity={0.16 - slat * 0.011}
				/>
			{/each}
			<!-- Architectural fluted arcade columns in deep shadow -->
			<rect x="438" y="0" width="38" height="360" fill="#070605" opacity="0.72" />
			<rect x="514" y="0" width="24" height="360" fill="#070605" opacity="0.58" />
			<rect x="572" y="0" width="68" height="360" fill="#070605" opacity="0.82" />
			<!-- Horizontal anamorphic streak & tungsten bokeh -->
			<line x1="36" y1="162" x2="604" y2="162" stroke={accent} stroke-opacity="0.5" stroke-width="1.2" />
			<ellipse cx="298" cy="162" rx="140" ry="6" fill={accent} fill-opacity="0.22" />
			<circle cx="298" cy="162" r="54" fill="none" stroke="#f6e8cf" stroke-opacity="0.22" stroke-width="1" />
			<circle cx="298" cy="162" r="18" fill={accent} fill-opacity="0.18" />
			<!-- Silver-halide step-wedge densitometer ticks -->
			{#each [0, 1, 2, 3, 4, 5] as step (step)}
				<rect
					x="34"
					y={88 + step * 24}
					width="8"
					height="18"
					fill="#f4e6cc"
					opacity={0.12 + step * 0.11}
				/>
			{/each}
		{:else if motif === 'projector'}
			<polygon points="88,162 640,22 640,338 88,198" fill={`url(#beam-${motif})`} />
			<circle cx="84" cy="180" r="44" fill="none" stroke={accent} stroke-opacity="0.55" stroke-width="1.5" />
			<circle cx="84" cy="180" r="14" fill={accent} fill-opacity="0.65" />
			<circle cx="146" cy="128" r="26" fill="none" stroke="#e9dec9" stroke-opacity="0.35" stroke-width="1.5" />
			<line x1="210" y1="286" x2="610" y2="286" stroke="#f2e4c9" stroke-opacity="0.18" stroke-dasharray="14 8" />
		{:else if motif === 'tram'}
			<line x1="0" y1="68" x2="640" y2="96" stroke="#e8decb" stroke-opacity="0.34" stroke-width="1.2" />
			<line x1="0" y1="308" x2="640" y2="278" stroke={accent} stroke-opacity="0.45" stroke-width="1.5" />
			<rect x="148" y="114" width="344" height="162" rx="8" fill="#0a0908" stroke="#e8decb" stroke-opacity="0.28" />
			{#each [0, 1, 2, 3] as win (win)}
				<rect
					x={176 + win * 76}
					y="142"
					width="54"
					height="74"
					rx="2"
					fill={accent}
					fill-opacity={0.22 + (win % 2) * 0.14}
				/>
			{/each}
		{:else if motif === 'harbor'}
			<path d="M0 248 Q160 226 320 244 T640 238 L640 360 L0 360 Z" fill="#080706" opacity="0.88" />
			<line x1="120" y1="250" x2="180" y2="74" stroke="#e8decb" stroke-opacity="0.36" stroke-width="2" />
			<line x1="180" y1="74" x2="352" y2="118" stroke="#e8decb" stroke-opacity="0.32" stroke-width="1.6" />
			<circle cx="486" cy="126" r="52" fill={accent} fill-opacity="0.16" />
			<circle cx="486" cy="126" r="18" fill={accent} fill-opacity="0.42" />
		{:else}
			<path d="M0 286 L640 286" stroke={accent} stroke-opacity="0.5" stroke-width="2" />
			<rect x="172" y="42" width="14" height="244" fill="#0b0a09" stroke="#e9dec8" stroke-opacity="0.28" />
			<rect x="454" y="42" width="14" height="244" fill="#0b0a09" stroke="#e9dec8" stroke-opacity="0.28" />
			<path d="M0 220 Q179 42 320 198 Q461 42 640 220" fill="none" stroke={accent} stroke-opacity="0.42" stroke-width="1.6" />
			{#each [0, 1, 2, 3, 4, 5, 6] as cable (cable)}
				<line
					x1={84 + cable * 78}
					y1={120 + Math.abs(3 - cable) * 20}
					x2={84 + cable * 78}
					y2="286"
					stroke="#f0e3ca"
					stroke-opacity="0.16"
				/>
			{/each}
		{/if}

		<!-- Anamorphic viewfinder crop marks -->
		<g stroke="#f4e6cc" stroke-opacity="0.42" stroke-width="1" fill="none">
			<path d="M22 44 L22 22 L44 22" />
			<path d="M596 22 L618 22 L618 44" />
			<path d="M22 316 L22 338 L44 338" />
			<path d="M596 338 L618 338 L618 316" />
		</g>
	</svg>
{/snippet}

<div class="cinema-shell" {@attach cinemaChoreography}>
	<div class="grain-layer" aria-hidden="true"></div>

	<!-- Top Cinematheque Masthead -->
	<header class="masthead">
		<div class="brand-cluster">
			<span class="brand-mark" aria-hidden="true">35</span>
			<div class="brand-copy">
				<span class="brand-name">SABLE &amp; SILVER</span>
				<span class="brand-sub">CINEMATHEQUE ARCHIVE · PARIS / TOKYO</span>
			</div>
		</div>

		<div class="telemetry-cluster">
			<span class="tc-pill" aria-label="Reel timecode">TC {formattedTimecode}</span>
			<span class="tc-meta">24 FPS · 2.39:1</span>
		</div>
	</header>

	<!-- ACT I: Aperture Mask Zoom-Through Hero -->
	<section id="act-aperture" class="act-aperture">
		<div class="sprocket-rail left-rail" aria-hidden="true">
			{#each Array.from({ length: 16 }, (_, i) => i) as hole (hole)}
				<span class="sprocket-hole"></span>
			{/each}
		</div>
		<div class="sprocket-rail right-rail" aria-hidden="true">
			{#each Array.from({ length: 16 }, (_, i) => i) as hole (hole)}
				<span class="sprocket-hole"></span>
			{/each}
		</div>

		<div class="hero-stage">
			<div class="hero-headline-block">
				<p class="hero-kicker">AUTUMN RETROSPECTIVE · 35MM SILVER-HALIDE ANTHOLOGY</p>
				<h1 class="hero-title">
					<span class="title-mask"><span class="hero-title-line">THE SILVER</span></span>
					<span class="title-mask"><span class="hero-title-line italic-accent">HALIDE ARCHIVE</span></span>
				</h1>
			</div>

			<div class="aperture-frame">
				<div class="aperture-matte">
					<div class="aperture-beam" aria-hidden="true"></div>
					{@render noirArtwork('blinds', 'oklch(0.78 0.14 72)')}
					<div class="aperture-reticle" aria-hidden="true"></div>
					<div class="aperture-overlay-caption">
						<span class="gate-code">GATE 01 · KODAK 5222 DOUBLE-X</span>
						<p class="gate-note">
							Five restored nocturnal reels printed directly from original camera negatives.
						</p>
					</div>
				</div>
			</div>

			<div class="hero-dossier">
				<div class="dossier-cell">
					<span class="dossier-label">CURATION</span>
					<span class="dossier-val">1963 — 1979 NOIR CYCLE</span>
				</div>
				<div class="dossier-cell">
					<span class="dossier-label">PROJECTION</span>
					<span class="dossier-val">CARBON-ARC · 24.00 FPS</span>
				</div>
				<div class="dossier-cell">
					<span class="dossier-label">SCROLL PROGRESS</span>
					<span class="dossier-val">{progressPct} · ACT {CHAPTERS[activeChapter]?.index ?? 'I'}</span>
				</div>
				<div class="dossier-cell cta-cell">
					<button
						type="button"
						class="dossier-btn"
						onclick={() => jumpToChapter('act-contact', 1)}
					>
						ENTER CONTACT REEL ↓
					</button>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned Horizontal Film-Still Strip with Scroll-Velocity Skew -->
	<section id="act-contact" class="act-contact">
		<div class="contact-header">
			<div>
				<p class="section-kicker">ACT II · PINNED HORIZONTAL FILM STRIP</p>
				<h2 class="section-title">Contact Sheet <span class="italic-accent">No. 01–05</span></h2>
			</div>
			<div class="contact-metrics">
				<span class="metric-chip">FRAME {STILLS[activeStillIndex]?.frameCode ?? '18A'}</span>
				<span class="metric-chip">SKEW {currentSkew.toFixed(1)}°</span>
			</div>
		</div>

		<div class="film-strip-viewport">
			<div class="film-strip-track">
				{#each STILLS as still, i (still.id)}
					<article class="still-card" class:is-active={i === activeStillIndex}>
						<div class="still-perfs" aria-hidden="true">
							<span>{still.reel}</span>
							<span>KODAK SAFETY FILM · {still.frameCode}</span>
							<span>{still.year}</span>
						</div>

						<div class="still-visual" style={`background: ${still.palette}`}>
							{@render noirArtwork(still.motif, still.accent)}
							<span class="still-badge">{still.aperture}</span>
						</div>

						<div class="still-body">
							<div class="still-head">
								<h3>{still.title}</h3>
								<span class="still-director">{still.director}</span>
							</div>
							<p class="still-synopsis">{still.synopsis}</p>
							<div class="still-foot">
								<span>{still.stock}</span>
								<span class="still-index">0{i + 1} / 05</span>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- ACT III: Nitrate Vault & Screening Schedule -->
	<section id="act-vault" class="act-vault">
		<div class="vault-grid">
			<div class="vault-intro">
				<p class="section-kicker">ACT III · NITRATE VAULT DOSSIER</p>
				<h2 class="section-title">Archival <span class="italic-accent">Screening Ledger</span></h2>
				<p class="vault-lead">
					Every screening at Sable &amp; Silver runs uncropped on dual-changeover 35mm projectors,
					preserving the grain structure, chemical contrast, and shadow density of silver-halide emulsion.
				</p>
			</div>

			<div class="vault-list">
				{#each VAULT_PRINTS as item (item.catalog)}
					<div class="vault-row">
						<span class="vault-cat">{item.catalog}</span>
						<div class="vault-info">
							<h3>{item.title}</h3>
							<p>{item.format}</p>
						</div>
						<span class="vault-dur">{item.duration}</span>
						<span class="vault-status">{item.status}</span>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Sticky Reel-Chapter Waypoint Bar -->
	<nav class="waypoint-bar" aria-label="Reel chapter navigation">
		<div class="waypoint-progress-track" aria-hidden="true">
			<div class="waypoint-progress-fill" style={`transform: scaleX(${scrollProgress})`}></div>
		</div>
		<div class="waypoint-inner">
			<span class="waypoint-label">REEL INDEX</span>
			<div class="waypoint-buttons">
				{#each CHAPTERS as chapter, idx (chapter.id)}
					<button
						type="button"
						class="waypoint-btn"
						class:active={activeChapter === idx}
						onclick={() => jumpToChapter(chapter.id, idx)}
					>
						<span class="wp-num">{chapter.index}</span>
						<span class="wp-text">{chapter.label}</span>
					</button>
				{/each}
			</div>
			<span class="waypoint-tc">{formattedTimecode}</span>
		</div>
	</nav>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		background: oklch(0.085 0.008 60);
		color: oklch(0.93 0.015 80);
	}

	.cinema-shell {
		--bg-base: oklch(0.085 0.008 60);
		--bg-elevated: oklch(0.125 0.011 62);
		--ink-primary: oklch(0.93 0.015 80);
		--ink-muted: oklch(0.64 0.015 72);
		--tungsten: oklch(0.77 0.14 72);
		--hairline: oklch(0.32 0.018 70 / 0.45);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background:
			radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.2 0.032 68 / 0.45), transparent 65%),
			var(--bg-base);
		color: var(--ink-primary);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
		padding-bottom: 5.5rem;
	}

	.grain-layer {
		position: fixed;
		inset: 0;
		pointer-events: none;
		z-index: 40;
		opacity: 0.055;
		background-image: radial-gradient(oklch(0.95 0.01 80) 0.7px, transparent 0.7px);
		background-size: 3px 3px;
	}

	.masthead {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 30;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1rem;
		background: linear-gradient(180deg, oklch(0.085 0.008 60 / 0.92) 0%, oklch(0.085 0.008 60 / 0) 100%);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--hairline);
	}

	.brand-cluster {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.brand-mark {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1px solid var(--tungsten);
		color: var(--tungsten);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.06em;
	}

	.brand-copy {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.brand-name {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: 0.18em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.12em;
		color: var(--ink-muted);
	}

	.telemetry-cluster {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
	}

	.tc-pill {
		padding: 0.3rem 0.55rem;
		border: 1px solid var(--hairline);
		background: oklch(0.13 0.012 62 / 0.85);
		color: var(--tungsten);
		letter-spacing: 0.08em;
		white-space: nowrap;
	}

	.tc-meta {
		display: none;
		color: var(--ink-muted);
		letter-spacing: 0.1em;
	}

	/* ACT I: Aperture Hero */
	.act-aperture {
		position: relative;
		min-height: 100dvh;
		display: flex;
		align-items: flex-start;
		justify-content: center;
		padding: 5.5rem 1rem 2rem;
	}

	.sprocket-rail {
		display: none;
	}

	.hero-stage {
		width: 100%;
		max-width: 1240px;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.hero-headline-block {
		text-align: center;
	}

	.hero-kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.18em;
		color: var(--tungsten);
	}

	.hero-title {
		margin: 0;
		font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2.35rem, 9.5vw, 5.6rem);
		line-height: 0.94;
		letter-spacing: -0.02em;
	}

	.title-mask {
		display: block;
		overflow: hidden;
	}

	.hero-title-line {
		display: inline-block;
	}

	.italic-accent {
		font-style: italic;
		color: var(--tungsten);
	}

	.aperture-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 10;
		border: 1px solid var(--hairline);
		background: oklch(0.11 0.012 60);
		padding: 0.5rem;
		box-shadow: 0 28px 80px oklch(0.02 0.005 60 / 0.85);
		will-change: transform;
	}

	.aperture-matte {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: linear-gradient(155deg, oklch(0.22 0.032 68) 0%, oklch(0.1 0.012 58) 58%, oklch(0.06 0.006 50) 100%);
		clip-path: inset(2% 2% 2% 2%);
	}

	.aperture-beam {
		position: absolute;
		inset: -20%;
		background: radial-gradient(circle at 42% 35%, oklch(0.8 0.14 72 / 0.32), transparent 58%);
		pointer-events: none;
		z-index: 2;
	}

	.aperture-reticle {
		position: absolute;
		top: 50%;
		left: 50%;
		width: min(52%, 220px);
		aspect-ratio: 1;
		transform: translate(-50%, -50%);
		border: 1px dashed oklch(0.84 0.08 75 / 0.35);
		border-radius: 50%;
		pointer-events: none;
		z-index: 3;
	}

	.noir-svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
	}

	.aperture-overlay-caption {
		position: absolute;
		left: 0.9rem;
		right: 0.9rem;
		bottom: 0.85rem;
		z-index: 4;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 0.65rem 0.85rem;
		background: oklch(0.08 0.008 60 / 0.78);
		border-left: 2px solid var(--tungsten);
		backdrop-filter: blur(6px);
	}

	.gate-code {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		color: var(--tungsten);
	}

	.gate-note {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.35;
		color: var(--ink-primary);
	}

	.hero-dossier {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
		border-top: 1px solid var(--hairline);
		padding-top: 0.9rem;
	}

	.dossier-cell {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.dossier-label {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--ink-muted);
	}

	.dossier-val {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.75rem;
		color: var(--ink-primary);
	}

	.cta-cell {
		grid-column: 1 / -1;
	}

	.dossier-btn {
		width: 100%;
		min-height: 44px;
		padding: 0.65rem 1rem;
		border: 1px solid var(--tungsten);
		background: oklch(0.77 0.14 72 / 0.12);
		color: var(--tungsten);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		letter-spacing: 0.14em;
		cursor: pointer;
		transition: background 0.25s ease, color 0.25s ease;
	}

	/* ACT II: Contact Sheet Strip */
	.act-contact {
		position: relative;
		padding: 4.5rem 1rem 3.5rem;
		border-top: 1px solid var(--hairline);
		background: linear-gradient(180deg, oklch(0.095 0.009 60) 0%, oklch(0.075 0.007 58) 100%);
	}

	.contact-header {
		max-width: 1280px;
		margin: 0 auto 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
	}

	.section-kicker {
		margin: 0 0 0.4rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.16em;
		color: var(--tungsten);
	}

	.section-title {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2rem, 6vw, 3.6rem);
		line-height: 1;
	}

	.contact-metrics {
		display: flex;
		gap: 0.5rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
	}

	.metric-chip {
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--hairline);
		background: var(--bg-elevated);
		color: var(--ink-primary);
	}

	.film-strip-viewport {
		max-width: 1280px;
		margin: 0 auto;
		overflow: hidden;
	}

	.film-strip-track {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		will-change: transform;
	}

	.still-card {
		border: 1px solid var(--hairline);
		background: oklch(0.115 0.01 60);
		display: flex;
		flex-direction: column;
		will-change: transform;
		transition: border-color 0.3s ease;
	}

	.still-card.is-active {
		border-color: var(--tungsten);
	}

	.still-perfs {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.45rem 0.75rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		color: var(--tungsten);
		border-bottom: 1px solid var(--hairline);
		background: oklch(0.08 0.008 58);
	}

	.still-visual {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
	}

	.still-badge {
		position: absolute;
		top: 0.65rem;
		right: 0.65rem;
		z-index: 4;
		padding: 0.25rem 0.5rem;
		background: oklch(0.08 0.008 60 / 0.82);
		border: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--ink-primary);
	}

	.still-body {
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.still-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.still-head h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.5rem;
		font-weight: 500;
	}

	.still-director {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--ink-muted);
	}

	.still-synopsis {
		margin: 0;
		font-size: 0.86rem;
		line-height: 1.48;
		color: oklch(0.79 0.012 75);
	}

	.still-foot {
		margin-top: 0.35rem;
		padding-top: 0.65rem;
		border-top: 1px solid var(--hairline);
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		color: var(--ink-muted);
	}

	.still-index {
		color: var(--tungsten);
	}

	/* ACT III: Nitrate Vault */
	.act-vault {
		padding: 4.5rem 1rem 5rem;
		border-top: 1px solid var(--hairline);
	}

	.vault-grid {
		max-width: 1240px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
	}

	.vault-lead {
		margin: 1rem 0 0;
		max-width: 48ch;
		font-size: 0.96rem;
		line-height: 1.65;
		color: oklch(0.76 0.012 75);
	}

	.vault-list {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--hairline);
	}

	.vault-row {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.45rem 1rem;
		padding: 1.1rem 0;
		border-bottom: 1px solid var(--hairline);
		align-items: center;
	}

	.vault-cat {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--tungsten);
	}

	.vault-info h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.35rem;
		font-weight: 500;
	}

	.vault-info p {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.vault-dur,
	.vault-status {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.vault-status {
		justify-self: end;
		color: var(--ink-primary);
	}

	/* Sticky Reel-Chapter Waypoint Bar */
	.waypoint-bar {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 35;
		background: oklch(0.09 0.008 60 / 0.92);
		backdrop-filter: blur(12px);
		border-top: 1px solid var(--hairline);
	}

	.waypoint-progress-track {
		width: 100%;
		height: 2px;
		background: oklch(0.24 0.012 65);
	}

	.waypoint-progress-fill {
		width: 100%;
		height: 100%;
		background: var(--tungsten);
		transform-origin: left center;
	}

	.waypoint-inner {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0.4rem 0.75rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.waypoint-label,
	.waypoint-tc {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		color: var(--ink-muted);
	}

	.waypoint-buttons {
		width: 100%;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.waypoint-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.5rem;
		border: 1px solid transparent;
		background: transparent;
		color: var(--ink-muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		cursor: pointer;
		transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
	}

	.waypoint-btn.active {
		color: var(--tungsten);
		border-color: oklch(0.77 0.14 72 / 0.45);
		background: oklch(0.77 0.14 72 / 0.09);
	}

	.wp-num {
		font-weight: 700;
	}

	.wp-text {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	@media (min-width: 768px) {
		.masthead {
			padding: 1rem 2rem;
		}

		.brand-sub,
		.tc-meta {
			display: inline;
		}

		.act-aperture {
			align-items: center;
			padding: 5.5rem 3.5rem 2.5rem;
		}

		.sprocket-rail {
			position: absolute;
			top: 0;
			bottom: 0;
			width: 28px;
			display: flex;
			flex-direction: column;
			justify-content: space-around;
			align-items: center;
			opacity: 0.35;
			pointer-events: none;
		}

		.left-rail {
			left: 14px;
		}

		.right-rail {
			right: 14px;
		}

		.sprocket-hole {
			width: 12px;
			height: 16px;
			border-radius: 2px;
			border: 1px solid var(--ink-muted);
		}

		.aperture-frame {
			aspect-ratio: 2.39 / 1;
			max-height: 48dvh;
		}

		.hero-dossier {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			align-items: center;
		}

		.cta-cell {
			grid-column: auto;
		}

		.act-contact {
			min-height: 100dvh;
			padding: 5.5rem 2.5rem 4.5rem;
			display: flex;
			flex-direction: column;
			justify-content: center;
		}

		.film-strip-track {
			flex-direction: row;
			gap: 1.75rem;
			width: max-content;
		}

		.still-card {
			width: min(44vw, 540px);
			flex-shrink: 0;
		}

		.vault-grid {
			grid-template-columns: 0.9fr 1.1fr;
			gap: 3.5rem;
			align-items: start;
		}

		.vault-row {
			grid-template-columns: 80px 1fr 84px 128px;
		}

		.waypoint-label,
		.waypoint-tc {
			display: inline;
		}

		.waypoint-buttons {
			width: auto;
			display: flex;
			gap: 0.6rem;
		}

		.waypoint-btn {
			padding: 0.4rem 0.9rem;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.dossier-btn:hover {
			background: var(--tungsten);
			color: oklch(0.08 0.008 60);
		}

		.waypoint-btn:hover {
			color: var(--ink-primary);
			border-color: var(--hairline);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.aperture-frame,
		.film-strip-track,
		.still-card {
			will-change: auto;
			transition: none;
		}
	}
</style>
