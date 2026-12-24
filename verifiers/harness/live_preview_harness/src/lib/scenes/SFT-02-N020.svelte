<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	let kaleidoProg = $state<number>(0);
	let foldCount = $state<number>(12);
	let lenisRef = $state<Lenis | null>(null);

	const facetAngleDeg = $derived(Math.round(kaleidoProg * 360));
	const spectralNm = $derived(Math.round(420 + kaleidoProg * 260));

	function jumpTo(id: string) {
		if (id === 'sec-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) lenisRef.scrollTo(el, { offset: 0, duration: 1.1 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const kaleidoChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const heroCanvas = root.querySelector<HTMLCanvasElement>('.hero-kaleido-canvas');
		const scrubCanvas = root.querySelector<HTMLCanvasElement>('.scrub-kaleido-canvas');
		let ro: ResizeObserver | null = null;

		const sizeCanvas = (c: HTMLCanvasElement | null) => {
			if (!c) return;
			const rect = c.getBoundingClientRect();
			const dpr = Math.min(2, window.devicePixelRatio || 1);
			c.width = Math.max(1, Math.round(rect.width * dpr));
			c.height = Math.max(1, Math.round(rect.height * dpr));
		};

		const drawKaleidoscope = (
			c: HTMLCanvasElement | null,
			prog: number,
			phase: number,
			folds: number
		) => {
			if (!c) return;
			const ctx2d = c.getContext('2d');
			if (!ctx2d) return;
			const w = c.width;
			const h = c.height;
			const cx = w * 0.5;
			const cy = h * 0.5;
			const radius = Math.min(w, h) * 0.44;

			ctx2d.clearRect(0, 0, w, h);

			// Soft pearl radial field
			const bg = ctx2d.createRadialGradient(cx, cy, 4, cx, cy, radius * 1.4);
			bg.addColorStop(0, '#ffffff');
			bg.addColorStop(0.55, '#eef2ff');
			bg.addColorStop(1, '#f8fafc');
			ctx2d.fillStyle = bg;
			ctx2d.fillRect(0, 0, w, h);

			const slice = (Math.PI * 2) / folds;
			const rotBase = prog * Math.PI * 2 + phase * 0.25;

			ctx2d.save();
			ctx2d.translate(cx, cy);

			for (let i = 0; i < folds; i++) {
				ctx2d.save();
				ctx2d.rotate(i * slice + rotBase);
				if (i % 2 === 1) ctx2d.scale(1, -1);

				// Primary dichroic crystal facet
				const hueA = (205 + prog * 140 + i * 9) % 360;
				const hueB = (295 + prog * 110 + i * 11) % 360;
				const grad = ctx2d.createLinearGradient(0, 0, radius, radius * 0.42);
				grad.addColorStop(0, `hsla(${hueA}, 85%, 64%, 0.62)`);
				grad.addColorStop(0.55, `hsla(${hueB}, 82%, 70%, 0.52)`);
				grad.addColorStop(1, `hsla(${(hueA + 120) % 360}, 90%, 72%, 0.35)`);

				const breathe = 0.84 + 0.16 * Math.sin(phase + prog * 6.28);
				ctx2d.beginPath();
				ctx2d.moveTo(0, 0);
				ctx2d.lineTo(radius * breathe, -radius * 0.14);
				ctx2d.lineTo(radius * 0.72, radius * 0.24);
				ctx2d.closePath();
				ctx2d.fillStyle = grad;
				ctx2d.fill();

				// Specular crystal edge hairline
				ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.85)';
				ctx2d.lineWidth = Math.max(1, w / 520);
				ctx2d.stroke();

				// Inner prism diamond facet
				ctx2d.beginPath();
				ctx2d.moveTo(radius * 0.2, 0);
				ctx2d.lineTo(radius * 0.5, -radius * 0.08);
				ctx2d.lineTo(radius * 0.62, 0.06 * radius);
				ctx2d.closePath();
				ctx2d.fillStyle = `hsla(${(hueB + 45) % 360}, 90%, 76%, 0.45)`;
				ctx2d.fill();

				ctx2d.restore();
			}

			// Center optical aperture ring
			ctx2d.beginPath();
			ctx2d.arc(0, 0, radius * 0.16, 0, Math.PI * 2);
			ctx2d.fillStyle = 'rgba(255, 255, 255, 0.9)';
			ctx2d.fill();
			ctx2d.strokeStyle = 'rgba(99, 102, 241, 0.35)';
			ctx2d.lineWidth = 1.5;
			ctx2d.stroke();

			ctx2d.restore();
		};

		sizeCanvas(heroCanvas);
		sizeCanvas(scrubCanvas);
		drawKaleidoscope(heroCanvas, 0.18, 0.4, 12);
		drawKaleidoscope(scrubCanvas, 0.25, 0.2, foldCount);

		ro = new ResizeObserver(() => {
			sizeCanvas(heroCanvas);
			sizeCanvas(scrubCanvas);
			drawKaleidoscope(heroCanvas, 0.18 + kaleidoProg * 0.5, 0.4, 12);
			drawKaleidoscope(scrubCanvas, kaleidoProg, 0.2, foldCount);
		});
		if (heroCanvas) ro.observe(heroCanvas);
		if (scrubCanvas) ro.observe(scrubCanvas);

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.pr-line, .hero-kaleido-card'), { opacity: 1, y: 0 });
				return;
			}

			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.pr-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.06)
				.fromTo('.hero-kaleido-card', { scale: 0.95, opacity: 0.25 }, { scale: 1, opacity: 1, duration: 1.05 }, 0.16);

			// Desktop pinned kaleidoscope scrub chamber
			mm.add('(min-width: 768px)', () => {
				ScrollTrigger.create({
					trigger: '.sec-kaleido',
					start: 'top top',
					end: '+=180%',
					pin: true,
					pinType: 'transform',
					scrub: 0.6,
					anticipatePin: 1,
					onUpdate: (self) => {
						kaleidoProg = self.progress;
					}
				});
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
					const phase = state.time * 0.0009;
					drawKaleidoscope(heroCanvas, 0.12 + kaleidoProg * 0.65, phase, 12);
					drawKaleidoscope(scrubCanvas, kaleidoProg, phase * 0.5, foldCount);
				},
				{ order: -1, label: 'lenis-prisme' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-prisme' }
			);
		}

		return () => {
			ro?.disconnect();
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

<div class="pr-shell" {@attach kaleidoChoreography}>
	<header class="pr-header">
		<div class="pr-brand">
			<span class="pr-gem" aria-hidden="true"></span>
			<div>
				<span class="pr-name">PRISME ATELIER</span>
				<span class="pr-sub">ANTWERP · OPTICAL CRYSTAL SCULPTURE</span>
			</div>
		</div>

		<nav class="pr-nav" aria-label="Kaleidoscope sections">
			<button type="button" class="pr-tab" onclick={() => jumpTo('sec-hero')}>01 CRYSTAL</button>
			<button type="button" class="pr-tab active" onclick={() => jumpTo('sec-kaleido')}>02 KALEIDOSCOPE</button>
		</nav>
	</header>

	<!-- ACT I: First Fold -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<p class="pr-kicker">ANTWERP OPTICAL STUDIO · 12-FOLD DICHROIC PRISM</p>
				<h1 class="pr-h1">
					<span class="clip-k"><span class="pr-line">Scrubbed</span></span>
					<span class="clip-k"><span class="pr-line spectral-it">Crystal Symmetry</span></span>
				</h1>
				<p class="pr-lead">
					A real-time 2D Canvas optical kaleidoscope folded across twelve mirrored crystal planes—
					rotating and dispersing full-spectrum chromatic light directly from scroll momentum.
				</p>

				<div class="prism-metrics">
					<div>
						<span class="m-k">SYMMETRY</span>
						<span class="m-v">{foldCount}-FOLD</span>
					</div>
					<div>
						<span class="m-k">FACET ANGLE</span>
						<span class="m-v">{facetAngleDeg}°</span>
					</div>
					<div>
						<span class="m-k">SPECTRUM</span>
						<span class="m-v">{spectralNm} NM</span>
					</div>
				</div>

				<div class="hero-actions">
					<button type="button" class="pr-cta" onclick={() => jumpTo('sec-kaleido')}>
						ENTER KALEIDOSCOPE CHAMBER ↓
					</button>
				</div>
			</div>

			<div class="hero-kaleido-card">
				<div class="card-bar">
					<span>OPTICAL CRYSTAL MANDALA · LIVE 2D CANVAS</span>
					<span>{spectralNm} NM</span>
				</div>
				<div class="kaleido-canvas-box">
					<canvas class="hero-kaleido-canvas" aria-label="Live iridescent crystal kaleidoscope"></canvas>
				</div>
				<div class="card-bar bot-bar">
					<span>INDEX OF REFRACTION n = 1.54</span>
					<span>ANTWERP · BE</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned Canvas Kaleidoscope Scrub Chamber -->
	<section id="sec-kaleido" class="sec-kaleido">
		<div class="kaleido-wrap">
			<div class="kaleido-head">
				<div>
					<p class="pr-kicker">ACT II · CANVAS KALEIDOSCOPE SCRUB ({facetAngleDeg}°)</p>
					<h2 class="pr-h2">Chromatic <span class="spectral-it">Dispersion Chamber</span></h2>
				</div>

				<div class="fold-btns">
					{#each [6, 12, 18] as f (f)}
						<button
							type="button"
							class="fold-btn"
							class:active={foldCount === f}
							onclick={() => (foldCount = f)}
						>
							{f}-FOLD
						</button>
					{/each}
				</div>
			</div>

			<div class="scrub-kaleido-box">
				<canvas class="scrub-kaleido-canvas" aria-label="Scroll-scrubbed kaleidoscope chamber"></canvas>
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

	.pr-shell {
		--pearl: oklch(0.968 0.008 260);
		--glass: oklch(0.99 0.005 260 / 0.84);
		--ink: oklch(0.16 0.015 265);
		--muted: oklch(0.45 0.018 262);
		--rule: oklch(0.24 0.02 265 / 0.14);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background:
			radial-gradient(ellipse 70% 45% at 78% 12%, oklch(0.88 0.09 215 / 0.35), transparent 60%),
			radial-gradient(ellipse 60% 45% at 15% 84%, oklch(0.88 0.09 315 / 0.32), transparent 62%),
			var(--pearl);
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.pr-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: oklch(0.975 0.008 260 / 0.94);
		border-bottom: 1px solid var(--rule);
	}

	.pr-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.pr-gem {
		width: 1.55rem;
		height: 1.55rem;
		border-radius: 50%;
		background: conic-gradient(from 0deg, #38bdf8, #a78bfa, #fb7185, #fbbf24, #38bdf8);
		border: 1px solid #ffffff;
	}

	.pr-name {
		display: block;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.pr-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.pr-nav {
		display: flex;
		gap: 0.35rem;
	}

	.pr-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.75rem;
		border-radius: 999px;
		border: 1px solid var(--rule);
		background: var(--glass);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.pr-tab.active {
		background: var(--ink);
		color: oklch(0.98 0.005 260);
		border-color: var(--ink);
	}

	/* Act I Hero */
	.sec-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--rule);
	}

	.hero-grid {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.pr-kicker {
		margin: 0 0 0.6rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.15em;
		color: oklch(0.45 0.12 275);
	}

	.pr-h1 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 500;
		font-size: clamp(2.6rem, 10vw, 5.2rem);
		line-height: 0.96;
	}

	.clip-k {
		display: block;
		overflow: hidden;
		padding-bottom: 0.12em;
	}

	.pr-line {
		display: inline-block;
	}

	.spectral-it {
		font-style: italic;
		background: linear-gradient(105deg, oklch(0.5 0.16 235) 0%, oklch(0.52 0.18 300) 50%, oklch(0.58 0.17 16) 100%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.pr-lead {
		margin: 1rem 0 0;
		max-width: 46ch;
		font-size: 0.96rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.prism-metrics {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.m-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.m-v {
		display: block;
		margin-top: 0.18rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.78rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.hero-actions {
		margin-top: 1.5rem;
	}

	.pr-cta {
		min-height: 46px;
		padding: 0.75rem 1.4rem;
		border-radius: 999px;
		border: 1px solid var(--ink);
		background: var(--ink);
		color: oklch(0.98 0.005 260);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		cursor: pointer;
	}

	.hero-kaleido-card {
		border-radius: 20px;
		overflow: hidden;
		border: 1px solid oklch(1 0 0 / 0.85);
		background: var(--glass);
		box-shadow: 0 28px 65px oklch(0.45 0.06 270 / 0.14);
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.65rem 1rem;
		border-bottom: 1px solid var(--rule);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bot-bar {
		border-bottom: none;
		border-top: 1px solid var(--rule);
	}

	.kaleido-canvas-box {
		aspect-ratio: 4 / 3;
	}

	.hero-kaleido-canvas,
	.scrub-kaleido-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	/* Act II Chamber */
	.sec-kaleido {
		padding: 3.5rem 1rem 5rem;
	}

	.kaleido-wrap {
		width: 100%;
		max-width: 1340px;
		margin: 0 auto;
	}

	.kaleido-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.pr-h2 {
		margin: 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: clamp(2rem, 5vw, 3.3rem);
		font-weight: 500;
	}

	.fold-btns {
		display: flex;
		gap: 0.45rem;
	}

	.fold-btn {
		min-height: 44px;
		padding: 0.45rem 0.85rem;
		border-radius: 999px;
		border: 1px solid var(--rule);
		background: var(--glass);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		cursor: pointer;
	}

	.fold-btn.active {
		background: var(--ink);
		color: oklch(0.98 0.005 260);
		border-color: var(--ink);
	}

	.scrub-kaleido-box {
		aspect-ratio: 16 / 9;
		border-radius: 20px;
		overflow: hidden;
		border: 1px solid oklch(1 0 0 / 0.85);
		background: var(--glass);
		box-shadow: 0 24px 60px oklch(0.45 0.06 270 / 0.12);
	}

	@media (min-width: 768px) {
		.pr-header {
			padding: 0.85rem 2.25rem;
		}

		.pr-sub {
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

		.sec-kaleido {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.scrub-kaleido-box {
			max-height: 66dvh;
			width: 100%;
		}
	}
</style>
