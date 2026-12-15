<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { Renderer, Program, Mesh, Triangle } from 'ogl';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface GratingMode {
		readonly id: string;
		readonly code: string;
		readonly pitch: string;
		readonly blazeNm: string;
		readonly order: string;
		readonly efficiency: string;
		readonly freq: number;
		readonly shift: number;
	}

	const GRATINGS: readonly GratingMode[] = [
		{
			id: 'df-600',
			code: 'DF-600L',
			pitch: '600 lines/mm',
			blazeNm: '500 nm',
			order: 'm = +1',
			efficiency: '84.2%',
			freq: 6.5,
			shift: 0.2
		},
		{
			id: 'df-1200',
			code: 'DF-1200L',
			pitch: '1,200 lines/mm',
			blazeNm: '420 nm',
			order: 'm = +2',
			efficiency: '79.6%',
			freq: 10.5,
			shift: 1.4
		},
		{
			id: 'df-1800',
			code: 'DF-1800L',
			pitch: '1,800 lines/mm',
			blazeNm: '360 nm',
			order: 'm = +3',
			efficiency: '74.8%',
			freq: 14.5,
			shift: 2.7
		},
		{
			id: 'df-2400',
			code: 'DF-2400L',
			pitch: '2,400 lines/mm',
			blazeNm: '280 nm',
			order: 'm = +1',
			efficiency: '81.4%',
			freq: 18.2,
			shift: 3.9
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
		uniform float uFreq;
		uniform float uShift;

		vec3 spectral(float t) {
			vec3 a = vec3(0.42, 0.44, 0.50);
			vec3 b = vec3(0.45, 0.42, 0.48);
			vec3 c = vec3(1.0, 1.0, 1.0);
			vec3 d = vec3(0.05, 0.32, 0.64);
			return a + b * cos(6.28318 * (c * t + d));
		}

		void main() {
			vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
			vec2 p = (uPointer - 0.5) * 0.7;
			float r = length(uv - p * 0.35);
			float angle = atan(uv.y - p.y * 0.35, uv.x - p.x * 0.35);

			float wave = sin(uv.x * uFreq + sin(uv.y * 4.5 + uTime * 0.8) * 1.4 - uTime * 0.65);
			float interference = cos(r * (uFreq * 1.15) - uTime * 0.9 + cos(angle * 3.0) * 0.6);
			float phase = 0.25 * wave + 0.35 * interference + uv.x * 0.42 + uShift * 0.15;

			vec3 irid = spectral(phase);
			float highlight = pow(max(0.0, 0.5 + 0.5 * wave * interference), 2.4);

			vec3 base = vec3(0.055, 0.058, 0.085);
			vec3 col = mix(base, irid, 0.42 + highlight * 0.55);
			col += vec3(0.95, 0.97, 1.0) * pow(highlight, 4.0) * 0.5;

			float vig = smoothstep(1.35, 0.22, length(uv));
			col *= mix(0.38, 1.0, vig);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let selectedId = $state<string>(GRATINGS[0].id);
	let pointerX = 0.58;
	let pointerY = 0.46;

	const activeGrating = $derived(GRATINGS.find((g) => g.id === selectedId) ?? GRATINGS[0]);

	const shaderState = { freq: GRATINGS[0].freq, shift: GRATINGS[0].shift };
	let renderNow: (() => void) | null = null;

	onMount(() => {
		const target = activeGrating;
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const tween = gsap.to(shaderState, {
			freq: target.freq,
			shift: target.shift,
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

	const prismCanvasAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let renderer: Renderer | null = null;
		let rafId: number | null = null;
		let destroyed = false;
		const host = canvas.parentElement;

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
					uTime: { value: 1.8 },
					uResolution: { value: [1200, 800] },
					uPointer: { value: [pointerX, pointerY] },
					uFreq: { value: shaderState.freq },
					uShift: { value: shaderState.shift }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const syncAndRender = () => {
				if (destroyed || !renderer) return;
				program.uniforms.uPointer.value = [pointerX, pointerY];
				program.uniforms.uFreq.value = shaderState.freq;
				program.uniforms.uShift.value = shaderState.shift;
				renderer.render({ scene: mesh });
			};
			renderNow = syncAndRender;

			const resize = () => {
				if (!renderer || !host) return;
				const rect = host.getBoundingClientRect();
				renderer.setSize(Math.max(1, Math.floor(rect.width)), Math.max(1, Math.floor(rect.height)));
				program.uniforms.uResolution.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
				syncAndRender();
			};

			const ro = new ResizeObserver(resize);
			if (host) ro.observe(host);
			resize();

			const t0 = performance.now();
			const tick = (now: number) => {
				if (destroyed || !renderer) return;
				program.uniforms.uTime.value = 1.8 + (now - t0) * 0.001;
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
				gsap.from('.df-hud', {
					x: -14,
					opacity: 0,
					duration: 0.6,
					stagger: 0.07,
					ease: 'power3.out'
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

<main class="photonics-shell" {@attach shellAttachment}>
	<div class="canvas-stage" aria-hidden="true">
		<canvas class="gl-canvas" {@attach prismCanvasAttachment}></canvas>
		<div class="left-scrim"></div>
	</div>

	<div class="bench-layout">
		<header class="top-telemetry df-hud">
			<div class="rail-brand">
				<span class="prism-sq" aria-hidden="true"></span>
				<div>
					<p class="brand-name">DIFFRAKTA PHOTONICS</p>
					<p class="brand-sub">OPTICAL INTERFEROMETRY · GRATING LAB 03</p>
				</div>
			</div>

			<div class="top-tags">
				<span class="pill">{activeGrating.code} · {activeGrating.pitch}</span>
				<span class="pill">BLAZE {activeGrating.blazeNm} · {activeGrating.order}</span>
				<span class="pill">EFF {activeGrating.efficiency} · d sin θ = mλ</span>
			</div>
		</header>

		<div class="lower-deck">
			<section class="hero-caption df-hud" aria-labelledby="diffrakta-heading">
				<p class="kicker">THIN-FILM INTERFERENCE · RULED ECHELLE DISPERSION</p>
				<h1 id="diffrakta-heading" class="hero-title">Spectral Diffraction at {activeGrating.pitch}</h1>
				<p class="hero-copy">
					Holographically etched quartz gratings calibrated for zero-ghost ultraviolet and visible
					spectrometry across astrophysical and cleanroom laser benches.
				</p>
			</section>

			<aside class="grating-deck df-hud" aria-label="Diffraction grating selector">
				<div class="grating-stack" role="tablist" aria-label="Select diffraction grating pitch">
					{#each GRATINGS as item (item.id)}
						{const isSelected = $derived(item.id === selectedId)}
						<button
							type="button"
							role="tab"
							class="g-btn"
							class:is-active={isSelected}
							aria-selected={isSelected}
							onclick={() => {
								selectedId = item.id;
							}}
						>
							<span class="gb-top">
								<span class="gb-code">{item.code}</span>
								<span class="gb-eff">{item.efficiency}</span>
							</span>
							<strong class="gb-pitch">{item.pitch}</strong>
							<span class="gb-blaze">Blaze {item.blazeNm} · {item.order}</span>
						</button>
					{/each}
				</div>
			</aside>
		</div>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.015 268);
		color: oklch(0.97 0.008 240);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.photonics-shell {
		--bg: oklch(0.1 0.015 268);
		--glass: oklch(0.11 0.018 268 / 0.86);
		--ink: oklch(0.97 0.008 240);
		--muted: oklch(0.8 0.016 250);
		--cyan: oklch(0.84 0.14 205);
		--border: oklch(0.92 0.03 250 / 0.22);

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

	.left-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			90deg,
			oklch(0.08 0.015 268 / 0.84) 0%,
			oklch(0.08 0.015 268 / 0.28) 48%,
			oklch(0.08 0.015 268 / 0.18) 100%
		);
		pointer-events: none;
	}

	.bench-layout {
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
		gap: 1.25rem;
	}

	.top-telemetry {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.9rem 1.15rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.rail-brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.lower-deck {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.15rem;
		align-items: end;
	}

	.grating-deck {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.95rem;
	}

	.prism-sq {
		width: 14px;
		height: 28px;
		background: linear-gradient(180deg, oklch(0.84 0.14 205), oklch(0.74 0.18 305), oklch(0.84 0.16 80));
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-family: 'Syne Variable', sans-serif;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.12em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		color: var(--muted);
	}

	.grating-stack {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.55rem;
	}

	.g-btn {
		width: 100%;
		min-height: 66px;
		text-align: left;
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: oklch(0.1 0.015 268 / 0.75);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		cursor: pointer;
	}

	.g-btn.is-active {
		border-color: var(--cyan);
		border-left-color: var(--cyan);
		background: oklch(0.18 0.028 258 / 0.88);
	}

	.gb-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--cyan);
	}

	.gb-pitch {
		font-family: 'Syne Variable', sans-serif;
		font-size: 1rem;
		font-weight: 700;
	}

	.gb-blaze {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	:global(.rail-metrics) {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	:global(.rail-metrics div) {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	:global(.rail-metrics dt) {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	:global(.rail-metrics dd) {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	:global(.field-overlay) {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
		min-height: 440px;
	}

	.top-tags {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.5rem;
	}

	.pill {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.35rem 0.65rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--cyan);
	}

	.hero-caption {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.25rem 1.4rem;
		max-width: 620px;
		align-self: flex-end;
	}

	.kicker {
		margin: 0 0 0.4rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--cyan);
	}

	.hero-title {
		margin: 0 0 0.55rem;
		font-family: 'Syne Variable', sans-serif;
		font-size: clamp(1.85rem, 3.6vw, 3.05rem);
		font-weight: 700;
		line-height: 1.02;
	}

	.hero-copy {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.grating-stack {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.bench-layout {
			padding: 1.75rem 2.25rem;
		}

		.lower-deck {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		}
	}
</style>
