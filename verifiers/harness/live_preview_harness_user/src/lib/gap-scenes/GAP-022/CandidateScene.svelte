<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { Curtains, Plane } from 'curtainsjs';

	const VS = `
precision mediump float;
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float uTime;
uniform float uWave;
varying vec2 vUv;
void main() {
	vec3 pos = aVertexPosition;
	float ripple = sin(pos.x * 3.2 + uTime * 1.4) * cos(pos.y * 2.6 - uTime * 1.1) * 0.04 * uWave;
	pos.z += ripple;
	gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
	vUv = aTextureCoord;
}
`;

	const FS = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uLookbook;
uniform float uTime;
uniform vec2 uPointer;
uniform float uSweep;
uniform float uWave;

void main() {
	vec2 uv = vUv;
	vec2 dist = vec2(
		sin(uv.y * 9.0 + uTime * 1.5) * 0.012 * uWave,
		cos(uv.x * 7.5 - uTime * 1.2) * 0.008 * uWave
	);
	vec2 wUv = clamp(uv + dist, 0.002, 0.998);
	vec3 col = texture2D(uLookbook, wUv).rgb;

	// Oblique champagne gallery light sweep
	float axis = dot(uv - 0.5, normalize(vec2(0.72, 0.68)));
	float beamPos = mix(sin(uTime * 0.55) * 0.45, uPointer.x * 0.55, 0.5);
	float beam = exp(-pow((axis - beamPos) * 5.2, 2.0)) * uSweep;
	col += vec3(0.95, 0.84, 0.66) * beam * 0.42;

	float vig = 1.0 - dot(uv - 0.5, uv - 0.5) * 0.55;
	gl_FragColor = vec4(col * vig, 1.0);
}
`;

	type CollectionId = 0 | 1;

	let collection = $state<CollectionId>(0);
	let waveAmp = $state(0.85);
	let sweepGain = $state(1.0);
	let isPlaying = $state(true);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	interface LookbookHandle {
		setWave: (v: number) => void;
		setSweep: (v: number) => void;
		togglePlay: () => void;
		repaint: (colIdx: CollectionId) => void;
	}

	let lookbook: LookbookHandle | null = null;

	function paintEditorialPlate(canvas: HTMLCanvasElement, variant: CollectionId) {
		canvas.width = 768;
		canvas.height = 512;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const bg = ctx.createLinearGradient(0, 0, 768, 512);
		if (variant === 0) {
			bg.addColorStop(0, '#141210');
			bg.addColorStop(0.55, '#2b2520');
			bg.addColorStop(1, '#0e0c0b');
		} else {
			bg.addColorStop(0, '#111418');
			bg.addColorStop(0.5, '#252930');
			bg.addColorStop(1, '#0c0d10');
		}
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, 768, 512);

		// Chiaroscuro architectural light shafts
		for (let i = 0; i < 6; i++) {
			ctx.fillStyle = variant === 0 ? 'rgba(228, 205, 172, 0.08)' : 'rgba(202, 218, 236, 0.08)';
			ctx.beginPath();
			ctx.moveTo(80 + i * 115, 0);
			ctx.lineTo(155 + i * 115, 0);
			ctx.lineTo(240 + i * 115, 512);
			ctx.lineTo(150 + i * 115, 512);
			ctx.closePath();
			ctx.fill();
		}

		// Couture silhouette drapery arcs
		ctx.strokeStyle = variant === 0 ? 'rgba(236, 214, 180, 0.55)' : 'rgba(218, 230, 245, 0.55)';
		ctx.lineWidth = 2.2;
		for (let k = 0; k < 5; k++) {
			ctx.beginPath();
			ctx.ellipse(384, 260, 120 + k * 34, 175 - k * 14, (k - 2) * 0.14, 0, Math.PI * 2);
			ctx.stroke();
		}

		// Editorial focal medallion
		const rad = ctx.createRadialGradient(384, 245, 12, 384, 245, 145);
		rad.addColorStop(0, variant === 0 ? 'rgba(244, 224, 192, 0.85)' : 'rgba(226, 238, 250, 0.82)');
		rad.addColorStop(0.55, variant === 0 ? 'rgba(176, 134, 88, 0.25)' : 'rgba(116, 142, 176, 0.24)');
		rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
		ctx.fillStyle = rad;
		ctx.beginPath();
		ctx.arc(384, 245, 145, 0, Math.PI * 2);
		ctx.fill();
	}

	const attachLookbook: Attachment<HTMLElement> = (rootEl) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const canvasHost = rootEl.querySelector<HTMLElement>('[data-curtains-host]');
		const planeEl = rootEl.querySelector<HTMLElement>('[data-curtains-plane]');
		const srcCanvas = rootEl.querySelector<HTMLCanvasElement>('[data-lookbook-src]');
		if (!canvasHost || !planeEl || !srcCanvas) return;

		paintEditorialPlate(srcCanvas, 0);

		let curtains: Curtains;
		try {
			curtains = new Curtains({
				container: canvasHost,
				autoRender: false,
				watchScroll: false,
				pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
				production: true
			});
		} catch {
			webglUnavailable = true;
			return;
		}
		if (!curtains.gl) {
			curtains.dispose();
			webglUnavailable = true;
			return;
		}

		const plane = new Plane(curtains, planeEl, {
			vertexShader: VS,
			fragmentShader: FS,
			widthSegments: 24,
			heightSegments: 24,
			uniforms: {
				time: { name: 'uTime', type: '1f', value: 0 },
				pointer: { name: 'uPointer', type: '2f', value: [0, 0] },
				wave: { name: 'uWave', type: '1f', value: 0.85 },
				sweep: { name: 'uSweep', type: '1f', value: 1.0 }
			}
		});

		let rafId = 0;
		let destroyed = false;
		let running = !reducedMotion;
		let t = 0.5;
		let lastTs = performance.now();
		let ptrX = 0;
		let ptrY = 0;

		const draw = () => {
			if (plane.uniforms.time) plane.uniforms.time.value = t;
			if (plane.uniforms.pointer) plane.uniforms.pointer.value = [ptrX, ptrY];
			curtains.render();
		};

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;
			if (running) t += dt;
			draw();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) {
			draw();
			isPlaying = false;
		} else {
			rafId = window.requestAnimationFrame(loop);
		}

		const onMove = (ev: PointerEvent) => {
			const r = rootEl.getBoundingClientRect();
			if (r.width <= 0 || r.height <= 0) return;
			ptrX = ((ev.clientX - r.left) / r.width) * 2 - 1;
			ptrY = -(((ev.clientY - r.top) / r.height) * 2 - 1);
		};
		rootEl.addEventListener('pointermove', onMove);

		const ro = new ResizeObserver(() => {
			curtains.resize();
			if (reducedMotion) draw();
		});
		ro.observe(rootEl);

		lookbook = {
			setWave: (v) => {
				if (plane.uniforms.wave) plane.uniforms.wave.value = v;
				if (reducedMotion) draw();
			},
			setSweep: (v) => {
				if (plane.uniforms.sweep) plane.uniforms.sweep.value = v;
				if (reducedMotion) draw();
			},
			togglePlay: () => {
				if (reducedMotion) return;
				running = !running;
				isPlaying = running;
			},
			repaint: (colIdx) => {
				paintEditorialPlate(srcCanvas, colIdx);
				if (reducedMotion) draw();
			}
		};

		return () => {
			destroyed = true;
			rootEl.removeEventListener('pointermove', onMove);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			lookbook = null;
			const gl = curtains.gl;
			plane.remove();
			curtains.dispose();
			gl?.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function selectCollection(c: CollectionId) {
		collection = c;
		lookbook?.repaint(c);
	}

	function handleWave(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			waveAmp = v;
			lookbook?.setWave(v);
		}
	}

	function handleSweep(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			sweepGain = v;
			lookbook?.setSweep(v);
		}
	}
</script>

<main class="couture-room" {@attach attachLookbook}>
	<div class="curtains-canvas" data-curtains-host></div>

	<div class="plane-stage">
		<div class="lookbook-plane" data-curtains-plane>
			<canvas class="src-tex" data-lookbook-src data-sampler="uLookbook"></canvas>
		</div>
	</div>

	{#if webglUnavailable}
		<div class="fallback" role="img" aria-label="Maison Vélours archival couture plate">
			<p class="mono">MAISON VÉLOURS — ARCHIVAL LOOKBOOK</p>
		</div>
	{/if}

	<header class="paris-title">
		<p class="kicker mono">MAISON VÉLOURS · PARIS</p>
		<h1 class="collection-name">{collection === 0 ? 'Automne Noir' : 'Hiver Argent'}</h1>
	</header>

	<aside class="lookbook-controls" aria-label="Lookbook Plate Controls">
		<div class="col-tabs" role="tablist" aria-label="Couture collections">
			<button
				type="button"
				role="tab"
				aria-selected={collection === 0}
				class={['lb-btn mono', { 'is-active': collection === 0 }]}
				onclick={() => selectCollection(0)}
			>
				AUTOMNE
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={collection === 1}
				class={['lb-btn mono', { 'is-active': collection === 1 }]}
				onclick={() => selectCollection(1)}
			>
				HIVER
			</button>
		</div>

		<label class="lb-slider mono">
			<span>DRAPE {Math.round(waveAmp * 100)}%</span>
			<input type="range" min="0" max="1.6" step="0.05" value={waveAmp} oninput={handleWave} class="gold-range" />
		</label>

		<label class="lb-slider mono">
			<span>LIGHT {Math.round(sweepGain * 100)}%</span>
			<input type="range" min="0.2" max="1.8" step="0.05" value={sweepGain} oninput={handleSweep} class="gold-range" />
		</label>

		<button type="button" class="lb-btn primary mono" onclick={() => lookbook?.togglePlay()}>
			{isPlaying ? 'STILL' : 'DRIFT'}
		</button>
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

	.couture-room {
		--noir: oklch(0.11 0.008 48);
		--glass: oklch(0.13 0.01 48 / 0.74);
		--champagne: oklch(0.82 0.08 75);
		--ink: oklch(0.93 0.015 72);
		--muted: oklch(0.68 0.015 65);
		--line: oklch(0.82 0.08 75 / 0.25);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--noir);
		color: var(--ink);
		overflow: hidden;
	}

	.couture-room *,
	.couture-room *::before,
	.couture-room *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.curtains-canvas {
		position: absolute;
		inset: 0;
		z-index: 1;
	}

	.plane-stage {
		position: absolute;
		inset: 0;
		z-index: 0;
	}

	.lookbook-plane {
		width: 100%;
		height: 100%;
	}

	.src-tex {
		display: none;
	}

	.fallback {
		position: absolute;
		inset: 0;
		z-index: 3;
		display: grid;
		place-items: center;
	}

	.paris-title {
		position: absolute;
		top: 1.2rem;
		left: 1rem;
		z-index: 4;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
	}

	.kicker {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.18em;
		color: var(--champagne);
		font-weight: 700;
	}

	.collection-name {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.5rem, 4vw, 2.5rem);
		line-height: 1.05;
	}

	.lookbook-controls {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		z-index: 4;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(16px);
		padding: 0.65rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
	}

	.col-tabs {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.3rem;
		flex: 1 1 180px;
	}

	.lb-btn {
		min-height: 44px;
		padding: 0.4rem 0.7rem;
		border: 1px solid var(--line);
		background: oklch(0.11 0.008 48 / 0.78);
		color: var(--ink);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.lb-btn.is-active,
	.lb-btn.primary {
		background: var(--champagne);
		color: oklch(0.11 0.008 48);
		border-color: var(--champagne);
	}

	.lb-slider {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.6rem;
		letter-spacing: 0.08em;
		color: var(--muted);
		flex: 1 1 130px;
	}

	.gold-range {
		flex: 1;
		accent-color: var(--champagne);
		cursor: pointer;
	}

	@media (min-width: 900px) {
		.paris-title {
			top: 2rem;
			left: 2.25rem;
		}

		.lookbook-controls {
			left: auto;
			right: 2.25rem;
			bottom: 2rem;
			flex-wrap: nowrap;
			padding: 0.55rem 0.75rem;
			gap: 0.85rem;
		}

		.col-tabs {
			display: inline-flex;
			flex: 0 0 auto;
		}

		.lb-slider {
			flex: 0 0 140px;
		}
	}
</style>
