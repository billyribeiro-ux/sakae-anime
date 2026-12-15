<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface ScentChapter {
		id: string;
		tier: string;
		volatileWindow: string;
		title: string;
		origin: string;
		notes: string[];
		extraction: string;
		story: string;
		surfaceOklch: string;
		accentOklch: string;
		motif: 'bergamot' | 'fig' | 'vetiver';
	}

	const SCENT_CHAPTERS: ScentChapter[] = [
		{
			id: 'note-top',
			tier: 'TOP NOTE · 01',
			volatileWindow: '0 — 25 MIN',
			title: 'Green Bergamot & Coastal Cypress',
			origin: 'REGGIO CALABRIA & ESTÉREL',
			notes: ['Cold-Pressed Bergamot Rind', 'Crushed Cypress Needle', 'Bitter Petitgrain'],
			extraction: 'Cold Expression · 18°C',
			story:
				'Harvested before the autumn rains while the rind remains emerald-green, opening with crisp citrus oil and resinous pine needles.',
			surfaceOklch: 'oklch(0.925 0.032 138)',
			accentOklch: 'oklch(0.42 0.09 148)',
			motif: 'bergamot'
		},
		{
			id: 'note-heart',
			tier: 'HEART NOTE · 02',
			volatileWindow: '25 MIN — 4 HRS',
			title: 'Wild Fig Leaf & Florentine Orris',
			origin: 'GRASSE & TUSCAN HILLS',
			notes: ['Crushed Fig Sap', 'Aged Iris Pallida Butter', 'White Chamomile'],
			extraction: 'Steam Hydro-Distillation · 36 Months',
			story:
				'Three-year cured orris rhizomes fold velvet powdery warmth into the milky green snap of sun-warmed Mediterranean fig leaves.',
			surfaceOklch: 'oklch(0.935 0.03 78)',
			accentOklch: 'oklch(0.54 0.12 48)',
			motif: 'fig'
		},
		{
			id: 'note-base',
			tier: 'BASE NOTE · 03',
			volatileWindow: '4 — 14 HRS',
			title: 'Smoked Vetiver & Cistus Labdanum',
			origin: 'HAITI & ANDALUSIA',
			notes: ['Root-Washed Vetiver', 'Wild Rockrose Resin', 'Atlas Cedarwood'],
			extraction: 'Copper Alembic Maceration · 90 Days',
			story:
				'Earthy vetiver roots steeped in ambered rockrose resin anchor the composition with dry mineral warmth long into the evening.',
			surfaceOklch: 'oklch(0.905 0.032 54)',
			accentOklch: 'oklch(0.48 0.11 36)',
			motif: 'vetiver'
		}
	];

	let activeNote = $state<number>(0);
	let scrollPct = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const activeSurface = $derived(
		SCENT_CHAPTERS[activeNote]?.surfaceOklch ?? 'oklch(0.945 0.025 112)'
	);
	const activeAccent = $derived(
		SCENT_CHAPTERS[activeNote]?.accentOklch ?? 'oklch(0.42 0.09 148)'
	);

	function jumpToNote(idx: number) {
		activeNote = idx;
		const el = document.getElementById('sec-pyramid');
		if (!el) return;
		if (lenisRef) {
			lenisRef.scrollTo(el, { offset: 0, duration: 1.1 });
		} else {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const botanicalChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.bot-line, .organic-vessel, .scent-card'), {
					opacity: 1,
					y: 0,
					scale: 1,
					clearProps: 'clipPath,transform'
				});
				return;
			}

			// First-fold organic botanical entrance
			const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			introTl
				.fromTo('.bot-kicker', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.06)
				.fromTo(
					'.bot-line',
					{ yPercent: 105, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.11 },
					0.12
				)
				.fromTo(
					'.organic-vessel',
					{
						clipPath: 'polygon(12% 4%, 92% 0%, 100% 88%, 84% 100%, 4% 94%, 0% 18%)',
						scale: 0.94,
						opacity: 0.25
					},
					{
						clipPath: 'polygon(4% 0%, 96% 2%, 100% 94%, 92% 100%, 2% 98%, 0% 6%)',
						scale: 1,
						opacity: 1,
						duration: 1.25,
						ease: 'expo.out'
					},
					0.18
				);

			// Gentle organic botanical aura drift
			gsap.to('.botanical-aura', {
				scale: 1.12,
				rotation: 8,
				duration: 5,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					scrollPct = Math.round(self.progress * 100);
				}
			});

			// Desktop pinned stacking translucent scent-note cards that peel smoothly on scroll
			mm.add('(min-width: 768px)', () => {
				const cards = Array.from(root.querySelectorAll<HTMLElement>('.scent-card'));
				if (cards.length > 1) {
					const peelTl = gsap.timeline({
						scrollTrigger: {
							trigger: '.sec-pyramid',
							start: 'top top',
							end: () => `+=${cards.length * 640}`,
							pin: true,
							pinType: 'transform',
							scrub: 0.75,
							anticipatePin: 1,
							onUpdate: (self) => {
								activeNote = Math.min(
									SCENT_CHAPTERS.length - 1,
									Math.floor(self.progress * SCENT_CHAPTERS.length)
								);
							}
						}
					});

					cards.forEach((card, idx) => {
						if (idx === cards.length - 1) return;
						peelTl.to(
							card,
							{
								yPercent: -108,
								scale: 0.93,
								rotation: 1.8,
								opacity: 0.1,
								ease: 'power2.inOut',
								duration: 1
							},
							idx
						);
						const nextCard = cards[idx + 1];
						if (nextCard) {
							peelTl.fromTo(
								nextCard,
								{ scale: 0.94, y: 26 },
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
				{ order: -1, label: 'lenis-botanical' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-botanical' }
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

{#snippet botanicalPlate(motif: ScentChapter['motif'])}
	<svg class="bot-svg" viewBox="0 0 520 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
		<defs>
			<radialGradient id={`essence-${motif}`} cx="50%" cy="46%" r="60%">
				<stop
					offset="0%"
					stop-color={motif === 'bergamot' ? '#8eb897' : motif === 'fig' ? '#d4a373' : '#b57b5b'}
					stop-opacity="0.62"
				/>
				<stop
					offset="62%"
					stop-color={motif === 'bergamot' ? '#d4e2d4' : motif === 'fig' ? '#f0e2ce' : '#e6d3c3'}
					stop-opacity="0.35"
				/>
				<stop offset="100%" stop-color="#f6f3eb" stop-opacity="0" />
			</radialGradient>
		</defs>

		<rect width="520" height="360" fill="#f7f4ec" />
		<circle cx="260" cy="175" r="158" fill={`url(#essence-${motif})`} />

		{#if motif === 'bergamot'}
			<!-- Organic botanical stem & curved leaves -->
			<path d="M260 322 Q256 210 264 62" fill="none" stroke="#2d4c3b" stroke-width="2.2" />
			<path d="M260 226 Q168 188 148 118 Q220 132 260 198" fill="#5e8c6a" fill-opacity="0.45" stroke="#2d4c3b" stroke-width="1.3" />
			<path d="M262 178 Q356 146 378 88 Q308 102 262 154" fill="#7aa682" fill-opacity="0.45" stroke="#2d4c3b" stroke-width="1.3" />
			<circle cx="264" cy="108" r="34" fill="#d9b25f" fill-opacity="0.52" stroke="#2d4c3b" stroke-width="1.2" />
		{:else if motif === 'fig'}
			<path d="M188 262 Q260 54 332 262 Q260 318 188 262 Z" fill="#c79563" fill-opacity="0.38" stroke="#5b3e28" stroke-width="1.4" />
			<path d="M260 88 L260 296" stroke="#5b3e28" stroke-opacity="0.55" stroke-width="1.2" />
			<path d="M260 162 L214 210 M260 162 L306 210 M260 214 L222 254 M260 214 L298 254" stroke="#5b3e28" stroke-opacity="0.4" stroke-width="1" />
		{:else}
			<!-- Vetiver roots & amber alembic rings -->
			<circle cx="260" cy="175" r="106" fill="none" stroke="#7d4f38" stroke-opacity="0.35" stroke-width="1.5" />
			<circle cx="260" cy="175" r="68" fill="#c28562" fill-opacity="0.32" stroke="#7d4f38" stroke-width="1.2" />
			<path d="M260 68 Q228 168 258 302 M260 68 Q294 176 266 306 M260 102 Q204 202 228 296" fill="none" stroke="#5c3926" stroke-width="1.4" />
		{/if}
	</svg>
{/snippet}

<div
	class="botanical-shell"
	style={`--surface-bg: ${activeSurface}; --accent-tone: ${activeAccent};`}
	{@attach botanicalChoreography}
>
	<!-- Top Apothecary Bar -->
	<header class="bot-header">
		<div class="brand-pair">
			<span class="bot-monogram" aria-hidden="true">MH</span>
			<div>
				<span class="brand-name">MAISON HERBAIRE</span>
				<span class="brand-origin">GRASSE · HAUTE PARFUMERIE BOTANIQUE</span>
			</div>
		</div>

		<nav class="note-nav" aria-label="Scent pyramid chapters">
			{#each SCENT_CHAPTERS as ch, idx (ch.id)}
				<button
					type="button"
					class="note-pill"
					class:active={activeNote === idx}
					onclick={() => jumpToNote(idx)}
				>
					<span>0{idx + 1}</span>
					<span class="pill-tier">{ch.tier.split(' ')[0]}</span>
				</button>
			{/each}
		</nav>
	</header>

	<!-- FIRST FOLD: Botanical Perfume House Opening -->
	<section class="bot-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<p class="bot-kicker">EXTRAIT DE PARFUM NO. 04 · WILD-HARVESTED IN PROVENCE</p>
				<h1 class="bot-h1">
					<span class="mask-clip"><span class="bot-line">Distilled From</span></span>
					<span class="mask-clip"><span class="bot-line italic-bot">Wild Flora</span></span>
				</h1>
				<p class="bot-lead">
					Macerated for ninety days in copper alembics, Extrait No. 04 unfolds across three
					living botanical chords—from emerald bergamot rind to warm Florentine orris and
					smoked vetiver root.
				</p>

				<div class="distillation-bar">
					<div>
						<span class="spec-k">CONCENTRATION</span>
						<span class="spec-v">32% BOTANICAL OIL</span>
					</div>
					<div>
						<span class="spec-k">MACERATION</span>
						<span class="spec-v">90 DAYS · COPPER</span>
					</div>
					<div>
						<span class="spec-k">HARVEST</span>
						<span class="spec-v">AUTUMN 2026</span>
					</div>
				</div>

				<div class="hero-btn-row">
					<button type="button" class="forest-cta" onclick={() => jumpToNote(0)}>
						UNFOLD SCENT PYRAMID ↓
					</button>
					<span class="depth-tag">BOTANICAL DEPTH · {scrollPct}%</span>
				</div>
			</div>

			<!-- Organic Polygon Clip-Path Botanical Specimen -->
			<div class="organic-vessel">
				<div class="botanical-aura" aria-hidden="true"></div>
				<div class="vessel-head">
					<span>SPECIMEN · EXTRAIT 04</span>
					<span>50 ML · FLACON</span>
				</div>
				<div class="vessel-art">
					{@render botanicalPlate('bergamot')}
				</div>
				<div class="vessel-foot">
					<span>Bergamot · Fig Leaf · Smoked Vetiver</span>
					<span>GRASSE</span>
				</div>
			</div>
		</div>
	</section>

	<!-- PINNED STACKING TRANSLUCENT SCENT-NOTE CARDS -->
	<section id="sec-pyramid" class="sec-pyramid">
		<div class="pyramid-grid">
			<aside class="pyramid-narrative">
				<span class="bot-kicker">{SCENT_CHAPTERS[activeNote]?.tier} · {SCENT_CHAPTERS[activeNote]?.volatileWindow}</span>
				<h2 class="pyramid-h2">{SCENT_CHAPTERS[activeNote]?.title}</h2>
				<p class="pyramid-origin">{SCENT_CHAPTERS[activeNote]?.origin}</p>
				<p class="pyramid-story">{SCENT_CHAPTERS[activeNote]?.story}</p>

				<ul class="accord-list">
					{#each SCENT_CHAPTERS[activeNote]?.notes ?? [] as item (item)}
						<li>{item}</li>
					{/each}
				</ul>

				<div class="chapter-switcher">
					{#each SCENT_CHAPTERS as ch, idx (ch.id)}
						<button
							type="button"
							class="switch-btn"
							class:active={activeNote === idx}
							onclick={() => (activeNote = idx)}
						>
							{ch.tier}
						</button>
					{/each}
				</div>
			</aside>

			<div class="scent-stack">
				{#each SCENT_CHAPTERS as ch, idx (ch.id)}
					<article class="scent-card" style={`z-index: ${SCENT_CHAPTERS.length - idx}`}>
						<div class="scent-card-top">
							<span>{ch.tier}</span>
							<span>{ch.volatileWindow}</span>
						</div>
						<div class="scent-card-art">
							{@render botanicalPlate(ch.motif)}
						</div>
						<div class="scent-card-foot">
							<div>
								<h3>{ch.title}</h3>
								<p>{ch.extraction}</p>
							</div>
							<span class="scent-roman">0{idx + 1}</span>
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
		background: oklch(0.94 0.025 112);
		color: oklch(0.22 0.04 148);
	}

	.botanical-shell {
		--ink: oklch(0.22 0.04 148);
		--muted: oklch(0.42 0.032 135);
		--glass: oklch(0.985 0.012 95 / 0.72);
		--hairline: oklch(0.28 0.04 145 / 0.16);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--surface-bg, oklch(0.945 0.025 112));
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
		transition: background-color 0.7s ease;
	}

	.bot-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.97 0.016 105 / 0.8);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--hairline);
	}

	.brand-pair {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.bot-monogram {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		border: 1px solid var(--accent-tone);
		color: var(--accent-tone);
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 0.9rem;
		font-weight: 600;
	}

	.brand-name {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.brand-origin {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.note-nav {
		display: flex;
		gap: 0.35rem;
	}

	.note-pill {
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

	.note-pill.active {
		background: var(--ink);
		color: oklch(0.97 0.012 95);
		border-color: var(--ink);
	}

	.pill-tier {
		display: none;
	}

	/* Hero */
	.bot-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--hairline);
	}

	.hero-grid {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.bot-kicker {
		margin: 0 0 0.65rem;
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.15em;
		color: var(--accent-tone);
	}

	.bot-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.55rem, 10vw, 5.1rem);
		line-height: 0.96;
		letter-spacing: -0.02em;
	}

	.mask-clip {
		display: block;
		overflow: hidden;
		padding-bottom: 0.12em;
	}

	.bot-line {
		display: inline-block;
	}

	.italic-bot {
		font-style: italic;
		color: var(--accent-tone);
	}

	.bot-lead {
		margin: 1rem 0 0;
		max-width: 45ch;
		font-size: 0.96rem;
		line-height: 1.64;
		color: var(--muted);
	}

	.distillation-bar {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--hairline);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.spec-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.spec-v {
		display: block;
		margin-top: 0.15rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--ink);
	}

	.hero-btn-row {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.forest-cta {
		min-height: 46px;
		padding: 0.75rem 1.4rem;
		border-radius: 999px;
		border: 1px solid var(--ink);
		background: var(--ink);
		color: oklch(0.97 0.012 95);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.depth-tag {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
		letter-spacing: 0.1em;
	}

	.organic-vessel {
		position: relative;
		overflow: hidden;
		background: var(--glass);
		backdrop-filter: blur(10px);
		border: 1px solid var(--hairline);
		border-radius: 28px 10px 28px 10px;
		box-shadow: 0 24px 60px oklch(0.32 0.04 140 / 0.12);
	}

	.botanical-aura {
		position: absolute;
		inset: -15%;
		background: radial-gradient(circle at 65% 25%, oklch(0.84 0.07 135 / 0.35), transparent 60%);
		pointer-events: none;
		z-index: 2;
	}

	.vessel-head,
	.vessel-foot {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.vessel-head {
		border-bottom: 1px solid var(--hairline);
	}

	.vessel-foot {
		border-top: 1px solid var(--hairline);
	}

	.vessel-art {
		padding: 0.75rem;
	}

	.bot-svg {
		width: 100%;
		height: auto;
		display: block;
		border-radius: 16px 6px 16px 6px;
	}

	/* Scent Pyramid Section */
	.sec-pyramid {
		padding: 3.5rem 1rem 5rem;
	}

	.pyramid-grid {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		gap: 2.25rem;
		align-items: center;
	}

	.pyramid-h2 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(1.9rem, 5vw, 3rem);
		line-height: 1.04;
	}

	.pyramid-origin {
		margin: 0.45rem 0 0;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.pyramid-story {
		margin: 1rem 0 0;
		max-width: 42ch;
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--ink);
	}

	.accord-list {
		margin: 1.25rem 0 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.accord-list li {
		padding: 0.35rem 0.75rem;
		border-radius: 999px;
		border: 1px solid var(--hairline);
		background: var(--glass);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--ink);
	}

	.chapter-switcher {
		margin-top: 1.4rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.switch-btn {
		min-height: 44px;
		padding: 0.45rem 0.85rem;
		border-radius: 999px;
		border: 1px solid var(--hairline);
		background: var(--glass);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.switch-btn.active {
		border-color: var(--accent-tone);
		background: var(--accent-tone);
		color: oklch(0.98 0.01 95);
	}

	.scent-stack {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.scent-card {
		background: var(--glass);
		backdrop-filter: blur(14px);
		border: 1px solid oklch(1 0 0 / 0.55);
		border-radius: 26px 10px 26px 10px;
		box-shadow: 0 22px 48px oklch(0.3 0.04 120 / 0.14);
		display: flex;
		flex-direction: column;
		will-change: transform, opacity;
	}

	.scent-card-top {
		display: flex;
		justify-content: space-between;
		padding: 0.7rem 1rem;
		border-bottom: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.scent-card-art {
		padding: 0.75rem;
	}

	.scent-card-foot {
		padding: 0.85rem 1rem 1.05rem;
		border-top: 1px solid var(--hairline);
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
	}

	.scent-card-foot h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.4rem;
		font-weight: 500;
	}

	.scent-card-foot p {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.scent-roman {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-style: italic;
		font-size: 1.8rem;
		color: var(--accent-tone);
	}

	@media (min-width: 768px) {
		.bot-header {
			padding: 0.85rem 2.25rem;
		}

		.brand-origin,
		.pill-tier {
			display: inline;
		}

		.bot-hero {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-grid {
			grid-template-columns: 1fr 1.04fr;
			gap: 3.25rem;
		}

		.sec-pyramid {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.pyramid-grid {
			width: 100%;
			grid-template-columns: 0.9fr 1.1fr;
			gap: 3.5rem;
		}

		.scent-stack {
			position: relative;
			height: min(70dvh, 580px);
		}

		.scent-card {
			position: absolute;
			inset: 0;
			justify-content: space-between;
		}

		.scent-card-art {
			flex: 1;
			display: flex;
			align-items: center;
			overflow: hidden;
		}

		.scent-card-art .bot-svg {
			height: 100%;
			object-fit: cover;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.forest-cta:hover {
			background: var(--accent-tone);
			border-color: var(--accent-tone);
		}

		.note-pill:hover,
		.switch-btn:hover {
			border-color: var(--ink);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.botanical-shell,
		.scent-card {
			transition: none;
			will-change: auto;
		}
	}
</style>
