<script lang="ts">
	import type { Attachment } from 'svelte/attachments';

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
uniform int uMode;
uniform float uDensity;
uniform float uGrain;

float hash21(vec2 p) {
	p = fract(p * vec2(234.34, 435.345));
	p += dot(p, p + 34.23);
	return fract(p.x * p.y);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	float a = hash21(i);
	float b = hash21(i + vec2(1.0, 0.0));
	float c = hash21(i + vec2(0.0, 1.0));
	float d = hash21(i + vec2(1.0, 1.0));
	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
	float v = 0.0;
	float a = 0.5;
	for (int i = 0; i < 4; i++) {
		v += a * noise(p);
		p *= 2.04;
		a *= 0.5;
	}
	return v;
}

void main() {
	float aspect = uRes.x / max(uRes.y, 1.0);
	vec2 uv = vUv;
	vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

	// Procedural misty mountain silhouettes + drifting ink fog
	float mist = fbm(vec2(p.x * 2.4 + uTime * 0.06, p.y * 3.1));
	float ridge1 = 0.34 + 0.14 * fbm(vec2(p.x * 1.9 + 2.4, 0.4));
	float ridge2 = 0.52 + 0.16 * fbm(vec2(p.x * 1.3 - 1.7, 1.2));
	float ridge3 = 0.68 + 0.12 * fbm(vec2(p.x * 0.9 + 5.1, 2.3));

	float ink = 0.0;
	ink = max(ink, smoothstep(ridge3 + 0.015, ridge3 - 0.025, uv.y) * 0.28);
	ink = max(ink, smoothstep(ridge2 + 0.012, ridge2 - 0.02, uv.y) * 0.56);
	ink = max(ink, smoothstep(ridge1 + 0.008, ridge1 - 0.018, uv.y) * 0.92);
	ink = clamp(ink * (0.72 + 0.42 * mist) * uDensity, 0.0, 1.0);

	// Vermilion sun seal
	float sunD = length(p - vec2(0.24 * aspect, 0.74));
	float sunMask = smoothstep(0.11, 0.102, sunD);

	// Handmade washi paper fiber texture
	float fiber = (fbm(uv * vec2(120.0, 90.0)) - 0.5) * 0.08 * uGrain;
	vec3 washi = vec3(0.945, 0.925, 0.885) + fiber;
	vec3 sumi = vec3(0.11, 0.115, 0.125);
	vec3 sealRed = vec3(0.76, 0.24, 0.18);

	vec3 col;
	if (uMode == 0) {
		// Wet Sumi-e ink wash
		float bleed = fbm(uv * 16.0 + vec2(uTime * 0.08, -uTime * 0.05)) * 0.18;
		col = mix(washi, sumi, smoothstep(0.06, 0.92, ink + bleed * ink));
		col = mix(col, sealRed, sunMask * 0.88);
	} else if (uMode == 1) {
		// Rotary Ben-Day screen halftone
		float cells = 58.0;
		vec2 st = vec2(uv.x * aspect, uv.y) * cells;
		vec2 gv = fract(st) - 0.5;
		float dotR = sqrt(ink) * 0.48;
		float mask = smoothstep(dotR + 0.04, dotR - 0.04, length(gv));
		col = mix(washi, sumi, mask);
		col = mix(col, sealRed, sunMask * 0.9);
	} else {
		// Fine drypoint etching hatch
		float diag1 = sin((uv.x * aspect + uv.y) * 260.0) * 0.5 + 0.5;
		float diag2 = sin((uv.x * aspect - uv.y) * 220.0) * 0.5 + 0.5;
		float hatch = step(1.0 - ink, diag1) * 0.65 + step(1.0 - ink * 0.72, diag2) * 0.35;
		col = mix(washi, sumi, clamp(hatch, 0.0, 1.0));
		col = mix(col, sealRed, sunMask * 0.85);
	}

	fragColor = vec4(col, 1.0);
}
`;

	const IMPRESSIONS = [
		{ id: 0, label: 'SUMI WASH', title: 'Misty Ridge Wash' },
		{ id: 1, label: 'HALFTONE', title: 'Screen Impression' },
		{ id: 2, label: 'DRYPOINT', title: 'Copperplate Etching' }
	] as const;

	let activeMode = $state(0);
	let inkDensity = $state(1.05);
	let paperGrain = $state(1.0);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	const activeMeta = $derived(IMPRESSIONS[activeMode] ?? IMPRESSIONS[0]);

	interface PressHandle {
		setMode: (m: number) => void;
		setDensity: (v: number) => void;
		setGrain: (v: number) => void;
	}

	let press: PressHandle | null = null;

	const attachPress: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
		if (!gl) {
			webglUnavailable = true;
			return;
		}

		const mk = (type: number, src: string) => {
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

		const vs = mk(gl.VERTEX_SHADER, VS);
		const fs = mk(gl.FRAGMENT_SHADER, FS);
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

		let w = 800;
		let h = 600;
		let t = 0;
		let mVal = 0;
		let dVal = 1.05;
		let gVal = 1.0;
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
			gl.viewport(0, 0, w, h);
			gl.useProgram(prog);
			gl.bindVertexArray(vao);
			gl.uniform2f(gl.getUniformLocation(prog, 'uRes'), w, h);
			gl.uniform1f(gl.getUniformLocation(prog, 'uTime'), t);
			gl.uniform1i(gl.getUniformLocation(prog, 'uMode'), mVal);
			gl.uniform1f(gl.getUniformLocation(prog, 'uDensity'), dVal);
			gl.uniform1f(gl.getUniformLocation(prog, 'uGrain'), gVal);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;
			t += dt;
			draw();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) draw();
		else rafId = window.requestAnimationFrame(loop);

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) draw();
		});
		if (canvas.parentElement) ro.observe(canvas.parentElement);

		press = {
			setMode: (m) => {
				mVal = m;
				if (reducedMotion) draw();
			},
			setDensity: (v) => {
				dVal = v;
				if (reducedMotion) draw();
			},
			setGrain: (v) => {
				gVal = v;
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
			gl.deleteProgram(prog);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function chooseMode(m: number) {
		activeMode = m;
		press?.setMode(m);
	}

	function handleDensity(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			inkDensity = v;
			press?.setDensity(v);
		}
	}

	function handleGrain(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			paperGrain = v;
			press?.setGrain(v);
		}
	}
</script>

<main class="sumi-atelier">
	<div class="canvas-bg">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Kobo Sumiya washi print archive">
				<p class="mono">KOBO SUMIYA — ARCHIVAL WASHI EDITION</p>
			</div>
		{:else}
			<canvas class="sumi-canvas" {@attach attachPress}></canvas>
		{/if}
	</div>

	<header class="seal-head">
		<span class="hanko" aria-hidden="true">墨</span>
		<div>
			<p class="kicker mono">KOBO SUMIYA · OSAKA</p>
			<h1 class="print-title">{activeMeta.title}</h1>
		</div>
	</header>

	<aside class="washi-plaque" aria-label="Sumi Print Controls">
		<div class="mode-row" role="tablist" aria-label="Print medium">
			{#each IMPRESSIONS as imp (imp.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeMode === imp.id}
					class={['sumi-btn mono', { 'is-active': activeMode === imp.id }]}
					onclick={() => chooseMode(imp.id)}
				>
					{imp.label}
				</button>
			{/each}
		</div>

		<label class="slider-row mono">
			<span>INK {Math.round(inkDensity * 100)}%</span>
			<input type="range" min="0.5" max="1.6" step="0.05" value={inkDensity} oninput={handleDensity} class="red-range" />
		</label>

		<label class="slider-row mono">
			<span>WASHI {Math.round(paperGrain * 100)}%</span>
			<input type="range" min="0.2" max="1.8" step="0.05" value={paperGrain} oninput={handleGrain} class="red-range" />
		</label>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.945 0.015 84);
		color: oklch(0.18 0.012 58);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.sumi-atelier {
		--washi: oklch(0.945 0.015 84);
		--glass: oklch(0.955 0.014 84 / 0.86);
		--ink: oklch(0.18 0.012 58);
		--vermilion: oklch(0.5 0.175 28);
		--muted: oklch(0.44 0.014 64);
		--line: oklch(0.18 0.012 58 / 0.18);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--washi);
		color: var(--ink);
		overflow: hidden;
	}

	.sumi-atelier *,
	.sumi-atelier *::before,
	.sumi-atelier *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.canvas-bg {
		position: absolute;
		inset: 0;
	}

	.sumi-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
	}

	.seal-head {
		position: absolute;
		top: 1.15rem;
		left: 1rem;
		display: flex;
		align-items: center;
		gap: 0.7rem;
		pointer-events: none;
	}

	.hanko {
		width: 2.1rem;
		height: 2.1rem;
		border: 1.5px solid var(--vermilion);
		color: var(--vermilion);
		background: var(--glass);
		display: grid;
		place-items: center;
		font-size: 1.05rem;
	}

	.kicker {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.16em;
		color: var(--vermilion);
		font-weight: 700;
	}

	.print-title {
		margin: 0.15rem 0 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.35rem, 3.6vw, 2.15rem);
		line-height: 1.05;
	}

	.washi-plaque {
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

	.mode-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.sumi-btn {
		min-height: 44px;
		padding: 0.4rem 0.5rem;
		border: 1px solid var(--line);
		background: var(--washi);
		color: var(--ink);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.sumi-btn.is-active {
		background: var(--ink);
		color: var(--washi);
		border-color: var(--ink);
	}

	.slider-row {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.red-range {
		flex: 1;
		accent-color: var(--vermilion);
		cursor: pointer;
	}

	@media (min-width: 900px) {
		.seal-head {
			top: 2rem;
			left: 2.25rem;
		}

		.washi-plaque {
			left: auto;
			right: 2.25rem;
			bottom: 2rem;
			width: 280px;
			padding: 1rem;
			gap: 0.75rem;
		}
	}
</style>
