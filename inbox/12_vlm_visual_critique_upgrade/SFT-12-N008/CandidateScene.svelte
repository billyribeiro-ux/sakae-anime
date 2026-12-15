<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/jetbrains-mono';
	import { Renderer, Program, Mesh, Triangle } from 'ogl';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface BotanicalSpecimen {
		readonly id: string;
		readonly accession: string;
		readonly latinName: string;
		readonly commonName: string;
		readonly altitudeM: string;
		readonly moisturePct: string;
		readonly pigmentHue: number;
		readonly notes: string;
	}

	const SPECIMENS: readonly BotanicalSpecimen[] = [
		{
			id: 'hv-01',
			accession: 'HV-0912',
			latinName: 'Sphagnum capillifolium',
			commonName: 'Red Bog-Moss',
			altitudeM: '1,840 m',
			moisturePct: '92% RH',
			pigmentHue: 0.18,
			notes: 'Collected along subalpine meltwater seepage; cellular hyaline water-storage structure preserved.'
		},
		{
			id: 'hv-02',
			accession: 'HV-1044',
			latinName: 'Saxifraga oppositifolia',
			commonName: 'Purple Mountain Saxifrage',
			altitudeM: '2,610 m',
			moisturePct: '68% RH',
			pigmentHue: 0.52,
			notes: 'Calcareous scree cushion specimen; lime-encrusted leaf pores stabilize against alpine UV.'
		},
		{
			id: 'hv-03',
			accession: 'HV-1189',
			latinName: 'Adiantum capillus-veneris',
			commonName: 'Maidenhair Fern',
			altitudeM: '740 m',
			moisturePct: '86% RH',
			pigmentHue: 0.84,
			notes: 'Hydrophobic pinnae shed mist droplets along dark rachis veins; propagated in cool conservatory.'
		},
		{
			id: 'hv-04',
			accession: 'HV-1256',
			latinName: 'Dryas octopetala',
			commonName: 'Mountain Avens',
			altitudeM: '2,280 m',
			moisturePct: '74% RH',
			pigmentHue: 0.36,
			notes: 'Arctic-alpine dwarf shrub anchoring dolomite moraine; tomentose underside insulates stomata.'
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
		uniform float uPigment;

		float hash(vec2 p) {
			return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
		}

		float noise(vec2 p) {
			vec2 i = floor(p);
			vec2 f = fract(p);
			vec2 u = f * f * (3.0 - 2.0 * f);
			return mix(
				mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
				mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
				u.y
			);
		}

		float fbm(vec2 p) {
			float v = 0.0;
			float a = 0.52;
			mat2 m = mat2(0.82, 0.57, -0.57, 0.82);
			for (int i = 0; i < 5; i++) {
				v += a * noise(p);
				p = m * p * 1.95 + vec2(0.21, -0.13);
				a *= 0.5;
			}
			return v;
		}

		void main() {
			vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
			vec2 ptr = (uPointer - 0.5) * 0.45;
			float t = uTime * 0.28;

			vec2 warp = vec2(
				fbm(uv * 2.2 + vec2(t, t * 0.4)),
				fbm(uv * 2.2 + vec2(-t * 0.35, t * 0.7))
			);
			float vein = fbm(uv * 3.4 + warp * 1.8 - ptr);
			float ridge = 1.0 - abs(sin(vein * 9.5 + warp.x * 4.0));
			ridge = pow(clamp(ridge, 0.0, 1.0), 3.0);

			vec3 deepMoss = vec3(0.055, 0.115, 0.088);
			vec3 verdigris = mix(vec3(0.14, 0.35, 0.27), vec3(0.24, 0.38, 0.22), uPigment);
			vec3 chlorophyll = mix(vec3(0.56, 0.74, 0.46), vec3(0.74, 0.65, 0.42), uPigment);

			vec3 col = mix(deepMoss, verdigris, smoothstep(0.2, 0.78, vein));
			col = mix(col, chlorophyll, ridge * 0.62);

			float spore = smoothstep(0.04, 0.0, abs(length(uv - ptr * 0.3) - 0.32 - warp.y * 0.08));
			col += vec3(0.78, 0.88, 0.66) * spore * 0.28;

			float vig = smoothstep(1.35, 0.2, length(uv));
			col *= mix(0.45, 1.0, vig);

			gl_FragColor = vec4(col, 1.0);
		}
	`;

	let selectedId = $state<string>(SPECIMENS[0].id);
	let pointerX = 0.5;
	let pointerY = 0.5;

	const activeSpecimen = $derived(SPECIMENS.find((s) => s.id === selectedId) ?? SPECIMENS[0]);

	const shaderState = { pigment: SPECIMENS[0].pigmentHue };
	let renderNow: (() => void) | null = null;

	onMount(() => {
		const target = activeSpecimen;
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const tween = gsap.to(shaderState, {
			pigment: target.pigmentHue,
			duration: reduced ? 0 : 0.7,
			ease: 'power2.out',
			onUpdate: () => {
				renderNow?.();
			}
		});
		if (reduced) renderNow?.();
		return () => {
			tween.kill();
		};
	});

	const fluidCanvasAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let renderer: Renderer | null = null;
		let rafId: number | null = null;
		let destroyed = false;
		const host = canvas.parentElement;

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
					uTime: { value: 1.4 },
					uResolution: { value: [1200, 800] },
					uPointer: { value: [pointerX, pointerY] },
					uPigment: { value: shaderState.pigment }
				}
			});
			const mesh = new Mesh(gl, { geometry, program });

			const syncAndRender = () => {
				if (destroyed || !renderer) return;
				program.uniforms.uPointer.value = [pointerX, pointerY];
				program.uniforms.uPigment.value = shaderState.pigment;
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
				program.uniforms.uTime.value = 1.4 + (now - t0) * 0.001;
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
				gsap.from('.bot-hud', {
					y: 16,
					opacity: 0,
					duration: 0.65,
					stagger: 0.08,
					ease: 'power2.out'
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

<main class="botanical-shell" {@attach shellAttachment}>
	<div class="canvas-stage" aria-hidden="true">
		<canvas class="gl-canvas" {@attach fluidCanvasAttachment}></canvas>
		<div class="moss-scrim"></div>
	</div>

	<div class="obs-layout">
		<section class="monograph-col bot-hud" aria-labelledby="herbarium-heading">
			<header class="conservatory-bar">
				<span class="leaf-pip" aria-hidden="true"></span>
				<div>
					<p class="brand-name">HERBARIUM VERDIGRIS</p>
					<p class="brand-sub">ALPINE BRYOPHYTE &amp; SEED OBSERVATORY · 1,840 M</p>
				</div>
			</header>

			<article class="specimen-dossier">
				<p class="kicker">{activeSpecimen.accession} · CELLULAR VENATION STUDY</p>
				<h1 id="herbarium-heading" class="latin-title"><em>{activeSpecimen.latinName}</em></h1>
				<p class="common-sub">{activeSpecimen.commonName}</p>
				<p class="spec-notes">{activeSpecimen.notes}</p>
				<dl class="spec-metrics">
					<div>
						<dt>ELEVATION</dt>
						<dd>{activeSpecimen.altitudeM}</dd>
					</div>
					<div>
						<dt>CHAMBER RH</dt>
						<dd>{activeSpecimen.moisturePct}</dd>
					</div>
					<div>
						<dt>ACCESSION</dt>
						<dd>{activeSpecimen.accession}</dd>
					</div>
				</dl>
			</article>
		</section>

		<aside class="slide-rail bot-hud" aria-label="Vault specimen slides">
			<div class="rail-head">
				<span>VAULT SPECIMEN SLIDES</span>
				<span>04 ARCHIVED</span>
			</div>
			<div class="slide-stack" role="tablist" aria-label="Select alpine botanical specimen">
				{#each SPECIMENS as spec (spec.id)}
					{const isSelected = $derived(spec.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="slide-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = spec.id;
						}}
					>
						<span class="sb-top">
							<span class="sb-acc">{spec.accession}</span>
							<span class="sb-alt">{spec.altitudeM}</span>
						</span>
						<strong class="sb-latin"><em>{spec.latinName}</em></strong>
						<span class="sb-common">{spec.commonName} · {spec.moisturePct}</span>
					</button>
				{/each}
			</div>
		</aside>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.14 0.022 158);
		color: oklch(0.94 0.018 112);
		font-family: 'Fraunces Variable', Georgia, serif;
		-webkit-font-smoothing: antialiased;
	}

	.botanical-shell {
		--bg: oklch(0.14 0.022 158);
		--glass: oklch(0.14 0.024 158 / 0.86);
		--ink: oklch(0.94 0.018 112);
		--muted: oklch(0.79 0.024 122);
		--sage: oklch(0.79 0.075 132);
		--border: oklch(0.84 0.04 128 / 0.24);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
	}

	.canvas-stage {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.moss-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			120deg,
			oklch(0.1 0.02 158 / 0.72) 0%,
			oklch(0.1 0.02 158 / 0.18) 52%,
			oklch(0.1 0.02 158 / 0.78) 100%
		);
		pointer-events: none;
	}

	.obs-layout {
		position: relative;
		z-index: 1;
		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.25rem;
	}

	.monograph-col {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
		flex: 1;
	}

	.conservatory-bar {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
		align-self: flex-start;
	}

	.leaf-pip {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--sage);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 600;
		letter-spacing: 0.14em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.specimen-dossier {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.35rem 1.45rem;
		max-width: 580px;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--sage);
	}

	.latin-title {
		margin: 0;
		font-size: clamp(2rem, 3.8vw, 3.25rem);
		font-weight: 400;
		line-height: 1.04;
	}

	.common-sub {
		margin: -0.25rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		color: var(--sage);
	}

	.spec-notes {
		margin: 0;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.spec-metrics {
		margin: 0.25rem 0 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.spec-metrics div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.spec-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.spec-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.slide-rail {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1rem 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.rail-head {
		display: flex;
		justify-content: space-between;
		padding-bottom: 0.55rem;
		border-bottom: 1px solid var(--border);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--sage);
	}

	.slide-stack {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.55rem;
	}

	.slide-btn {
		width: 100%;
		min-height: 74px;
		text-align: left;
		padding: 0.8rem 0.95rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: oklch(0.12 0.02 158 / 0.75);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
		cursor: pointer;
	}

	.slide-btn.is-active {
		border-color: var(--sage);
		border-left-color: var(--sage);
		background: oklch(0.2 0.036 154 / 0.88);
	}

	.sb-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--sage);
	}

	.sb-latin {
		font-size: 1.02rem;
		font-weight: 500;
	}

	.sb-common {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.slide-stack {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.obs-layout {
			padding: 1.75rem 2.25rem;
			display: grid;
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
			align-items: end;
		}

		.monograph-col {
			min-height: calc(100dvh - 3.5rem);
		}

		.slide-rail {
			align-self: end;
		}
	}
</style>
