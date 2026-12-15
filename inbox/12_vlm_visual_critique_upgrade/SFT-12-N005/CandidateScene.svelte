<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { Renderer, Program, Mesh, Triangle } from 'ogl';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface LensProfile {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly focal: string;
		readonly tStop: string;
		readonly squeeze: string;
		readonly mtf50: string;
		readonly elements: string;
		readonly dispersion: number;
		readonly flowSpeed: number;
		readonly ringRadius: number;
		readonly hueShift: number;
	}

	const LENSES: readonly LensProfile[] = [
		{
			id: 'sp-40',
			code: 'SP-40A',
			name: 'Speculum 40mm Anamorphic',
			focal: '40mm',
			tStop: 'T1.8',
			squeeze: '2.0×',
			mtf50: '118 lp/mm',
			elements: '14 Elements / 11 Groups',
			dispersion: 0.28,
			flowSpeed: 0.72,
			ringRadius: 0.42,
			hueShift: 0.0
		},
		{
			id: 'sp-65',
			code: 'SP-65A',
			name: 'Speculum 65mm Master Prime',
			focal: '65mm',
			tStop: 'T1.5',
			squeeze: '2.0×',
			mtf50: '134 lp/mm',
			elements: '16 Elements / 12 Groups',
			dispersion: 0.54,
			flowSpeed: 1.05,
			ringRadius: 0.32,
			hueShift: 1.85
		},
		{
			id: 'sp-100',
			code: 'SP-100A',
			name: 'Speculum 100mm Tele-Chrome',
			focal: '100mm',
			tStop: 'T2.0',
			squeeze: '1.8×',
			mtf50: '126 lp/mm',
			elements: '13 Elements / 9 Groups',
			dispersion: 0.78,
			flowSpeed: 0.56,
			ringRadius: 0.23,
			hueShift: 3.45
		},
		{
			id: 'sp-135',
			code: 'SP-135A',
			name: 'Speculum 135mm Portrait APO',
			focal: '135mm',
			tStop: 'T2.2',
			squeeze: '2.0×',
			mtf50: '129 lp/mm',
			elements: '15 Elements / 10 Groups',
			dispersion: 0.46,
			flowSpeed: 0.84,
			ringRadius: 0.16,
			hueShift: 4.95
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
		uniform float uDispersion;
		uniform float uRingRadius;
		uniform float uHueShift;

		float hash(vec2 p) {
			return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
		}

		float noise(vec2 p) {
			vec2 i = floor(p);
			vec2 f = fract(p);
			vec2 u = f * f * (3.0 - 2.0 * f);
			return mix(
				mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
				mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
				u.y
			);
		}

		float fbm(vec2 p) {
			float v = 0.0;
			float a = 0.5;
			mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
			for (int i = 0; i < 4; i++) {
				v += a * noise(p);
				p = rot * p * 2.02 + vec2(0.17, 0.31);
				a *= 0.5;
			}
			return v;
		}

		void main() {
			vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
			vec2 ptr = (uPointer - 0.5) * 0.65;

			float t = uTime * 0.42;
			vec2 q = vec2(fbm(uv * 2.1 + vec2(t, -t * 0.6)), fbm(uv * 2.1 + vec2(-t * 0.5, t * 0.8)));
			float h = fbm(uv * 2.8 + q * 1.45 - ptr);

			float eps = 0.015;
			float hx = fbm((uv + vec2(eps, 0.0)) * 2.8 + q * 1.45 - ptr) - h;
			float hy = fbm((uv + vec2(0.0, eps)) * 2.8 + q * 1.45 - ptr) - h;
			vec3 n = normalize(vec3(-hx * 5.2, -hy * 5.2, 1.0));

			vec3 viewDir = vec3(0.0, 0.0, 1.0);
			vec3 refl = reflect(-viewDir, n);
			float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);

			float band = sin((refl.x * 5.5 + refl.y * 3.2 + h * 6.0) * 1.35) * 0.5 + 0.5;
			float spec = pow(max(dot(n, normalize(vec3(0.45 - ptr.x, 0.55 - ptr.y, 0.72))), 0.0), 28.0);

			vec3 chromeDark = vec3(0.07, 0.085, 0.11);
			vec3 chromeMid = vec3(0.42, 0.47, 0.55);
			vec3 chromeBright = vec3(0.92, 0.95, 0.99);

			vec3 col = mix(chromeDark, chromeMid, smoothstep(0.15, 0.75, band));
			col = mix(col, chromeBright, smoothstep(0.68, 0.98, band) * 0.85);

			vec3 prism = vec3(
				0.5 + 0.5 * sin(h * 10.0 + uDispersion * 4.0 + uHueShift),
				0.5 + 0.5 * sin(h * 10.0 + 2.094 + uDispersion * 4.0 + uHueShift),
				0.5 + 0.5 * sin(h * 10.0 + 4.188 + uDispersion * 4.0 + uHueShift)
			);

			col += prism * (0.14 + fresnel * (0.45 + uDispersion * 0.55));
			col += vec3(0.96, 0.98, 1.0) * spec * 0.9;

			float ring = smoothstep(0.014, 0.0, abs(length(uv - ptr * 0.25) - uRingRadius));
			col = mix(col, mix(vec3(0.82, 0.91, 1.0), prism, 0.5), ring * 0.55);

			float vig = smoothstep(1.35, 0.28, length(uv));
			col *= mix(0.42, 1.0, vig);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let selectedLensId = $state<string>(LENSES[0].id);
	let pointerX = 0.58;
	let pointerY = 0.48;

	const activeLens = $derived(LENSES.find((l) => l.id === selectedLensId) ?? LENSES[0]);

	const shaderState = {
		dispersion: LENSES[0].dispersion,
		flowSpeed: LENSES[0].flowSpeed,
		ringRadius: LENSES[0].ringRadius,
		hueShift: LENSES[0].hueShift
	};
	let renderNow: (() => void) | null = null;

	onMount(() => {
		const target = activeLens;
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const tween = gsap.to(shaderState, {
			dispersion: target.dispersion,
			flowSpeed: target.flowSpeed,
			ringRadius: target.ringRadius,
			hueShift: target.hueShift,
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

	const canvasAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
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
					uDispersion: { value: shaderState.dispersion },
					uRingRadius: { value: shaderState.ringRadius },
					uHueShift: { value: shaderState.hueShift }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const syncAndRender = () => {
				if (destroyed || !renderer) return;
				program.uniforms.uPointer.value = [pointerX, pointerY];
				program.uniforms.uDispersion.value = shaderState.dispersion;
				program.uniforms.uRingRadius.value = shaderState.ringRadius;
				program.uniforms.uHueShift.value = shaderState.hueShift;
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
				program.uniforms.uTime.value = 1.2 + (now - t0) * 0.001 * shaderState.flowSpeed;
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
				gsap.from('.opt-hud', {
					x: -16,
					opacity: 0,
					duration: 0.65,
					stagger: 0.08,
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

<main class="optics-shell" {@attach shellAttachment}>
	<div class="canvas-backdrop" aria-hidden="true">
		<canvas class="gl-canvas" {@attach canvasAttachment}></canvas>
		<div class="rail-scrim"></div>
	</div>

	<div class="hud-layout">
		<aside class="left-rail opt-hud" aria-label="Anamorphic lens bank and optical telemetry">
			<header class="rail-brand">
				<span class="chrome-mark" aria-hidden="true"></span>
				<div>
					<p class="brand-name">SPECULUM OPTICS</p>
					<p class="brand-sub">SERIES IV · ANAMORPHIC OPTICAL BENCH</p>
				</div>
			</header>

			<div class="lens-stack" role="tablist" aria-label="Select Speculum anamorphic lens">
				{#each LENSES as lens (lens.id)}
					{const isSelected = $derived(lens.id === selectedLensId)}
					<button
						type="button"
						role="tab"
						class="lens-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedLensId = lens.id;
						}}
					>
						<span class="lb-top">
							<span class="lb-code">{lens.code}</span>
							<span class="lb-t">{lens.tStop} · {lens.squeeze}</span>
						</span>
						<strong class="lb-name">{lens.name}</strong>
						<span class="lb-mtf">MTF50 {lens.mtf50}</span>
					</button>
				{/each}
			</div>

			<dl class="rail-specs">
				<div>
					<dt>FOCAL</dt>
					<dd>{activeLens.focal}</dd>
				</div>
				<div>
					<dt>APERTURE</dt>
					<dd>{activeLens.tStop}</dd>
				</div>
				<div>
					<dt>SQUEEZE</dt>
					<dd>{activeLens.squeeze}</dd>
				</div>
				<div>
					<dt>RESOLUTION</dt>
					<dd>{activeLens.mtf50}</dd>
				</div>
			</dl>
		</aside>

		<section class="viewport-overlay opt-hud" aria-labelledby="speculum-heading">
			<div class="top-reticle">
				<span class="ret-pill">{activeLens.code} · {activeLens.elements}</span>
				<span class="ret-pill">DISPERSION {(activeLens.dispersion * 100).toFixed(0)} NM</span>
			</div>

			<div class="bottom-caption">
				<p class="kicker">FULL-APERTURE LIQUID CHROME MENISCUS · SERIES IV</p>
				<h1 id="speculum-heading" class="hero-title">{activeLens.name}</h1>
				<p class="hero-copy">
					Precision cylindrical front elements ground from high-index lanthanum glass with
					specular silver-chrome edge coatings for controlled elliptical bokeh and clean micro-contrast.
				</p>
			</div>
		</section>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.012 255);
		color: oklch(0.96 0.008 240);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.optics-shell {
		--bg: oklch(0.11 0.012 255);
		--glass: oklch(0.13 0.014 255 / 0.86);
		--ink: oklch(0.96 0.008 240);
		--muted: oklch(0.78 0.014 240);
		--ice: oklch(0.84 0.08 228);
		--border: oklch(0.96 0.008 240 / 0.2);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
	}

	.canvas-backdrop {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.rail-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			90deg,
			oklch(0.09 0.012 255 / 0.82) 0%,
			oklch(0.09 0.012 255 / 0.35) 45%,
			oklch(0.09 0.012 255 / 0.12) 100%
		);
		pointer-events: none;
	}

	.hud-layout {
		position: relative;
		z-index: 1;
		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.left-rail {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.15rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.1rem;
	}

	.rail-brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--border);
	}

	.chrome-mark {
		width: 14px;
		height: 28px;
		background: linear-gradient(180deg, var(--ice), var(--ink), oklch(0.45 0.02 255));
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.lens-stack {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.lens-btn {
		width: 100%;
		min-height: 62px;
		text-align: left;
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: oklch(0.11 0.012 255 / 0.72);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
		cursor: pointer;
	}

	.lens-btn.is-active {
		border-color: var(--ice);
		border-left-color: var(--ice);
		background: oklch(0.2 0.024 245 / 0.85);
	}

	.lb-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--ice);
	}

	.lb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.lb-mtf {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.rail-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.rail-specs div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.rail-specs dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.rail-specs dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.9rem;
		font-weight: 700;
	}

	.viewport-overlay {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
		min-height: 460px;
	}

	.top-reticle {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.5rem;
	}

	.ret-pill {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.35rem 0.65rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--ice);
	}

	.bottom-caption {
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
		color: var(--ice);
	}

	.hero-title {
		margin: 0 0 0.55rem;
		font-size: clamp(1.85rem, 3.6vw, 3.1rem);
		font-weight: 700;
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	.hero-copy {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	@media (min-width: 1024px) {
		.hud-layout {
			padding: 1.75rem 2.25rem;
			grid-template-columns: 380px 1fr;
			align-items: stretch;
		}
	}
</style>
