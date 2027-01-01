<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface CutGlassStudy {
		id: string;
		kanji: string;
		name: string;
		facets: number;
		cut: string;
		index: string;
		notes: string;
	}

	const STUDIES: CutGlassStudy[] = [
		{ id: 'kg-01', kanji: '菊', name: 'Kiku-Tsunagi 12', facets: 12, cut: 'Chrysanthemum Diamond', index: 'n = 1.62 Lead Crystal', notes: 'Twelve-fold polar refraction wheel ground by hand on diamond-charged copper discs.' },
		{ id: 'kg-02', kanji: '籠', name: 'Yarai Lattice 8', facets: 8, cut: 'Bamboo Fence Diagonal', index: 'n = 1.58 Barium Glass', notes: 'Cross-hatched oblique facets split warm indigo-flashed crystal into rhythmic geometric reflections.' },
		{ id: 'kg-03', kanji: '麻', name: 'Asa-no-Ha 16', facets: 16, cut: 'Hemp-Leaf Starburst', index: 'n = 1.65 Optical Flint', notes: 'Sixteen-fold star symmetry calibrated so scroll rotation sweeps caustic petals across the rim.' }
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
		uniform float uSegments;
		uniform vec2 uResolution;

		void main() {
			vec2 p = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
			float r = length(p);
			float a = atan(p.y, p.x) + uTime * 0.18 + uProgress * 2.4;

			float seg = 6.283185 / max(uSegments, 6.0);
			a = mod(a, seg);
			a = abs(a - seg * 0.5);

			vec2 k = vec2(cos(a), sin(a)) * r;
			float lattice = sin(k.x * 26.0 - uTime * 1.1) * cos(k.y * 22.0 + uProgress * 6.0);
			float facet = smoothstep(-0.2, 0.85, lattice);
			float ring = smoothstep(0.02, 0.0, abs(fract(r * 6.0 - uProgress * 2.0) - 0.5) - 0.04);

			vec3 indigo = vec3(0.09, 0.13, 0.22);
			vec3 washi = vec3(0.92, 0.89, 0.83);
			vec3 amber = vec3(0.84, 0.58, 0.34);

			vec3 col = mix(indigo, washi, facet * 0.62);
			col = mix(col, amber, ring * 0.45);
			col *= smoothstep(0.95, 0.12, r);
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeStudy = $state(0);
	let scrollProg = $state(0);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;
	let lenisInstance: Lenis | null = null;

	const currentStudy = $derived(STUDIES[activeStudy] ?? STUDIES[0]);

	function selectStudy(idx: number) {
		activeStudy = idx;
		if (!rootEl || reducedMotion || !lenisInstance) return;
		const el = rootEl.querySelector<HTMLElement>(`[data-glass-row="${idx}"]`);
		if (el) lenisInstance.scrollTo(el, { offset: -24, duration: 1.0 });
	}

	const attachKaleidoscope: Attachment<HTMLElement> = (node) => {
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
		const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
		lenisInstance = lenis;
		lenis.on('scroll', ScrollTrigger.update);

		const canvas = node.querySelector<HTMLCanvasElement>('[data-kaleido-canvas]');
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
						uSegments: { value: 12 },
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

		lenis.on('scroll', (e: { progress: number }) => {
			scrollProg = e.progress;
		});

		const ctx = gsap.context(() => {
			const rows = gsap.utils.toArray<HTMLElement>('[data-glass-row]', node);
			rows.forEach((row, idx) => {
				ScrollTrigger.create({
					trigger: row,
					start: 'top 65%',
					end: 'bottom 35%',
					onEnter: () => {
						activeStudy = idx;
					},
					onEnterBack: () => {
						activeStudy = idx;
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
				program.uniforms.uProgress.value = scrollProg + activeStudy * 0.3;
				program.uniforms.uSegments.value = currentStudy.facets;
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
			ctx.revert();
			lenis.destroy();
			lenisInstance = null;
			rootEl = null;
		};
	}
</script>

<div class="garasu-root" {@attach attachKaleidoscope}>
	<header class="garasu-bar">
		<div class="brand">
			<span class="seal" aria-hidden="true">硝</span>
			<div>
				<span class="brand-name">Kyo-Garasu</span>
				<span class="brand-sub">FACETED CUT-GLASS STUDIO · KYOTO</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">{currentStudy.facets}-FOLD</span>
			<span class="chip accent">{currentStudy.kanji} · {currentStudy.name}</span>
		</div>
	</header>

	<section class="hero-glass">
		<div class="hero-grid">
			<div class="hero-copy">
				<span class="kicker">EDO KIRIKO OPTICS · SCROLL KALEIDOSCOPE SCRUB</span>
				<h1 class="garasu-h1">
					Faceted<br />
					<em>Symmetry</em><br />
					in Crystal.
				</h1>
				<p class="garasu-lead">
					A real-time OGL polar-folded kaleidoscope shader mirrors hand-cut Kyoto crystal facets—
					rotating radial symmetry planes and caustic lattice rings as you scroll.
				</p>

				<div class="tabs" role="group" aria-label="Select cut-glass pattern">
					{#each STUDIES as s, idx (s.id)}
						{const isCurrent = $derived(idx === activeStudy)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => selectStudy(idx)}
							aria-pressed={isCurrent}
						>
							<span>{s.kanji}</span>
							<span>{s.facets}×</span>
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>MOTIF</dt><dd>{currentStudy.name}</dd></div>
					<div><dt>CUT</dt><dd>{currentStudy.cut}</dd></div>
					<div><dt>CRYSTAL</dt><dd>{currentStudy.index}</dd></div>
					<div><dt>ROTATION</dt><dd>{Math.round(scrollProg * 360)}°</dd></div>
				</dl>
			</div>

			<div class="kaleido-vessel">
				{#if !reducedMotion}
					<canvas class={['kaleido-canvas', { ready: webglReady }]} data-kaleido-canvas aria-hidden="true"></canvas>
				{/if}
				{#if !webglReady}
					<div class="kaleido-fallback" aria-label="Cut-glass symmetry preview">
						<span>{currentStudy.kanji} · {currentStudy.facets}-Fold</span>
					</div>
				{/if}
				<div class="vessel-foot">
					<span>{currentStudy.cut.toUpperCase()}</span>
					<span>{currentStudy.facets}-FOLD POLAR OGL</span>
				</div>
			</div>
		</div>
	</section>

	<section class="studies-section" aria-label="Faceted crystal pattern index">
		<div class="sec-head">
			<span class="kicker">02 · POLAR SYMMETRY PATTERN ARCHIVE</span>
			<h2>Three Traditional Cut-Glass Geometries Scrubbed Through 360°</h2>
		</div>

		<div class="studies-grid">
			{#each STUDIES as s, idx (s.id)}
				{const isCurrent = $derived(idx === activeStudy)}
				<article class={['study-card', { active: isCurrent }]} data-glass-row={idx}>
					<div class="card-top">
						<span>{s.kanji} · {s.facets}-FOLD</span>
						<span>{s.index}</span>
					</div>
					<h3>{s.name}</h3>
					<p class="card-cut">{s.cut}</p>
					<p class="card-notes">{s.notes}</p>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.garasu-root {
		--bg: oklch(93.8% 0.013 84);
		--panel: oklch(89.8% 0.016 82);
		--ink: oklch(18% 0.02 250);
		--ink-muted: oklch(43% 0.018 245);
		--indigo: oklch(34% 0.08 255);
		--amber: oklch(58% 0.11 55);
		--rule: oklch(18% 0.02 250 / 0.16);
		--font-serif: 'Newsreader Variable', 'Newsreader', Georgia, serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.garasu-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(93.8% 0.013 84 / 0.92);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.seal {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border: 1.5px solid var(--indigo);
		color: var(--indigo);
		font-family: var(--font-serif);
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.2rem;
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

	.chip.accent {
		border-color: var(--indigo);
		color: var(--indigo);
	}

	.hero-glass {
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
		color: var(--amber);
	}

	.garasu-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.6rem, 6.2vw, 5rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.garasu-h1 em {
		font-style: italic;
		color: var(--indigo);
	}

	.garasu-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		gap: 0.5rem;
	}

	.tab-btn {
		min-width: 76px;
		min-height: 44px;
		padding: 0 0.85rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--indigo);
		border-color: var(--indigo);
		color: var(--bg);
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

	.kaleido-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: oklch(18% 0.04 255);
		overflow: hidden;
	}

	.kaleido-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.kaleido-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		color: var(--bg);
		font-family: var(--font-serif);
		font-size: 1.6rem;
	}

	.vessel-foot {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		padding: 0.3rem 0.55rem;
		background: oklch(14% 0.03 255 / 0.75);
		color: var(--bg);
		font-family: var(--font-mono);
		font-size: 0.62rem;
	}

	.studies-section {
		max-width: 1360px;
		margin: 0 auto;
		padding: 2.5rem 1rem 4.5rem;
	}

	.sec-head {
		margin-bottom: 2rem;
	}

	.sec-head h2 {
		margin: 0.4rem 0 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(1.8rem, 4vw, 3rem);
		line-height: 1.05;
	}

	.studies-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.study-card {
		padding: 1.35rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.study-card.active {
		border-color: var(--indigo);
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--indigo);
	}

	.study-card h3 {
		margin: 0;
		font-family: var(--font-serif);
		font-size: 1.45rem;
		font-weight: 400;
	}

	.card-cut {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--amber);
	}

	.card-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.garasu-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.hero-glass {
			padding: 2rem 1.75rem 3rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.studies-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.garasu-bar {
			padding: 0 2.5rem;
		}

		.hero-glass {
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

		.kaleido-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.kaleido-canvas {
			display: none;
		}
	}
</style>
