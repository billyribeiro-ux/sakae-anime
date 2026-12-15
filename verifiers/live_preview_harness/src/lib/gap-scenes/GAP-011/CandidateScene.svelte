<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { Curtains, Plane } from 'curtainsjs';

	interface OpticalMode {
		id: number;
		label: string;
		desc: string;
	}

	const MODES: readonly OpticalMode[] = [
		{ id: 0, label: 'DEPTH PARALLAX', desc: 'Stereoscopic depth-map UV displacement driven by pointer & orbit' },
		{ id: 1, label: 'LIGHT SWEEP', desc: 'Anamorphic projector beam & silver-halide specular highlight sweep' },
		{ id: 2, label: 'TILT-SHIFT', desc: 'Optical focal-plane bokeh gradient with tunable focus axis' },
		{ id: 3, label: 'PIXEL SORT', desc: 'Luminance-threshold vertical streak sorting on bright architecture' },
		{ id: 4, label: 'SIGNAL GLITCH', desc: 'Horizontal scanline displacement & RGB chromatic separation' }
	];

	const PLANE_VS = `
		precision mediump float;
		attribute vec3 aVertexPosition;
		attribute vec2 aTextureCoord;
		uniform mat4 uMVMatrix;
		uniform mat4 uPMatrix;
		uniform float uTime;
		uniform float uIntensity;
		varying vec2 vUv;
		void main() {
			vec3 pos = aVertexPosition;
			pos.z += sin(pos.x * 2.2 + uTime * 1.1) * 0.025 * uIntensity;
			vUv = aTextureCoord;
			gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
		}
	`;

	const PLANE_FS = `
		precision mediump float;
		varying vec2 vUv;
		uniform sampler2D uPhoto;
		uniform sampler2D uDepth;
		uniform float uTime;
		uniform vec2 uPointer;
		uniform float uMode;
		uniform float uIntensity;
		uniform float uFocus;

		float hash(vec2 p) {
			return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
		}

		void main() {
			vec2 uv = vUv;
			float depth = texture2D(uDepth, uv).r;
			vec3 col = texture2D(uPhoto, uv).rgb;

			if (uMode < 0.5) {
				// 0: Depth-Displacement Parallax
				vec2 offset = uPointer * (depth - 0.5) * 0.065 * uIntensity;
				vec2 pUv = clamp(uv + offset, 0.002, 0.998);
				float r = texture2D(uPhoto, clamp(pUv + offset * 0.18, 0.0, 1.0)).r;
				float g = texture2D(uPhoto, pUv).g;
				float b = texture2D(uPhoto, clamp(pUv - offset * 0.18, 0.0, 1.0)).b;
				col = vec3(r, g, b);
				col += vec3(0.95, 0.72, 0.36) * smoothstep(0.68, 0.98, depth) * 0.14 * uIntensity;
			} else if (uMode < 1.5) {
				// 1: Anamorphic Light Sweep
				float sweepPos = fract(uTime * 0.28) * 1.8 - 0.4;
				float diag = uv.x * 0.85 + uv.y * 0.35;
				float band = exp(-pow((diag - sweepPos) / (0.14 / max(uIntensity, 0.3)), 2.0));
				float flare = exp(-pow((uv.y - uFocus) / 0.04, 2.0)) * band;
				col += vec3(1.0, 0.78, 0.45) * band * 0.55 * uIntensity;
				col += vec3(0.95, 0.92, 0.85) * flare * 0.45;
			} else if (uMode < 2.5) {
				// 2: Miniature Tilt-Shift Focus
				float blurAmt = smoothstep(0.08, 0.48, abs(uv.y - uFocus)) * 0.014 * uIntensity;
				vec3 acc = vec3(0.0);
				for (int i = -2; i <= 2; i++) {
					for (int j = -2; j <= 2; j++) {
						vec2 tap = clamp(uv + vec2(float(i), float(j)) * blurAmt, 0.0, 1.0);
						acc += texture2D(uPhoto, tap).rgb;
					}
				}
				col = acc / 25.0;
				float focusLine = smoothstep(0.006, 0.0, abs(uv.y - uFocus));
				col += vec3(0.92, 0.68, 0.32) * focusLine * 0.35;
			} else if (uMode < 3.5) {
				// 3: Luminance Pixel Sort
				float lum = dot(col, vec3(0.299, 0.587, 0.114));
				float thresh = 0.32 + (1.0 - uFocus) * 0.32;
				if (lum > thresh) {
					float shift = (lum - thresh) * 0.24 * uIntensity * (0.7 + 0.3 * sin(uTime * 1.8 + uv.x * 24.0));
					vec2 sUv = clamp(vec2(uv.x, uv.y - shift), 0.0, 1.0);
					vec3 sorted = texture2D(uPhoto, sUv).rgb;
					col = mix(col, sorted * vec3(1.08, 0.96, 0.84), 0.85);
				}
			} else {
				// 4: Chromatic Signal Glitch
				float row = floor(uv.y * 34.0);
				float tStep = floor(uTime * 8.0);
				float trig = step(0.72, hash(vec2(row, tStep)));
				float tear = (hash(vec2(row + 7.0, tStep)) - 0.5) * 0.11 * uIntensity * trig;
				vec2 gUv = clamp(vec2(uv.x + tear, uv.y), 0.0, 1.0);
				float ca = (0.009 + 0.018 * trig) * uIntensity;
				col = vec3(
					texture2D(uPhoto, clamp(gUv + vec2(ca, 0.0), 0.0, 1.0)).r,
					texture2D(uPhoto, gUv).g,
					texture2D(uPhoto, clamp(gUv - vec2(ca, 0.0), 0.0, 1.0)).b
				);
				col *= 0.92 + 0.08 * sin(uv.y * 260.0 + uTime * 12.0);
			}

			// Subtle 35mm optical vignette
			vec2 c = uv * 2.0 - 1.0;
			col *= clamp(1.0 - dot(c * 0.42, c * 0.42), 0.35, 1.0);
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeMode = $state(0);
	let intensity = $state(1.0);
	let focusAxis = $state(0.5);
	let isPlaying = $state(true);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	const activeMeta = $derived(MODES[activeMode] ?? MODES[0]);

	interface PlateController {
		setMode: (m: number) => void;
		setIntensity: (v: number) => void;
		setFocus: (v: number) => void;
		togglePlay: () => void;
	}

	let plateCtrl: PlateController | null = null;

	function paintArchitecturalPlate(photoCanvas: HTMLCanvasElement, depthCanvas: HTMLCanvasElement) {
		const w = 1024;
		const h = 640;
		photoCanvas.width = w;
		photoCanvas.height = h;
		depthCanvas.width = w;
		depthCanvas.height = h;

		const pCtx = photoCanvas.getContext('2d');
		const dCtx = depthCanvas.getContext('2d');
		if (!pCtx || !dCtx) return;

		// Photographic silver-gelatin architectural atrium
		const skyGrad = pCtx.createLinearGradient(0, 0, 0, h);
		skyGrad.addColorStop(0, '#171412');
		skyGrad.addColorStop(0.55, '#2b241e');
		skyGrad.addColorStop(1, '#12100e');
		pCtx.fillStyle = skyGrad;
		pCtx.fillRect(0, 0, w, h);

		// Depth map background (far = dark)
		const dBg = dCtx.createLinearGradient(0, 0, 0, h);
		dBg.addColorStop(0, '#181818');
		dBg.addColorStop(1, '#585858');
		dCtx.fillStyle = dBg;
		dCtx.fillRect(0, 0, w, h);

		// Warm tungsten skylight shaft
		const beam = pCtx.createRadialGradient(w * 0.5, h * 0.22, 24, w * 0.5, h * 0.42, 420);
		beam.addColorStop(0, 'rgba(246, 212, 152, 0.92)');
		beam.addColorStop(0.42, 'rgba(184, 146, 98, 0.35)');
		beam.addColorStop(1, 'rgba(20, 17, 15, 0)');
		pCtx.fillStyle = beam;
		pCtx.fillRect(0, 0, w, h);

		// Monumental receding concrete colonnade arches
		const archCount = 5;
		for (let i = 0; i < archCount; i++) {
			const frac = i / (archCount - 1);
			const insetX = 72 + frac * 220;
			const topY = 48 + frac * 110;
			const archW = w - insetX * 2;
			const archH = h - topY;
			const shade = Math.round(42 + (1 - frac) * 165);
			const depthShade = Math.round(235 - frac * 160);

			// Photo arch
			pCtx.strokeStyle = `rgb(${shade}, ${Math.round(shade * 0.92)}, ${Math.round(shade * 0.82)})`;
			pCtx.lineWidth = 14 - frac * 7;
			pCtx.beginPath();
			pCtx.moveTo(insetX, h);
			pCtx.lineTo(insetX, topY + archW * 0.26);
			pCtx.arc(w / 2, topY + archW * 0.26, archW / 2, Math.PI, 0, false);
			pCtx.lineTo(w - insetX, h);
			pCtx.stroke();

			// Depth arch (closer arches brighter)
			dCtx.strokeStyle = `rgb(${depthShade}, ${depthShade}, ${depthShade})`;
			dCtx.lineWidth = 22 - frac * 8;
			dCtx.beginPath();
			dCtx.moveTo(insetX, h);
			dCtx.lineTo(insetX, topY + archW * 0.26);
			dCtx.arc(w / 2, topY + archW * 0.26, archW / 2, Math.PI, 0, false);
			dCtx.lineTo(w - insetX, h);
			dCtx.stroke();
		}

		// Perspective floor grid lines
		pCtx.strokeStyle = 'rgba(232, 210, 172, 0.38)';
		pCtx.lineWidth = 1.6;
		for (let i = -6; i <= 6; i++) {
			pCtx.beginPath();
			pCtx.moveTo(w * 0.5 + i * 26, h * 0.62);
			pCtx.lineTo(w * 0.5 + i * 145, h);
			pCtx.stroke();
		}

		// Central sculptural bronze monolith in foreground
		pCtx.fillStyle = '#d9b06c';
		pCtx.fillRect(w * 0.5 - 32, h * 0.44, 64, 152);
		pCtx.fillStyle = '#241c16';
		pCtx.fillRect(w * 0.5 - 16, h * 0.47, 32, 122);

		dCtx.fillStyle = '#ffffff';
		dCtx.fillRect(w * 0.5 - 34, h * 0.44, 68, 154);
	}

	const attachCurtainsStage: Attachment<HTMLElement> = (stageRoot) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const canvasContainer = stageRoot.querySelector<HTMLDivElement>('[data-curtains-canvas]');
		const planeEl = stageRoot.querySelector<HTMLDivElement>('[data-curtains-plane]');
		const photoCanvas = stageRoot.querySelector<HTMLCanvasElement>('[data-photo-tex]');
		const depthCanvas = stageRoot.querySelector<HTMLCanvasElement>('[data-depth-tex]');

		if (!canvasContainer || !planeEl || !photoCanvas || !depthCanvas) return;

		paintArchitecturalPlate(photoCanvas, depthCanvas);

		let curtains: Curtains;
		try {
			curtains = new Curtains({
				container: canvasContainer,
				pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
				watchScroll: false,
				autoRender: false,
				production: true,
				alpha: false
			});
		} catch {
			webglUnavailable = true;
			return;
		}

		if (!curtains.gl) {
			webglUnavailable = true;
			curtains.dispose();
			return;
		}

		curtains.onError(() => {
			webglUnavailable = true;
		});

		const plane = new Plane(curtains, planeEl, {
			vertexShader: PLANE_VS,
			fragmentShader: PLANE_FS,
			widthSegments: 24,
			heightSegments: 24,
			uniforms: {
				time: { name: 'uTime', type: '1f', value: 0 },
				pointer: { name: 'uPointer', type: '2f', value: [0, 0] },
				mode: { name: 'uMode', type: '1f', value: 0 },
				intensity: { name: 'uIntensity', type: '1f', value: 1.0 },
				focus: { name: 'uFocus', type: '1f', value: 0.5 }
			}
		});

		let rafId = 0;
		let destroyed = false;
		let running = !reducedMotion;
		let simTime = 0.6;
		let lastTs = performance.now();
		let targetPtrX = 0;
		let targetPtrY = 0;
		let curPtrX = 0;
		let curPtrY = 0;
		let userHovering = false;

		const renderOnce = () => {
			if (plane.uniforms.time) plane.uniforms.time.value = simTime;
			if (plane.uniforms.pointer) plane.uniforms.pointer.value = [curPtrX, curPtrY];
			curtains.render();
		};

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;

			if (running) {
				simTime += dt;
				if (!userHovering) {
					targetPtrX = Math.sin(simTime * 0.95) * 0.72;
					targetPtrY = Math.cos(simTime * 0.68) * 0.45;
				}
				curPtrX += (targetPtrX - curPtrX) * 0.08;
				curPtrY += (targetPtrY - curPtrY) * 0.08;
			}

			renderOnce();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) {
			curPtrX = 0.25;
			curPtrY = -0.15;
			renderOnce();
			isPlaying = false;
		} else {
			rafId = window.requestAnimationFrame(loop);
		}

		const onPointerMove = (ev: PointerEvent) => {
			const rect = stageRoot.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			userHovering = true;
			targetPtrX = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
			targetPtrY = -(((ev.clientY - rect.top) / rect.height) * 2 - 1);
			if (reducedMotion) {
				curPtrX = targetPtrX;
				curPtrY = targetPtrY;
				renderOnce();
			}
		};

		const onPointerLeave = () => {
			userHovering = false;
		};

		stageRoot.addEventListener('pointermove', onPointerMove);
		stageRoot.addEventListener('pointerleave', onPointerLeave);

		const ro = new ResizeObserver(() => {
			curtains.resize();
			if (reducedMotion) renderOnce();
		});
		ro.observe(stageRoot);

		plateCtrl = {
			setMode: (m) => {
				if (plane.uniforms.mode) plane.uniforms.mode.value = m;
				if (reducedMotion) renderOnce();
			},
			setIntensity: (v) => {
				if (plane.uniforms.intensity) plane.uniforms.intensity.value = v;
				if (reducedMotion) renderOnce();
			},
			setFocus: (v) => {
				if (plane.uniforms.focus) plane.uniforms.focus.value = v;
				if (reducedMotion) renderOnce();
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
				renderOnce();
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
			stageRoot.removeEventListener('pointermove', onPointerMove);
			stageRoot.removeEventListener('pointerleave', onPointerLeave);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			plateCtrl = null;
			const gl = curtains.gl;
			plane.remove();
			curtains.dispose();
			gl?.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function chooseMode(id: number) {
		activeMode = id;
		plateCtrl?.setMode(id);
	}

	function handleIntensity(ev: Event) {
		const val = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(val)) {
			intensity = val;
			plateCtrl?.setIntensity(val);
		}
	}

	function handleFocus(ev: Event) {
		const val = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(val)) {
			focusAxis = val;
			plateCtrl?.setFocus(val);
		}
	}
</script>

<main class="curtains-cinema" {@attach attachCurtainsStage}>
	<div class="curtains-canvas-layer" data-curtains-canvas></div>

	<div class="plane-host">
		<div class="curtains-plane" data-curtains-plane>
			<canvas class="hidden-source" data-photo-tex data-sampler="uPhoto"></canvas>
			<canvas class="hidden-source" data-depth-tex data-sampler="uDepth"></canvas>
		</div>
	</div>

	{#if webglUnavailable}
		<div class="fallback" role="img" aria-label="Atelier Lumière Noir archival plate">
			<p class="mono">ATELIER LUMIÈRE NOIR — ARCHIVAL OPTICAL PLATE</p>
		</div>
	{/if}

	<header class="cinema-title">
		<div class="title-row">
			<span class="amber-pip" aria-hidden="true"></span>
			<span class="brand mono">ATELIER LUMIÈRE NOIR</span>
		</div>
		<p class="sub-meta mono">
			<span class="amber">{activeMeta.label}</span>
			<span class="sep">·</span>
			<span>EXPOSURE {Math.round(intensity * 100)}%</span>
		</p>
	</header>

	<aside class="optical-panel" aria-label="Optical Projection Controls">
		<p class="dock-desc">{activeMeta.desc}</p>

		<div class="mode-grid" role="tablist" aria-label="Optical projection lenses">
			{#each MODES as m (m.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeMode === m.id}
					class={['opt-btn mono', { 'is-active': activeMode === m.id }]}
					onclick={() => chooseMode(m.id)}
				>
					{m.label}
				</button>
			{/each}
		</div>

		<div class="param-stack">
			<label class="param-item">
				<span class="param-lbl mono">
					<span>EXPOSURE</span>
					<span class="amber">{Math.round(intensity * 100)}%</span>
				</span>
				<input
					type="range"
					min="0.2"
					max="1.8"
					step="0.05"
					value={intensity}
					oninput={handleIntensity}
					class="amber-slider"
				/>
			</label>

			<label class="param-item">
				<span class="param-lbl mono">
					<span>FOCUS / THRESHOLD</span>
					<span class="amber">{Math.round(focusAxis * 100)}%</span>
				</span>
				<input
					type="range"
					min="0.15"
					max="0.85"
					step="0.02"
					value={focusAxis}
					oninput={handleFocus}
					class="amber-slider"
				/>
			</label>

			<button type="button" class="opt-btn primary mono" onclick={() => plateCtrl?.togglePlay()}>
				{isPlaying ? 'HOLD SHUTTER' : 'RUN SHUTTER'}
			</button>
		</div>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.008 48);
		color: oklch(0.93 0.015 72);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.curtains-cinema {
		--noir: oklch(0.11 0.008 48);
		--glass: oklch(0.14 0.01 48 / 0.8);
		--amber: oklch(0.75 0.135 66);
		--silver: oklch(0.93 0.015 72);
		--muted: oklch(0.66 0.015 62);
		--line: oklch(0.75 0.135 66 / 0.3);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--noir);
		color: var(--silver);
		overflow: hidden;
	}

	.curtains-cinema *,
	.curtains-cinema *::before,
	.curtains-cinema *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.amber {
		color: var(--amber);
	}

	.curtains-canvas-layer {
		position: absolute;
		inset: 0;
		z-index: 1;
	}

	.plane-host {
		position: absolute;
		inset: 0;
		z-index: 0;
	}

	.curtains-plane {
		width: 100%;
		height: 100%;
		position: relative;
	}

	.hidden-source {
		display: none;
	}

	.fallback {
		position: absolute;
		inset: 0;
		z-index: 2;
		display: grid;
		place-items: center;
		padding: 2rem;
	}

	.cinema-title {
		position: absolute;
		top: 1.15rem;
		left: 1rem;
		z-index: 4;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
	}

	.title-row {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.amber-pip {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--amber);
		box-shadow: 0 0 10px var(--amber);
	}

	.brand {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.sub-meta {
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

	.optical-panel {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		z-index: 4;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(14px);
		padding: 0.8rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.dock-desc {
		margin: 0;
		font-size: 0.74rem;
		line-height: 1.45;
		color: var(--muted);
	}

	.mode-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.param-stack {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.param-item {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.param-lbl {
		display: flex;
		justify-content: space-between;
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		color: var(--muted);
		font-weight: 700;
	}

	.amber-slider {
		width: 100%;
		accent-color: var(--amber);
		cursor: pointer;
		min-height: 26px;
	}

	.opt-btn {
		min-height: 44px;
		padding: 0.42rem 0.6rem;
		border: 1px solid var(--line);
		background: oklch(0.11 0.008 48 / 0.82);
		color: var(--silver);
		font-size: 0.63rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.opt-btn.is-active,
	.opt-btn.primary {
		background: var(--amber);
		color: oklch(0.11 0.008 48);
		border-color: var(--amber);
	}

	@media (hover: hover) and (pointer: fine) {
		.opt-btn:not(.is-active):not(.primary):hover {
			border-color: var(--amber);
			background: oklch(0.2 0.015 52 / 0.9);
		}
	}

	@media (min-width: 900px) {
		.cinema-title {
			top: 1.75rem;
			left: 2rem;
		}

		.optical-panel {
			left: 2rem;
			right: auto;
			bottom: 2rem;
			width: 268px;
			padding: 1rem;
			gap: 0.75rem;
		}

		.mode-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
