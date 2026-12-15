<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface GalleryRoom {
		id: string;
		roman: string;
		wing: string;
		title: string;
		artist: string;
		material: string;
		dimensions: string;
		year: string;
		essay: string;
		motif: 'arch' | 'stela' | 'rotunda' | 'plinth';
	}

	const ROOMS: GalleryRoom[] = [
		{
			id: 'room-1',
			roman: 'ROOM I',
			wing: 'EAST CLOISTER',
			title: 'Monolith in Translucent Calcite',
			artist: 'Chiara Bellini',
			material: 'Honed Volterra Alabaster · 1,420 kg',
			dimensions: '240 × 86 × 64 cm',
			year: '2024',
			essay:
				'Carved from a single quarry vein, the tapered monolith diffuses north clerestory light across three stepped reveals.',
			motif: 'arch'
		},
		{
			id: 'room-2',
			roman: 'ROOM II',
			wing: 'SOUTH PAVILION',
			title: 'Folded Travertine Relief',
			artist: 'Lorenzo Ferretti',
			material: 'Unfilled Roman Travertine & Lime Wash',
			dimensions: '310 × 180 × 42 cm',
			year: '2025',
			essay:
				'Horizontal sedimentary strata are milled into shallow acoustic flutes that shift tone as natural daylight crosses the gallery floor.',
			motif: 'stela'
		},
		{
			id: 'room-3',
			roman: 'ROOM III',
			wing: 'THE ROTUNDA',
			title: 'Oculus & Shadow Study IV',
			artist: 'Maren Lindqvist',
			material: 'Cast Lime Plaster & Burnished Bronze',
			dimensions: '420 cm diameter · 380 cm height',
			year: '2025',
			essay:
				'An elliptical aperture casts a slow-moving meridian arc across raw plaster vaults, turning architectural stillness into a sundial.',
			motif: 'rotunda'
		},
		{
			id: 'room-4',
			roman: 'ROOM IV',
			wing: 'QUIET COURT',
			title: 'Vessel on Stepped Plinth',
			artist: 'Kenji Takahashi',
			material: 'Hand-Chiseled White Carrara & Cedar',
			dimensions: '148 × 92 × 92 cm',
			year: '2026',
			essay:
				'Balanced on a cantilevered mineral plinth, the hollowed vessel holds still water that mirrors the timber ceiling lattice above.',
			motif: 'plinth'
		}
	];

	const VISITOR_NOTES = [
		{ label: 'EXHIBITION DATES', value: '14 OCT 2026 — 28 MAR 2027' },
		{ label: 'CURATORIAL WING', value: 'PIANO NOBILE · GALLERIES I–IV' },
		{ label: 'ACOUSTIC INDEX', value: '32 dB · QUIET CONTEMPLATION' }
	];

	let activeRoom = $state<number>(0);
	let scrollProgress = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	function jumpToRoom(index: number) {
		activeRoom = index;
		const target = document.getElementById(ROOMS[index]?.id ?? 'room-1');
		if (!target) return;
		if (lenisRef) {
			lenisRef.scrollTo(target, { offset: -72, duration: 1.15 });
		} else {
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	const galleryChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.hero-line, .hero-sculpture-card, .peel-card'), {
					opacity: 1,
					y: 0,
					scale: 1
				});
				return;
			}

			// First-fold serene museum entrance choreography
			const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			introTl
				.fromTo('.foyer-kicker', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.08)
				.fromTo(
					'.hero-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.11 },
					0.15
				)
				.fromTo(
					'.hero-sculpture-card',
					{ y: 24, scale: 0.96, opacity: 0.2 },
					{ y: 0, scale: 1, opacity: 1, duration: 1.15, ease: 'expo.out' },
					0.2
				)
				.fromTo(
					'.foyer-note',
					{ y: 14, opacity: 0 },
					{ y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
					0.45
				);

			// Subtle breathing studio sunbeam across the alabaster arch
			gsap.to('.sunbeam-wash', {
				xPercent: 12,
				opacity: 0.85,
				duration: 4.5,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			// Overall progress
			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					scrollProgress = self.progress;
				}
			});

			// Subtle parallax depth plates on hero sculpture
			gsap.to('.parallax-plate', {
				yPercent: -12,
				ease: 'none',
				scrollTrigger: {
					trigger: '.foyer-section',
					start: 'top top',
					end: 'bottom top',
					scrub: 0.7
				}
			});

			// Desktop pinned gallery walkthrough with peeling alabaster cards
			mm.add('(min-width: 768px)', () => {
				const cards = Array.from(root.querySelectorAll<HTMLElement>('.peel-card'));
				if (cards.length > 1) {
					const peelTl = gsap.timeline({
						scrollTrigger: {
							trigger: '.gallery-walkthrough',
							start: 'top top',
							end: () => `+=${cards.length * 680}`,
							pin: true,
							scrub: 0.75,
							anticipatePin: 1,
							onUpdate: (self) => {
								activeRoom = Math.min(
									ROOMS.length - 1,
									Math.floor(self.progress * ROOMS.length)
								);
							}
						}
					});

					cards.forEach((card, idx) => {
						if (idx === cards.length - 1) return;
						peelTl.to(
							card,
							{
								yPercent: -112,
								scale: 0.94,
								rotation: -1.4,
								opacity: 0.15,
								ease: 'power2.inOut',
								duration: 1
							},
							idx
						);
						const nextCard = cards[idx + 1];
						if (nextCard) {
							peelTl.fromTo(
								nextCard,
								{ scale: 0.94, y: 24 },
								{ scale: 1, y: 0, ease: 'power2.out', duration: 1 },
								idx
							);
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
				{ order: -1, label: 'lenis-alabaster' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-alabaster' }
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

{#snippet sculptureRelief(motif: GalleryRoom['motif'])}
	<svg class="relief-svg" viewBox="0 0 560 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
		<defs>
			<linearGradient id={`stone-${motif}`} x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stop-color="#f7f2ea" />
				<stop offset="52%" stop-color="#e5dbd0" />
				<stop offset="100%" stop-color="#cfc1b2" />
			</linearGradient>
			<radialGradient id={`light-${motif}`} cx="36%" cy="28%" r="72%">
				<stop offset="0%" stop-color="#fffaf2" stop-opacity="0.92" />
				<stop offset="60%" stop-color="#e4d6c4" stop-opacity="0.35" />
				<stop offset="100%" stop-color="#9e8772" stop-opacity="0.18" />
			</radialGradient>
		</defs>

		<rect width="560" height="380" fill={`url(#stone-${motif})`} />
		<rect width="560" height="380" fill={`url(#light-${motif})`} />

		{#if motif === 'arch'}
			<!-- Classical vaulted niche & carved alabaster monolith -->
			<path d="M135 380 L135 155 A145 145 0 0 1 425 155 L425 380 Z" fill="#dfd4c6" stroke="#b5a390" stroke-width="1.2" />
			<path d="M175 380 L175 165 A105 105 0 0 1 385 165 L385 380 Z" fill="#efe8de" />
			<polygon points="242,96 318,96 334,344 226,344" fill="#f8f4ee" stroke="#c3b3a0" stroke-width="1" />
			<polygon points="318,96 346,112 356,344 334,344" fill="#d3c5b4" />
			<rect x="190" y="344" width="180" height="18" fill="#cbbba8" />
		{:else if motif === 'stela'}
			{#each [0, 1, 2, 3, 4, 5, 6, 7] as flute (flute)}
				<rect
					x={72 + flute * 52}
					y="52"
					width="36"
					height="276"
					rx="18"
					fill={flute % 2 === 0 ? '#f6f1ea' : '#e2d7c9'}
					stroke="#bda995"
					stroke-width="0.9"
				/>
			{/each}
			<line x1="48" y1="328" x2="512" y2="328" stroke="#9d8672" stroke-width="1.2" />
		{:else if motif === 'rotunda'}
			<circle cx="280" cy="190" r="142" fill="#e6dccf" stroke="#baa793" stroke-width="1.2" />
			<circle cx="280" cy="190" r="98" fill="#f5efe7" stroke="#c7b5a1" stroke-width="1" />
			<ellipse cx="268" cy="184" rx="54" ry="72" fill="#fffaf3" opacity="0.88" />
			<line x1="138" y1="190" x2="422" y2="190" stroke="#9e8772" stroke-opacity="0.35" />
			<line x1="280" y1="48" x2="280" y2="332" stroke="#9e8772" stroke-opacity="0.35" />
		{:else}
			<rect x="120" y="264" width="320" height="44" fill="#d8cab8" stroke="#b39f8b" stroke-width="1" />
			<rect x="164" y="232" width="232" height="32" fill="#ece4d9" stroke="#bda996" stroke-width="1" />
			<path d="M210 118 Q280 88 350 118 L334 232 L226 232 Z" fill="#f9f5ef" stroke="#c3b29f" stroke-width="1.2" />
			<ellipse cx="280" cy="118" rx="70" ry="14" fill="#e3d8ca" stroke="#b9a794" stroke-width="1" />
		{/if}
	</svg>
{/snippet}

<div class="alabaster-shell" {@attach galleryChoreography}>
	<!-- Top Museum Navigation Rail -->
	<header class="museum-header">
		<div class="brand-lockup">
			<span class="brand-title">FONDAZIONE MARMO</span>
			<span class="brand-city">MILANO · CARRARA</span>
		</div>

		<nav class="room-nav" aria-label="Gallery rooms">
			{#each ROOMS as room, idx (room.id)}
				<button
					type="button"
					class="room-pill"
					class:active={activeRoom === idx}
					onclick={() => jumpToRoom(idx)}
				>
					<span>0{idx + 1}</span>
					<span class="pill-name">{room.roman}</span>
				</button>
			{/each}
		</nav>
	</header>

	<!-- FOYER HERO (First Fold) -->
	<section class="foyer-section">
		<div class="foyer-grid">
			<div class="foyer-editorial">
				<p class="foyer-kicker">AUTUMN EXHIBITION · SCULPTURE &amp; MINERAL ARCHITECTURE</p>
				<h1 class="foyer-title">
					<span class="line-clip"><span class="hero-line">Forms in</span></span>
					<span class="line-clip"><span class="hero-line italic-stone">Silent Alabaster</span></span>
				</h1>
				<p class="foyer-lead">
					A quiet architectural walkthrough through four luminous limestone galleries. Scroll to
					peel back each exhibition plate and trace how daylight carves shadow into raw Italian stone.
				</p>

				<div class="foyer-notes">
					{#each VISITOR_NOTES as note (note.label)}
						<div class="foyer-note">
							<span class="note-k">{note.label}</span>
							<span class="note-v">{note.value}</span>
						</div>
					{/each}
				</div>

				<div class="foyer-cta-row">
					<button type="button" class="walkthrough-btn" onclick={() => jumpToRoom(0)}>
						BEGIN GALLERY WALKTHROUGH ↓
					</button>
					<span class="progress-badge">{Math.round(scrollProgress * 100)}% CATALOGUED</span>
				</div>
			</div>

			<div class="hero-sculpture-card parallax-plate">
				<div class="sunbeam-wash" aria-hidden="true"></div>
				<div class="plate-frame-meta">
					<span>PLATE 00 · ENTRANCE CLOISTER</span>
					<span>VOLTERRA ALABASTER</span>
				</div>
				<div class="plate-artwork-box">
					{@render sculptureRelief('arch')}
				</div>
				<div class="plate-frame-foot">
					<span>Chiara Bellini — Monolith Study (2024)</span>
					<span>H. 240 CM</span>
				</div>
			</div>
		</div>
	</section>

	<!-- PINNED GALLERY ROOM TRANSITIONS WITH PEELING ALABASTER CARDS -->
	<section class="gallery-walkthrough">
		<div class="walkthrough-grid">
			<aside class="narrative-rail">
				<p class="rail-kicker">CURATORIAL WALKTHROUGH · 0{activeRoom + 1} / 04</p>
				<h2 class="rail-title">{ROOMS[activeRoom]?.title}</h2>
				<p class="rail-wing">{ROOMS[activeRoom]?.roman} · {ROOMS[activeRoom]?.wing}</p>
				<p class="rail-essay">{ROOMS[activeRoom]?.essay}</p>

				<dl class="rail-dossier">
					<div>
						<dt>SCULPTOR</dt>
						<dd>{ROOMS[activeRoom]?.artist}</dd>
					</div>
					<div>
						<dt>MEDIUM</dt>
						<dd>{ROOMS[activeRoom]?.material}</dd>
					</div>
					<div>
						<dt>DIMENSIONS</dt>
						<dd>{ROOMS[activeRoom]?.dimensions}</dd>
					</div>
				</dl>

				<div class="rail-progress-bar" aria-hidden="true">
					<div
						class="rail-progress-fill"
						style={`transform: scaleX(${(activeRoom + 1) / ROOMS.length})`}
					></div>
				</div>
			</aside>

			<div class="peel-stack">
				{#each ROOMS as room, idx (room.id)}
					<article
						id={room.id}
						class="peel-card"
						style={`z-index: ${ROOMS.length - idx}`}
					>
						<div class="peel-header">
							<span>{room.roman} · {room.wing}</span>
							<span>{room.year}</span>
						</div>
						<div class="peel-visual">
							{@render sculptureRelief(room.motif)}
						</div>
						<div class="peel-footer">
							<div>
								<h3>{room.title}</h3>
								<p>{room.artist} — {room.material}</p>
							</div>
							<span class="peel-num">0{idx + 1}</span>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- EXHIBITION COLOPHON -->
	<footer class="museum-colophon">
		<div class="colophon-inner">
			<div>
				<span class="note-k">FONDAZIONE MARMO · VIA BRERA 44, MILANO</span>
				<p class="colophon-text">
					Open Tuesday through Sunday, 10:00 – 19:00. Natural zenithal lighting calibrated to 4200K.
				</p>
			</div>
			<button type="button" class="top-return-btn" onclick={() => jumpToRoom(0)}>
				RETURN TO ROOM I ↑
			</button>
		</div>
	</footer>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		background: oklch(0.945 0.016 78);
		color: oklch(0.22 0.02 58);
	}

	.alabaster-shell {
		--alabaster: oklch(0.945 0.016 78);
		--limestone: oklch(0.974 0.011 80);
		--umber: oklch(0.22 0.02 58);
		--muted: oklch(0.46 0.022 62);
		--siena: oklch(0.56 0.095 50);
		--hairline: oklch(0.28 0.02 60 / 0.16);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background:
			radial-gradient(ellipse 70% 45% at 75% 8%, oklch(0.985 0.012 84), transparent 65%),
			var(--alabaster);
		color: var(--umber);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.museum-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.945 0.016 78 / 0.9);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--hairline);
	}

	.brand-lockup {
		display: flex;
		flex-direction: column;
		gap: 0.08rem;
	}

	.brand-title {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.18em;
	}

	.brand-city {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.room-nav {
		display: flex;
		gap: 0.3rem;
	}

	.room-pill {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.55rem;
		border: 1px solid var(--hairline);
		background: var(--limestone);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		cursor: pointer;
		transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
	}

	.room-pill.active {
		background: var(--umber);
		color: var(--limestone);
		border-color: var(--umber);
	}

	.pill-name {
		display: none;
	}

	/* Foyer Hero */
	.foyer-section {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--hairline);
	}

	.foyer-grid {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.foyer-kicker {
		margin: 0 0 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.16em;
		color: var(--siena);
	}

	.foyer-title {
		margin: 0;
		font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.6rem, 10vw, 5.2rem);
		line-height: 0.94;
		letter-spacing: -0.02em;
	}

	.line-clip {
		display: block;
		overflow: hidden;
	}

	.hero-line {
		display: inline-block;
	}

	.italic-stone {
		font-style: italic;
		color: var(--siena);
	}

	.foyer-lead {
		margin: 1.15rem 0 0;
		max-width: 46ch;
		font-size: 0.96rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.foyer-notes {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--hairline);
		display: grid;
		gap: 0.75rem;
	}

	.foyer-note {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.note-k {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.note-v {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--umber);
	}

	.foyer-cta-row {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.walkthrough-btn {
		min-height: 46px;
		padding: 0.75rem 1.35rem;
		border: 1px solid var(--umber);
		background: var(--umber);
		color: var(--limestone);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
		transition: background 0.25s ease, border-color 0.25s ease;
	}

	.progress-badge {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.hero-sculpture-card {
		position: relative;
		overflow: hidden;
		background: var(--limestone);
		border: 1px solid var(--hairline);
		box-shadow: 0 24px 60px oklch(0.32 0.025 60 / 0.12);
	}

	.sunbeam-wash {
		position: absolute;
		inset: -15%;
		background: linear-gradient(125deg, oklch(1 0.01 85 / 0.45) 0%, transparent 55%);
		pointer-events: none;
		z-index: 2;
	}

	.plate-frame-meta,
	.plate-frame-foot {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.6rem 0.85rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.plate-frame-meta {
		border-bottom: 1px solid var(--hairline);
	}

	.plate-frame-foot {
		border-top: 1px solid var(--hairline);
	}

	.plate-artwork-box {
		padding: 0.65rem;
	}

	.relief-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	/* Gallery Walkthrough */
	.gallery-walkthrough {
		padding: 3.5rem 1rem 4rem;
		border-bottom: 1px solid var(--hairline);
	}

	.walkthrough-grid {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
	}

	.rail-kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.16em;
		color: var(--siena);
	}

	.rail-title {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(1.9rem, 5vw, 2.9rem);
		line-height: 1.05;
	}

	.rail-wing {
		margin: 0.45rem 0 0;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.rail-essay {
		margin: 1rem 0 0;
		max-width: 40ch;
		font-size: 0.94rem;
		line-height: 1.65;
		color: oklch(0.32 0.02 60);
	}

	.rail-dossier {
		margin: 1.35rem 0 0;
		padding-top: 1rem;
		border-top: 1px solid var(--hairline);
		display: grid;
		gap: 0.65rem;
	}

	.rail-dossier dt {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.rail-dossier dd {
		margin: 0.12rem 0 0;
		font-size: 0.86rem;
		color: var(--umber);
	}

	.rail-progress-bar {
		margin-top: 1.4rem;
		width: 100%;
		height: 2px;
		background: var(--hairline);
	}

	.rail-progress-fill {
		width: 100%;
		height: 100%;
		background: var(--siena);
		transform-origin: left center;
		transition: transform 0.35s ease;
	}

	.peel-stack {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.peel-card {
		background: var(--limestone);
		border: 1px solid var(--hairline);
		box-shadow: 0 22px 48px oklch(0.3 0.02 60 / 0.11);
		display: flex;
		flex-direction: column;
		will-change: transform, opacity;
	}

	.peel-header {
		display: flex;
		justify-content: space-between;
		padding: 0.65rem 1rem;
		border-bottom: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.peel-visual {
		padding: 0.75rem;
	}

	.peel-footer {
		padding: 0.85rem 1rem 1rem;
		border-top: 1px solid var(--hairline);
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
	}

	.peel-footer h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.4rem;
		font-weight: 500;
	}

	.peel-footer p {
		margin: 0.2rem 0 0;
		font-size: 0.8rem;
		color: var(--muted);
	}

	.peel-num {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.8rem;
		font-style: italic;
		color: var(--siena);
	}

	/* Colophon */
	.museum-colophon {
		padding: 2.5rem 1rem 3.5rem;
	}

	.colophon-inner {
		max-width: 1320px;
		margin: 0 auto;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.colophon-text {
		margin: 0.35rem 0 0;
		font-size: 0.88rem;
		color: var(--muted);
	}

	.top-return-btn {
		min-height: 44px;
		padding: 0.65rem 1.15rem;
		border: 1px solid var(--hairline);
		background: var(--limestone);
		color: var(--umber);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	@media (min-width: 768px) {
		.museum-header {
			padding: 0.85rem 2.25rem;
		}

		.pill-name {
			display: inline;
		}

		.foyer-section {
			min-height: calc(100dvh - 64px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem 3.5rem;
		}

		.foyer-grid {
			grid-template-columns: 1fr 1.05fr;
			gap: 3.5rem;
		}

		.foyer-notes {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.gallery-walkthrough {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.walkthrough-grid {
			width: 100%;
			grid-template-columns: 0.88fr 1.12fr;
			gap: 3.5rem;
			align-items: center;
		}

		.peel-stack {
			position: relative;
			height: min(72dvh, 610px);
		}

		.peel-card {
			position: absolute;
			inset: 0;
			justify-content: space-between;
		}

		.peel-visual {
			flex: 1;
			display: flex;
			align-items: center;
			overflow: hidden;
		}

		.peel-visual .relief-svg {
			height: 100%;
			object-fit: cover;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.walkthrough-btn:hover {
			background: var(--siena);
			border-color: var(--siena);
		}

		.room-pill:hover,
		.top-return-btn:hover {
			border-color: var(--umber);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.peel-card,
		.hero-sculpture-card {
			will-change: auto;
		}
	}
</style>
