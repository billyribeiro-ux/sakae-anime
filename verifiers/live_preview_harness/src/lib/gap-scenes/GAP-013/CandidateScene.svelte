<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { PRINT_FS, PRINT_VS } from './printShaders';

	interface PrintMode {
		id: number;
		label: string;
		note: string;
	}

	const MODES: readonly PrintMode[] = [
		{ id: 0, label: 'KUWAHARA OIL', note: 'Thick oil impasto brushwork across handmade linen' },
		{ id: 1, label: 'PENCIL SKETCH', note: 'Sobel edge detection with directional graphite cross-hatching' },
		{ id: 2, label: 'WATERCOLOR', note: 'Wet-edge pigment pooling and organic paper fiber bleed' },
		{ id: 3, label: 'HALFTONE', note: 'Rotated screen-print dot matrix on archival washi stock' },
		{ id: 4, label: 'ASCII MATRIX', note: 'Procedural 5×5 bitmap luminance glyph quantization' },
		{ id: 5, label: 'PIXELATE→SHARP', note: 'Progressive mosaic-to-focus optical resolution reveal' }
	];

	let activeMode = $state(0);
	let brushScale = $state(1.0);
	let inkContrast = $state(0.95);
	let revealProgress = $state(0.65);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	const activeMeta = $derived(MODES[activeMode] ?? MODES[0]);

	interface PressHandle {
		setMode: (m: number) => void;
		setScale: (v: number) => void;
		setContrast: (v: number) => void;
		replayReveal: () => void;
	}

	let press: PressHandle | null = null;

	function paintWoodblockMaster(): HTMLCanvasElement {
		const c = document.createElement('canvas');
		c.width = 1024;
		c.height = 640;
		const ctx = c.getContext('2d');
		if (!ctx) return c;

		// Warm ukiyo-e sky gradient
		const sky = ctx.createLinearGradient(0, 0, 0, 640);
		sky.addColorStop(0, '#1e354d');
		sky.addColorStop(0.36, '#52738c');
		sky.addColorStop(0.62, '#e4b885');
		sky.addColorStop(1, '#c97a54');
		ctx.fillStyle = sky;
		ctx.fillRect(0, 0, 1024, 640);

		// Crimson sun disc
		ctx.fillStyle = '#c84b36';
		ctx.beginPath();
		ctx.arc(700, 196, 86, 0, Math.PI * 2);
		ctx.fill();

		// Distant indigo mountain range
		ctx.fillStyle = '#263c52';
		ctx.beginPath();
		ctx.moveTo(0, 420);
		ctx.lineTo(180, 270);
		ctx.lineTo(350, 340);
		ctx.lineTo(540, 185);
		ctx.lineTo(740, 330);
		ctx.lineTo(920, 250);
		ctx.lineTo(1024, 340);
		ctx.lineTo(1024, 640);
		ctx.lineTo(0, 640);
		ctx.closePath();
		ctx.fill();

		// Snow-capped central peak
		ctx.fillStyle = '#f2eadc';
		ctx.beginPath();
		ctx.moveTo(540, 185);
		ctx.lineTo(476, 258);
		ctx.lineTo(516, 246);
		ctx.lineTo(540, 268);
		ctx.lineTo(568, 244);
		ctx.lineTo(608, 258);
		ctx.closePath();
		ctx.fill();

		// Coastal bay water with stylized wave bands
		ctx.fillStyle = '#1d3247';
		ctx.fillRect(0, 412, 1024, 228);

		for (let i = 0; i < 6; i++) {
			ctx.strokeStyle = i % 2 === 0 ? '#e8d8be' : '#7ea2b8';
			ctx.lineWidth = 5;
			ctx.beginPath();
			const baseY = 448 + i * 32;
			for (let x = 0; x <= 1024; x += 16) {
				const y = baseY + Math.sin(x * 0.025 + i * 1.1) * 11;
				if (x === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			}
			ctx.stroke();
		}

		// Vermilion arched wooden bridge in foreground
		ctx.strokeStyle = '#b9412c';
		ctx.lineWidth = 20;
		ctx.beginPath();
		ctx.moveTo(70, 565);
		ctx.quadraticCurveTo(380, 385, 690, 565);
		ctx.stroke();

		ctx.strokeStyle = '#241c17';
		ctx.lineWidth = 6;
		for (let p = 150; p <= 610; p += 76) {
			ctx.beginPath();
			ctx.moveTo(p, 495);
			ctx.lineTo(p, 640);
			ctx.stroke();
		}

		return c;
	}

	function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
		const s = gl.createShader(type);
		if (!s) return null;
		gl.shaderSource(s, src);
		gl.compileShader(s);
		if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
			gl.deleteShader(s);
			return null;
		}
		return s;
	}

	const attachPressCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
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

		const vs = compileShader(gl, gl.VERTEX_SHADER, PRINT_VS);
		const fs = compileShader(gl, gl.FRAGMENT_SHADER, PRINT_FS);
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

		const masterPlate = paintWoodblockMaster();
		const tex = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, tex);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, masterPlate);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

		const uTex = gl.getUniformLocation(program, 'uTex');
		const uResolution = gl.getUniformLocation(program, 'uResolution');
		const uTime = gl.getUniformLocation(program, 'uTime');
		const uMode = gl.getUniformLocation(program, 'uMode');
		const uScale = gl.getUniformLocation(program, 'uScale');
		const uContrast = gl.getUniformLocation(program, 'uContrast');
		const uReveal = gl.getUniformLocation(program, 'uReveal');

		let width = 800;
		let height = 600;
		let modeVal = 0;
		let scaleVal = 1.0;
		let contrastVal = 0.95;
		let revealVal = 0.0;
		let simTime = 0;
		let rafId = 0;
		let destroyed = false;
		let lastTs = performance.now();

		const resize = () => {
			const p = canvas.parentElement;
			const w = Math.max(280, Math.round(p?.clientWidth ?? window.innerWidth));
			const h = Math.max(280, Math.round(p?.clientHeight ?? window.innerHeight));
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = Math.round(w * dpr);
			height = Math.round(h * dpr);
			canvas.width = width;
			canvas.height = height;
			gl.viewport(0, 0, width, height);
		};
		resize();

		const draw = () => {
			gl.useProgram(program);
			gl.bindVertexArray(vao);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, tex);
			gl.uniform1i(uTex, 0);
			gl.uniform2f(uResolution, width, height);
			gl.uniform1f(uTime, simTime);
			gl.uniform1i(uMode, modeVal);
			gl.uniform1f(uScale, scaleVal);
			gl.uniform1f(uContrast, contrastVal);
			gl.uniform1f(uReveal, revealVal);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;
			simTime += dt;
			if (modeVal === 5 && revealVal < 1) {
				revealVal = Math.min(1, revealVal + dt * 0.42);
				revealProgress = revealVal;
			}
			draw();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) {
			revealVal = 0.85;
			revealProgress = 0.85;
			draw();
		} else {
			rafId = window.requestAnimationFrame(loop);
		}

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) draw();
		});
		if (canvas.parentElement) ro.observe(canvas.parentElement);

		press = {
			setMode: (m) => {
				modeVal = m;
				if (m === 5) {
					revealVal = reducedMotion ? 0.85 : 0.05;
					revealProgress = revealVal;
				}
				if (reducedMotion) draw();
			},
			setScale: (v) => {
				scaleVal = v;
				if (reducedMotion) draw();
			},
			setContrast: (v) => {
				contrastVal = v;
				if (reducedMotion) draw();
			},
			replayReveal: () => {
				modeVal = 5;
				activeMode = 5;
				revealVal = reducedMotion ? 0.85 : 0.02;
				revealProgress = revealVal;
				if (reducedMotion) draw();
			}
		};

		return () => {
			destroyed = true;
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			press = null;
			gl.bindVertexArray(null);
			if (vao) gl.deleteVertexArray(vao);
			if (tex) gl.deleteTexture(tex);
			gl.deleteProgram(program);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function chooseMode(id: number) {
		activeMode = id;
		press?.setMode(id);
	}

	function handleScale(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			brushScale = v;
			press?.setScale(v);
		}
	}

	function handleContrast(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			inkContrast = v;
			press?.setContrast(v);
		}
	}
</script>

<main class="press-studio">
	<div class="plate-wrap">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Atelier Hokusai Press woodblock plate">
				<p class="mono">ATELIER HOKUSAI PRESS — ARCHIVAL EDITION</p>
			</div>
		{:else}
			<canvas class="press-canvas" {@attach attachPressCanvas}></canvas>
		{/if}
	</div>

	<header class="press-seal-title">
		<span class="seal" aria-hidden="true">版</span>
		<div class="seal-copy">
			<span class="brand mono">ATELIER HOKUSAI PRESS</span>
			<span class="edition-sub mono">{activeMeta.label}{#if activeMode === 5} · {Math.round(revealProgress * 100)}%{/if}</span>
		</div>
	</header>

	<aside class="print-plaque" aria-label="Woodblock Print Controls">
		<p class="dock-note">{activeMeta.note}</p>

		<div class="mode-strip" role="tablist" aria-label="Print medium impressions">
			{#each MODES as m (m.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeMode === m.id}
					class={['press-btn mono', { 'is-active': activeMode === m.id }]}
					onclick={() => chooseMode(m.id)}
				>
					{m.label}
				</button>
			{/each}
		</div>

		<div class="controls-strip">
			<label class="ctrl-item">
				<span class="ctrl-head mono">
					<span>GRAIN SCALE</span>
					<span class="crimson">{brushScale.toFixed(2)}</span>
				</span>
				<input
					type="range"
					min="0.5"
					max="1.8"
					step="0.05"
					value={brushScale}
					oninput={handleScale}
					class="press-slider"
				/>
			</label>

			<label class="ctrl-item">
				<span class="ctrl-head mono">
					<span>INK DENSITY</span>
					<span class="crimson">{Math.round(inkContrast * 100)}%</span>
				</span>
				<input
					type="range"
					min="0.4"
					max="1.6"
					step="0.05"
					value={inkContrast}
					oninput={handleContrast}
					class="press-slider"
				/>
			</label>

			<button type="button" class="press-btn primary mono" onclick={() => press?.replayReveal()}>
				RESTORE PLATE
			</button>
		</div>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.18 0.015 55);
		color: oklch(0.95 0.014 82);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.press-studio {
		--ink: oklch(0.16 0.014 55);
		--glass: oklch(0.95 0.015 84 / 0.88);
		--washi: oklch(0.95 0.015 84);
		--crimson: oklch(0.5 0.175 28);
		--muted: oklch(0.42 0.015 65);
		--line: oklch(0.16 0.014 55 / 0.22);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--ink);
		color: var(--ink);
		overflow: hidden;
	}

	.press-studio *,
	.press-studio *::before,
	.press-studio *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.crimson {
		color: var(--crimson);
	}

	.plate-wrap {
		position: absolute;
		inset: 0;
	}

	.press-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		color: var(--washi);
		padding: 2rem;
	}

	.press-seal-title {
		position: absolute;
		top: 1rem;
		left: 1rem;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.5rem 0.78rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(10px);
		pointer-events: none;
	}

	.seal {
		width: 1.5rem;
		height: 1.5rem;
		border: 1.5px solid var(--crimson);
		color: var(--crimson);
		display: grid;
		place-items: center;
		font-size: 0.82rem;
		flex-shrink: 0;
	}

	.seal-copy {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.brand {
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.12em;
	}

	.edition-sub {
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		color: var(--crimson);
		font-weight: 700;
	}

	.print-plaque {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(12px);
		padding: 0.8rem;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.dock-note {
		margin: 0;
		font-size: 0.74rem;
		line-height: 1.45;
		color: var(--muted);
	}

	.mode-strip {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.3rem;
	}

	.controls-strip {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.ctrl-item {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.ctrl-head {
		display: flex;
		justify-content: space-between;
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		color: var(--muted);
		font-weight: 700;
	}

	.press-slider {
		width: 100%;
		accent-color: var(--crimson);
		cursor: pointer;
		min-height: 26px;
	}

	.press-btn {
		min-height: 44px;
		padding: 0.42rem 0.5rem;
		border: 1px solid var(--line);
		background: var(--washi);
		color: var(--ink);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.press-btn.is-active,
	.press-btn.primary {
		background: var(--ink);
		color: var(--washi);
		border-color: var(--ink);
	}

	@media (hover: hover) and (pointer: fine) {
		.press-btn:not(.is-active):not(.primary):hover {
			border-color: var(--crimson);
			background: oklch(0.9 0.02 80);
		}
	}

	@media (min-width: 900px) {
		.press-seal-title {
			top: 1.75rem;
			left: 2rem;
		}

		.print-plaque {
			top: 1.75rem;
			right: 2rem;
			left: auto;
			bottom: auto;
			width: 268px;
			padding: 1rem;
			gap: 0.75rem;
		}

		.mode-strip {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
