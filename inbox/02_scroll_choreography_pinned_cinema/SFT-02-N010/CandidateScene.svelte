<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface GlassCommission {
		id: string;
		code: string;
		title: string;
		city: string;
		ior: string;
		wavelength: string;
		bgHue: number;
		accentHue: number;
		notes: string;
	}

	const COMMISSIONS: GlassCommission[] = [
		{
			id: 'sg-01',
			code: 'SG-01 · PRISM',
			title: 'Helios Atrium Canopy',
			city: 'Vienna',
			ior: '1.523 IOR',
			wavelength: '470—620 nm',
			bgHue: 255,
			accentHue: 215,
			notes: 'Laminated dichroic borosilicate fins splitting midday zenith light into cyan-violet caustic ribbons across travertine.'
		},
		{
			id: 'sg-02',
			code: 'SG-02 · CAUSTIC',
			title: 'Laguna Refractive Wall',
			city: 'Murano',
			ior: '1.618 IOR',
			wavelength: '510—655 nm',
			bgHue: 195,
			accentHue: 165,
			notes: 'Kiln-slumped optical flint glass panels casting shifting teal and emerald dispersion pools on tidal reflection.'
		},
		{
			id: 'sg-03',
			code: 'SG-03 · SPECTRA',
			title: 'Solstice Ocular Dome',
			city: 'Graz',
			ior: '1.585 IOR',
			wavelength: '440—680 nm',
			bgHue: 305,
			accentHue: 340,
			notes: 'Vacuum-deposited interference coatings tuned to shift smoothly from rose-quartz to deep cobalt across scroll elevation.'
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

		float causticLayer(vec2 p, float t) {
			vec2 i = p;
			float c = 0.0;
			for (int n = 0; n < 4; n++) {
				float fn = float(n + 1);
				i = p + vec2(cos(t * 0.7 - i.x * 1.4) + sin(t * 0.6 + i.y * 1.3), sin(t * 0.65 - i.y * 1.2) + cos(t * 0.55 + i.x * 1.5)) / fn;
				c += 1.0 / max(length(vec2(p.x / (sin(i.x + t) * 0.45 + 1.15), p.y / (cos(i.y + t) * 0.45 + 1.15))), 0.12);
			}
			return pow(clamp(c * 0.055, 0.0, 1.0), 2.1);
		}

		void main() {
			vec2 uv = vUv;
			vec2 centered = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
			float dist = distance(uv, uMouse);

			// Liquid refractive lens ripple
			float ripple = sin(dist * 24.0 - uTime * 2.8) * exp(-dist * 3.5) * 0.045;
			vec2 refracted = centered * 2.6 + normalize(uv - uMouse + 0.0001) * ripple;

			// RGB IOR chromatic dispersion
			float cR = causticLayer(refracted + vec2(0.06, 0.02), uTime * 0.8 + uProgress * 2.4);
			float cG = causticLayer(refracted, uTime * 0.8 + uProgress * 2.4);
			float cB = causticLayer(refracted - vec2(0.06, 0.02), uTime * 0.8 + uProgress * 2.4);

			// Scroll-shifted spectral palette
			vec3 phaseA = vec3(0.08, 0.12, 0.24);
			vec3 phaseB = vec3(0.06, 0.19, 0.22);
			vec3 phaseC = vec3(0.18, 0.09, 0.22);
			vec3 base = mix(phaseA, phaseB, smoothstep(0.0, 0.55, uProgress));
			base = mix(base, phaseC, smoothstep(0.45, 1.0, uProgress));

			vec3 irid = 0.5 + 0.5 * cos(6.2831 * (uProgress * 0.75 + uv.x * 0.45 + uTime * 0.06 + vec3(0.0, 0.33, 0.67)));
			vec3 caustics = vec3(cR, cG, cB) * mix(vec3(0.7, 0.9, 1.0), irid, 0.65);

			vec3 col = base + caustics * 0.85;
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeComm = $state(0);
	let scrollProgress = $state(0);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentComm = $derived(COMMISSIONS[activeComm] ?? COMMISSIONS[0]);
	const dynamicHue = $derived(Math.round(255 - scrollProgress * 60 + activeComm * 25) % 360);

	function selectCommission(idx: number) {
		activeComm = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-comm-card="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachGlassRig: Attachment<HTMLElement> = (node) => {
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

		const canvas = node.querySelector<HTMLCanvasElement>('[data-caustic-canvas]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		let program: Program | null = null;
		let geometry: Triangle | null = null;
		let mesh: Mesh | null = null;
		const mouse: [number, number] = [0.5, 0.5];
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
				syncSize();
				ro = new ResizeObserver(syncSize);
				if (canvas.parentElement) ro.observe(canvas.parentElement);
				webglReady = true;
			} catch {
				webglReady = false;
			}
		}

		const onPointer = (ev: PointerEvent) => {
			if (ev.pointerType !== 'mouse') return;
			mouse[0] = ev.clientX / Math.max(window.innerWidth, 1);
			mouse[1] = 1 - ev.clientY / Math.max(window.innerHeight, 1);
		};
		window.addEventListener('pointermove', onPointer, { passive: true });
		window.addEventListener('resize', syncSize);

		const ctx = gsap.context(() => {
			const cards = gsap.utils.toArray<HTMLElement>('[data-comm-card]', node);
			cards.forEach((card, idx) => {
				ScrollTrigger.create({
					trigger: card,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activeComm = idx;
					},
					onEnterBack: () => {
						activeComm = idx;
					}
				});
			});
		}, node);

		lenis.on('scroll', (e: { progress: number }) => {
			scrollProgress = e.progress;
		});

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			lenis.raf(timeSec * 1000);
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uProgress.value = scrollProgress + activeComm * 0.25;
				program.uniforms.uMouse.value = mouse;
				program.uniforms.uResolution.value = res;
				renderer.render({ scene: mesh });
			}
		};
		gsap.ticker.add(onTick);

		return () => {
			disposed = true;
			window.removeEventListener('pointermove', onPointer);
			window.removeEventListener('resize', syncSize);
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
			rootEl = null;
		};
	}
</script>

<div class="spectra-root" style:--shift-hue={dynamicHue} {@attach attachGlassRig}>
	<header class="spectra-bar">
		<div class="spectra-brand">
			<span class="dichroic-orb" aria-hidden="true"></span>
			<div>
				<span class="brand-name">SpectraGlass</span>
				<span class="brand-sub">DICHROIC GLASSWORKS · VIENNA · MURANO</span>
			</div>
		</div>
		<div class="spectra-status">
			<span class="s-chip">HUE {dynamicHue}°</span>
			<span class="s-chip prism">{currentComm.ior}</span>
		</div>
	</header>

	<section class="hero-prism">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">REFRACTIVE LIQUID GLASS · SCROLL GRADIENT SHIFT</span>
				<h1 class="spectra-h1">
					Dichroic<br />
					<em>Caustic</em><br />
					Architecture.
				</h1>
				<p class="spectra-lead">
					As you scroll through three architectural glass commissions, an OKLCH spectral field and
					real-time OGL caustic refraction shader shift phase across 440–680 nm wavelengths.
				</p>

				<div class="comm-tabs" role="group" aria-label="Select glass commission">
					{#each COMMISSIONS as c, idx (c.id)}
						{const isCurrent = $derived(idx === activeComm)}
						<button
							type="button"
							class={['c-tab', { active: isCurrent }]}
							onclick={() => selectCommission(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {c.city}
						</button>
					{/each}
				</div>

				<dl class="glass-meta">
					<div><dt>COMMISSION</dt><dd>{currentComm.title}</dd></div>
					<div><dt>INDEX</dt><dd>{currentComm.ior}</dd></div>
					<div><dt>BAND</dt><dd>{currentComm.wavelength}</dd></div>
					<div><dt>SHIFT</dt><dd>{Math.round(scrollProgress * 100)}%</dd></div>
				</dl>
			</div>

			<div class="caustic-vessel">
				{#if !reducedMotion}
					<canvas class={['caustic-canvas', { ready: webglReady }]} data-caustic-canvas aria-hidden="true"></canvas>
				{/if}
				{#if !webglReady}
					<div class="caustic-fallback" aria-label="Dichroic caustic glass preview">
						<span>{currentComm.title} · {currentComm.wavelength}</span>
					</div>
				{/if}
				<div class="vessel-tag">
					<span>{currentComm.code}</span>
					<span>RGB IOR CAUSTIC FIELD</span>
				</div>
			</div>
		</div>
	</section>

	<section class="commissions-band" aria-label="Scroll-shifted chromatic commissions">
		<div class="sec-head">
			<span class="kicker">02 · CHROMATIC BACKGROUND SHIFT LEDGER</span>
			<h2>Three Dichroic Commissions — Scrubbing OKLCH Wavelengths on Scroll</h2>
		</div>

		<div class="comm-grid">
			{#each COMMISSIONS as c, idx (c.id)}
				{const isCurrent = $derived(idx === activeComm)}
				<article
					class={['comm-card', { active: isCurrent }]}
					data-comm-card={idx}
					style:--card-hue={c.accentHue}
				>
					<div class="card-top">
						<span>{c.code}</span>
						<span>{c.city}</span>
					</div>
					<h3>{c.title}</h3>
					<p class="card-band">{c.ior} · {c.wavelength}</p>
					<p class="card-notes">{c.notes}</p>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.spectra-root {
		--hue: var(--shift-hue, 255);
		--bg: oklch(14% 0.032 var(--hue));
		--panel: oklch(19% 0.035 var(--hue) / 0.85);
		--ink: oklch(96% 0.01 250);
		--ink-muted: oklch(78% 0.025 var(--hue));
		--accent: oklch(78% 0.14 calc(var(--hue) - 35));
		--rule: oklch(95% 0.02 var(--hue) / 0.18);
		--font-display: 'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background:
			radial-gradient(960px 580px at 80% 14%, oklch(36% 0.11 calc(var(--hue) - 30) / 0.45), transparent 62%),
			radial-gradient(760px 480px at 16% 82%, oklch(32% 0.09 calc(var(--hue) + 45) / 0.35), transparent 64%),
			var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		transition: background 420ms ease;
		overflow-x: clip;
	}

	.spectra-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(13% 0.03 var(--hue) / 0.86);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.spectra-brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.dichroic-orb {
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		background: conic-gradient(from 30deg, oklch(78% 0.15 200), oklch(78% 0.16 290), oklch(82% 0.14 350), oklch(78% 0.15 200));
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

	.spectra-status {
		display: flex;
		gap: 0.45rem;
	}

	.s-chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.s-chip.prism {
		border-color: var(--accent);
		color: var(--accent);
	}

	.hero-prism {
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
		color: var(--accent);
	}

	.spectra-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.03em;
		min-height: 2.85em;
	}

	.spectra-h1 em {
		font-style: normal;
		background: linear-gradient(100deg, oklch(85% 0.13 200), oklch(84% 0.15 295), oklch(86% 0.12 35));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.spectra-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.comm-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.c-tab {
		min-height: 44px;
		padding: 0.6rem 0.95rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.c-tab.active {
		border-color: var(--accent);
		color: oklch(14% 0.03 var(--hue));
		background: var(--accent);
		font-weight: 700;
	}

	.glass-meta {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.glass-meta dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.glass-meta dd {
		margin: 0;
		font-size: 0.85rem;
		font-weight: 500;
	}

	.caustic-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: linear-gradient(135deg, oklch(24% 0.08 215), oklch(22% 0.09 305));
		overflow: hidden;
	}

	.caustic-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.caustic-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-display);
		font-size: 1.35rem;
	}

	.vessel-tag {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		pointer-events: none;
	}

	.commissions-band {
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

	.comm-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.comm-card {
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: linear-gradient(150deg, oklch(22% 0.05 var(--card-hue) / 0.72), var(--panel));
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.comm-card.active {
		border-color: var(--accent);
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--accent);
	}

	.comm-card h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.35rem;
	}

	.card-band {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.card-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.c-tab:hover {
			border-color: var(--accent);
		}
	}

	@media (min-width: 768px) {
		.spectra-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-prism {
			padding: 2rem 1.75rem 3rem;
		}

		.glass-meta {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.comm-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.commissions-band {
			padding: 3rem 1.75rem 5rem;
		}
	}

	@media (min-width: 1200px) {
		.spectra-bar {
			padding: 0 2.5rem;
		}

		.hero-prism {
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

		.caustic-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.caustic-canvas {
			display: none;
		}

		.spectra-root {
			transition: none;
		}
	}
</style>
