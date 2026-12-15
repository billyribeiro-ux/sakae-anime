<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface AlloyPlate {
		id: string;
		code: string;
		title: string;
		alloy: string;
		notes: string;
	}

	const ALLOYS: AlloyPlate[] = [
		{ id: 'al-01', code: 'AL-01 · GA-IN', title: 'Gallium Pour Curtain', alloy: '68% Ga / 22% In', notes: 'Raymarched liquid-mercury drops pour down the viewport curtain, melting cleanly into the active optical plate.' },
		{ id: 'al-02', code: 'AL-02 · AG-CR', title: 'Specular Chrome Veil', alloy: 'Vapor-Deposited Ag', notes: 'Smooth-min SDF columns stretch vertically during transition before snapping apart into mirror droplets.' },
		{ id: 'al-03', code: 'AL-03 · PT-RH', title: 'Platinum Meniscus', alloy: 'Pt-10Rh Optical', notes: 'Fresnel chromatic dispersion fringes highlight the meniscus rim throughout the liquid melt cut.' }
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
		uniform float uPour;
		uniform vec2 uResolution;

		float smin(float a, float b, float k) {
			float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
			return mix(b, a, h) - k * h * (1.0 - h);
		}

		float evalField(vec2 uv) {
			float d = 10.0;
			for (int i = 0; i < 6; i++) {
				float fi = float(i);
				float x = -0.62 + fi * 0.25;
				float dropY = 0.52 - uPour * (0.68 + mod(fi * 0.23, 0.36)) + sin(uTime * 1.4 + fi) * 0.08;
				float blob = length(vec2((uv.x - x) * 1.2, (uv.y - dropY) * 0.72)) - (0.19 + mod(fi * 0.05, 0.08));
				d = smin(d, blob, 0.24);
			}
			float topPool = uv.y - (0.56 - uPour * 0.52);
			return smin(d, -topPool, 0.26);
		}

		void main() {
			vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
			float d = evalField(uv);
			vec2 e = vec2(0.008, 0.0);
			vec2 grad = normalize(vec2(
				evalField(uv + e.xy) - evalField(uv - e.xy),
				evalField(uv + e.yx) - evalField(uv - e.yx)
			) + 0.0001);

			float mask = smoothstep(0.025, -0.025, d);
			float rim = smoothstep(0.11, 0.0, abs(d));

			float refl = smoothstep(-0.65, 0.75, grad.y * 0.85 + grad.x * 0.35 + sin(uv.x * 9.0 + uTime) * 0.32);
			vec3 env = mix(vec3(0.14, 0.18, 0.26), vec3(0.95, 0.98, 1.0), refl);
			vec3 irid = 0.5 + 0.5 * cos(6.2831 * (rim * 1.15 + uv.x * 0.55 + uTime * 0.1 + vec3(0.0, 0.33, 0.67)));
			vec3 bg = mix(vec3(0.04, 0.05, 0.08), vec3(0.09, 0.12, 0.18), smoothstep(0.95, 0.0, length(uv)));

			vec3 col = mix(bg, mix(env, irid * 1.1, rim * 0.62), mask);
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeAlloy = $state(0);
	let pourPct = $state(44);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	const pourProxy = { p: 0.44 };

	const currentAlloy = $derived(ALLOYS[activeAlloy] ?? ALLOYS[0]);

	function triggerMercuryMelt(idx: number) {
		if (reducedMotion) {
			activeAlloy = idx;
			return;
		}
		gsap.killTweensOf(pourProxy);
		const tl = gsap.timeline();
		tl.to(pourProxy, {
			p: 1.05,
			duration: 0.5,
			ease: 'power2.in',
			onUpdate: () => {
				pourPct = Math.min(100, Math.round(pourProxy.p * 100));
			},
			onComplete: () => {
				activeAlloy = idx;
			}
		}).to(pourProxy, {
			p: 0.28,
			duration: 0.7,
			ease: 'power3.out',
			onUpdate: () => {
				pourPct = Math.min(100, Math.round(pourProxy.p * 100));
			}
		});
	}

	const attachMercuryMelt: Attachment<HTMLElement> = (node) => {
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

		gsap.ticker.add(gsap.updateRoot);
		const canvas = node.querySelector<HTMLCanvasElement>('[data-melt-canvas]');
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
						uPour: { value: pourProxy.p },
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

		const ctx = gsap.context(() => {
			gsap.to(pourProxy, {
				p: 0.78,
				duration: 2.5,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					pourPct = Math.round(pourProxy.p * 100);
				}
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uPour.value = pourProxy.p;
				program.uniforms.uResolution.value = res;
				renderer.render({ scene: mesh });
			}
		};
		gsap.ticker.add(onTick);

		const onVis = () => {
			if (disposed) return;
			if (document.hidden) gsap.ticker.sleep();
			else gsap.ticker.wake();
		};
		document.addEventListener('visibilitychange', onVis);

		return () => {
			disposed = true;
			document.removeEventListener('visibilitychange', onVis);
			ro?.disconnect();
			mq.removeEventListener('change', onMotion);
			gsap.ticker.remove(onTick);
			program?.remove();
			geometry?.remove();
			if (glCtx) glCtx.getExtension('WEBGL_lose_context')?.loseContext();
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="argento-root" {@attach attachMercuryMelt}>
	<header class="argento-bar">
		<div class="brand">
			<span class="chrome-orb" aria-hidden="true"></span>
			<div>
				<span class="brand-name">ARGENTO LAB</span>
				<span class="brand-sub">LIQUID-METAL OPTICS · TURIN</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">POUR {pourPct}%</span>
			<span class="chip cyan">{currentAlloy.code}</span>
		</div>
	</header>

	<main class="argento-main">
		<div class="argento-grid">
			<div class="copy-col">
				<span class="kicker">LIQUID-METAL SDF · MERCURY MELT CURTAIN</span>
				<h1 class="argento-h1">
					Liquid<br />
					<em>Mercury</em><br />
					Melt.
				</h1>
				<p class="argento-lead">
					Switch optical alloys to pour a coalescing OGL smooth-min liquid-mercury curtain down
					the frame—complete with specular studio reflections and Fresnel chromatic rims.
				</p>

				<div class="tabs" role="group" aria-label="Trigger liquid-mercury melt transition">
					{#each ALLOYS as al, idx (al.id)}
						{const isCurrent = $derived(idx === activeAlloy)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => triggerMercuryMelt(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {al.code.split('·')[1]?.trim()}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>CURTAIN</dt><dd>{currentAlloy.title}</dd></div>
					<div><dt>ALLOY</dt><dd>{currentAlloy.alloy}</dd></div>
					<div><dt>POUR</dt><dd>{pourPct}%</dd></div>
					<div><dt>CODE</dt><dd>{currentAlloy.code}</dd></div>
				</dl>
			</div>

			<div class="melt-vessel">
				<canvas class={['melt-canvas', { ready: webglReady }]} data-melt-canvas aria-hidden="true"></canvas>
				{#if !webglReady}
					<div class="melt-fallback" aria-label="Liquid mercury preview">
						<span>{currentAlloy.title}</span>
					</div>
				{/if}
				<div class="vessel-card">
					<span class="vc-code">{currentAlloy.code}</span>
					<h2>{currentAlloy.title}</h2>
					<p>{currentAlloy.notes}</p>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.argento-root {
		--bg: oklch(9.5% 0.012 255);
		--panel: oklch(14.5% 0.015 255);
		--ink: oklch(95% 0.01 240);
		--ink-muted: oklch(72% 0.018 245);
		--cyan: oklch(78% 0.12 218);
		--silver: oklch(86% 0.03 235);
		--rule: oklch(95% 0.01 240 / 0.16);
		--font-display: 'Syne Variable', 'Syne', system-ui, sans-serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.argento-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(9.5% 0.012 255 / 0.9);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.chrome-orb {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		background: conic-gradient(from 40deg, var(--silver), var(--cyan), oklch(75% 0.12 295), var(--silver));
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: 0.08em;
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

	.chip.cyan {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.argento-main {
		padding: 1.5rem 1rem 3rem;
	}

	.argento-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.copy-col {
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
		color: var(--cyan);
	}

	.argento-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 6.4vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.argento-h1 em {
		font-style: normal;
		color: var(--cyan);
	}

	.argento-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tab-btn {
		min-height: 44px;
		padding: 0.6rem 0.95rem;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--silver);
		border-color: var(--silver);
		color: oklch(10% 0.01 255);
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

	.melt-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: var(--panel);
		overflow: hidden;
	}

	.melt-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.melt-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-display);
	}

	.vessel-card {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		padding: 0.9rem 1rem;
		background: oklch(9.5% 0.012 255 / 0.84);
		border: 1px solid var(--rule);
	}

	.vc-code {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--cyan);
	}

	.vessel-card h2 {
		margin: 0.2rem 0 0.3rem;
		font-family: var(--font-display);
		font-size: 1.4rem;
	}

	.vessel-card p {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.argento-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.argento-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.argento-bar {
			padding: 0 2.5rem;
		}

		.argento-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.argento-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.melt-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.melt-canvas {
			display: none;
		}
	}
</style>
