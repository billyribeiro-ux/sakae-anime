<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface PressIssue {
		id: string;
		code: string;
		title: string;
		edition: string;
		color: string;
		notes: string;
	}

	const ISSUES: PressIssue[] = [
		{ id: 'sd-01', code: 'SD-01 · MONO', title: 'IMPULS 88', edition: '400 Copies · Berlin', color: '#3b6cff', notes: 'Trigger a kinetic particle-disperse cut to shatter the industrial plate into 280 ballistic ink shards before re-forming.' },
		{ id: 'sd-02', code: 'SD-02 · PRESS', title: 'BETON NULL', edition: '250 Copies · Leipzig', color: '#e5452e', notes: 'High-contrast brutalist print issue transitioning through radial velocity dispersion on a DPR-clamped Canvas2D stage.' },
		{ id: 'sd-03', code: 'SD-03 · ARCHIV', title: 'FORMWERK IV', edition: '500 Copies · Essen', color: '#d4b468', notes: 'Ballistic particle assembly locks back into crisp geometric registration within 850ms.' }
	];

	let activeIssue = $state(0);
	let dispersePhase = $state(0.2);
	let reducedMotion = $state(false);
	const phaseProxy = { p: 0.18 };

	const currentIssue = $derived(ISSUES[activeIssue] ?? ISSUES[0]);

	function triggerDisperse(idx: number) {
		if (reducedMotion) {
			activeIssue = idx;
			return;
		}
		gsap.killTweensOf(phaseProxy);
		const tl = gsap.timeline();
		tl.to(phaseProxy, {
			p: 1,
			duration: 0.48,
			ease: 'power2.in',
			onUpdate: () => {
				dispersePhase = Number(phaseProxy.p.toFixed(2));
			},
			onComplete: () => {
				activeIssue = idx;
			}
		}).to(phaseProxy, {
			p: 0.04,
			duration: 0.65,
			ease: 'power3.out',
			onUpdate: () => {
				dispersePhase = Number(phaseProxy.p.toFixed(2));
			}
		});
	}

	const attachDisperse: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const canvas = node.querySelector<HTMLCanvasElement>('[data-disperse-canvas]');
		const ctx2d = canvas?.getContext('2d') ?? null;

		const particles = Array.from({ length: 280 }, (_, i) => {
			const col = i % 20;
			const row = Math.floor(i / 20);
			const gx = 0.16 + (col / 19) * 0.68;
			const gy = 0.16 + (row / 13) * 0.68;
			const angle = ((i * 137.5) % 360) * (Math.PI / 180);
			const speed = 0.25 + ((i * 19) % 45) / 100;
			return { gx, gy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: 3.5 + (i % 3) * 1.6 };
		});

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

		const ctx = gsap.context(() => {
			gsap.to(phaseProxy, {
				p: 0.68,
				duration: 2.4,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					dispersePhase = Number(phaseProxy.p.toFixed(2));
				}
			});
		}, node);

		let disposed = false;
		const onTick = () => {
			if (disposed || document.hidden || !canvas || !ctx2d) return;
			const w = canvas.width;
			const h = canvas.height;
			ctx2d.fillStyle = '#15171e';
			ctx2d.fillRect(0, 0, w, h);

			const p = phaseProxy.p;
			const accent = currentIssue.color;
			for (let i = 0; i < particles.length; i++) {
				const pt = particles[i];
				const x = (pt.gx + pt.vx * p * 0.52) * w;
				const y = (pt.gy + pt.vy * p * 0.52) * h;
				ctx2d.fillStyle = i % 4 === 0 ? accent : '#ebe8e0';
				ctx2d.globalAlpha = Math.max(0.2, 1 - p * 0.65);
				ctx2d.fillRect(x, y, pt.size * (1 + p * 0.4), pt.size * (1 + p * 0.4));
			}
			ctx2d.globalAlpha = 1;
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
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="sektor-root" {@attach attachDisperse}>
	<header class="sektor-bar">
		<div class="brand">
			<span class="sq-mark" aria-hidden="true">SD</span>
			<span class="brand-name">SEKTOR DRUCK</span>
			<span class="brand-sub">BRUTALIST PRINT LAB · BERLIN</span>
		</div>
		<div class="hud">
			<span class="chip">DISP {Math.round(dispersePhase * 100)}%</span>
			<span class="chip blue">{currentIssue.code}</span>
		</div>
	</header>

	<main class="sektor-main">
		<div class="sektor-grid">
			<div class="copy-col">
				<span class="kicker">BALLISTIC CANVAS · PARTICLE-DISPERSE TRANSITION</span>
				<h1 class="sektor-h1">
					SHARD<br />
					DISPERSE<br />
					<span class="blue-txt">CUT.</span>
				</h1>
				<p class="sektor-lead">
					Switch print editions to explode a 280-shard brutalist halftone grid radially outward
					before snapping into the next monograph edition.
				</p>

				<div class="tabs" role="group" aria-label="Trigger particle disperse transition">
					{#each ISSUES as iss, idx (iss.id)}
						{const isCurrent = $derived(idx === activeIssue)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => triggerDisperse(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {iss.title.split(' ')[0]}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>ISSUE</dt><dd>{currentIssue.title}</dd></div>
					<div><dt>RUN</dt><dd>{currentIssue.edition}</dd></div>
					<div><dt>SHARDS</dt><dd>280 Blocks</dd></div>
					<div><dt>PHASE</dt><dd>{Math.round(dispersePhase * 100)}%</dd></div>
				</dl>
			</div>

			<div class="disperse-stage">
				<canvas class="disperse-canvas" data-disperse-canvas aria-hidden="true"></canvas>
				<div class="stage-card">
					<span class="st-code">{currentIssue.code}</span>
					<h2>{currentIssue.title}</h2>
					<p>{currentIssue.notes}</p>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.sektor-root {
		--bg: oklch(14.5% 0.01 255);
		--panel: oklch(19.5% 0.012 255);
		--ink: oklch(94% 0.008 90);
		--ink-muted: oklch(72% 0.01 250);
		--blue: oklch(62% 0.2 255);
		--rule: oklch(94% 0.008 90 / 0.2);
		--font-display: 'Unbounded Variable', 'Unbounded', system-ui, sans-serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.sektor-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 58px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(14.5% 0.01 255 / 0.94);
		border-bottom: 2px solid var(--ink);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.sq-mark {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		background: var(--blue);
		font-family: var(--font-display);
		font-size: 0.72rem;
		font-weight: 800;
	}

	.brand-name {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.88rem;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.62rem;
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

	.chip.blue {
		background: var(--blue);
		border-color: var(--blue);
		font-weight: 700;
	}

	.sektor-main {
		padding: 1.5rem 1rem 3rem;
	}

	.sektor-grid {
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
		color: var(--blue);
		font-weight: 700;
	}

	.sektor-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(2.4rem, 7vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.04em;
		min-height: 2.85em;
	}

	.blue-txt {
		color: var(--blue);
	}

	.sektor-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.5;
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
		background: var(--blue);
		border-color: var(--blue);
		font-weight: 700;
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 2px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.15rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.disperse-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 2px solid var(--ink);
		background: var(--panel);
		overflow: hidden;
	}

	.disperse-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.stage-card {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		padding: 0.85rem 1rem;
		background: oklch(14.5% 0.01 255 / 0.86);
		border: 1px solid var(--rule);
	}

	.st-code {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--blue);
	}

	.stage-card h2 {
		margin: 0.2rem 0 0.3rem;
		font-family: var(--font-display);
		font-size: 1.35rem;
	}

	.stage-card p {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.sektor-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: inline;
		}

		.sektor-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.sektor-bar {
			padding: 0 2.5rem;
		}

		.sektor-main {
			min-height: calc(100dvh - 58px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.sektor-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.disperse-stage {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.disperse-canvas {
			display: none;
		}
	}
</style>
