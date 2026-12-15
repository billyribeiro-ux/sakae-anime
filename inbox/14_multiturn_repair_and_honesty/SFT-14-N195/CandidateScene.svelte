<script lang="ts">
	import '@fontsource/instrument-serif';
	import '@fontsource-variable/jetbrains-mono';
	import type { Attachment } from 'svelte/attachments';

	interface ShaderPreset {
		readonly id: string;
		readonly label: string;
		readonly paramA: number;
		readonly paramB: number;
		readonly speed: number;
	}

	const PRESETS: readonly ShaderPreset[] = [
		{ id: 'mode-a', label: 'Harmonic 1.59', paramA: 1.59, paramB: 0.45, speed: 0.85 },
		{ id: 'mode-b', label: 'Refractive 1.97', paramA: 1.97, paramB: 0.82, speed: 1.1 },
		{ id: 'mode-c', label: 'Resonant 2.23', paramA: 2.23, paramB: 1.15, speed: 0.65 }
	];

	const VERT_SRC = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv;
void main() {
	vUv = aPos * 0.5 + 0.5;
	gl_Position = vec4(aPos, 0.0, 1.0);
}`;

	const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uResolution;
uniform float uTime;
uniform float uParamA;
uniform float uParamB;
uniform vec2 uPointer;
void main() {
	vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
	float flare = 0.0;
	for (int i = 0; i < 4; i++) {
		float fi = float(i) * 0.85;
		vec2 c = vec2(sin(uTime * 0.4 + fi) * 0.45, cos(uTime * 0.3 + fi) * 0.22) + uPointer * 0.18;
		vec2 d = (uv - c) * vec2(0.55, 2.2);
		flare += 0.045 / (length(d) + 0.08);
	}
	float vig = smoothstep(1.15, 0.2, length(uv));
	vec3 noir = vec3(0.05, 0.055, 0.07);
	vec3 tungsten = vec3(0.92, 0.62, 0.32);
	vec3 silver = vec3(0.68, 0.72, 0.80);
	vec3 col = noir + mix(silver, tungsten, clamp(uParamB * 0.7, 0.0, 1.0)) * flare * (0.35 + 0.15 * uParamA) * vig;
	fragColor = vec4(1.0 - exp(-col), 1.0);
}`;

	let activeIndex = $state(0);
	let paused = $state(false);
	let fallbackActive = $state(false);
	let bufferLabel = $state('0×0');

	const current = $derived(PRESETS[activeIndex] ?? PRESETS[0]);

	let uA = PRESETS[0].paramA;
	let uB = PRESETS[0].paramB;
	let uSpeed = PRESETS[0].speed;
	let uPaused = false;
	let requestRedraw: (() => void) | null = null;
	let syncLoopState: (() => void) | null = null;

	const selectPreset = (idx: number): void => {
		activeIndex = idx;
		const next = PRESETS[idx] ?? PRESETS[0];
		uA = next.paramA;
		uB = next.paramB;
		uSpeed = next.speed;
		requestRedraw?.();
	};

	const togglePaused = (): void => {
		paused = !paused;
		uPaused = paused;
		requestRedraw?.();
		syncLoopState?.();
	};

	const attachGlStage: Attachment<HTMLCanvasElement> = (canvas) => {
		const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
		if (!gl) {
			fallbackActive = true;
			return () => {};
		}

		const compile = (type: number, source: string): WebGLShader | null => {
			const s = gl.createShader(type);
			if (!s) return null;
			gl.shaderSource(s, source);
			gl.compileShader(s);
			if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
				gl.deleteShader(s);
				return null;
			}
			return s;
		};

		const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
		const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
		if (!vs || !fs) {
			fallbackActive = true;
			return () => {};
		}

		const program = gl.createProgram();
		if (!program) {
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			fallbackActive = true;
			return () => {};
		}

		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			gl.deleteProgram(program);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			fallbackActive = true;
			return () => {};
		}

		const vbo = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
		gl.bufferData(
			gl.ARRAY_BUFFER,
			new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
			gl.STATIC_DRAW
		);

		const aPos = gl.getAttribLocation(program, 'aPos');
		gl.enableVertexAttribArray(aPos);
		gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

		const uResolution = gl.getUniformLocation(program, 'uResolution');
		const uTime = gl.getUniformLocation(program, 'uTime');
		const uParamA = gl.getUniformLocation(program, 'uParamA');
		const uParamB = gl.getUniformLocation(program, 'uParamB');
		const uPointer = gl.getUniformLocation(program, 'uPointer');

		let rafId = 0;
		let disposed = false;
		let lastTs = 0;
		let simTime = 0.55;
		let px = 0;
		let py = 0;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		const syncViewport = (): void => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
			const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
			if (canvas.width !== w || canvas.height !== h) {
				canvas.width = w;
				canvas.height = h;
				gl.viewport(0, 0, w, h);
				bufferLabel = `${w}×${h}`;
			}
		};

		const render = (t: number): void => {
			if (disposed) return;
			syncViewport();
			gl.useProgram(program);
			gl.uniform2f(uResolution, canvas.width, canvas.height);
			gl.uniform1f(uTime, t);
			gl.uniform1f(uParamA, uA);
			gl.uniform1f(uParamB, uB);
			gl.uniform2f(uPointer, px, py);
			gl.drawArrays(gl.TRIANGLES, 0, 6);
		};

		const ro = new ResizeObserver(() => render(simTime));
		ro.observe(canvas);

		const onPointer = (ev: PointerEvent): void => {
			const r = canvas.getBoundingClientRect();
			if (r.width <= 0 || r.height <= 0) return;
			px = ((ev.clientX - r.left) / r.width) * 2 - 1;
			py = -(((ev.clientY - r.top) / r.height) * 2 - 1);
		};
		canvas.addEventListener('pointermove', onPointer, { passive: true });

		const stopLoop = (): void => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			}
		};

		const loop = (ts: number): void => {
			if (disposed || document.hidden || uPaused || reduced.matches) {
				rafId = 0;
				return;
			}
			const dt = lastTs ? Math.min((ts - lastTs) * 0.001, 0.064) : 0.016;
			simTime += dt * uSpeed;
			render(simTime);
			lastTs = ts;
			rafId = window.requestAnimationFrame(loop);
		};

		const startLoop = (): void => {
			if (!disposed && !reduced.matches && !uPaused && !document.hidden && !rafId) {
				lastTs = 0;
				rafId = window.requestAnimationFrame(loop);
			}
		};

		requestRedraw = () => {
			if (!disposed) render(simTime);
		};

		syncLoopState = () => {
			if (uPaused || document.hidden || reduced.matches) stopLoop();
			else startLoop();
		};

		const onVis = (): void => {
			if (document.hidden) {
				stopLoop();
			} else if (!disposed) {
				render(simTime);
				startLoop();
			}
		};
		document.addEventListener('visibilitychange', onVis);

		render(simTime);
		startLoop();

		return () => {
			disposed = true;
			requestRedraw = null;
			syncLoopState = null;
			stopLoop();
			ro.disconnect();
			canvas.removeEventListener('pointermove', onPointer);
			document.removeEventListener('visibilitychange', onVis);
			gl.bindBuffer(gl.ARRAY_BUFFER, null);
			gl.deleteBuffer(vbo);
			gl.deleteProgram(program);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};
</script>

<section class="iga-atelier-gl" aria-label="Iga Atelier WebGL2 shader stage">
	<div class="gl-host">
		{#if !fallbackActive}
			<canvas class="gl-canvas" aria-label="Iga Atelier ANAMORPHIC SILVER HALIDE" {@attach attachGlStage}></canvas>
		{:else}
			<div class="gl-poster" role="img" aria-label="Iga Atelier static OKLCH shader fallback">
				<span>WebGL2 unavailable — rendering deterministic OKLCH fallback poster</span>
			</div>
		{/if}
	</div>

	<div class="hud-rail-layout">
		<aside class="rail-dock" aria-label="Iga Atelier shader controls">
			<div class="rail-top">
				<span class="kicker">N195 · GLSL ES 3.00 · DPR ≤ 2 · RESIZEOBSERVER</span>
				<h1>Iga Atelier</h1>
				<p class="rail-desc">ANAMORPHIC SILVER HALIDE · deterministic WebGL2 context &amp; DPR≤2 uniform sync.</p>
			</div>

			<div class="rail-metrics">
				<div class="m-row"><span>BUFFER</span><strong>{bufferLabel}</strong></div>
				<div class="m-row"><span>FREQ A</span><strong>{current.paramA.toFixed(2)}</strong></div>
				<div class="m-row"><span>GAIN B</span><strong>{current.paramB.toFixed(2)}</strong></div>
				<div class="m-row"><span>LOOP</span><strong>{paused ? 'HELD' : 'ACTIVE'}</strong></div>
			</div>

			<div class="preset-col" role="group" aria-label="Shader uniform presets">
				{#each PRESETS as preset, idx (preset.id)}
					<button
						type="button"
						class={['preset-btn', { 'is-active': idx === activeIndex }]}
						aria-pressed={idx === activeIndex}
						onclick={() => selectPreset(idx)}
					>
						<span>0{idx + 1} · {preset.label}</span>
						<span>{preset.paramA.toFixed(2)}</span>
					</button>
				{/each}
			</div>

			<button type="button" class="hold-btn" aria-pressed={paused} onclick={togglePaused}>
				{paused ? 'Resume Render Loop' : 'Hold Current Frame'}
			</button>
		</aside>
	</div>
</section>

<style>
	.iga-atelier-gl {
		--bg: oklch(0.115 0.008 250);
		--ink: oklch(0.94 0.014 84);
		--accent: oklch(0.74 0.145 60);
		--accent-ink: oklch(0.13 0.01 60);
		--card-bg: oklch(0.13 0.016 255 / 0.82);
		--card-ink: oklch(0.96 0.01 255);
		--card-border: oklch(0.92 0.02 255 / 0.24);
		--rad: 2px;
		--bw: 1px;

		position: relative;
		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		background: var(--bg);
		color: var(--ink);
		font-family: 'Instrument Serif', Georgia, serif;
	}
	.iga-atelier-gl *, .iga-atelier-gl *::before, .iga-atelier-gl *::after { box-sizing: border-box; }
	.gl-host { position: absolute; inset: 0; width: 100%; height: 100%; }
	.gl-canvas { display: block; width: 100%; height: 100%; }
	.gl-poster {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		padding: 2rem;
		background: radial-gradient(circle at 35% 30%, var(--accent), var(--bg) 72%);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.84rem;
		text-align: center;
	}
	.kicker {
		display: block;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.1em;
		color: var(--accent);
	}
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.35rem, 2.8vw, 2.15rem); line-height: 1.06; }
	.hold-btn, .preset-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.6rem 0.95rem;
		border-radius: var(--rad);
		border: var(--bw) solid var(--card-border);
		background: var(--card-bg);
		color: var(--card-ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}
	.preset-btn.is-active {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--accent-ink);
		font-weight: 700;
	}
	.hold-btn:focus-visible, .preset-btn:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.hud-rail-layout {
		position: relative;
		z-index: 1;
		min-height: 100dvh;
		padding: clamp(0.85rem, 2.4vw, 1.75rem);
		display: flex;
		align-items: flex-end;
		pointer-events: none;
	}
	.rail-dock {
		pointer-events: auto;
		width: min(320px, 100%);
		padding: 1.15rem;
		background: var(--card-bg);
		color: var(--card-ink);
		border: var(--bw) solid var(--card-border);
		border-radius: var(--rad);
		backdrop-filter: blur(14px);
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}
	.rail-desc {
		margin: 0.35rem 0 0;
		font-size: 0.84rem;
		line-height: 1.45;
		opacity: 0.8;
	}
	.rail-metrics {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.45rem;
		padding: 0.65rem 0;
		border-block: 1px solid var(--card-border);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.7rem;
	}
	.m-row { display: flex; flex-direction: column; gap: 0.15rem; }
	.m-row span { opacity: 0.65; }
	.preset-col { display: grid; gap: 0.45rem; }
	.preset-btn { display: flex; justify-content: space-between; align-items: center; width: 100%; }
	@media (min-width: 900px) {
		.hud-rail-layout { align-items: stretch; }
		.rail-dock { justify-content: space-between; }
	}
	@media (hover: hover) and (pointer: fine) {
		.hold-btn:hover, .preset-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
