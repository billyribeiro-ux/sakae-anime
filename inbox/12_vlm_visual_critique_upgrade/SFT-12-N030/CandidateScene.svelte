<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { Renderer, Program, Mesh, Triangle } from 'ogl';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface PulseMode {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly durationFs: string;
		readonly wavelengthNm: string;
		readonly repRateMhz: string;
		readonly peakPowerGw: string;
		readonly harmonic: number;
	}

	const MODES: readonly PulseMode[] = [
		{
			id: 'kl-01',
			code: 'FS-18',
			name: 'Ti:Sapphire Comb Lock',
			durationFs: '18 fs',
			wavelengthNm: '800 nm',
			repRateMhz: '80 MHz',
			peakPowerGw: '1.4 GW',
			harmonic: 4.5
		},
		{
			id: 'kl-02',
			code: 'FS-09',
			name: 'Hollow-Core Supercontinuum',
			durationFs: '9 fs',
			wavelengthNm: '532 nm',
			repRateMhz: '120 MHz',
			peakPowerGw: '2.8 GW',
			harmonic: 8.2
		},
		{
			id: 'kl-03',
			code: 'FS-34',
			name: 'Chirped Mirror Cavity',
			durationFs: '34 fs',
			wavelengthNm: '1,030 nm',
			repRateMhz: '40 MHz',
			peakPowerGw: '0.9 GW',
			harmonic: 6.4
		},
		{
			id: 'kl-04',
			code: 'FS-06',
			name: 'Attosecond Carrier-Envelope',
			durationFs: '6 fs',
			wavelengthNm: '740 nm',
			repRateMhz: '100 MHz',
			peakPowerGw: '4.1 GW',
			harmonic: 10.6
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
		uniform float uHarmonic;

		vec3 palette(float t) {
			return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.08, 0.35, 0.68)));
		}

		void main() {
			vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
			vec2 p = (uPointer - 0.5) * 0.5;
			float beamY = uv.y - sin(uv.x * uHarmonic - uTime * 1.6) * 0.14 - p.y * 0.25;
			float core = exp(-abs(beamY) * 14.0);
			float halo = exp(-abs(beamY) * 3.8);

			float fringe = sin(uv.x * (uHarmonic * 2.2) + uTime * 1.1) * 0.5 + 0.5;
			vec3 spec = palette(uv.x * 0.45 + uTime * 0.12 + fringe * 0.18);

			vec3 bg = vec3(0.045, 0.05, 0.08);
			vec3 col = bg + spec * halo * 0.72 + vec3(0.95, 0.98, 1.0) * core * 0.78;

			float cavity = smoothstep(0.008, 0.0, abs(abs(uv.y) - 0.34));
			col += vec3(0.55, 0.72, 0.95) * cavity * 0.22;

			float vig = smoothstep(1.35, 0.2, length(uv));
			col *= mix(0.4, 1.0, vig);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let selectedId = $state<string>(MODES[0].id);
	let pointerX = 0.5;
	let pointerY = 0.5;

	const activeMode = $derived(MODES.find((m) => m.id === selectedId) ?? MODES[0]);

	const shaderState = { harmonic: MODES[0].harmonic };
	let renderNow: (() => void) | null = null;

	onMount(() => {
		const target = activeMode;
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const tween = gsap.to(shaderState, {
			harmonic: target.harmonic,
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

	const cavityAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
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
					uTime: { value: 1.5 },
					uResolution: { value: [1200, 800] },
					uPointer: { value: [pointerX, pointerY] },
					uHarmonic: { value: shaderState.harmonic }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const syncAndRender = () => {
				if (destroyed || !renderer) return;
				program.uniforms.uPointer.value = [pointerX, pointerY];
				program.uniforms.uHarmonic.value = shaderState.harmonic;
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
				program.uniforms.uTime.value = 1.5 + (now - t0) * 0.001;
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
				gsap.from('.kl-hud', {
					y: 14,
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

<main class="kroma-shell" {@attach shellAttachment}>
	<div class="cavity-bg" aria-hidden="true">
		<canvas class="gl-canvas" {@attach cavityAttachment}></canvas>
		<div class="cavity-scrim"></div>
	</div>

	<div class="cavity-frame">
		<header class="top-band kl-hud">
			<div class="brand-card">
				<p class="brand-name">KROMA LASERWORKS</p>
				<p class="brand-sub">JENA · FEMTOSECOND OPTICAL CAVITY &amp; COMB METROLOGY</p>
			</div>

			<aside class="scope-card" aria-label="Active femtosecond pulse parameters">
				<div class="sc-top">
					<span class="sc-code">{activeMode.code}</span>
					<span class="sc-rep">REP {activeMode.repRateMhz}</span>
				</div>
				<h1 class="sc-title">{activeMode.name}</h1>
				<dl class="sc-metrics">
					<div>
						<dt>PULSE WIDTH</dt>
						<dd>{activeMode.durationFs}</dd>
					</div>
					<div>
						<dt>CENTER λ</dt>
						<dd>{activeMode.wavelengthNm}</dd>
					</div>
					<div>
						<dt>PEAK POWER</dt>
						<dd>{activeMode.peakPowerGw}</dd>
					</div>
				</dl>
			</aside>
		</header>

		<footer class="bottom-dock kl-hud" aria-label="Cavity harmonic presets">
			<div class="dock-head">
				<span>CAVITY HARMONIC PRESETS · CARRIER-ENVELOPE PHASE LOCKED</span>
				<span>ZERO-DISPERSION CHIRPED MIRROR PAIR · JENA CLEANROOM 04</span>
			</div>
			<div class="preset-grid" role="tablist" aria-label="Select femtosecond pulse mode">
				{#each MODES as mode (mode.id)}
					{const isSelected = $derived(mode.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="mode-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = mode.id;
						}}
					>
						<span class="mb-code">{mode.code} · {mode.durationFs}</span>
						<strong class="mb-name">{mode.name}</strong>
						<span class="mb-meta">{mode.wavelengthNm} · {mode.repRateMhz}</span>
					</button>
				{/each}
			</div>
		</footer>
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

	.kroma-shell {
		--bg: oklch(0.1 0.015 268);
		--glass: oklch(0.11 0.018 268 / 0.85);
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

	.cavity-bg {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.cavity-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			oklch(0.08 0.015 268 / 0.68) 0%,
			transparent 36%,
			transparent 62%,
			oklch(0.08 0.015 268 / 0.88) 100%
		);
		pointer-events: none;
	}

	.cavity-frame {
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

	.top-band {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1.2rem;
	}

	.brand-card {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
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

	.scope-card {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.1rem 1.25rem;
		width: 100%;
		max-width: 440px;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.sc-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--cyan);
	}

	.sc-title {
		margin: 0;
		font-family: 'Syne Variable', sans-serif;
		font-size: clamp(1.35rem, 2.2vw, 1.8rem);
		font-weight: 700;
		line-height: 1.1;
	}

	.sc-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.sc-metrics div {
		padding: 0.55rem 0.65rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.sc-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.sc-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.bottom-dock {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.dock-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.preset-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.mode-btn {
		text-align: left;
		min-height: 74px;
		padding: 0.8rem 1rem;
		background: var(--glass);
		border: 1px solid var(--border);
		border-top: 2px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
		cursor: pointer;
	}

	.mode-btn.is-active {
		border-color: var(--cyan);
		border-top-color: var(--cyan);
		background: oklch(0.18 0.028 258 / 0.9);
	}

	.mb-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.mb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.mb-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.preset-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.cavity-frame {
			padding: 1.75rem 2.25rem;
		}

		.preset-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
