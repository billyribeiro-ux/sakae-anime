<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface PrismAct {
		id: string;
		code: string;
		title: string;
		spectrum: string;
		phase: number;
		notes: string;
	}

	const ACTS: PrismAct[] = [
		{ id: 'dh-01', code: 'DH-01 · CYAN', title: 'Spectral Split I', spectrum: '460—540 nm', phase: 0.1, notes: 'Twin OGL chromatic curtains split radially from the vertical centerline with vivid RGB dispersion seams.' },
		{ id: 'dh-02', code: 'DH-02 · VIOLET', title: 'Interference Veil II', spectrum: '410—480 nm', phase: 0.45, notes: 'Thin-film interference fringes shimmer along the parting edges as the curtain unveils the next commission.' },
		{ id: 'dh-03', code: 'DH-03 · ROSE', title: 'Solar Prism III', spectrum: '590—670 nm', phase: 0.8, notes: 'Full-spectrum dichroic light shifts smoothly across the shared OGL canvas with zero frame drop.' }
	];

	const VERT = /* glsl */ `
		attribute vec2 position;
		varying vec2 vUv;
		void main() {
			vUv = position * 0.5 + 0.5;
			gl_Position = vec4(position, 0.0, 1.0);
		}
	`;

	const FRAG = /* glsl */ `
		precision highp float;
		varying vec2 vUv;
		uniform float uTime;
		uniform float uSplit;
		uniform float uPhase;

		void main() {
			vec2 uv = vUv;
			float dist = abs(uv.x - 0.5);
			float seam = smoothstep(uSplit + 0.02, uSplit - 0.02, dist);

			// RGB prismatic dispersion along parting curtain seam
			float rEdge = exp(-pow((dist - (uSplit - 0.022)) * 26.0, 2.0));
			float gEdge = exp(-pow((dist - uSplit) * 26.0, 2.0));
			float bEdge = exp(-pow((dist - (uSplit + 0.022)) * 26.0, 2.0));
			vec3 prism = vec3(rEdge, gEdge, bEdge);

			vec3 irid = 0.5 + 0.5 * cos(6.2831 * (uv.y * 0.65 + uPhase + uTime * 0.08 + vec3(0.0, 0.33, 0.67)));
			vec3 openBg = mix(vec3(0.07, 0.09, 0.16), irid * 0.55, 0.55);
			vec3 closedCurtain = vec3(0.05, 0.06, 0.11) + irid * 0.14;

			vec3 col = mix(closedCurtain, openBg, seam) + prism * 0.92;
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeAct = $state(0);
	let splitPct = $state(42);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	const splitProxy = { s: 0.24 };

	const currentAct = $derived(ACTS[activeAct] ?? ACTS[0]);

	function triggerPrismSplit(idx: number) {
		if (reducedMotion) {
			activeAct = idx;
			return;
		}
		gsap.killTweensOf(splitProxy);
		const tl = gsap.timeline();
		tl.to(splitProxy, {
			s: 0.02,
			duration: 0.38,
			ease: 'power2.in',
			onUpdate: () => {
				splitPct = Math.round(splitProxy.s * 200);
			},
			onComplete: () => {
				activeAct = idx;
			}
		}).to(splitProxy, {
			s: 0.44,
			duration: 0.64,
			ease: 'power3.out',
			onUpdate: () => {
				splitPct = Math.round(splitProxy.s * 200);
			}
		});
	}

	const attachPrismSplit: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			splitPct = 100;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const canvas = node.querySelector<HTMLCanvasElement>('[data-prism-canvas]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		let program: Program | null = null;
		let geometry: Triangle | null = null;
		let mesh: Mesh | null = null;
		let ro: ResizeObserver | null = null;

		const syncSize = () => {
			if (!renderer || !canvas) return;
			const host = canvas.parentElement ?? canvas;
			const rect = host.getBoundingClientRect();
			renderer.setSize(Math.max(1, Math.round(rect.width)), Math.max(1, Math.round(rect.height)));
			canvas.style.width = '100%';
			canvas.style.height = '100%';
		};

		if (canvas) {
			try {
				renderer = new Renderer({ canvas, alpha: false, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) });
				glCtx = renderer.gl;
				geometry = new Triangle(glCtx);
				program = new Program(glCtx, {
					vertex: VERT,
					fragment: FRAG,
					uniforms: {
						uTime: { value: 0 },
						uSplit: { value: splitProxy.s },
						uPhase: { value: currentAct.phase }
					}
				});
				mesh = new Mesh(glCtx, { geometry, program });
				syncSize();
				ro = new ResizeObserver(syncSize);
				if (canvas.parentElement) ro.observe(canvas.parentElement);
				webglReady = true;
			} catch {
				webglReady = false;
			}
		}

		const ctx = gsap.context(() => {
			gsap.to(splitProxy, {
				s: 0.42,
				duration: 2.4,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					splitPct = Math.round(splitProxy.s * 200);
				}
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uSplit.value = splitProxy.s;
				program.uniforms.uPhase.value = currentAct.phase;
				renderer.render({ scene: mesh });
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
			ro?.disconnect();
			mq.removeEventListener('change', onMotion);
			gsap.ticker.remove(onTick);
			program?.remove();
			geometry?.remove();
			if (glCtx) glCtx.getExtension('WEBGL_lose_context')?.loseContext();
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="dichro-root" {@attach attachPrismSplit}>
	<header class="dichro-bar">
		<div class="brand">
			<span class="prism-dot" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Dichroic House</span>
				<span class="brand-sub">CHROMATIC CURTAINS · ANTWERP</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">SPLIT {splitPct}%</span>
			<span class="chip prism">{currentAct.spectrum}</span>
		</div>
	</header>

	<main class="dichro-main">
		<div class="dichro-grid">
			<div class="copy-col">
				<span class="kicker">RGB DISPERSION SEAM · OGL PRISMATIC SPLIT CURTAIN</span>
				<h1 class="dichro-h1">
					Prismatic<br />
					<em>Split</em><br />
					Curtains.
				</h1>
				<p class="dichro-lead">
					Switch chromatic acts to close and part a real-time OGL prismatic curtain—projecting
					offset red, green, and blue spectral seams along the centerline.
				</p>

				<div class="tabs" role="group" aria-label="Trigger prismatic split transition">
					{#each ACTS as act, idx (act.id)}
						{const isCurrent = $derived(idx === activeAct)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => triggerPrismSplit(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {act.code.split('·')[1]?.trim()}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>ACT</dt><dd>{currentAct.title}</dd></div>
					<div><dt>SPECTRUM</dt><dd>{currentAct.spectrum}</dd></div>
					<div><dt>APERTURE</dt><dd>{splitPct}%</dd></div>
					<div><dt>CODE</dt><dd>{currentAct.code}</dd></div>
				</dl>
			</div>

			<div class="prism-vessel">
				<canvas class={['prism-canvas', { ready: webglReady }]} data-prism-canvas aria-hidden="true"></canvas>
				{#if !webglReady}
					<div class="prism-fallback" aria-label="Prismatic split curtain preview">
						<span>{currentAct.title}</span>
					</div>
				{/if}
				<div class="vessel-card">
					<span class="vc-code">{currentAct.code}</span>
					<h2>{currentAct.title}</h2>
					<p>{currentAct.notes}</p>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.dichro-root {
		--bg: oklch(11.5% 0.025 255);
		--panel: oklch(16.5% 0.03 255);
		--ink: oklch(96% 0.01 250);
		--ink-muted: oklch(76% 0.022 250);
		--prism: oklch(80% 0.14 210);
		--rule: oklch(95% 0.015 250 / 0.17);
		--font-display: 'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.dichro-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(11.5% 0.025 255 / 0.9);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.prism-dot {
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		background: conic-gradient(from 40deg, oklch(80% 0.15 205), oklch(80% 0.16 290), oklch(84% 0.14 35), oklch(80% 0.15 205));
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.05rem;
		line-height: 1;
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

	.chip.prism {
		border-color: var(--prism);
		color: var(--prism);
	}

	.dichro-main {
		padding: 1.5rem 1rem 3rem;
	}

	.dichro-grid {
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
		color: var(--prism);
	}

	.dichro-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.dichro-h1 em {
		font-style: normal;
		background: linear-gradient(100deg, oklch(85% 0.14 205), oklch(83% 0.16 295), oklch(85% 0.13 35));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.dichro-lead {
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
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--prism);
		border-color: var(--prism);
		color: oklch(11.5% 0.025 255);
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

	.prism-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: var(--panel);
		overflow: hidden;
	}

	.prism-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.prism-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-display);
	}

	.vessel-card {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		padding: 0.9rem 1rem;
		background: oklch(11.5% 0.025 255 / 0.84);
		border: 1px solid var(--rule);
	}

	.vc-code {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--prism);
	}

	.vessel-card h2 {
		margin: 0.2rem 0 0.3rem;
		font-family: var(--font-display);
		font-size: 1.4rem;
	}

	.vessel-card p {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.dichro-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.dichro-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.dichro-bar {
			padding: 0 2.5rem;
		}

		.dichro-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.dichro-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.prism-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.prism-canvas {
			display: none;
		}
	}
</style>
