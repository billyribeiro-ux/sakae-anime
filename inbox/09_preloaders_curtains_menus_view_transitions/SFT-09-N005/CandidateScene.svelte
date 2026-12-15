<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface SpeedPreset {
		id: string;
		code: string;
		title: string;
		shutter: string;
		velocity: string;
		notes: string;
	}

	const PRESETS: SpeedPreset[] = [
		{ id: 'vo-01', code: 'VO-01 · 1/8000S', title: 'Chrome Slipstream', shutter: '1/8000 s', velocity: '940 m/s', notes: 'High-speed specular speed lines streak across the optical gate during liquid-chrome scene transitions.' },
		{ id: 'vo-02', code: 'VO-02 · 1/16000S', title: 'Mercury Vector', shutter: '1/16000 s', velocity: '1,420 m/s', notes: 'Anamorphic cyan-silver light trails accelerate exponentially before cutting cleanly to the target optical plate.' },
		{ id: 'vo-03', code: 'VO-03 · 1/32000S', title: 'Achromatic Streak', shutter: '1/32000 s', velocity: '2,100 m/s', notes: 'Zero-blur electronic shutter capture freezes metallic velocity lines at peak directional luminance.' }
	];

	let activePreset = $state(0);
	let burstMult = $state(1.0);
	let reducedMotion = $state(false);
	const burstProxy = { v: 1.0 };

	const currentPreset = $derived(PRESETS[activePreset] ?? PRESETS[0]);

	function fireSpeedWipe(idx: number) {
		if (reducedMotion) {
			activePreset = idx;
			return;
		}
		gsap.killTweensOf(burstProxy);
		const tl = gsap.timeline();
		tl.to(burstProxy, {
			v: 5.5,
			duration: 0.35,
			ease: 'power3.in',
			onUpdate: () => {
				burstMult = Number(burstProxy.v.toFixed(1));
			},
			onComplete: () => {
				activePreset = idx;
			}
		}).to(burstProxy, {
			v: 1.0,
			duration: 0.6,
			ease: 'power3.out',
			onUpdate: () => {
				burstMult = Number(burstProxy.v.toFixed(1));
			}
		});
	}

	const attachSpeedTransition: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
      gsap.context(() => {}).revert();
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const canvas = node.querySelector<HTMLCanvasElement>('[data-wipe-canvas]');
		const ctx2d = canvas?.getContext('2d') ?? null;

		const lines = Array.from({ length: 64 }, (_, i) => ({
			x: ((i * 61) % 100) / 100,
			y: ((i * 23 + 7) % 100) / 100,
			len: 0.12 + ((i * 17) % 24) / 100,
			speed: 0.008 + ((i * 11) % 15) / 1000,
			cyan: i % 4 === 0
		}));

		const syncCanvas = () => {
			if (!canvas) return;
			const host = canvas.parentElement ?? canvas;
			const rect = host.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.max(1, Math.round(rect.width * dpr));
			canvas.height = Math.max(1, Math.round(rect.height * dpr));
		};
		syncCanvas();
		const ro = new ResizeObserver(syncCanvas);
		if (canvas?.parentElement) ro.observe(canvas.parentElement);

		let disposed = false;
		const onTick = () => {
			if (disposed || document.hidden || !canvas || !ctx2d) return;
			const w = canvas.width;
			const h = canvas.height;
			ctx2d.fillStyle = '#0c0e14';
			ctx2d.fillRect(0, 0, w, h);

			const m = burstProxy.v;
			for (const l of lines) {
				l.x -= l.speed * m;
				if (l.x + l.len < 0) l.x = 1.1;
				const grad = ctx2d.createLinearGradient(l.x * w, 0, (l.x + l.len * m * 0.65) * w, 0);
				grad.addColorStop(0, l.cyan ? 'rgba(130, 210, 255, 0.92)' : 'rgba(235, 240, 250, 0.85)');
				grad.addColorStop(1, 'rgba(12, 14, 20, 0)');
				ctx2d.fillStyle = grad;
				ctx2d.fillRect(l.x * w, l.y * h, l.len * w * (0.7 + m * 0.4), l.cyan ? 3 : 1.6);
			}
		};
		gsap.ticker.add(onTick);

		const onVis = () => {
			if (disposed) return;
			if (document.hidden) gsap.ticker.sleep();
			else gsap.ticker.wake();
		};
		document.addEventListener('visibilitychange', onVis);

		return () => {
			disposed = true;
			document.removeEventListener('visibilitychange', onVis);
			ro.disconnect();
			mq.removeEventListener('change', onMotion);
			gsap.ticker.remove(onTick);
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="veloce-root" {@attach attachSpeedTransition}>
	<header class="veloce-bar">
		<div class="brand">
			<span class="chrome-ring" aria-hidden="true"></span>
			<div>
				<span class="brand-name">VELOCE OPTICAL</span>
				<span class="brand-sub">HIGH-SPEED CINEMA LAB · MILAN</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">GAIN {burstMult}×</span>
			<span class="chip cyan">{currentPreset.shutter}</span>
		</div>
	</header>

	<main class="veloce-main">
		<div class="veloce-grid">
			<div class="copy-col">
				<span class="kicker">HIGH-SPEED SHUTTER · SPEED-LINES WIPE TRANSITION</span>
				<h1 class="veloce-h1">
					Chrome<br />
					<em>Velocity</em><br />
					Wipes.
				</h1>
				<p class="veloce-lead">
					Trigger a 5.5× directional speed-lines surge to wipe across high-speed optical plates
					with metallic cyan-silver light trails and zero-blur shutter cuts.
				</p>

				<div class="tabs" role="group" aria-label="Trigger speed-lines transition">
					{#each PRESETS as p, idx (p.id)}
						{const isCurrent = $derived(idx === activePreset)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => fireSpeedWipe(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {p.shutter}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>PRESET</dt><dd>{currentPreset.title}</dd></div>
					<div><dt>SHUTTER</dt><dd>{currentPreset.shutter}</dd></div>
					<div><dt>VECTOR</dt><dd>{currentPreset.velocity}</dd></div>
					<div><dt>CODE</dt><dd>{currentPreset.code}</dd></div>
				</dl>
			</div>

			<div class="wipe-stage">
				<canvas class="wipe-canvas" data-wipe-canvas aria-hidden="true"></canvas>
				<div class="stage-overlay">
					<span class="ov-code">{currentPreset.code}</span>
					<h2>{currentPreset.title}</h2>
					<p>{currentPreset.notes}</p>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.veloce-root {
		--bg: oklch(9.5% 0.012 255);
		--panel: oklch(14.5% 0.015 255);
		--ink: oklch(95% 0.01 240);
		--ink-muted: oklch(72% 0.018 245);
		--cyan: oklch(78% 0.12 218);
		--silver: oklch(86% 0.03 235);
		--rule: oklch(95% 0.01 240 / 0.16);
		--font-display: 'Syne Variable', 'Syne', system-ui, sans-serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.veloce-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(9.5% 0.012 255 / 0.9);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.chrome-ring {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		border: 2px solid var(--silver);
		box-shadow: 0 0 12px oklch(78% 0.12 218 / 0.45);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: 0.08em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.hud {
		display: flex;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.chip.cyan {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.veloce-main {
		padding: 1.5rem 1rem 3rem;
	}

	.veloce-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.copy-col {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--cyan);
	}

	.veloce-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.4vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.veloce-h1 em {
		font-style: normal;
		color: var(--cyan);
	}

	.veloce-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tab-btn {
		min-height: 44px;
		padding: 0.6rem 0.95rem;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--silver);
		border-color: var(--silver);
		color: oklch(10% 0.01 255);
		font-weight: 700;
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.85rem;
	}

	.wipe-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: var(--panel);
		overflow: hidden;
	}

	.wipe-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.stage-overlay {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		padding: 0.9rem 1rem;
		background: oklch(9.5% 0.012 255 / 0.84);
		border: 1px solid var(--rule);
	}

	.ov-code {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--cyan);
	}

	.stage-overlay h2 {
		margin: 0.2rem 0 0.3rem;
		font-family: var(--font-display);
		font-size: 1.4rem;
	}

	.stage-overlay p {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.veloce-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.veloce-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.veloce-bar {
			padding: 0 2.5rem;
		}

		.veloce-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.veloce-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.wipe-stage {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.wipe-canvas {
			display: none;
		}
	}
</style>
