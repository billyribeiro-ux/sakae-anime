<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import Matter from 'matter-js';

	type BreezeMode = 'still' | 'gallery' | 'gust';

	interface VaneMeta {
		shape: 'disc' | 'crescent' | 'bar' | 'diamond';
		fill: string;
		radius?: number;
		w?: number;
		h?: number;
	}

	let breezeMode = $state<BreezeMode>('gallery');
	let damping = $state(0.018);
	let swayEnergy = $state(0);
	let reducedMotion = $state(false);

	interface MobileEngine {
		setBreeze: (m: BreezeMode) => void;
		setDamping: (d: number) => void;
		impulse: () => void;
		reset: () => void;
	}

	let mobile: MobileEngine | null = null;

	const attachMobileCanvas: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const ctx2d = canvas.getContext('2d');
		if (!ctx2d) return;

		const engine = Matter.Engine.create({
			gravity: { x: 0, y: 0.95, scale: 0.001 }
		});
		const world = engine.world;

		let width = 1000;
		let height = 700;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);

		const vaneMeta = new Map<number, VaneMeta>();
		let dynamicBodies: Matter.Body[] = [];
		let rodConstraints: Matter.Constraint[] = [];
		let mouseConstraint: Matter.MouseConstraint | null = null;

		const buildSculpture = () => {
			Matter.Composite.clear(world, false);
			vaneMeta.clear();
			dynamicBodies = [];
			rodConstraints = [];

			const isPortrait = width < 700;
			const cx = isPortrait ? width * 0.4 : width * 0.54;
			const topY = isPortrait ? Math.max(114, height * 0.15) : Math.max(48, height * 0.1);
			const unit = isPortrait
				? Math.min(width * 0.00125, height * 0.00095)
				: Math.min(width, height) * 0.00115;

			const beam1W = 300 * unit;
			const beam2W = 210 * unit;
			const beam3W = 160 * unit;

			// Upper primary balance beam
			const beam1 = Matter.Bodies.rectangle(cx, topY + 110 * unit, beam1W, 5, {
				density: 0.002,
				frictionAir: damping,
				collisionFilter: { group: -1 }
			});
			vaneMeta.set(beam1.id, { shape: 'bar', fill: '#1e1b18', w: beam1W, h: 4 });

			// Left vermilion counterweight disc
			const discLeft = Matter.Bodies.circle(cx - beam1W * 0.48, topY + 195 * unit, 44 * unit, {
				density: 0.0042,
				frictionAir: damping
			});
			vaneMeta.set(discLeft.id, { shape: 'disc', fill: '#c84b31', radius: 44 * unit });

			// Secondary mid-level beam suspended from right end of beam1
			const beam2 = Matter.Bodies.rectangle(cx + beam1W * 0.44, topY + 235 * unit, beam2W, 4, {
				density: 0.0018,
				frictionAir: damping,
				collisionFilter: { group: -1 }
			});
			vaneMeta.set(beam2.id, { shape: 'bar', fill: '#1e1b18', w: beam2W, h: 3.5 });

			// Obsidian crescent hanging from left of beam2
			const crescent = Matter.Bodies.circle(cx + beam1W * 0.44 - beam2W * 0.46, topY + 345 * unit, 38 * unit, {
				density: 0.0036,
				frictionAir: damping
			});
			vaneMeta.set(crescent.id, { shape: 'crescent', fill: '#1b1917', radius: 38 * unit });

			// Tertiary lower beam suspended from right of beam2
			const beam3 = Matter.Bodies.rectangle(cx + beam1W * 0.44 + beam2W * 0.44, topY + 340 * unit, beam3W, 4, {
				density: 0.0016,
				frictionAir: damping,
				collisionFilter: { group: -1 }
			});
			vaneMeta.set(beam3.id, { shape: 'bar', fill: '#8e5a31', w: beam3W, h: 3 });

			// Brass diamond & warm ochre disc
			const diamond = Matter.Bodies.circle(
				cx + beam1W * 0.44 + beam2W * 0.44 - beam3W * 0.45,
				topY + 435 * unit,
				26 * unit,
				{ density: 0.0032, frictionAir: damping }
			);
			vaneMeta.set(diamond.id, { shape: 'diamond', fill: '#b88346', radius: 28 * unit });

			const discSmall = Matter.Bodies.circle(
				cx + beam1W * 0.44 + beam2W * 0.44 + beam3W * 0.45,
				topY + 455 * unit,
				22 * unit,
				{ density: 0.003, frictionAir: damping }
			);
			vaneMeta.set(discSmall.id, { shape: 'disc', fill: '#2a2623', radius: 22 * unit });

			dynamicBodies = [beam1, discLeft, beam2, crescent, beam3, diamond, discSmall];

			const cTop = Matter.Constraint.create({
				pointA: { x: cx, y: topY },
				bodyB: beam1,
				pointB: { x: -beam1W * 0.04, y: 0 },
				length: 105 * unit,
				stiffness: 0.96
			});
			const cLeft = Matter.Constraint.create({
				bodyA: beam1,
				pointA: { x: -beam1W * 0.48, y: 0 },
				bodyB: discLeft,
				length: 84 * unit,
				stiffness: 0.94
			});
			const cMid = Matter.Constraint.create({
				bodyA: beam1,
				pointA: { x: beam1W * 0.46, y: 0 },
				bodyB: beam2,
				pointB: { x: -beam2W * 0.02, y: 0 },
				length: 118 * unit,
				stiffness: 0.94
			});
			const cCresc = Matter.Constraint.create({
				bodyA: beam2,
				pointA: { x: -beam2W * 0.46, y: 0 },
				bodyB: crescent,
				length: 102 * unit,
				stiffness: 0.94
			});
			const cLow = Matter.Constraint.create({
				bodyA: beam2,
				pointA: { x: beam2W * 0.46, y: 0 },
				bodyB: beam3,
				pointB: { x: 0, y: 0 },
				length: 98 * unit,
				stiffness: 0.94
			});
			const cDia = Matter.Constraint.create({
				bodyA: beam3,
				pointA: { x: -beam3W * 0.45, y: 0 },
				bodyB: diamond,
				length: 86 * unit,
				stiffness: 0.94
			});
			const cSmall = Matter.Constraint.create({
				bodyA: beam3,
				pointA: { x: beam3W * 0.45, y: 0 },
				bodyB: discSmall,
				length: 104 * unit,
				stiffness: 0.94
			});

			rodConstraints = [cTop, cLeft, cMid, cCresc, cLow, cDia, cSmall];

			const mouse = Matter.Mouse.create(canvas);
			mouse.pixelRatio = dpr;
			mouseConstraint = Matter.MouseConstraint.create(engine, {
				mouse,
				constraint: { stiffness: 0.14, render: { visible: false } }
			});

			Matter.Composite.add(world, [...dynamicBodies, ...rodConstraints, mouseConstraint]);

			// Gentle opening sculptural sway
			Matter.Body.applyForce(discLeft, discLeft.position, { x: 0.045, y: 0 });
			Matter.Body.applyForce(crescent, crescent.position, { x: -0.032, y: 0 });
		};

		const resize = () => {
			const p = canvas.parentElement;
			width = Math.max(280, Math.round(p?.clientWidth ?? window.innerWidth));
			height = Math.max(280, Math.round(p?.clientHeight ?? window.innerHeight));
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			buildSculpture();
		};
		resize();

		let currentBreeze: BreezeMode = 'gallery';
		let simTime = 0;
		let frameIdx = 0;
		let rafId = 0;
		let destroyed = false;

		const draw = () => {
			ctx2d.save();
			ctx2d.scale(dpr, dpr);

			// Warm museum gallery plaster backdrop
			ctx2d.fillStyle = '#f2ece2';
			ctx2d.fillRect(0, 0, width, height);

			// Soft architectural wall shadow behind the sculpture
			const shadowOffset = { x: 26, y: 20 };

			// Draw ceiling brass mount point
			const topAnchor = rodConstraints[0]?.pointA;
			if (topAnchor) {
				ctx2d.beginPath();
				ctx2d.arc(topAnchor.x, topAnchor.y, 4.5, 0, Math.PI * 2);
				ctx2d.fillStyle = '#8e5a31';
				ctx2d.fill();
			}

			// Draw delicate suspension wires
			ctx2d.strokeStyle = 'rgba(34, 29, 25, 0.55)';
			ctx2d.lineWidth = 1.25;
			for (const c of rodConstraints) {
				const pA = c.bodyA
					? Matter.Vector.add(c.bodyA.position, Matter.Vector.rotate(c.pointA, c.bodyA.angle))
					: c.pointA;
				const pB = c.bodyB
					? Matter.Vector.add(c.bodyB.position, Matter.Vector.rotate(c.pointB, c.bodyB.angle))
					: c.pointB;
				ctx2d.beginPath();
				ctx2d.moveTo(pA.x, pA.y);
				ctx2d.lineTo(pB.x, pB.y);
				ctx2d.stroke();
			}

			// Render cast plaster shadows first
			for (const b of dynamicBodies) {
				const meta = vaneMeta.get(b.id);
				if (!meta || meta.shape === 'bar') continue;
				ctx2d.save();
				ctx2d.translate(b.position.x + shadowOffset.x, b.position.y + shadowOffset.y);
				ctx2d.rotate(b.angle);
				ctx2d.fillStyle = 'rgba(42, 34, 26, 0.08)';
				const r = meta.radius ?? 28;
				ctx2d.beginPath();
				ctx2d.arc(0, 0, r * 0.96, 0, Math.PI * 2);
				ctx2d.fill();
				ctx2d.restore();
			}

			// Render solid sculptural vanes & balance rods
			for (const b of dynamicBodies) {
				const meta = vaneMeta.get(b.id);
				if (!meta) continue;
				ctx2d.save();
				ctx2d.translate(b.position.x, b.position.y);
				ctx2d.rotate(b.angle);
				ctx2d.fillStyle = meta.fill;

				if (meta.shape === 'bar') {
					const w = meta.w ?? 200;
					const h = meta.h ?? 3.5;
					ctx2d.fillRect(-w / 2, -h / 2, w, h);
					// Brass pin eyelets at ends
					ctx2d.fillStyle = '#b88346';
					ctx2d.beginPath();
					ctx2d.arc(-w * 0.47, 0, 3, 0, Math.PI * 2);
					ctx2d.arc(w * 0.47, 0, 3, 0, Math.PI * 2);
					ctx2d.fill();
				} else if (meta.shape === 'disc') {
					const r = meta.radius ?? 32;
					ctx2d.beginPath();
					ctx2d.arc(0, 0, r, 0, Math.PI * 2);
					ctx2d.fill();
				} else if (meta.shape === 'crescent') {
					const r = meta.radius ?? 36;
					ctx2d.beginPath();
					ctx2d.arc(0, 0, r, 0.35, Math.PI * 2 - 0.35, false);
					ctx2d.arc(r * 0.36, 0, r * 0.72, Math.PI * 2 - 0.48, 0.48, true);
					ctx2d.closePath();
					ctx2d.fill();
				} else {
					const r = meta.radius ?? 26;
					ctx2d.beginPath();
					ctx2d.moveTo(0, -r * 1.15);
					ctx2d.lineTo(r * 0.82, 0);
					ctx2d.lineTo(0, r * 1.15);
					ctx2d.lineTo(-r * 0.82, 0);
					ctx2d.closePath();
					ctx2d.fill();
				}
				ctx2d.restore();
			}

			ctx2d.restore();
		};

		const step = () => {
			if (destroyed) return;
			simTime += 1 / 60;

			if (currentBreeze !== 'still') {
				const amp = currentBreeze === 'gust' ? 0.0026 : 0.00085;
				const wind = Math.sin(simTime * 0.9) * amp + Math.cos(simTime * 1.7) * amp * 0.4;
				for (const b of dynamicBodies) {
					if (vaneMeta.get(b.id)?.shape !== 'bar') {
						Matter.Body.applyForce(b, b.position, { x: wind, y: 0 });
					}
				}
			}

			Matter.Engine.update(engine, 1000 / 60);
			draw();

			frameIdx += 1;
			if (frameIdx % 10 === 0) {
				let sum = 0;
				for (const b of dynamicBodies) {
					sum += Math.hypot(b.velocity.x, b.velocity.y);
				}
				swayEnergy = Math.round(sum * 10) / 10;
			}
			rafId = window.requestAnimationFrame(step);
		};

		if (reducedMotion) {
			for (let i = 0; i < 60; i++) Matter.Engine.update(engine, 1000 / 60);
			draw();
		} else {
			rafId = window.requestAnimationFrame(step);
		}

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) draw();
		});
		if (canvas.parentElement) ro.observe(canvas.parentElement);

		mobile = {
			setBreeze: (m) => {
				currentBreeze = m;
			},
			setDamping: (d) => {
				for (const b of dynamicBodies) b.frictionAir = d;
			},
			impulse: () => {
				for (const b of dynamicBodies) {
					if (vaneMeta.get(b.id)?.shape !== 'bar') {
						Matter.Body.applyForce(b, b.position, {
							x: (Math.random() - 0.5) * 0.09,
							y: -0.02
						});
					}
				}
			},
			reset: () => {
				buildSculpture();
				if (reducedMotion) draw();
			}
		};

		return () => {
			destroyed = true;
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
			mobile = null;
			Matter.Composite.clear(world, false);
			Matter.Engine.clear(engine);
		};
	};

	function chooseBreeze(m: BreezeMode) {
		breezeMode = m;
		mobile?.setBreeze(m);
	}

	function handleDamping(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			damping = v;
			mobile?.setDamping(v);
		}
	}
</script>

<main class="sculpture-hall">
	<div class="canvas-layer">
		<canvas class="mobile-canvas" {@attach attachMobileCanvas}></canvas>
	</div>

	<header class="wall-caption">
		<p class="kicker mono">ATELIER CALDERON · BILBAO</p>
		<h1 class="sculpture-title">Equilibrio No. IX</h1>
		<p class="meta mono">PAINTED STEEL, BRASS WIRE · SWAY {swayEnergy.toFixed(1)}</p>
	</header>

	<aside class="gallery-plaque" aria-label="Kinetic Sculpture Controls">
		<p class="plaque-copy">
			Drag any suspended vane or adjust gallery air currents to shift the three-tier mobile equilibrium.
		</p>

		<div class="breeze-row" role="tablist" aria-label="Air current intensity">
			{#each (['still', 'gallery', 'gust'] as const) as m (m)}
				<button
					type="button"
					role="tab"
					aria-selected={breezeMode === m}
					class={['plaque-btn mono', { 'is-active': breezeMode === m }]}
					onclick={() => chooseBreeze(m)}
				>
					{m.toUpperCase()}
				</button>
			{/each}
		</div>

		<label class="damp-box mono">
			<span>AIR DRAG {Math.round(damping * 1000)}</span>
			<input
				type="range"
				min="0.005"
				max="0.06"
				step="0.005"
				value={damping}
				oninput={handleDamping}
				class="oxide-slider"
				aria-label="Adjust air drag"
			/>
		</label>

		<div class="pair-row">
			<button type="button" class="plaque-btn primary mono" onclick={() => mobile?.impulse()}>
				GUST IMPULSE
			</button>
			<button type="button" class="plaque-btn mono" onclick={() => mobile?.reset()}>
				RE-BALANCE
			</button>
		</div>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.94 0.015 78);
		color: oklch(0.18 0.012 52);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.sculpture-hall {
		--plaster: oklch(0.94 0.015 78);
		--card: oklch(0.96 0.012 78 / 0.86);
		--ink: oklch(0.18 0.012 52);
		--oxide: oklch(0.54 0.16 32);
		--muted: oklch(0.46 0.016 58);
		--line: oklch(0.18 0.012 52 / 0.16);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--plaster);
		color: var(--ink);
		overflow: hidden;
	}

	.sculpture-hall *,
	.sculpture-hall *::before,
	.sculpture-hall *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.canvas-layer {
		position: absolute;
		inset: 0;
	}

	.mobile-canvas {
		display: block;
		width: 100%;
		height: 100%;
		cursor: grab;
		touch-action: none;
	}

	.wall-caption {
		position: absolute;
		top: 1.15rem;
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
		color: var(--oxide);
		font-weight: 700;
	}

	.sculpture-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.55rem, 4vw, 2.55rem);
		line-height: 1.05;
	}

	.meta {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.gallery-plaque {
		position: absolute;
		left: 0.8rem;
		right: 0.8rem;
		bottom: 0.8rem;
		background: var(--card);
		border: 1px solid var(--line);
		backdrop-filter: blur(12px);
		padding: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.plaque-copy {
		margin: 0;
		font-size: 0.76rem;
		line-height: 1.45;
		color: var(--muted);
	}

	.breeze-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.pair-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.35rem;
	}

	.plaque-btn {
		min-height: 44px;
		padding: 0.42rem 0.55rem;
		border: 1px solid var(--line);
		background: oklch(0.975 0.01 78 / 0.9);
		color: var(--ink);
		font-size: 0.64rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.plaque-btn.is-active,
	.plaque-btn.primary {
		background: var(--ink);
		color: var(--plaster);
		border-color: var(--ink);
	}

	.damp-box {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.oxide-slider {
		flex: 1;
		accent-color: var(--oxide);
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.plaque-btn:not(.is-active):not(.primary):hover {
			border-color: var(--oxide);
			background: oklch(0.9 0.018 76);
		}
	}

	@media (min-width: 900px) {
		.wall-caption {
			top: 2.25rem;
			left: 2.5rem;
		}

		.gallery-plaque {
			left: 2.5rem;
			right: auto;
			bottom: 2.25rem;
			width: 280px;
			padding: 1.1rem;
			gap: 0.8rem;
		}
	}
</style>
