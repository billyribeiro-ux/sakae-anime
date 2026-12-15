<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	let resolveProg = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const pixelBlockSize = $derived(Math.max(1, Math.round(30 * Math.pow(1 - resolveProg, 1.5))));
	const gsdMeters = $derived((0.25 + (1 - resolveProg) * 15.75).toFixed(2));
	const snrDb = $derived((14.2 + resolveProg * 24.6).toFixed(1));

	function jumpTo(id: string) {
		if (id === 'sec-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		const offset = id === 'sec-sar' && window.innerWidth >= 768 ? Math.round(window.innerHeight * 0.85) : 0;
		if (lenisRef) lenisRef.scrollTo(el, { offset, duration: 1.05 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const sarChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const heroCanvas = root.querySelector<HTMLCanvasElement>('.hero-sar-canvas');
		const scrubCanvas = root.querySelector<HTMLCanvasElement>('.scrub-sar-canvas');
		let ro: ResizeObserver | null = null;

		// Build high-resolution procedural orbital SAR topography once onto an offscreen canvas
		const srcCanvas = document.createElement('canvas');
		srcCanvas.width = 640;
		srcCanvas.height = 360;
		const sctx = srcCanvas.getContext('2d');
		if (sctx) {
			const bg = sctx.createLinearGradient(0, 0, 640, 360);
			bg.addColorStop(0, '#09111b');
			bg.addColorStop(0.55, '#0f2236');
			bg.addColorStop(1, '#081019');
			sctx.fillStyle = bg;
			sctx.fillRect(0, 0, 640, 360);

			// Topographic contour elevation bands
			for (let r = 0; r < 9; r++) {
				sctx.beginPath();
				for (let x = 0; x <= 640; x += 8) {
					const y =
						90 +
						r * 26 +
						Math.sin(x * 0.015 + r * 0.7) * 28 +
						Math.cos(x * 0.032 - r * 0.4) * 14;
					if (x === 0) sctx.moveTo(x, y);
					else sctx.lineTo(x, y);
				}
				sctx.strokeStyle = r % 3 === 0 ? 'rgba(56, 189, 248, 0.72)' : 'rgba(148, 197, 232, 0.34)';
				sctx.lineWidth = r % 3 === 0 ? 2 : 1;
				sctx.stroke();
			}

			// Synthetic-aperture coastal peninsula & target beacons
			sctx.fillStyle = 'rgba(245, 158, 11, 0.24)';
			sctx.beginPath();
			sctx.arc(320, 180, 92, 0, Math.PI * 2);
			sctx.fill();
			sctx.strokeStyle = '#f59e0b';
			sctx.lineWidth = 2;
			sctx.stroke();

			sctx.strokeStyle = '#38bdf8';
			sctx.lineWidth = 1.5;
			sctx.strokeRect(180, 96, 280, 168);

			// Crisp target crosshairs
			const targets = [
				[236, 152],
				[320, 180],
				[404, 212]
			];
			for (const [tx, ty] of targets) {
				sctx.fillStyle = '#38bdf8';
				sctx.beginPath();
				sctx.arc(tx, ty, 5, 0, Math.PI * 2);
				sctx.fill();
				sctx.strokeStyle = '#f8fafc';
				sctx.lineWidth = 1.2;
				sctx.beginPath();
				sctx.moveTo(tx - 14, ty);
				sctx.lineTo(tx + 14, ty);
				sctx.moveTo(tx, ty - 14);
				sctx.lineTo(tx, ty + 14);
				sctx.stroke();
			}
		}

		// Scratch buffer for crisp pixelation
		const tinyCanvas = document.createElement('canvas');
		const tctx = tinyCanvas.getContext('2d');

		const sizeCanvas = (c: HTMLCanvasElement | null) => {
			if (!c) return;
			const rect = c.getBoundingClientRect();
			const dpr = Math.min(2, window.devicePixelRatio || 1);
			c.width = Math.max(1, Math.round(rect.width * dpr));
			c.height = Math.max(1, Math.round(rect.height * dpr));
		};

		const renderPixelated = (c: HTMLCanvasElement | null, blockPx: number, scanNorm: number) => {
			if (!c || !tctx) return;
			const ctx2d = c.getContext('2d');
			if (!ctx2d) return;
			const w = c.width;
			const h = c.height;

			ctx2d.clearRect(0, 0, w, h);
			if (blockPx <= 1) {
				ctx2d.imageSmoothingEnabled = true;
				ctx2d.drawImage(srcCanvas, 0, 0, w, h);
			} else {
				const sw = Math.max(8, Math.round(w / blockPx));
				const sh = Math.max(6, Math.round(h / blockPx));
				tinyCanvas.width = sw;
				tinyCanvas.height = sh;
				tctx.imageSmoothingEnabled = true;
				tctx.drawImage(srcCanvas, 0, 0, sw, sh);

				ctx2d.imageSmoothingEnabled = false;
				ctx2d.drawImage(tinyCanvas, 0, 0, sw, sh, 0, 0, w, h);
			}

			// Scanning SAR laser sweep line
			const scanX = (scanNorm % 1) * w;
			const grad = ctx2d.createLinearGradient(scanX - 36, 0, scanX + 4, 0);
			grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
			grad.addColorStop(1, 'rgba(56, 189, 248, 0.55)');
			ctx2d.fillStyle = grad;
			ctx2d.fillRect(scanX - 36, 0, 40, h);
		};

		sizeCanvas(heroCanvas);
		sizeCanvas(scrubCanvas);
		renderPixelated(heroCanvas, 8, 0.25);
		renderPixelated(scrubCanvas, reducedMotion ? 1 : 28, 0.1);

		ro = new ResizeObserver(() => {
			sizeCanvas(heroCanvas);
			sizeCanvas(scrubCanvas);
			renderPixelated(heroCanvas, 6, 0.3);
			renderPixelated(scrubCanvas, pixelBlockSize, 0.2);
		});
		if (heroCanvas) ro.observe(heroCanvas);
		if (scrubCanvas) ro.observe(scrubCanvas);

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				resolveProg = 1;
				gsap.set(root.querySelectorAll('.st-line, .hero-sar-card'), { opacity: 1, y: 0 });
				return;
			}

			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.st-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 }, 0.06)
				.fromTo('.hero-sar-card', { scale: 0.95, opacity: 0.25 }, { scale: 1, opacity: 1, duration: 1.0 }, 0.16);

			// Desktop pinned pixelate-to-sharp SAR pass
			mm.add('(min-width: 768px)', () => {
				ScrollTrigger.create({
					trigger: '.sec-sar',
					start: 'top top',
					end: '+=160%',
					pin: true,
					pinType: 'transform',
					scrub: 0.6,
					anticipatePin: 1,
					onUpdate: (self) => {
						resolveProg = self.progress;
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
					const scan = state.time * 0.00022;
					const heroBlocks = Math.max(1, Math.round(10 - Math.abs(Math.sin(state.time * 0.0008)) * 9));
					renderPixelated(heroCanvas, heroBlocks, scan);
					renderPixelated(scrubCanvas, pixelBlockSize, scan * 1.2);
				},
				{ order: -1, label: 'lenis-stratos' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-stratos' }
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

<div class="st-shell" {@attach sarChoreography}>
	<header class="st-header">
		<div class="st-brand">
			<span class="sar-dot" aria-hidden="true"></span>
			<span class="brand-code">STRATOS IMAGING</span>
			<span class="sat-tag">X-BAND SAR-04</span>
		</div>

		<div class="sar-hud-strip">
			<span class="hud-pill">GSD <strong>{gsdMeters} M</strong></span>
			<span class="hud-pill">BLOCK <strong>{pixelBlockSize} PX</strong></span>
			<span class="hud-pill desk-only">SNR <strong>{snrDb} dB</strong></span>
		</div>
	</header>

	<!-- ACT I: First Fold -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="st-kicker">ORBITAL SYNTHETIC-APERTURE RADAR · 510 KM ALT</span>
				<h1 class="st-h1">
					<span class="clip-line"><span class="st-line">PIXELATE TO</span></span>
					<span class="clip-line"><span class="st-line cyan-txt">SUB-METER SHARP</span></span>
				</h1>
				<p class="st-lead">
					Stratos SAR-04 synthesizes raw X-band radar backscatter across clouds and darkness—scrubbing
					from coarse 30px orbital acquisition blocks down to razor-sharp 25cm ground sample distance.
				</p>

				<div class="hero-actions">
					<button type="button" class="cyan-cta" onclick={() => jumpTo('sec-sar')}>
						RESOLVE ORBITAL PASS ↓
					</button>
					<span class="res-note">LOCK {Math.round(resolveProg * 100)}%</span>
				</div>
			</div>

			<div class="hero-sar-card">
				<div class="card-bar">
					<span>LIVE SAR ACQUISITION · TOULOUSE SECTOR</span>
					<span class="amber-txt">X-BAND 9.6 GHZ</span>
				</div>
				<div class="sar-canvas-box">
					<canvas class="hero-sar-canvas" aria-label="Live synthetic-aperture radar preview"></canvas>
				</div>
				<div class="card-bar bot-bar">
					<span>SWATH 18 KM · ALL-WEATHER</span>
					<span>43.60°N 1.44°E</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned Pixelate-to-Sharp Scrub Console -->
	<section id="sec-sar" class="sec-sar">
		<div class="sar-wrap">
			<div class="sar-head">
				<div>
					<span class="st-kicker">ACT II · SCRUBBED PIXELATE-TO-SHARP TELEMETRY</span>
					<h2 class="st-h2">Ground Resolution <span class="cyan-txt">{gsdMeters} M / PX</span></h2>
				</div>

				<div class="preset-btns">
					<button type="button" class="sar-btn" class:active={resolveProg < 0.35} onclick={() => (resolveProg = 0.05)}>
						COARSE 16M
					</button>
					<button type="button" class="sar-btn" class:active={resolveProg >= 0.35 && resolveProg < 0.8} onclick={() => (resolveProg = 0.55)}>
						MID 7M
					</button>
					<button type="button" class="sar-btn" class:active={resolveProg >= 0.8} onclick={() => (resolveProg = 1)}>
						SHARP 0.25M
					</button>
				</div>
			</div>

			<div class="scrub-canvas-box">
				<canvas class="scrub-sar-canvas" aria-label="Scroll-scrubbed pixelate to sharp radar map"></canvas>
			</div>
		</div>
	</section>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		background: oklch(0.085 0.015 255);
		color: oklch(0.94 0.01 230);
	}

	.st-shell {
		--bg: oklch(0.085 0.015 255);
		--panel: oklch(0.125 0.018 250);
		--ink: oklch(0.94 0.01 230);
		--muted: oklch(0.66 0.02 235);
		--cyan: oklch(0.76 0.12 208);
		--amber: oklch(0.78 0.14 75);
		--grid: oklch(0.68 0.06 218 / 0.22);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.st-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		background: var(--bg);
		border-bottom: 1px solid var(--grid);
	}

	.st-brand {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.sar-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--cyan);
		box-shadow: 0 0 10px var(--cyan);
	}

	.brand-code {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.12em;
	}

	.sat-tag {
		display: none;
		padding: 0.18rem 0.45rem;
		border: 1px solid var(--grid);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--amber);
	}

	.sar-hud-strip {
		display: flex;
		gap: 0.45rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.hud-pill {
		padding: 0.28rem 0.5rem;
		border: 1px solid var(--grid);
		background: var(--panel);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
		min-width: 112px;
		text-align: center;
	}

	.hud-pill strong {
		color: var(--cyan);
	}

	.desk-only {
		display: none;
	}

	/* Act I Hero */
	.sec-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--grid);
	}

	.hero-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.st-kicker {
		display: inline-block;
		margin-bottom: 0.65rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--amber);
	}

	.st-h1 {
		margin: 0;
		font-size: clamp(2.4rem, 10vw, 4.9rem);
		font-weight: 800;
		line-height: 0.94;
		letter-spacing: -0.03em;
	}

	.clip-line {
		display: block;
		overflow: hidden;
	}

	.st-line {
		display: inline-block;
	}

	.cyan-txt {
		color: var(--cyan);
	}

	.amber-txt {
		color: var(--amber);
	}

	.st-lead {
		margin: 1rem 0 0;
		max-width: 48ch;
		font-size: 0.94rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.cyan-cta {
		min-height: 46px;
		padding: 0.72rem 1.35rem;
		border: 1px solid var(--cyan);
		background: var(--cyan);
		color: oklch(0.08 0.015 255);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.res-note {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		color: var(--amber);
		font-variant-numeric: tabular-nums;
	}

	.hero-sar-card {
		border: 1px solid var(--grid);
		background: var(--panel);
		box-shadow: 0 26px 65px oklch(0.02 0.01 255 / 0.85);
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.55rem 0.85rem;
		border-bottom: 1px solid var(--grid);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bot-bar {
		border-bottom: none;
		border-top: 1px solid var(--grid);
	}

	.sar-canvas-box {
		aspect-ratio: 16 / 9;
		background: #081019;
	}

	.hero-sar-canvas,
	.scrub-sar-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	/* Act II Scrub Console */
	.sec-sar {
		padding: 3.5rem 1rem 5rem;
	}

	.sar-wrap {
		width: 100%;
		max-width: 1360px;
		margin: 0 auto;
	}

	.sar-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.st-h2 {
		margin: 0;
		font-size: clamp(1.85rem, 5vw, 3.1rem);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}

	.preset-btns {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.sar-btn {
		min-height: 44px;
		padding: 0.45rem 0.8rem;
		border: 1px solid var(--grid);
		background: var(--panel);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.sar-btn.active {
		border-color: var(--cyan);
		color: var(--cyan);
		background: oklch(0.76 0.12 208 / 0.14);
	}

	.scrub-canvas-box {
		aspect-ratio: 16 / 9;
		border: 1px solid var(--grid);
		background: #081019;
	}

	@media (min-width: 768px) {
		.st-header {
			padding: 0.8rem 2.25rem;
		}

		.sat-tag,
		.desk-only {
			display: inline-block;
		}

		.sec-hero {
			min-height: calc(100dvh - 64px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-grid {
			grid-template-columns: 1.04fr 0.96fr;
			gap: 3rem;
		}

		.sec-sar {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.scrub-canvas-box {
			max-height: 66dvh;
			width: 100%;
		}
	}
</style>
