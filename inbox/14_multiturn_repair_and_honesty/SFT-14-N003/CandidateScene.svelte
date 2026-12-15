<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import type { Attachment } from 'svelte/attachments';

	interface OpticalPreset {
		readonly id: string;
		readonly name: string;
		readonly ior: number;
		readonly dispersion: number;
		readonly viscosity: number;
	}

	const PRESETS: readonly OpticalPreset[] = [
		{ id: 'mercury', name: 'Liquid Mercury', ior: 1.62, dispersion: 0.42, viscosity: 0.85 },
		{ id: 'borosilicate', name: 'Crown Flint', ior: 1.52, dispersion: 0.78, viscosity: 0.55 },
		{ id: 'titanium', name: 'Anodized Alloy', ior: 1.88, dispersion: 0.94, viscosity: 1.15 }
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
uniform float uIor;
uniform float uDispersion;
uniform float uViscosity;
uniform vec2 uPointer;

float waveField(vec2 p, float t) {
	float w = 0.0;
	w += sin(p.x * 3.1 + t * 1.2) * cos(p.y * 2.7 - t * 0.9);
	w += 0.55 * sin(length(p - uPointer * 0.65) * 7.5 - t * 2.1);
	w += 0.35 * cos((p.x * 1.9 - p.y * 2.4) * uIor + t * 0.85);
	return w;
}

void main() {
	vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
	float t = uTime * uViscosity;

	float eps = 0.014;
	float h0 = waveField(uv, t);
	float hx = waveField(uv + vec2(eps, 0.0), t);
	float hy = waveField(uv + vec2(0.0, eps), t);
	vec3 normal = normalize(vec3((h0 - hx) * 14.0, (h0 - hy) * 14.0, 1.0));

	vec3 lightA = normalize(vec3(0.65, 0.72, 0.55));
	vec3 lightB = normalize(vec3(-0.75, -0.35, 0.45));
	vec3 viewDir = vec3(0.0, 0.0, 1.0);

	vec3 halfA = normalize(lightA + viewDir);
	vec3 halfB = normalize(lightB + viewDir);
	float specA = pow(max(dot(normal, halfA), 0.0), 42.0);
	float specB = pow(max(dot(normal, halfB), 0.0), 18.0);
	float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);

	float shift = uDispersion * 0.16;
	vec3 chromeBase = vec3(0.07, 0.08, 0.10) + vec3(0.26, 0.28, 0.33) * (0.5 + 0.5 * normal.y);
	vec3 irid = vec3(
		0.5 + 0.5 * sin(h0 * 4.5 + shift * 8.0),
		0.5 + 0.5 * sin(h0 * 4.5 + 2.094),
		0.5 + 0.5 * sin(h0 * 4.5 + 4.188 - shift * 8.0)
	);

	vec3 col = chromeBase;
	col += irid * fresnel * (0.45 + 0.35 * uDispersion);
	col += vec3(0.95, 0.97, 1.0) * specA * 1.15;
	col += vec3(0.62, 0.78, 0.98) * specB * 0.55;

	float vignette = smoothstep(1.35, 0.22, length(uv));
	col *= mix(0.62, 1.08, vignette);
	fragColor = vec4(col, 1.0);
}`;

	let presetIndex = $state(0);
	let isPaused = $state(false);
	let webglReady = $state(true);

	const activePreset = $derived(PRESETS[presetIndex] ?? PRESETS[0]);

	let liveIor = 1.62;
	let liveDispersion = 0.42;
	let liveViscosity = 0.85;
	let livePaused = false;
	let requestRedraw: (() => void) | null = null;
	let syncLoopState: (() => void) | null = null;

	const selectPreset = (idx: number): void => {
		presetIndex = idx;
		const next = PRESETS[idx] ?? PRESETS[0];
		liveIor = next.ior;
		liveDispersion = next.dispersion;
		liveViscosity = next.viscosity;
		requestRedraw?.();
	};

	const togglePaused = (): void => {
		isPaused = !isPaused;
		livePaused = isPaused;
		requestRedraw?.();
		syncLoopState?.();
	};

	const attachChromeCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
		const gl = canvas.getContext('webgl2', {
			antialias: true,
			alpha: false,
			powerPreference: 'high-performance'
		});

		if (!gl) {
			webglReady = false;
			return () => {};
		}

		const compile = (type: number, src: string): WebGLShader | null => {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, src);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				gl.deleteShader(shader);
				return null;
			}
			return shader;
		};

		const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
		const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
		if (!vs || !fs) {
			webglReady = false;
			return () => {};
		}

		const program = gl.createProgram();
		if (!program) {
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			webglReady = false;
			return () => {};
		}

		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			gl.deleteProgram(program);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			webglReady = false;
			return () => {};
		}

		const buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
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
		const uIor = gl.getUniformLocation(program, 'uIor');
		const uDispersion = gl.getUniformLocation(program, 'uDispersion');
		const uViscosity = gl.getUniformLocation(program, 'uViscosity');
		const uPointer = gl.getUniformLocation(program, 'uPointer');

		let pointerX = 0;
		let pointerY = 0;
		let elapsed = 0;
		let disposed = false;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

		const resize = (): void => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
			const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
			if (canvas.width !== w || canvas.height !== h) {
				canvas.width = w;
				canvas.height = h;
				gl.viewport(0, 0, w, h);
			}
		};

		const draw = (timeSec: number): void => {
			if (disposed) return;
			resize();
			gl.useProgram(program);
			gl.uniform2f(uResolution, canvas.width, canvas.height);
			gl.uniform1f(uTime, timeSec);
			gl.uniform1f(uIor, liveIor);
			gl.uniform1f(uDispersion, liveDispersion);
			gl.uniform1f(uViscosity, liveViscosity);
			gl.uniform2f(uPointer, pointerX, pointerY);
			gl.drawArrays(gl.TRIANGLES, 0, 6);
		};

		const ro = new ResizeObserver(() => {
			draw(elapsed);
		});
		ro.observe(canvas);

		const onPointerMove = (e: PointerEvent): void => {
			const rect = canvas.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
		};
		canvas.addEventListener('pointermove', onPointerMove, { passive: true });

		let rafId = 0;
		let lastTs = 0;

		const stopLoop = (): void => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			}
		};

		const tick = (ts: number): void => {
			if (disposed || document.hidden || livePaused || reducedMotion.matches) {
				rafId = 0;
				return;
			}
			const dt = lastTs ? Math.min((ts - lastTs) * 0.001, 0.064) : 0.016;
			elapsed += dt;
			draw(elapsed);
			lastTs = ts;
			rafId = window.requestAnimationFrame(tick);
		};

		const startLoop = (): void => {
			if (!disposed && !reducedMotion.matches && !livePaused && !document.hidden && !rafId) {
				lastTs = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		};

		requestRedraw = () => {
			if (!disposed) draw(elapsed);
		};

		syncLoopState = () => {
			if (livePaused || document.hidden || reducedMotion.matches) stopLoop();
			else startLoop();
		};

		draw(0.4);
		startLoop();

		const onVisibility = (): void => {
			if (document.hidden) {
				stopLoop();
			} else if (!disposed) {
				draw(elapsed);
				startLoop();
			}
		};
		document.addEventListener('visibilitychange', onVisibility);

		return () => {
			disposed = true;
			requestRedraw = null;
			syncLoopState = null;
			stopLoop();
			ro.disconnect();
			canvas.removeEventListener('pointermove', onPointerMove);
			document.removeEventListener('visibilitychange', onVisibility);
			gl.bindBuffer(gl.ARRAY_BUFFER, null);
			gl.deleteBuffer(buffer);
			gl.deleteProgram(program);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			const loseCtx = gl.getExtension('WEBGL_lose_context');
			loseCtx?.loseContext();
		};
	};
</script>

<section class="optics-shell" aria-label="Speculum Optics liquid chrome WebGL2 stage">
	<div class="canvas-stage">
		{#if webglReady}
			<canvas
				class="chrome-canvas"
				aria-label="Interactive liquid chrome caustic field"
				{@attach attachChromeCanvas}
			></canvas>
		{:else}
			<div class="poster-fallback" role="img" aria-label="Static liquid chrome fallback surface">
				<span>WebGL2 unavailable — rendering deterministic OKLCH chrome fallback</span>
			</div>
		{/if}
	</div>

	<div class="hud-layer">
		<header class="hud-top">
			<div class="brand">
				<span class="kicker">TEMPUS TEARDOWN · 0 LEAKED RAFS</span>
				<h1>Speculum Optics</h1>
			</div>
			<button
				type="button"
				class="pause-btn"
				aria-pressed={isPaused}
				onclick={togglePaused}
			>
				{isPaused ? 'Resume Field' : 'Hold Frame'}
			</button>
		</header>

		<footer class="hud-bottom">
			<div class="preset-bar" role="group" aria-label="Refractive alloy presets">
				{#each PRESETS as preset, idx (preset.id)}
					<button
						type="button"
						class={['preset-btn', { 'is-active': idx === presetIndex }]}
						aria-pressed={idx === presetIndex}
						onclick={() => selectPreset(idx)}
					>
						<span>{preset.name}</span>
						<span class="meta">IOR {preset.ior.toFixed(2)}</span>
					</button>
				{/each}
			</div>

			<div class="telemetry">
				<span>DISP {activePreset.dispersion.toFixed(2)}</span>
				<span>VISC {activePreset.viscosity.toFixed(2)}</span>
				<span>CTX: WEBGL2</span>
			</div>
		</footer>
	</div>
</section>

<style>
	.optics-shell {
		--bg: oklch(0.11 0.01 255);
		--glass: oklch(0.16 0.014 255 / 0.72);
		--ink: oklch(0.95 0.008 240);
		--muted: oklch(0.75 0.016 240);
		--accent: oklch(0.82 0.09 225);
		--border: oklch(0.88 0.02 240 / 0.22);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		background: var(--bg);
		color: var(--ink);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
	}

	.optics-shell *,
	.optics-shell *::before,
	.optics-shell *::after {
		box-sizing: border-box;
	}

	.canvas-stage {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.chrome-canvas {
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
		background: radial-gradient(circle at 35% 30%, oklch(0.42 0.06 235), oklch(0.12 0.01 255));
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.85rem;
		text-align: center;
	}

	.hud-layer {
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

	.hud-top,
	.hud-bottom {
		pointer-events: auto;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.brand {
		padding: 0.85rem 1.15rem;
		border-radius: 8px;
		background: var(--glass);
		border: 1px solid var(--border);
		backdrop-filter: blur(12px);
	}

	.kicker {
		display: block;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--accent);
	}

	h1 {
		margin: 0.2rem 0 0;
		font-size: clamp(1.45rem, 3vw, 2.25rem);
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1.05;
	}

	.pause-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.65rem 1.1rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--glass);
		color: var(--ink);
		backdrop-filter: blur(12px);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.preset-bar {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 0.6rem;
		width: 100%;
		max-width: 38rem;
	}

	.preset-btn {
		min-height: 52px;
		min-width: 44px;
		padding: 0.65rem 0.9rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--glass);
		color: var(--ink);
		backdrop-filter: blur(12px);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.15rem;
		font-size: 0.88rem;
		cursor: pointer;
		text-align: left;
	}

	.preset-btn.is-active {
		border-color: var(--accent);
		background: oklch(0.26 0.05 235 / 0.82);
	}

	.meta {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.telemetry {
		display: flex;
		flex-wrap: wrap;
		gap: 0.85rem;
		padding: 0.75rem 1rem;
		border-radius: 8px;
		background: var(--glass);
		border: 1px solid var(--border);
		backdrop-filter: blur(12px);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.74rem;
		letter-spacing: 0.08em;
		color: var(--accent);
	}

	.pause-btn:focus-visible,
	.preset-btn:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}

	@media (hover: hover) and (pointer: fine) {
		.pause-btn:hover,
		.preset-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
