<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import * as THREE from 'three';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface DescentPhase {
		readonly id: string;
		readonly code: string;
		readonly phase: string;
		readonly altitudeKm: string;
		readonly velocityMs: string;
		readonly pitchDeg: string;
		readonly propRemaining: string;
		readonly lidarColor: number;
	}

	const PHASES: readonly DescentPhase[] = [
		{
			id: 'ap-01',
			code: 'PDI-01',
			phase: 'Powered Descent Initiation',
			altitudeKm: '15.20 km',
			velocityMs: '1,684 m/s',
			pitchDeg: '-12.4°',
			propRemaining: '68.4%',
			lidarColor: 0x56e0ff
		},
		{
			id: 'ap-02',
			code: 'APP-02',
			phase: 'Terrain Relative Approach',
			altitudeKm: '2.40 km',
			velocityMs: '142 m/s',
			pitchDeg: '-48.0°',
			propRemaining: '24.1%',
			lidarColor: 0x7effa2
		},
		{
			id: 'ap-03',
			code: 'TDN-03',
			phase: 'Terminal Hazard Avoidance',
			altitudeKm: '0.18 km',
			velocityMs: '1.8 m/s',
			pitchDeg: '-89.2°',
			propRemaining: '9.6%',
			lidarColor: 0xffc65c
		},
		{
			id: 'ap-04',
			code: 'CTD-04',
			phase: 'Contact Engine Cutoff',
			altitudeKm: '0.00 km',
			velocityMs: '0.4 m/s',
			pitchDeg: '-90.0°',
			propRemaining: '6.2%',
			lidarColor: 0xa5b4fc
		}
	];

	let selectedId = $state<string>(PHASES[0].id);
	let pointerX = 0;
	let pointerY = 0;

	const activePhase = $derived(PHASES.find((p) => p.id === selectedId) ?? PHASES[0]);

	const lidarState = {
		lidarColor: PHASES[0].lidarColor
	};
	let syncThreeNow: (() => void) | null = null;

	onMount(() => {
		lidarState.lidarColor = activePhase.lidarColor;
		syncThreeNow?.();
	});

	const lidarCanvasAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const host = canvas.parentElement;
		let rafId: number | null = null;
		let destroyed = false;

		let renderer: THREE.WebGLRenderer | null = null;
		const geometries: THREE.BufferGeometry[] = [];
		const materials: THREE.Material[] = [];

		try {
			renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
			renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

			const scene = new THREE.Scene();
			scene.background = new THREE.Color(0x070b12);

			const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 100);
			camera.position.set(0, 1.35, 5.1);
			camera.lookAt(0, 0, 0);

			const keyLight = new THREE.DirectionalLight(0x88d8ff, 2.3);
			keyLight.position.set(3, 5, 4);
			scene.add(keyLight);

			const amb = new THREE.AmbientLight(0x334455, 1.25);
			scene.add(amb);

			const sphereGeo = new THREE.IcosahedronGeometry(1.62, 3);
			const wireMat = new THREE.MeshBasicMaterial({
				color: 0x56e0ff,
				wireframe: true,
				transparent: true,
				opacity: 0.45
			});
			const coreMat = new THREE.MeshStandardMaterial({
				color: 0x162235,
				roughness: 0.72,
				metalness: 0.25
			});
			geometries.push(sphereGeo);
			materials.push(wireMat, coreMat);

			const coreMesh = new THREE.Mesh(sphereGeo, coreMat);
			const wireMesh = new THREE.Mesh(sphereGeo, wireMat);
			wireMesh.scale.setScalar(1.016);

			const orbitGeo = new THREE.TorusGeometry(2.42, 0.018, 12, 120);
			const orbitMat = new THREE.MeshBasicMaterial({ color: 0x56e0ff });
			geometries.push(orbitGeo);
			materials.push(orbitMat);
			const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
			orbitRing.rotation.x = Math.PI * 0.42;

			const rig = new THREE.Group();
			rig.add(coreMesh, wireMesh, orbitRing);
			scene.add(rig);

			const resize = () => {
				if (!renderer || !host) return;
				const r = host.getBoundingClientRect();
				const w = Math.max(1, Math.floor(r.width));
				const h = Math.max(1, Math.floor(r.height));
				camera.aspect = w / h;
				camera.updateProjectionMatrix();
				renderer.setSize(w, h, false);
				renderer.render(scene, camera);
			};

			const ro = new ResizeObserver(resize);
			if (host) ro.observe(host);
			resize();

			const applyAndRender = () => {
				if (destroyed || !renderer) return;
				wireMat.color.setHex(lidarState.lidarColor);
				orbitMat.color.setHex(lidarState.lidarColor);
				renderer.render(scene, camera);
			};
			syncThreeNow = applyAndRender;

			const t0 = performance.now();
			const tick = (now: number) => {
				if (destroyed || !renderer) return;
				const t = (now - t0) * 0.001;
				wireMat.color.setHex(lidarState.lidarColor);
				orbitMat.color.setHex(lidarState.lidarColor);

				rig.rotation.y = t * 0.32 + pointerX * 0.4;
				rig.rotation.x = 0.18 + pointerY * 0.22;
				orbitRing.rotation.z = t * 0.45;

				renderer.render(scene, camera);
				rafId = requestAnimationFrame(tick);
			};

			if (!isReduced) {
				rafId = requestAnimationFrame(tick);
			} else {
				rig.rotation.set(0.22, 0.48, 0);
				applyAndRender();
			}

			return () => {
				destroyed = true;
				syncThreeNow = null;
				if (rafId !== null) cancelAnimationFrame(rafId);
				ro.disconnect();
				for (const g of geometries) g.dispose();
				for (const m of materials) m.dispose();
				renderer?.dispose();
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
				pointerX = ((ev.clientX - r.left) / r.width - 0.5) * 2;
				pointerY = ((ev.clientY - r.top) / r.height - 0.5) * 2;
			}
		};
		node.addEventListener('pointermove', onMove, { passive: true });

		let ctx: gsap.Context | null = null;
		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.gnc-hud', {
					y: 14,
					opacity: 0,
					duration: 0.6,
					stagger: 0.07,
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

<main class="apogee-shell" {@attach shellAttachment}>
	<div class="lidar-bg" aria-hidden="true">
		<canvas class="gl-canvas" {@attach lidarCanvasAttachment}></canvas>
		<div class="hud-scrim"></div>
	</div>

	<div class="gnc-frame">
		<header class="top-band gnc-hud">
			<div class="brand-card">
				<p class="brand-name">APOGEE AVIONICS</p>
				<p class="brand-sub">LUNAR SOUTH POLE · FLASH LIDAR GNC SIMULATOR</p>
			</div>

			<aside class="flight-tape" aria-label="Live lunar descent flight parameters">
				<div>
					<span>ALTITUDE</span>
					<strong>{activePhase.altitudeKm}</strong>
				</div>
				<div>
					<span>VELOCITY</span>
					<strong>{activePhase.velocityMs}</strong>
				</div>
				<div>
					<span>PITCH</span>
					<strong>{activePhase.pitchDeg}</strong>
				</div>
				<div>
					<span>PROPELLANT</span>
					<strong>{activePhase.propRemaining}</strong>
				</div>
			</aside>
		</header>

		<footer class="bottom-band gnc-hud" aria-labelledby="apogee-heading">
			<div class="phase-hero">
				<p class="kicker">SHACKLETON RIM APPROACH · {activePhase.code}</p>
				<h1 id="apogee-heading" class="phase-title">{activePhase.phase}</h1>
			</div>

			<div class="phase-grid" role="tablist" aria-label="Select lunar descent guidance phase">
				{#each PHASES as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="phase-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="pb-code">{item.code} · {item.pitchDeg}</span>
						<strong class="pb-name">{item.phase}</strong>
						<span class="pb-meta">{item.altitudeKm} · {item.velocityMs}</span>
					</button>
				{/each}
			</div>
		</footer>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.015 252);
		color: oklch(0.96 0.008 230);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.apogee-shell {
		--bg: oklch(0.1 0.015 252);
		--glass: oklch(0.11 0.016 252 / 0.85);
		--ink: oklch(0.96 0.008 230);
		--muted: oklch(0.76 0.014 235);
		--cyan: oklch(0.82 0.13 210);
		--border: oklch(0.84 0.05 225 / 0.24);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
	}

	.lidar-bg {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.hud-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			oklch(0.08 0.014 252 / 0.72) 0%,
			transparent 34%,
			transparent 58%,
			oklch(0.08 0.014 252 / 0.9) 100%
		);
		pointer-events: none;
	}

	.gnc-frame {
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
		gap: 1.5rem;
	}

	.top-band {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
	}

	.brand-card {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
	}

	.brand-name {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.flight-tape {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--glass);
		border: 1px solid var(--border);
	}

	.flight-tape div {
		padding: 0.65rem 0.95rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.16rem;
	}

	.flight-tape span {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.flight-tape strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.92rem;
		color: var(--cyan);
	}

	.bottom-band {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.phase-hero {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1rem 1.25rem;
		align-self: flex-start;
	}

	.kicker {
		margin: 0 0 0.3rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--cyan);
	}

	.phase-title {
		margin: 0;
		font-size: clamp(1.65rem, 3.2vw, 2.65rem);
		font-weight: 700;
		line-height: 1.05;
	}

	.phase-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.phase-btn {
		text-align: left;
		min-height: 74px;
		padding: 0.8rem 1rem;
		background: var(--glass);
		border: 1px solid var(--border);
		border-top: 2px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
		cursor: pointer;
	}

	.phase-btn.is-active {
		border-color: var(--cyan);
		border-top-color: var(--cyan);
		background: oklch(0.18 0.028 242 / 0.9);
	}

	.pb-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.pb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.pb-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.flight-tape {
			grid-template-columns: repeat(4, 1fr);
		}

		.flight-tape div {
			border-bottom: 0;
		}

		.flight-tape div:last-child {
			border-right: 0;
		}

		.phase-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.gnc-frame {
			padding: 1.75rem 2.25rem;
		}

		.phase-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
