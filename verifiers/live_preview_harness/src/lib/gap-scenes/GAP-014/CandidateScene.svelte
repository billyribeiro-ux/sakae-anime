<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { DISPLAY_FS, FULLSCREEN_VS, GOL_STEP_FS, RD_STEP_FS } from './simShaders';

	interface SpecimenMode {
		id: number;
		code: string;
		label: string;
		desc: string;
	}

	const MODES: readonly SpecimenMode[] = [
		{
			id: 0,
			code: '01',
			label: 'CORAL REEF',
			desc: 'Calcareous morphogenesis — drag across tank to seed living polyps'
		},
		{
			id: 1,
			code: '02',
			label: 'PLANKTON BLOOM',
			desc: 'Noctilucent cellular drift with trailing bioluminescent wake'
		},
		{
			id: 2,
			code: '03',
			label: 'PELAGIC SWELL',
			desc: 'Open-ocean twilight currents & directional surface reflection'
		}
	];

	let activeMode = $state(0);
	let wipeType = $state<0 | 1>(0);
	let isPlaying = $state(true);
	let genCount = $state(0);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	const activeMeta = $derived(MODES[activeMode] ?? MODES[0]);

	interface SimHandle {
		setMode: (m: number) => void;
		setWipeType: (w: 0 | 1) => void;
		reseed: () => void;
		togglePlay: () => void;
	}

	let simHandle: SimHandle | null = null;

	function compile(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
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

	function createProg(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): WebGLProgram | null {
		const vs = compile(gl, gl.VERTEX_SHADER, vsSrc);
		const fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc);
		if (!vs || !fs) return null;
		const p = gl.createProgram();
		if (!p) return null;
		gl.attachShader(p, vs);
		gl.attachShader(p, fs);
		gl.linkProgram(p);
		gl.deleteShader(vs);
		gl.deleteShader(fs);
		if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
			gl.deleteProgram(p);
			return null;
		}
		return p;
	}

	const attachSimCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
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

		const rdProg = createProg(gl, FULLSCREEN_VS, RD_STEP_FS);
		const golProg = createProg(gl, FULLSCREEN_VS, GOL_STEP_FS);
		const dispProg = createProg(gl, FULLSCREEN_VS, DISPLAY_FS);
		if (!rdProg || !golProg || !dispProg) {
			webglUnavailable = true;
			return;
		}

		const vao = gl.createVertexArray();
		gl.bindVertexArray(vao);

		const SIM_W = 288;
		const SIM_H = 216;
		const hasFloatFbo = Boolean(gl.getExtension('EXT_color_buffer_float'));
		const hasFloatLinear = Boolean(gl.getExtension('OES_texture_float_linear'));

		const makeRdFboPair = (initData: Float32Array) => {
			const texs: WebGLTexture[] = [];
			const fbos: WebGLFramebuffer[] = [];
			const filter = hasFloatFbo && !hasFloatLinear ? gl.NEAREST : gl.LINEAR;
			const fallbackBytes = hasFloatFbo
				? null
				: Uint8Array.from(initData, (val) => Math.max(0, Math.min(255, Math.round(val * 255))));

			for (let i = 0; i < 2; i++) {
				const t = gl.createTexture();
				const f = gl.createFramebuffer();
				if (!t || !f) continue;
				gl.bindTexture(gl.TEXTURE_2D, t);
				if (hasFloatFbo) {
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, SIM_W, SIM_H, 0, gl.RGBA, gl.FLOAT, initData);
				} else {
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIM_W, SIM_H, 0, gl.RGBA, gl.UNSIGNED_BYTE, fallbackBytes);
				}
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
				gl.bindFramebuffer(gl.FRAMEBUFFER, f);
				gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
				texs.push(t);
				fbos.push(f);
			}
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			return { texs, fbos, idx: 0 };
		};

		const makeGolFboPair = (initData: Uint8Array) => {
			const texs: WebGLTexture[] = [];
			const fbos: WebGLFramebuffer[] = [];
			for (let i = 0; i < 2; i++) {
				const t = gl.createTexture();
				const f = gl.createFramebuffer();
				if (!t || !f) continue;
				gl.bindTexture(gl.TEXTURE_2D, t);
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIM_W, SIM_H, 0, gl.RGBA, gl.UNSIGNED_BYTE, initData);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
				gl.bindFramebuffer(gl.FRAMEBUFFER, f);
				gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
				texs.push(t);
				fbos.push(f);
			}
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			return { texs, fbos, idx: 0 };
		};

		const buildRdSeed = (seedOffset = 0) => {
			const data = new Float32Array(SIM_W * SIM_H * 4);
			let rng = (48271 + seedOffset * 7919) >>> 0;
			const rand = () => {
				rng = (rng * 1664525 + 1013904223) >>> 0;
				return (rng & 0xffff) / 0xffff;
			};
			const colonies: readonly [number, number, number][] = [
				[0.44, 0.52, 0.08],
				[0.24, 0.64, 0.068],
				[0.68, 0.62, 0.072],
				[0.32, 0.34, 0.062],
				[0.62, 0.32, 0.064],
				[0.16, 0.42, 0.056],
				[0.82, 0.44, 0.058],
				[0.46, 0.78, 0.06],
				[0.52, 0.22, 0.058],
				[0.74, 0.76, 0.055],
				[0.22, 0.18, 0.052]
			];

			for (let y = 0; y < SIM_H; y++) {
				for (let x = 0; x < SIM_W; x++) {
					const i = (y * SIM_W + x) * 4;
					const u = x / SIM_W;
					const v = y / SIM_H;
					let b = 0;
					for (const [cx, cy, r] of colonies) {
						const d = Math.hypot(u - cx, (v - cy) * (SIM_H / SIM_W));
						if (d < r && rand() > 0.28) {
							b = 0.85 + rand() * 0.15;
							break;
						}
					}
					data[i] = b > 0 ? 0.5 : 1.0;
					data[i + 1] = b;
					data[i + 2] = 0;
					data[i + 3] = 1.0;
				}
			}
			return data;
		};

		const buildGolSeed = () => {
			const data = new Uint8Array(SIM_W * SIM_H * 4);
			let seed = 1337;
			for (let i = 0; i < SIM_W * SIM_H; i++) {
				seed = (seed * 1664525 + 1013904223) >>> 0;
				const alive = (seed & 0xff) > 175 ? 255 : 0;
				data[i * 4] = alive;
				data[i * 4 + 1] = alive;
				data[i * 4 + 2] = 0;
				data[i * 4 + 3] = 255;
			}
			return data;
		};

		let seedCycle = 0;
		const rdPair = makeRdFboPair(buildRdSeed(seedCycle));
		const golPair = makeGolFboPair(buildGolSeed());

		let width = 800;
		let height = 600;
		let modeVal = 0;
		let wipeVal: 0 | 1 = 0;
		let wipeProg = 1.0;
		let running = !reducedMotion;
		let simTime = 0;
		let ptrX = 0.5;
		let ptrY = 0.5;
		let ptrDown = 0;
		let rafId = 0;
		let destroyed = false;
		let lastTs = performance.now();
		let stepIdx = 0;

		const stepRD = (iterations: number) => {
			gl.useProgram(rdProg);
			gl.bindVertexArray(vao);
			gl.viewport(0, 0, SIM_W, SIM_H);
			gl.uniform2f(gl.getUniformLocation(rdProg, 'uTexel'), 1 / SIM_W, 1 / SIM_H);
			gl.uniform1f(gl.getUniformLocation(rdProg, 'uFeed'), 0.0545);
			gl.uniform1f(gl.getUniformLocation(rdProg, 'uKill'), 0.062);
			gl.uniform2f(gl.getUniformLocation(rdProg, 'uPointer'), ptrX, ptrY);
			gl.uniform1f(gl.getUniformLocation(rdProg, 'uPointerDown'), ptrDown);

			for (let k = 0; k < iterations; k++) {
				const src = rdPair.idx;
				const dst = 1 - src;
				gl.bindFramebuffer(gl.FRAMEBUFFER, rdPair.fbos[dst] ?? null);
				gl.activeTexture(gl.TEXTURE0);
				gl.bindTexture(gl.TEXTURE_2D, rdPair.texs[src] ?? null);
				gl.uniform1i(gl.getUniformLocation(rdProg, 'uState'), 0);
				gl.drawArrays(gl.TRIANGLES, 0, 3);
				rdPair.idx = dst;
			}
		};

		const stepGOL = () => {
			gl.useProgram(golProg);
			gl.bindVertexArray(vao);
			gl.viewport(0, 0, SIM_W, SIM_H);
			gl.uniform2f(gl.getUniformLocation(golProg, 'uTexel'), 1 / SIM_W, 1 / SIM_H);
			gl.uniform2f(gl.getUniformLocation(golProg, 'uPointer'), ptrX, ptrY);
			gl.uniform1f(gl.getUniformLocation(golProg, 'uPointerDown'), ptrDown);

			const src = golPair.idx;
			const dst = 1 - src;
			gl.bindFramebuffer(gl.FRAMEBUFFER, golPair.fbos[dst] ?? null);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, golPair.texs[src] ?? null);
			gl.uniform1i(gl.getUniformLocation(golProg, 'uState'), 0);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			golPair.idx = dst;
		};

		// Warm up coral colonies so the opening frame is lush sculptural reef relief
		stepRD(780);

		const resize = () => {
			const p = canvas.parentElement;
			const w = Math.max(280, Math.round(p?.clientWidth ?? window.innerWidth));
			const h = Math.max(280, Math.round(p?.clientHeight ?? window.innerHeight));
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = Math.round(w * dpr);
			height = Math.round(h * dpr);
			canvas.width = width;
			canvas.height = height;
		};
		resize();

		const renderDisplay = () => {
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.viewport(0, 0, width, height);
			gl.useProgram(dispProg);
			gl.bindVertexArray(vao);

			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, rdPair.texs[rdPair.idx] ?? null);
			gl.uniform1i(gl.getUniformLocation(dispProg, 'uRdTex'), 0);

			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_2D, golPair.texs[golPair.idx] ?? null);
			gl.uniform1i(gl.getUniformLocation(dispProg, 'uGolTex'), 1);

			gl.uniform2f(gl.getUniformLocation(dispProg, 'uResolution'), width, height);
			gl.uniform2f(gl.getUniformLocation(dispProg, 'uSimTexel'), 1 / SIM_W, 1 / SIM_H);
			gl.uniform1f(gl.getUniformLocation(dispProg, 'uTime'), simTime);
			gl.uniform1i(gl.getUniformLocation(dispProg, 'uMode'), modeVal);
			gl.uniform1i(gl.getUniformLocation(dispProg, 'uWipeType'), wipeVal);
			gl.uniform1f(gl.getUniformLocation(dispProg, 'uWipeProgress'), wipeProg);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;

			if (running) {
				simTime += dt;
				if (wipeProg < 1) {
					wipeProg = Math.min(1, wipeProg + dt * 1.6);
				}
				if (modeVal === 0) {
					stepRD(8);
				} else if (modeVal === 1 && stepIdx % 3 === 0) {
					stepGOL();
				}
				stepIdx += 1;
				if (stepIdx % 8 === 0) {
					genCount = stepIdx;
				}
			}

			renderDisplay();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) {
			renderDisplay();
			isPlaying = false;
		} else {
			rafId = window.requestAnimationFrame(loop);
		}

		const updatePtr = (ev: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			ptrX = (ev.clientX - rect.left) / rect.width;
			ptrY = 1 - (ev.clientY - rect.top) / rect.height;
		};
		const onDown = (ev: PointerEvent) => {
			ptrDown = 1;
			updatePtr(ev);
		};
		const onMove = (ev: PointerEvent) => {
			if (ptrDown > 0.5) updatePtr(ev);
		};
		const onUp = () => {
			ptrDown = 0;
		};

		canvas.addEventListener('pointerdown', onDown);
		canvas.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) renderDisplay();
		});
		if (canvas.parentElement) ro.observe(canvas.parentElement);

		simHandle = {
			setMode: (m) => {
				modeVal = m;
				wipeProg = reducedMotion ? 1.0 : 0.05;
				if (reducedMotion) renderDisplay();
			},
			setWipeType: (w) => {
				wipeVal = w;
				wipeProg = reducedMotion ? 1.0 : 0.05;
				if (reducedMotion) renderDisplay();
			},
			reseed: () => {
				seedCycle += 1;
				const rdSeed = buildRdSeed(seedCycle);
				const fallbackBytes = hasFloatFbo
					? null
					: Uint8Array.from(rdSeed, (val) => Math.max(0, Math.min(255, Math.round(val * 255))));
				const golSeed = buildGolSeed();
				for (const t of rdPair.texs) {
					gl.bindTexture(gl.TEXTURE_2D, t);
					if (hasFloatFbo) {
						gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, SIM_W, SIM_H, 0, gl.RGBA, gl.FLOAT, rdSeed);
					} else {
						gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIM_W, SIM_H, 0, gl.RGBA, gl.UNSIGNED_BYTE, fallbackBytes);
					}
				}
				for (const t of golPair.texs) {
					gl.bindTexture(gl.TEXTURE_2D, t);
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIM_W, SIM_H, 0, gl.RGBA, gl.UNSIGNED_BYTE, golSeed);
				}
				stepRD(600);
				if (reducedMotion) renderDisplay();
			},
			togglePlay: () => {
				if (reducedMotion) return;
				running = !running;
				isPlaying = running;
			}
		};

		return () => {
			destroyed = true;
			canvas.removeEventListener('pointerdown', onDown);
			canvas.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			simHandle = null;
			for (const f of [...rdPair.fbos, ...golPair.fbos]) gl.deleteFramebuffer(f);
			for (const t of [...rdPair.texs, ...golPair.texs]) gl.deleteTexture(t);
			gl.bindVertexArray(null);
			if (vao) gl.deleteVertexArray(vao);
			gl.deleteProgram(rdProg);
			gl.deleteProgram(golProg);
			gl.deleteProgram(dispProg);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function chooseMode(id: number) {
		activeMode = id;
		simHandle?.setMode(id);
	}

	function chooseWipe(w: 0 | 1) {
		wipeType = w;
		simHandle?.setWipeType(w);
	}
</script>

<main class="bio-tank">
	<div class="tank-wrap">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Pelagos Marine specimen fallback">
				<p class="mono">PELAGOS MARINE LAB — ARCHIVAL SPECIMEN PLATE</p>
			</div>
		{:else}
			<canvas class="sim-canvas" {@attach attachSimCanvas}></canvas>
		{/if}
	</div>

	<!-- Minimal Corner Specimen Tag (Unobstructed 90%+ tank view) -->
	<header class="specimen-tag">
		<div class="tag-line">
			<span class="bio-dot" aria-hidden="true"></span>
			<span class="brand mono">PELAGOS MARINE LAB</span>
		</div>
		<p class="specimen-meta mono">
			<span>DEPTH 2,400M</span>
			<span class="sep">·</span>
			<span class="lichen">CYCLE {String(genCount).padStart(4, '0')}</span>
		</p>
	</header>

	<!-- Compact Edge HUD (Bottom-right floating glass console on desktop, slim strip on mobile) -->
	<aside class="edge-console" aria-label="Specimen Tank Controls">
		<div class="console-head">
			<span class="console-title">{activeMeta.label}</span>
			<p class="console-desc">{activeMeta.desc}</p>
		</div>

		<div class="chamber-list" role="tablist" aria-label="Marine specimen chambers">
			{#each MODES as m (m.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeMode === m.id}
					class={['chamber-btn mono', { 'is-active': activeMode === m.id }]}
					onclick={() => chooseMode(m.id)}
				>
					<span class="ch-code">{m.code}</span>
					<span>{m.label}</span>
				</button>
			{/each}
		</div>

		<div class="console-row">
			<button
				type="button"
				class={['mini-btn mono', { 'is-active': wipeType === 0 }]}
				onclick={() => chooseWipe(0)}
			>
				CELLULAR
			</button>
			<button
				type="button"
				class={['mini-btn mono', { 'is-active': wipeType === 1 }]}
				onclick={() => chooseWipe(1)}
			>
				LATTICE
			</button>
		</div>

		<div class="console-row">
			<button type="button" class="mini-btn primary mono" onclick={() => simHandle?.reseed()}>
				RE-SEED
			</button>
			<button type="button" class="mini-btn mono" onclick={() => simHandle?.togglePlay()}>
				{isPlaying ? 'FREEZE' : 'FLOW'}
			</button>
		</div>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.022 205);
		color: oklch(0.94 0.018 155);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.bio-tank {
		--abyss: oklch(0.11 0.022 205);
		--glass: oklch(0.12 0.024 205 / 0.72);
		--lichen: oklch(0.84 0.11 168);
		--pearl: oklch(0.94 0.018 155);
		--muted: oklch(0.72 0.025 182);
		--line: oklch(0.84 0.11 168 / 0.22);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--abyss);
		color: var(--pearl);
		overflow: hidden;
	}

	.bio-tank *,
	.bio-tank *::before,
	.bio-tank *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.lichen {
		color: var(--lichen);
	}

	.tank-wrap {
		position: absolute;
		inset: 0;
	}

	.sim-canvas {
		display: block;
		width: 100%;
		height: 100%;
		cursor: crosshair;
		touch-action: none;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		padding: 2rem;
	}

	.specimen-tag {
		position: absolute;
		top: 1.15rem;
		left: 1rem;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
	}

	.tag-line {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.bio-dot {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--lichen);
		box-shadow: 0 0 12px var(--lichen);
	}

	.brand {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		color: var(--pearl);
	}

	.specimen-meta {
		margin: 0;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
		display: inline-flex;
		gap: 0.45rem;
		padding-left: 1rem;
	}

	.sep {
		color: var(--line);
	}

	.edge-console {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(16px);
		padding: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.console-head {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.console-title {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: var(--pearl);
	}

	.console-desc {
		margin: 0;
		font-size: 0.72rem;
		line-height: 1.4;
		color: var(--muted);
	}

	.chamber-list {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.chamber-btn,
	.mini-btn {
		min-height: 44px;
		padding: 0.42rem 0.55rem;
		border: 1px solid var(--line);
		background: oklch(0.11 0.022 205 / 0.75);
		color: var(--pearl);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
	}

	.ch-code {
		color: var(--lichen);
	}

	.chamber-btn.is-active,
	.mini-btn.is-active,
	.mini-btn.primary {
		background: var(--lichen);
		color: oklch(0.11 0.022 205);
		border-color: var(--lichen);
	}

	.chamber-btn.is-active .ch-code {
		color: oklch(0.11 0.022 205);
	}

	.console-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.35rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.chamber-btn:not(.is-active):hover,
		.mini-btn:not(.is-active):not(.primary):hover {
			border-color: var(--lichen);
			background: oklch(0.19 0.035 190 / 0.88);
		}
	}

	@media (min-width: 900px) {
		.specimen-tag {
			top: 1.75rem;
			left: 2rem;
		}

		.edge-console {
			left: auto;
			right: 2rem;
			bottom: 2rem;
			width: 256px;
			padding: 1rem;
			gap: 0.65rem;
		}

		.chamber-list {
			grid-template-columns: 1fr;
		}

		.chamber-btn {
			justify-content: flex-start;
			padding-inline: 0.75rem;
		}
	}
</style>
