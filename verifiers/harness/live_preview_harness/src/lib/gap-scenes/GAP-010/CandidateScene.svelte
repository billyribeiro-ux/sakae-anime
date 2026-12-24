<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { Application, Graphics, Particle, ParticleContainer, Texture } from 'pixi.js';

	type FormId = 'oculus' | 'nautilus' | 'rosette' | 'torus';

	interface SculptureForm {
		id: FormId;
		numeral: string;
		label: string;
		title: string;
		subtitle: string;
		accession: string;
	}

	const FORMS: readonly SculptureForm[] = [
		{
			id: 'oculus',
			numeral: 'I',
			label: 'OCULUS',
			title: 'Pantheon Oculus',
			subtitle: 'Coffered hemisphere & meridian vaulting in suspended bronze dust',
			accession: 'INV. 01 · ROTONDA'
		},
		{
			id: 'nautilus',
			numeral: 'II',
			label: 'NAUTILUS',
			title: 'Golden Nautilus',
			subtitle: 'Logarithmic chambered shell proportioned to the divine ratio',
			accession: 'INV. 02 · SPIRALE'
		},
		{
			id: 'rosette',
			numeral: 'III',
			label: 'ROSETTE',
			title: 'Duomo Rosette',
			subtitle: 'Twelve-fold Lombardy tracery & concentric compass lancets',
			accession: 'INV. 03 · ROSONE'
		},
		{
			id: 'torus',
			numeral: 'IV',
			label: 'TORUS',
			title: 'Harmonic Torus',
			subtitle: 'Tri-axial braided bronze ribbon in continuous spatial equilibrium',
			accession: 'INV. 04 · NODO'
		}
	];

	const PARTICLE_COUNT = 4500;

	let activeForm = $state<FormId>('oculus');
	let fieldStrength = $state(1.1);
	let isPlaying = $state(true);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	const activeMeta = $derived(FORMS.find((f) => f.id === activeForm) ?? FORMS[0]);

	interface SculptureEngine {
		setForm: (id: FormId) => void;
		setFieldStrength: (val: number) => void;
		togglePlay: () => void;
		disperse: () => void;
	}

	let engine: SculptureEngine | null = null;

	// Deterministic pseudo-random helper for organic depth & dispersion
	function hash11(n: number): number {
		const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
		return s - Math.floor(s);
	}

	function computeTarget(
		form: FormId,
		i: number,
		count: number,
		cx: number,
		cy: number,
		scale: number
	): [number, number, number] {
		const t = i / count;
		const h1 = hash11(i * 1.13);
		const h2 = hash11(i * 2.71 + 19.3);

		if (form === 'oculus') {
			// Coffered Pantheon dome seen from below with radiant oculus + radial meridian ribs
			const band = i % 10;
			if (band < 4) {
				// 24 radial coffer ribs converging toward central oculus
				const ribIdx = i % 24;
				const ang = (ribIdx / 24) * Math.PI * 2 + (h1 - 0.5) * 0.045;
				const rFrac = 0.22 + Math.pow(h2, 0.72) * 0.76;
				const r = rFrac * scale;
				const z = Math.cos(rFrac * Math.PI * 0.5);
				return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.88, z];
			}
			if (band < 8) {
				// 6 concentric architectural rings + dense oculus collar
				const ringIdx = i % 6;
				const baseR = ringIdx === 0 ? 0.21 : 0.24 + ringIdx * 0.145;
				const r = (baseR + (h1 - 0.5) * 0.028) * scale;
				const ang = t * Math.PI * 2 * 37 + h2 * 0.2;
				const z = Math.cos(baseR * Math.PI * 0.48);
				return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.88, z];
			}
			// Soft ambient dome coffering infill
			const ang = h1 * Math.PI * 2;
			const rFrac = 0.25 + Math.sqrt(h2) * 0.72;
			const z = Math.cos(rFrac * Math.PI * 0.5) * 0.7;
			return [cx + Math.cos(ang) * rFrac * scale, cy + Math.sin(ang) * rFrac * scale * 0.88, z];
		}

		if (form === 'nautilus') {
			// Golden-ratio logarithmic nautilus with internal chambered septa
			if (i % 5 === 0) {
				// Curved chamber septa walls
				const chamber = (i % 28) + 4;
				const theta = chamber * 0.48;
				const outerR = 0.042 * Math.exp(0.175 * theta);
				const innerR = 0.042 * Math.exp(0.175 * (theta - 1.9));
				const u = h1;
				const r = (innerR + (outerR - innerR) * u) * scale * 0.62;
				const curveAng = theta + Math.sin(u * Math.PI) * 0.34;
				const clampedR = Math.min(r, scale * 0.96);
				const z = 0.3 + 0.7 * (1 - u * 0.5);
				return [cx + Math.cos(curveAng) * clampedR, cy + Math.sin(curveAng) * clampedR, z];
			}
			// Main logarithmic shell ribbon + golden phyllotaxis core
			const theta = 0.5 + t * Math.PI * 5.6;
			const spread = (h1 - 0.5) * 0.055 * (1 + t * 1.4);
			const r = Math.min((0.042 * Math.exp(0.175 * theta) + spread) * scale * 0.62, scale * 0.96);
			const z = 0.2 + 0.8 * Math.sin(t * Math.PI);
			return [cx + Math.cos(theta) * r, cy + Math.sin(theta) * r, z];
		}

		if (form === 'rosette') {
			// 12-fold Renaissance Duomo rose window tracery
			const ang = t * Math.PI * 2;
			const layer = i % 6;
			if (layer < 3) {
				const k = 12;
				const petal = 0.52 + 0.36 * Math.abs(Math.cos((k * ang) / 2));
				const r = (petal + (h1 - 0.5) * 0.032) * scale;
				const z = 0.35 + 0.65 * Math.abs(Math.cos((k * ang) / 2));
				return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, z];
			}
			if (layer < 5) {
				// Inner 6-fold lancet trefoil
				const petal = 0.26 + 0.18 * Math.cos(6 * ang);
				const r = (petal + (h1 - 0.5) * 0.025) * scale;
				return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 0.85];
			}
			// Outer architectural stone ring
			const r = (0.91 + (h1 - 0.5) * 0.024) * scale;
			return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 0.5];
		}

		// 3D (3, 5) Harmonic Torus Knot projected with sculptural depth
		const u = t * Math.PI * 2;
		const p = 3;
		const q = 5;
		const tubeAng = h1 * Math.PI * 2;
		const tubeRad = 0.095 * Math.sqrt(h2);
		const rCore = 0.56 + 0.24 * Math.cos(q * u);
		const x3 = (rCore + tubeRad * Math.cos(tubeAng)) * Math.cos(p * u);
		const y3 = (rCore + tubeRad * Math.cos(tubeAng)) * Math.sin(p * u);
		const z3 = 0.28 * Math.sin(q * u) + tubeRad * Math.sin(tubeAng);

		// Gentle 3D tilt for sculptural perspective
		const tilt = 0.42;
		const yProj = y3 * Math.cos(tilt) - z3 * Math.sin(tilt);
		const zProj = y3 * Math.sin(tilt) + z3 * Math.cos(tilt);
		const depthNorm = Math.max(0.15, Math.min(1, (zProj + 0.85) / 1.7));

		return [cx + x3 * scale * 1.04, cy + yProj * scale * 1.04, depthNorm];
	}

	const attachPixiCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		let app: Application | null = null;
		let rafId = 0;
		let destroyed = false;
		let ro: ResizeObserver | null = null;
		let grainTex: Texture | null = null;

		// Museum mineral pigment palette: obsidian ink, Venetian bronze, raw umber, warm ochre, slate
		const palette = [0x1e1915, 0x2f261e, 0x8e4c2a, 0xb37b41, 0x5c4a38, 0x3b3127];

		interface GrainState {
			particle: Particle;
			x: number;
			y: number;
			vx: number;
			vy: number;
			tx: number;
			ty: number;
			tz: number;
			baseScale: number;
			phase: number;
		}

		const grains: GrainState[] = [];
		let currentForm: FormId = 'oculus';
		let currentField = 1.1;
		let playing = !reducedMotion;
		let pointerX = -9999;
		let pointerY = -9999;
		let width = 1000;
		let height = 700;
		let simTime = 0;

		const getCenterAndScale = () => {
			const isDesktop = width >= 900;
			const cx = isDesktop ? width * 0.56 : width * 0.5;
			const cy = isDesktop ? height * 0.5 : height * 0.43;
			const scale = Math.min(width * (isDesktop ? 0.42 : 0.44), height * (isDesktop ? 0.43 : 0.34));
			return { cx, cy, scale };
		};

		const updateTargets = (form: FormId) => {
			const { cx, cy, scale } = getCenterAndScale();
			for (let i = 0; i < grains.length; i++) {
				const g = grains[i];
				if (!g) continue;
				const [tx, ty, tz] = computeTarget(form, i, grains.length, cx, cy, scale);
				g.tx = tx;
				g.ty = ty;
				g.tz = tz;
				const sc = g.baseScale * (0.58 + tz * 0.72);
				g.particle.scaleX = sc;
				g.particle.scaleY = sc;
				g.particle.alpha = 0.28 + tz * 0.64;
			}
		};

		const onPointerMove = (ev: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			pointerX = ev.clientX - rect.left;
			pointerY = ev.clientY - rect.top;
		};

		const onPointerLeave = () => {
			pointerX = -9999;
			pointerY = -9999;
		};

		canvas.addEventListener('pointermove', onPointerMove);
		canvas.addEventListener('pointerleave', onPointerLeave);

		const initPixi = async () => {
			const parent = canvas.parentElement;
			width = Math.max(280, Math.round(parent?.clientWidth ?? window.innerWidth));
			height = Math.max(280, Math.round(parent?.clientHeight ?? window.innerHeight));

			const instance = new Application();
			try {
				await instance.init({
					canvas,
					width,
					height,
					preference: 'webgl',
					antialias: false,
					resolution: Math.min(window.devicePixelRatio || 1, 2),
					autoDensity: true,
					backgroundColor: 0xf3ede3,
					autoStart: false
				});
			} catch {
				webglUnavailable = true;
				return;
			}

			if (destroyed) {
				instance.destroy(false, { children: true, texture: true });
				return;
			}

			app = instance;
			app.ticker.stop();

			const texGfx = new Graphics();
			texGfx.circle(10, 10, 9.2);
			texGfx.fill({ color: 0xffffff, alpha: 0.22 });
			texGfx.circle(10, 10, 6.2);
			texGfx.fill({ color: 0xffffff, alpha: 0.65 });
			texGfx.circle(10, 10, 3.8);
			texGfx.fill({ color: 0xffffff, alpha: 1 });
			grainTex = app.renderer.generateTexture(texGfx);
			texGfx.destroy();

			const backdropGfx = new Graphics();
			const particleLayer = new ParticleContainer({
				dynamicProperties: {
					position: true,
					scale: true,
					color: true,
					rotation: false,
					uvs: false
				}
			});

			app.stage.addChild(backdropGfx);
			app.stage.addChild(particleLayer);

			const drawArchitecturalBackdrop = () => {
				backdropGfx.clear();
				const { cx, cy, scale } = getCenterAndScale();

				// Delicate museum drafting arcs & Vitruvian axis hairlines
				backdropGfx.setStrokeStyle({ width: 1, color: 0x261f19, alpha: 0.07 });
				backdropGfx.circle(cx, cy, scale * 1.04);
				backdropGfx.circle(cx, cy, scale * 0.68);
				backdropGfx.moveTo(cx - scale * 1.18, cy);
				backdropGfx.lineTo(cx + scale * 1.18, cy);
				backdropGfx.moveTo(cx, cy - scale * 1.12);
				backdropGfx.lineTo(cx, cy + scale * 1.12);
				backdropGfx.stroke();

				// Subtle warm bronze degree ticks around outer compass
				backdropGfx.setStrokeStyle({ width: 1, color: 0x8e4c2a, alpha: 0.22 });
				for (let k = 0; k < 24; k++) {
					const a = (k / 24) * Math.PI * 2;
					const r0 = scale * 1.04;
					const r1 = scale * (k % 6 === 0 ? 1.09 : 1.065);
					backdropGfx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
					backdropGfx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
				}
				backdropGfx.stroke();
			};
			drawArchitecturalBackdrop();

			const { cx, cy, scale } = getCenterAndScale();

			for (let i = 0; i < PARTICLE_COUNT; i++) {
				const [tx, ty, tz] = computeTarget(currentForm, i, PARTICLE_COUNT, cx, cy, scale);
				const baseScale = 0.14 + hash11(i * 3.7) * 0.22;
				const sc = baseScale * (0.58 + tz * 0.72);
				const tint = palette[i % palette.length] ?? 0x1e1915;

				const jitter = reducedMotion ? 0 : (hash11(i * 5.1) - 0.5) * 18;
				const startX = tx + jitter;
				const startY = ty + (reducedMotion ? 0 : (hash11(i * 7.3) - 0.5) * 18);

				const particle = new Particle({
					texture: grainTex,
					x: startX,
					y: startY,
					scaleX: sc,
					scaleY: sc,
					anchorX: 0.5,
					anchorY: 0.5,
					tint,
					alpha: 0.28 + tz * 0.64
				});

				particleLayer.addParticle(particle);
				grains.push({
					particle,
					x: startX,
					y: startY,
					vx: 0,
					vy: 0,
					tx,
					ty,
					tz,
					baseScale,
					phase: hash11(i * 9.7) * Math.PI * 2
				});
			}

			ro = new ResizeObserver(() => {
				if (!app || destroyed) return;
				const p = canvas.parentElement;
				width = Math.max(280, Math.round(p?.clientWidth ?? window.innerWidth));
				height = Math.max(280, Math.round(p?.clientHeight ?? window.innerHeight));
				app.renderer.resize(width, height);
				drawArchitecturalBackdrop();
				updateTargets(currentForm);
				if (reducedMotion) {
					for (const g of grains) {
						g.x = g.tx;
						g.y = g.ty;
						g.particle.x = g.x;
						g.particle.y = g.y;
					}
					app.render();
				}
			});
			if (canvas.parentElement) ro.observe(canvas.parentElement);

			let lastTs = performance.now();

			const step = (now: number) => {
				if (destroyed || !app) return;
				const dt = Math.min(0.04, (now - lastTs) / 1000);
				lastTs = now;

				if (playing) {
					simTime += dt;
					const repRadius = 108 * currentField;
					const repSq = repRadius * repRadius;
					const hasPointer = pointerX > -1000;

					for (let i = 0; i < grains.length; i++) {
						const g = grains[i];
						if (!g) continue;

						// Subtle organic curl-like harmonic drift
						const driftX = Math.sin(simTime * 0.9 + g.phase + g.ty * 0.012) * 1.9;
						const driftY = Math.cos(simTime * 0.78 + g.phase + g.tx * 0.012) * 1.9;

						const dx = g.tx + driftX - g.x;
						const dy = g.ty + driftY - g.y;
						g.vx = (g.vx + dx * 0.075) * 0.85;
						g.vy = (g.vy + dy * 0.075) * 0.85;

						if (hasPointer) {
							const mx = g.x - pointerX;
							const my = g.y - pointerY;
							const d2 = mx * mx + my * my;
							if (d2 < repSq && d2 > 1) {
								const dist = Math.sqrt(d2);
								const force = (1 - dist / repRadius) * 5.8 * currentField;
								g.vx += (mx / dist) * force;
								g.vy += (my / dist) * force;
							}
						}

						g.x += g.vx;
						g.y += g.vy;
						g.particle.x = g.x;
						g.particle.y = g.y;
					}
				}

				app.render();
				rafId = window.requestAnimationFrame(step);
			};

			if (reducedMotion) {
				app.render();
				isPlaying = false;
			} else {
				rafId = window.requestAnimationFrame(step);
			}

			engine = {
				setForm: (id) => {
					currentForm = id;
					updateTargets(id);
					if (reducedMotion && app) {
						for (const g of grains) {
							g.x = g.tx;
							g.y = g.ty;
							g.particle.x = g.x;
							g.particle.y = g.y;
						}
						app.render();
					}
				},
				setFieldStrength: (val) => {
					currentField = val;
				},
				togglePlay: () => {
					if (reducedMotion) return;
					playing = !playing;
					isPlaying = playing;
				},
				disperse: () => {
					if (reducedMotion) return;
					const { cx: curX, cy: curY } = getCenterAndScale();
					for (let i = 0; i < grains.length; i++) {
						const g = grains[i];
						if (!g) continue;
						const dx = g.x - curX;
						const dy = g.y - curY;
						const len = Math.hypot(dx, dy) || 1;
						const kick = 14 + hash11(i * 11.3 + simTime) * 24;
						g.vx += (dx / len) * kick;
						g.vy += (dy / len) * kick;
					}
				}
			};
		};

		void initPixi();

		return () => {
			destroyed = true;
			canvas.removeEventListener('pointermove', onPointerMove);
			canvas.removeEventListener('pointerleave', onPointerLeave);
			window.cancelAnimationFrame(rafId);
			ro?.disconnect();
			engine = null;
			if (grainTex) {
				grainTex.destroy(true);
				grainTex = null;
			}
			if (app) {
				app.ticker.stop();
				const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
				app.destroy(false, { children: true, texture: true });
				gl?.getExtension('WEBGL_lose_context')?.loseContext();
				app = null;
			}
		};
	};

	function chooseForm(id: FormId) {
		activeForm = id;
		engine?.setForm(id);
	}

	function handleField(ev: Event) {
		const val = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(val)) {
			fieldStrength = val;
			engine?.setFieldStrength(val);
		}
	}
</script>

<main class="gallery-room">
	<div class="sculpture-stage">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Fondazione Bellini sculpture plate">
				<p class="mono">FONDAZIONE BELLINI — GALLERY ARCHIVE PLATE</p>
			</div>
		{:else}
			<canvas class="sculpture-canvas" {@attach attachPixiCanvas}></canvas>
		{/if}
	</div>

	<!-- Editorial Wall Title (No boxed pill — directly set on museum alabaster) -->
	<header class="wall-title">
		<p class="kicker mono">FONDAZIONE BELLINI · MILANO</p>
		<h1 class="display-title">{activeMeta.title}</h1>
		<p class="accession mono">{activeMeta.accession}</p>
	</header>

	<!-- Museum Wall Plaque (Left-anchored editorial card on desktop, compact tray on mobile) -->
	<aside class="wall-plaque" aria-label="Sculpture Archive Controls">
		<p class="curatorial-note">{activeMeta.subtitle}</p>

		<div class="study-grid" role="tablist" aria-label="Architectural studies">
			{#each FORMS as f (f.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeForm === f.id}
					class={['study-btn mono', { 'is-active': activeForm === f.id }]}
					onclick={() => chooseForm(f.id)}
				>
					<span class="numeral">{f.numeral}</span>
					<span>{f.label}</span>
				</button>
			{/each}
		</div>

		<div class="plaque-divider" aria-hidden="true"></div>

		<label class="field-control">
			<span class="field-meta mono">
				<span>MAGNETIC FIELD</span>
				<span class="bronze">{fieldStrength.toFixed(1)}×</span>
			</span>
			<input
				type="range"
				min="0.4"
				max="2.2"
				step="0.1"
				value={fieldStrength}
				oninput={handleField}
				class="bronze-slider"
			/>
		</label>

		<div class="action-pair">
			<button type="button" class="study-btn primary mono" onclick={() => engine?.disperse()}>
				DISPERSE
			</button>
			<button type="button" class="study-btn mono" onclick={() => engine?.togglePlay()}>
				{isPlaying ? 'STILL' : 'DRIFT'}
			</button>
		</div>
	</aside>

	<footer class="gallery-colophon mono" aria-hidden="true">
		<span>4,500 MINERAL GRAINS</span>
		<span class="sep">·</span>
		<span>SALA IV · PERMANENTE</span>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.942 0.016 78);
		color: oklch(0.19 0.016 52);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.gallery-room {
		--alabaster: oklch(0.942 0.016 78);
		--plaque: oklch(0.962 0.012 78 / 0.86);
		--ink: oklch(0.19 0.016 52);
		--bronze: oklch(0.49 0.115 44);
		--muted: oklch(0.45 0.018 58);
		--hairline: oklch(0.19 0.016 52 / 0.16);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--alabaster);
		color: var(--ink);
		overflow: hidden;
	}

	.gallery-room *,
	.gallery-room *::before,
	.gallery-room *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.bronze {
		color: var(--bronze);
	}

	.sculpture-stage {
		position: absolute;
		inset: 0;
	}

	.sculpture-canvas {
		display: block;
		width: 100%;
		height: 100%;
		cursor: crosshair;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		padding: 2rem;
	}

	.wall-title {
		position: absolute;
		top: 1.15rem;
		left: 1rem;
		right: 1rem;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.kicker {
		margin: 0;
		font-size: 0.64rem;
		letter-spacing: 0.18em;
		color: var(--bronze);
		font-weight: 700;
	}

	.display-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.6rem, 4.4vw, 2.75rem);
		line-height: 1.04;
		letter-spacing: -0.02em;
		color: var(--ink);
	}

	.accession {
		margin: 0;
		font-size: 0.65rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.wall-plaque {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.85rem;
		background: var(--plaque);
		border: 1px solid var(--hairline);
		backdrop-filter: blur(12px);
		padding: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.curatorial-note {
		margin: 0;
		font-size: 0.78rem;
		line-height: 1.45;
		color: var(--muted);
	}

	.study-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.study-btn {
		min-height: 44px;
		padding: 0.45rem 0.65rem;
		border: 1px solid var(--hairline);
		background: oklch(0.975 0.01 80 / 0.85);
		color: var(--ink);
		font-size: 0.66rem;
		font-weight: 600;
		letter-spacing: 0.09em;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		cursor: pointer;
	}

	.numeral {
		color: var(--bronze);
		font-weight: 700;
	}

	.study-btn.is-active,
	.study-btn.primary {
		background: var(--ink);
		color: var(--alabaster);
		border-color: var(--ink);
	}

	.study-btn.is-active .numeral {
		color: oklch(0.76 0.11 58);
	}

	.plaque-divider {
		height: 1px;
		background: var(--hairline);
	}

	.field-control {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.field-meta {
		display: flex;
		justify-content: space-between;
		font-size: 0.62rem;
		letter-spacing: 0.11em;
		color: var(--muted);
		font-weight: 700;
	}

	.bronze-slider {
		width: 100%;
		accent-color: var(--bronze);
		cursor: pointer;
		min-height: 28px;
	}

	.action-pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.35rem;
	}

	.gallery-colophon {
		display: none;
		position: absolute;
		right: 2.25rem;
		bottom: 2rem;
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--muted);
		pointer-events: none;
		gap: 0.5rem;
	}

	.sep {
		color: var(--bronze);
	}

	@media (hover: hover) and (pointer: fine) {
		.study-btn:not(.is-active):not(.primary):hover {
			border-color: var(--bronze);
			background: oklch(0.91 0.018 76);
		}
	}

	@media (min-width: 900px) {
		.wall-title {
			top: 2.25rem;
			left: 2.5rem;
			right: auto;
			max-width: 340px;
		}

		.wall-plaque {
			left: 2.5rem;
			right: auto;
			bottom: 2.25rem;
			width: 288px;
			padding: 1.1rem;
			gap: 0.85rem;
		}

		.gallery-colophon {
			display: inline-flex;
			align-items: center;
		}
	}
</style>
