<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
	const TILES = Array.from({ length: 16 }, (_, idx) => {
		const row = Math.floor(idx / 4);
		const col = idx % 4;
		return {
			id: idx,
			row,
			col,
			parity: (row + col) % 2 === 0 ? 'even' : 'odd',
			label: `F${String(idx + 1).padStart(2, '0')}`
		};
	});

	let scrollProg = $state<number>(0);
	let checkerProg = $state<number>(0);
	let activeSec = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const yearNum = $derived(Math.round(1960 + scrollProg * 66));
	const editionNum = $derived(Math.round(120 + scrollProg * 4700));
	const yearDigits = $derived(String(yearNum).padStart(4, '0').split('').map(Number));
	const editionDigits = $derived(String(editionNum).padStart(4, '0').split('').map(Number));

	function jumpTo(id: string, idx: number) {
		activeSec = idx;
		if (id === 'sec-census') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		const offset = id === 'sec-checker' && window.innerWidth >= 768 ? Math.round(window.innerHeight * 0.78) : 0;
		if (lenisRef) lenisRef.scrollTo(el, { offset, duration: 1.05 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const swissOdometerChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				scrollProg = 1;
				checkerProg = 1;
				gsap.set(root.querySelectorAll('.tw-line, .odo-panel, .checker-tile'), { opacity: 1, y: 0, scale: 1 });
				return;
			}

			// First-fold kinetic entrance
			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.tw-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.09 }, 0.06)
				.fromTo('.odo-panel', { y: 20, opacity: 0.25 }, { y: 0, opacity: 1, duration: 0.95 }, 0.16);

			// Subtle ticking Swiss registration dial on first fold
			gsap.to('.reg-dial', {
				rotation: 360,
				duration: 24,
				repeat: -1,
				ease: 'none',
				transformOrigin: '50% 50%'
			});

			// Global scroll-scrubbed odometer progress
			ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				onUpdate: (self) => {
					scrollProg = self.progress;
				}
			});

			// Desktop pinned 4x4 checkerboard print-plate reveal
			mm.add('(min-width: 768px)', () => {
				const checkerTl = gsap.timeline({
					scrollTrigger: {
						trigger: '.sec-checker',
						start: 'top top',
						end: '+=150%',
						pin: true,
						pinType: 'transform',
						scrub: 0.65,
						anticipatePin: 1,
						onUpdate: (self) => {
							checkerProg = self.progress;
							if (self.progress > 0.05 && self.progress < 0.95) activeSec = 1;
						}
					}
				});

				checkerTl
					.fromTo(
						'.checker-tile.even',
						{ scale: 1, opacity: 1 },
						{ scale: 0, opacity: 0, stagger: 0.04, ease: 'power2.inOut', duration: 0.55 },
						0
					)
					.fromTo(
						'.checker-tile.odd',
						{ scale: 1, opacity: 1 },
						{ scale: 0, opacity: 0, stagger: 0.04, ease: 'power2.inOut', duration: 0.55 },
						0.32
					);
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
				{ order: -1, label: 'lenis-typowerk' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-typowerk' }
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

{#snippet odometerDrum(digits: number[])}
	<div class="odo-drums" aria-hidden="true">
		{#each digits as d, idx (idx)}
			<div class="odo-window">
				<div class="odo-tape" style={`transform: translateY(-${d * 10}%)`}>
					{#each DIGITS as n (n)}
						<span class="odo-cell">{n}</span>
					{/each}
				</div>
			</div>
		{/each}
	</div>
{/snippet}

<div class="tw-shell" {@attach swissOdometerChoreography}>
	<header class="tw-header">
		<div class="tw-brand">
			<svg class="reg-dial" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
				<circle cx="13" cy="13" r="10" fill="none" stroke="#d93829" stroke-width="2" />
				<line x1="13" y1="0" x2="13" y2="26" stroke="#161618" stroke-width="1.5" />
				<line x1="0" y1="13" x2="26" y2="13" stroke="#161618" stroke-width="1.5" />
			</svg>
			<span class="brand-txt">TYPOWERK ZÜRICH</span>
			<span class="brand-sub">PRINT CENSUS 1960–2026</span>
		</div>

		<nav class="tw-nav" aria-label="Census sections">
			<button type="button" class="tw-tab" class:active={activeSec === 0} onclick={() => jumpTo('sec-census', 0)}>
				01 CENSUS
			</button>
			<button type="button" class="tw-tab" class:active={activeSec === 1} onclick={() => jumpTo('sec-checker', 1)}>
				02 CHECKERBOARD
			</button>
		</nav>
	</header>

	<!-- ACT I: First-Fold Kinetic Odometer Census -->
	<section id="sec-census" class="sec-census">
		<div class="census-grid">
			<div class="census-left">
				<p class="tw-kicker">SWISS TYPOGRAPHIC CENSUS · EDITION XXVI</p>
				<h1 class="tw-h1">
					<span class="clip-box"><span class="tw-line">KINETIC</span></span>
					<span class="clip-box"><span class="tw-line">PRINT</span></span>
					<span class="clip-box"><span class="tw-line red-ink">ODOMETER</span></span>
				</h1>
				<p class="tw-lead">
					Sixty-six years of Zurich letterpress, offset grids, and international architectural
					monographs—indexed by mechanical rolling counter drums and checkerboard lithograph plates.
				</p>

				<div class="census-actions">
					<button type="button" class="tw-cta" onclick={() => jumpTo('sec-checker', 1)}>
						UNMASK CHECKERBOARD PLATE ↓
					</button>
					<span class="census-pct">{Math.round(scrollProg * 100)}% SCROLLED</span>
				</div>
			</div>

			<!-- Mechanical Scrubbed Odometer Panel -->
			<div class="odo-panel">
				<div class="odo-head">
					<span>MECHANICAL COUNTER DRUMS · LIVE SCRUB</span>
					<span class="red-ink">DIN 1451</span>
				</div>

				<div class="odo-body">
					<div class="odo-row">
						<div class="odo-meta">
							<span class="odo-k">ARCHIVE YEAR</span>
							<span class="odo-sr">{yearNum}</span>
						</div>
						{@render odometerDrum(yearDigits)}
					</div>

					<div class="odo-divider"></div>

					<div class="odo-row">
						<div class="odo-meta">
							<span class="odo-k">CATALOGUED EDITIONS</span>
							<span class="odo-sr">{editionNum}</span>
						</div>
						{@render odometerDrum(editionDigits)}
					</div>
				</div>

				<div class="odo-foot">
					<span>SCROLL TO ADVANCE DRUMS</span>
					<span>ZÜRICH · CH</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned 4x4 Checkerboard Reveal -->
	<section id="sec-checker" class="sec-checker">
		<div class="checker-wrap">
			<div class="checker-top">
				<div>
					<p class="tw-kicker">ACT II · 4×4 CHECKERBOARD LITHOGRAPH REVEAL</p>
					<h2 class="tw-h2">Grid Plate No. 16 <span class="red-ink">({Math.round(checkerProg * 100)}%)</span></h2>
				</div>
				<div class="checker-live-odo">
					<span class="odo-k">YEAR</span>
					<strong>{yearNum}</strong>
					<span class="odo-k">EDITIONS</span>
					<strong class="red-ink">{editionNum}</strong>
				</div>
			</div>

			<div class="checker-frame">
				<!-- Revealed Underlying Swiss Architectural Poster Plate -->
				<svg class="plate-bg-svg" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
					<rect width="1200" height="560" fill="#161618" />
					<g stroke="#f4efe4" stroke-opacity="0.14" stroke-width="1">
						{#each [150, 300, 450, 600, 750, 900, 1050] as x (x)}
							<line x1={x} y1="0" x2={x} y2="560" />
						{/each}
						{#each [140, 280, 420] as y (y)}
							<line x1="0" y1={y} x2="1200" y2={y} />
						{/each}
					</g>
					<circle cx="420" cy="280" r="190" fill="#d93829" />
					<rect x="420" y="90" width="480" height="190" fill="#f4efe4" />
					<rect x="460" y="130" width="280" height="24" fill="#161618" />
					<rect x="460" y="172" width="190" height="24" fill="#d93829" />
					<rect x="600" y="280" width="300" height="190" fill="none" stroke="#f4efe4" stroke-width="4" />
					<line x1="600" y1="280" x2="900" y2="470" stroke="#d93829" stroke-width="4" />
				</svg>

				<!-- 4x4 Alternating Checkerboard Shutter Tiles -->
				<div class="checker-overlay" aria-hidden="true">
					{#each TILES as tile (tile.id)}
						<div class={`checker-tile ${tile.parity}`}>
							<span>{tile.label}</span>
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
		background: oklch(0.955 0.012 88);
		color: oklch(0.14 0.008 260);
	}

	.tw-shell {
		--paper: oklch(0.955 0.012 88);
		--paper-2: oklch(0.92 0.014 86);
		--ink: oklch(0.14 0.008 260);
		--muted: oklch(0.44 0.01 85);
		--red: oklch(0.55 0.21 28);
		--rule: oklch(0.14 0.008 260 / 0.22);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--paper);
		color: var(--ink);
		font-family: 'Helvetica Neue', 'Inter', Arial, sans-serif;
	}

	.tw-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		background: var(--paper);
		border-bottom: 2px solid var(--ink);
	}

	.tw-brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.brand-txt {
		font-weight: 900;
		font-size: 0.88rem;
		letter-spacing: 0.12em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.tw-nav {
		display: flex;
		gap: 0.35rem;
	}

	.tw-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.7rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		font-weight: 700;
		cursor: pointer;
	}

	.tw-tab.active {
		background: var(--ink);
		color: var(--paper);
	}

	/* Act I Census Hero */
	.sec-census {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 2px solid var(--ink);
	}

	.census-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
		align-items: center;
	}

	.tw-kicker {
		margin: 0 0 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.tw-h1 {
		margin: 0;
		font-size: clamp(2.8rem, 11vw, 5.8rem);
		font-weight: 900;
		line-height: 0.88;
		letter-spacing: -0.04em;
	}

	.clip-box {
		display: block;
		overflow: hidden;
	}

	.tw-line {
		display: inline-block;
	}

	.red-ink {
		color: var(--red);
	}

	.tw-lead {
		margin: 1.15rem 0 0;
		max-width: 44ch;
		font-size: 0.96rem;
		line-height: 1.56;
		color: oklch(0.28 0.008 260);
	}

	.census-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.tw-cta {
		min-height: 46px;
		padding: 0.75rem 1.35rem;
		border: 2px solid var(--ink);
		background: var(--ink);
		color: var(--paper);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		cursor: pointer;
	}

	.census-pct {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--red);
	}

	/* Mechanical Odometer Panel */
	.odo-panel {
		border: 2px solid var(--ink);
		background: var(--paper-2);
		box-shadow: 10px 10px 0 var(--ink);
	}

	.odo-head,
	.odo-foot {
		display: flex;
		justify-content: space-between;
		padding: 0.55rem 0.85rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
	}

	.odo-head {
		border-bottom: 1px solid var(--ink);
	}

	.odo-foot {
		border-top: 1px solid var(--ink);
		color: var(--muted);
	}

	.odo-body {
		padding: 1.4rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.odo-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.odo-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.odo-sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}

	.odo-divider {
		height: 1px;
		background: var(--rule);
	}

	.odo-drums {
		display: flex;
		gap: 0.35rem;
	}

	.odo-window {
		width: 3.1rem;
		height: 4.2rem;
		overflow: hidden;
		background: var(--ink);
		color: var(--paper);
		border: 1px solid var(--ink);
	}

	.odo-tape {
		display: flex;
		flex-direction: column;
		transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.odo-cell {
		height: 4.2rem;
		display: grid;
		place-items: center;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 2.3rem;
		font-weight: 800;
		line-height: 1;
	}

	/* Act II Checkerboard */
	.sec-checker {
		padding: 3.5rem 1rem 4.5rem;
	}

	.checker-wrap {
		width: 100%;
		max-width: 1360px;
		margin: 0 auto;
	}

	.checker-top {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.tw-h2 {
		margin: 0;
		font-size: clamp(1.85rem, 5vw, 3.2rem);
		font-weight: 900;
		letter-spacing: -0.03em;
	}

	.checker-live-odo {
		display: flex;
		align-items: baseline;
		gap: 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.9rem;
		font-variant-numeric: tabular-nums;
	}

	.checker-frame {
		position: relative;
		aspect-ratio: 16 / 9;
		border: 2px solid var(--ink);
		overflow: hidden;
		background: var(--ink);
	}

	.plate-bg-svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.checker-overlay {
		display: none;
	}

	@media (min-width: 768px) {
		.tw-header {
			padding: 0.8rem 2.25rem;
		}

		.brand-sub {
			display: inline;
		}

		.sec-census {
			min-height: calc(100dvh - 68px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.census-grid {
			grid-template-columns: 1fr 1.05fr;
			gap: 3.25rem;
		}

		.sec-checker {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.checker-frame {
			max-height: 66dvh;
			width: 100%;
		}

		.checker-overlay {
			position: absolute;
			inset: 0;
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			grid-template-rows: repeat(4, 1fr);
			pointer-events: none;
		}

		.checker-tile {
			display: grid;
			place-items: center;
			font-family: 'JetBrains Mono', ui-monospace, monospace;
			font-size: 0.72rem;
			font-weight: 700;
			letter-spacing: 0.14em;
			border: 0.5px solid var(--rule);
			will-change: transform, opacity;
		}

		.checker-tile.even {
			background: var(--paper);
			color: var(--ink);
		}

		.checker-tile.odd {
			background: var(--red);
			color: var(--paper);
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.tw-cta:hover {
			background: var(--red);
			border-color: var(--red);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.odo-tape {
			transition: none;
		}
	}
</style>
