<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface TeaSpecimen {
		id: string;
		num: string;
		kanji: string;
		name: string;
		kiln: string;
		temp: string;
		tone: string;
		note: string;
	}

	const SPECIMENS: TeaSpecimen[] = [
		{
			id: 'sp-1',
			num: '01',
			kanji: '天目',
			name: 'Tenmoku Iron',
			kiln: 'UJI ANAGAMA',
			temp: '1280°C',
			tone: '#2a2622',
			note: 'Deep hare’s-fur iron glaze pooling black inside a conical tea bowl.'
		},
		{
			id: 'sp-2',
			num: '02',
			kanji: '備前',
			name: 'Bizen Pine Ash',
			kiln: 'OKAYAMA WOOD',
			temp: '1240°C',
			tone: '#7d5a44',
			note: 'Unglazed stoneware kissed by ten days of red-pine ember drift.'
		},
		{
			id: 'sp-3',
			num: '03',
			kanji: '志野',
			name: 'Shino Feldspar',
			kiln: 'MINO CLIMBING',
			temp: '1220°C',
			tone: '#dfd6c8',
			note: 'Thick milky feldspar crawl with warm iron-oxide pinholes.'
		},
		{
			id: 'sp-4',
			num: '04',
			kanji: '織部',
			name: 'Oribe Copper',
			kiln: 'KYOTO RIDGE',
			temp: '1230°C',
			tone: '#4a6b54',
			note: 'Translucent copper-moss wash brushed across asymmetric clay walls.'
		},
		{
			id: 'sp-5',
			num: '05',
			kanji: '萩焼',
			name: 'Hagi Crackle',
			kiln: 'YAMAGUCHI',
			temp: '1210°C',
			tone: '#c9b49c',
			note: 'Porous stoneware whose fine crazing darkens gently with decades of matcha.'
		}
	];

	let fanPct = $state<number>(0);
	let selectedIdx = $state<number>(2);
	let lenisRef = $state<Lenis | null>(null);

	function jumpTo(id: string) {
		if (id === 'sec-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.1 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		const offset = id === 'sec-fan' && window.innerWidth >= 768 ? Math.round(window.innerHeight * 0.85) : 0;
		if (lenisRef) lenisRef.scrollTo(el, { offset, duration: 1.2 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const fanChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				fanPct = 100;
				gsap.set(root.querySelectorAll('.kt-line, .hero-bowl-card'), { opacity: 1, y: 0 });
				return;
			}

			const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
			intro
				.fromTo('.kt-line', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.12 }, 0.08)
				.fromTo('.hero-bowl-card', { y: 20, opacity: 0.2 }, { y: 0, opacity: 1, duration: 1.15 }, 0.16);

			// Subtle breathing tea-steam rings on first fold
			gsap.to('.steam-ring', {
				y: -14,
				opacity: 0.55,
				duration: 3.6,
				repeat: -1,
				yoyo: true,
				stagger: 0.45,
				ease: 'sine.inOut'
			});

			// Desktop pinned 5-card radial fan arc
			mm.add('(min-width: 768px)', () => {
				const cards = Array.from(root.querySelectorAll<HTMLElement>('.fan-card'));
				const fanTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.sec-fan',
						start: 'top top',
						end: '+=155%',
						pin: true,
						pinType: 'transform',
						scrub: 0.75,
						anticipatePin: 1,
						onUpdate: (self) => {
							fanPct = Math.round(self.progress * 100);
							selectedIdx = Math.min(SPECIMENS.length - 1, Math.floor(self.progress * SPECIMENS.length));
						}
					}
				});

				cards.forEach((card, idx) => {
					const offset = idx - 2; // -2, -1, 0, +1, +2
					fanTl.to(
						card,
						{
							x: offset * 215,
							y: Math.abs(offset) * 28,
							rotation: offset * 8.5,
							ease: 'power2.out',
							duration: 1
						},
						0
					);
				});
			});
		}, root);

		if (!reducedMotion) {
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
				{ order: -1, label: 'lenis-katsura' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-katsura' }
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

<div class="kt-shell" {@attach fanChoreography}>
	<header class="kt-header">
		<div class="kt-brand">
			<span class="seal-box" aria-hidden="true">茶</span>
			<div>
				<span class="kt-name">KATSURA TEA &amp; CLAY</span>
				<span class="kt-sub">UJI, KYOTO · FIVE GLAZE ARCHIVE</span>
			</div>
		</div>

		<nav class="kt-nav" aria-label="Archive sections">
			<button type="button" class="kt-tab" onclick={() => jumpTo('sec-hero')}>01 KILN</button>
			<button type="button" class="kt-tab active" onclick={() => jumpTo('sec-fan')}>02 GLAZE FAN</button>
		</nav>
	</header>

	<!-- ACT I: First Fold -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<p class="kt-kicker">UJI CERAMIC FOLIO · AUTUMN FIRING</p>
				<h1 class="kt-h1">
					<span class="clip-w"><span class="kt-line">Five Glazes,</span></span>
					<span class="clip-w"><span class="kt-line moss-it">Unfolded Gently</span></span>
				</h1>
				<p class="kt-lead">
					Five wood-fired stoneware glazes from Kyoto, Mino, and Bizen—resting as a single washi
					folio that fans gracefully across an arc as you scroll.
				</p>

				<div class="hero-actions">
					<button type="button" class="sumi-btn" onclick={() => jumpTo('sec-fan')}>
						UNFOLD SPECIMEN FAN ↓
					</button>
					<span class="fan-readout">FAN ARC {fanPct}%</span>
				</div>
			</div>

			<div class="hero-bowl-card">
				<div class="card-bar">
					<span>SPECIMEN · CHAWAN PROFILE</span>
					<span>1240°C WOOD KILN</span>
				</div>
				<div class="bowl-art">
					<svg class="bowl-svg" viewBox="0 0 520 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
						<rect width="520" height="320" fill="#efe9dc" />
						<circle class="steam-ring" cx="260" cy="96" r="46" fill="none" stroke="#8b7d6b" stroke-opacity="0.28" />
						<circle class="steam-ring" cx="260" cy="82" r="70" fill="none" stroke="#8b7d6b" stroke-opacity="0.18" />
						<path d="M150 132 Q158 248 220 262 L300 262 Q362 248 370 132 Z" fill="#3a332b" />
						<ellipse cx="260" cy="132" rx="110" ry="16" fill="#5b6d54" />
						<rect x="224" y="262" width="72" height="14" fill="#2c2620" />
					</svg>
				</div>
				<div class="card-bar bot-bar">
					<span>UJI MATCHA · STONEWARE</span>
					<span class="hanko-txt">宇治</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned 5-Card Radial Fan -->
	<section id="sec-fan" class="sec-fan">
		<div class="fan-wrap">
			<div class="fan-header">
				<div>
					<p class="kt-kicker">ACT II · RADIAL SCROLL CARD FAN ({fanPct}%)</p>
					<h2 class="kt-h2">Active Glaze: <span class="moss-it">{SPECIMENS[selectedIdx]?.name}</span></h2>
				</div>
				<span class="fan-kiln">{SPECIMENS[selectedIdx]?.kiln} · {SPECIMENS[selectedIdx]?.temp}</span>
			</div>

			<div class="fan-arena">
				{#each SPECIMENS as sp, idx (sp.id)}
					<button
						type="button"
						class="fan-card"
						class:active={selectedIdx === idx}
						style={`z-index: ${idx + 1}`}
						onclick={() => (selectedIdx = idx)}
					>
						<div class="fan-top">
							<span>{sp.num}</span>
							<span>{sp.temp}</span>
						</div>
						<div class="glaze-swatch" style={`background: ${sp.tone}`}>
							<span class="swatch-kanji">{sp.kanji}</span>
						</div>
						<div class="fan-body">
							<h3>{sp.name}</h3>
							<span class="fan-sub">{sp.kiln}</span>
							<p>{sp.note}</p>
						</div>
					</button>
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

	.kt-shell {
		--washi: oklch(0.94 0.018 85);
		--card: oklch(0.974 0.012 86);
		--sumi: oklch(0.2 0.012 72);
		--moss: oklch(0.44 0.045 130);
		--hanko: oklch(0.54 0.17 30);
		--muted: oklch(0.46 0.015 76);
		--rule: oklch(0.32 0.015 75 / 0.18);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--washi);
		color: var(--sumi);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.kt-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: var(--washi);
		border-bottom: 1px solid var(--rule);
	}

	.kt-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.seal-box {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1.5px solid var(--hanko);
		color: var(--hanko);
		font-family: Georgia, serif;
		font-weight: 700;
	}

	.kt-name {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.kt-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.kt-nav {
		display: flex;
		gap: 0.35rem;
	}

	.kt-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.7rem;
		border: 1px solid var(--rule);
		background: var(--card);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.kt-tab.active {
		background: var(--sumi);
		color: var(--card);
		border-color: var(--sumi);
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

	.kt-kicker {
		margin: 0 0 0.6rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.15em;
		color: var(--hanko);
	}

	.kt-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.6rem, 10vw, 5.1rem);
		line-height: 0.96;
	}

	.clip-w {
		display: block;
		overflow: hidden;
		padding-bottom: 0.12em;
	}

	.kt-line {
		display: inline-block;
	}

	.moss-it {
		font-style: italic;
		color: var(--moss);
	}

	.kt-lead {
		margin: 1rem 0 0;
		max-width: 44ch;
		font-size: 0.96rem;
		line-height: 1.66;
		color: var(--muted);
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.sumi-btn {
		min-height: 46px;
		padding: 0.72rem 1.35rem;
		border: 1px solid var(--sumi);
		background: var(--sumi);
		color: var(--card);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.fan-readout {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.hero-bowl-card {
		background: var(--card);
		border: 1px solid var(--rule);
		box-shadow: 0 22px 52px oklch(0.32 0.02 75 / 0.12);
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.6rem 0.9rem;
		border-bottom: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bot-bar {
		border-bottom: none;
		border-top: 1px solid var(--rule);
	}

	.hanko-txt {
		color: var(--hanko);
		font-weight: 700;
	}

	.bowl-art {
		padding: 0.65rem;
	}

	.bowl-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	/* Act II Radial Fan */
	.sec-fan {
		padding: 3.5rem 1rem 5rem;
	}

	.fan-wrap {
		width: 100%;
		max-width: 1320px;
		margin: 0 auto;
	}

	.fan-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.kt-h2 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(1.9rem, 5vw, 3.1rem);
		font-weight: 500;
	}

	.fan-kiln {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.fan-arena {
		display: grid;
		gap: 1rem;
	}

	.fan-card {
		padding: 1rem;
		background: var(--card);
		border: 1px solid var(--rule);
		color: var(--sumi);
		text-align: left;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		box-shadow: 0 18px 40px oklch(0.32 0.02 75 / 0.12);
		cursor: pointer;
		will-change: transform;
	}

	.fan-card.active {
		border-color: var(--moss);
	}

	.fan-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.glaze-swatch {
		height: 112px;
		display: grid;
		place-items: center;
		border: 1px solid var(--rule);
	}

	.swatch-kanji {
		font-family: Georgia, serif;
		font-size: 1.7rem;
		color: oklch(0.96 0.01 85 / 0.88);
		text-shadow: 0 2px 10px oklch(0.1 0 0 / 0.4);
	}

	.fan-body h3 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.45rem;
		font-weight: 500;
	}

	.fan-sub {
		display: block;
		margin-top: 0.15rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		color: var(--moss);
	}

	.fan-body p {
		margin: 0.55rem 0 0;
		font-size: 0.84rem;
		line-height: 1.5;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.kt-header {
			padding: 0.85rem 2.25rem;
		}

		.kt-sub {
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

		.sec-fan {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.fan-arena {
			position: relative;
			height: 440px;
			display: grid;
			place-items: center;
		}

		.fan-card {
			position: absolute;
			width: 245px;
			min-height: 335px;
		}
	}
</style>
