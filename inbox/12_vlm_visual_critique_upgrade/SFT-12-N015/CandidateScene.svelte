<script lang="ts">
  import { onMount } from 'svelte';
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import * as THREE from 'three';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface CaliberSpec {
		readonly id: string;
		readonly ref: string;
		readonly name: string;
		readonly vph: string;
		readonly powerReserve: string;
		readonly jewels: number;
		readonly balanceMm: string;
		readonly spinRate: number;
		readonly tintHex: number;
	}

	const CALIBERS: readonly CaliberSpec[] = [
		{
			id: 'kh-01',
			ref: 'CAL. KH-09',
			name: 'Coaxial Liquid-Chrome Tourbillon',
			vph: '28,800 vph',
			powerReserve: '72 hrs',
			jewels: 33,
			balanceMm: '11.4 mm',
			spinRate: 0.75,
			tintHex: 0x9fd3ff
		},
		{
			id: 'kh-02',
			ref: 'CAL. KH-14',
			name: 'Free-Sprung Titanium Escapement',
			vph: '36,000 vph',
			powerReserve: '60 hrs',
			jewels: 39,
			balanceMm: '10.2 mm',
			spinRate: 1.15,
			tintHex: 0xd6b8ff
		},
		{
			id: 'kh-03',
			ref: 'CAL. KH-21',
			name: 'Chronometer Twin-Barrel Reserve',
			vph: '21,600 vph',
			powerReserve: '120 hrs',
			jewels: 41,
			balanceMm: '12.8 mm',
			spinRate: 0.52,
			tintHex: 0xffd79e
		},
		{
			id: 'kh-04',
			ref: 'CAL. KH-28',
			name: 'Biaxial Gimbal Gyro-Regulator',
			vph: '28,800 vph',
			powerReserve: '84 hrs',
			jewels: 45,
			balanceMm: '11.0 mm',
			spinRate: 0.92,
			tintHex: 0xa6f0d8
		}
	];

	let selectedId = $state<string>(CALIBERS[0].id);
	let pointerX = 0;
	let pointerY = 0;

	const activeCaliber = $derived(CALIBERS.find((c) => c.id === selectedId) ?? CALIBERS[0]);

	const rigState = {
		spinRate: CALIBERS[0].spinRate,
		tintHex: CALIBERS[0].tintHex
	};
	let syncThreeNow: (() => void) | null = null;

	onMount(() => {
		const target = activeCaliber;
		rigState.spinRate = target.spinRate;
		rigState.tintHex = target.tintHex;
		syncThreeNow?.();
	});

	const tourbillonAttachment: Attachment<HTMLCanvasElement> = (canvas) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const host = canvas.parentElement;
		let rafId: number | null = null;
		let destroyed = false;

		let renderer: THREE.WebGLRenderer | null = null;
		const geometries: THREE.BufferGeometry[] = [];
		const materials: THREE.Material[] = [];

		try {
			renderer = new THREE.WebGLRenderer({
				canvas,
				antialias: true,
				alpha: false,
				powerPreference: 'high-performance'
			});
			renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
			renderer.toneMapping = THREE.ACESFilmicToneMapping;
			renderer.toneMappingExposure = 1.25;

			const scene = new THREE.Scene();
			scene.background = new THREE.Color(0x0b0e15);

			const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
			camera.position.set(0, 0.2, 5.2);

			const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
			keyLight.position.set(4, 5, 6);
			scene.add(keyLight);

			const rimLight = new THREE.PointLight(0x7cc8ff, 20, 18);
			rimLight.position.set(-4, 2, 3);
			scene.add(rimLight);

			const warmFill = new THREE.PointLight(0xffc996, 12, 14);
			warmFill.position.set(3.5, -2.5, 2.5);
			scene.add(warmFill);

			const ambient = new THREE.AmbientLight(0x4a5568, 1.15);
			scene.add(ambient);

			const group = new THREE.Group();
			scene.add(group);

			const knotGeo = new THREE.TorusKnotGeometry(1.08, 0.24, 140, 24);
			const chromeMat = new THREE.MeshStandardMaterial({
				color: 0xdce6f2,
				metalness: 0.92,
				roughness: 0.14
			});
			geometries.push(knotGeo);
			materials.push(chromeMat);
			const knotMesh = new THREE.Mesh(knotGeo, chromeMat);
			group.add(knotMesh);

			const ringGeo1 = new THREE.TorusGeometry(1.88, 0.045, 20, 96);
			const ringMat1 = new THREE.MeshStandardMaterial({
				color: 0xa9c8e8,
				metalness: 0.9,
				roughness: 0.2
			});
			geometries.push(ringGeo1);
			materials.push(ringMat1);
			const outerRing = new THREE.Mesh(ringGeo1, ringMat1);
			group.add(outerRing);

			const ringGeo2 = new THREE.TorusGeometry(2.3, 0.025, 16, 96);
			const ringMat2 = new THREE.MeshStandardMaterial({
				color: 0xe2e8f0,
				metalness: 0.85,
				roughness: 0.25
			});
			geometries.push(ringGeo2);
			materials.push(ringMat2);
			const gimbalRing = new THREE.Mesh(ringGeo2, ringMat2);
			gimbalRing.rotation.x = Math.PI * 0.35;
			group.add(gimbalRing);

			const resize = () => {
				if (!renderer || !host) return;
				const rect = host.getBoundingClientRect();
				const w = Math.max(1, Math.floor(rect.width));
				const h = Math.max(1, Math.floor(rect.height));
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
				rimLight.color.setHex(rigState.tintHex);
				renderer.render(scene, camera);
			};
			syncThreeNow = applyAndRender;

			let last = performance.now();
			const tick = (now: number) => {
				if (destroyed || !renderer) return;
				const dt = Math.min(0.05, (now - last) * 0.001);
				last = now;
				const rate = rigState.spinRate;
				rimLight.color.setHex(rigState.tintHex);

				knotMesh.rotation.y += dt * 0.65 * rate;
				knotMesh.rotation.x += dt * 0.38 * rate;
				outerRing.rotation.z -= dt * 0.45 * rate;
				gimbalRing.rotation.y += dt * 0.32 * rate;

				group.rotation.y += (pointerX * 0.45 - group.rotation.y) * 0.06;
				group.rotation.x += (pointerY * 0.35 - group.rotation.x) * 0.06;

				renderer.render(scene, camera);
				rafId = requestAnimationFrame(tick);
			};

			if (!isReduced) {
				rafId = requestAnimationFrame(tick);
			} else {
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
				gsap.from('.horo-fade', {
					y: 16,
					opacity: 0,
					duration: 0.65,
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

<main class="horology-shell" {@attach shellAttachment}>
	<div class="stage-canvas-wrap" aria-hidden="true">
		<canvas class="gl-canvas" {@attach tourbillonAttachment}></canvas>
		<div class="vignette-scrim"></div>
	</div>

	<div class="hud-frame">
		<header class="top-row horo-fade">
			<div class="brand-lock">
				<span class="escapement-pip" aria-hidden="true"></span>
				<div>
					<p class="brand-name">KALIBER HOROLOGY</p>
					<p class="brand-sub">GENÈVE · LIQUID-METAL ESCAPEMENT &amp; TOURBILLON ATELIER</p>
				</div>
			</div>

			<aside class="dossier-card" aria-label="Active caliber technical specifications">
				<div class="dc-top">
					<span class="dc-ref">{activeCaliber.ref}</span>
					<span class="dc-jewels">{activeCaliber.jewels} RUBY JEWELS</span>
				</div>
				<h1 class="dc-title">{activeCaliber.name}</h1>
				<dl class="dc-metrics">
					<div>
						<dt>FREQUENCY</dt>
						<dd>{activeCaliber.vph}</dd>
					</div>
					<div>
						<dt>POWER RESERVE</dt>
						<dd>{activeCaliber.powerReserve}</dd>
					</div>
					<div>
						<dt>BALANCE Ø</dt>
						<dd>{activeCaliber.balanceMm}</dd>
					</div>
				</dl>
			</aside>
		</header>

		<footer class="bottom-dock horo-fade" aria-label="Select movement caliber">
			<div class="dock-head">
				<span>MANUFACTURE CALIBERS · POINÇON DE GENÈVE</span>
				<span>SILICON HAIRSPRING · ANTIMAGNETIC TO 15,000 GAUSS</span>
			</div>
			<div class="caliber-strip" role="tablist" aria-label="Select horological caliber">
				{#each CALIBERS as cal (cal.id)}
					{const isSelected = $derived(cal.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="cal-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = cal.id;
						}}
					>
						<span class="cb-ref">{cal.ref}</span>
						<strong class="cb-name">{cal.name}</strong>
						<span class="cb-meta">{cal.vph} · {cal.powerReserve}</span>
					</button>
				{/each}
			</div>
		</footer>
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

	.horology-shell {
		--bg: oklch(0.1 0.012 255);
		--glass: oklch(0.13 0.014 255 / 0.84);
		--ink: oklch(0.96 0.008 240);
		--muted: oklch(0.76 0.012 240);
		--ice: oklch(0.85 0.07 228);
		--border: oklch(0.96 0.008 240 / 0.2);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--bg);
	}

	.stage-canvas-wrap {
		position: fixed;
		inset: 0;
		z-index: 0;
	}

	.gl-canvas {
		width: 100%;
		height: 100%;
		display: block;
	}

	.vignette-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			oklch(0.08 0.012 255 / 0.65) 0%,
			transparent 38%,
			transparent 62%,
			oklch(0.08 0.012 255 / 0.86) 100%
		);
		pointer-events: none;
	}

	.hud-frame {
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

	.top-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1.25rem;
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 0.85rem 1.15rem;
	}

	.escapement-pip {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--ice);
		flex-shrink: 0;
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

	.dossier-card {
		background: var(--glass);
		border: 1px solid var(--border);
		padding: 1.1rem 1.25rem;
		width: 100%;
		max-width: 440px;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.dc-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--ice);
	}

	.dc-title {
		margin: 0;
		font-size: clamp(1.35rem, 2.2vw, 1.85rem);
		font-weight: 700;
		line-height: 1.1;
	}

	.dc-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.dc-metrics div {
		padding: 0.55rem 0.65rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.dc-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.6rem;
		color: var(--muted);
	}

	.dc-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.bottom-dock {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.dock-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.caliber-strip {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.cal-btn {
		text-align: left;
		min-height: 76px;
		padding: 0.85rem 1rem;
		background: var(--glass);
		border: 1px solid var(--border);
		border-top: 2px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		cursor: pointer;
	}

	.cal-btn.is-active {
		border-color: var(--ice);
		border-top-color: var(--ice);
		background: oklch(0.2 0.025 245 / 0.88);
	}

	.cb-ref {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--ice);
		font-weight: 700;
	}

	.cb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.cb-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.caliber-strip {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.hud-frame {
			padding: 1.75rem 2.25rem;
		}

		.caliber-strip {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
