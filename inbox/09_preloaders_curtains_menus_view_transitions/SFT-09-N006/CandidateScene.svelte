<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface SignalNode {
		id: string;
		code: string;
		title: string;
		band: string;
		sync: string;
		notes: string;
	}

	const NODES: SignalNode[] = [
		{ id: 'bs-01', code: 'BS-01 · CARRIER', title: 'Brutalist Telemetry Feed', band: '4.82 GHz', sync: 'LOCKED', notes: 'Triggering a feed switch injects scanline phase-shift slices and RGB horizontal chromatic shear across the OGL shader.' },
		{ id: 'bs-02', code: 'BS-02 · PULSE', title: 'Concrete Relay Deck', band: '6.14 GHz', sync: 'CALIBRATED', notes: 'Analog brass-oscillator interference decays exponentially back into razor-sharp structural typography.' },
		{ id: 'bs-03', code: 'BS-03 · ARCHIVE', title: 'Substation Signal IV', band: '2.95 GHz', sync: 'VERIFIED', notes: 'Procedural block-glitch harmonics settle cleanly with zero frame tear across all viewport sizes.' }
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
		uniform float uGlitch;
		uniform float uSeed;

		float hash(float n) {
			return fract(sin(n) * 43758.5453);
		}

		void main() {
			vec2 uv = vUv;
			float band = floor(uv.y * 22.0);
			float rnd = hash(band + floor(uTime * 10.0) * 0.13 + uSeed);
			float shift = (rnd - 0.5) * 0.22 * uGlitch * step(0.45, rnd);

			vec2 pR = vec2(uv.x + shift + uGlitch * 0.025, uv.y);
			vec2 pG = vec2(uv.x + shift, uv.y);
			vec2 pB = vec2(uv.x + shift - uGlitch * 0.025, uv.y);

			float patR = smoothstep(0.15, 0.85, sin(pR.x * 16.0 + uSeed * 3.0) * cos(pR.y * 12.0 - uTime));
			float patG = smoothstep(0.15, 0.85, sin(pG.x * 16.0 + uSeed * 3.0) * cos(pG.y * 12.0 - uTime));
			float patB = smoothstep(0.15, 0.85, sin(pB.x * 16.0 + uSeed * 3.0) * cos(pB.y * 12.0 - uTime));

			vec3 base = vec3(0.11, 0.105, 0.095);
			vec3 brass = vec3(0.76, 0.62, 0.36);
			vec3 col = base + vec3(patR, patG, patB) * brass * 0.42;

			float scan = sin(uv.y * 180.0) * 0.035;
			col += scan + step(0.92, rnd) * uGlitch * vec3(0.85, 0.72, 0.44) * 0.35;
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeNode = $state(0);
	let glitchAmp = $state(0.35);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	const glitchProxy = { g: 0.35 };

	const currentNode = $derived(NODES[activeNode] ?? NODES[0]);

	function triggerGlitch(idx: number) {
		if (reducedMotion) {
			activeNode = idx;
			return;
		}
		gsap.killTweensOf(glitchProxy);
		const tl = gsap.timeline();
		tl.to(glitchProxy, {
			g: 1.0,
			duration: 0.24,
			ease: 'power3.in',
			onUpdate: () => {
				glitchAmp = Number(glitchProxy.g.toFixed(2));
			},
			onComplete: () => {
				activeNode = idx;
			}
		}).to(glitchProxy, {
			g: 0.14,
			duration: 0.55,
			ease: 'power3.out',
			onUpdate: () => {
				glitchAmp = Number(glitchProxy.g.toFixed(2));
			}
		});
	}

	const attachGlitchRig: Attachment<HTMLElement> = (node) => {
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
		const canvas = node.querySelector<HTMLCanvasElement>('[data-glitch-canvas]');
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
						uGlitch: { value: glitchProxy.g },
						uSeed: { value: 1 }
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
			gsap.to(glitchProxy, {
				g: 0.72,
				duration: 2.1,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					glitchAmp = Number(glitchProxy.g.toFixed(2));
				}
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uGlitch.value = glitchProxy.g;
				program.uniforms.uSeed.value = activeNode + 1;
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

<div class="beton-root" {@attach attachGlitchRig}>
	<header class="beton-bar">
		<div class="brand">
			<span class="brass-bar" aria-hidden="true"></span>
			<div>
				<span class="brand-name">BETON SIGNAL</span>
				<span class="brand-sub">BROADCAST TELEMETRY · ZÜRICH</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">GLITCH {Math.round(glitchAmp * 100)}%</span>
			<span class="chip brass">{currentNode.band}</span>
		</div>
	</header>

	<main class="beton-main">
		<div class="beton-grid">
			<div class="copy-col">
				<span class="kicker">CARRIER INTERFERENCE · OGL GLITCH TRANSITION</span>
				<h1 class="beton-h1">
					Brass<br />
					<span class="brass-txt">Signal</span><br />
					Glitch.
				</h1>
				<p class="beton-lead">
					Switch broadcast channels to inject horizontal scanline shear and RGB phase-offset
					interference across a real-time OGL concrete-and-brass signal canvas.
				</p>

				<div class="tabs" role="group" aria-label="Trigger glitch channel switch">
					{#each NODES as n, idx (n.id)}
						{const isCurrent = $derived(idx === activeNode)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => triggerGlitch(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {n.band}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>CHANNEL</dt><dd>{currentNode.title}</dd></div>
					<div><dt>BAND</dt><dd>{currentNode.band}</dd></div>
					<div><dt>STATUS</dt><dd>{currentNode.sync}</dd></div>
					<div><dt>CODE</dt><dd>{currentNode.code}</dd></div>
				</dl>
			</div>

			<div class="glitch-vessel">
				<canvas class={['glitch-canvas', { ready: webglReady }]} data-glitch-canvas aria-hidden="true"></canvas>
				{#if !webglReady}
					<div class="glitch-fallback" aria-label="Signal monitor preview">
						<span>{currentNode.title}</span>
					</div>
				{/if}
				<div class="vessel-card">
					<span class="vc-code">{currentNode.code}</span>
					<h2>{currentNode.title}</h2>
					<p>{currentNode.notes}</p>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.beton-root {
		--bg: oklch(17% 0.008 75);
		--panel: oklch(22% 0.01 75);
		--ink: oklch(93% 0.01 84);
		--ink-muted: oklch(72% 0.012 80);
		--brass: oklch(73% 0.115 82);
		--rule: oklch(93% 0.01 84 / 0.16);
		--font-sans: 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.beton-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(17% 0.008 75 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.brass-bar {
		width: 6px;
		height: 24px;
		background: var(--brass);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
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

	.chip.brass {
		border-color: var(--brass);
		color: var(--brass);
	}

	.beton-main {
		padding: 1.5rem 1rem 3rem;
	}

	.beton-grid {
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
		color: var(--brass);
	}

	.beton-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.brass-txt {
		color: var(--brass);
	}

	.beton-lead {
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
		background: var(--brass);
		border-color: var(--brass);
		color: oklch(14% 0.008 75);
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

	.glitch-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid oklch(73% 0.115 82 / 0.35);
		background: var(--panel);
		overflow: hidden;
	}

	.glitch-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.glitch-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
	}

	.vessel-card {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		padding: 0.9rem 1rem;
		background: oklch(15% 0.008 75 / 0.86);
		border: 1px solid var(--rule);
	}

	.vc-code {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--brass);
	}

	.vessel-card h2 {
		margin: 0.2rem 0 0.3rem;
		font-size: 1.35rem;
	}

	.vessel-card p {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.beton-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.beton-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.beton-bar {
			padding: 0 2.5rem;
		}

		.beton-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.beton-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.glitch-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.glitch-canvas {
			display: none;
		}
	}
</style>
