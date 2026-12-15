<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { FRAG_SRC, VERT_SRC } from './raymarchShader';

	interface SculptureForm {
		readonly index: number;
		readonly roman: string;
		readonly title: string;
		readonly subtitle: string;
		readonly material: string;
	}

	const FORMS: readonly SculptureForm[] = [
		{
			index: 0,
			roman: 'I',
			title: 'Möbius Torus',
			subtitle: 'Continuous harmonic ring with dichroic thin-film dispersion',
			material: 'Borosilicate · 1.48 nD'
		},
		{
			index: 1,
			roman: 'II',
			title: 'Gyroid Vault',
			subtitle: 'Triply periodic minimal surface cast in optical crystal',
			material: 'Fused Silica · 1.46 nD'
		},
		{
			index: 2,
			roman: 'III',
			title: 'Mercury Orbit',
			subtitle: 'Seven coalescing liquid-rhodium spheres in zero gravity',
			material: 'Liquid Rhodium · Specular'
		},
		{
			index: 3,
			roman: 'IV',
			title: 'Fluted Helix',
			subtitle: 'Five-channel twisted prism monolith under studio softboxes',
			material: 'Lead Crystal · 1.54 nD'
		}
	];

	let activeForm = $state(0);
	let dispersion = $state(1.0);
	let darkStudio = $state(false);
	let paused = $state(false);
	let webglUnavailable = $state(false);

	const currentForm = $derived(FORMS[activeForm]);

	const attachRaymarchCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
		const gl = canvas.getContext('webgl2', {
			antialias: false,
			alpha: false,
			powerPreference: 'high-performance'
		});

		if (!gl) {
			webglUnavailable = true;
			return () => {};
		}

		function compile(type: number, src: string): WebGLShader | null {
			const shader = gl!.createShader(type);
			if (!shader) return null;
			gl!.shaderSource(shader, src);
			gl!.compileShader(shader);
			if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
				gl!.deleteShader(shader);
				return null;
			}
			return shader;
		}

		const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
		const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
		const prog = gl.createProgram();
		if (!vs || !fs || !prog) {
			webglUnavailable = true;
			return () => {};
		}

		gl.attachShader(prog, vs);
		gl.attachShader(prog, fs);
		gl.linkProgram(prog);
		if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
			webglUnavailable = true;
			return () => {};
		}

		const vao = gl.createVertexArray();
		gl.bindVertexArray(vao);
		gl.useProgram(prog);

		const uResolution = gl.getUniformLocation(prog, 'uResolution');
		const uTime = gl.getUniformLocation(prog, 'uTime');
		const uPointer = gl.getUniformLocation(prog, 'uPointer');
		const uForm = gl.getUniformLocation(prog, 'uForm');
		const uDispersion = gl.getUniformLocation(prog, 'uDispersion');
		const uDarkStudio = gl.getUniformLocation(prog, 'uDarkStudio');

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let pointerTargetX = 0;
		let pointerTargetY = 0;
		let pointerX = 0;
		let pointerY = 0;
		let darkSmooth = darkStudio ? 1 : 0;
		let elapsed = 2.4;
		let lastTs = performance.now();
		let rafId = 0;

		function resize(): void {
			const rect = canvas.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
			const w = Math.max(2, Math.floor(rect.width * dpr));
			const h = Math.max(2, Math.floor(rect.height * dpr));
			if (canvas.width !== w || canvas.height !== h) {
				canvas.width = w;
				canvas.height = h;
			}
			gl!.viewport(0, 0, w, h);
		}

		const ro = new ResizeObserver(resize);
		ro.observe(canvas);
		resize();

		function onPointerMove(ev: PointerEvent): void {
			const rect = canvas.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			pointerTargetX = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
			pointerTargetY = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
		}

		window.addEventListener('pointermove', onPointerMove, { passive: true });

		function renderFrame(now: number): void {
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;

			if (!paused && !reduced) {
				elapsed += dt;
			}

			pointerX += (pointerTargetX - pointerX) * 0.08;
			pointerY += (pointerTargetY - pointerY) * 0.08;
			const targetDark = darkStudio ? 1 : 0;
			darkSmooth += (targetDark - darkSmooth) * 0.1;

			gl!.useProgram(prog);
			gl!.bindVertexArray(vao);
			gl!.uniform2f(uResolution, canvas.width, canvas.height);
			gl!.uniform1f(uTime, elapsed);
			gl!.uniform2f(uPointer, pointerX, pointerY);
			gl!.uniform1f(uForm, activeForm);
			gl!.uniform1f(uDispersion, dispersion);
			gl!.uniform1f(uDarkStudio, darkSmooth);
			gl!.drawArrays(gl!.TRIANGLES, 0, 3);

			rafId = requestAnimationFrame(renderFrame);
		}

		rafId = requestAnimationFrame(renderFrame);

		return () => {
			cancelAnimationFrame(rafId);
			ro.disconnect();
			window.removeEventListener('pointermove', onPointerMove);
			gl.bindVertexArray(null);
			if (vao) gl.deleteVertexArray(vao);
			gl.deleteProgram(prog);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			const loseCtx = gl.getExtension('WEBGL_lose_context');
			loseCtx?.loseContext();
		};
	};
</script>

<main class={['sculpture-stage', { 'is-dark': darkStudio }]}>
	{#if !webglUnavailable}
		<canvas
			{@attach attachRaymarchCanvas}
			class="sculpture-canvas"
			aria-label={`Interactive optical glass sculpture: ${currentForm.title}`}
		></canvas>
	{:else}
		<div class="fallback-poster" role="img" aria-label="Optical glass sculpture fallback">
			<div class="fallback-orb"></div>
		</div>
	{/if}

	<header class="gallery-header">
		<div class="house-mark">
			<span class="house-name">MAISON VERRE · MILANO</span>
			<span class="house-sub">OPTICAL GLASS ATELIER · COLLECTION IV</span>
		</div>

		<div class="lighting-switch" role="group" aria-label="Studio lighting mood">
			<button
				type="button"
				class={['mood-btn', { 'is-active': !darkStudio }]}
				onclick={() => (darkStudio = false)}
			>
				Alabaster
			</button>
			<button
				type="button"
				class={['mood-btn', { 'is-active': darkStudio }]}
				onclick={() => (darkStudio = true)}
			>
				Obsidian
			</button>
			<button
				type="button"
				class={['mood-btn', { 'is-active': paused }]}
				onclick={() => (paused = !paused)}
				aria-pressed={paused}
			>
				{paused ? 'Resume' : 'Still'}
			</button>
		</div>
	</header>

	<aside class="editorial-plaque">
		<span class="plaque-index">FORM {currentForm.roman} / IV · {currentForm.material}</span>
		<h1 class="plaque-title">{currentForm.title}</h1>
		<p class="plaque-desc">{currentForm.subtitle}</p>
	</aside>

	<footer class="gallery-footer">
		<div class="form-selector" role="tablist" aria-label="Sculpture forms">
			{#each FORMS as form (form.index)}
				<button
					type="button"
					role="tab"
					aria-selected={activeForm === form.index}
					class={['form-tab', { 'is-active': activeForm === form.index }]}
					onclick={() => (activeForm = form.index)}
				>
					<span class="form-roman">{form.roman}</span>
					<span class="form-label">{form.title}</span>
				</button>
			{/each}
		</div>

		<label class="dispersion-control">
			<span class="disp-label">DISPERSION</span>
			<input
				type="range"
				min="0.2"
				max="1.8"
				step="0.05"
				value={dispersion}
				oninput={(e) => (dispersion = Number((e.currentTarget as HTMLInputElement).value))}
			/>
			<span class="disp-val">{dispersion.toFixed(2)}</span>
		</label>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.006 85);
		color: oklch(0.16 0.015 260);
	}

	.sculpture-stage {
		--fg: oklch(0.16 0.015 260);
		--fg-muted: oklch(0.42 0.015 260);
		--surface: oklch(0.985 0.004 85 / 0.72);
		--border: oklch(0.16 0.015 260 / 0.14);
		--accent: oklch(0.42 0.15 264);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		overflow: hidden;
		color: var(--fg);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
	}

	.sculpture-stage.is-dark {
		--fg: oklch(0.95 0.008 250);
		--fg-muted: oklch(0.72 0.014 250);
		--surface: oklch(0.12 0.018 258 / 0.62);
		--border: oklch(0.95 0.008 250 / 0.16);
		--accent: oklch(0.76 0.12 248);
	}

	.sculpture-canvas,
	.fallback-poster {
		position: fixed;
		inset: 0;
		width: 100%;
		height: 100%;
		display: block;
	}

	.fallback-poster {
		display: grid;
		place-items: center;
		background: oklch(0.94 0.008 250);
	}

	.fallback-orb {
		width: 240px;
		height: 240px;
		border-radius: 50%;
		background: radial-gradient(circle at 35% 30%, oklch(0.99 0.01 250), oklch(0.78 0.07 255));
	}

	.gallery-header {
		position: relative;
		z-index: 3;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: 1rem 1.15rem;
		pointer-events: none;
	}

	.house-mark {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
	}

	.house-name {
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.2em;
	}

	.house-sub {
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		color: var(--fg-muted);
	}

	.lighting-switch {
		display: flex;
		gap: 0.35rem;
		pointer-events: auto;
	}

	.mood-btn {
		min-height: 44px;
		padding: 0 0.85rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--surface);
		backdrop-filter: blur(14px);
		color: var(--fg);
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.65rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		cursor: pointer;
		transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
	}

	.mood-btn.is-active {
		background: var(--fg);
		border-color: var(--fg);
		color: oklch(0.98 0.005 85);
	}

	.sculpture-stage.is-dark .mood-btn.is-active {
		color: oklch(0.11 0.015 258);
	}

	.editorial-plaque {
		position: relative;
		z-index: 3;
		padding: 0.5rem 1.15rem;
		max-width: 360px;
		pointer-events: none;
	}

	.plaque-index {
		display: block;
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--accent);
		margin-bottom: 0.35rem;
	}

	.plaque-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(2.1rem, 7vw, 3.6rem);
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	.plaque-desc {
		margin: 0.45rem 0 0;
		font-size: 0.84rem;
		line-height: 1.48;
		color: var(--fg-muted);
	}

	.gallery-footer {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 4;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 0.9rem 1.15rem 1.1rem;
		pointer-events: none;
	}

	.form-selector {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.4rem;
		pointer-events: auto;
	}

	.form-tab {
		min-height: 44px;
		padding: 0.45rem 0.85rem;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--surface);
		backdrop-filter: blur(14px);
		color: var(--fg);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
		cursor: pointer;
		transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
	}

	.form-tab.is-active {
		background: var(--fg);
		border-color: var(--fg);
		color: oklch(0.98 0.005 85);
	}

	.sculpture-stage.is-dark .form-tab.is-active {
		color: oklch(0.11 0.015 258);
	}

	.form-roman {
		font-family: Georgia, 'Times New Roman', serif;
		font-style: italic;
		opacity: 0.75;
	}

	.dispersion-control {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0.45rem 0.95rem;
		min-height: 44px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--surface);
		backdrop-filter: blur(14px);
		pointer-events: auto;
		width: fit-content;
	}

	.disp-label,
	.disp-val {
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.13em;
		color: var(--fg-muted);
	}

	.disp-val {
		color: var(--fg);
		min-width: 2.4rem;
		text-align: right;
	}

	.dispersion-control input[type='range'] {
		width: 110px;
		accent-color: var(--accent);
		cursor: pointer;
	}

	@media (min-width: 768px) {
		.gallery-header {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			padding: 1.4rem 2rem;
		}

		.editorial-plaque {
			position: fixed;
			top: 5.5rem;
			left: 2rem;
			padding: 0;
		}

		.gallery-footer {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			padding: 1.4rem 2rem;
		}

		.form-selector {
			display: flex;
			flex-wrap: nowrap;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.mood-btn:not(.is-active):hover,
		.form-tab:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
