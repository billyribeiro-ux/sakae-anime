<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { mat4, vec3 } from 'gl-matrix';
	import { FRAG_SHADER, VERT_SHADER } from './prismShaders';

	interface ShaderMode {
		id: number;
		slug: string;
		label: string;
	}

	const MODES: readonly ShaderMode[] = [
		{ id: 0, slug: 'metaballs', label: 'METABALLS' },
		{ id: 1, slug: 'kaleidoscope', label: 'KALEIDOSCOPE' },
		{ id: 2, slug: 'truchet', label: 'TRUCHET' },
		{ id: 3, slug: 'film-burn', label: 'FILM BURN' },
		{ id: 4, slug: 'wave', label: 'WAVE CAUSTIC' }
	];

	let activeMode = $state(0);
	let symmetry = $state(8);
	let dispersion = $state(0.75);
	let isPlaying = $state(true);
	let camAzimuthDeg = $state(0);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	interface PrismEngine {
		setMode: (m: number) => void;
		setSymmetry: (s: number) => void;
		setDispersion: (d: number) => void;
		togglePlay: () => void;
	}

	let prism: PrismEngine | null = null;

	function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, src);
		gl.compileShader(shader);
		if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
			gl.deleteShader(shader);
			return null;
		}
		return shader;
	}

	const attachShaderCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const gl = canvas.getContext('webgl2', {
			antialias: false,
			alpha: false,
			powerPreference: 'high-performance'
		});
		if (!gl) {
			webglUnavailable = true;
			return;
		}

		const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
		const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
		if (!vs || !fs) {
			webglUnavailable = true;
			return;
		}

		const program = gl.createProgram();
		if (!program) {
			webglUnavailable = true;
			return;
		}
		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.linkProgram(program);
		gl.deleteShader(vs);
		gl.deleteShader(fs);

		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			gl.deleteProgram(program);
			webglUnavailable = true;
			return;
		}

		const vao = gl.createVertexArray();
		gl.bindVertexArray(vao);

		const uResolution = gl.getUniformLocation(program, 'uResolution');
		const uTime = gl.getUniformLocation(program, 'uTime');
		const uPointer = gl.getUniformLocation(program, 'uPointer');
		const uMode = gl.getUniformLocation(program, 'uMode');
		const uSymmetry = gl.getUniformLocation(program, 'uSymmetry');
		const uDispersion = gl.getUniformLocation(program, 'uDispersion');
		const uInvViewProj = gl.getUniformLocation(program, 'uInvViewProj');
		const uCamPos = gl.getUniformLocation(program, 'uCamPos');

		const viewMat = mat4.create();
		const projMat = mat4.create();
		const viewProj = mat4.create();
		const invViewProj = mat4.create();
		const camPos = vec3.fromValues(0, 0.35, 4.2);
		const targetPos = vec3.fromValues(0, 0, 0);
		const upVec = vec3.fromValues(0, 1, 0);

		let width = 800;
		let height = 600;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		let ptrX = 0;
		let ptrY = 0;
		let modeVal = 0;
		let symVal = 8;
		let dispVal = 0.75;
		let simTime = 1.4;
		let running = !reducedMotion;
		let rafId = 0;
		let destroyed = false;
		let lastTs = performance.now();
		let tickCount = 0;

		const resize = () => {
			const parent = canvas.parentElement;
			const w = Math.max(280, Math.round(parent?.clientWidth ?? window.innerWidth));
			const h = Math.max(280, Math.round(parent?.clientHeight ?? window.innerHeight));
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = Math.round(w * dpr);
			height = Math.round(h * dpr);
			canvas.width = width;
			canvas.height = height;
			gl.viewport(0, 0, width, height);
		};
		resize();

		const renderFrame = () => {
			const az = simTime * 0.34 + ptrX * 0.55;
			const elev = 0.3 + ptrY * 0.45;
			const radius = 4.15;
			vec3.set(
				camPos,
				Math.sin(az) * radius,
				Math.sin(elev) * 1.4,
				Math.cos(az) * radius
			);

			mat4.lookAt(viewMat, camPos, targetPos, upVec);
			mat4.perspective(projMat, Math.PI / 3.2, width / Math.max(height, 1), 0.1, 40.0);
			mat4.multiply(viewProj, projMat, viewMat);
			mat4.invert(invViewProj, viewProj);

			gl.useProgram(program);
			gl.bindVertexArray(vao);
			gl.uniform2f(uResolution, width, height);
			gl.uniform1f(uTime, simTime);
			gl.uniform2f(uPointer, ptrX, ptrY);
			gl.uniform1i(uMode, modeVal);
			gl.uniform1f(uSymmetry, symVal);
			gl.uniform1f(uDispersion, dispVal);
			gl.uniformMatrix4fv(uInvViewProj, false, invViewProj);
			gl.uniform3f(uCamPos, camPos[0], camPos[1], camPos[2]);

			gl.drawArrays(gl.TRIANGLES, 0, 3);

			tickCount += 1;
			if (tickCount % 8 === 0) {
				camAzimuthDeg = Math.round(((az * 180) / Math.PI) % 360);
			}
		};

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;
			if (running) {
				simTime += dt;
			}
			renderFrame();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) {
			renderFrame();
			isPlaying = false;
		} else {
			rafId = window.requestAnimationFrame(loop);
		}

		const onPointerMove = (ev: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			ptrX = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
			ptrY = -(((ev.clientY - rect.top) / rect.height) * 2 - 1);
			if (reducedMotion) renderFrame();
		};
		canvas.addEventListener('pointermove', onPointerMove);

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) renderFrame();
		});
		if (canvas.parentElement) ro.observe(canvas.parentElement);

		prism = {
			setMode: (m) => {
				modeVal = m;
				if (reducedMotion) renderFrame();
			},
			setSymmetry: (s) => {
				symVal = s;
				if (reducedMotion) renderFrame();
			},
			setDispersion: (d) => {
				dispVal = d;
				if (reducedMotion) renderFrame();
			},
			togglePlay: () => {
				if (reducedMotion) return;
				running = !running;
				isPlaying = running;
			}
		};

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			if (reducedMotion) {
				running = false;
				isPlaying = false;
				window.cancelAnimationFrame(rafId);
				rafId = 0;
				renderFrame();
			} else if (!rafId) {
				running = true;
				isPlaying = true;
				lastTs = performance.now();
				rafId = window.requestAnimationFrame(loop);
			}
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			destroyed = true;
			mq.removeEventListener('change', onMotionChange);
			canvas.removeEventListener('pointermove', onPointerMove);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			prism = null;
			gl.bindVertexArray(null);
			if (vao) gl.deleteVertexArray(vao);
			gl.deleteProgram(program);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function chooseMode(m: number) {
		activeMode = m;
		prism?.setMode(m);
	}

	function handleSymmetry(ev: Event) {
		const val = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(val)) {
			symmetry = val;
			prism?.setSymmetry(val);
		}
	}

	function handleDispersion(ev: Event) {
		const val = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(val)) {
			dispersion = val;
			prism?.setDispersion(val);
		}
	}
</script>

<main class="prism-bench">
	<div class="gl-wrap">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Spectra Optical Foundry chromatic plate">
				<p class="mono">SPECTRA OPTICAL FOUNDRY — ARCHIVAL PLATE</p>
			</div>
		{:else}
			<canvas class="shader-canvas" {@attach attachShaderCanvas}></canvas>
		{/if}
	</div>

	<header class="corner-title">
		<div class="brand-row">
			<span class="prism-dot" aria-hidden="true"></span>
			<span class="brand mono">SPECTRA OPTICAL FOUNDRY</span>
		</div>
		<p class="sub-line mono">
			<span>AZIMUTH {camAzimuthDeg}°</span>
			<span class="sep">·</span>
			<span class="violet">{MODES[activeMode]?.label ?? 'METABALLS'}</span>
		</p>
	</header>

	<div class="mode-float" role="tablist" aria-label="Optical refraction studies">
		{#each MODES as mode (mode.id)}
			<button
				type="button"
				role="tab"
				aria-selected={activeMode === mode.id}
				class={['mode-btn mono', { 'is-active': activeMode === mode.id }]}
				onclick={() => chooseMode(mode.id)}
			>
				{mode.label}
			</button>
		{/each}
	</div>

	<section class="vernier-bar" aria-label="Optical Refraction Controls">
		<label class="param-box">
			<span class="param-head mono">
				<span>SYMMETRY</span>
				<span class="violet">{symmetry}</span>
			</span>
			<input
				type="range"
				min="4"
				max="12"
				step="1"
				value={symmetry}
				oninput={handleSymmetry}
				class="prism-slider"
			/>
		</label>

		<label class="param-box">
			<span class="param-head mono">
				<span>DISPERSION</span>
				<span class="violet">{Math.round(dispersion * 100)}%</span>
			</span>
			<input
				type="range"
				min="0.1"
				max="1.5"
				step="0.05"
				value={dispersion}
				oninput={handleDispersion}
				class="prism-slider"
			/>
		</label>

		<button type="button" class="play-btn mono" onclick={() => prism?.togglePlay()}>
			{isPlaying ? 'STILL' : 'FLOW'}
		</button>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.02 280);
		color: oklch(0.95 0.015 280);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.prism-bench {
		--bg: oklch(0.11 0.02 280);
		--glass: oklch(0.14 0.024 282 / 0.78);
		--violet: oklch(0.82 0.14 302);
		--ink: oklch(0.95 0.015 280);
		--muted: oklch(0.7 0.025 280);
		--line: oklch(0.82 0.14 302 / 0.3);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--bg);
		color: var(--ink);
		overflow: hidden;
	}

	.prism-bench *,
	.prism-bench *::before,
	.prism-bench *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.violet {
		color: var(--violet);
	}

	.gl-wrap {
		position: absolute;
		inset: 0;
	}

	.shader-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		padding: 2rem;
	}

	.corner-title {
		position: absolute;
		top: 1.1rem;
		left: 1rem;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.brand-row {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.prism-dot {
		width: 0.52rem;
		height: 0.52rem;
		border-radius: 50%;
		background: var(--violet);
		box-shadow: 0 0 12px var(--violet);
	}

	.brand {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.sub-line {
		margin: 0;
		padding-left: 1rem;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--muted);
		display: inline-flex;
		gap: 0.45rem;
	}

	.sep {
		color: var(--line);
	}

	.mode-float {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 7.4rem;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.3rem;
	}

	.vernier-bar {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(14px);
		padding: 0.65rem 0.8rem;
		display: grid;
		grid-template-columns: 1fr 1fr auto;
		gap: 0.65rem;
		align-items: center;
	}

	.mode-btn,
	.play-btn {
		min-height: 44px;
		padding: 0.4rem 0.65rem;
		border: 1px solid var(--line);
		background: var(--glass);
		backdrop-filter: blur(12px);
		color: var(--ink);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.mode-btn.is-active,
	.play-btn {
		background: var(--violet);
		color: oklch(0.12 0.02 280);
		border-color: var(--violet);
	}

	.param-box {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.param-head {
		display: flex;
		justify-content: space-between;
		font-size: 0.58rem;
		letter-spacing: 0.1em;
		color: var(--muted);
		font-weight: 700;
	}

	.prism-slider {
		width: 100%;
		accent-color: var(--violet);
		cursor: pointer;
		min-height: 24px;
	}

	@media (hover: hover) and (pointer: fine) {
		.mode-btn:not(.is-active):hover {
			border-color: var(--violet);
			background: oklch(0.2 0.04 290 / 0.9);
		}
	}

	@media (min-width: 900px) {
		.corner-title {
			top: 1.75rem;
			left: 2rem;
		}

		.mode-float {
			top: 1.75rem;
			right: 2rem;
			left: auto;
			bottom: auto;
			display: inline-flex;
			gap: 0.3rem;
		}

		.vernier-bar {
			left: 2rem;
			right: auto;
			bottom: 1.75rem;
			width: 440px;
			padding: 0.7rem 0.95rem;
			gap: 1rem;
		}
	}
</style>
