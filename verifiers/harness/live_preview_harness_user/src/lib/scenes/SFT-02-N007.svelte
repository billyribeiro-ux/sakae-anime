<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface CraftEntry {
		id: string;
		roman: string;
		kanji: string;
		title: string;
		craft: string;
		season: string;
		haiku: [string, string, string];
		body: string;
		motif: 'shoji' | 'chawan' | 'hinoki';
	}

	const ENTRIES: CraftEntry[] = [
		{
			id: 'craft-washi',
			roman: 'I',
			kanji: '和紙',
			title: 'Winter Kozo Pressing',
			craft: 'ECHIZEN HAND-LAID WASHI',
			season: 'FIRST FROST · NOVEMBER',
			haiku: ['Cold river fiber,', 'lifted twice through bamboo screen,', 'holds the morning mist.'],
			body:
				'Mulberry inner bark is rinsed in snowmelt before dawn so the mucilage binds long, unbroken fibers into luminous sheets that soften direct sunlight.',
			motif: 'shoji'
		},
		{
			id: 'craft-raku',
			roman: 'II',
			kanji: '楽焼',
			title: 'Kiln Reduction at Dusk',
			craft: 'BLACK RAKU TEA VESSEL',
			season: 'EMBER HOUR · 980°C',
			haiku: ['Ash falls on dark glaze,', 'crackle blooms in cedar smoke,', 'warmth fits quiet palms.'],
			body:
				'Drawn glowing from the charcoal kiln with iron tongs, each hand-pinched chawan cools in damp pine needles, sealing asymmetrical crackle lines in mineral iron.',
			motif: 'chawan'
		},
		{
			id: 'craft-hinoki',
			roman: 'III',
			kanji: '木組',
			title: 'Mortise Without Iron',
			craft: 'YOSHINO HINOKI JOINERY',
			season: 'QUIET RAIN · MARCH',
			haiku: ['Two cedar shoulders,', 'planed to whisper as they meet,', 'stand a hundred years.'],
			body:
				'Hand-planed cypress beams interlock through concealed kanawa-tsugi joints, allowing the tea-room frame to breathe with Kyoto humidity across generations.',
			motif: 'hinoki'
		}
	];

	let activeEntry = $state<number>(0);
	let scrollDepth = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	function jumpToEntry(idx: number) {
		activeEntry = idx;
		const el = document.getElementById(ENTRIES[idx]?.id ?? 'craft-washi');
		if (!el) return;
		if (lenisRef) {
			lenisRef.scrollTo(el, { offset: -72, duration: 1.35 });
		} else {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	}

	const wabiChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.wabi-line, .hero-washi-plate, .veil-reveal'), {
					opacity: 1,
					y: 0,
					clearProps: 'clipPath,transform'
				});
				return;
			}

			// Serene entrance choreography
			const introTl = gsap.timeline({ defaults: { ease: 'power2.out' } });
			introTl
				.fromTo('.journal-kicker', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, 0.08)
				.fromTo(
					'.wabi-line',
					{ yPercent: 100, opacity: 0 },
					{ yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.14 },
					0.15
				)
				.fromTo(
					'.hero-washi-plate',
					{ clipPath: 'inset(0% 24% 0% 0%)', opacity: 0.2 },
					{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.35, ease: 'power3.out' },
					0.2
				);

			// Gentle ink-mist drift on first-fold plate
			gsap.to('.mist-veil', {
				xPercent: 10,
				opacity: 0.75,
				duration: 5.5,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			// Overall scroll depth
			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					scrollDepth = self.progress;
				}
			});

			// Gentle clip-path horizontal-veil reveals + multi-depth paper-plate parallax
			ENTRIES.forEach((entry, idx) => {
				const section = root.querySelector<HTMLElement>(`#${entry.id}`);
				if (!section) return;

				ScrollTrigger.create({
					trigger: section,
					start: 'top 55%',
					end: 'bottom 45%',
					onEnter: () => {
						activeEntry = idx;
					},
					onEnterBack: () => {
						activeEntry = idx;
					}
				});

				const veil = section.querySelector<HTMLElement>('.veil-reveal');
				if (veil) {
					gsap.fromTo(
						veil,
						{ clipPath: 'inset(0% 100% 0% 0%)' },
						{
							clipPath: 'inset(0% 0% 0% 0%)',
							ease: 'power2.out',
							scrollTrigger: {
								trigger: section,
								start: 'top 82%',
								end: 'top 30%',
								scrub: 0.75
							}
						}
					);
				}

				const plate = section.querySelector<HTMLElement>('.paper-depth-plate');
				if (plate) {
					gsap.fromTo(
						plate,
						{ yPercent: 8 },
						{
							yPercent: -8,
							ease: 'none',
							scrollTrigger: {
								trigger: section,
								start: 'top bottom',
								end: 'bottom top',
								scrub: 0.8
							}
						}
					);
				}
			});
		}, root);

		if (!reducedMotion) {
			// Serene Lenis inertia scroll (low lerp for meditative glide)
			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.065,
				smoothWheel: true,
				touchMultiplier: 1.0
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
				{ order: -1, label: 'lenis-wabi' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-wabi' }
			);
		}

		return () => {
			unsubLenis?.();
			unsubGsap?.();
			Tempus.pause();
			lenis?.destroy();
			lenisRef = null;
			ScrollTrigger.disable(false, true);
			ctx.revert();
			ScrollTrigger.getAll().forEach((t) => t.kill());
			ScrollTrigger.disable(false, true);
			gsap.killTweensOf('*');
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};
</script>

{#snippet craftArtwork(motif: CraftEntry['motif'])}
	<svg class="wabi-svg" viewBox="0 0 560 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
		<defs>
			<linearGradient id={`washi-${motif}`} x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stop-color="#f6f1e6" />
				<stop offset="55%" stop-color="#e9e1d2" />
				<stop offset="100%" stop-color="#d8cebc" />
			</linearGradient>
			<radialGradient id={`sumi-${motif}`} cx="50%" cy="48%" r="55%">
				<stop offset="0%" stop-color="#35312c" stop-opacity="0.18" />
				<stop offset="100%" stop-color="#35312c" stop-opacity="0" />
			</radialGradient>
		</defs>

		<rect width="560" height="360" fill={`url(#washi-${motif})`} />
		<rect width="560" height="360" fill={`url(#sumi-${motif})`} />

		{#if motif === 'shoji'}
			<!-- Shoji cedar kumiko lattice with soft morning light -->
			<g stroke="#8c7d6b" stroke-opacity="0.45" stroke-width="2">
				{#each [90, 180, 270, 360, 450] as x (x)}
					<line x1={x} y1="24" x2={x} y2="336" />
				{/each}
				{#each [80, 160, 240, 320] as y (y)}
					<line x1="24" y1={y} x2="536" y2={y} />
				{/each}
			</g>
			<circle cx="342" cy="148" r="88" fill="#fffaf0" opacity="0.62" />
			<rect x="468" y="252" width="38" height="38" fill="none" stroke="#b54434" stroke-width="2" />
			<rect x="474" y="258" width="26" height="26" fill="#b54434" opacity="0.88" />
		{:else if motif === 'chawan'}
			<!-- Hand-thrown Raku tea bowl profile & kintsugi hairline -->
			<path d="M168 136 Q172 264 236 276 L324 276 Q388 264 392 136 Z" fill="#2c2824" />
			<ellipse cx="280" cy="136" rx="112" ry="18" fill="#464038" />
			<rect x="238" y="276" width="84" height="16" fill="#3a342e" />
			<path d="M242 152 L256 196 L248 232 L264 268" fill="none" stroke="#c8a86b" stroke-width="1.6" />
			<line x1="88" y1="292" x2="472" y2="292" stroke="#8a7c6a" stroke-opacity="0.45" />
		{:else}
			<!-- Interlocking Hinoki cedar mortise & tenon diagram -->
			<rect x="74" y="136" width="194" height="84" fill="#d8c3a5" stroke="#8c7456" stroke-width="1.5" />
			<rect x="268" y="156" width="54" height="44" fill="#c9b08e" stroke="#8c7456" stroke-width="1.5" />
			<rect x="292" y="136" width="194" height="84" fill="#e6d6be" stroke="#8c7456" stroke-width="1.5" />
			<line x1="292" y1="74" x2="292" y2="286" stroke="#b54434" stroke-opacity="0.55" stroke-dasharray="5 5" />
		{/if}
	</svg>
{/snippet}

<div class="wabi-shell" {@attach wabiChoreography}>
	<!-- Quiet Masthead -->
	<header class="wabi-header">
		<div class="brand-seal-row">
			<span class="hanko-seal" aria-hidden="true">雫</span>
			<div>
				<span class="brand-main">KŌBŌ SHIZUKU</span>
				<span class="brand-sub">KYOTO CRAFT-HOUSE JOURNAL</span>
			</div>
		</div>

		<nav class="chapter-nav" aria-label="Journal chapters">
			{#each ENTRIES as entry, idx (entry.id)}
				<button
					type="button"
					class="wabi-tab"
					class:active={activeEntry === idx}
					onclick={() => jumpToEntry(idx)}
				>
					<span>{entry.roman}</span>
					<span class="tab-kanji">{entry.kanji}</span>
				</button>
			{/each}
		</nav>
	</header>

	<!-- FIRST FOLD: Kyoto Craft-House Opening -->
	<section class="wabi-hero">
		<div class="hero-grid">
			<div class="vertical-season" aria-hidden="true">立冬 · 京都工芸記</div>

			<div class="hero-editorial">
				<p class="journal-kicker">ISSUE XII · HIGASHIYAMA, KYOTO</p>
				<h1 class="wabi-h1">
					<span class="clip-wrap"><span class="wabi-line">Quiet Hands,</span></span>
					<span class="clip-wrap"><span class="wabi-line moss-italic">Imperfect Clay</span></span>
				</h1>
				<p class="wabi-lead">
					A seasonal craft journal observing hand-laid Echizen washi, wood-fired Raku glaze, and
					unfastened Yoshino cedar joinery—paced by gentle inertia and quiet margin verse.
				</p>

				<div class="hero-foot-row">
					<button type="button" class="sumi-cta" onclick={() => jumpToEntry(0)}>
						READ JOURNAL NOTES ↓
					</button>
					<span class="scroll-note">INERTIA DEPTH · {Math.round(scrollDepth * 100)}%</span>
				</div>
			</div>

			<figure class="hero-washi-plate">
				<div class="mist-veil" aria-hidden="true"></div>
				<div class="plate-caption-top">
					<span>PLATE 00 · MORNING SHOJI LIGHT</span>
					<span>HIGASHIYAMA</span>
				</div>
				<div class="plate-art">
					{@render craftArtwork('shoji')}
				</div>
				<figcaption class="plate-caption-bot">
					<span>Unbleached mulberry paper diffused across cedar kumiko</span>
					<span class="seal-tag">立冬</span>
				</figcaption>
			</figure>
		</div>
	</section>

	<!-- JOURNAL CHAPTERS WITH STICKY HAIKU MARGIN NOTES & VEIL REVEALS -->
	<section class="journal-body">
		<div class="journal-layout">
			<aside class="haiku-margin">
				<div class="haiku-card">
					<span class="haiku-label">MARGIN HAIKU · {ENTRIES[activeEntry]?.roman} / III</span>
					<span class="haiku-kanji">{ENTRIES[activeEntry]?.kanji}</span>
					<blockquote class="haiku-lines">
						{#each ENTRIES[activeEntry]?.haiku ?? [] as line (line)}
							<span>{line}</span>
						{/each}
					</blockquote>
					<div class="haiku-season">{ENTRIES[activeEntry]?.season}</div>
				</div>
			</aside>

			<div class="entries-stream">
				{#each ENTRIES as entry (entry.id)}
					<article id={entry.id} class="craft-chapter">
						<div class="chapter-meta-row">
							<span class="chapter-num">{entry.roman} · {entry.craft}</span>
							<span class="chapter-season">{entry.season}</span>
						</div>

						<div class="veil-reveal">
							<div class="paper-depth-plate">
								{@render craftArtwork(entry.motif)}
							</div>
						</div>

						<div class="chapter-text-block">
							<h2 class="chapter-title">{entry.title}</h2>
							<p class="chapter-prose">{entry.body}</p>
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
		background: oklch(0.94 0.018 85);
		color: oklch(0.2 0.012 72);
	}

	.wabi-shell {
		--washi: oklch(0.94 0.018 85);
		--washi-card: oklch(0.972 0.013 86);
		--sumi: oklch(0.2 0.012 72);
		--moss: oklch(0.44 0.04 128);
		--hanko: oklch(0.54 0.17 30);
		--muted: oklch(0.46 0.015 76);
		--hairline: oklch(0.32 0.015 75 / 0.18);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background:
			radial-gradient(ellipse 70% 45% at 25% 5%, oklch(0.98 0.014 88), transparent 65%),
			var(--washi);
		color: var(--sumi);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.wabi-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.94 0.018 85 / 0.92);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--hairline);
	}

	.brand-seal-row {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.hanko-seal {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1.5px solid var(--hanko);
		color: var(--hanko);
		font-family: Georgia, serif;
		font-size: 0.95rem;
		font-weight: 700;
	}

	.brand-main {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: 0.18em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.chapter-nav {
		display: flex;
		gap: 0.35rem;
	}

	.wabi-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.6rem;
		border: 1px solid var(--hairline);
		background: var(--washi-card);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		cursor: pointer;
	}

	.wabi-tab.active {
		border-color: var(--sumi);
		background: var(--sumi);
		color: var(--washi-card);
	}

	.tab-kanji {
		font-family: Georgia, serif;
	}

	/* Hero */
	.wabi-hero {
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

	.vertical-season {
		display: none;
	}

	.journal-kicker {
		margin: 0 0 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.16em;
		color: var(--hanko);
	}

	.wabi-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.5rem, 10vw, 5.1rem);
		line-height: 0.96;
		letter-spacing: -0.02em;
	}

	.clip-wrap {
		display: block;
		overflow: hidden;
	}

	.wabi-line {
		display: inline-block;
	}

	.moss-italic {
		font-style: italic;
		color: var(--moss);
	}

	.wabi-lead {
		margin: 1.15rem 0 0;
		max-width: 44ch;
		font-size: 0.96rem;
		line-height: 1.68;
		color: var(--muted);
	}

	.hero-foot-row {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.sumi-cta {
		min-height: 46px;
		padding: 0.72rem 1.35rem;
		border: 1px solid var(--sumi);
		background: var(--sumi);
		color: var(--washi-card);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.scroll-note {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
		letter-spacing: 0.1em;
	}

	.hero-washi-plate {
		margin: 0;
		position: relative;
		overflow: hidden;
		background: var(--washi-card);
		border: 1px solid var(--hairline);
		box-shadow: 0 22px 52px oklch(0.32 0.02 75 / 0.12);
	}

	.mist-veil {
		position: absolute;
		inset: -10%;
		background: radial-gradient(circle at 30% 30%, oklch(0.99 0.01 88 / 0.45), transparent 60%);
		pointer-events: none;
		z-index: 2;
	}

	.plate-caption-top,
	.plate-caption-bot {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.6rem 0.9rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.plate-caption-top {
		border-bottom: 1px solid var(--hairline);
	}

	.plate-caption-bot {
		border-top: 1px solid var(--hairline);
	}

	.seal-tag {
		color: var(--hanko);
		font-weight: 700;
	}

	.plate-art {
		padding: 0.7rem;
	}

	.wabi-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	/* Journal Body & Sticky Haiku Margin */
	.journal-body {
		padding: 3.5rem 1rem 5rem;
	}

	.journal-layout {
		max-width: 1320px;
		margin: 0 auto;
		display: grid;
		gap: 2.25rem;
	}

	.haiku-card {
		padding: 1.4rem;
		border: 1px solid var(--hairline);
		background: var(--washi-card);
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.haiku-label {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--hanko);
	}

	.haiku-kanji {
		font-family: Georgia, serif;
		font-size: 2.2rem;
		color: var(--sumi);
		line-height: 1;
	}

	.haiku-lines {
		margin: 0;
		padding: 0 0 0 0.9rem;
		border-left: 2px solid var(--moss);
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-style: italic;
		font-size: 1.25rem;
		line-height: 1.5;
		display: flex;
		flex-direction: column;
	}

	.haiku-season {
		padding-top: 0.75rem;
		border-top: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.entries-stream {
		display: flex;
		flex-direction: column;
		gap: 3.5rem;
	}

	.craft-chapter {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.chapter-meta-row {
		display: flex;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.6rem;
		border-bottom: 1px solid var(--hairline);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.chapter-num {
		color: var(--moss);
		font-weight: 700;
	}

	.veil-reveal {
		overflow: hidden;
		border: 1px solid var(--hairline);
		background: var(--washi-card);
		padding: 0.75rem;
	}

	.paper-depth-plate {
		will-change: transform;
	}

	.chapter-title {
		margin: 0.25rem 0 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(1.7rem, 4.5vw, 2.5rem);
		font-weight: 500;
	}

	.chapter-prose {
		margin: 0.5rem 0 0;
		max-width: 56ch;
		font-size: 0.94rem;
		line-height: 1.7;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.wabi-header {
			padding: 0.85rem 2.25rem;
		}

		.brand-sub {
			display: block;
		}

		.wabi-hero {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-grid {
			grid-template-columns: 44px 1fr 1.08fr;
			gap: 2.5rem;
		}

		.vertical-season {
			display: block;
			writing-mode: vertical-rl;
			font-family: Georgia, serif;
			font-size: 0.88rem;
			letter-spacing: 0.35em;
			color: var(--muted);
			border-right: 1px solid var(--hairline);
			padding-right: 0.85rem;
			height: 240px;
		}

		.journal-layout {
			grid-template-columns: 310px minmax(0, 1fr);
			gap: 3.5rem;
			align-items: start;
		}

		.haiku-margin {
			position: sticky;
			top: 6rem;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.sumi-cta:hover {
			background: var(--moss);
			border-color: var(--moss);
		}

		.wabi-tab:hover {
			border-color: var(--sumi);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.paper-depth-plate {
			will-change: auto;
		}
	}
</style>
