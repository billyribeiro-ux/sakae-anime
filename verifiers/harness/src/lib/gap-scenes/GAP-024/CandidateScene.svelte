<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { Application, Container, Graphics, Sprite, Texture } from 'pixi.js';

	type ChartId = 'armillary' | 'ecliptic' | 'nebula';

	const CHARTS: readonly { id: ChartId; label: string; title: string; epoch: string }[] = [
		{ id: 'armillary', label: 'ARMILLARY', title: 'Celestial Armillary', epoch: 'J2000.0 · 46.2°N' },
		{ id: 'ecliptic', label: 'ECLIPTIC', title: 'Ecliptic Meridian', epoch: 'SOLSTICE · 23.4°' },
		{ id: 'nebula', label: 'NEBULA', title: 'Spiral Nebula M-74', epoch: 'RA 01H 36M · DEC +15°' }
	];

	const STAR_COUNT = 2000;

	let activeChart = $state<ChartId>('armillary');
	let gravity = $state(1.0);
	let isDrifting = $state(true);
	let webglUnavailable = $state(false);
	let reducedMotion = $state(false);

	const chartMeta = $derived(CHARTS.find((c) => c.id === activeChart) ?? CHARTS[0]);

	interface AstroEngine {
		setChart: (id: ChartId) => void;
		setGravity: (v: number) => void;
		toggleDrift: () => void;
	}

	let astro: AstroEngine | null = null;

	function hash11(n: number): number {
		const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
		return s - Math.floor(s);
	}

	function starTarget(chart: ChartId, i: number, count: number, cx: number, cy: number, scale: number): [number, number, number] {
		const t = i / count;
		const h1 = hash11(i * 1.31);
		const h2 = hash11(i * 2.89 + 7.1);

		if (chart === 'armillary') {
			const ring = i % 5;
			const ang = t * Math.PI * 2 * 23 + h1 * 0.15;
			if (ring === 0) {
				const r = (0.88 + (h2 - 0.5) * 0.03) * scale;
				return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 0.85];
			}
			if (ring === 1) {
				const r = (0.64 + (h2 - 0.5) * 0.025) * scale;
				return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.52, 0.95];
			}
			if (ring === 2) {
				const r = (0.64 + (h2 - 0.5) * 0.025) * scale;
				return [cx + Math.cos(ang) * r * 0.52, cy + Math.sin(ang) * r, 0.9];
			}
			const r = (0.22 + h2 * 0.7) * scale;
			return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 0.45 + h1 * 0.45];
		}

		if (chart === 'ecliptic') {
			const ang = t * Math.PI * 2;
			const arm = i % 12;
			if (i % 4 === 0) {
				const rayAng = (arm / 12) * Math.PI * 2 + (h1 - 0.5) * 0.03;
				const r = (0.16 + h2 * 0.8) * scale;
				return [cx + Math.cos(rayAng) * r, cy + Math.sin(rayAng) * r, 0.8];
			}
			const r = (0.45 + 0.36 * Math.cos(ang * 4) + (h1 - 0.5) * 0.05) * scale;
			return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 0.65 + 0.35 * Math.abs(Math.cos(ang * 2))];
		}

		// Two-arm logarithmic spiral nebula
		const armOffset = (i % 2) * Math.PI;
		const rNorm = Math.pow(h1, 0.72);
		const theta = rNorm * Math.PI * 4.4 + armOffset + (h2 - 0.5) * (0.35 + rNorm * 0.55);
		const r = rNorm * scale * 0.95;
		return [cx + Math.cos(theta) * r, cy + Math.sin(theta) * r * 0.84, 1.0 - rNorm * 0.62];
	}

	const attachSky: Attachment<HTMLCanvasElement> = (canvas) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		let app: Application | null = null;
		let starTex: Texture | null = null;
		let ro: ResizeObserver | null = null;
		let rafId = 0;
		let destroyed = false;

		const palette = [0xe8f4ff, 0x8cdbff, 0xf2c97d, 0xb8d4f5, 0x66c2ff];

		interface StarNode {
			sprite: Sprite;
			x: number;
			y: number;
			vx: number;
			vy: number;
			tx: number;
			ty: number;
			base: number;
			phase: number;
		}

		const stars: StarNode[] = [];
		let curChart: ChartId = 'armillary';
		let curGrav = 1.0;
		let drifting = !reducedMotion;
		let ptrX = -9999;
		let ptrY = -9999;
		let width = 1000;
		let height = 700;
		let simTime = 0;

		const getBounds = () => ({
			cx: width * 0.5,
			cy: height * 0.48,
			scale: Math.min(width, height) * 0.4
		});

		const syncTargets = (chart: ChartId) => {
			const { cx, cy, scale } = getBounds();
			for (let i = 0; i < stars.length; i++) {
				const s = stars[i];
				if (!s) continue;
				const [tx, ty, tz] = starTarget(chart, i, stars.length, cx, cy, scale);
				s.tx = tx;
				s.ty = ty;
				const sc = s.base * (0.55 + tz * 0.75);
				s.sprite.scale.set(sc);
				s.sprite.alpha = 0.28 + tz * 0.7;
			}
		};

		const onMove = (ev: PointerEvent) => {
			const r = canvas.getBoundingClientRect();
			ptrX = ev.clientX - r.left;
			ptrY = ev.clientY - r.top;
		};
		const onLeave = () => {
			ptrX = -9999;
			ptrY = -9999;
		};
		canvas.addEventListener('pointermove', onMove);
		canvas.addEventListener('pointerleave', onLeave);

		const boot = async () => {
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
					backgroundColor: 0x090e18,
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
			texGfx.circle(8, 8, 7.5);
			texGfx.fill({ color: 0xffffff, alpha: 0.22 });
			texGfx.circle(8, 8, 4.5);
			texGfx.fill({ color: 0xffffff, alpha: 0.7 });
			texGfx.circle(8, 8, 2.4);
			texGfx.fill({ color: 0xffffff, alpha: 1 });
			starTex = app.renderer.generateTexture(texGfx);
			texGfx.destroy();

			const ringsGfx = new Graphics();
			const starLayer = new Container();
			app.stage.addChild(ringsGfx);
			app.stage.addChild(starLayer);

			const drawCompass = () => {
				ringsGfx.clear();
				const { cx, cy, scale } = getBounds();
				ringsGfx.setStrokeStyle({ width: 1, color: 0x7ac8ff, alpha: 0.14 });
				ringsGfx.circle(cx, cy, scale * 0.92);
				ringsGfx.circle(cx, cy, scale * 0.56);
				ringsGfx.moveTo(cx - scale * 1.05, cy);
				ringsGfx.lineTo(cx + scale * 1.05, cy);
				ringsGfx.moveTo(cx, cy - scale * 1.02);
				ringsGfx.lineTo(cx, cy + scale * 1.02);
				ringsGfx.stroke();
			};
			drawCompass();

			const { cx, cy, scale } = getBounds();
			for (let i = 0; i < STAR_COUNT; i++) {
				const [tx, ty, tz] = starTarget(curChart, i, STAR_COUNT, cx, cy, scale);
				const base = 0.16 + hash11(i * 4.3) * 0.26;
				const sc = base * (0.55 + tz * 0.75);
				const sx = tx + (reducedMotion ? 0 : (hash11(i * 6.1) - 0.5) * 16);
				const sy = ty + (reducedMotion ? 0 : (hash11(i * 8.2) - 0.5) * 16);
				const sprite = new Sprite(starTex);
				sprite.anchor.set(0.5);
				sprite.position.set(sx, sy);
				sprite.scale.set(sc);
				sprite.tint = palette[i % palette.length] ?? 0xe8f4ff;
				sprite.alpha = 0.28 + tz * 0.7;
				starLayer.addChild(sprite);
				stars.push({ sprite, x: sx, y: sy, vx: 0, vy: 0, tx, ty, base, phase: hash11(i * 9.3) * Math.PI * 2 });
			}

			ro = new ResizeObserver(() => {
				if (!app || destroyed) return;
				const p = canvas.parentElement;
				width = Math.max(280, Math.round(p?.clientWidth ?? window.innerWidth));
				height = Math.max(280, Math.round(p?.clientHeight ?? window.innerHeight));
				app.renderer.resize(width, height);
				drawCompass();
				syncTargets(curChart);
				if (reducedMotion) {
					for (const s of stars) {
						s.x = s.tx;
						s.y = s.ty;
						s.sprite.position.set(s.x, s.y);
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
				if (drifting) {
					simTime += dt;
					const rad = 110 * curGrav;
					const rad2 = rad * rad;
					const activePtr = ptrX > -1000;
					for (let i = 0; i < stars.length; i++) {
						const s = stars[i];
						if (!s) continue;
						const wx = Math.sin(simTime * 0.95 + s.phase) * 1.8;
						const wy = Math.cos(simTime * 0.82 + s.phase) * 1.8;
						s.vx = (s.vx + (s.tx + wx - s.x) * 0.08) * 0.84;
						s.vy = (s.vy + (s.ty + wy - s.y) * 0.08) * 0.84;
						if (activePtr) {
							const mx = s.x - ptrX;
							const my = s.y - ptrY;
							const d2 = mx * mx + my * my;
							if (d2 < rad2 && d2 > 1) {
								const d = Math.sqrt(d2);
								const f = (1 - d / rad) * 5.2 * curGrav;
								s.vx += (mx / d) * f;
								s.vy += (my / d) * f;
							}
						}
						s.x += s.vx;
						s.y += s.vy;
						s.sprite.position.set(s.x, s.y);
					}
				}
				app.render();
				rafId = window.requestAnimationFrame(step);
			};

			if (reducedMotion) {
				app.render();
				isDrifting = false;
			} else {
				rafId = window.requestAnimationFrame(step);
			}

			astro = {
				setChart: (id) => {
					curChart = id;
					syncTargets(id);
					if (reducedMotion && app) {
						for (const s of stars) {
							s.x = s.tx;
							s.y = s.ty;
							s.sprite.position.set(s.x, s.y);
						}
						app.render();
					}
				},
				setGravity: (v) => {
					curGrav = v;
				},
				toggleDrift: () => {
					if (reducedMotion) return;
					drifting = !drifting;
					isDrifting = drifting;
				}
			};
		};

		void boot();

		return () => {
			destroyed = true;
			canvas.removeEventListener('pointermove', onMove);
			canvas.removeEventListener('pointerleave', onLeave);
			window.cancelAnimationFrame(rafId);
			ro?.disconnect();
			astro = null;
			if (starTex) {
				starTex.destroy(true);
				starTex = null;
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

	function chooseChart(id: ChartId) {
		activeChart = id;
		astro?.setChart(id);
	}

	function handleGravity(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) {
			gravity = v;
			astro?.setGravity(v);
		}
	}
</script>

<main class="observatory">
	<div class="sky-layer">
		{#if webglUnavailable}
			<div class="fallback" role="img" aria-label="Observatoire Delaunay star chart">
				<p class="mono">OBSERVATOIRE DELAUNAY — CELESTIAL PLATE</p>
			</div>
		{:else}
			<canvas class="sky-canvas" {@attach attachSky}></canvas>
		{/if}
	</div>

	<header class="obs-head">
		<p class="kicker mono">OBSERVATOIRE DELAUNAY · GENÈVE</p>
		<h1 class="obs-title">{chartMeta.title}</h1>
		<p class="obs-epoch mono">{chartMeta.epoch}</p>
	</header>

	<aside class="obs-bar" aria-label="Astrolabe Controls">
		<div class="chart-tabs" role="tablist" aria-label="Celestial formations">
			{#each CHARTS as c (c.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeChart === c.id}
					class={['obs-btn mono', { 'is-active': activeChart === c.id }]}
					onclick={() => chooseChart(c.id)}
				>
					{c.label}
				</button>
			{/each}
		</div>

		<label class="grav-box mono">
			<span>LENS {gravity.toFixed(1)}×</span>
			<input type="range" min="0.4" max="2.0" step="0.1" value={gravity} oninput={handleGravity} class="cyan-range" />
		</label>

		<button type="button" class="obs-btn primary mono" onclick={() => astro?.toggleDrift()}>
			{isDrifting ? 'STILL' : 'ORBIT'}
		</button>
	</aside>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.02 250);
		color: oklch(0.95 0.012 225);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.observatory {
		--night: oklch(0.11 0.02 250);
		--glass: oklch(0.13 0.022 250 / 0.72);
		--cyan: oklch(0.82 0.11 215);
		--ink: oklch(0.95 0.012 225);
		--muted: oklch(0.68 0.02 235);
		--line: oklch(0.82 0.11 215 / 0.25);

		position: relative;
		width: 100%;
		min-height: 100dvh;
		height: 100dvh;
		background: var(--night);
		color: var(--ink);
		overflow: hidden;
	}

	.observatory *,
	.observatory *::before,
	.observatory *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.sky-layer {
		position: absolute;
		inset: 0;
	}

	.sky-canvas {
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
	}

	.obs-head {
		position: absolute;
		top: 1.15rem;
		left: 1rem;
		pointer-events: none;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.kicker {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.16em;
		color: var(--cyan);
		font-weight: 700;
	}

	.obs-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.45rem, 3.8vw, 2.3rem);
		line-height: 1.06;
	}

	.obs-epoch {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.obs-bar {
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.75rem;
		background: var(--glass);
		border: 1px solid var(--line);
		backdrop-filter: blur(14px);
		padding: 0.6rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.chart-tabs {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.3rem;
		flex: 1 1 220px;
	}

	.obs-btn {
		min-height: 44px;
		padding: 0.4rem 0.65rem;
		border: 1px solid var(--line);
		background: oklch(0.11 0.02 250 / 0.78);
		color: var(--ink);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.obs-btn.is-active,
	.obs-btn.primary {
		background: var(--cyan);
		color: oklch(0.11 0.02 250);
		border-color: var(--cyan);
	}

	.grav-box {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.6rem;
		color: var(--muted);
		flex: 1 1 140px;
	}

	.cyan-range {
		flex: 1;
		accent-color: var(--cyan);
		cursor: pointer;
	}

	@media (min-width: 900px) {
		.obs-head {
			top: 2rem;
			left: 2.25rem;
		}

		.obs-bar {
			left: 2.25rem;
			right: auto;
			bottom: 2rem;
			flex-wrap: nowrap;
			padding: 0.55rem 0.75rem;
			gap: 0.85rem;
		}

		.chart-tabs {
			display: inline-flex;
			flex: 0 0 auto;
		}

		.grav-box {
			flex: 0 0 155px;
		}
	}
</style>
