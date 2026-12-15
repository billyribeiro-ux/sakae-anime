<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import * as THREE from 'three';
	import { BloomEffect, EffectComposer, EffectPass, RenderPass, VignetteEffect } from 'postprocessing';
	import { Text as TroikaText } from 'troika-three-text';

	type LightStudyId = 'vespers' | 'solstice' | 'aurora';

	interface LightStudy {
		id: LightStudyId;
		label: string;
		title: string;
		keyHex: string;
		rimHex: string;
		fillHex: string;
		inscription: string;
	}

	const STUDIES: readonly LightStudy[] = [
		{
			id: 'vespers',
			label: 'VESPERS',
			title: 'Dichroic Colonnade',
			keyHex: '#7ad8ff',
			rimHex: '#ff8a5b',
			fillHex: '#9d7dff',
			inscription: 'ATELIER VERRERIE\nLYON · NO. 07'
		},
		{
			id: 'solstice',
			label: 'SOLSTICE',
			title: 'Amber Refraction',
			keyHex: '#ffd08a',
			rimHex: '#ff5c7c',
			fillHex: '#5eead4',
			inscription: 'SOLSTICE PRISM\nLYON · NO. 11'
		},
		{
			id: 'aurora',
			label: 'AURORA',
			title: 'Spectral Nave',
			keyHex: '#6ef2d6',
			rimHex: '#a78bfa',
			fillHex: '#38bdf8',
			inscription: 'SPECTRAL NAVE\nLYON · NO. 14'
		}
	];

	let activeStudy = $state<LightStudyId>('vespers');
	let iridescence = $state(1.0);
	let isOrbiting = $state(true);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	const studyMeta = $derived(STUDIES.find((s) => s.id === activeStudy) ?? STUDIES[0]);

	interface GlassEngine {
		setStudy: (id: LightStudyId) => void;
		setIridescence: (v: number) => void;
		toggleOrbit: () => void;
	}

	let glassEngine: GlassEngine | null = null;

	const attachPavilion: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const glCtx =
			canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }) ||
			canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
		if (!glCtx) {
			webglUnavailable = true;
			return;
		}

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({
				canvas,
				context: glCtx,
				antialias: false,
				powerPreference: 'high-performance',
				alpha: false
			});
		} catch {
			webglUnavailable = true;
			return;
		}

		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.18;

		const scene = new THREE.Scene();
		scene.background = new THREE.Color('#090810');
		scene.fog = new THREE.FogExp2('#090810', 0.036);

		const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.1, 120);
		camera.position.set(0, 2.2, 13.5);
		camera.lookAt(0, 0.6, 0);

		const composer = new EffectComposer(renderer);
		composer.addPass(new RenderPass(scene, camera));
		const bloom = new BloomEffect({
			intensity: 1.1,
			luminanceThreshold: 0.25,
			luminanceSmoothing: 0.4,
			mipmapBlur: true
		});
		const vignette = new VignetteEffect({ eskil: false, offset: 0.28, darkness: 0.68 });
		composer.addPass(new EffectPass(camera, bloom, vignette));

		const keyLight = new THREE.PointLight('#7ad8ff', 68, 32, 1.5);
		keyLight.position.set(6, 5.5, 6);
		scene.add(keyLight);

		const rimLight = new THREE.PointLight('#ff8a5b', 62, 32, 1.5);
		rimLight.position.set(-6.5, 3.2, -4);
		scene.add(rimLight);

		const fillLight = new THREE.PointLight('#9d7dff', 48, 30, 1.6);
		fillLight.position.set(0, -2.5, 7);
		scene.add(fillLight);

		const hemi = new THREE.HemisphereLight('#d4dcff', '#120f1e', 0.65);
		scene.add(hemi);

		// Reflective obsidian gallery floor
		const floorGeo = new THREE.PlaneGeometry(46, 46);
		floorGeo.rotateX(-Math.PI / 2);
		const floorMat = new THREE.MeshStandardMaterial({
			color: '#0e0d17',
			metalness: 0.88,
			roughness: 0.18
		});
		const floor = new THREE.Mesh(floorGeo, floorMat);
		floor.position.y = -3.1;
		scene.add(floor);

		// Seven dichroic architectural glass monolith slabs
		const slabGeo = new THREE.BoxGeometry(1.15, 5.4, 0.28);
		const edgeGeo = new THREE.EdgesGeometry(slabGeo);
		const glassMat = new THREE.MeshPhysicalMaterial({
			color: '#e8eeff',
			metalness: 0.15,
			roughness: 0.08,
			transmission: 0.72,
			thickness: 1.4,
			ior: 1.52,
			iridescence: 1.0,
			iridescenceIOR: 1.42,
			iridescenceThicknessRange: [180, 620]
		});
		const edgeMat = new THREE.LineBasicMaterial({
			color: '#b8d8ff',
			transparent: true,
			opacity: 0.45
		});

		const monoliths: THREE.Group[] = [];
		const count = 7;
		for (let i = 0; i < count; i++) {
			const frac = (i / (count - 1)) * 2 - 1;
			const ang = frac * 0.95;
			const radius = 5.2;
			const g = new THREE.Group();
			const mesh = new THREE.Mesh(slabGeo, glassMat);
			const edges = new THREE.LineSegments(edgeGeo, edgeMat);
			g.add(mesh);
			g.add(edges);
			g.position.set(Math.sin(ang) * radius, (Math.abs(frac) - 0.5) * -0.45, Math.cos(ang) * radius - 3.6);
			g.rotation.y = ang * 0.8;
			scene.add(g);
			monoliths.push(g);
		}

		// Troika 3D SDF Gallery Inscription
		const inscription = new TroikaText();
		inscription.text = STUDIES[0].inscription;
		inscription.fontSize = 0.48;
		inscription.lineHeight = 1.3;
		inscription.letterSpacing = 0.14;
		inscription.color = '#e6ecff';
		inscription.anchorX = 'center';
		inscription.anchorY = 'bottom';
		inscription.position.set(0, 3.25, 1.4);
		inscription.sync();
		scene.add(inscription);

		let baseCamZ = 13.2;

		const resize = () => {
			const p = canvas.parentElement;
			const w = Math.max(280, Math.round(p?.clientWidth ?? window.innerWidth));
			const h = Math.max(280, Math.round(p?.clientHeight ?? window.innerHeight));
			const aspect = w / h;
			const isPortrait = aspect < 0.85;
			camera.aspect = aspect;
			camera.updateProjectionMatrix();
			baseCamZ = isPortrait ? 16.4 : 13.2;
			inscription.fontSize = isPortrait ? 0.25 : 0.48;
			inscription.position.y = isPortrait ? 3.45 : 3.25;
			inscription.sync();
			renderer.setSize(w, h, false);
			composer.setSize(w, h);
		};
		resize();

		const ro = new ResizeObserver(resize);
		if (canvas.parentElement) ro.observe(canvas.parentElement);

		let ptrX = 0;
		let ptrY = 0;
		const onMove = (ev: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;
			ptrX = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
			ptrY = -(((ev.clientY - rect.top) / rect.height) * 2 - 1);
		};
		canvas.addEventListener('pointermove', onMove);

		let rafId = 0;
		let destroyed = false;
		let simTime = 0;
		let orbiting = !reducedMotion;
		let lastTs = performance.now();

		const loop = (now: number) => {
			if (destroyed) return;
			const dt = Math.min(0.05, (now - lastTs) / 1000);
			lastTs = now;

			if (orbiting) {
				simTime += dt;
				const camX = Math.sin(simTime * 0.34) * 3.8 + ptrX * 1.4;
				const camY = 1.9 + Math.sin(simTime * 0.48) * 0.45 + ptrY * 0.6;
				camera.position.set(camX, camY, baseCamZ + Math.cos(simTime * 0.26) * 1.1);
				camera.lookAt(0, 0.35, 0);

				keyLight.position.x = Math.cos(simTime * 0.55) * 7.2;
				rimLight.position.x = -Math.cos(simTime * 0.45) * 7.0;

				for (let i = 0; i < monoliths.length; i++) {
					const m = monoliths[i];
					if (!m) continue;
					const baseAng = ((i / (count - 1)) * 2 - 1) * 0.76;
					m.rotation.y = baseAng + Math.sin(simTime * 0.65 + i * 0.55) * 0.24;
				}
				inscription.lookAt(camera.position);
			}

			composer.render();
			rafId = window.requestAnimationFrame(loop);
		};

		if (reducedMotion) {
			inscription.lookAt(camera.position);
			composer.render();
			isOrbiting = false;
		} else {
			rafId = window.requestAnimationFrame(loop);
		}

		glassEngine = {
			setStudy: (id) => {
				const st = STUDIES.find((s) => s.id === id) ?? STUDIES[0];
				keyLight.color.set(st.keyHex);
				rimLight.color.set(st.rimHex);
				fillLight.color.set(st.fillHex);
				inscription.text = st.inscription;
				inscription.sync();
				if (reducedMotion) composer.render();
			},
			setIridescence: (v) => {
				glassMat.iridescence = v;
				bloom.intensity = 0.65 + v * 0.55;
				if (reducedMotion) composer.render();
			},
			toggleOrbit: () => {
				if (reducedMotion) return;
				orbiting = !orbiting;
				isOrbiting = orbiting;
			}
		};

		return () => {
			destroyed = true;
			canvas.removeEventListener('pointermove', onMove);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			glassEngine = null;
			inscription.dispose();
			floorGeo.dispose();
			floorMat.dispose();
			slabGeo.dispose();
			edgeGeo.dispose();
			glassMat.dispose();
			edgeMat.dispose();
			composer.dispose();
			const gl = renderer.getContext();
			renderer.dispose();
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	};

	function selectStudy(id: LightStudyId) {
		activeStudy = id;
		glassEngine?.setStudy(id);
	}

	function handleIridescence(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			iridescence = v;
			glassEngine?.setIridescence(v);
		}
	}
</script>

<main class="pavilion">
	<div class="viewport">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Atelier Verrerie dichroic glass plate">
				<p class="mono">ATELIER VERRERIE — ARCHIVAL GLASS PAVILION</p>
			</div>
		{:else}
			<canvas class="gl-canvas" {@attach attachPavilion}></canvas>
		{/if}
	</div>

	<header class="gallery-heading">
		<p class="kicker mono">ATELIER VERRERIE · LYON</p>
		<h1 class="pavilion-title">{studyMeta.title}</h1>
	</header>

	<aside class="glass-strip" aria-label="Dichroic Lighting Controls">
		<div class="study-tabs" role="tablist" aria-label="Chromatic light studies">
			{#each STUDIES as st (st.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeStudy === st.id}
					class={['glass-btn mono', { 'is-active': activeStudy === st.id }]}
					onclick={() => selectStudy(st.id)}
				>
					{st.label}
				</button>
			{/each}
		</div>

		<label class="prism-range mono">
			<span>SPECTRA {Math.round(iridescence * 100)}%</span>
			<input
				type="range"
				min="0.2"
				max="1.5"
				step="0.05"
				value={iridescence}
				oninput={handleIridescence}
				class="chroma-slider"
				aria-label="Adjust glass spectral iridescence"
			/>
		</label>

		<button type="button" class="glass-btn primary mono" onclick={() => glassEngine?.toggleOrbit()}>
			{isOrbiting ? 'STILL' : 'ORBIT'}
		</button>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.02 285);
		color: oklch(0.95 0.014 260);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.pavilion {
		--void: oklch(0.11 0.02 285);
		--glass: oklch(0.14 0.022 285 / 0.72);
		--chroma: oklch(0.84 0.12 220);
		--ink: oklch(0.95 0.014 260);
		--muted: oklch(0.7 0.02 270);
		--line: oklch(0.84 0.12 220 / 0.25);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--void);
		color: var(--ink);
		overflow: hidden;
	}

	.pavilion *,
	.pavilion *::before,
	.pavilion *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.viewport {
		position: absolute;
		inset: 0;
	}

	.gl-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		padding: 2rem;
	}

	.gallery-heading {
		position: absolute;
		top: 1.25rem;
		left: 1rem;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
	}

	.kicker {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.16em;
		color: var(--chroma);
		font-weight: 700;
	}

	.pavilion-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.45rem, 3.8vw, 2.3rem);
		line-height: 1.06;
	}

	.glass-strip {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(16px);
		padding: 0.6rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.study-tabs {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.3rem;
		flex: 1 1 210px;
	}

	.glass-btn {
		min-height: 44px;
		padding: 0.4rem 0.65rem;
		border: 1px solid var(--line);
		background: oklch(0.12 0.02 285 / 0.75);
		color: var(--ink);
		font-size: 0.63rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.glass-btn.is-active,
	.glass-btn.primary {
		background: var(--chroma);
		color: oklch(0.11 0.02 285);
		border-color: var(--chroma);
	}

	.prism-range {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		font-size: 0.6rem;
		letter-spacing: 0.08em;
		color: var(--muted);
		flex: 1 1 150px;
	}

	.chroma-slider {
		flex: 1;
		accent-color: var(--chroma);
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.glass-btn:not(.is-active):not(.primary):hover {
			border-color: var(--chroma);
			background: oklch(0.2 0.03 275 / 0.9);
		}
	}

	@media (min-width: 900px) {
		.gallery-heading {
			top: 2rem;
			left: 2.25rem;
		}

		.glass-strip {
			left: auto;
			right: 2.25rem;
			bottom: 2rem;
			flex-wrap: nowrap;
			padding: 0.55rem 0.75rem;
			gap: 0.85rem;
		}

		.study-tabs {
			display: inline-flex;
			flex: 0 0 auto;
		}

		.prism-range {
			flex: 0 0 180px;
		}
	}
</style>
