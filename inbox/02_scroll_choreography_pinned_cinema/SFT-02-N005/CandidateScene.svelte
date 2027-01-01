<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface LensFolio {
		id: string;
		focal: string;
		aperture: string;
		squeeze: string;
		elements: string;
		coating: string;
		flareHue: string;
		notes: string;
	}

	const FOLIOS: LensFolio[] = [
		{
			id: 'spec-35',
			focal: '35mm',
			aperture: 'T1.4',
			squeeze: '2.0× Front Anamorphic',
			elements: '14 Elements / 11 Groups',
			coating: 'Mercury-Lanthanum AR',
			flareHue: 'Silver-Cyan Streak',
			notes: 'Cylindrical front doublet ground to λ/12 flatness; produces elliptical liquid-chrome bokeh with zero focus breathing.'
		},
		{
			id: 'spec-50',
			focal: '50mm',
			aperture: 'T1.6',
			squeeze: '2.0× Front Anamorphic',
			elements: '15 Elements / 12 Groups',
			coating: 'Dichroic Chrome Multi',
			flareHue: 'Spectral Violet-Silver',
			notes: 'Flagship cinema prime balanced for 65mm full-frame sensors with controlled spherical aberration wide open.'
		},
		{
			id: 'spec-75',
			focal: '75mm',
			aperture: 'T1.8',
			squeeze: '2.0× Front Anamorphic',
			elements: '13 Elements / 10 Groups',
			coating: 'Liquid-Vapor Silver',
			flareHue: 'Cool Cobalt Ribbon',
			notes: 'Portrait telephoto engineered for razor micro-contrast in central zones and organic astigmatic falloff at frame edges.'
		},
		{
			id: 'spec-100',
			focal: '100mm',
			aperture: 'T2.0',
			squeeze: '2.0× Front Anamorphic',
			elements: '16 Elements / 12 Groups',
			coating: 'Achromatic Chrome-IV',
			flareHue: 'Neutral Platinum',
			notes: 'Internal floating rear-focus group holds 1.8m close focus across the entire 270-degree calibrated witness barrel.'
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
		uniform float uTime;
		uniform float uProgress;
		uniform vec2 uMouse;
		uniform vec2 uResolution;

		float smin(float a, float b, float k) {
			float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
			return mix(b, a, h) - k * h * (1.0 - h);
		}

		float map(vec3 p) {
			float t = uTime * 0.85 + uProgress * 4.5;
			vec3 m = vec3((uMouse.x - 0.5) * 2.2, (uMouse.y - 0.5) * 1.4, 0.0);

			float d = length(p - vec3(sin(t * 0.9) * 0.72, cos(t * 0.7) * 0.42, 0.0)) - 0.52;
			d = smin(d, length(p - vec3(cos(t * 1.15) * 0.85, sin(t * 0.8) * 0.52, sin(t * 0.6) * 0.25)) - 0.44, 0.42);
			d = smin(d, length(p - vec3(sin(t * 0.65 + 2.1) * 0.68, cos(t * 1.05 + 1.2) * 0.62, -0.18)) - 0.38, 0.38);
			d = smin(d, length(p - vec3(cos(t * 0.82 + 4.0) * 0.58, sin(t * 1.2 + 2.4) * 0.48, 0.22)) - 0.35, 0.36);
			d = smin(d, length(p - m * 0.65) - 0.32, 0.45);
			return d;
		}

		vec3 calcNormal(vec3 p) {
			vec2 e = vec2(0.0025, 0.0);
			return normalize(vec3(
				map(p + e.xyy) - map(p - e.xyy),
				map(p + e.yxy) - map(p - e.yxy),
				map(p + e.yyx) - map(p - e.yyx)
			));
		}

		vec3 studioEnv(vec3 r) {
			float band1 = smoothstep(0.35, 0.85, sin(r.y * 5.0 + r.x * 2.2));
			float band2 = smoothstep(0.6, 0.96, cos(r.x * 7.0 - r.z * 3.0));
			vec3 base = mix(vec3(0.05, 0.06, 0.09), vec3(0.76, 0.82, 0.92), band1);
			base += vec3(0.95, 0.97, 1.0) * band2 * 0.55;
			return base;
		}

		void main() {
			vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
			vec3 ro = vec3(0.0, 0.0, 3.1);
			vec3 rd = normalize(vec3(uv, -1.55));

			float t = 0.0;
			float hit = 0.0;
			for (int i = 0; i < 48; i++) {
				vec3 p = ro + rd * t;
				float d = map(p);
				if (d < 0.0025) {
					hit = 1.0;
					break;
				}
				if (t > 6.5) break;
				t += d;
			}

			vec3 bg = mix(vec3(0.035, 0.04, 0.055), vec3(0.08, 0.095, 0.13), smoothstep(0.95, 0.0, length(uv)));

			if (hit > 0.5) {
				vec3 p = ro + rd * t;
				vec3 n = calcNormal(p);
				vec3 v = -rd;
				float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.2);

				// Chrome reflection + RGB chromatic dispersion
				vec3 rR = reflect(rd, normalize(n + vec3(0.035, 0.0, 0.0)));
				vec3 rG = reflect(rd, n);
				vec3 rB = reflect(rd, normalize(n - vec3(0.035, 0.0, 0.0)));

				vec3 chrome = vec3(
					studioEnv(rR).r,
					studioEnv(rG).g,
					studioEnv(rB).b
				);

				// Subtle iridescent oil-film rim
				vec3 irid = 0.5 + 0.5 * cos(6.2831 * (fresnel * 1.15 + uTime * 0.08 + vec3(0.0, 0.33, 0.67)));
				vec3 col = mix(chrome * 0.92, irid * 1.15, fresnel * 0.52);
				gl_FragColor = vec4(col, 1.0);
			} else {
				// Subtle optical glow around mercury silhouette
				float glow = exp(-length(uv) * 2.1) * 0.14;
				gl_FragColor = vec4(bg + vec3(0.38, 0.52, 0.78) * glow, 1.0);
			}
		}
	`;

	let activePage = $state(0);
	let scrollProg = $state(0);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;

	const currentFolio = $derived(FOLIOS[activePage] ?? FOLIOS[0]);

	function turnToPage(idx: number) {
		activePage = idx;
	}

	function nextPage() {
		activePage = (activePage + 1) % FOLIOS.length;
	}

	const attachChromeRig: Attachment<HTMLElement> = (node) => {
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

		const canvas = node.querySelector<HTMLCanvasElement>('[data-mercury-canvas]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		let program: Program | null = null;
		let geometry: Triangle | null = null;
		let mesh: Mesh | null = null;
		const mouse: [number, number] = [0.5, 0.5];
		const res: [number, number] = [1, 1];

		const syncCanvasSize = () => {
			if (!renderer || !canvas) return;
			const host = canvas.parentElement ?? canvas;
			const rect = host.getBoundingClientRect();
			const w = Math.max(1, Math.round(rect.width));
			const h = Math.max(1, Math.round(rect.height));
			renderer.setSize(w, h);
			canvas.style.width = '100%';
			canvas.style.height = '100%';
			res[0] = w;
			res[1] = h;
		};

		let ro: ResizeObserver | null = null;
		if (canvas) {
			try {
				renderer = new Renderer({
					canvas,
					alpha: false,
					antialias: true,
					dpr: Math.min(window.devicePixelRatio || 1, 2)
				});
				glCtx = renderer.gl;
				geometry = new Triangle(glCtx);
				program = new Program(glCtx, {
					vertex: VERT,
					fragment: FRAG,
					uniforms: {
						uTime: { value: 0 },
						uProgress: { value: 0 },
						uMouse: { value: mouse },
						uResolution: { value: res }
					}
				});
				mesh = new Mesh(glCtx, { geometry, program });
				syncCanvasSize();
				ro = new ResizeObserver(syncCanvasSize);
				if (canvas.parentElement) ro.observe(canvas.parentElement);
				webglReady = true;
			} catch {
				webglReady = false;
			}
		}

		const onPointerMove = (ev: PointerEvent) => {
			if (ev.pointerType !== 'mouse') return;
			mouse[0] = ev.clientX / Math.max(window.innerWidth, 1);
			mouse[1] = 1 - ev.clientY / Math.max(window.innerHeight, 1);
		};
		window.addEventListener('pointermove', onPointerMove, { passive: true });
		window.addEventListener('resize', syncCanvasSize);

		const ctx = gsap.context(() => {
			const pages = gsap.utils.toArray<HTMLElement>('[data-book-page]', node);
			pages.forEach((pageEl, idx) => {
				if (idx === pages.length - 1) return;
				gsap.fromTo(
					pageEl,
					{ rotateY: 0 },
					{
						rotateY: -168,
						ease: 'none',
						scrollTrigger: {
							trigger: `[data-folio-step="${idx}"]`,
							start: 'top 75%',
							end: 'bottom 30%',
							scrub: 0.6,
							onEnter: () => {
								activePage = idx;
							},
							onLeave: () => {
								activePage = Math.min(FOLIOS.length - 1, idx + 1);
							},
							onEnterBack: () => {
								activePage = idx;
							}
						}
					}
				);
			});
		}, node);

		lenis.on('scroll', (e: { progress: number }) => {
			scrollProg = e.progress;
		});

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			lenis.raf(timeSec * 1000);
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uProgress.value = scrollProg + activePage * 0.25;
				program.uniforms.uMouse.value = mouse;
				program.uniforms.uResolution.value = res;
				renderer.render({ scene: mesh });
			}
		};
		gsap.ticker.add(onTick);

		return () => {
			disposed = true;
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('resize', syncCanvasSize);
			ro?.disconnect();
			gsap.ticker.remove(onTick);
			webglReady = false;
			program?.remove();
			geometry?.remove();
			if (glCtx) {
				glCtx.getExtension('WEBGL_lose_context')?.loseContext();
			}
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
		};
	}
</script>

<div class="chrome-root" {@attach attachChromeRig}>
	<header class="chrome-bar">
		<div class="bar-brand">
			<span class="prism-dot" aria-hidden="true"></span>
			<div>
				<span class="brand-name">SPECULUM OPTICS</span>
				<span class="brand-sub">ANAMORPHIC CINE-LENS LAB · WETZLAR</span>
			</div>
		</div>
		<div class="bar-chips">
			<span class="chip">FOLIO 0{activePage + 1}/0{FOLIOS.length}</span>
			<span class="chip accent">{currentFolio.focal} {currentFolio.aperture}</span>
		</div>
	</header>

	<section class="hero-optics">
		<div class="hero-grid">
			<div class="hero-editorial">
				<span class="kicker">LIQUID MERCURY SDF · 3D OPTICAL FLIP-BOOK</span>
				<h1 class="chrome-h1">
					Mercury<br />
					<em>Anamorphic</em><br />
					Folios.
				</h1>
				<p class="chrome-lead">
					Raymarched liquid-chrome metaballs coalesce in real time beside a scroll-scrubbed 3D
					optical flip-book—turning calibrated cine-lens folios across 168° of specular relief.
				</p>

				<div class="controls">
					<button type="button" class="chrome-cta" onclick={nextPage}>
						TURN FOLIO ({currentFolio.focal}) →
					</button>
					<div class="folio-tabs" role="group" aria-label="Select lens folio">
						{#each FOLIOS as f, idx (f.id)}
							{const isCurrent = $derived(idx === activePage)}
							<button
								type="button"
								class={['folio-tab', { active: isCurrent }]}
								onclick={() => turnToPage(idx)}
								aria-pressed={isCurrent}
							>
								{f.focal}
							</button>
						{/each}
					</div>
				</div>

				<dl class="optics-specs">
					<div><dt>SQUEEZE</dt><dd>{currentFolio.squeeze}</dd></div>
					<div><dt>ELEMENTS</dt><dd>{currentFolio.elements}</dd></div>
					<div><dt>COATING</dt><dd>{currentFolio.coating}</dd></div>
					<div><dt>FLARE</dt><dd>{currentFolio.flareHue}</dd></div>
				</dl>
			</div>

			<div class="mercury-vessel">
				{#if !reducedMotion}
					<canvas class={['mercury-canvas', { active: webglReady }]} data-mercury-canvas aria-hidden="true"></canvas>
				{/if}
				{#if !webglReady}
					<div class="mercury-fallback" aria-label="Liquid chrome optical preview">
						<span>{currentFolio.focal} · {currentFolio.aperture}</span>
					</div>
				{/if}
				<div class="vessel-hud">
					<span>RAYMARCHED SDF · SMIN K=0.42</span>
					<span>{currentFolio.coating.toUpperCase()}</span>
				</div>
			</div>
		</div>
	</section>

	<section class="flipbook-section" aria-label="Scroll-scrubbed 3D optical flip-book">
		<div class="section-head">
			<span class="kicker">02 · SCROLL-SCRUBBED 3D FOLIO FLIP-BOOK</span>
			<h2>Four Anamorphic Primes — Turn Each Calibrated Optical Sheet</h2>
		</div>

		<div class="flipbook-layout">
			<div class="book-stage" aria-label="3D turning optical book">
				<div class="book-spine" aria-hidden="true"></div>
				{#each FOLIOS as folio, idx (folio.id)}
					<div
						class={['book-leaf', { current: idx === activePage }]}
						data-book-page
						style:z-index={FOLIOS.length - idx}
					>
						<div class="leaf-head">
							<span>FOLIO 0{idx + 1}</span>
							<span>{folio.aperture}</span>
						</div>
						<div class="leaf-focal">{folio.focal}</div>
						<p class="leaf-notes">{folio.notes}</p>
						<div class="leaf-foot">
							<span>{folio.elements}</span>
							<span>{folio.flareHue}</span>
						</div>
					</div>
				{/each}
			</div>

			<div class="folio-steps">
				{#each FOLIOS as folio, idx (folio.id)}
					{const isCurrent = $derived(idx === activePage)}
					<article class={['step-card', { active: isCurrent }]} data-folio-step={idx}>
						<div class="step-top">
							<span>0{idx + 1} · {folio.focal} {folio.aperture}</span>
							<span>{folio.coating}</span>
						</div>
						<h3>{folio.squeeze}</h3>
						<p>{folio.notes}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>
</div>

<style>
	.chrome-root {
		--bg: oklch(9.5% 0.012 255);
		--surface: oklch(14% 0.015 255);
		--ink: oklch(95% 0.01 240);
		--ink-muted: oklch(72% 0.018 245);
		--silver: oklch(84% 0.04 235);
		--cyan: oklch(76% 0.12 220);
		--rule: oklch(95% 0.01 240 / 0.15);
		--font-display: 'Syne Variable', 'Syne', system-ui, sans-serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(900px 520px at 78% 18%, oklch(26% 0.05 235 / 0.32), transparent 62%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.chrome-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(9.5% 0.012 255 / 0.88);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.bar-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.prism-dot {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		background: conic-gradient(from 40deg, var(--silver), var(--cyan), oklch(75% 0.12 295), var(--silver));
		box-shadow: 0 0 16px oklch(76% 0.12 220 / 0.4);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.92rem;
		letter-spacing: 0.08em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
	}

	.bar-chips {
		display: flex;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--surface);
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.chip.accent {
		color: var(--cyan);
		border-color: oklch(76% 0.12 220 / 0.45);
	}

	.hero-optics {
		padding: 1.5rem 1rem 2.5rem;
		border-bottom: 1px solid var(--rule);
	}

	.hero-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.hero-editorial {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		color: var(--cyan);
	}

	.chrome-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.4vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.03em;
		min-height: 2.85em;
	}

	.chrome-h1 em {
		font-style: normal;
		background: linear-gradient(100deg, var(--ink), var(--cyan), var(--silver));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.chrome-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		align-items: center;
	}

	.chrome-cta {
		min-height: 44px;
		padding: 0.65rem 1.15rem;
		background: linear-gradient(135deg, var(--ink), var(--silver));
		color: oklch(10% 0.01 255);
		border: 1px solid var(--silver);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.folio-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.folio-tab {
		min-width: 48px;
		min-height: 44px;
		padding: 0 0.65rem;
		background: var(--surface);
		border: 1px solid var(--rule);
		color: var(--ink-muted);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.folio-tab.active {
		border-color: var(--cyan);
		color: var(--cyan);
		background: oklch(76% 0.12 220 / 0.14);
	}

	.optics-specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.optics-specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.optics-specs dd {
		margin: 0;
		font-size: 0.84rem;
		font-weight: 500;
	}

	.mercury-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: radial-gradient(circle at 50% 45%, oklch(24% 0.04 235), oklch(8% 0.01 255));
		overflow: hidden;
	}

	.mercury-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.mercury-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-display);
		font-size: 1.5rem;
		color: var(--silver);
	}

	.vessel-hud {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		color: oklch(88% 0.02 240 / 0.82);
		pointer-events: none;
	}

	.flipbook-section {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.section-head {
		margin-bottom: 2rem;
	}

	.section-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-display);
		font-size: clamp(1.6rem, 3.6vw, 2.7rem);
		line-height: 1.08;
	}

	.flipbook-layout {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
		align-items: start;
	}

	.book-stage {
		position: relative;
		min-height: 310px;
		perspective: 1600px;
		border: 1px solid var(--rule);
		background: var(--surface);
		padding: 1rem;
	}

	.book-spine {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		width: 6px;
		background: linear-gradient(to bottom, var(--cyan), var(--silver));
	}

	.book-leaf {
		position: absolute;
		inset: 1rem;
		padding: 1.15rem;
		border: 1px solid oklch(84% 0.04 235 / 0.35);
		background: linear-gradient(155deg, oklch(18% 0.02 250), oklch(11% 0.014 255));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		transform-origin: left center;
		backface-visibility: hidden;
		will-change: transform;
	}

	.leaf-head,
	.leaf-foot {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--ink-muted);
	}

	.leaf-focal {
		font-family: var(--font-display);
		font-size: clamp(3rem, 7vw, 4.8rem);
		font-weight: 700;
		line-height: 1;
		color: var(--silver);
	}

	.leaf-notes {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.folio-steps {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.step-card {
		padding: 1.15rem;
		border: 1px solid var(--rule);
		background: var(--surface);
		transition: border-color 180ms ease;
	}

	.step-card.active {
		border-color: var(--cyan);
	}

	.step-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--cyan);
		margin-bottom: 0.45rem;
	}

	.step-card h3 {
		margin: 0 0 0.45rem;
		font-family: var(--font-display);
		font-size: 1.15rem;
	}

	.step-card p {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.chrome-cta:hover {
			background: var(--cyan);
			border-color: var(--cyan);
		}

		.folio-tab:hover {
			border-color: var(--cyan);
			color: var(--ink);
		}
	}

	@media (min-width: 768px) {
		.chrome-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-optics {
			padding: 2rem 1.75rem 3rem;
		}

		.optics-specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.flipbook-section {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.chrome-bar {
			padding: 0 2.5rem;
		}

		.hero-optics {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-grid {
			width: 100%;
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.mercury-vessel {
			min-height: 490px;
		}

		.flipbook-layout {
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
			gap: 2.5rem;
		}

		.book-stage {
			position: sticky;
			top: 84px;
			min-height: 380px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.mercury-canvas {
			display: none;
		}

		.book-leaf {
			transform: none !important;
		}
	}
</style>
