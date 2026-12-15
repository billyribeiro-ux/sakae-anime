<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { Renderer, Program, Mesh, Triangle } from 'ogl';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface FlareProfile {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly coating: string;
		readonly streakGain: string;
		readonly transmission: string;
		readonly tintR: number;
		readonly tintG: number;
		readonly tintB: number;
		readonly spread: number;
		readonly ghostScale: number;
	}

	const PROFILES: readonly FlareProfile[] = [
		{
			id: 'az-01',
			code: 'ANX-BLUE',
			name: 'Cobalt Streak Anamorphic',
			coating: 'MgF₂ Single-Layer',
			streakGain: '+4.2 EV',
			transmission: '97.4%',
			tintR: 0.22,
			tintG: 0.58,
			tintB: 1.0,
			spread: 22.0,
			ghostScale: 0.28
		},
		{
			id: 'az-02',
			code: 'ANX-SLVR',
			name: 'Neutral Silver Mercury',
			coating: 'Uncoated Lanthanum',
			streakGain: '+3.1 EV',
			transmission: '94.8%',
			tintR: 0.92,
			tintG: 0.95,
			tintB: 1.0,
			spread: 16.0,
			ghostScale: 0.36
		},
		{
			id: 'az-03',
			code: 'ANX-AMBR',
			name: 'Warm Tungsten Cylinder',
			coating: 'Gold-Oxide Broadband',
			streakGain: '+3.8 EV',
			transmission: '96.9%',
			tintR: 1.0,
			tintG: 0.62,
			tintB: 0.2,
			spread: 26.0,
			ghostScale: 0.22
		},
		{
			id: 'az-04',
			code: 'ANX-CYAN',
			name: 'Glacier Dichroic Element',
			coating: 'TiO₂ Dual-Band',
			streakGain: '+4.6 EV',
			transmission: '98.2%',
			tintR: 0.16,
			tintG: 0.92,
			tintB: 0.78,
			spread: 19.0,
			ghostScale: 0.32
		}
	];

	const VERT = /* glsl */ `
		attribute vec2 uv;
		attribute vec2 position;
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = vec4(position, 0.0, 1.0);
		}
	`;

	const FRAG = /* glsl */ `
		precision highp float;
		varying vec2 vUv;
		uniform float uTime;
		uniform vec2 uResolution;
		uniform vec2 uPointer;
		uniform vec3 uTint;
		uniform float uSpread;
		uniform float uGhostScale;

		void main() {
			vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
			vec2 src = (uPointer - 0.5) * 0.55 + vec2(sin(uTime * 0.7) * 0.22 - 0.12, cos(uTime * 0.5) * 0.07);

			vec2 d = uv - src;
			float streak = exp(-abs(d.y) * uSpread) * exp(-abs(d.x) * 1.15);
			float secondaryStreak = exp(-abs(d.y + 0.065) * (uSpread * 2.2)) * exp(-abs(d.x) * 1.6) * 0.55;
			float tertiaryStreak = exp(-abs(d.y - 0.055) * (uSpread * 2.6)) * exp(-abs(d.x) * 1.9) * 0.42;
			float core = exp(-length(d) * 4.4);
			float halo = exp(-length(d) * 1.75) * 0.35;
			float ghost1 = exp(-length(uv + src * 0.65) * 6.0) * 0.55;
			float ghost2 = smoothstep(0.03, 0.0, abs(length(uv + src * 0.35) - uGhostScale)) * 0.48;
			float ghost3 = smoothstep(0.018, 0.0, abs(length(uv - src * 0.45) - uGhostScale * 0.62)) * 0.32;

			vec3 bg = vec3(0.042, 0.048, 0.068) + uTint * 0.055;
			vec3 col = bg;
			col += uTint * (streak * 1.45 + secondaryStreak + tertiaryStreak + halo);
			col += mix(vec3(0.96, 0.98, 1.0), uTint, 0.35) * core * 1.25;
			col += uTint * (ghost1 + ghost2 + ghost3);

			float vig = smoothstep(1.45, 0.18, length(uv));
			col *= mix(0.42, 1.0, vig);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let selectedId = $state<string>(PROFILES[0].id);
	let pointerX = 0.42;
	let pointerY = 0.52;

	const activeProfile = $derived(PROFILES.find((p) => p.id === selectedId) ?? PROFILES[0]);

	const shaderState = {
		tintR: PROFILES[0].tintR,
		tintG: PROFILES[0].tintG,
		tintB: PROFILES[0].tintB,
		spread: PROFILES[0].spread,
		ghostScale: PROFILES[0].ghostScale
	};

	let renderNow: (() => void) | null = null;

	onMount(() => {
		const target = activeProfile;
		const isReduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const tween = gsap.to(shaderState, {
			tintR: target.tintR,
			tintG: target.tintG,
			tintB: target.tintB,
			spread: target.spread,
			ghostScale: target.ghostScale,
			duration: isReduced ? 0 : 0.65,
			ease: 'power2.out',
			onUpdate: () => {
				renderNow?.();
			}
		});
		if (isReduced) {
			renderNow?.();
		}
		return () => {
			tween.kill();
		};
	});

	const flareAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const host = canvas.parentElement;
		let renderer: Renderer | null = null;
		let rafId: number | null = null;
		let destroyed = false;

		try {
			renderer = new Renderer({
				canvas,
				dpr: Math.min(window.devicePixelRatio || 1, 2),
				alpha: false,
				antialias: true
			});
			const gl = renderer.gl;
			const geometry = new Triangle(gl);
			const program = new Program(gl, {
				vertex: VERT,
				fragment: FRAG,
				uniforms: {
					uTime: { value: 0.8 },
					uResolution: { value: [1200, 800] },
					uPointer: { value: [pointerX, pointerY] },
					uTint: { value: [shaderState.tintR, shaderState.tintG, shaderState.tintB] },
					uSpread: { value: shaderState.spread },
					uGhostScale: { value: shaderState.ghostScale }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const syncAndRender = () => {
				if (destroyed || !renderer) return;
				program.uniforms.uPointer.value = [pointerX, pointerY];
				program.uniforms.uTint.value = [shaderState.tintR, shaderState.tintG, shaderState.tintB];
				program.uniforms.uSpread.value = shaderState.spread;
				program.uniforms.uGhostScale.value = shaderState.ghostScale;
				renderer.render({ scene: mesh });
			};
			renderNow = syncAndRender;

			const resize = () => {
				if (!renderer || !host) return;
				const r = host.getBoundingClientRect();
				renderer.setSize(Math.max(1, Math.floor(r.width)), Math.max(1, Math.floor(r.height)));
				program.uniforms.uResolution.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
				syncAndRender();
			};

			const ro = new ResizeObserver(resize);
			if (host) ro.observe(host);
			resize();

			const t0 = performance.now();
			const tick = (now: number) => {
				if (destroyed || !renderer) return;
				program.uniforms.uTime.value = 0.8 + (now - t0) * 0.001;
				syncAndRender();
				rafId = requestAnimationFrame(tick);
			};

			if (!isReduced) {
				rafId = requestAnimationFrame(tick);
			} else {
				syncAndRender();
			}

			return () => {
				destroyed = true;
				renderNow = null;
				if (rafId !== null) cancelAnimationFrame(rafId);
				ro.disconnect();
				gl.getExtension('WEBGL_lose_context')?.loseContext();
			};
		} catch {
			return () => {};
		}
	};

	const shellAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const onMove = (ev: PointerEvent) => {
			if (ev.pointerType !== 'mouse' || isReduced) return;
			const r = node.getBoundingClientRect();
			if (r.width > 0 && r.height > 0) {
				pointerX = (ev.clientX - r.left) / r.width;
				pointerY = 1.0 - (ev.clientY - r.top) / r.height;
			}
		};
		node.addEventListener('pointermove', onMove, { passive: true });

		let ctx: gsap.Context | null = null;
		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.anx-hud', {
					x: 16,
					opacity: 0,
					duration: 0.6,
					stagger: 0.08,
					ease: 'power3.out'
				});
			}, node);
		}

		return () => {
			node.removeEventListener('pointermove', onMove);
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="anx-shell" {@attach shellAttachment}>
	<div class="canvas-bg" aria-hidden="true">
		<canvas class="gl-canvas" {@attach flareAttachment}></canvas>
		<div class="right-scrim"></div>
	</div>

	<div class="anx-grid">
		<section class="left-stage anx-hud" aria-labelledby="anx-heading">
			<header class="brand-card">
				<p class="brand-name">ANAMORPHIX ZÜRICH</p>
				<p class="brand-sub">CYLINDRICAL FLARE &amp; VACUUM COATING BENCH</p>
			</header>

			<div class="reticle-footer">
				<p class="kicker">2.0× FRONT ANAMORPHIC ELEMENT · COLLIMATOR TUNNEL</p>
				<h1 id="anx-heading" class="stage-title">{activeProfile.name}</h1>
				<div class="reticle-stats">
					<span>COATING: <strong>{activeProfile.coating}</strong></span>
					<span>STREAK GAIN: <strong>{activeProfile.streakGain}</strong></span>
					<span>TRANSMISSION: <strong>{activeProfile.transmission}</strong></span>
				</div>
			</div>
		</section>

		<aside class="right-dock anx-hud" aria-label="Optical coating profile selector">
			<div class="dock-head">
				<span class="dh-k">OPTICAL COATING PROFILES</span>
				<span class="dh-v">{activeProfile.code}</span>
			</div>

			<div class="profile-list" role="tablist" aria-label="Select cylindrical coating profile">
				{#each PROFILES as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="prof-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="pb-row">
							<span class="pb-code">{item.code}</span>
							<span class="pb-gain">{item.streakGain}</span>
						</span>
						<strong class="pb-name">{item.name}</strong>
						<span class="pb-coat">{item.coating} · {item.transmission}</span>
					</button>
				{/each}
			</div>

			<div class="bench-note">
				Move pointer across the collimator field to shift point-source incidence angle and
				inspect cylindrical ghost reflections.
			</div>
		</aside>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.012 255);
		color: oklch(0.96 0.008 240);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.anx-shell {
		--bg: oklch(0.1 0.012 255);
		--glass: oklch(0.12 0.014 255 / 0.85);
		--ink: oklch(0.96 0.008 240);
		--muted: oklch(0.76 0.012 240);
		--ice: oklch(0.84 0.09 228);
		--border: oklch(0.96 0.008 240 / 0.2);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
	}

	.canvas-bg {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.right-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			270deg,
			oklch(0.08 0.012 255 / 0.84) 0%,
			oklch(0.08 0.012 255 / 0.25) 45%,
			oklch(0.08 0.012 255 / 0.12) 100%
		);
		pointer-events: none;
	}

	.anx-grid {
		position: relative;
		z-index: 1;
		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.left-stage {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
		min-height: 440px;
	}

	.brand-card {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.9rem 1.15rem;
		align-self: flex-start;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.reticle-footer {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.2rem 1.35rem;
		max-width: 640px;
	}

	.kicker {
		margin: 0 0 0.4rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--ice);
	}

	.stage-title {
		margin: 0 0 0.75rem;
		font-size: clamp(1.85rem, 3.6vw, 3.1rem);
		font-weight: 700;
		line-height: 1.02;
	}

	.reticle-stats {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.25rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	.reticle-stats strong {
		color: var(--ink);
	}

	.right-dock {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.15rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.dock-head {
		display: flex;
		justify-content: space-between;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
	}

	.dh-k {
		color: var(--muted);
	}

	.dh-v {
		color: var(--ice);
		font-weight: 700;
	}

	.profile-list {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.prof-btn {
		width: 100%;
		min-height: 66px;
		text-align: left;
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--border);
		border-right: 3px solid transparent;
		background: oklch(0.1 0.012 255 / 0.72);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
		cursor: pointer;
	}

	.prof-btn.is-active {
		border-color: var(--ice);
		border-right-color: var(--ice);
		background: oklch(0.2 0.026 245 / 0.86);
	}

	.pb-row {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--ice);
	}

	.pb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.pb-coat {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.bench-note {
		font-size: 0.84rem;
		line-height: 1.5;
		color: var(--muted);
		padding-top: 0.75rem;
		border-top: 1px solid var(--border);
	}

	@media (min-width: 1024px) {
		.anx-grid {
			padding: 1.75rem 2.25rem;
			grid-template-columns: 1fr 370px;
			align-items: stretch;
		}
	}
</style>
