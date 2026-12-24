<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Lenis from 'lenis';
	import Tempus from 'tempus';

	interface TapeChapter {
		id: string;
		cue: string;
		title: string;
		lufs: string;
		spec: string;
		note: string;
	}

	const CUES: TapeChapter[] = [
		{
			id: 'cue-1',
			cue: '00:00 — 01:12',
			title: 'Half-Inch Magnetic Tape Transfer',
			lufs: '-14.2 LUFS',
			spec: '30 IPS · STUDER A820',
			note: 'Zero-feedback class-A repro amplifiers capture sub-harmonic warmth without slew distortion.'
		},
		{
			id: 'cue-2',
			cue: '01:12 — 02:48',
			title: 'Passive Inductive EQ Sculpting',
			lufs: '-11.8 LUFS',
			spec: '±0.25 dB STEPPED ATTENUATORS',
			note: 'Custom wound nickel-core inductors open air above 18 kHz while locking low-end phase.'
		},
		{
			id: 'cue-3',
			cue: '02:48 — 04:32',
			title: 'Optical Tube Limiting & Lacquer Cut',
			lufs: '-9.4 LUFS',
			spec: 'NEUMANN VMS-80 LATHE',
			note: 'Preview-head variable pitch computer grooves high-excursion transients onto master lacquer.'
		}
	];

	let scrubProgress = $state<number>(0);
	let activeCue = $state<number>(0);
	let lenisRef = $state<Lenis | null>(null);

	const playheadTime = $derived.by(() => {
		const sec = scrubProgress * 272;
		const m = String(Math.floor(sec / 60)).padStart(2, '0');
		const s = (sec % 60).toFixed(1).padStart(4, '0');
		return `${m}:${s}`;
	});

	function jumpTo(id: string) {
		if (id === 'sec-hero') {
			if (lenisRef) lenisRef.scrollTo(0, { duration: 1.0 });
			else window.scrollTo({ top: 0, behavior: 'smooth' });
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		if (lenisRef) lenisRef.scrollTo(el, { offset: 0, duration: 1.05 });
		else el.scrollIntoView({ behavior: 'smooth' });
	}

	const waveformChoreography: Attachment<HTMLElement> = (root) => {
		gsap.registerPlugin(ScrollTrigger);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let lenis: Lenis | null = null;
		let unsubLenis: (() => void) | undefined;
		let unsubGsap: (() => void) | undefined;
		const mm = gsap.matchMedia();

		const canvas = root.querySelector<HTMLCanvasElement>('.waveform-canvas');
		const heroCanvas = root.querySelector<HTMLCanvasElement>('.hero-scope-canvas');
		let ro: ResizeObserver | null = null;

		const resizeCanvas = (c: HTMLCanvasElement | null) => {
			if (!c) return;
			const rect = c.getBoundingClientRect();
			const dpr = Math.min(2, window.devicePixelRatio || 1);
			c.width = Math.max(1, Math.round(rect.width * dpr));
			c.height = Math.max(1, Math.round(rect.height * dpr));
		};

		const drawScope = (c: HTMLCanvasElement | null, prog: number, phase: number) => {
			if (!c) return;
			const ctx2d = c.getContext('2d');
			if (!ctx2d) return;
			const w = c.width;
			const h = c.height;
			const mid = h * 0.5;

			ctx2d.clearRect(0, 0, w, h);

			// Subtle oscilloscope grid
			ctx2d.strokeStyle = 'rgba(148, 197, 232, 0.12)';
			ctx2d.lineWidth = 1;
			ctx2d.beginPath();
			ctx2d.moveTo(0, mid);
			ctx2d.lineTo(w, mid);
			for (let gx = 1; gx < 8; gx++) {
				const x = (w / 8) * gx;
				ctx2d.moveTo(x, 0);
				ctx2d.lineTo(x, h);
			}
			ctx2d.stroke();

			// 64 stereo amplitude bars scrubbed by playhead
			const barCount = 64;
			const step = w / barCount;
			const playX = Math.max(step, prog * w);

			for (let i = 0; i < barCount; i++) {
				const norm = i / barCount;
				const amp =
					(0.22 +
						0.36 * Math.abs(Math.sin(norm * 14.0 + phase * 0.6)) +
						0.28 * Math.abs(Math.cos(norm * 31.0 - phase * 0.35))) *
					(h * 0.42);
				const x = i * step + step * 0.25;
				const bw = Math.max(2, step * 0.48);
				const played = x <= playX;
				ctx2d.fillStyle = played ? 'rgba(142, 202, 230, 0.88)' : 'rgba(148, 163, 184, 0.28)';
				ctx2d.fillRect(x, mid - amp, bw, amp * 2);
			}

			// Continuous liquid-chrome harmonic ribbon wave
			ctx2d.beginPath();
			for (let x = 0; x <= w; x += 4) {
				const t = x / w;
				const env = Math.sin(t * Math.PI);
				const y =
					mid +
					Math.sin(t * 24 + phase + prog * 12) * (h * 0.18 * env) +
					Math.cos(t * 52 - phase * 1.4) * (h * 0.07 * env);
				if (x === 0) ctx2d.moveTo(x, y);
				else ctx2d.lineTo(x, y);
			}
			ctx2d.strokeStyle = 'rgba(235, 245, 255, 0.9)';
			ctx2d.lineWidth = Math.max(1.5, w / 420);
			ctx2d.stroke();

			// Playhead cursor line
			ctx2d.strokeStyle = '#8ecae6';
			ctx2d.lineWidth = 2;
			ctx2d.beginPath();
			ctx2d.moveTo(playX, 0);
			ctx2d.lineTo(playX, h);
			ctx2d.stroke();
		};

		resizeCanvas(canvas);
		resizeCanvas(heroCanvas);
		drawScope(heroCanvas, 0.32, 0.4);
		drawScope(canvas, 0.15, 0.2);

		ro = new ResizeObserver(() => {
			resizeCanvas(canvas);
			resizeCanvas(heroCanvas);
			drawScope(heroCanvas, 0.32 + scrubProgress * 0.5, 0.4);
			drawScope(canvas, scrubProgress, 0.2);
		});
		if (canvas) ro.observe(canvas);
		if (heroCanvas) ro.observe(heroCanvas);

		const ctx = gsap.context(() => {
			if (reducedMotion) {
				gsap.set(root.querySelectorAll('.au-line, .scope-card'), { opacity: 1, y: 0, scale: 1 });
				return;
			}

			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
			intro
				.fromTo('.au-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.08)
				.fromTo('.scope-card', { scale: 0.95, opacity: 0.25 }, { scale: 1, opacity: 1, duration: 1.0 }, 0.16);

			// Desktop pinned canvas waveform scrub
			mm.add('(min-width: 768px)', () => {
				ScrollTrigger.create({
					trigger: '.sec-console',
					start: 'top top',
					end: '+=180%',
					pin: true,
					pinType: 'transform',
					scrub: 0.55,
					anticipatePin: 1,
					onUpdate: (self) => {
						scrubProgress = self.progress;
						activeCue = Math.min(CUES.length - 1, Math.floor(self.progress * CUES.length));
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
					const phase = state.time * 0.0018;
					drawScope(heroCanvas, 0.25 + scrubProgress * 0.65, phase);
					drawScope(canvas, scrubProgress, phase * 0.8);
				},
				{ order: -1, label: 'lenis-auralis' }
			);

			unsubGsap = Tempus.add(
				(state) => {
					gsap.updateRoot(state.time / 1000);
				},
				{ order: 0, label: 'gsap-auralis' }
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

<div class="au-shell" {@attach waveformChoreography}>
	<header class="au-header">
		<div class="au-brand">
			<span class="chrome-orb" aria-hidden="true"></span>
			<span class="brand-name">AURALIS MASTERING</span>
			<span class="brand-sub">ZÜRICH · 30 IPS ANALOG CONSOLE</span>
		</div>

		<nav class="au-nav" aria-label="Console chapters">
			<button type="button" class="au-tab" onclick={() => jumpTo('sec-hero')}>01 SIGNAL</button>
			<button type="button" class="au-tab active" onclick={() => jumpTo('sec-console')}>02 WAVEFORM</button>
		</nav>
	</header>

	<!-- ACT I: First-Fold Mastering Console Hero -->
	<section id="sec-hero" class="sec-hero">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="au-pill">STUDER A820 · PURE CLASS-A MASTERING CHAIN</span>
				<h1 class="au-h1">
					<span class="clip-line"><span class="au-line">SCRUBBED</span></span>
					<span class="clip-line"><span class="au-line chrome-grad">MASTER WAVEFORM</span></span>
				</h1>
				<p class="au-lead">
					Scroll through a real-time 2D Canvas stereo oscilloscope synchronized to our analog
					half-inch tape transfer, passive inductive EQ, and optical tube lacquer cutting lathe.
				</p>

				<div class="hero-metrics">
					<div>
						<span class="m-k">PLAYHEAD</span>
						<span class="m-v ice-txt">{playheadTime}</span>
					</div>
					<div>
						<span class="m-k">TARGET LOUDNESS</span>
						<span class="m-v">{CUES[activeCue]?.lufs}</span>
					</div>
					<div>
						<span class="m-k">SAMPLE CLOCK</span>
						<span class="m-v">192 KHZ / 32-BIT</span>
					</div>
				</div>

				<div class="hero-actions">
					<button type="button" class="chrome-btn" onclick={() => jumpTo('sec-console')}>
						SCRUB MASTER CONSOLE ↓
					</button>
				</div>
			</div>

			<div class="scope-card">
				<div class="card-bar">
					<span>LIVE OSCILLOSCOPE · L/R HARMONIC RIBBON</span>
					<span class="ice-txt">{playheadTime}</span>
				</div>
				<div class="canvas-wrap">
					<canvas class="hero-scope-canvas" aria-label="Live stereo audio oscilloscope"></canvas>
				</div>
				<div class="card-bar bot-bar">
					<span>TAPE BIAS · +3 dB / 250 nWb/m</span>
					<span>ZÜRICH · CH</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ACT II: Pinned Canvas Waveform Scrub Console -->
	<section id="sec-console" class="sec-console">
		<div class="console-wrap">
			<div class="console-head">
				<div>
					<span class="au-pill">ACT II · CANVAS WAVEFORM SCRUB · CUE 0{activeCue + 1} / 03</span>
					<h2 class="au-h2">{CUES[activeCue]?.title}</h2>
				</div>
				<span class="time-readout">{playheadTime} / 04:32.0</span>
			</div>

			<div class="console-canvas-frame">
				<canvas class="waveform-canvas" aria-label="Scroll-scrubbed mastering waveform"></canvas>
			</div>

			<div class="cues-grid">
				{#each CUES as c, idx (c.id)}
					<button
						type="button"
						class="cue-card"
						class:active={activeCue === idx}
						onclick={() => {
							activeCue = idx;
							scrubProgress = (idx + 0.5) / CUES.length;
						}}
					>
						<div class="cue-top">
							<span class="ice-txt">{c.cue}</span>
							<span>{c.lufs}</span>
						</div>
						<strong>{c.title}</strong>
						<p>{c.note}</p>
						<span class="cue-spec">{c.spec}</span>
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
		background: oklch(0.08 0.01 255);
		color: oklch(0.93 0.012 240);
	}

	.au-shell {
		--bg: oklch(0.08 0.01 255);
		--panel: oklch(0.135 0.014 252);
		--silver: oklch(0.93 0.012 240);
		--muted: oklch(0.64 0.018 245);
		--ice: oklch(0.78 0.085 220);
		--bevel: oklch(0.84 0.02 238 / 0.22);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
		color: var(--silver);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
	}

	.au-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		background: var(--bg);
		border-bottom: 1px solid var(--bevel);
	}

	.au-brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.chrome-orb {
		width: 1.35rem;
		height: 1.35rem;
		border-radius: 50%;
		background: conic-gradient(from 30deg, #f3f7fc, #4e5968, #dce7f5, #181c24, #f3f7fc);
		border: 1px solid var(--bevel);
	}

	.brand-name {
		font-weight: 700;
		font-size: 0.84rem;
		letter-spacing: 0.15em;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--ice);
	}

	.au-nav {
		display: flex;
		gap: 0.35rem;
	}

	.au-tab {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.7rem;
		border: 1px solid var(--bevel);
		background: var(--panel);
		color: var(--muted);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		cursor: pointer;
	}

	.au-tab.active {
		border-color: var(--ice);
		color: var(--silver);
		background: oklch(0.78 0.085 220 / 0.14);
	}

	/* Act I Hero */
	.sec-hero {
		padding: 1.75rem 1rem 3rem;
		border-bottom: 1px solid var(--bevel);
	}

	.hero-grid {
		max-width: 1340px;
		margin: 0 auto;
		display: grid;
		gap: 1.75rem;
		align-items: center;
	}

	.au-pill {
		display: inline-block;
		padding: 0.3rem 0.65rem;
		border: 1px solid var(--bevel);
		background: var(--panel);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--ice);
	}

	.au-h1 {
		margin: 1rem 0 0;
		font-size: clamp(2.4rem, 10vw, 4.9rem);
		font-weight: 700;
		line-height: 0.94;
		letter-spacing: -0.035em;
	}

	.clip-line {
		display: block;
		overflow: hidden;
	}

	.au-line {
		display: inline-block;
	}

	.chrome-grad {
		background: linear-gradient(110deg, oklch(0.98 0.008 240) 0%, oklch(0.78 0.085 220) 50%, oklch(0.66 0.02 245) 100%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.au-lead {
		margin: 1rem 0 0;
		max-width: 46ch;
		font-size: 0.95rem;
		line-height: 1.62;
		color: var(--muted);
	}

	.hero-metrics {
		margin-top: 1.4rem;
		padding-top: 1rem;
		border-top: 1px solid var(--bevel);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.m-k {
		display: block;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.58rem;
		letter-spacing: 0.13em;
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

	.ice-txt {
		color: var(--ice);
	}

	.hero-actions {
		margin-top: 1.5rem;
	}

	.chrome-btn {
		min-height: 46px;
		padding: 0.75rem 1.35rem;
		border: 1px solid oklch(0.9 0.02 235 / 0.6);
		background: linear-gradient(135deg, oklch(0.94 0.012 240), oklch(0.76 0.04 228));
		color: oklch(0.1 0.01 255);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		cursor: pointer;
	}

	.scope-card {
		border: 1px solid var(--bevel);
		background: var(--panel);
		box-shadow: 0 28px 70px oklch(0.02 0.005 255 / 0.9);
	}

	.card-bar {
		display: flex;
		justify-content: space-between;
		padding: 0.6rem 0.9rem;
		border-bottom: 1px solid var(--bevel);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bot-bar {
		border-bottom: none;
		border-top: 1px solid var(--bevel);
		color: var(--silver);
	}

	.canvas-wrap {
		height: 280px;
		background: oklch(0.06 0.008 255);
	}

	.hero-scope-canvas,
	.waveform-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	/* Act II Console */
	.sec-console {
		padding: 3.5rem 1rem 4.5rem;
	}

	.console-wrap {
		width: 100%;
		max-width: 1340px;
		margin: 0 auto;
	}

	.console-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.4rem;
	}

	.au-h2 {
		margin: 0.65rem 0 0;
		font-size: clamp(1.85rem, 4.5vw, 2.9rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		min-height: 1.25em;
	}

	.time-readout {
		padding: 0.45rem 0.8rem;
		border: 1px solid var(--bevel);
		background: var(--panel);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.78rem;
		color: var(--ice);
		font-variant-numeric: tabular-nums;
	}

	.console-canvas-frame {
		height: 240px;
		border: 1px solid var(--bevel);
		background: oklch(0.06 0.008 255);
		margin-bottom: 1.25rem;
	}

	.cues-grid {
		display: grid;
		gap: 0.9rem;
	}

	.cue-card {
		min-height: 130px;
		padding: 1.15rem;
		border: 1px solid var(--bevel);
		background: var(--panel);
		color: var(--silver);
		text-align: left;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		cursor: pointer;
	}

	.cue-card.active {
		border-color: var(--ice);
		background: linear-gradient(145deg, oklch(0.2 0.025 235), var(--panel));
	}

	.cue-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.cue-card strong {
		font-size: 1rem;
	}

	.cue-card p {
		margin: 0;
		font-size: 0.85rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.cue-spec {
		margin-top: auto;
		padding-top: 0.55rem;
		border-top: 1px solid var(--bevel);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		color: var(--ice);
	}

	@media (min-width: 768px) {
		.au-header {
			padding: 0.85rem 2.25rem;
		}

		.brand-sub {
			display: inline;
		}

		.sec-hero {
			min-height: calc(100dvh - 66px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2.25rem;
		}

		.hero-grid {
			grid-template-columns: 1.04fr 0.96fr;
			gap: 3.25rem;
		}

		.sec-console {
			min-height: 100dvh;
			display: flex;
			align-items: center;
			padding: 4.5rem 2.25rem;
		}

		.console-canvas-frame {
			height: 270px;
		}

		.cues-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
