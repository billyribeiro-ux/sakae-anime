<script lang="ts">
	import '@fontsource/cormorant-garamond/500.css';
	import '@fontsource/cormorant-garamond/600-italic.css';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import { Geometry, Mesh, Program, Renderer, Texture, Transform } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface SculpturePlate {
		id: string;
		accession: string;
		title: string;
		quarry: string;
		era: string;
		dimensions: string;
		depthBias: number;
		accentHue: number;
		description: string;
	}

	const PLATES: SculpturePlate[] = [
		{
			id: 'pietra-01',
			accession: 'FP-014 · VERONA',
			title: 'Stele del Silenzio',
			quarry: 'Vicenza Soft Limestone',
			era: '1648 · Restored 2026',
			dimensions: '240 × 118 × 42 cm',
			depthBias: 0.048,
			accentHue: 0.14,
			description: 'Bas-relief drapery carved at 14mm maximum undercut; scroll depth-displacement reveals oblique raking light across chisel strata.'
		},
		{
			id: 'pietra-02',
			accession: 'FP-029 · CARRARA',
			title: 'Arco di Calcite II',
			quarry: 'Roman Travertine Vein-Cut',
			era: '1712 · Restored 2026',
			dimensions: '310 × 165 × 58 cm',
			depthBias: 0.062,
			accentHue: 0.09,
			description: 'Porous sedimentary bands mapped into a procedural heightfield; pointer refraction lens simulates mineral water over warm calcite.'
		},
		{
			id: 'pietra-03',
			accession: 'FP-041 · VICENZA',
			title: 'Fregio delle Ombre',
			quarry: 'Pietra di Nanto',
			era: '1589 · Restored 2026',
			dimensions: '195 × 96 × 31 cm',
			depthBias: 0.055,
			accentHue: 0.18,
			description: 'Architectural cornice fragment surveyed via photogrammetric depth bands and driven by single-clock Lenis velocity waves.'
		}
	];

	const VERT = /* glsl */ `
		attribute vec2 position;
		attribute vec2 uv;
		varying vec2 vUv;
		uniform float uVelocity;
		uniform float uTime;

		void main() {
			vUv = uv;
			vec3 pos = vec3(position, 0.0);
			float wave = sin(uv.x * 3.14159 + uTime * 1.1) * uVelocity * 0.028;
			pos.y += wave;
			gl_Position = vec4(pos, 1.0);
		}
	`;

	const FRAG = /* glsl */ `
		precision highp float;
		varying vec2 vUv;
		uniform sampler2D uDiffuse;
		uniform sampler2D uDepth;
		uniform float uTime;
		uniform float uProgress;
		uniform float uVelocity;
		uniform float uHover;
		uniform vec2 uMouse;
		uniform float uDepthBias;

		void main() {
			vec2 uv = vUv;
			float depth = texture2D(uDepth, uv).r;

			// Parallax depth displacement from scroll progress + pointer vector
			vec2 pointerShift = (uMouse - 0.5) * (0.045 + uHover * 0.035);
			float scrollShift = (uProgress - 0.5) * uDepthBias * 2.2;
			vec2 displacedUv = uv + (depth - 0.5) * (pointerShift + vec2(0.0, scrollShift));

			// Liquid refractive ripple around hover lens + scroll velocity
			float dist = distance(uv, uMouse);
			float lens = smoothstep(0.36, 0.0, dist) * (0.28 + uHover * 0.72);
			float ripple = sin(dist * 26.0 - uTime * 3.4) * 0.008 * lens;
			vec2 flow = vec2(
				sin(uv.y * 9.0 + uTime * 0.9) * 0.004 * (0.35 + abs(uVelocity)),
				cos(uv.x * 7.0 - uTime * 0.7) * 0.004 * (0.35 + abs(uVelocity))
			);

			vec2 sampleUv = clamp(displacedUv + flow + normalize(uv - uMouse + 0.0001) * ripple, 0.002, 0.998);

			// Subtle RGB IOR chromatic split at grazing relief edges
			float split = (0.0028 + abs(uVelocity) * 0.006 + lens * 0.005) * (0.4 + depth);
			float r = texture2D(uDiffuse, clamp(sampleUv + vec2(split, 0.0), 0.002, 0.998)).r;
			float g = texture2D(uDiffuse, sampleUv).g;
			float b = texture2D(uDiffuse, clamp(sampleUv - vec2(split, 0.0), 0.002, 0.998)).b;
			vec3 col = vec3(r, g, b);

			// Raking museum spotlight + caustic sheen
			float dX = texture2D(uDepth, clamp(sampleUv + vec2(0.006, 0.0), 0.0, 1.0)).r - depth;
			float dY = texture2D(uDepth, clamp(sampleUv + vec2(0.0, 0.006), 0.0, 1.0)).r - depth;
			vec3 normal = normalize(vec3(-dX * 9.5, -dY * 9.5, 1.0));
			vec3 lightDir = normalize(vec3(uMouse.x - 0.5 + sin(uTime * 0.45) * 0.22, 0.45 - uMouse.y, 0.85));
			float diff = max(dot(normal, lightDir), 0.0);
			float spec = pow(max(dot(reflect(-lightDir, normal), vec3(0.0, 0.0, 1.0)), 0.0), 22.0);
			float caustic = smoothstep(0.62, 0.95, sin(sampleUv.x * 18.0 + uTime * 0.8) * cos(sampleUv.y * 14.0 - uTime * 0.6)) * 0.08 * (0.4 + lens);

			col = col * (0.78 + diff * 0.34) + vec3(0.95, 0.86, 0.72) * (spec * 0.24 + caustic);
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	function createProceduralStoneTextures(gl: WebGLRenderingContext, seed: number) {
		const w = 512;
		const h = 384;
		const diffCanvas = document.createElement('canvas');
		diffCanvas.width = w;
		diffCanvas.height = h;
		const dCtx = diffCanvas.getContext('2d');

		const depthCanvas = document.createElement('canvas');
		depthCanvas.width = w;
		depthCanvas.height = h;
		const zCtx = depthCanvas.getContext('2d');

		if (dCtx && zCtx) {
			// Warm alabaster & travertine strata
			const bgGrad = dCtx.createLinearGradient(0, 0, w, h);
			bgGrad.addColorStop(0, `hsl(${36 + seed * 4}, 24%, 87%)`);
			bgGrad.addColorStop(0.5, `hsl(${32 + seed * 3}, 18%, 79%)`);
			bgGrad.addColorStop(1, `hsl(${28 + seed * 3}, 16%, 68%)`);
			dCtx.fillStyle = bgGrad;
			dCtx.fillRect(0, 0, w, h);

			// Depth base
			zCtx.fillStyle = '#484848';
			zCtx.fillRect(0, 0, w, h);

			// Architectural arches & fluted relief columns
			for (let i = 0; i < 9; i++) {
				const x = 42 + i * 52;
				const colGrad = dCtx.createLinearGradient(x, 0, x + 36, 0);
				colGrad.addColorStop(0, 'rgba(65, 52, 40, 0.24)');
				colGrad.addColorStop(0.45, 'rgba(252, 246, 236, 0.45)');
				colGrad.addColorStop(1, 'rgba(72, 56, 42, 0.28)');
				dCtx.fillStyle = colGrad;
				dCtx.fillRect(x, 42, 34, h - 84);

				const zGrad = zCtx.createLinearGradient(x, 0, x + 34, 0);
				zGrad.addColorStop(0, '#3a3a3a');
				zGrad.addColorStop(0.5, '#e8e8e8');
				zGrad.addColorStop(1, '#3a3a3a');
				zCtx.fillStyle = zGrad;
				zCtx.fillRect(x, 42, 34, h - 84);
			}

			// Sculpted circular medallion relief
			const cx = w * (0.48 + (seed - 1) * 0.06);
			const cy = h * 0.48;
			const r = 104;
			const medGrad = dCtx.createRadialGradient(cx - 24, cy - 24, 10, cx, cy, r);
			medGrad.addColorStop(0, 'rgba(255, 250, 240, 0.92)');
			medGrad.addColorStop(0.65, 'rgba(198, 178, 154, 0.72)');
			medGrad.addColorStop(1, 'rgba(84, 66, 50, 0.45)');
			dCtx.beginPath();
			dCtx.arc(cx, cy, r, 0, Math.PI * 2);
			dCtx.fillStyle = medGrad;
			dCtx.fill();

			const zMed = zCtx.createRadialGradient(cx, cy, 8, cx, cy, r);
			zMed.addColorStop(0, '#ffffff');
			zMed.addColorStop(0.7, '#b0b0b0');
			zMed.addColorStop(1, '#282828');
			zCtx.beginPath();
			zCtx.arc(cx, cy, r, 0, Math.PI * 2);
			zCtx.fillStyle = zMed;
			zCtx.fill();

			// Fine mineral veins
			dCtx.strokeStyle = 'rgba(92, 72, 54, 0.16)';
			dCtx.lineWidth = 1.4;
			for (let v = 0; v < 26; v++) {
				const y0 = (v / 26) * h;
				dCtx.beginPath();
				dCtx.moveTo(0, y0);
				dCtx.bezierCurveTo(w * 0.33, y0 + Math.sin(v + seed) * 18, w * 0.66, y0 - Math.cos(v) * 18, w, y0 + 6);
				dCtx.stroke();
			}
		}

		const diffuse = new Texture(gl, { image: diffCanvas, generateMipmaps: false });
		const depth = new Texture(gl, { image: depthCanvas, generateMipmaps: false });
		return { diffuse, depth };
	}

	let activePlateIndex = $state(0);
	let scrollProgress = $state(0);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	let rakingAngle = $state(34);
	let lenisInstance: Lenis | null = null;
	let rootEl: HTMLElement | null = null;

	const currentPlate = $derived(PLATES[activePlateIndex] ?? PLATES[0]);

	function focusPlate(index: number) {
		activePlateIndex = index;
		rakingAngle = 28 + index * 16;
		if (!rootEl || reducedMotion) return;
		const target = rootEl.querySelector<HTMLElement>(`[data-plate-article="${index}"]`);
		if (target && lenisInstance) {
			lenisInstance.scrollTo(target, { offset: -28, duration: 1.05 });
		}
	}

	function cycleRakingLight() {
		rakingAngle = ((rakingAngle + 24) % 90) + 12;
	}

	const attachAlabasterRig: Attachment<HTMLElement> = (node) => {
		rootEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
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
			duration: 1.15,
			smoothWheel: true,
			wheelMultiplier: 0.95
		});
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const canvas = node.querySelector<HTMLCanvasElement>('[data-shared-ogl]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		const texturesToDispose: WebGLTexture[] = [];
		const planeEntries: Array<{
			el: HTMLElement;
			program: Program;
			mesh: Mesh;
			scene: Transform;
			hoverTween: { value: number };
			mouse: [number, number];
			onEnter: () => void;
			onLeave: () => void;
			onMove: (e: PointerEvent) => void;
		}> = [];

		let sharedGeo: Geometry | null = null;
		let scrollVelocity = 0;

		if (canvas) {
			try {
				renderer = new Renderer({
					canvas,
					alpha: true,
					antialias: true,
					dpr: Math.min(window.devicePixelRatio || 1, 2)
				});
				const gl = renderer.gl;
				glCtx = gl;
				gl.clearColor(0, 0, 0, 0);

				sharedGeo = new Geometry(gl, {
					position: { size: 2, data: new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]) },
					uv: { size: 2, data: new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]) }
				});

				const domPlates = Array.from(node.querySelectorAll<HTMLElement>('[data-gl-plate]'));
				domPlates.forEach((el, idx) => {
					const { diffuse, depth } = createProceduralStoneTextures(gl, idx);
					if (diffuse.texture) texturesToDispose.push(diffuse.texture);
					if (depth.texture) texturesToDispose.push(depth.texture);

					const hoverTween = { value: 0 };
					const mouse: [number, number] = [0.5, 0.5];
					const plateMeta = PLATES[idx % PLATES.length];

					const program = new Program(gl, {
						vertex: VERT,
						fragment: FRAG,
						uniforms: {
							uDiffuse: { value: diffuse },
							uDepth: { value: depth },
							uTime: { value: 0 },
							uProgress: { value: 0.5 },
							uVelocity: { value: 0 },
							uHover: { value: 0 },
							uMouse: { value: mouse },
							uDepthBias: { value: plateMeta.depthBias }
						},
						transparent: true
					});

					const scene = new Transform();
					const mesh = new Mesh(gl, { geometry: sharedGeo!, program });
					mesh.setParent(scene);

					const onEnter = () => {
						gsap.to(hoverTween, { value: 1, duration: 0.55, ease: 'power3.out', overwrite: true });
					};
					const onLeave = () => {
						gsap.to(hoverTween, { value: 0, duration: 0.65, ease: 'power3.out', overwrite: true });
					};
					const onMove = (ev: PointerEvent) => {
						if (ev.pointerType !== 'mouse') return;
						const rect = el.getBoundingClientRect();
						mouse[0] = (ev.clientX - rect.left) / Math.max(rect.width, 1);
						mouse[1] = 1 - (ev.clientY - rect.top) / Math.max(rect.height, 1);
					};

					el.addEventListener('pointerenter', onEnter);
					el.addEventListener('pointerleave', onLeave);
					el.addEventListener('pointermove', onMove);

					planeEntries.push({ el, program, mesh, scene, hoverTween, mouse, onEnter, onLeave, onMove });
				});

				webglReady = true;
			} catch {
				webglReady = false;
			}
		}

		const resizeCanvas = () => {
			if (!renderer) return;
			renderer.setSize(window.innerWidth, window.innerHeight);
		};
		resizeCanvas();
		window.addEventListener('resize', resizeCanvas);

		const ctx = gsap.context(() => {
			const articles = gsap.utils.toArray<HTMLElement>('[data-plate-article]', node);
			articles.forEach((art, idx) => {
				ScrollTrigger.create({
					trigger: art,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activePlateIndex = idx;
					},
					onEnterBack: () => {
						activePlateIndex = idx;
					}
				});
			});
		}, node);

		lenis.on('scroll', (e: { velocity: number; progress: number }) => {
			scrollVelocity = Math.max(-2.5, Math.min(2.5, e.velocity * 0.08));
			scrollProgress = e.progress;
		});

		const onTick = (timeSec: number) => {
			if (document.hidden) return;
			const timeMs = timeSec * 1000;
			lenis.raf(timeMs);
			scrollVelocity *= 0.92;

			if (renderer && glCtx) {
				const gl = glCtx;
				const dpr = renderer.dpr;
				const viewH = window.innerHeight;
				gl.enable(gl.SCISSOR_TEST);
				gl.clear(gl.COLOR_BUFFER_BIT);

				for (const entry of planeEntries) {
					const rect = entry.el.getBoundingClientRect();
					if (rect.bottom < -40 || rect.top > viewH + 40 || rect.width < 2 || rect.height < 2) {
						continue;
					}
					const x = Math.round(rect.left * dpr);
					const y = Math.round((viewH - rect.bottom) * dpr);
					const w = Math.round(rect.width * dpr);
					const h = Math.round(rect.height * dpr);

					gl.viewport(x, y, w, h);
					gl.scissor(x, y, w, h);

					const localProg = Math.min(1, Math.max(0, 1 - rect.bottom / (viewH + rect.height)));
					entry.program.uniforms.uTime.value = timeSec + rakingAngle * 0.02;
					entry.program.uniforms.uProgress.value = localProg;
					entry.program.uniforms.uVelocity.value = scrollVelocity;
					entry.program.uniforms.uHover.value = entry.hoverTween.value;
					entry.program.uniforms.uMouse.value = entry.mouse;

					renderer.render({ scene: entry.scene });
				}
				gl.disable(gl.SCISSOR_TEST);
			}
		};
		gsap.ticker.add(onTick);

		return () => {
			window.removeEventListener('resize', resizeCanvas);
			gsap.ticker.remove(onTick);
			webglReady = false;
			for (const entry of planeEntries) {
				entry.el.removeEventListener('pointerenter', entry.onEnter);
				entry.el.removeEventListener('pointerleave', entry.onLeave);
				entry.el.removeEventListener('pointermove', entry.onMove);
				entry.program.remove();
			}
			sharedGeo?.remove();
			if (glCtx) {
				for (const tex of texturesToDispose) {
					glCtx.deleteTexture(tex);
				}
				glCtx.getExtension('WEBGL_lose_context')?.loseContext();
			}
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootEl = null;
		};
	}
</script>

<div class="alabaster-root" {@attach attachAlabasterRig}>
	{#if !reducedMotion}
		<canvas class="shared-ogl-canvas" data-shared-ogl aria-hidden="true"></canvas>
	{/if}

	<header class="museum-header">
		<div class="museum-brand">
			<span class="stone-seal" aria-hidden="true"></span>
			<div>
				<span class="brand-title">Fondazione Pietra</span>
				<span class="brand-loc">ARCHIVIO LAPIDEO · VERONA</span>
			</div>
		</div>
		<div class="museum-status">
			<span class="stat-chip">RAKING {rakingAngle}°</span>
			<span class="stat-chip warm">{currentPlate.accession}</span>
		</div>
	</header>

	<section class="hero-gallery">
		<div class="hero-layout">
			<div class="hero-text">
				<span class="kicker">SALONE DEL RILIEVO · DEPTH-DISPLACEMENT ARCHIVE</span>
				<h1 class="museum-h1">
					Carved Strata,<br />
					<em>Refracted</em> in Motion.
				</h1>
				<p class="museum-lead">
					Photogrammetric depth maps drive a single shared OGL liquid-optics shader synced to DOM
					sculpture plates—displacing carved travertine relief with scroll velocity and pointer light.
				</p>

				<div class="action-strip">
					<button type="button" class="bronze-btn" onclick={cycleRakingLight}>
						SHIFT RAKING ANGLE ({rakingAngle}°)
					</button>
					<div class="plate-selector" role="group" aria-label="Select sculpture plate">
						{#each PLATES as plate, idx (plate.id)}
							{const isSelected = $derived(idx === activePlateIndex)}
							<button
								type="button"
								class={['sel-btn', { active: isSelected }]}
								onclick={() => focusPlate(idx)}
								aria-pressed={isSelected}
							>
								0{idx + 1}
							</button>
						{/each}
					</div>
				</div>

				<dl class="catalogue-meta">
					<div><dt>WORK</dt><dd>{currentPlate.title}</dd></div>
					<div><dt>STONE</dt><dd>{currentPlate.quarry}</dd></div>
					<div><dt>ERA</dt><dd>{currentPlate.era}</dd></div>
					<div><dt>SCROLL</dt><dd>{Math.round(scrollProgress * 100)}%</dd></div>
				</dl>
			</div>

			<div class="hero-plate-frame">
				<div class={['gl-plate-box hero', { 'gl-active': webglReady }]} data-gl-plate>
					<!-- Accessible procedural relief fallback -->
					<svg viewBox="0 0 520 390" class="fallback-relief" aria-label="{currentPlate.title} relief plate">
						<defs>
							<linearGradient id="trav-bg" x1="0" y1="0" x2="1" y2="1">
								<stop offset="0%" stop-color="oklch(89% 0.02 80)" />
								<stop offset="100%" stop-color="oklch(74% 0.025 70)" />
							</linearGradient>
						</defs>
						<rect width="520" height="390" fill="url(#trav-bg)" />
						<circle cx="260" cy="192" r="106" fill="oklch(84% 0.022 76)" stroke="oklch(54% 0.095 62)" stroke-width="1.5" />
						<circle cx="260" cy="192" r="68" fill="none" stroke="oklch(42% 0.03 65)" stroke-dasharray="4 6" />
					</svg>
				</div>
				<div class="plate-plaque">
					<span>{currentPlate.accession}</span>
					<span>{currentPlate.dimensions}</span>
				</div>
			</div>
		</div>
	</section>

	<section class="archive-corridor" aria-label="Sculptural depth-displacement plates">
		<div class="corridor-head">
			<span class="kicker">02 · DOM-TRACKED OGL RELIEF PLATES</span>
			<h2>Three Surveyed Limestone Fragments Under Scroll Displacement</h2>
		</div>

		<div class="corridor-stack">
			{#each PLATES as plate, idx (plate.id)}
				<article class="plate-entry" data-plate-article={idx}>
					<div class="entry-copy">
						<span class="entry-idx">{plate.accession}</span>
						<h3>{plate.title}</h3>
						<p class="entry-sub">{plate.quarry} · {plate.era}</p>
						<p class="entry-desc">{plate.description}</p>
						<span class="entry-dim">{plate.dimensions}</span>
					</div>

					<div class="entry-media">
						<div class={['gl-plate-box', { 'gl-active': webglReady }]} data-gl-plate>
							<svg viewBox="0 0 480 320" class="fallback-relief" aria-label="{plate.title} depth relief">
								<rect width="480" height="320" fill="oklch(85% 0.02 78)" />
								<circle cx="240" cy="160" r="88" fill="oklch(78% 0.025 72)" stroke="oklch(54% 0.095 62)" />
							</svg>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.alabaster-root {
		--bg: oklch(94.8% 0.015 82);
		--bg-panel: oklch(91.6% 0.018 80);
		--ink: oklch(20% 0.02 55);
		--ink-muted: oklch(44% 0.02 60);
		--bronze: oklch(52% 0.095 62);
		--rule: oklch(20% 0.02 55 / 0.16);
		--font-serif: 'Cormorant Garamond', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		position: relative;
		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(960px 560px at 18% 8%, oklch(98% 0.012 85 / 0.8), transparent 65%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.shared-ogl-canvas {
		pointer-events: none;
		position: fixed;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 15;
	}

	.museum-header {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(94.8% 0.015 82 / 0.9);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.museum-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.stone-seal {
		width: 1.45rem;
		height: 1.45rem;
		border: 1.5px solid var(--bronze);
		border-radius: 50%;
		background: radial-gradient(circle, var(--bronze) 28%, transparent 32%);
		flex-shrink: 0;
	}

	.brand-title {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.3rem;
		font-weight: 600;
		line-height: 1;
	}

	.brand-loc {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--ink-muted);
	}

	.museum-status {
		display: flex;
		gap: 0.45rem;
	}

	.stat-chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		padding: 0.3rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--bg-panel);
		font-variant-numeric: tabular-nums;
	}

	.stat-chip.warm {
		border-color: var(--bronze);
		color: var(--bronze);
	}

	.hero-gallery {
		position: relative;
		z-index: 10;
		padding: 1.5rem 1rem 2.5rem;
		border-bottom: 1px solid var(--rule);
	}

	.hero-layout {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.hero-text {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		color: var(--bronze);
	}

	.museum-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 500;
		font-size: clamp(2.7rem, 6.2vw, 5.2rem);
		line-height: 0.96;
		letter-spacing: -0.02em;
		min-height: 2.05em;
	}

	.museum-h1 em {
		font-style: italic;
		color: var(--bronze);
	}

	.museum-lead {
		margin: 0;
		max-width: 48ch;
		min-height: 4.8em;
		font-size: clamp(0.95rem, 1.25vw, 1.06rem);
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.action-strip {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.7rem;
	}

	.bronze-btn {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--ink);
		color: var(--bg);
		border: 1px solid var(--ink);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		cursor: pointer;
		transition: background 180ms ease, border-color 180ms ease;
	}

	.plate-selector {
		display: flex;
		gap: 0.35rem;
	}

	.sel-btn {
		min-width: 44px;
		min-height: 44px;
		background: var(--bg-panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
		transition: border-color 180ms ease, background 180ms ease, color 180ms ease;
	}

	.sel-btn.active {
		background: var(--bronze);
		border-color: var(--bronze);
		color: var(--bg);
	}

	.catalogue-meta {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.catalogue-meta dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.catalogue-meta dd {
		margin: 0;
		font-size: 0.88rem;
		font-weight: 600;
	}

	.hero-plate-frame {
		border: 1px solid var(--rule);
		background: var(--bg-panel);
		padding: 0.85rem;
	}

	.gl-plate-box {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		border: 1px solid var(--rule);
		background: oklch(86% 0.02 78);
	}

	.gl-plate-box.gl-active .fallback-relief {
		opacity: 0;
	}

	.fallback-relief {
		display: block;
		width: 100%;
		height: 100%;
		transition: opacity 240ms ease;
	}

	.plate-plaque {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		color: var(--ink-muted);
	}

	.archive-corridor {
		position: relative;
		z-index: 10;
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.corridor-head {
		margin-bottom: 2rem;
	}

	.corridor-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-serif);
		font-weight: 500;
		font-size: clamp(1.9rem, 4vw, 3rem);
		line-height: 1.05;
	}

	.corridor-stack {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.plate-entry {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--rule);
		align-items: start;
	}

	.entry-idx {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--bronze);
	}

	.entry-copy h3 {
		margin: 0.3rem 0 0.2rem;
		font-family: var(--font-serif);
		font-size: clamp(1.7rem, 3vw, 2.4rem);
		font-weight: 500;
	}

	.entry-sub {
		margin: 0 0 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.entry-desc {
		margin: 0 0 0.85rem;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.entry-dim {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--bg-panel);
	}

	@media (hover: hover) and (pointer: fine) {
		.bronze-btn:hover {
			background: var(--bronze);
			border-color: var(--bronze);
		}

		.sel-btn:hover {
			border-color: var(--bronze);
		}
	}

	@media (min-width: 768px) {
		.museum-header {
			padding: 0.9rem 1.75rem;
		}

		.hero-gallery {
			padding: 2rem 1.75rem 3rem;
		}

		.catalogue-meta {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.archive-corridor {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.museum-header {
			padding: 0.95rem 2.5rem;
		}

		.hero-gallery {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-layout {
			width: 100%;
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.plate-entry {
			grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
			gap: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.shared-ogl-canvas {
			display: none;
		}

		.gl-plate-box.gl-active .fallback-relief {
			opacity: 1;
		}
	}
</style>
