<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface PrintEdition {
		id: string;
		code: string;
		title: string;
		mesh: string;
		ink: string;
		notes: string;
	}

	const EDITIONS: PrintEdition[] = [
		{
			id: 'rw-01',
			code: 'RW-01 · 12 LPI',
			title: 'Kinetik Druck I',
			mesh: 'Coarse Raster → 300 DPI',
			ink: 'Cobalt & Carbon Soy',
			notes: 'Scroll quantizer resolves raw 8-pixel halftone blocks into razor-sharp lithographic overprint geometry.'
		},
		{
			id: 'rw-02',
			code: 'RW-02 · 24 LPI',
			title: 'Raster Monolith',
			mesh: 'Bitmapped Relief Plate',
			ink: 'Vermilion & Graphite',
			notes: 'Chromatic RGB offset separates ink drums during scroll velocity bursts before locking into crisp registration.'
		},
		{
			id: 'rw-03',
			code: 'RW-03 · 60 LPI',
			title: 'Offset Proof 88',
			mesh: 'Micro-Dot Stochastic',
			ink: 'Titanium White on Slate',
			notes: 'High-density litho proof plate calibrated for archival cotton rag stock with zero moiré.'
		}
	];

	const VERT = /* glsl */ `
		attribute vec2 position;
		varying vec2 vUv;
		void main() {
			vUv = position * 0.5 + 0.5;
			gl_Position = vec4(position, 0.0, 1.0);
		}
	`;

	const FRAG = /* glsl */ `
		precision highp float;
		varying vec2 vUv;
		uniform sampler2D uTex;
		uniform float uPixelation;
		uniform float uTime;
		uniform float uVelocity;

		void main() {
			float cells = mix(10.0, 260.0, clamp(1.0 - uPixelation, 0.0, 1.0));
			vec2 qUv = floor(vUv * cells) / cells + 0.5 / cells;
			float split = (uPixelation * 0.018) + abs(uVelocity) * 0.006;

			float r = texture2D(uTex, clamp(qUv + vec2(split, 0.0), 0.002, 0.998)).r;
			float g = texture2D(uTex, clamp(qUv, 0.002, 0.998)).g;
			float b = texture2D(uTex, clamp(qUv - vec2(split, 0.0), 0.002, 0.998)).b;
			vec3 col = vec3(r, g, b);

			// Subtle scanline registration grid when coarse
			float grid = smoothstep(0.92, 0.99, fract(vUv.x * cells)) + smoothstep(0.92, 0.99, fract(vUv.y * cells));
			col = mix(col, col * 0.72, clamp(grid, 0.0, 1.0) * uPixelation * 0.65);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	function buildLithoTexture(gl: WebGLRenderingContext) {
		const w = 512;
		const h = 384;
		const c = document.createElement('canvas');
		c.width = w;
		c.height = h;
		const ctx = c.getContext('2d');
		if (ctx) {
			ctx.fillStyle = '#141720';
			ctx.fillRect(0, 0, w, h);

			// Brutalist litho blocks & concentric arcs
			ctx.fillStyle = '#3366ff';
			ctx.fillRect(36, 36, 210, 312);

			ctx.fillStyle = '#eb442c';
			ctx.beginPath();
			ctx.arc(324, 192, 128, 0, Math.PI * 2);
			ctx.fill();

			ctx.fillStyle = '#f2efe9';
			ctx.beginPath();
			ctx.arc(246, 192, 76, 0, Math.PI * 2);
			ctx.fill();

			ctx.strokeStyle = '#141720';
			ctx.lineWidth = 10;
			for (let i = 0; i < 6; i++) {
				ctx.beginPath();
				ctx.moveTo(40, 68 + i * 52);
				ctx.lineTo(472, 68 + i * 52);
				ctx.stroke();
			}
		}
		return new Texture(gl, { image: c, generateMipmaps: false });
	}

	let activeIdx = $state(0);
	let sharpness = $state(42);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentEdition = $derived(EDITIONS[activeIdx] ?? EDITIONS[0]);

	function toggleSharpness() {
		sharpness = sharpness > 75 ? 18 : 96;
	}

	function selectEdition(idx: number) {
		activeIdx = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-edition-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachRasterRig: Attachment<HTMLElement> = (node) => {
		rootEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			sharpness = 100;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		// The plugin starts a persistent RAF on import, even without any triggers.
		let detached = false;
		let stop: (() => void) | undefined;
		const { globals } = gsap.core as typeof gsap.core & { globals?: () => { ScrollTrigger?: unknown } };
		const firstRegistration = globals && !globals().ScrollTrigger;
		void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
			const runtime = ScrollTrigger as typeof ScrollTrigger & { cinemaPaused?: boolean };
			const owned = firstRegistration || runtime.cinemaPaused;
			gsap.registerPlugin(ScrollTrigger);
			if (runtime.cinemaPaused) {
				ScrollTrigger.enable();
				delete runtime.cinemaPaused;
			}

			const release = () => {
				// A pre-existing plugin, another trigger or another ticker user belongs to the host.
				if (!owned || ScrollTrigger.getAll().length) return;
				const { _listeners } = gsap.ticker as gsap.Ticker & { _listeners?: unknown[] };
				if (!_listeners?.every((fn) => fn === gsap.updateRoot)) return;
				ScrollTrigger.disable(false, false);
				runtime.cinemaPaused = true;
				if (!gsap.globalTimeline.getChildren().some((item) => !item.paused())) gsap.ticker.sleep();
			};
			if (detached) return release();
			const dispose = startMotion(node, ScrollTrigger);
			stop = () => {
				dispose();
				release();
			};
		});

		return () => {
			detached = true;
			mq.removeEventListener('change', onMotion);
			stop?.();
		};
	};

	function startMotion(node: HTMLElement, ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger) {
		const lenis = new Lenis({
			duration: 1.12,
			smoothWheel: true,
			wheelMultiplier: 0.95
		});
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const canvas = node.querySelector<HTMLCanvasElement>('[data-raster-canvas]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		let program: Program | null = null;
		let geometry: Triangle | null = null;
		let mesh: Mesh | null = null;
		let lithoTex: Texture | null = null;
		let ro: ResizeObserver | null = null;

		const syncSize = () => {
			if (!renderer || !canvas) return;
			const host = canvas.parentElement ?? canvas;
			const rect = host.getBoundingClientRect();
			renderer.setSize(Math.max(1, Math.round(rect.width)), Math.max(1, Math.round(rect.height)));
			canvas.style.width = '100%';
			canvas.style.height = '100%';
		};

		if (canvas) {
			try {
				renderer = new Renderer({
					canvas,
					alpha: false,
					antialias: true,
					dpr: Math.min(window.devicePixelRatio || 1, 2)
				});
				glCtx = renderer.gl;
				lithoTex = buildLithoTexture(glCtx);
				geometry = new Triangle(glCtx);
				program = new Program(glCtx, {
					vertex: VERT,
					fragment: FRAG,
					uniforms: {
						uTex: { value: lithoTex },
						uPixelation: { value: 0.72 },
						uTime: { value: 0 },
						uVelocity: { value: 0 }
					}
				});
				mesh = new Mesh(glCtx, { geometry, program });
				syncSize();
				ro = new ResizeObserver(syncSize);
				if (canvas.parentElement) ro.observe(canvas.parentElement);
				webglReady = true;
			} catch {
				webglReady = false;
			}
		}

		let scrollVel = 0;
		lenis.on('scroll', (e: { velocity: number; progress: number }) => {
			scrollVel = Math.max(-2, Math.min(2, e.velocity * 0.06));
			sharpness = Math.round(14 + e.progress * 86);
		});

		const ctx = gsap.context(() => {
			const intro = { s: 12 };
			gsap.to(intro, {
				s: 88,
				duration: 2.2,
				ease: 'power2.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					sharpness = Math.round(intro.s);
				}
			});

			const rows = gsap.utils.toArray<HTMLElement>('[data-edition-row]', node);
			rows.forEach((row, idx) => {
				ScrollTrigger.create({
					trigger: row,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activeIdx = idx;
					},
					onEnterBack: () => {
						activeIdx = idx;
					}
				});
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			lenis.raf(timeSec * 1000);
			scrollVel *= 0.9;
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uPixelation.value = 1 - sharpness / 100;
				program.uniforms.uVelocity.value = scrollVel;
				renderer.render({ scene: mesh });
			}
		};
		gsap.ticker.add(onTick);

		return () => {
			disposed = true;
			ro?.disconnect();
			gsap.ticker.remove(onTick);
			webglReady = false;
			program?.remove();
			geometry?.remove();
			if (glCtx && lithoTex?.texture) glCtx.deleteTexture(lithoTex.texture);
			if (glCtx) glCtx.getExtension('WEBGL_lose_context')?.loseContext();
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootEl = null;
		};
	}
</script>

<div class="raster-root" {@attach attachRasterRig}>
	<header class="raster-bar">
		<div class="brand">
			<span class="dot-grid" aria-hidden="true"></span>
			<span class="brand-name">RASTERWERK</span>
			<span class="brand-sub">LITHOGRAPHY ATELIER · STUTTGART</span>
		</div>
		<div class="status">
			<span class="chip">SHARP {sharpness}%</span>
			<span class="chip blue">{currentEdition.code}</span>
		</div>
	</header>

	<section class="hero-raster">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">OGL QUANTIZER · SCROLL PIXELATE-TO-SHARP</span>
				<h1 class="raster-h1">
					COARSE<br />
					TO<br />
					<span class="blue-txt">SHARP.</span>
				</h1>
				<p class="raster-lead">
					Scroll scrubs a real-time OGL quantization shader from 10-cell brutalist bitmap blocks
					into 260-line high-contrast lithographic registration with RGB ink drum split.
				</p>

				<div class="actions">
					<button type="button" class="raster-cta" onclick={toggleSharpness}>
						{sharpness > 75 ? 'DEGRADE TO 12 LPI' : 'RESOLVE TO 300 DPI'}
					</button>
					<div class="tabs" role="group" aria-label="Select print edition">
						{#each EDITIONS as ed, idx (ed.id)}
							{const isCurrent = $derived(idx === activeIdx)}
							<button
								type="button"
								class={['tab-btn', { active: isCurrent }]}
								onclick={() => selectEdition(idx)}
								aria-pressed={isCurrent}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="specs">
					<div><dt>EDITION</dt><dd>{currentEdition.title}</dd></div>
					<div><dt>SCREEN</dt><dd>{currentEdition.mesh}</dd></div>
					<div><dt>INK</dt><dd>{currentEdition.ink}</dd></div>
					<div><dt>RESOLVE</dt><dd>{sharpness}%</dd></div>
				</dl>
			</div>

			<div class="raster-stage">
				{#if !reducedMotion}
					<canvas class={['raster-canvas', { ready: webglReady }]} data-raster-canvas aria-hidden="true"></canvas>
				{/if}
				{#if !webglReady}
					<div class="raster-fallback" aria-label="Lithographic proof preview">
						<span>{currentEdition.title}</span>
					</div>
				{/if}
				<div class="stage-foot">
					<span>{currentEdition.code}</span>
					<span>RESOLUTION {sharpness}%</span>
				</div>
			</div>
		</div>
	</section>

	<section class="editions-band" aria-label="Lithographic proof editions">
		<div class="sec-head">
			<span class="kicker">02 · LITHOGRAPHIC PROOF REGISTRY</span>
			<h2>Three Overprint Editions — Scrubbing Quantizer Resolution on Scroll</h2>
		</div>

		<div class="editions-grid">
			{#each EDITIONS as ed, idx (ed.id)}
				{const isCurrent = $derived(idx === activeIdx)}
				<article class={['ed-card', { active: isCurrent }]} data-edition-row={idx}>
					<span class="ed-code">{ed.code}</span>
					<h3>{ed.title}</h3>
					<p class="ed-sub">{ed.mesh} · {ed.ink}</p>
					<p class="ed-notes">{ed.notes}</p>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.raster-root {
		--bg: oklch(14.5% 0.01 255);
		--panel: oklch(19.5% 0.012 255);
		--ink: oklch(94% 0.008 90);
		--ink-muted: oklch(72% 0.01 250);
		--blue: oklch(62% 0.2 255);
		--red: oklch(59% 0.21 26);
		--rule: oklch(94% 0.008 90 / 0.2);
		--font-display: 'Unbounded Variable', 'Unbounded', system-ui, sans-serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.raster-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 58px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(14.5% 0.01 255 / 0.94);
		border-bottom: 2px solid var(--ink);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.dot-grid {
		width: 24px;
		height: 24px;
		background: radial-gradient(var(--blue) 3px, transparent 3.5px);
		background-size: 8px 8px;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.88rem;
		letter-spacing: 0.05em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--ink-muted);
	}

	.status {
		display: flex;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.chip.blue {
		background: var(--blue);
		border-color: var(--blue);
		font-weight: 700;
	}

	.hero-raster {
		padding: 1.5rem 1rem 2.5rem;
		border-bottom: 2px solid var(--ink);
	}

	.hero-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.hero-copy {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--blue);
		font-weight: 700;
	}

	.raster-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(2.4rem, 7vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.04em;
		min-height: 2.85em;
	}

	.blue-txt {
		color: var(--blue);
	}

	.raster-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.raster-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--ink);
		color: var(--bg);
		border: 2px solid var(--ink);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.tabs {
		display: flex;
		gap: 0.35rem;
	}

	.tab-btn {
		min-width: 44px;
		min-height: 44px;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--blue);
		border-color: var(--blue);
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 2px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.15rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.84rem;
		font-weight: 600;
	}

	.raster-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 2px solid var(--ink);
		background: var(--panel);
		overflow: hidden;
	}

	.raster-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.raster-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-display);
	}

	.stage-foot {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		padding: 0.35rem 0.6rem;
		background: oklch(14.5% 0.01 255 / 0.82);
		font-family: var(--font-mono);
		font-size: 0.62rem;
	}

	.editions-band {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.sec-head {
		margin-bottom: 2rem;
	}

	.sec-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 3.5vw, 2.4rem);
		line-height: 1.1;
	}

	.editions-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.ed-card {
		padding: 1.35rem;
		border: 2px solid var(--rule);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.ed-card.active {
		border-color: var(--blue);
	}

	.ed-code {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--blue);
		font-weight: 700;
	}

	.ed-card h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.15rem;
	}

	.ed-sub {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.ed-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.raster-cta:hover {
			background: var(--blue);
			border-color: var(--blue);
			color: var(--ink);
		}
	}

	@media (min-width: 768px) {
		.raster-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: inline;
		}

		.hero-raster {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.editions-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.raster-bar {
			padding: 0 2.5rem;
		}

		.hero-raster {
			min-height: calc(100dvh - 58px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.raster-stage {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.raster-canvas {
			display: none;
		}
	}
</style>
