<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface GlassScene {
		id: string;
		code: string;
		title: string;
		ior: string;
		tint: [number, number, number];
		notes: string;
	}

	const SCENES: GlassScene[] = [
		{ id: 'ra-01', code: 'RA-01 · FLINT', title: 'Dichroic Ribbon Wipe', ior: '1.62 IOR', tint: [0.35, 0.78, 0.96], notes: 'A refractive liquid-glass wave sweeps across the viewport with RGB chromatic split and Fresnel edge highlights.' },
		{ id: 'ra-02', code: 'RA-02 · CROWN', title: 'Iridescent Veil Cut', ior: '1.52 IOR', tint: [0.74, 0.48, 0.98], notes: 'Normal-mapped optical ripples distort the outgoing frame before settling into high-clarity borosilicate transparency.' },
		{ id: 'ra-03', code: 'RA-03 · QUARTZ', title: 'Chromatic Lens Sweep', ior: '1.55 IOR', tint: [0.95, 0.62, 0.44], notes: 'GSAP uniform tweening couples pointer velocity with the refractive glass transition front.' }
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
		uniform float uWipe;
		uniform vec3 uTint;

		void main() {
			vec2 uv = vUv;
			float wave = sin(uv.y * 12.0 + uTime * 2.2) * 0.045;
			float front = uv.x + wave;
			float edge = exp(-pow((front - uWipe) * 11.0, 2.0));

			// RGB chromatic dispersion along the liquid glass crest
			vec3 prism = vec3(
				exp(-pow((front - (uWipe - 0.03)) * 13.0, 2.0)),
				edge,
				exp(-pow((front - (uWipe + 0.03)) * 13.0, 2.0))
			);

			float caustic = smoothstep(0.4, 0.95, sin((uv.x + edge * 0.12) * 18.0 + uTime) * cos((uv.y - edge * 0.08) * 14.0 - uTime * 0.8));
			vec3 bg = mix(vec3(0.06, 0.08, 0.15), uTint * 0.34, smoothstep(uWipe - 0.15, uWipe + 0.15, front));
			vec3 col = bg + prism * 0.78 + uTint * caustic * 0.24;
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeScene = $state(0);
	let wipePct = $state(48);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	const wipeProxy = { w: 0.48 };

	const currentScene = $derived(SCENES[activeScene] ?? SCENES[0]);

	function triggerGlassWipe(idx: number) {
		if (reducedMotion) {
			activeScene = idx;
			return;
		}
		gsap.killTweensOf(wipeProxy);
		const tl = gsap.timeline();
		tl.fromTo(
			wipeProxy,
			{ w: -0.15 },
			{
				w: 0.52,
				duration: 0.42,
				ease: 'power2.in',
				onUpdate: () => {
					wipePct = Math.max(0, Math.min(100, Math.round(wipeProxy.w * 100)));
				},
				onComplete: () => {
					activeScene = idx;
				}
			}
		).to(wipeProxy, {
			w: 1.15,
			duration: 0.56,
			ease: 'power3.out',
			onUpdate: () => {
				wipePct = Math.max(0, Math.min(100, Math.round(wipeProxy.w * 100)));
			}
		});
	}

	const attachGlassWipe: Attachment<HTMLElement> = (node) => {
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
		const canvas = node.querySelector<HTMLCanvasElement>('[data-glass-canvas]');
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
						uWipe: { value: wipeProxy.w },
						uTint: { value: currentScene.tint }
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
			gsap.to(wipeProxy, {
				w: 0.84,
				duration: 2.6,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					wipePct = Math.round(wipeProxy.w * 100);
				}
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uWipe.value = wipeProxy.w;
				program.uniforms.uTint.value = currentScene.tint;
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

<div class="refract-root" {@attach attachGlassWipe}>
	<header class="refract-bar">
		<div class="brand">
			<span class="prism-dot" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Refracta Atelier</span>
				<span class="brand-sub">LIQUID GLASS TRANSITIONS · MILAN</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">CREST {wipePct}%</span>
			<span class="chip prism">{currentScene.ior}</span>
		</div>
	</header>

	<main class="refract-main">
		<div class="refract-grid">
			<div class="copy-col">
				<span class="kicker">IOR DISPERSION · OGL LIQUID-GLASS WIPE</span>
				<h1 class="refract-h1">
					Refractive<br />
					<em>Glass Wipe</em><br />
					Curtains.
				</h1>
				<p class="refract-lead">
					Switch optical glass profiles to sweep a chromatic liquid-glass crest across the OGL
					stage—splitting red, green, and blue caustics along a sinusoidal wave front.
				</p>

				<div class="tabs" role="group" aria-label="Trigger refractive glass wipe">
					{#each SCENES as sc, idx (sc.id)}
						{const isCurrent = $derived(idx === activeScene)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => triggerGlassWipe(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {sc.ior}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>PROFILE</dt><dd>{currentScene.title}</dd></div>
					<div><dt>INDEX</dt><dd>{currentScene.ior}</dd></div>
					<div><dt>CREST</dt><dd>{wipePct}%</dd></div>
					<div><dt>CODE</dt><dd>{currentScene.code}</dd></div>
				</dl>
			</div>

			<div class="glass-vessel">
				<canvas class={['glass-canvas', { ready: webglReady }]} data-glass-canvas aria-hidden="true"></canvas>
				{#if !webglReady}
					<div class="glass-fallback" aria-label="Liquid glass wipe preview">
						<span>{currentScene.title}</span>
					</div>
				{/if}
				<div class="vessel-card">
					<span class="vc-code">{currentScene.code}</span>
					<h2>{currentScene.title}</h2>
					<p>{currentScene.notes}</p>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.refract-root {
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

	.refract-bar {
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

	.refract-main {
		padding: 1.5rem 1rem 3rem;
	}

	.refract-grid {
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

	.refract-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.refract-h1 em {
		font-style: normal;
		background: linear-gradient(100deg, oklch(85% 0.14 205), oklch(83% 0.16 295), oklch(85% 0.13 35));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.refract-lead {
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

	.glass-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: var(--panel);
		overflow: hidden;
	}

	.glass-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.glass-fallback {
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
		.refract-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.refract-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.refract-bar {
			padding: 0 2.5rem;
		}

		.refract-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.refract-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.glass-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.glass-canvas {
			display: none;
		}
	}
</style>
