<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { Renderer, Program, Mesh, Triangle } from 'ogl';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface BraggMode {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly braggDeg: string;
		readonly efficiencyPct: string;
		readonly bandwidthNm: string;
		readonly latticeK: number;
	}

	const MODES: readonly BraggMode[] = [
		{
			id: 'hl-01',
			code: 'VHOE-32',
			name: 'Volume Transmission Lattice',
			braggDeg: '32.4°',
			efficiencyPct: '94.6%',
			bandwidthNm: '18 nm',
			latticeK: 7.2
		},
		{
			id: 'hl-02',
			code: 'VHOE-48',
			name: 'Lippmann Reflection Mirror',
			braggDeg: '48.0°',
			efficiencyPct: '97.2%',
			bandwidthNm: '11 nm',
			latticeK: 11.4
		},
		{
			id: 'hl-03',
			code: 'VHOE-61',
			name: 'Dual-Axis Waveguide Coupler',
			braggDeg: '61.5°',
			efficiencyPct: '91.8%',
			bandwidthNm: '24 nm',
			latticeK: 15.0
		},
		{
			id: 'hl-04',
			code: 'VHOE-74',
			name: 'Multiplexed AR Combiner',
			braggDeg: '74.2°',
			efficiencyPct: '93.4%',
			bandwidthNm: '14 nm',
			latticeK: 18.8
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
		uniform float uK;

		vec3 spectral(float t) {
			return 0.48 + 0.48 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
		}

		void main() {
			vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
			vec2 p = (uPointer - 0.5) * 0.6;
			float t = uTime * 0.55;

			float g1 = sin((uv.x * 0.866 + uv.y * 0.5) * uK - t + p.x * 2.5);
			float g2 = sin((-uv.x * 0.866 + uv.y * 0.5) * uK + t * 0.8 + p.y * 2.5);
			float g3 = sin(uv.y * uK * 1.15 - t * 0.6);

			float lattice = (g1 + g2 + g3) / 3.0;
			float peak = pow(max(0.0, 0.5 + 0.5 * lattice), 2.2);

			vec3 irid = spectral(lattice * 0.5 + length(uv - p * 0.3) * 0.45 + uTime * 0.08);
			vec3 base = vec3(0.048, 0.052, 0.082);
			vec3 col = mix(base, irid, 0.35 + peak * 0.62);
			col += vec3(0.95, 0.98, 1.0) * pow(peak, 4.5) * 0.45;

			float vig = smoothstep(1.35, 0.22, length(uv));
			col *= mix(0.42, 1.0, vig);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let selectedId = $state<string>(MODES[0].id);
	let pointerX = 0.45;
	let pointerY = 0.5;

	const activeMode = $derived(MODES.find((m) => m.id === selectedId) ?? MODES[0]);

	const shaderState = { latticeK: MODES[0].latticeK };
	let renderNow: (() => void) | null = null;

	onMount(() => {
		const target = activeMode;
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const tween = gsap.to(shaderState, {
			latticeK: target.latticeK,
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

	const latticeCanvasAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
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
					uTime: { value: 1.4 },
					uResolution: { value: [1200, 800] },
					uPointer: { value: [pointerX, pointerY] },
					uK: { value: shaderState.latticeK }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const syncAndRender = () => {
				if (destroyed || !renderer) return;
				program.uniforms.uPointer.value = [pointerX, pointerY];
				program.uniforms.uK.value = shaderState.latticeK;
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
				program.uniforms.uTime.value = 1.4 + (now - t0) * 0.001;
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
				gsap.from('.hl-hud', {
					x: 14,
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

<main class="holo-shell" {@attach shellAttachment}>
	<div class="wavefield-bg" aria-hidden="true">
		<canvas class="gl-canvas" {@attach latticeCanvasAttachment}></canvas>
		<div class="right-scrim"></div>
	</div>

	<div class="holo-grid">
		<header class="top-row hl-hud">
			<div class="brand-card">
				<p class="brand-name">HOLOLATTICE ZÜRICH</p>
				<p class="brand-sub">VOLUME HOLOGRAPHIC OPTICAL ELEMENTS · PHOTOPOLYMER LAB</p>
			</div>

			<div class="bragg-pill-box">
				<span>BRAGG θ: <strong>{activeMode.braggDeg}</strong></span>
				<span>EFFICIENCY: <strong class="is-cyan">{activeMode.efficiencyPct}</strong></span>
				<span>BANDWIDTH: <strong>{activeMode.bandwidthNm}</strong></span>
			</div>
		</header>

		<section class="bottom-console hl-hud" aria-labelledby="holo-heading">
			<div class="console-top">
				<div>
					<p class="kicker">BRAGG CONDITION 2nΛ sin θ = λ · {activeMode.code}</p>
					<h1 id="holo-heading" class="stage-title">{activeMode.name}</h1>
				</div>
				<p class="rail-note">
					Continuous-wave 532 nm interference recording inside zero-shrinkage Bayfol photopolymer
					films for waveguide combiners and narrow-band astronomical filters.
				</p>
			</div>

			<div class="mode-stack" role="tablist" aria-label="Select volume holographic lattice">
				{#each MODES as mode (mode.id)}
					{const isSelected = $derived(mode.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="m-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = mode.id;
						}}
					>
						<span class="mb-top">
							<span class="mb-code">{mode.code}</span>
							<span class="mb-ang">θ {mode.braggDeg}</span>
						</span>
						<strong class="mb-name">{mode.name}</strong>
						<span class="mb-eff">Efficiency {mode.efficiencyPct} · Δλ {mode.bandwidthNm}</span>
					</button>
				{/each}
			</div>
		</section>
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

	.holo-shell {
		--bg: oklch(0.1 0.015 268);
		--glass: oklch(0.11 0.018 268 / 0.86);
		--ink: oklch(0.97 0.008 240);
		--muted: oklch(0.78 0.016 250);
		--cyan: oklch(0.84 0.14 205);
		--border: oklch(0.92 0.025 250 / 0.22);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
	}

	.wavefield-bg {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.right-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			270deg,
			oklch(0.08 0.015 268 / 0.86) 0%,
			oklch(0.08 0.015 268 / 0.28) 46%,
			oklch(0.08 0.015 268 / 0.18) 100%
		);
		pointer-events: none;
	}

	.holo-grid {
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

	.top-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.bragg-pill-box {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.25rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.bragg-pill-box strong {
		color: var(--ink);
	}

	.bottom-console {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.25rem 1.35rem;
		display: flex;
		flex-direction: column;
		gap: 1.05rem;
	}

	.console-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 0.85rem 1.5rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--border);
	}

	.brand-card {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
		align-self: flex-start;
	}

	.brand-name {
		margin: 0;
		font-family: 'Syne Variable', sans-serif;
		font-size: 0.96rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	:global(.bragg-caption) {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.2rem 1.35rem;
		max-width: 640px;
	}

	.kicker {
		margin: 0 0 0.4rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--cyan);
	}

	.stage-title {
		margin: 0 0 0.75rem;
		font-family: 'Syne Variable', sans-serif;
		font-size: clamp(1.85rem, 3.6vw, 3.05rem);
		font-weight: 700;
		line-height: 1.02;
	}

	:global(.bragg-stats) {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.25rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	:global(.bragg-stats strong) {
		color: var(--ink);
	}

	:global(.right-rail) {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.15rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	:global(.rail-head) {
		display: flex;
		justify-content: space-between;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.is-cyan {
		color: var(--cyan);
		font-weight: 700;
	}

	.mode-stack {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.6rem;
	}

	.m-btn {
		width: 100%;
		min-height: 68px;
		text-align: left;
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--border);
		border-right: 3px solid transparent;
		background: oklch(0.1 0.015 268 / 0.75);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		cursor: pointer;
	}

	.m-btn.is-active {
		border-color: var(--cyan);
		border-right-color: var(--cyan);
		background: oklch(0.18 0.028 258 / 0.88);
	}

	.mb-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--cyan);
	}

	.mb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.mb-eff {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.rail-note {
		margin: 0;
		max-width: 48ch;
		font-size: 0.86rem;
		line-height: 1.5;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.mode-stack {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.holo-grid {
			padding: 1.75rem 2.25rem;
		}

		.mode-stack {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
