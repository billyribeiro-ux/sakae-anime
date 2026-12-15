<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { Mesh, Program, Renderer, Triangle } from 'ogl';
	import type { Attachment } from 'svelte/attachments';

	interface ExtractPhase {
		id: string;
		code: string;
		title: string;
		botanical: string;
		tint: [number, number, number];
		notes: string;
	}

	const EXTRACTS: ExtractPhase[] = [
		{ id: 'bv-01', code: 'BV-01 · MOSS', title: 'Chlorophyll Infusion', botanical: 'Bryophyta Distillate', tint: [0.38, 0.68, 0.44], notes: 'Domain-warped OGL ink-bleed fronts expand organically across damp botanical paper to reveal the active extract.' },
		{ id: 'bv-02', code: 'BV-02 · AMBER', title: 'Resin Tincture II', botanical: 'Nordic Pine Sap', tint: [0.84, 0.64, 0.28], notes: 'Viscous curl-noise advection dissolves the preloader veil into warm golden resin droplets.' },
		{ id: 'bv-03', code: 'BV-03 · SUMI', title: 'Charcoal Root Ink', botanical: 'Oak Gall & Iron', tint: [0.28, 0.56, 0.48], notes: 'Capillary bleed edges feather smoothly across the viewport without harsh linear clipping.' }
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
		uniform float uReveal;
		uniform vec3 uTint;

		float hash(vec2 p) {
			return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
		}

		float noise(vec2 p) {
			vec2 i = floor(p);
			vec2 f = fract(p);
			f = f * f * (3.0 - 2.0 * f);
			return mix(
				mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
				mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
				f.y
			);
		}

		float fbm(vec2 p) {
			float v = 0.0;
			float a = 0.5;
			for (int i = 0; i < 4; i++) {
				v += a * noise(p);
				p *= 2.02;
				a *= 0.5;
			}
			return v;
		}

		void main() {
			vec2 uv = vUv;
			vec2 warp = vec2(
				fbm(uv * 3.2 + vec2(uTime * 0.16, 0.0)),
				fbm(uv * 3.2 + vec2(4.2, -uTime * 0.14))
			);
			float ink = fbm(uv * 3.5 + warp * 1.4);
			float radial = length(uv - 0.5) * 1.35;
			float front = smoothstep(uReveal - 0.2, uReveal + 0.15, ink * 0.65 + radial * 0.55);

			vec3 paper = vec3(0.08, 0.13, 0.10);
			vec3 veil = vec3(0.04, 0.07, 0.055);
			vec3 rim = uTint * smoothstep(0.18, 0.0, abs((ink * 0.65 + radial * 0.55) - uReveal));
			vec3 col = mix(paper + uTint * 0.28, veil, front) + rim * 0.72;
			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let activeExtract = $state(0);
	let revealPct = $state(64);
	let webglReady = $state(false);
	let reducedMotion = $state(false);
	const revProxy = { r: 0.64 };

	const currentExtract = $derived(EXTRACTS[activeExtract] ?? EXTRACTS[0]);

	function triggerInkBleed(idx: number) {
		if (reducedMotion) {
			activeExtract = idx;
			return;
		}
		gsap.killTweensOf(revProxy);
		const tl = gsap.timeline();
		tl.to(revProxy, {
			r: 0.08,
			duration: 0.45,
			ease: 'power2.in',
			onUpdate: () => {
				revealPct = Math.round(revProxy.r * 100);
			},
			onComplete: () => {
				activeExtract = idx;
			}
		}).to(revProxy, {
			r: 0.92,
			duration: 0.85,
			ease: 'power3.out',
			onUpdate: () => {
				revealPct = Math.round(revProxy.r * 100);
			}
		});
	}

	const attachInkBleed: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			revealPct = 100;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const canvas = node.querySelector<HTMLCanvasElement>('[data-ink-canvas]');
		let renderer: Renderer | null = null;
		let glCtx: WebGLRenderingContext | null = null;
		let program: Program | null = null;
		let geometry: Triangle | null = null;
		let mesh: Mesh | null = null;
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
				renderer = new Renderer({ canvas, alpha: false, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) });
				glCtx = renderer.gl;
				geometry = new Triangle(glCtx);
				program = new Program(glCtx, {
					vertex: VERT,
					fragment: FRAG,
					uniforms: {
						uTime: { value: 0 },
						uReveal: { value: revProxy.r },
						uTint: { value: currentExtract.tint }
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
			gsap.to(revProxy, {
				r: 0.92,
				duration: 2.5,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					revealPct = Math.round(revProxy.r * 100);
				}
			});
		}, node);

		let disposed = false;
		const onTick = (timeSec: number) => {
			if (disposed || document.hidden) return;
			if (renderer && mesh && program) {
				program.uniforms.uTime.value = timeSec;
				program.uniforms.uReveal.value = revProxy.r;
				program.uniforms.uTint.value = currentExtract.tint;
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

<div class="velour-root" {@attach attachInkBleed}>
	<header class="velour-bar">
		<div class="brand">
			<span class="drop-mark" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Botanica Velour</span>
				<span class="brand-sub">BOTANICAL EXTRACTS · GRASSE</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">BLEED {revealPct}%</span>
			<span class="chip sage">{currentExtract.code}</span>
		</div>
	</header>

	<main class="velour-main">
		<div class="velour-grid">
			<div class="copy-col">
				<span class="kicker">LIQUID INK CURTAIN · OGL ADVECTION PRELOADER</span>
				<h1 class="velour-h1">
					Capillary<br />
					<em>Ink Bleed</em><br />
					Veils.
				</h1>
				<p class="velour-lead">
					Switch botanical extracts to flood and part a domain-warped OGL liquid-ink curtain—
					feathering chlorophyll and pine-resin pigments organically across damp fibers.
				</p>

				<div class="tabs" role="group" aria-label="Trigger liquid ink bleed transition">
					{#each EXTRACTS as ex, idx (ex.id)}
						{const isCurrent = $derived(idx === activeExtract)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => triggerInkBleed(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {ex.title.split(' ')[0]}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>EXTRACT</dt><dd>{currentExtract.title}</dd></div>
					<div><dt>SOURCE</dt><dd>{currentExtract.botanical}</dd></div>
					<div><dt>VEIL</dt><dd>{revealPct}% Open</dd></div>
					<div><dt>CODE</dt><dd>{currentExtract.code}</dd></div>
				</dl>
			</div>

			<div class="ink-vessel">
				<canvas class={['ink-canvas', { ready: webglReady }]} data-ink-canvas aria-hidden="true"></canvas>
				{#if !webglReady}
					<div class="ink-fallback" aria-label="Botanical extract preview">
						<span>{currentExtract.title}</span>
					</div>
				{/if}
				<div class="vessel-card">
					<span class="vc-code">{currentExtract.code}</span>
					<h2>{currentExtract.title}</h2>
					<p>{currentExtract.notes}</p>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.velour-root {
		--bg: oklch(15.5% 0.025 152);
		--panel: oklch(20.5% 0.028 150);
		--ink: oklch(94% 0.014 95);
		--ink-muted: oklch(73% 0.024 138);
		--sage: oklch(71% 0.08 142);
		--amber: oklch(77% 0.12 85);
		--rule: oklch(94% 0.014 95 / 0.16);
		--font-serif: 'Fraunces Variable', 'Fraunces', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.velour-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(15.5% 0.025 152 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.drop-mark {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50% 50% 50% 0;
		transform: rotate(-45deg);
		background: linear-gradient(135deg, var(--sage), var(--amber));
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.18rem;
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

	.chip.sage {
		border-color: var(--sage);
		color: var(--sage);
	}

	.velour-main {
		padding: 1.5rem 1rem 3rem;
	}

	.velour-grid {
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
		color: var(--amber);
	}

	.velour-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.velour-h1 em {
		font-style: italic;
		color: var(--sage);
	}

	.velour-lead {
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
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--amber);
		border-color: var(--amber);
		color: oklch(14% 0.02 150);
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

	.ink-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: var(--panel);
		overflow: hidden;
	}

	.ink-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.ink-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-serif);
	}

	.vessel-card {
		position: absolute;
		left: 1rem;
		right: 1rem;
		bottom: 1rem;
		padding: 0.9rem 1rem;
		background: oklch(14% 0.024 152 / 0.85);
		border: 1px solid var(--rule);
	}

	.vc-code {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--amber);
	}

	.vessel-card h2 {
		margin: 0.2rem 0 0.3rem;
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 400;
	}

	.vessel-card p {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	@media (min-width: 768px) {
		.velour-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.velour-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.velour-bar {
			padding: 0 2.5rem;
		}

		.velour-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.velour-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.ink-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.ink-canvas {
			display: none;
		}
	}
</style>
