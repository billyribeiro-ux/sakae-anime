<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { Camera, Mesh, Program, Renderer, Triangle } from 'ogl';

	let mode = $state<'noir' | 'amber'>('noir');

	const VERTEX = `#version 300 es
		in vec2 position;
		out vec2 vUv;
		void main() {
			vUv = position * 0.5 + 0.5;
			gl_Position = vec4(position, 0.0, 1.0);
		}
	`;

	const FRAGMENT = `#version 300 es
		precision highp float;
		uniform float uTime;
		uniform float uWarmth;
		in vec2 vUv;
		out vec4 fragColor;
		void main() {
			float wave = sin(vUv.x * 8.0 + uTime * 2.2) * cos(vUv.y * 6.0 - uTime * 1.7);
			float glow = smoothstep(-0.6, 0.9, wave);
			vec3 base = mix(vec3(0.06, 0.07, 0.11), vec3(0.16, 0.10, 0.06), uWarmth);
			vec3 accent = mix(vec3(0.32, 0.62, 0.95), vec3(0.95, 0.64, 0.28), uWarmth);
			vec3 col = mix(base, accent, glow * 0.65);
			fragColor = vec4(col, 1.0);
		}
	`;

	const kineticEntrance: Attachment<HTMLElement> = (root) => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const ctx = gsap.context(() => {
			if (!reduced) {
				gsap.from('.headline-word', {
					yPercent: 40,
					opacity: 0,
					duration: 0.9,
					stagger: 0.08,
					ease: 'power3.out'
				});
			}
		}, root);

		return () => {
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};

	const oglStage: Attachment<HTMLDivElement> = (host) => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let rafId = 0;
		let renderer: Renderer | null = null;
		let ro: ResizeObserver | null = null;

		try {
			renderer = new Renderer({
				dpr: Math.min(window.devicePixelRatio || 1, 2),
				alpha: false,
				antialias: true
			});
			const gl = renderer.gl;
			gl.canvas.style.width = '100%';
			gl.canvas.style.height = '100%';
			gl.canvas.style.display = 'block';
			host.appendChild(gl.canvas);

			const camera = new Camera(gl);
			const geometry = new Triangle(gl);
			const program = new Program(gl, {
				vertex: VERTEX,
				fragment: FRAGMENT,
				uniforms: {
					uTime: { value: 0 },
					uWarmth: { value: mode === 'amber' ? 1 : 0 }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const resize = () => {
				if (!renderer) return;
				const rect = host.getBoundingClientRect();
				renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height));
			};
			resize();
			ro = new ResizeObserver(resize);
			ro.observe(host);

			const start = performance.now();
			const renderFrame = (now: number) => {
				if (!renderer) return;
				program.uniforms.uTime.value = (now - start) * 0.001;
				program.uniforms.uWarmth.value = mode === 'amber' ? 1 : 0;
				renderer.render({ scene: mesh, camera });
				if (!reduced) {
					rafId = window.requestAnimationFrame(renderFrame);
				}
			};
			if (reduced) {
				renderFrame(start);
			} else {
				rafId = window.requestAnimationFrame(renderFrame);
			}
		} catch {
			// Poster fallback remains visible if WebGL is unavailable
		}

		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			ro?.disconnect();
			if (renderer) {
				const gl = renderer.gl;
				gl.getExtension('WEBGL_lose_context')?.loseContext();
				gl.canvas.remove();
			}
		};
	};
</script>

<main class="stage" {@attach kineticEntrance}>
	<div class="canvas-stage" {@attach oglStage} aria-hidden="true"></div>
	<section class="overlay">
		<p class="eyebrow">OPTICAL VERIFICATION STAGE</p>
		<h1 class="headline">
			<span class="headline-word">Kinetic</span>
			<span class="headline-word">Optics</span>
		</h1>
		<div class="controls">
			<button
				type="button"
				class="mode-btn"
				aria-pressed={mode === 'noir'}
				onclick={() => (mode = 'noir')}
			>
				Noir Lens
			</button>
			<button
				type="button"
				class="mode-btn"
				aria-pressed={mode === 'amber'}
				onclick={() => (mode = 'amber')}
			>
				Amber Tungsten
			</button>
		</div>
	</section>
</main>

<style>
	.stage {
		position: relative;
		min-height: 100dvh;
		width: 100%;
		display: grid;
		place-items: center;
		overflow: clip;
		background: oklch(14% 0.015 255);
		color: oklch(95% 0.01 90);
	}

	.canvas-stage {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.overlay {
		position: relative;
		z-index: 1;
		width: min(100%, 72rem);
		padding: 1.5rem;
		display: grid;
		gap: 1.25rem;
		justify-items: start;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.75rem;
		letter-spacing: 0.2em;
		color: oklch(82% 0.03 85);
	}

	.headline {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.35em;
		font-size: clamp(2.5rem, 8vw, 6.5rem);
		line-height: 0.95;
		letter-spacing: -0.03em;
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.mode-btn {
		min-width: 44px;
		min-height: 44px;
		padding: 0.75rem 1.25rem;
		border: 1px solid oklch(85% 0.02 90 / 0.35);
		border-radius: 999px;
		background: oklch(16% 0.015 255 / 0.72);
		color: oklch(96% 0.01 90);
		font-size: 0.9rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.mode-btn:hover {
			background: oklch(94% 0.01 90);
			color: oklch(15% 0.01 255);
		}
	}

	@media (min-width: 768px) {
		.overlay {
			padding: 3rem;
		}
	}

	@media (min-width: 1200px) {
		.overlay {
			padding: 4.5rem;
		}
	}
</style>
