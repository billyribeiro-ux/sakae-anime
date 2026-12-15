<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource/instrument-serif/400-italic.css';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface ReelChapter {
		id: string;
		code: string;
		title: string;
		year: string;
		stock: string;
		tempK: string;
		burnHue: [number, number, number];
		notes: string;
	}

	const CHAPTERS: ReelChapter[] = [
		{ id: 'ac-01', code: 'REEL 01 · NITRATE', title: 'Les Ombres de Minuit', year: '1959', stock: 'Gevaert 35mm', tempK: '2,800 K', burnHue: [1.0, 0.42, 0.12], notes: 'Celluloid gate splice triggers an organic halogen film-burn bloom across exposed silver-halide emulsion.' },
		{ id: 'ac-02', code: 'REEL 02 · TUNGSTEN', title: 'Gare du Nord 04:12', year: '1964', stock: 'Kodak 5222', tempK: '3,200 K', burnHue: [1.0, 0.58, 0.18], notes: 'Amber edge-fog and organic fractal noise dissolve the incoming frame through incandescent overexposure.' },
		{ id: 'ac-03', code: 'REEL 03 · SEPIA', title: 'Le Projectionniste', year: '1971', stock: 'Ilford Pan F', tempK: '2,600 K', burnHue: [0.96, 0.34, 0.08], notes: 'Simulated projector shutter stall flares the gate before snapping cleanly into the restored archival plate.' }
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
		uniform float uBurn;
		uniform vec3 uBurnColor;
		uniform vec2 uResolution;

		float hash(vec2 p) {
			return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
		}

		float noise(vec2 p) {
			vec2 i = floor(p);
			vec2 f = fract(p);
			f = f * f * (3.0 - 2.0 * f);
			return mix(
				mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
				mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
				f.y
			);
		}

		float fbm(vec2 p) {
			float v = 0.0;
			float a = 0.5;
			for (int i = 0; i < 4; i++) {
				v += a * noise(p);
				p *= 2.04;
				a *= 0.5;
			}
			return v;
		}

		void main() {
			vec2 uv = vUv;
			float n = fbm(uv * 4.5 + vec2(uTime * 0.25, -uTime * 0.18));
			float edgeLeak = smoothstep(0.15, 0.95, uv.x + n * 0.45) * 0.35;

			// Base noir silver-gelatin cinema frame
			float vignette = smoothstep(1.15, 0.25, length((uv - 0.5) * vec2(1.3, 1.0)));
			vec3 base = vec3(0.07, 0.068, 0.075) + vec3(0.18, 0.15, 0.12) * vignette * (0.65 + n * 0.45);
			// Subtle vertical film scratch & gate beam
			float beam = smoothstep(0.45, 0.0, abs(uv.x - 0.5 - sin(uTime * 0.4) * 0.12)) * 0.16;
			base += vec3(0.85, 0.72, 0.52) * beam;

			// Film burn transition front
			float burnMask = smoothstep(uBurn - 0.32, uBurn + 0.18, n + uv.x * 0.35);
			float hotRim = smoothstep(0.24, 0.0, abs((n + uv.x * 0.35) - uBurn));
			vec3 flame = mix(uBurnColor, vec3(1.0, 0.94, 0.76), hotRim * 0.85);

			vec3 col = mix(base, flame * 1.15, hotRim * 0.85 + edgeLeak * (0.4 + uBurn * 0.6));
			col = mix(col, base * 1.12 + uBurnColor * 0.18, 1.0 - burnMask);
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeIdx = $state(0);
	let burnProgress = $state(0.38);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	const burnProxy = { value: 0.38 };

	const currentChapter = $derived(CHAPTERS[activeIdx] ?? CHAPTERS[0]);

	function triggerFilmBurn(targetIdx: number) {
		if (reducedMotion) {
			activeIdx = targetIdx;
			burnProgress = 0;
			return;
		}
		gsap.killTweensOf(burnProxy);
		const tl = gsap.timeline();
		tl.to(burnProxy, {
			value: 1.25,
			duration: 0.55,
			ease: 'power2.in',
			onUpdate: () => {
				burnProgress = Number(burnProxy.value.toFixed(2));
			},
			onComplete: () => {
				activeIdx = targetIdx;
			}
		}).to(burnProxy, {
			value: 0.12,
			duration: 0.75,
			ease: 'power3.out',
			onUpdate: () => {
				burnProgress = Number(burnProxy.value.toFixed(2));
			}
		});
	}

	const attachFilmBurn: Attachment<HTMLElement> = (node) => {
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
		const canvas = node.querySelector<HTMLCanvasElement>('[data-burn-canvas]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		let program: Program | null = null;
		let geometry: Triangle | null = null;
		let mesh: Mesh | null = null;
		let ro: ResizeObserver | null = null;
		const res: [number, number] = [1, 1];

		const syncSize = () => {
			if (!renderer || !canvas) return;
			const host = canvas.parentElement ?? canvas;
			const rect = host.getBoundingClientRect();
			const w = Math.max(1, Math.round(rect.width));
			const h = Math.max(1, Math.round(rect.height));
			renderer.setSize(w, h);
			canvas.style.width = '100%';
			canvas.style.height = '100%';
			res[0] = w;
			res[1] = h;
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
						uBurn: { value: burnProxy.value },
						uBurnColor: { value: currentChapter.burnHue },
						uResolution: { value: res }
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
			gsap.to(burnProxy, {
				value: 0.92,
				duration: 2.6,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					burnProgress = Number(burnProxy.value.toFixed(2));
				}
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uBurn.value = burnProxy.value;
				program.uniforms.uBurnColor.value = currentChapter.burnHue;
				program.uniforms.uResolution.value = res;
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

<div class="burn-root" {@attach attachFilmBurn}>
	<header class="burn-bar">
		<div class="brand">
			<span class="gate-mark" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Atelier Cellule</span>
				<span class="brand-sub">OPTICAL PRINTER &amp; TRANSITIONS · PARIS</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">BURN {Math.round(burnProgress * 100)}%</span>
			<span class="chip amber">{currentChapter.tempK}</span>
		</div>
	</header>

	<main class="burn-stage">
		<div class="stage-grid">
			<div class="editorial-col">
				<span class="kicker">OPTICAL PRINTER · OGL FILM-BURN TRANSITION</span>
				<h1 class="burn-h1">
					Halogen<br />
					<em>Film Burn</em><br />
					Splices.
				</h1>
				<p class="burn-lead">
					Switch reels to ignite a procedural FBM halogen film-burn shader—sweeping incandescent
					amber flare and silver-halide emulsion fog across the optical gate.
				</p>

				<div class="reel-controls" role="group" aria-label="Trigger film-burn reel transition">
					{#each CHAPTERS as ch, idx (ch.id)}
						{const isCurrent = $derived(idx === activeIdx)}
						<button
							type="button"
							class={['reel-btn', { active: isCurrent }]}
							onclick={() => triggerFilmBurn(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {ch.year}
						</button>
					{/each}
				</div>

				<dl class="meta-grid">
					<div><dt>REEL</dt><dd>{currentChapter.title}</dd></div>
					<div><dt>STOCK</dt><dd>{currentChapter.stock}</dd></div>
					<div><dt>KELVIN</dt><dd>{currentChapter.tempK}</dd></div>
					<div><dt>CODE</dt><dd>{currentChapter.code}</dd></div>
				</dl>
			</div>

			<div class="projector-frame">
				<div class="canvas-shell">
					<canvas class={['burn-canvas', { ready: webglReady }]} data-burn-canvas aria-hidden="true"></canvas>
					{#if !webglReady}
						<div class="burn-fallback" aria-label="Archival film frame preview">
							<span>{currentChapter.title}</span>
						</div>
					{/if}
					<div class="frame-overlay">
						<span class="ov-code">{currentChapter.code}</span>
						<h2 class="ov-title">{currentChapter.title}</h2>
						<p class="ov-notes">{currentChapter.notes}</p>
					</div>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.burn-root {
		--bg: oklch(9.5% 0.008 260);
		--panel: oklch(14.5% 0.012 45);
		--ink: oklch(93% 0.015 80);
		--ink-muted: oklch(72% 0.015 70);
		--amber: oklch(73% 0.16 52);
		--rule: oklch(93% 0.015 80 / 0.15);
		--font-serif: 'Instrument Serif', Georgia, serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.burn-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(9.5% 0.008 260 / 0.9);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.gate-mark {
		width: 1.4rem;
		height: 1.4rem;
		border: 1.5px solid var(--amber);
		background: radial-gradient(circle, var(--amber) 24%, transparent 32%);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.25rem;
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

	.chip.amber {
		border-color: var(--amber);
		color: var(--amber);
	}

	.burn-stage {
		padding: 1.5rem 1rem 3rem;
	}

	.stage-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.editorial-col {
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
		color: var(--amber);
	}

	.burn-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.8rem, 6.8vw, 5.4rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.burn-h1 em {
		font-style: italic;
		color: var(--amber);
	}

	.burn-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.reel-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.reel-btn {
		min-height: 44px;
		padding: 0.6rem 1rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.reel-btn.active {
		background: var(--amber);
		border-color: var(--amber);
		color: oklch(11% 0.01 260);
		font-weight: 700;
	}

	.meta-grid {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.meta-grid dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.meta-grid dd {
		margin: 0;
		font-size: 0.85rem;
	}

	.projector-frame {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.canvas-shell {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		overflow: hidden;
		background: oklch(11% 0.015 45);
	}

	.burn-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.burn-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-serif);
		font-size: 1.8rem;
	}

	.frame-overlay {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		padding: 0.9rem 1rem;
		background: oklch(10% 0.01 260 / 0.78);
		border: 1px solid oklch(93% 0.015 80 / 0.2);
	}

	.ov-code {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--amber);
	}

	.ov-title {
		margin: 0.2rem 0 0.35rem;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: 1.55rem;
	}

	.ov-notes {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.burn-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.burn-stage {
			padding: 2rem 1.75rem 3.5rem;
		}

		.meta-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.burn-bar {
			padding: 0 2.5rem;
		}

		.burn-stage {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.stage-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.canvas-shell {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.burn-canvas {
			display: none;
		}
	}
</style>
