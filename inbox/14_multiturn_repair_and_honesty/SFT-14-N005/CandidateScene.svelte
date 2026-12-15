<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/jetbrains-mono';
	import type { Attachment } from 'svelte/attachments';

	interface CoatingMode {
		readonly id: string;
		readonly label: string;
		readonly thicknessNm: number;
		readonly phaseSpeed: number;
		readonly spectralGain: number;
	}

	const COATINGS: readonly CoatingMode[] = [
		{ id: 'soap-420', label: '420nm Thin-Film', thicknessNm: 420, phaseSpeed: 0.72, spectralGain: 1.0 },
		{ id: 'dichro-560', label: '560nm Dichroic', thicknessNm: 560, phaseSpeed: 1.05, spectralGain: 1.24 },
		{ id: 'prism-680', label: '680nm Interference', thicknessNm: 680, phaseSpeed: 0.54, spectralGain: 0.88 }
	];

	const VERT_SRC = `#version 300 es
precision highp float;
in vec2 aPosition;
out vec2 vUv;
void main() {
	vUv = aPosition * 0.5 + 0.5;
	gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

	const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform float uThickness;
uniform float uGain;

vec3 spectralPalette(float phase) {
	vec3 a = vec3(0.46, 0.44, 0.54);
	vec3 b = vec3(0.44, 0.42, 0.46);
	vec3 c = vec3(1.0, 1.0, 1.0);
	vec3 d = vec3(0.05, 0.34, 0.67);
	return a + b * cos(6.28318 * (c * phase + d));
}

void main() {
	vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
	float r = length(uv);
	float ang = atan(uv.y, uv.x);

	float warp = sin(uv.x * 4.2 + uTime * 0.8) * cos(uv.y * 3.8 - uTime * 0.65);
	float rings = sin(r * 10.5 - uTime * 1.15 + warp * 1.45);
	float opd = (uThickness * 0.0022) + 0.38 * warp + 0.22 * rings + 0.12 * cos(ang * 3.0 + uTime * 0.5);

	vec3 irid = spectralPalette(opd) * uGain;
	float coreGlow = exp(-r * 2.15) * 0.65;
	vec3 darkGlass = vec3(0.05, 0.055, 0.085);

	vec3 col = mix(darkGlass, irid, clamp(0.42 + 0.48 * (0.5 + 0.5 * rings), 0.0, 1.0));
	col += vec3(0.95, 0.88, 1.0) * coreGlow * 0.45;
	col *= smoothstep(1.45, 0.15, r);

	fragColor = vec4(col, 1.0);
}`;

	let coatingIdx = $state(0);
	let shaderFailed = $state(false);
	let canvasDims = $state('0×0');

	const activeCoating = $derived(COATINGS[coatingIdx] ?? COATINGS[0]);

	let liveThickness = 420;
	let liveSpeed = 0.72;
	let liveGain = 1.0;
	let requestRedraw: (() => void) | null = null;

	const selectCoating = (idx: number): void => {
		coatingIdx = idx;
		const next = COATINGS[idx] ?? COATINGS[0];
		liveThickness = next.thicknessNm;
		liveSpeed = next.phaseSpeed;
		liveGain = next.spectralGain;
		requestRedraw?.();
	};

	const attachShaderCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
		const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
		if (!gl) {
			shaderFailed = true;
			return () => {};
		}

		const makeShader = (type: number, source: string): WebGLShader | null => {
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

		const vs = makeShader(gl.VERTEX_SHADER, VERT_SRC);
		const fs = makeShader(gl.FRAGMENT_SHADER, FRAG_SRC);
		if (!vs || !fs) {
			shaderFailed = true;
			return () => {};
		}

		const prog = gl.createProgram();
		if (!prog) {
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			shaderFailed = true;
			return () => {};
		}

		gl.attachShader(prog, vs);
		gl.attachShader(prog, fs);
		gl.linkProgram(prog);
		if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
			gl.deleteProgram(prog);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			shaderFailed = true;
			return () => {};
		}

		const vbo = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
		gl.bufferData(
			gl.ARRAY_BUFFER,
			new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
			gl.STATIC_DRAW
		);

		const loc = gl.getAttribLocation(prog, 'aPosition');
		gl.enableVertexAttribArray(loc);
		gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

		const uRes = gl.getUniformLocation(prog, 'uResolution');
		const uTime = gl.getUniformLocation(prog, 'uTime');
		const uThickness = gl.getUniformLocation(prog, 'uThickness');
		const uGain = gl.getUniformLocation(prog, 'uGain');

		let rafId = 0;
		let disposed = false;
		let lastTs = 0;
		let simTime = 0.6;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		const syncSize = (): void => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
			const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
			if (canvas.width !== w || canvas.height !== h) {
				canvas.width = w;
				canvas.height = h;
				gl.viewport(0, 0, w, h);
				canvasDims = `${w}×${h}`;
			}
		};

		const renderFrame = (t: number): void => {
			if (disposed) return;
			syncSize();
			gl.useProgram(prog);
			gl.uniform2f(uRes, canvas.width, canvas.height);
			gl.uniform1f(uTime, t);
			gl.uniform1f(uThickness, liveThickness);
			gl.uniform1f(uGain, liveGain);
			gl.drawArrays(gl.TRIANGLES, 0, 6);
		};

		const ro = new ResizeObserver(() => renderFrame(simTime));
		ro.observe(canvas);

		const stopLoop = (): void => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			}
		};

		const tick = (ts: number): void => {
			if (disposed || document.hidden || reduced.matches) {
				rafId = 0;
				return;
			}
			const dt = lastTs ? Math.min((ts - lastTs) * 0.001, 0.05) : 0.016;
			simTime += dt * liveSpeed;
			renderFrame(simTime);
			lastTs = ts;
			rafId = window.requestAnimationFrame(tick);
		};

		const startLoop = (): void => {
			if (!disposed && !reduced.matches && !document.hidden && !rafId) {
				lastTs = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		};

		requestRedraw = () => {
			if (!disposed) renderFrame(simTime);
		};

		const onVis = (): void => {
			if (document.hidden) {
				stopLoop();
			} else if (!disposed) {
				renderFrame(simTime);
				startLoop();
			}
		};
		document.addEventListener('visibilitychange', onVis);

		renderFrame(simTime);
		startLoop();

		return () => {
			disposed = true;
			requestRedraw = null;
			stopLoop();
			document.removeEventListener('visibilitychange', onVis);
			ro.disconnect();
			gl.bindBuffer(gl.ARRAY_BUFFER, null);
			gl.deleteBuffer(vbo);
			gl.deleteProgram(prog);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};
</script>

<section class="dichroic-stage" aria-label="Dichroic Atelier thin-film shader workbench">
	<div class="shader-host">
		{#if !shaderFailed}
			<canvas
				class="shader-canvas"
				aria-label="Iridescent thin-film interference shader"
				{@attach attachShaderCanvas}
			></canvas>
		{:else}
			<div class="poster-fallback" role="img" aria-label="Accessible iridescent poster fallback">
				<span>Thin-film shader fallback · OKLCH spectral gradient</span>
			</div>
		{/if}
	</div>

	<div class="chrome-ui">
		<header class="ui-head">
			<span class="pill">GLSL ES 3.00 · DPR≤2 · RESIZEOBSERVER</span>
			<h1>Dichroic Atelier</h1>
		</header>

		<footer class="ui-foot">
			<div class="coating-controls" role="group" aria-label="Optical coating thickness">
				{#each COATINGS as mode, idx (mode.id)}
					<button
						type="button"
						class={['coating-btn', { 'is-active': idx === coatingIdx }]}
						aria-pressed={idx === coatingIdx}
						onclick={() => selectCoating(idx)}
					>
						{mode.label}
					</button>
				{/each}
			</div>
			<div class="readout">
				<span>FILM {activeCoating.thicknessNm}NM</span>
				<span>BUF {canvasDims}</span>
			</div>
		</footer>
	</div>
</section>

<style>
	.dichroic-stage {
		--bg: oklch(0.1 0.018 280);
		--surface: oklch(0.15 0.022 280 / 0.72);
		--ink: oklch(0.96 0.012 300);
		--accent: oklch(0.82 0.16 320);
		--border: oklch(0.9 0.04 300 / 0.24);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		background: var(--bg);
		color: var(--ink);
		font-family: 'Syne Variable', system-ui, sans-serif;
	}

	.dichroic-stage *,
	.dichroic-stage *::before,
	.dichroic-stage *::after {
		box-sizing: border-box;
	}

	.shader-host {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.shader-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.poster-fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		padding: 2rem;
		background: conic-gradient(
			from 120deg at 50% 50%,
			oklch(0.32 0.14 290),
			oklch(0.45 0.18 195),
			oklch(0.48 0.19 330),
			oklch(0.32 0.14 290)
		);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.85rem;
	}

	.chrome-ui {
		position: relative;
		z-index: 1;
		min-height: 100dvh;
		padding: clamp(1rem, 3vw, 2.25rem);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
		pointer-events: none;
	}

	.ui-head,
	.ui-foot {
		pointer-events: auto;
	}

	.ui-head {
		width: fit-content;
		max-width: 100%;
		padding: 0.9rem 1.2rem;
		border-radius: 12px;
		background: var(--surface);
		border: 1px solid var(--border);
		backdrop-filter: blur(14px);
	}

	.pill {
		display: block;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: var(--accent);
	}

	h1 {
		margin: 0.25rem 0 0;
		font-size: clamp(1.5rem, 3.6vw, 2.5rem);
		font-weight: 700;
		line-height: 1.05;
	}

	.ui-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.coating-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.coating-btn {
		min-height: 46px;
		min-width: 44px;
		padding: 0.65rem 1.05rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--surface);
		color: var(--ink);
		backdrop-filter: blur(12px);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.78rem;
		cursor: pointer;
	}

	.coating-btn.is-active {
		border-color: var(--accent);
		background: oklch(0.28 0.08 310 / 0.85);
	}

	.coating-btn:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}

	.readout {
		display: flex;
		gap: 0.85rem;
		padding: 0.75rem 1rem;
		border-radius: 999px;
		background: var(--surface);
		border: 1px solid var(--border);
		backdrop-filter: blur(12px);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--accent);
	}

	@media (hover: hover) and (pointer: fine) {
		.coating-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
