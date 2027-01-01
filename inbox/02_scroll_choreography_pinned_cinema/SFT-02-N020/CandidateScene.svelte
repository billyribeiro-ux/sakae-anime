<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface SolarStudy {
		id: string;
		code: string;
		title: string;
		azimuth: string;
		flux: string;
		hue: number;
		notes: string;
	}

	const STUDIES: SolarStudy[] = [
		{ id: 'hw-01', code: 'HW-01 · ZENITH', title: 'Seville Mirror Array', azimuth: '142° SE', flux: '940 W/m²', hue: 210, notes: 'Four hundred dual-axis dichroic heliostats focus polarized sunlight into a refractive liquid-prism receiver.' },
		{ id: 'hw-02', code: 'HW-02 · EQUINOX', title: 'Desert Spectral Arch', azimuth: '188° S', flux: '1,020 W/m²', hue: 275, notes: 'Curved interference glass ribs project shifting chromatic arcs across a shaded travertine promenade.' },
		{ id: 'hw-03', code: 'HW-03 · DUSK', title: 'Solstice Ocular Ring', azimuth: '246° SW', flux: '680 W/m²', hue: 330, notes: 'Low-angle twilight beams trigger crimson-violet Fresnel dispersion across suspended crystal lenses.' },
		{ id: 'hw-04', code: 'HW-04 · NIGHT', title: 'Thermal Salt Vault', azimuth: '000° N', flux: 'Stored 14h', hue: 190, notes: 'Molten nitrate reservoirs sustain nocturnal pavilion illumination after sunset.' }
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
		uniform vec2 uResolution;

		void main() {
			vec2 p = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
			float t = uTime * 0.65 + uProgress * 3.5;

			// Curl-inspired domain-warped liquid light flow
			vec2 q = vec2(
				sin(p.y * 4.2 + t) + cos(p.x * 3.1 - t * 0.8),
				cos(p.x * 4.5 + t * 0.9) - sin(p.y * 3.4 + t * 0.7)
			);
			float field = sin(length(p * 3.2 + q * 0.65) * 4.0 - t * 1.4);
			float sheen = smoothstep(-0.2, 0.95, field);

			vec3 irid = 0.5 + 0.5 * cos(6.2831 * (sheen * 0.55 + uProgress * 0.6 + p.x * 0.3 + vec3(0.0, 0.33, 0.67)));
			vec3 base = vec3(0.06, 0.08, 0.14);
			vec3 col = mix(base, irid * 0.95, sheen * 0.78);
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeStudy = $state(0);
	let horizProgress = $state(0);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	let lenisInstance: Lenis | null = null;

	const currentStudy = $derived(STUDIES[activeStudy] ?? STUDIES[0]);

	function selectStudy(idx: number) {
		activeStudy = idx;
		horizProgress = idx / (STUDIES.length - 1);
	}

	const attachHeliostat: Attachment<HTMLElement> = (node) => {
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
		const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const canvas = node.querySelector<HTMLCanvasElement>('[data-solar-canvas]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		let program: Program | null = null;
		let geometry: Triangle | null = null;
		let mesh: Mesh | null = null;
		let ro: ResizeObserver | null = null;
		const res: [number, number] = [1, 1];

		const syncSize = () => {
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

		if (canvas) {
			try {
				renderer = new Renderer({ canvas, alpha: false, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) });
				glCtx = renderer.gl;
				geometry = new Triangle(glCtx);
				program = new Program(glCtx, {
					vertex: VERT,
					fragment: FRAG,
					uniforms: {
						uTime: { value: 0 },
						uProgress: { value: 0 },
						uResolution: { value: res }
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

		let mm: gsap.MatchMedia | null = null;
		const ctx = gsap.context(() => {
			mm = gsap.matchMedia();
			mm.add('(min-width: 1024px)', () => {
				const rail = node.querySelector<HTMLElement>('[data-horiz-rail]');
				const track = node.querySelector<HTMLElement>('[data-horiz-track]');
				if (!rail || !track) return;
				gsap.to(track, {
					xPercent: -52,
					ease: 'none',
					scrollTrigger: {
						trigger: rail,
						start: 'top 70%',
						end: 'bottom 25%',
						scrub: 0.65,
						onUpdate: (self) => {
							horizProgress = self.progress;
							activeStudy = Math.min(STUDIES.length - 1, Math.floor(self.progress * STUDIES.length));
						}
					}
				});
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			lenis.raf(timeSec * 1000);
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uProgress.value = horizProgress + activeStudy * 0.25;
				program.uniforms.uResolution.value = res;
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
			if (glCtx) glCtx.getExtension('WEBGL_lose_context')?.loseContext();
			mm?.revert();
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
		};
	}
</script>

<div class="helio-root" {@attach attachHeliostat}>
	<header class="helio-bar">
		<div class="brand">
			<span class="sun-orb" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Heliostat Works</span>
				<span class="brand-sub">SOLAR PRISM PAVILION · SEVILLE</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">TRACK {Math.round(horizProgress * 100)}%</span>
			<span class="chip prism">{currentStudy.flux}</span>
		</div>
	</header>

	<section class="hero-helio">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">LIQUID CHROMATIC FLOW · HORIZONTAL SCROLL CINEMA</span>
				<h1 class="helio-h1">
					Solar<br />
					<em>Prism</em><br />
					Panoramas.
				</h1>
				<p class="helio-lead">
					A domain-warped OGL iridescent flow field drives a horizontal cinema rail of four solar
					heliostat commissions—gliding smoothly across azimuth and flux telemetry on scroll.
				</p>

				<div class="tabs" role="group" aria-label="Select solar study">
					{#each STUDIES as s, idx (s.id)}
						{const isCurrent = $derived(idx === activeStudy)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => selectStudy(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>STUDY</dt><dd>{currentStudy.title}</dd></div>
					<div><dt>AZIMUTH</dt><dd>{currentStudy.azimuth}</dd></div>
					<div><dt>FLUX</dt><dd>{currentStudy.flux}</dd></div>
					<div><dt>INDEX</dt><dd>{currentStudy.code}</dd></div>
				</dl>
			</div>

			<div class="solar-vessel">
				{#if !reducedMotion}
					<canvas class={['solar-canvas', { ready: webglReady }]} data-solar-canvas aria-hidden="true"></canvas>
				{/if}
				{#if !webglReady}
					<div class="solar-fallback" aria-label="Solar prism field preview">
						<span>{currentStudy.title}</span>
					</div>
				{/if}
				<div class="vessel-foot">
					<span>{currentStudy.code}</span>
					<span>DOMAIN-WARPED IRIDESCENT OGL</span>
				</div>
			</div>
		</div>
	</section>

	<section class="horiz-rail" data-horiz-rail aria-label="Horizontal scroll-cinema solar studies">
		<div class="sec-head">
			<span class="kicker">02 · HORIZONTAL CINEMA RAIL</span>
			<h2>Four Heliostat Commissions — Gliding Across Solar Elevation</h2>
		</div>

		<div class="rail-viewport">
			<div class="rail-track" data-horiz-track>
				{#each STUDIES as s, idx (s.id)}
					{const isCurrent = $derived(idx === activeStudy)}
					<article class={['rail-card', { active: isCurrent }]} style:--card-hue={s.hue}>
						<div class="card-top">
							<span>{s.code}</span>
							<span>{s.azimuth}</span>
						</div>
						<h3>{s.title}</h3>
						<p class="card-flux">{s.flux}</p>
						<p class="card-notes">{s.notes}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>
</div>

<style>
	.helio-root {
		--bg: oklch(11.5% 0.024 255);
		--panel: oklch(16.5% 0.028 255);
		--ink: oklch(96% 0.01 250);
		--ink-muted: oklch(76% 0.022 250);
		--prism: oklch(80% 0.14 210);
		--rule: oklch(95% 0.015 250 / 0.17);
		--font-display: 'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.helio-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(11.5% 0.024 255 / 0.9);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.sun-orb {
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		background: conic-gradient(from 0deg, oklch(80% 0.15 205), oklch(80% 0.16 290), oklch(84% 0.14 35), oklch(80% 0.15 205));
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.05rem;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.hud {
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

	.chip.prism {
		border-color: var(--prism);
		color: var(--prism);
	}

	.hero-helio {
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
		color: var(--prism);
	}

	.helio-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.helio-h1 em {
		font-style: normal;
		background: linear-gradient(100deg, oklch(85% 0.14 205), oklch(83% 0.16 295), oklch(85% 0.13 35));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.helio-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		gap: 0.45rem;
	}

	.tab-btn {
		min-width: 48px;
		min-height: 44px;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--prism);
		border-color: var(--prism);
		color: oklch(11.5% 0.024 255);
		font-weight: 700;
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.85rem;
	}

	.solar-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: linear-gradient(135deg, oklch(24% 0.09 210), oklch(22% 0.1 295));
		overflow: hidden;
	}

	.solar-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.solar-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-display);
	}

	.vessel-foot {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		pointer-events: none;
	}

	.horiz-rail {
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
		font-size: clamp(1.6rem, 3.6vw, 2.7rem);
		line-height: 1.08;
	}

	.rail-viewport {
		overflow: hidden;
	}

	.rail-track {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		will-change: transform;
	}

	.rail-card {
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: linear-gradient(150deg, oklch(22% 0.06 var(--card-hue) / 0.7), var(--panel));
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.rail-card.active {
		border-color: var(--prism);
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--prism);
	}

	.rail-card h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.35rem;
	}

	.card-flux {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--ink-muted);
	}

	.card-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.helio-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-helio {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.rail-track {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.helio-bar {
			padding: 0 2.5rem;
		}

		.hero-helio {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.hero-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.solar-vessel {
			min-height: 490px;
		}

		.rail-track {
			display: flex;
			width: 190%;
			gap: 1.5rem;
		}

		.rail-card {
			flex: 1 0 0;
			min-height: 250px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.solar-canvas {
			display: none;
		}

		.rail-track {
			transform: none !important;
		}
	}
</style>
