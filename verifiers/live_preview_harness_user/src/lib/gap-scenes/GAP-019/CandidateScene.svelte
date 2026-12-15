<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { mat4, vec3 } from 'gl-matrix';

	const VS = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
	vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
	vUv = p * 0.5 + 0.5;
	gl_Position = vec4(p, 0.0, 1.0);
}
`;

	const FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uFolds;
uniform float uIndex;
uniform int uWeave;
uniform vec2 uPointer;
uniform mat4 uViewProj;

float hash21(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

vec3 chromePalette(float t) {
	vec3 a = vec3(0.08, 0.12, 0.18);
	vec3 b = vec3(0.32, 0.42, 0.54);
	vec3 c = vec3(1.0, 1.0, 1.0);
	vec3 d = vec3(0.02, 0.14, 0.28);
	return a + b * cos(6.28318 * (c * t + d));
}

void main() {
	vec2 uv = (vUv - 0.5) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
	vec4 cam = uViewProj * vec4(uv, 0.0, 1.0);
	vec2 p = uv + cam.xy * 0.06 + (uPointer - 0.5) * 0.18;

	// Kaleidoscopic angular fold
	float r = length(p);
	float ang = atan(p.y, p.x);
	float sector = 6.2831853 / max(uFolds, 3.0);
	ang = mod(ang + uTime * 0.14, sector);
	ang = abs(ang - sector * 0.5);
	vec2 kp = vec2(cos(ang), sin(ang)) * r;

	float field = 0.0;
	if (uWeave == 0) {
		// Caustic silk ribbons
		vec2 q = kp * 5.2;
		for (int i = 0; i < 4; i++) {
			float fi = float(i) + 1.0;
			q += vec2(sin(q.y * 1.4 + uTime * 0.65 * fi), cos(q.x * 1.3 - uTime * 0.55 * fi)) * (0.42 / fi);
		}
		field = sin(q.x * 2.2 + q.y * 1.8) * 0.5 + 0.5;
	} else {
		// Refractive Truchet optical weave
		vec2 g = kp * 6.5 + vec2(uTime * 0.25, -uTime * 0.18);
		vec2 id = floor(g);
		vec2 gv = fract(g) - 0.5;
		if (hash21(id) < 0.5) gv.x = -gv.x;
		float d1 = abs(length(gv - 0.5) - 0.5);
		float d2 = abs(length(gv + 0.5) - 0.5);
		float band = min(d1, d2);
		field = smoothstep(0.18, 0.02, band);
	}

	float spec = pow(clamp(field, 0.0, 1.0), 4.0) * 1.15;
	float rim = exp(-r * 1.65);

	vec3 base = chromePalette(field * 0.85 * uIndex + r * 0.35 + uTime * 0.08);
	vec3 silver = vec3(0.86, 0.94, 1.0) * spec;
	vec3 col = mix(vec3(0.03, 0.05, 0.08), base, 0.72 + 0.28 * rim) + silver * (0.65 + 0.35 * uIndex);

	float vig = 1.0 - dot(uv, uv) * 0.55;
	fragColor = vec4(max(col * vig, 0.0), 1.0);
}
`;

	let weaveMode = $state<0 | 1>(0);
	let folds = $state(8);
	let refractiveIndex = $state(1.1);
	let isFlowing = $state(true);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	interface LoomHandle {
		setWeave: (m: 0 | 1) => void;
		setFolds: (f: number) => void;
		setIndex: (v: number) => void;
		toggle: () => void;
	}

	let loom: LoomHandle | null = null;

	const attachLoom: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
		if (!gl) {
			webglUnavailable = true;
			return;
		}

		const mkShader = (type: number, src: string) => {
			const s = gl.createShader(type);
			if (!s) return null;
			gl.shaderSource(s, src);
			gl.compileShader(s);
			if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
				gl.deleteShader(s);
				return null;
			}
			return s;
		};

		const vs = mkShader(gl.VERTEX_SHADER, VS);
		const fs = mkShader(gl.FRAGMENT_SHADER, FS);
		const prog = gl.createProgram();
		if (!vs || !fs || !prog) {
			webglUnavailable = true;
			return;
		}
		gl.attachShader(prog, vs);
		gl.attachShader(prog, fs);
		gl.linkProgram(prog);
		gl.deleteShader(vs);
		gl.deleteShader(fs);
		if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
			gl.deleteProgram(prog);
			webglUnavailable = true;
			return;
		}

		const vao = gl.createVertexArray();
		gl.bindVertexArray(vao);

		const proj = mat4.create();
		const view = mat4.create();
		const vp = mat4.create();
		const eye = vec3.create();
		const center = vec3.fromValues(0, 0, 0);
		const up = vec3.fromValues(0, 1, 0);

		let w = 800;
		let h = 600;
		let t = 0.8;
		let curWeave: 0 | 1 = 0;
		let curFolds = 8;
		let curIndex = 1.1;
		let ptrX = 0.5;
		let ptrY = 0.5;
		let flowing = !reducedMotion;
		let rafId = 0;
		let destroyed = false;
		let lastTs = performance.now();

		const resize = () => {
			const p = canvas.parentElement;
			const cw = Math.max(280, Math.round(p?.clientWidth ?? window.innerWidth));
			const ch = Math.max(280, Math.round(p?.clientHeight ?? window.innerHeight));
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = Math.round(cw * dpr);
			h = Math.round(ch * dpr);
			canvas.width = w;
			canvas.height = h;
		};
		resize();

		const draw = () => {
			mat4.perspective(proj, Math.PI / 3, w / Math.max(h, 1), 0.1, 40);
			vec3.set(eye, Math.sin(t * 0.4) * 1.8, Math.cos(t * 0.32) * 1.1, 4.2);
			mat4.lookAt(view, eye, center, up);
			mat4.multiply(vp, proj, view);

			gl.viewport(0, 0, w, h);
			gl.useProgram(prog);
			gl.bindVertexArray(vao);
			gl.uniform2f(gl.getUniformLocation(prog, 'uRes'), w, h);
			gl.uniform1f(gl.getUniformLocation(prog, 'uTime'), t);
			gl.uniform1f(gl.getUniformLocation(prog, 'uFolds'), curFolds);
			gl.uniform1f(gl.getUniformLocation(prog, 'uIndex'), curIndex);
			gl.uniform1i(gl.getUniformLocation(prog, 'uWeave'), curWeave);
			gl.uniform2f(gl.getUniformLocation(prog, 'uPointer'), ptrX, ptrY);
			gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'uViewProj'), false, vp);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;
			if (flowing) t += dt;
			draw();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) {
			draw();
			isFlowing = false;
		} else {
			rafId = window.requestAnimationFrame(loop);
		}

		const onMove = (ev: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			ptrX = (ev.clientX - rect.left) / rect.width;
			ptrY = 1 - (ev.clientY - rect.top) / rect.height;
		};
		canvas.addEventListener('pointermove', onMove);

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) draw();
		});
		if (canvas.parentElement) ro.observe(canvas.parentElement);

		loom = {
			setWeave: (m) => {
				curWeave = m;
				if (reducedMotion) draw();
			},
			setFolds: (f) => {
				curFolds = f;
				if (reducedMotion) draw();
			},
			setIndex: (v) => {
				curIndex = v;
				if (reducedMotion) draw();
			},
			toggle: () => {
				if (reducedMotion) return;
				flowing = !flowing;
				isFlowing = flowing;
			}
		};

		return () => {
			destroyed = true;
			canvas.removeEventListener('pointermove', onMove);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			loom = null;
			gl.bindVertexArray(null);
			if (vao) gl.deleteVertexArray(vao);
			gl.deleteProgram(prog);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function chooseWeave(m: 0 | 1) {
		weaveMode = m;
		loom?.setWeave(m);
	}

	function handleFolds(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			folds = v;
			loom?.setFolds(v);
		}
	}

	function handleIndex(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			refractiveIndex = v;
			loom?.setIndex(v);
		}
	}
</script>

<main class="loom-stage">
	<div class="gl-layer">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Maison Prisme optical silk archive">
				<p class="mono">MAISON PRISME — ARCHIVAL OPTICAL PLATE</p>
			</div>
		{:else}
			<canvas class="loom-canvas" {@attach attachLoom}></canvas>
		{/if}
	</div>

	<header class="house-tag">
		<p class="kicker mono">MAISON PRISME · ANTWERP</p>
		<h1 class="house-title">{weaveMode === 0 ? 'Caustic Silk' : 'Refractive Weave'}</h1>
	</header>

	<aside class="loom-bar" aria-label="Optical Weave Controls">
		<div class="weave-pair" role="tablist" aria-label="Optical weave pattern">
			<button
				type="button"
				role="tab"
				aria-selected={weaveMode === 0}
				class={['bar-btn mono', { 'is-active': weaveMode === 0 }]}
				onclick={() => chooseWeave(0)}
			>
				CAUSTIC SILK
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={weaveMode === 1}
				class={['bar-btn mono', { 'is-active': weaveMode === 1 }]}
				onclick={() => chooseWeave(1)}
			>
				TRUCHET LOOM
			</button>
		</div>

		<label class="ctrl-item mono">
			<span>FOLDS {folds}</span>
			<input type="range" min="4" max="14" step="1" value={folds} oninput={handleFolds} class="chrome-range" />
		</label>

		<label class="ctrl-item mono">
			<span>INDEX {refractiveIndex.toFixed(2)}</span>
			<input type="range" min="0.5" max="1.8" step="0.05" value={refractiveIndex} oninput={handleIndex} class="chrome-range" />
		</label>

		<button type="button" class="bar-btn primary mono" onclick={() => loom?.toggle()}>
			{isFlowing ? 'STILL' : 'WEAVE'}
		</button>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.018 245);
		color: oklch(0.95 0.012 225);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.loom-stage {
		--void: oklch(0.1 0.018 245);
		--glass: oklch(0.12 0.02 245 / 0.72);
		--chrome: oklch(0.86 0.08 220);
		--ink: oklch(0.95 0.012 225);
		--muted: oklch(0.7 0.02 230);
		--line: oklch(0.86 0.08 220 / 0.25);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--void);
		color: var(--ink);
		overflow: hidden;
	}

	.loom-stage *,
	.loom-stage *::before,
	.loom-stage *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.gl-layer {
		position: absolute;
		inset: 0;
	}

	.loom-canvas {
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

	.house-tag {
		position: absolute;
		top: 1rem;
		left: 1rem;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding: 0.65rem 0.9rem;
		background: oklch(0.1 0.018 245 / 0.62);
		border: 1px solid oklch(0.86 0.08 220 / 0.2);
		backdrop-filter: blur(12px);
	}

	.kicker {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.16em;
		color: var(--chrome);
		font-weight: 700;
	}

	.house-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.45rem, 3.8vw, 2.3rem);
		line-height: 1.06;
	}

	.loom-bar {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(16px);
		padding: 0.65rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
	}

	.weave-pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.3rem;
		flex: 1 1 200px;
	}

	.bar-btn {
		min-height: 44px;
		padding: 0.4rem 0.65rem;
		border: 1px solid var(--line);
		background: oklch(0.11 0.018 245 / 0.75);
		color: var(--ink);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.bar-btn.is-active,
	.bar-btn.primary {
		background: var(--chrome);
		color: oklch(0.1 0.018 245);
		border-color: var(--chrome);
	}

	.ctrl-item {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.6rem;
		letter-spacing: 0.08em;
		color: var(--muted);
		flex: 1 1 130px;
	}

	.chrome-range {
		flex: 1;
		accent-color: var(--chrome);
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.bar-btn:not(.is-active):not(.primary):hover {
			border-color: var(--chrome);
			background: oklch(0.2 0.03 240 / 0.9);
		}
	}

	@media (min-width: 900px) {
		.house-tag {
			top: 2rem;
			left: 2.25rem;
		}

		.loom-bar {
			left: 2.25rem;
			right: auto;
			bottom: 2rem;
			flex-wrap: nowrap;
			padding: 0.55rem 0.75rem;
			gap: 0.85rem;
		}

		.weave-pair {
			display: inline-flex;
			flex: 0 0 auto;
		}

		.ctrl-item {
			flex: 0 0 145px;
		}
	}
</style>
