<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import Matter from 'matter-js';

	type GravityMode = 'earth' | 'zero' | 'wind' | 'invert';
	type SpecimenKind = 'capsule' | 'drupe' | 'tag';

	interface SpecimenMeta {
		kind: SpecimenKind;
		code: string;
		fill: string;
		stroke: string;
		radius?: number;
		w?: number;
		h?: number;
	}

	const GRAVITY_PRESETS: readonly { id: GravityMode; label: string; x: number; y: number }[] = [
		{ id: 'earth', label: '1.0G DOWN', x: 0, y: 1.0 },
		{ id: 'zero', label: 'ZERO-G', x: 0, y: 0.0 },
		{ id: 'wind', label: 'WIND +X', x: 0.65, y: 0.35 },
		{ id: 'invert', label: 'INVERT', x: 0, y: -0.85 }
	];

	const CODES = ['AC-01', 'GK-04', 'SL-09', 'FR-12', 'BR-17', 'MD-22', 'VN-28', 'CP-31'];

	let gravityMode = $state<GravityMode>('earth');
	let restitution = $state(0.58);
	let bodyCount = $state(0);
	let kineticEnergy = $state(0);
	let collisionCount = $state(0);
	let reducedMotion = $state(false);

	interface VaultEngine {
		setGravity: (mode: GravityMode) => void;
		setRestitution: (val: number) => void;
		dropSpecimen: () => void;
		agitate: () => void;
		resetChamber: () => void;
	}

	let vault: VaultEngine | null = null;

	const attachChamber: Attachment<HTMLCanvasElement> = (canvas) => {
		const ctx2d = canvas.getContext('2d');
		if (!ctx2d) return;

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const engine = Matter.Engine.create({
			gravity: { x: 0, y: 1, scale: 0.001 }
		});
		const world = engine.world;
		let metaMap: Record<number, SpecimenMeta> = {};

		let width = 640;
		let height = 480;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		let currentRestitution = 0.58;
		let walls: Matter.Body[] = [];
		let specimenBodies: Matter.Body[] = [];
		let rafId = 0;
		let frameIdx = 0;
		let destroyed = false;

		const buildWalls = () => {
			if (walls.length > 0) {
				Matter.Composite.remove(world, walls);
			}
			const t = 48;
			walls = [
				Matter.Bodies.rectangle(width / 2, height + t / 2, width + t * 2, t, { isStatic: true, restitution: 0.5 }),
				Matter.Bodies.rectangle(width / 2, -t / 2, width + t * 2, t, { isStatic: true, restitution: 0.5 }),
				Matter.Bodies.rectangle(-t / 2, height / 2, t, height + t * 2, { isStatic: true, restitution: 0.5 }),
				Matter.Bodies.rectangle(width + t / 2, height / 2, t, height + t * 2, { isStatic: true, restitution: 0.5 })
			];
			Matter.Composite.add(world, walls);
		};

		const createSpecimen = (x: number, y: number, idx: number): Matter.Body => {
			const kindIdx = idx % 3;
			const code = CODES[idx % CODES.length] ?? 'AC-01';

			if (kindIdx === 0) {
				const r = Math.min(width, height) < 420 ? 22 : 28;
				const body = Matter.Bodies.polygon(x, y, 6, r, {
					restitution: currentRestitution,
					friction: 0.25,
					frictionAir: 0.012
				});
				metaMap[body.id] = {
					kind: 'capsule',
					code,
					fill: '#b55f3c',
					stroke: '#2c3d32',
					radius: r
				};
				return body;
			}
			if (kindIdx === 1) {
				const r = Math.min(width, height) < 420 ? 20 : 25;
				const body = Matter.Bodies.circle(x, y, r, {
					restitution: currentRestitution,
					friction: 0.2,
					frictionAir: 0.014
				});
				metaMap[body.id] = {
					kind: 'drupe',
					code,
					fill: '#47684f',
					stroke: '#1f2e24',
					radius: r
				};
				return body;
			}
			const w = Math.min(width, height) < 420 ? 54 : 68;
			const h = Math.min(width, height) < 420 ? 28 : 34;
			const body = Matter.Bodies.rectangle(x, y, w, h, {
				restitution: currentRestitution,
				friction: 0.3,
				frictionAir: 0.012,
				chamfer: { radius: 6 }
			});
			metaMap[body.id] = {
				kind: 'tag',
				code,
				fill: '#c8a656',
				stroke: '#2c3d32',
				w,
				h
			};
			return body;
		};

		const seedInitialBodies = () => {
			if (specimenBodies.length > 0) {
				Matter.Composite.remove(world, specimenBodies);
				specimenBodies = [];
				metaMap = {};
			}
			const count = width < 440 ? 12 : 16;
			for (let i = 0; i < count; i++) {
				const cols = 4;
				const col = i % cols;
				const row = Math.floor(i / cols);
				const x = width * 0.2 + (col / (cols - 1)) * (width * 0.6) + ((i % 2) * 14 - 7);
				const y = 64 + row * 68;
				const body = createSpecimen(x, y, i);
				Matter.Body.setAngularVelocity(body, ((i % 5) - 2) * 0.03);
				specimenBodies.push(body);
			}
			Matter.Composite.add(world, specimenBodies);
			bodyCount = specimenBodies.length;
		};

		const resize = () => {
			const rect = canvas.parentElement?.getBoundingClientRect();
			width = Math.max(260, Math.round(rect?.width ?? 640));
			height = Math.max(280, Math.round(rect?.height ?? 460));
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			buildWalls();
		};

		resize();
		seedInitialBodies();

		const mouse = Matter.Mouse.create(canvas);
		mouse.pixelRatio = 1;
		const mouseConstraint = Matter.MouseConstraint.create(engine, {
			mouse,
			constraint: {
				stiffness: 0.18,
				render: { visible: false }
			}
		});
		Matter.Composite.add(world, mouseConstraint);

		let allowCollisionState = false;
		const onCollision = () => {
			if (allowCollisionState) {
				collisionCount += 1;
			}
		};
		Matter.Events.on(engine, 'collisionStart', onCollision);

		const drawFrame = () => {
			ctx2d.save();
			ctx2d.scale(dpr, dpr);

			// Parchment ground
			ctx2d.fillStyle = '#eee8d8';
			ctx2d.fillRect(0, 0, width, height);

			// Subtle botanical grid lines
			ctx2d.strokeStyle = 'rgba(44, 61, 50, 0.08)';
			ctx2d.lineWidth = 1;
			const step = 36;
			for (let x = step; x < width; x += step) {
				ctx2d.beginPath();
				ctx2d.moveTo(x, 0);
				ctx2d.lineTo(x, height);
				ctx2d.stroke();
			}
			for (let y = step; y < height; y += step) {
				ctx2d.beginPath();
				ctx2d.moveTo(0, y);
				ctx2d.lineTo(width, y);
				ctx2d.stroke();
			}

			// Calibration crosshairs
			ctx2d.strokeStyle = 'rgba(44, 61, 50, 0.18)';
			ctx2d.setLineDash([4, 5]);
			ctx2d.beginPath();
			ctx2d.moveTo(width / 2, 16);
			ctx2d.lineTo(width / 2, height - 16);
			ctx2d.moveTo(16, height / 2);
			ctx2d.lineTo(width - 16, height / 2);
			ctx2d.stroke();
			ctx2d.setLineDash([]);

			// Render every rigid body with bespoke botanical illustration styling
			for (const body of specimenBodies) {
				const meta = metaMap[body.id];
				if (!meta) continue;

				ctx2d.save();
				ctx2d.translate(body.position.x, body.position.y);
				ctx2d.rotate(body.angle);

				if (meta.kind === 'drupe') {
					const r = meta.radius ?? 24;
					ctx2d.beginPath();
					ctx2d.arc(0, 0, r, 0, Math.PI * 2);
					ctx2d.fillStyle = meta.fill;
					ctx2d.fill();
					ctx2d.lineWidth = 1.8;
					ctx2d.strokeStyle = meta.stroke;
					ctx2d.stroke();

					// Inner botanical concentric ring
					ctx2d.beginPath();
					ctx2d.arc(0, 0, r * 0.64, 0, Math.PI * 2);
					ctx2d.strokeStyle = 'rgba(238, 232, 216, 0.45)';
					ctx2d.lineWidth = 1;
					ctx2d.stroke();
				} else if (meta.kind === 'capsule') {
					const r = meta.radius ?? 26;
					ctx2d.beginPath();
					for (let i = 0; i < 6; i++) {
						const a = (i * Math.PI) / 3;
						const px = Math.cos(a) * r;
						const py = Math.sin(a) * r;
						if (i === 0) ctx2d.moveTo(px, py);
						else ctx2d.lineTo(px, py);
					}
					ctx2d.closePath();
					ctx2d.fillStyle = meta.fill;
					ctx2d.fill();
					ctx2d.lineWidth = 1.8;
					ctx2d.strokeStyle = meta.stroke;
					ctx2d.stroke();

					// Seed rib lines
					ctx2d.beginPath();
					ctx2d.moveTo(-r * 0.55, 0);
					ctx2d.lineTo(r * 0.55, 0);
					ctx2d.strokeStyle = 'rgba(238, 232, 216, 0.5)';
					ctx2d.lineWidth = 1.1;
					ctx2d.stroke();
				} else {
					const w = meta.w ?? 64;
					const h = meta.h ?? 32;
					const cr = 5;
					ctx2d.beginPath();
					ctx2d.roundRect(-w / 2, -h / 2, w, h, cr);
					ctx2d.fillStyle = meta.fill;
					ctx2d.fill();
					ctx2d.lineWidth = 1.6;
					ctx2d.strokeStyle = meta.stroke;
					ctx2d.stroke();

					// Eyelet hole
					ctx2d.beginPath();
					ctx2d.arc(-w / 2 + 10, 0, 3, 0, Math.PI * 2);
					ctx2d.fillStyle = '#eee8d8';
					ctx2d.fill();
				}

				// Specimen archival label
				ctx2d.fillStyle = meta.kind === 'tag' ? '#1f2e24' : '#f4efe2';
				ctx2d.font = '700 10px "JetBrains Mono", ui-monospace, monospace';
				ctx2d.textAlign = 'center';
				ctx2d.textBaseline = 'middle';
				ctx2d.fillText(meta.code, meta.kind === 'tag' ? 4 : 0, 0.5);

				ctx2d.restore();
			}

			// Draw spring line if user is actively dragging a body
			if (mouseConstraint.body) {
				const bPos = mouseConstraint.body.position;
				const mPos = mouseConstraint.mouse.position;
				ctx2d.beginPath();
				ctx2d.moveTo(bPos.x, bPos.y);
				ctx2d.lineTo(mPos.x, mPos.y);
				ctx2d.strokeStyle = '#b55f3c';
				ctx2d.lineWidth = 2;
				ctx2d.setLineDash([4, 4]);
				ctx2d.stroke();
				ctx2d.setLineDash([]);
			}

			ctx2d.restore();
		};

		const stepLoop = () => {
			if (destroyed) return;
			Matter.Engine.update(engine, 1000 / 60);
			drawFrame();
			frameIdx += 1;
			if (frameIdx % 6 === 0) {
				let ke = 0;
				for (const b of specimenBodies) {
					const v2 = b.velocity.x * b.velocity.x + b.velocity.y * b.velocity.y;
					ke += 0.5 * b.mass * v2;
				}
				kineticEnergy = Math.round(ke * 10) / 10;
			}
			rafId = window.requestAnimationFrame(stepLoop);
		};

		if (reducedMotion) {
			for (let i = 0; i < 90; i++) {
				Matter.Engine.update(engine, 1000 / 60);
			}
			drawFrame();
			allowCollisionState = true;
		} else {
			allowCollisionState = true;
			rafId = window.requestAnimationFrame(stepLoop);
		}

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) drawFrame();
		});
		if (canvas.parentElement) {
			ro.observe(canvas.parentElement);
		}

		vault = {
			setGravity: (mode) => {
				const preset = GRAVITY_PRESETS.find((g) => g.id === mode) ?? GRAVITY_PRESETS[0];
				engine.gravity.x = preset.x;
				engine.gravity.y = preset.y;
				if (mode === 'zero') {
					for (const b of specimenBodies) {
						Matter.Body.applyForce(b, b.position, {
							x: (Math.random() - 0.5) * 0.015,
							y: (Math.random() - 0.5) * 0.015
						});
					}
				}
			},
			setRestitution: (val) => {
				currentRestitution = val;
				for (const b of specimenBodies) {
					b.restitution = val;
				}
			},
			dropSpecimen: () => {
				if (specimenBodies.length >= 26) {
					const oldest = specimenBodies.shift();
					if (oldest) {
						Matter.Composite.remove(world, oldest);
						delete metaMap[oldest.id];
					}
				}
				const x = width * (0.25 + Math.random() * 0.5);
				const body = createSpecimen(x, 42, specimenBodies.length + collisionCount);
				specimenBodies.push(body);
				Matter.Composite.add(world, body);
				bodyCount = specimenBodies.length;
				if (reducedMotion) drawFrame();
			},
			agitate: () => {
				for (const b of specimenBodies) {
					Matter.Body.applyForce(b, b.position, {
						x: (Math.random() - 0.5) * 0.06,
						y: -0.055 - Math.random() * 0.035
					});
				}
			},
			resetChamber: () => {
				collisionCount = 0;
				seedInitialBodies();
				if (reducedMotion) drawFrame();
			}
		};

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			if (reducedMotion) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
				drawFrame();
			} else if (!rafId) {
				rafId = window.requestAnimationFrame(stepLoop);
			}
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			destroyed = true;
			mq.removeEventListener('change', onMotionChange);
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			vault = null;
			Matter.Events.off(engine, 'collisionStart', onCollision);
			Matter.Composite.clear(world, false);
			Matter.Engine.clear(engine);
		};
	};

	function selectGravity(mode: GravityMode) {
		gravityMode = mode;
		vault?.setGravity(mode);
	}

	function handleRestitution(ev: Event) {
		const input = ev.currentTarget as HTMLInputElement;
		const val = Number.parseFloat(input.value);
		if (!Number.isNaN(val)) {
			restitution = val;
			vault?.setRestitution(val);
		}
	}
</script>

<main class="herbarium">
	<header class="vault-header">
		<div class="vault-brand">
			<span class="leaf-mark" aria-hidden="true"></span>
			<span class="brand-name">HERBARIUM SOLIS</span>
			<span class="brand-sub mono">PLATE IV · BOTANICAL SEED VITRINE</span>
		</div>
		<div class="vault-status mono">
			<span>SPECIMENS {bodyCount}</span>
			<span class="sep">·</span>
			<span class="ochre">IMPACTS {collisionCount}</span>
			<span class="sep">·</span>
			<span class="terra">KE {kineticEnergy.toFixed(1)} J</span>
		</div>
	</header>

	<section class="vitrine-canvas" aria-label="Botanical Seed Vitrine">
		<div class="canvas-frame">
			<canvas class="physics-canvas" {@attach attachChamber}></canvas>
		</div>
	</section>

	<footer class="specimen-drawer" aria-label="Vitrine Field Controls">
		<div class="drawer-group">
			<span class="drawer-label mono">GRAVITY</span>
			<div class="grav-strip">
				{#each GRAVITY_PRESETS as preset (preset.id)}
					<button
						type="button"
						class={['grav-btn mono', { 'is-active': gravityMode === preset.id }]}
						onclick={() => selectGravity(preset.id)}
					>
						{preset.label}
					</button>
				{/each}
			</div>
		</div>

		<label class="drawer-slider mono">
			<span>ELASTICITY {Math.round(restitution * 100)}%</span>
			<input
				type="range"
				min="0.15"
				max="0.95"
				step="0.05"
				value={restitution}
				oninput={handleRestitution}
				class="botanical-slider"
				aria-label="Specimen elasticity"
			/>
		</label>

		<div class="drawer-actions">
			<button type="button" class="vault-btn primary mono" onclick={() => vault?.dropSpecimen()}>
				+ SEED
			</button>
			<button type="button" class="vault-btn mono" onclick={() => vault?.agitate()}>
				AGITATE
			</button>
			<button type="button" class="vault-btn mono" onclick={() => vault?.resetChamber()}>
				RESET
			</button>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.19 0.028 152);
		color: oklch(0.94 0.016 95);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.herbarium {
		--forest: oklch(0.19 0.028 152);
		--forest-elev: oklch(0.235 0.03 152);
		--forest-deep: oklch(0.155 0.024 152);
		--parchment: oklch(0.94 0.016 95);
		--terra: oklch(0.64 0.14 42);
		--ochre: oklch(0.78 0.115 86);
		--moss-bright: oklch(0.74 0.09 148);
		--muted: oklch(0.72 0.025 140);
		--line: oklch(0.94 0.016 95 / 0.16);
		--line-strong: oklch(0.94 0.016 95 / 0.3);

		min-height: 100dvh;
		width: 100%;
		background: var(--forest);
		color: var(--parchment);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.herbarium *,
	.herbarium *::before,
	.herbarium *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.terra {
		color: var(--terra);
	}

	.vault-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem;
		padding: 0.85rem 1rem;
		background: var(--forest-deep);
		border-bottom: 1px solid var(--line);
	}

	.vault-brand {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.76rem;
		letter-spacing: 0.1em;
		font-weight: 700;
	}

	.leaf-mark {
		width: 0.65rem;
		height: 0.65rem;
		border-radius: 0 65% 0 65%;
		background: var(--ochre);
		flex-shrink: 0;
	}

	.sep {
		color: var(--muted);
	}

	.brand-sub {
		color: var(--muted);
		font-weight: 500;
	}

	.vault-status {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.72rem;
	}

	.ochre {
		color: var(--ochre);
	}

	.vitrine-canvas {
		flex: 1;
		display: flex;
		padding: 1rem;
		min-height: 400px;
	}

	.canvas-frame {
		flex: 1;
		width: 100%;
		min-height: 360px;
		border: 2px solid var(--ochre);
		background: var(--parchment);
		overflow: hidden;
		position: relative;
		touch-action: none;
	}

	.physics-canvas {
		display: block;
		width: 100%;
		height: 100%;
		cursor: grab;
	}

	.physics-canvas:active {
		cursor: grabbing;
	}

	.specimen-drawer {
		background: var(--forest-deep);
		border-top: 1px solid var(--line);
		padding: 0.9rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.drawer-group {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.drawer-label {
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		color: var(--muted);
		font-weight: 700;
	}

	.grav-strip {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.grav-btn,
	.vault-btn {
		min-height: 44px;
		padding: 0.45rem 0.65rem;
		border: 1px solid var(--line-strong);
		background: var(--forest-elev);
		color: var(--parchment);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.grav-btn.is-active,
	.vault-btn.primary {
		background: var(--ochre);
		color: oklch(0.16 0.02 152);
		border-color: var(--ochre);
	}

	.drawer-slider {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.botanical-slider {
		flex: 1;
		accent-color: var(--ochre);
		cursor: pointer;
	}

	.drawer-actions {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.35rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.grav-btn:not(.is-active):hover,
		.vault-btn:not(.primary):hover {
			border-color: var(--ochre);
			background: oklch(0.28 0.032 152);
		}
	}

	@media (min-width: 900px) {
		.herbarium {
			height: 100dvh;
			max-height: 100dvh;
		}

		.vault-header {
			padding: 0.9rem 2.25rem;
		}

		.vitrine-canvas {
			padding: 1.5rem 2.25rem;
			min-height: 0;
		}

		.canvas-frame {
			min-height: 0;
		}

		.specimen-drawer {
			padding: 0.95rem 2.25rem;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 1.75rem;
		}

		.drawer-group {
			flex-direction: row;
			align-items: center;
			gap: 0.75rem;
		}

		.grav-strip {
			display: inline-flex;
		}

		.drawer-slider {
			width: 240px;
		}

		.drawer-actions {
			display: inline-flex;
		}
	}
</style>
