<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	// Deterministic pseudo-random reveal order for 15 blocks (5x3 grid)
	const RANDOM_ORDER = [7, 2, 13, 0, 10, 4, 14, 6, 1, 11, 8, 3, 12, 5, 9];
	const BLOCKS = Array.from({ length: 15 }, (_, idx) => ({
		id: idx,
		order: RANDOM_ORDER[idx],
		code: `BLK-${String(idx + 1).padStart(2, '0')}`
	}));

	const SPEED_STREAKS = Array.from({ length: 14 }, (_, idx) => ({
		id: idx,
		topPct: 6 + idx * 6.8,
		widthPct: 18 + ((idx * 17) % 34),
		isVermilion: idx % 4 === 1
	}));

	let velocityKmh = $state<number>(0);
	let blocksClearedPct = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	function jumpTo(id: string) {
		if (id === 'sec-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		const offset = id === 'sec-blocks' && window.innerWidth >= 768 ? Math.round(window.innerHeight * 0.8) : 0;
		if (lenisRef) lenisRef.scrollTo(el, { offset, duration: 1.05 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const stahlwerkChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				blocksClearedPct = 100;
				gsap.set(root.querySelectorAll('.sw-line, .hero-rail-card'), { opacity: 1, y: 0, scale: 1 });
				return;
			}

			const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
			intro
				.fromTo('.sw-line', { yPercent: 108, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.09 }, 0.06)
				.fromTo('.hero-rail-card', { y: 24, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.9 }, 0.18);

			// Ambient kinetic speed streaks on first fold
			gsap.to('.hero-speed-streak', {
				xPercent: 180,
				duration: 2.4,
				stagger: 0.14,
				repeat: -1,
				ease: 'power2.in'
			});

			// Desktop pinned random-blocks concrete shutter reveal
			mm.add('(min-width: 768px)', () => {
				const blocks = Array.from(root.querySelectorAll<HTMLElement>('.rand-block'));
				const sortedBlocks = blocks.sort(
					(a, b) => Number(a.dataset.order ?? 0) - Number(b.dataset.order ?? 0)
				);

				const blockTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.sec-blocks',
						start: 'top top',
						end: '+=155%',
						pin: true,
						pinType: 'transform',
						scrub: 0.6,
						anticipatePin: 1,
						onUpdate: (self) => {
							blocksClearedPct = Math.round(self.progress * 100);
						}
					}
				});

				blockTl.to(sortedBlocks, {
					scaleY: 0,
					opacity: 0,
					stagger: 0.06,
					ease: 'power3.inOut',
					duration: 0.35
				});
			});
		}, root);

		if (!reducedMotion) {
			const streakEls = Array.from(root.querySelectorAll<HTMLElement>('.vel-streak'));
			let targetVel = 0;
			let smoothVel = 0;

			lenis = new Lenis({
				autoRaf: false,
				lerp: 0.09,
				smoothWheel: true,
				touchMultiplier: 1.1
			});
			lenisRef = lenis;

			lenis.on('scroll', (inst) => {
				ScrollTrigger.update();
				targetVel = Math.min(320, Math.abs(inst.velocity) * 14);
			});

			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			Tempus.play();

			unsubLenis = Tempus.add(
				(state) => {
					lenis?.raf(state.time);
					smoothVel += (targetVel - smoothVel) * 0.16;
					targetVel *= 0.86;
					if (smoothVel > 0.5) {
						velocityKmh = Math.round(smoothVel);
						const scaleX = (0.35 + (smoothVel / 320) * 1.4).toFixed(2);
						const opacity = Math.min(0.85, smoothVel / 180).toFixed(2);
						for (const el of streakEls) {
							el.style.transform = `scaleX(${scaleX})`;
							el.style.opacity = opacity;
						}
					} else if (velocityKmh !== 0) {
						velocityKmh = 0;
						for (const el of streakEls) {
							el.style.transform = 'scaleX(0.15)';
							el.style.opacity = '0.08';
						}
					}
				},
				{ order: -1, label: 'lenis-stahlwerk' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-stahlwerk' }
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

<div class="sw-shell" {@attach stahlwerkChoreography}>
	<!-- Velocity-Reactive Kinetic Speed Lines Layer -->
	<div class="speed-lines-layer" aria-hidden="true">
		{#each SPEED_STREAKS as st (st.id)}
			<span
				class="vel-streak"
				class:vermilion={st.isVermilion}
				style={`top: ${st.topPct}%; width: ${st.widthPct}%;`}
			></span>
		{/each}
	</div>

	<header class="sw-header">
		<div class="sw-brand">
			<span class="sw-mark" aria-hidden="true">SW</span>
			<span class="sw-name">STAHLWERK STUDIO</span>
			<span class="sw-loc">DÜSSELDORF · TRANSIT SYSTEMS</span>
		</div>

		<nav class="sw-nav" aria-label="Chapters">
			<button type="button" class="sw-tab active" onclick={() => jumpTo('sec-hero')}>01 VELOCITY</button>
			<button type="button" class="sw-tab" onclick={() => jumpTo('sec-blocks')}>02 BLOCKS</button>
		</nav>
	</header>

	<!-- ACT I: First-Fold Kinetic Speed-Lines Hero -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-grid">
			<div class="hero-left">
				<span class="sw-tag">HEAVY TRANSIT MOTION · SERIES 14</span>
				<h1 class="sw-h1">
					<span class="line-clip"><span class="sw-line">KINETIC</span></span>
					<span class="line-clip"><span class="sw-line">STEEL &amp;</span></span>
					<span class="line-clip"><span class="sw-line verm-ink">SPEED LINES</span></span>
				</h1>
				<p class="sw-lead">
					High-speed industrial wayfinding and poured-concrete transit architecture—driven by
					scroll-velocity speed streaks and deterministic random-block shutter reveals.
				</p>

				<div class="hero-actions">
					<button type="button" class="sw-cta" onclick={() => jumpTo('sec-blocks')}>
						TRIGGER BLOCK REVEAL ↓
					</button>
					<div class="vel-box">
						<span class="meta-k">SCROLL VELOCITY</span>
						<span class="meta-v">{velocityKmh} KM/H</span>
					</div>
				</div>
			</div>

			<div class="hero-rail-card">
				<div class="card-bar">
					<span>WIND-TUNNEL VELOCITY FIELD</span>
					<span>OBSIDIAN / VERMILION</span>
				</div>
				<div class="tunnel-stage" aria-hidden="true">
					{#each [0, 1, 2, 3, 4, 5, 6, 7] as lane (lane)}
						<div class="tunnel-lane">
							<span class="hero-speed-streak" class:verm-streak={lane % 3 === 1}></span>
						</div>
					{/each}
				</div>
				<div class="card-bar bot-bar">
					<span>SCROLL TO ACCELERATE LINES</span>
					<span>NRW · DE</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned 5x3 Random-Blocks Shutter Reveal -->
	<section id="sec-blocks" class="sec-blocks">
		<div class="blocks-wrap">
			<div class="blocks-header">
				<div>
					<span class="sw-tag">ACT II · 5×3 RANDOM-BLOCKS SHUTTER REVEAL</span>
					<h2 class="sw-h2">TRANSIT CONCOURSE ELEVATION</h2>
				</div>
				<span class="clear-badge">SHUTTER CLEARED {blocksClearedPct}%</span>
			</div>

			<div class="blocks-stage">
				<!-- Revealed Brutalist Transit Concourse Blueprint -->
				<svg class="concourse-svg" viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
					<rect width="1200" height="540" fill="#17181b" />
					<g stroke="#3e4148" stroke-width="1.2">
						{#each [120, 240, 360, 480, 600, 720, 840, 960, 1080] as x (x)}
							<line x1={x} y1="0" x2={x} y2="540" />
						{/each}
					</g>
					<!-- Heavy cantilevered concrete trusses -->
					<rect x="60" y="90" width="1080" height="44" fill="#2d3036" stroke="#5b5f68" />
					<rect x="60" y="134" width="1080" height="12" fill="#d93b26" />
					<polygon points="140,146 210,146 180,440 110,440" fill="#3a3d45" />
					<polygon points="990,146 1060,146 1090,440 1020,440" fill="#3a3d45" />
					<rect x="260" y="230" width="680" height="140" fill="#eceae4" />
					<rect x="300" y="264" width="380" height="24" fill="#17181b" />
					<rect x="300" y="306" width="240" height="20" fill="#d93b26" />
					<rect x="60" y="440" width="1080" height="36" fill="#26282e" />
				</svg>

				<!-- 5x3 Random-Order Concrete Blocks -->
				<div class="blocks-overlay" aria-hidden="true">
					{#each BLOCKS as blk (blk.id)}
						<div class="rand-block" data-order={blk.order}>
							<span>{blk.code}</span>
						</div>
					{/each}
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
		background: oklch(0.11 0.006 250);
		color: oklch(0.93 0.01 82);
	}

	.sw-shell {
		--obsidian: oklch(0.11 0.006 250);
		--concrete: oklch(0.2 0.008 245);
		--bone: oklch(0.93 0.01 82);
		--muted: oklch(0.64 0.01 245);
		--vermilion: oklch(0.57 0.21 26);
		--rule: oklch(0.42 0.01 245 / 0.55);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--obsidian);
		color: var(--bone);
		font-family: 'Helvetica Neue', 'Inter', Arial, sans-serif;
	}

	.speed-lines-layer {
		position: fixed;
		inset: 0;
		pointer-events: none;
		z-index: 1;
		overflow: hidden;
	}

	.vel-streak {
		position: absolute;
		right: 0;
		height: 2px;
		background: oklch(0.93 0.01 82 / 0.45);
		transform-origin: right center;
		transform: scaleX(0.15);
		opacity: 0.08;
		will-change: transform, opacity;
	}

	.vel-streak.vermilion {
		background: var(--vermilion);
		height: 3px;
	}

	.sw-header,
	.sec-hero,
	.sec-blocks {
		position: relative;
		z-index: 2;
	}

	.sw-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		background: var(--obsidian);
		border-bottom: 2px solid var(--rule);
	}

	.sw-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.sw-mark {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		background: var(--vermilion);
		color: var(--bone);
		font-weight: 900;
		font-size: 0.8rem;
	}

	.sw-name {
		font-weight: 900;
		font-size: 0.88rem;
		letter-spacing: 0.14em;
	}

	.sw-loc {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		color: var(--muted);
	}

	.sw-nav {
		display: flex;
		gap: 0.35rem;
	}

	.sw-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.7rem;
		border: 1px solid var(--rule);
		background: var(--concrete);
		color: var(--bone);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		font-weight: 700;
		cursor: pointer;
	}

	.sw-tab.active {
		background: var(--vermilion);
		border-color: var(--vermilion);
	}

	/* Act I Hero */
	.sec-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 2px solid var(--rule);
	}

	.hero-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.sw-tag {
		display: inline-block;
		margin-bottom: 0.8rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--vermilion);
		background: oklch(0.57 0.21 26 / 0.16);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: oklch(0.78 0.16 26);
	}

	.sw-h1 {
		margin: 0;
		font-size: clamp(2.8rem, 11.5vw, 6rem);
		font-weight: 900;
		line-height: 0.88;
		letter-spacing: -0.04em;
	}

	.line-clip {
		display: block;
		overflow: hidden;
	}

	.sw-line {
		display: inline-block;
	}

	.verm-ink {
		color: var(--vermilion);
	}

	.sw-lead {
		margin: 1.1rem 0 0;
		max-width: 45ch;
		font-size: 0.96rem;
		line-height: 1.56;
		color: oklch(0.76 0.01 82);
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.5rem;
	}

	.sw-cta {
		min-height: 48px;
		padding: 0.8rem 1.4rem;
		border: 2px solid var(--bone);
		background: var(--bone);
		color: var(--obsidian);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.meta-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.meta-v {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.84rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.hero-rail-card {
		border: 2px solid var(--rule);
		background: var(--concrete);
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.55rem 0.85rem;
		border-bottom: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bot-bar {
		border-bottom: none;
		border-top: 1px solid var(--rule);
		color: var(--bone);
	}

	.tunnel-stage {
		padding: 1.25rem 0;
		background: var(--obsidian);
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		overflow: hidden;
	}

	.tunnel-lane {
		position: relative;
		height: 18px;
		border-bottom: 1px solid oklch(0.32 0.008 245 / 0.35);
		overflow: hidden;
	}

	.hero-speed-streak {
		position: absolute;
		left: -45%;
		top: 6px;
		width: 42%;
		height: 4px;
		background: var(--bone);
	}

	.hero-speed-streak.verm-streak {
		background: var(--vermilion);
		height: 6px;
	}

	/* Act II Random Blocks */
	.sec-blocks {
		padding: 3.5rem 1rem 4.5rem;
	}

	.blocks-wrap {
		width: 100%;
		max-width: 1360px;
		margin: 0 auto;
	}

	.blocks-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.sw-h2 {
		margin: 0;
		font-size: clamp(1.85rem, 5vw, 3.2rem);
		font-weight: 900;
		letter-spacing: -0.03em;
	}

	.clear-badge {
		padding: 0.45rem 0.75rem;
		border: 1px solid var(--vermilion);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.blocks-stage {
		position: relative;
		aspect-ratio: 16 / 9;
		border: 2px solid var(--rule);
		overflow: hidden;
		background: var(--obsidian);
	}

	.concourse-svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.blocks-overlay {
		display: none;
	}

	@media (min-width: 768px) {
		.sw-header {
			padding: 0.8rem 2.25rem;
		}

		.sw-loc {
			display: inline;
		}

		.sec-hero {
			min-height: calc(100dvh - 68px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-grid {
			grid-template-columns: 1.04fr 0.96fr;
			gap: 3.25rem;
		}

		.sec-blocks {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.blocks-stage {
			max-height: 64dvh;
			width: 100%;
		}

		.blocks-overlay {
			position: absolute;
			inset: 0;
			display: grid;
			grid-template-columns: repeat(5, 1fr);
			grid-template-rows: repeat(3, 1fr);
			pointer-events: none;
		}

		.rand-block {
			background: var(--concrete);
			border: 1px solid var(--rule);
			display: grid;
			place-items: center;
			font-family: 'JetBrains Mono', ui-monospace, monospace;
			font-size: 0.7rem;
			letter-spacing: 0.12em;
			color: var(--muted);
			transform-origin: top center;
			will-change: transform, opacity;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.sw-cta:hover {
			background: var(--vermilion);
			border-color: var(--vermilion);
			color: var(--bone);
		}
	}
</style>
