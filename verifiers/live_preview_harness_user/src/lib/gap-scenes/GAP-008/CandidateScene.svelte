<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import * as THREE from 'three';
	import { BloomEffect, EffectComposer, EffectPass, RenderPass, VignetteEffect } from 'postprocessing';
	import { createNoise2D } from 'simplex-noise';
	import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh';
	import { Text as TroikaText } from 'troika-three-text';

	type TerrainPresetId = 'alpine' | 'canyon' | 'caldera';

	interface TerrainPreset {
		id: TerrainPresetId;
		label: string;
		freq: number;
		amp: number;
		ridge: number;
		peakLabel: string;
		sectorTag: string;
	}

	const PRESETS: readonly TerrainPreset[] = [
		{ id: 'alpine', label: 'ALPINE', freq: 0.085, amp: 5.4, ridge: 1.35, peakLabel: 'N-4120M', sectorTag: 'SECTOR 04 · 67.8°N' },
		{ id: 'canyon', label: 'CANYON', freq: 0.06, amp: 6.2, ridge: 0.85, peakLabel: 'S-2840M', sectorTag: 'RIFT 09 · 64.2°N' },
		{ id: 'caldera', label: 'CALDERA', freq: 0.105, amp: 4.8, ridge: 1.65, peakLabel: 'E-3590M', sectorTag: 'RIM 12 · 65.4°N' }
	];

	const SPEEDS: readonly number[] = [0.5, 1, 2];

	let presetId = $state<TerrainPresetId>('alpine');
	let haloGain = $state(1.05);
	let flightSpeed = $state(1);
	let isFlying = $state(true);
	let contourOnly = $state(false);
	let probeAltitude = $state(2418);
	let probeCoords = $state('0.0, 0.0');
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	interface TerrainEngine {
		setPreset: (id: TerrainPresetId) => void;
		setHalo: (val: number) => void;
		setSpeed: (s: number) => void;
		toggleFlight: () => void;
		setContourOnly: (wire: boolean) => void;
	}

	let terrainEngine: TerrainEngine | null = null;

	function mulberry32(seed: number): () => number {
		let a = seed;
		return () => {
			a |= 0;
			a = (a + 0x6d2b79f5) | 0;
			let t = Math.imul(a ^ (a >>> 15), 1 | a);
			t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}

	const attachTerrainCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const glContext =
			canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }) ||
			canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
		if (!glContext) {
			webglUnavailable = true;
			return;
		}

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({
				canvas,
				context: glContext,
				antialias: false,
				powerPreference: 'high-performance',
				alpha: false
			});
		} catch {
			webglUnavailable = true;
			return;
		}

		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		renderer.setPixelRatio(dpr);
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.15;

		const scene = new THREE.Scene();
		scene.background = new THREE.Color('#070b12');
		scene.fog = new THREE.FogExp2('#070b12', 0.026);

		const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 180);
		camera.position.set(0, 10.2, 21.5);
		camera.lookAt(0, 1.8, -10);

		const composer = new EffectComposer(renderer);
		composer.addPass(new RenderPass(scene, camera));
		const bloomEffect = new BloomEffect({
			intensity: 1.05,
			luminanceThreshold: 0.28,
			luminanceSmoothing: 0.38,
			mipmapBlur: true
		});
		const vignetteEffect = new VignetteEffect({
			eskil: false,
			offset: 0.3,
			darkness: 0.65
		});
		composer.addPass(new EffectPass(camera, bloomEffect, vignetteEffect));

		// Cool arctic aerial lighting
		const hemi = new THREE.HemisphereLight('#b5d6f5', '#0e1726', 1.25);
		scene.add(hemi);

		const keyLight = new THREE.DirectionalLight('#dff1ff', 2.4);
		keyLight.position.set(16, 26, 14);
		scene.add(keyLight);

		const rimLight = new THREE.DirectionalLight('#4fc8ff', 1.9);
		rimLight.position.set(-20, 12, -22);
		scene.add(rimLight);

		// Procedural simplex-noise terrain mesh with dual-tone elevation vertex colors + BVH
		const segs = 76;
		const size = 66;
		const geo = new THREE.PlaneGeometry(size, size, segs, segs);
		geo.rotateX(-Math.PI / 2);

		const colorAttr = new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3);
		geo.setAttribute('color', colorAttr);

		const noise2D = createNoise2D(mulberry32(20261211));
		let bvhTree: MeshBVH | null = null;

		const solidMat = new THREE.MeshStandardMaterial({
			vertexColors: true,
			metalness: 0.78,
			roughness: 0.32,
			flatShading: true
		});

		const wireMat = new THREE.MeshBasicMaterial({
			color: '#6dd4ff',
			wireframe: true,
			transparent: true,
			opacity: 0.38
		});

		const terrainMesh = new THREE.Mesh(geo, solidMat);
		terrainMesh.raycast = acceleratedRaycast;
		scene.add(terrainMesh);

		const wireMesh = new THREE.Mesh(geo, wireMat);
		wireMesh.position.y = 0.035;
		scene.add(wireMesh);

		// Laser probe marker for accelerated raycast hits
		const probeGeo = new THREE.RingGeometry(0.42, 0.68, 32);
		probeGeo.rotateX(-Math.PI / 2);
		const probeMat = new THREE.MeshBasicMaterial({
			color: '#9eeaff',
			side: THREE.DoubleSide
		});
		const probeRing = new THREE.Mesh(probeGeo, probeMat);
		probeRing.position.set(0, 3.2, -4);
		scene.add(probeRing);

		const beaconStemGeo = new THREE.BufferGeometry().setFromPoints([
			new THREE.Vector3(0, 0, 0),
			new THREE.Vector3(0, 2.8, 0)
		]);
		const beaconStemMat = new THREE.LineBasicMaterial({ color: '#7ad8ff' });
		const beaconStem = new THREE.Line(beaconStemGeo, beaconStemMat);
		probeRing.add(beaconStem);

		// Spatial summit anchor: laser leader line + summit ring + Troika 3D SDF label
		const summitAnchor = new THREE.Group();
		scene.add(summitAnchor);

		const leaderGeo = new THREE.BufferGeometry().setFromPoints([
			new THREE.Vector3(0, 0.1, 0),
			new THREE.Vector3(0, 3.4, 0)
		]);
		const leaderMat = new THREE.LineBasicMaterial({
			color: '#90e4ff',
			transparent: true,
			opacity: 0.85
		});
		const leaderLine = new THREE.Line(leaderGeo, leaderMat);
		summitAnchor.add(leaderLine);

		const summitRingGeo = new THREE.RingGeometry(0.28, 0.42, 24);
		summitRingGeo.rotateX(-Math.PI / 2);
		const summitRingMat = new THREE.MeshBasicMaterial({
			color: '#bceeff',
			side: THREE.DoubleSide
		});
		const summitRing = new THREE.Mesh(summitRingGeo, summitRingMat);
		summitRing.position.y = 0.12;
		summitAnchor.add(summitRing);

		const summitLabel = new TroikaText();
		summitLabel.text = PRESETS[0].peakLabel;
		summitLabel.fontSize = 0.92;
		summitLabel.lineHeight = 1.25;
		summitLabel.color = '#e0f6ff';
		summitLabel.anchorX = 'center';
		summitLabel.anchorY = 'bottom';
		summitLabel.letterSpacing = 0.1;
		summitLabel.position.set(0, 3.65, 0);
		summitAnchor.add(summitLabel);

		const lowCol = new THREE.Color('#0c1524');
		const midCol = new THREE.Color('#1f374f');
		const highCol = new THREE.Color('#80d4f8');
		const tmpCol = new THREE.Color();

		const applyTerrainPreset = (id: TerrainPresetId) => {
			const p = PRESETS.find((item) => item.id === id) ?? PRESETS[0];
			const pos = geo.attributes.position as THREE.BufferAttribute;
			const cols = geo.attributes.color as THREE.BufferAttribute;
			let maxH = -Infinity;
			let minH = Infinity;
			let peakX = 0;
			let peakZ = -6;

			const heights = new Float32Array(pos.count);

			for (let i = 0; i < pos.count; i++) {
				const x = pos.getX(i);
				const z = pos.getZ(i);
				const n1 = noise2D(x * p.freq, z * p.freq);
				const n2 = noise2D(x * p.freq * 2.1 + 17.3, z * p.freq * 2.1 - 9.4) * 0.45;
				const n3 = noise2D(x * p.freq * 4.4 - 4.1, z * p.freq * 4.4 + 21.8) * 0.2;

				let h = (n1 + n2 + n3) * p.amp;
				if (id === 'caldera') {
					const dist = Math.hypot(x, z);
					const rim = Math.exp(-Math.pow((dist - 12) / 5.5, 2)) * 6.4;
					h = h * 0.55 + rim;
				} else if (id === 'canyon') {
					const gorge = Math.exp(-Math.pow(x / 5.2, 2)) * 5.8;
					h = Math.abs(h) * p.ridge - gorge;
				} else {
					h = Math.pow(Math.max(0, (n1 + 1) * 0.5), p.ridge) * p.amp * 1.45 + n2 * 1.6;
				}

				heights[i] = h;
				pos.setY(i, h);
				if (h < minH) minH = h;
				if (h > maxH && Math.abs(x) < 14 && z < 2 && z > -16) {
					maxH = h;
					peakX = x;
					peakZ = z;
				}
			}

			// Dual-tone elevation contour vertex shading
			const span = Math.max(0.001, maxH - minH);
			for (let i = 0; i < pos.count; i++) {
				const norm = Math.max(0, Math.min(1, ((heights[i] ?? 0) - minH) / span));
				if (norm < 0.55) {
					tmpCol.copy(lowCol).lerp(midCol, norm / 0.55);
				} else {
					tmpCol.copy(midCol).lerp(highCol, Math.pow((norm - 0.55) / 0.45, 1.35));
				}
				cols.setXYZ(i, tmpCol.r, tmpCol.g, tmpCol.b);
			}

			pos.needsUpdate = true;
			cols.needsUpdate = true;
			geo.computeVertexNormals();

			bvhTree = new MeshBVH(geo);
			(geo as THREE.BufferGeometry & { boundsTree?: MeshBVH }).boundsTree = bvhTree;

			summitAnchor.position.set(peakX, maxH, peakZ);
			summitLabel.text = `${p.peakLabel}\n${p.sectorTag}`;
			summitLabel.sync();
		};

		applyTerrainPreset('alpine');

		const raycaster = new THREE.Raycaster();
		(raycaster as THREE.Raycaster & { firstHitOnly?: boolean }).firstHitOnly = true;
		const pointer = new THREE.Vector2(0, 0);

		const onPointerMove = (ev: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
			pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
			raycaster.setFromCamera(pointer, camera);
			const hits = raycaster.intersectObject(terrainMesh, false);
			if (hits.length > 0 && hits[0]) {
				const pt = hits[0].point;
				probeRing.position.set(pt.x, pt.y + 0.18, pt.z);
				probeAltitude = Math.round(1800 + pt.y * 280);
				probeCoords = `${pt.x.toFixed(1)}, ${pt.z.toFixed(1)}`;
			}
		};
		canvas.addEventListener('pointermove', onPointerMove);

		const resize = () => {
			const parent = canvas.parentElement;
			const w = Math.max(280, Math.round(parent?.clientWidth ?? window.innerWidth));
			const h = Math.max(280, Math.round(parent?.clientHeight ?? window.innerHeight));
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h, false);
			composer.setSize(w, h);
		};
		resize();

		const ro = new ResizeObserver(resize);
		if (canvas.parentElement) {
			ro.observe(canvas.parentElement);
		}

		let rafId = 0;
		let destroyed = false;
		let flyTime = 0;
		let lastTs = performance.now();
		let currentSpeed = 1;
		let flying = !reducedMotion;

		const renderLoop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;

			if (flying) {
				flyTime += dt * currentSpeed;
				const camX = Math.sin(flyTime * 0.38) * 8.2;
				const camZ = 18.2 + Math.cos(flyTime * 0.25) * 3.5;
				const camY = 9.8 + Math.sin(flyTime * 0.5) * 0.95;
				camera.position.set(camX, camY, camZ);
				camera.lookAt(Math.sin(flyTime * 0.22) * 2.8, 2.0, -7.5);

				summitLabel.lookAt(camera.position);
				probeRing.rotation.z = flyTime * 1.4;
			}

			composer.render();
			rafId = window.requestAnimationFrame(renderLoop);
		};

		if (reducedMotion) {
			summitLabel.lookAt(camera.position);
			composer.render();
			isFlying = false;
		} else {
			rafId = window.requestAnimationFrame(renderLoop);
		}

		terrainEngine = {
			setPreset: (id) => {
				applyTerrainPreset(id);
				if (reducedMotion) composer.render();
			},
			setHalo: (val) => {
				bloomEffect.intensity = val;
				if (reducedMotion) composer.render();
			},
			setSpeed: (s) => {
				currentSpeed = s;
			},
			toggleFlight: () => {
				if (reducedMotion) return;
				flying = !flying;
				isFlying = flying;
			},
			setContourOnly: (wire) => {
				solidMat.visible = !wire;
				wireMat.opacity = wire ? 0.88 : 0.38;
				if (reducedMotion) composer.render();
			}
		};

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			if (reducedMotion) {
				flying = false;
				isFlying = false;
				window.cancelAnimationFrame(rafId);
				rafId = 0;
				composer.render();
			} else if (!rafId) {
				flying = true;
				isFlying = true;
				lastTs = performance.now();
				rafId = window.requestAnimationFrame(renderLoop);
			}
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			destroyed = true;
			mq.removeEventListener('change', onMotionChange);
			canvas.removeEventListener('pointermove', onPointerMove);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			terrainEngine = null;

			summitLabel.dispose();
			leaderGeo.dispose();
			leaderMat.dispose();
			summitRingGeo.dispose();
			summitRingMat.dispose();
			if (bvhTree) {
				(geo as THREE.BufferGeometry & { boundsTree?: MeshBVH }).boundsTree = undefined;
				bvhTree = null;
			}
			geo.dispose();
			solidMat.dispose();
			wireMat.dispose();
			probeGeo.dispose();
			probeMat.dispose();
			beaconStemGeo.dispose();
			beaconStemMat.dispose();
			composer.dispose();

			const gl = renderer.getContext();
			renderer.dispose();
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function choosePreset(id: TerrainPresetId) {
		presetId = id;
		terrainEngine?.setPreset(id);
	}

	function handleHalo(ev: Event) {
		const input = ev.currentTarget as HTMLInputElement;
		const val = Number.parseFloat(input.value);
		if (!Number.isNaN(val)) {
			haloGain = val;
			terrainEngine?.setHalo(val);
		}
	}

	function chooseSpeed(s: number) {
		flightSpeed = s;
		terrainEngine?.setSpeed(s);
	}

	function toggleContour() {
		contourOnly = !contourOnly;
		terrainEngine?.setContourOnly(contourOnly);
	}
</script>

<main class="recon-stage">
	<div class="canvas-viewport">
		{#if webglUnavailable}
			<div class="webgl-fallback" role="img" aria-label="Valkyr aerial lidar contour plate">
				<p class="mono">VALKYR OPTICS — STATIC TOPOGRAPHIC PROFILE</p>
			</div>
		{:else}
			<canvas class="gl-canvas" {@attach attachTerrainCanvas}></canvas>
		{/if}
	</div>

	<!-- Frameless Corner Telemetry HUD (Zero heavy boxed headers) -->
	<header class="corner-id">
		<span class="crosshair" aria-hidden="true"></span>
		<div class="id-text">
			<span class="brand mono">VALKYR OPTICS</span>
			<span class="sub mono">AERIAL LIDAR · RECON 07</span>
		</div>
	</header>

	<div class="corner-telemetry mono" aria-live="polite">
		<span class="tele-label">PROBE ELEV</span>
		<span class="tele-val ice">{probeAltitude}M</span>
		<span class="tele-sep">·</span>
		<span class="tele-coords">{probeCoords}</span>
	</div>

	<!-- Sleek Minimal Floating Flight Strip (No heavy bottom rectangular box) -->
	<section class="flight-strip" aria-label="Lidar Flight Telemetry Controls">
		<div class="strip-seg" role="tablist" aria-label="Terrain sectors">
			{#each PRESETS as p (p.id)}
				<button
					type="button"
					role="tab"
					aria-selected={presetId === p.id}
					class={['strip-btn mono', { 'is-active': presetId === p.id }]}
					onclick={() => choosePreset(p.id)}
				>
					{p.label}
				</button>
			{/each}
		</div>

		<label class="halo-seg mono">
			<span>GLARE {haloGain.toFixed(1)}</span>
			<input
				type="range"
				min="0.2"
				max="2.0"
				step="0.05"
				value={haloGain}
				oninput={handleHalo}
				class="ice-slider"
				aria-label="Optical glare gain"
			/>
		</label>

		<div class="strip-seg">
			{#each SPEEDS as s (s)}
				<button
					type="button"
					class={['strip-btn mono', { 'is-active': flightSpeed === s }]}
					onclick={() => chooseSpeed(s)}
				>
					{s}×
				</button>
			{/each}
		</div>

		<div class="strip-seg">
			<button type="button" class="strip-btn primary mono" onclick={() => terrainEngine?.toggleFlight()}>
				{isFlying ? 'HOLD' : 'SCAN'}
			</button>
			<button
				type="button"
				class={['strip-btn mono', { 'is-active': contourOnly }]}
				onclick={toggleContour}
			>
				{contourOnly ? 'GRID' : 'RELIEF'}
			</button>
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.018 245);
		color: oklch(0.94 0.014 225);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.recon-stage {
		--void: oklch(0.11 0.018 245);
		--glass: oklch(0.13 0.02 245 / 0.68);
		--ice: oklch(0.84 0.1 212);
		--silver: oklch(0.94 0.014 225);
		--muted: oklch(0.68 0.02 230);
		--line: oklch(0.84 0.1 212 / 0.24);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--void);
		color: var(--silver);
		overflow: hidden;
	}

	.recon-stage *,
	.recon-stage *::before,
	.recon-stage *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.ice {
		color: var(--ice);
	}

	.canvas-viewport {
		position: absolute;
		inset: 0;
	}

	.gl-canvas {
		display: block;
		width: 100%;
		height: 100%;
		cursor: crosshair;
	}

	.webgl-fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		padding: 2rem;
	}

	.corner-id {
		position: absolute;
		top: 1.1rem;
		left: 1rem;
		display: flex;
		align-items: center;
		gap: 0.65rem;
		pointer-events: none;
	}

	.crosshair {
		width: 0.85rem;
		height: 0.85rem;
		border: 1px solid var(--ice);
		position: relative;
	}

	.crosshair::after {
		content: '';
		position: absolute;
		inset: 3px;
		background: var(--ice);
	}

	.id-text {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
	}

	.brand {
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.sub {
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.corner-telemetry {
		position: absolute;
		top: 1.15rem;
		right: 1rem;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		pointer-events: none;
	}

	.tele-label,
	.tele-sep,
	.tele-coords {
		color: var(--muted);
	}

	.tele-coords {
		display: none;
	}

	.tele-val {
		font-weight: 700;
	}

	.flight-strip {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(14px);
		padding: 0.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem;
	}

	.strip-seg {
		display: inline-flex;
		gap: 0.25rem;
		flex: 1 1 auto;
	}

	.strip-btn {
		flex: 1 1 auto;
		min-height: 44px;
		padding: 0.35rem 0.6rem;
		border: 1px solid var(--line);
		background: oklch(0.11 0.018 245 / 0.7);
		color: var(--silver);
		font-size: 0.63rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.strip-btn.is-active,
	.strip-btn.primary {
		background: var(--ice);
		color: oklch(0.11 0.018 245);
		border-color: var(--ice);
	}

	.halo-seg {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.6rem;
		letter-spacing: 0.08em;
		color: var(--muted);
		padding-inline: 0.35rem;
		flex: 1 1 140px;
	}

	.ice-slider {
		flex: 1;
		min-width: 72px;
		accent-color: var(--ice);
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.strip-btn:not(.is-active):not(.primary):hover {
			border-color: var(--ice);
			background: oklch(0.2 0.03 245 / 0.9);
		}
	}

	@media (min-width: 900px) {
		.corner-id {
			top: 1.75rem;
			left: 2rem;
		}

		.corner-telemetry {
			top: 1.85rem;
			right: 2rem;
		}

		.tele-coords {
			display: inline;
		}

		.flight-strip {
			left: 2rem;
			right: auto;
			bottom: 1.75rem;
			flex-wrap: nowrap;
			padding: 0.45rem 0.6rem;
			gap: 0.65rem;
		}

		.strip-seg {
			flex: 0 0 auto;
		}

		.strip-btn {
			min-height: 36px;
			padding: 0.35rem 0.7rem;
		}

		.halo-seg {
			flex: 0 0 155px;
		}
	}
</style>
