<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/jetbrains-mono';
	import { Renderer, Program, Mesh, Triangle } from 'ogl';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface ReactorBatch {
		readonly id: string;
		readonly code: string;
		readonly strain: string;
		readonly densityGl: string;
		readonly phVal: string;
		readonly o2Yield: string;
		readonly parLux: string;
		readonly flowBias: number;
	}

	const BATCHES: readonly ReactorBatch[] = [
		{
			id: 'af-01',
			code: 'BIO-04',
			strain: 'Arthrospira platensis',
			densityGl: '2.84 g/L',
			phVal: '9.4 pH',
			o2Yield: '14.2 L/h',
			parLux: '320 µmol',
			flowBias: 0.25
		},
		{
			id: 'af-02',
			code: 'BIO-07',
			strain: 'Chlorella vulgaris',
			densityGl: '3.42 g/L',
			phVal: '7.1 pH',
			o2Yield: '18.6 L/h',
			parLux: '410 µmol',
			flowBias: 0.62
		},
		{
			id: 'af-03',
			code: 'BIO-11',
			strain: 'Nannochloropsis oculata',
			densityGl: '2.18 g/L',
			phVal: '8.2 pH',
			o2Yield: '11.9 L/h',
			parLux: '280 µmol',
			flowBias: 0.9
		},
		{
			id: 'af-04',
			code: 'BIO-15',
			strain: 'Haematococcus pluvialis',
			densityGl: '1.96 g/L',
			phVal: '7.4 pH',
			o2Yield: '10.4 L/h',
			parLux: '480 µmol',
			flowBias: 0.44
		}
	];

	const VERT = /* glsl */ `
		attribute vec2 uv;
		attribute vec2 position;
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = vec4(position, 0.0, 1.0);
		}
	`;

	const FRAG = /* glsl */ `
		precision highp float;
		varying vec2 vUv;
		uniform float uTime;
		uniform vec2 uResolution;
		uniform vec2 uPointer;
		uniform float uBias;

		void main() {
			vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
			vec2 p = (uPointer - 0.5) * 0.45;
			float t = uTime * 0.55;

			float w1 = sin(uv.x * 4.2 + t + sin(uv.y * 3.1 - t * 0.7));
			float w2 = cos(uv.y * 5.0 - t * 0.8 + cos(uv.x * 3.6 + p.x * 3.0));
			float field = 0.5 + 0.25 * w1 + 0.25 * w2;
			float bubble = smoothstep(0.06, 0.0, abs(length(uv - p * 0.3) - (0.28 + 0.05 * sin(t))));

			vec3 deep = vec3(0.03, 0.095, 0.085);
			vec3 mid = mix(vec3(0.08, 0.34, 0.28), vec3(0.16, 0.42, 0.24), uBias);
			vec3 bright = mix(vec3(0.45, 0.78, 0.56), vec3(0.66, 0.82, 0.44), uBias);

			vec3 col = mix(deep, mid, smoothstep(0.15, 0.72, field));
			col = mix(col, bright, pow(smoothstep(0.55, 0.98, field), 2.0) * 0.75);
			col += vec3(0.75, 0.95, 0.8) * bubble * 0.28;

			float vig = smoothstep(1.35, 0.2, length(uv));
			col *= mix(0.45, 1.0, vig);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let selectedId = $state<string>(BATCHES[0].id);
	let pointerX = 0.5;
	let pointerY = 0.5;

	const activeBatch = $derived(BATCHES.find((b) => b.id === selectedId) ?? BATCHES[0]);

	const shaderState = { bias: BATCHES[0].flowBias };
	let renderNow: (() => void) | null = null;

	onMount(() => {
		const target = activeBatch;
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const tween = gsap.to(shaderState, {
			bias: target.flowBias,
			duration: reduced ? 0 : 0.65,
			ease: 'power2.out',
			onUpdate: () => {
				renderNow?.();
			}
		});
		if (reduced) renderNow?.();
		return () => {
			tween.kill();
		};
	});

	const reactorCanvasAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const host = canvas.parentElement;
		let renderer: Renderer | null = null;
		let rafId: number | null = null;
		let destroyed = false;

		try {
			renderer = new Renderer({
				canvas,
				dpr: Math.min(window.devicePixelRatio || 1, 2),
				alpha: false,
				antialias: true
			});
			const gl = renderer.gl;
			const geometry = new Triangle(gl);
			const program = new Program(gl, {
				vertex: VERT,
				fragment: FRAG,
				uniforms: {
					uTime: { value: 1.2 },
					uResolution: { value: [1200, 800] },
					uPointer: { value: [pointerX, pointerY] },
					uBias: { value: shaderState.bias }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const syncAndRender = () => {
				if (destroyed || !renderer) return;
				program.uniforms.uPointer.value = [pointerX, pointerY];
				program.uniforms.uBias.value = shaderState.bias;
				renderer.render({ scene: mesh });
			};
			renderNow = syncAndRender;

			const resize = () => {
				if (!renderer || !host) return;
				const r = host.getBoundingClientRect();
				renderer.setSize(Math.max(1, Math.floor(r.width)), Math.max(1, Math.floor(r.height)));
				program.uniforms.uResolution.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
				syncAndRender();
			};

			const ro = new ResizeObserver(resize);
			if (host) ro.observe(host);
			resize();

			const t0 = performance.now();
			const tick = (now: number) => {
				if (destroyed || !renderer) return;
				program.uniforms.uTime.value = 1.2 + (now - t0) * 0.001;
				syncAndRender();
				rafId = requestAnimationFrame(tick);
			};

			if (!isReduced) {
				rafId = requestAnimationFrame(tick);
			} else {
				syncAndRender();
			}

			return () => {
				destroyed = true;
				renderNow = null;
				if (rafId !== null) cancelAnimationFrame(rafId);
				ro.disconnect();
				gl.getExtension('WEBGL_lose_context')?.loseContext();
			};
		} catch {
			return () => {};
		}
	};

	const shellAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const onMove = (ev: PointerEvent) => {
			if (ev.pointerType !== 'mouse' || isReduced) return;
			const r = node.getBoundingClientRect();
			if (r.width > 0 && r.height > 0) {
				pointerX = (ev.clientX - r.left) / r.width;
				pointerY = 1.0 - (ev.clientY - r.top) / r.height;
			}
		};
		node.addEventListener('pointermove', onMove, { passive: true });

		let ctx: gsap.Context | null = null;
		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.af-hud', {
					y: 16,
					opacity: 0,
					duration: 0.6,
					stagger: 0.07,
					ease: 'power2.out'
				});
			}, node);
		}

		return () => {
			node.removeEventListener('pointermove', onMove);
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="algae-shell" {@attach shellAttachment}>
	<div class="canvas-stage" aria-hidden="true">
		<canvas class="gl-canvas" {@attach reactorCanvasAttachment}></canvas>
		<div class="canopy-scrim"></div>
	</div>

	<div class="canopy-hud">
		<header class="top-bar af-hud">
			<div class="brand-card">
				<p class="brand-name">ALGAEFLOW BERGEN</p>
				<p class="brand-sub">PHOTOTROPHIC BIOREACTOR CANOPY · CARBON CAPTURE BAY 02</p>
			</div>

			<div class="par-card">
				<span class="par-k">PAR IRRADIANCE</span>
				<strong class="par-v">{activeBatch.parLux}/m²s · O₂ {activeBatch.o2Yield}</strong>
			</div>
		</header>

		<footer class="bottom-panel af-hud" aria-labelledby="algae-heading">
			<div class="hero-strip">
				<div>
					<p class="kicker">ACTIVE CULTURE COLUMN · {activeBatch.code}</p>
					<h1 id="algae-heading" class="strain-title"><em>{activeBatch.strain}</em></h1>
				</div>
				<dl class="live-kpis">
					<div>
						<dt>BIOMASS</dt>
						<dd>{activeBatch.densityGl}</dd>
					</div>
					<div>
						<dt>ACIDITY</dt>
						<dd>{activeBatch.phVal}</dd>
					</div>
					<div>
						<dt>O₂ FLUX</dt>
						<dd>{activeBatch.o2Yield}</dd>
					</div>
				</dl>
			</div>

			<div class="column-grid" role="tablist" aria-label="Select photobioreactor culture column">
				{#each BATCHES as batch (batch.id)}
					{const isSelected = $derived(batch.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="col-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = batch.id;
						}}
					>
						<span class="cb-code">{batch.code} · {batch.phVal}</span>
						<strong class="cb-strain"><em>{batch.strain}</em></strong>
						<span class="cb-meta">{batch.densityGl} · {batch.o2Yield}</span>
					</button>
				{/each}
			</div>
		</footer>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.12 0.022 162);
		color: oklch(0.95 0.015 135);
		font-family: 'Fraunces Variable', Georgia, serif;
		-webkit-font-smoothing: antialiased;
	}

	.algae-shell {
		--bg: oklch(0.12 0.022 162);
		--glass: oklch(0.12 0.024 162 / 0.86);
		--ink: oklch(0.95 0.015 135);
		--muted: oklch(0.79 0.024 140);
		--chl: oklch(0.8 0.095 148);
		--border: oklch(0.82 0.06 148 / 0.24);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
	}

	.canvas-stage {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.canopy-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			oklch(0.09 0.02 162 / 0.68) 0%,
			transparent 34%,
			transparent 55%,
			oklch(0.09 0.02 162 / 0.9) 100%
		);
		pointer-events: none;
	}

	.canopy-hud {
		position: relative;
		z-index: 1;
		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.top-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
	}

	.brand-card,
	.par-card {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
	}

	.brand-name {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 600;
		letter-spacing: 0.14em;
	}

	.brand-sub,
	.par-k {
		margin: 0.15rem 0 0;
		display: block;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.par-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		color: var(--chl);
	}

	.bottom-panel {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.2rem 1.35rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.hero-strip {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--border);
	}

	.kicker {
		margin: 0 0 0.3rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--chl);
	}

	.strain-title {
		margin: 0;
		font-size: clamp(1.8rem, 3.4vw, 2.9rem);
		font-weight: 400;
		line-height: 1.05;
	}

	.live-kpis {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
	}

	.live-kpis dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.live-kpis dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--chl);
	}

	.column-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.6rem;
	}

	.col-btn {
		text-align: left;
		min-height: 70px;
		padding: 0.75rem 0.95rem;
		border: 1px solid var(--border);
		border-top: 2px solid transparent;
		background: oklch(0.11 0.02 162 / 0.75);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		cursor: pointer;
	}

	.col-btn.is-active {
		border-color: var(--chl);
		border-top-color: var(--chl);
		background: oklch(0.2 0.036 156 / 0.88);
	}

	.cb-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--chl);
	}

	.cb-strain {
		font-size: 0.98rem;
		font-weight: 500;
	}

	.cb-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.column-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.canopy-hud {
			padding: 1.75rem 2.25rem;
		}

		.column-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
