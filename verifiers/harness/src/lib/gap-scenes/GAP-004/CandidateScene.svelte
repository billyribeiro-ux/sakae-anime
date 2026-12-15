<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { CustomEase } from 'gsap/CustomEase';
	import { Draggable } from 'gsap/Draggable';
	import { InertiaPlugin } from 'gsap/InertiaPlugin';

	type StockId = 'doublex' | 'trix' | 'vision3';

	interface FilmFrame {
		id: string;
		edgeCode: string;
		title: string;
		aperture: string;
		shutter: string;
		density: string;
		sceneType: 'blinds' | 'stairs' | 'harbour' | 'station' | 'marquee' | 'bridge';
	}

	interface StockPreset {
		id: StockId;
		label: string;
		iso: string;
		tint: string;
		contrast: string;
	}

	const FRAMES: readonly FilmFrame[] = [
		{
			id: 'f1',
			edgeCode: '24A',
			title: 'Venetian Study IV',
			aperture: 'f/2.0',
			shutter: '1/48s',
			density: '1.42 D',
			sceneType: 'blinds'
		},
		{
			id: 'f2',
			edgeCode: '25A',
			title: 'Spiral Stairwell',
			aperture: 'f/2.8',
			shutter: '1/48s',
			density: '1.68 D',
			sceneType: 'stairs'
		},
		{
			id: 'f3',
			edgeCode: '26A',
			title: 'Harbour Crane Mist',
			aperture: 'f/4.0',
			shutter: '1/96s',
			density: '1.15 D',
			sceneType: 'harbour'
		},
		{
			id: 'f4',
			edgeCode: '27A',
			title: 'Platform Nine Rain',
			aperture: 'f/1.4',
			shutter: '1/48s',
			density: '1.84 D',
			sceneType: 'station'
		},
		{
			id: 'f5',
			edgeCode: '28A',
			title: 'Midnight Marquee',
			aperture: 'f/2.0',
			shutter: '1/60s',
			density: '1.52 D',
			sceneType: 'marquee'
		},
		{
			id: 'f6',
			edgeCode: '29A',
			title: 'Iron Viaduct Dawn',
			aperture: 'f/5.6',
			shutter: '1/120s',
			density: '1.08 D',
			sceneType: 'bridge'
		}
	];

	const STOCKS: readonly StockPreset[] = [
		{ id: 'doublex', label: 'DOUBLE-X 5222', iso: 'ISO 250', tint: 'oklch(0.92 0.015 72)', contrast: '1.12' },
		{ id: 'trix', label: 'TRI-X 400', iso: 'ISO 400', tint: 'oklch(0.95 0.008 240)', contrast: '1.28' },
		{ id: 'vision3', label: 'VISION3 500T', iso: 'ISO 500', tint: 'oklch(0.88 0.055 64)', contrast: '1.06' }
	];

	let activeFrameIndex = $state(1);
	let stockId = $state<StockId>('doublex');
	let snapEnabled = $state(true);
	let loupeX = $state(0);
	let loupeY = $state(0);
	let velocityMag = $state(0);
	let meterLevel = $state(64);
	let reducedMotion = $state(false);

	const activeFrame = $derived(FRAMES[activeFrameIndex] ?? FRAMES[0]);
	const activeStock = $derived(STOCKS.find((s) => s.id === stockId) ?? STOCKS[0]);

	interface LightboxHandle {
		jumpToFrame: (idx: number) => void;
		flingLoupe: () => void;
		centerLoupe: () => void;
	}

	let lightbox: LightboxHandle | null = null;

	const attachLightbox: Attachment<HTMLElement> = (rootEl) => {
		gsap.registerPlugin(Draggable, InertiaPlugin, CustomEase);
		gsap.ticker.wake();

		CustomEase.create('filmDetent', 'M0,0 C0.16,0.9 0.25,1 1,1');

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const tableEl = rootEl.querySelector<HTMLElement>('[data-lightbox-table]');
		const loupeEl = rootEl.querySelector<HTMLElement>('[data-optical-loupe]');
		const stripViewport = rootEl.querySelector<HTMLElement>('[data-strip-viewport]');
		const stripTrack = rootEl.querySelector<HTMLElement>('[data-strip-track]');
		const meterBar = rootEl.querySelector<HTMLElement>('[data-meter-bar]');

		const draggables: Draggable[] = [];
		let pulseTween: gsap.core.Tween | null = null;
		let introTween: gsap.core.Tween | null = null;

		const ctx = gsap.context(() => {
			if (loupeEl && tableEl) {
				InertiaPlugin.track(loupeEl, 'x,y');

				const updateLoupeTelemetry = () => {
					const xVal = Number(gsap.getProperty(loupeEl, 'x')) || 0;
					const yVal = Number(gsap.getProperty(loupeEl, 'y')) || 0;
					loupeX = Math.round(xVal);
					loupeY = Math.round(yVal);
					const vx = InertiaPlugin.getVelocity(loupeEl, 'x');
					const vy = InertiaPlugin.getVelocity(loupeEl, 'y');
					velocityMag = Math.round(Math.hypot(vx, vy));
				};

				const loupeDrag = Draggable.create(loupeEl, {
					type: 'x,y',
					bounds: tableEl,
					inertia: true,
					edgeResistance: 0.72,
					throwResistance: 1400,
					onDrag: updateLoupeTelemetry,
					onThrowUpdate: updateLoupeTelemetry,
					onThrowComplete: () => {
						velocityMag = 0;
					}
				});
				draggables.push(...loupeDrag);

				if (!reducedMotion) {
					gsap.set(loupeEl, { x: -48, y: -18 });
					introTween = gsap.to(loupeEl, {
						x: 34,
						y: 12,
						duration: 1.35,
						ease: 'filmDetent',
						onUpdate: updateLoupeTelemetry
					});
				}
			}

			if (stripTrack && stripViewport) {
				const getStep = () => {
					const card = stripTrack.querySelector<HTMLElement>('[data-film-frame]');
					return card ? card.offsetWidth + 16 : 246;
				};

				const computeBounds = () => {
					const maxDrag = Math.max(0, stripTrack.scrollWidth - stripViewport.clientWidth);
					return { minX: -maxDrag, maxX: 0 };
				};

				const syncActiveFromX = (xVal: number) => {
					const step = getStep();
					const idx = Math.max(0, Math.min(FRAMES.length - 1, Math.round(Math.abs(xVal) / step)));
					activeFrameIndex = idx;
				};

				const stripDrag = Draggable.create(stripTrack, {
					type: 'x',
					bounds: computeBounds(),
					inertia: true,
					edgeResistance: 0.78,
					snap: {
						x: (endVal: number) => {
							if (!snapEnabled) return endVal;
							const step = getStep();
							return Math.round(endVal / step) * step;
						}
					},
					onDrag: function () {
						syncActiveFromX(this.x);
					},
					onThrowUpdate: function () {
						syncActiveFromX(this.x);
					}
				});
				draggables.push(...stripDrag);

				const onResize = () => {
					for (const d of stripDrag) {
						d.applyBounds(computeBounds());
					}
				};
				window.addEventListener('resize', onResize);

				lightbox = {
					jumpToFrame: (idx) => {
						activeFrameIndex = idx;
						const step = getStep();
						const bounds = computeBounds();
						const targetX = Math.max(bounds.minX, Math.min(0, -idx * step));
						if (reducedMotion) {
							gsap.set(stripTrack, { x: targetX });
						} else {
							gsap.to(stripTrack, {
								x: targetX,
								duration: 0.65,
								ease: 'filmDetent',
								onUpdate: () => {
									stripDrag[0]?.update();
								}
							});
						}
					},
					flingLoupe: () => {
						if (!loupeEl || !tableEl || reducedMotion) return;
						const maxX = Math.max(40, tableEl.clientWidth * 0.24);
						const maxY = Math.max(24, tableEl.clientHeight * 0.16);
						const nextX = loupeX > 0 ? -maxX : maxX;
						const nextY = loupeY > 0 ? -maxY : maxY;
						gsap.to(loupeEl, {
							inertia: {
								x: { velocity: nextX > loupeX ? 420 : -420, min: -maxX, max: maxX },
								y: { velocity: nextY > loupeY ? 260 : -260, min: -maxY, max: maxY },
								resistance: 1100
							},
							onUpdate: () => {
								loupeX = Math.round(Number(gsap.getProperty(loupeEl, 'x')) || 0);
								loupeY = Math.round(Number(gsap.getProperty(loupeEl, 'y')) || 0);
								velocityMag = Math.round(
									Math.hypot(
										InertiaPlugin.getVelocity(loupeEl, 'x'),
										InertiaPlugin.getVelocity(loupeEl, 'y')
									)
								);
							},
							onComplete: () => {
								velocityMag = 0;
							}
						});
					},
					centerLoupe: () => {
						if (!loupeEl) return;
						if (reducedMotion) {
							gsap.set(loupeEl, { x: 0, y: 0 });
							loupeX = 0;
							loupeY = 0;
							return;
						}
						gsap.to(loupeEl, {
							x: 0,
							y: 0,
							duration: 0.55,
							ease: 'filmDetent',
							onUpdate: () => {
								loupeX = Math.round(Number(gsap.getProperty(loupeEl, 'x')) || 0);
								loupeY = Math.round(Number(gsap.getProperty(loupeEl, 'y')) || 0);
							}
						});
					}
				};

				return () => {
					window.removeEventListener('resize', onResize);
				};
			}

			if (!reducedMotion && meterBar) {
				const proxy = { lvl: 52 };
				pulseTween = gsap.to(proxy, {
					lvl: 86,
					duration: 2.2,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1,
					onUpdate: () => {
						meterLevel = Math.round(proxy.lvl);
						gsap.set(meterBar, { scaleX: proxy.lvl / 100 });
					}
				});
			}
		}, rootEl);

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			mq.removeEventListener('change', onMotionChange);
			lightbox = null;
			if (introTween) {
				introTween.kill();
				introTween = null;
			}
			if (pulseTween) {
				pulseTween.kill();
				pulseTween = null;
			}
			for (const d of draggables) {
				d.kill();
			}
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};
</script>

<main
	class="darkroom"
	style="--stock-tint: {activeStock.tint}; --stock-contrast: {activeStock.contrast};"
	{@attach attachLightbox}
>
	<!-- Minimal Safelight Header with Emulsion Stock Selector -->
	<header class="safelight-bar">
		<div class="lab-brand">
			<span class="safelight" aria-hidden="true"></span>
			<span class="brand-name">KINO ARCHIVAL LAB</span>
			<span class="brand-sub mono">35MM SILVER HALIDE LIGHT-TABLE</span>
		</div>

		<div class="stock-tabs" role="tablist" aria-label="Film emulsion stocks">
			{#each STOCKS as stock (stock.id)}
				<button
					type="button"
					role="tab"
					aria-selected={stockId === stock.id}
					class={['stock-tab mono', { 'is-active': stockId === stock.id }]}
					onclick={() => (stockId = stock.id)}
				>
					<span>{stock.label}</span>
				</button>
			{/each}
		</div>
	</header>

	<!-- Full-Bleed Illuminated Contact Light-Table -->
	<section class="light-table-canvas" aria-label="35mm Contact Sheet Lightbox">
		<div class="table-title-row">
			<div>
				<p class="eyebrow mono">REEL 04 · {activeStock.iso} · FRAME {activeFrame.edgeCode}</p>
				<h1 class="stage-title">{activeFrame.title}</h1>
			</div>
			<div class="optical-readout mono">
				<span>{activeFrame.aperture} · {activeFrame.shutter}</span>
				<span class="sep">·</span>
				<span class="amber">{activeFrame.density}</span>
				<span class="sep">·</span>
				<span>LOUPE {velocityMag} PX/S</span>
			</div>
		</div>

		<div class="lightbox-table" data-lightbox-table>
			<div class="strip-viewport" data-strip-viewport>
				<div class="film-strip" data-strip-track>
					{#each FRAMES as frame, idx (frame.id)}
						<article
							class={['film-frame', { 'is-focused': activeFrameIndex === idx }]}
							data-film-frame
						>
							<div class="sprocket-row" aria-hidden="true">
								<span></span><span></span><span></span><span></span><span></span><span></span>
							</div>

							<div class="frame-edge mono">
								<span>KINO 5222</span>
								<span>{frame.edgeCode}</span>
							</div>

							<div class="frame-aperture">
								<svg viewBox="0 0 200 132" class="frame-art" aria-hidden="true">
									<rect width="200" height="132" fill="oklch(0.11 0.006 45)" />
									{#if frame.sceneType === 'blinds'}
										{#each [12, 28, 44, 60, 76, 92, 108] as y (y)}
											<polygon points="0,{y} 200,{y + 10} 200,{y + 18} 0,{y + 8}" fill="oklch(0.84 0.02 65 / 0.24)" />
										{/each}
										<circle cx="136" cy="58" r="26" fill="oklch(0.92 0.02 70 / 0.16)" />
									{:else if frame.sceneType === 'stairs'}
										<path d="M20,132 L20,24 L180,24 L180,132" fill="none" stroke="oklch(0.86 0.02 65 / 0.35)" stroke-width="2" />
										<path d="M56,132 C56,74 144,74 144,132" fill="none" stroke="oklch(0.9 0.02 65 / 0.55)" stroke-width="2.5" />
										<line x1="20" y1="54" x2="180" y2="54" stroke="oklch(0.8 0.02 65 / 0.25)" />
										<line x1="20" y1="84" x2="180" y2="84" stroke="oklch(0.8 0.02 65 / 0.25)" />
									{:else if frame.sceneType === 'harbour'}
										<line x1="0" y1="98" x2="200" y2="98" stroke="oklch(0.85 0.02 65 / 0.38)" stroke-width="1.5" />
										<path d="M44,98 L62,24 L148,46 L148,98" fill="none" stroke="oklch(0.9 0.02 65 / 0.55)" stroke-width="2" />
										<circle cx="152" cy="34" r="14" fill="oklch(0.92 0.04 64 / 0.22)" />
									{:else if frame.sceneType === 'station'}
										<line x1="100" y1="18" x2="12" y2="132" stroke="oklch(0.86 0.02 65 / 0.4)" stroke-width="2" />
										<line x1="100" y1="18" x2="188" y2="132" stroke="oklch(0.86 0.02 65 / 0.4)" stroke-width="2" />
										<circle cx="100" cy="48" r="10" fill="oklch(0.94 0.06 64 / 0.5)" />
										<ellipse cx="100" cy="112" rx="46" ry="8" fill="oklch(0.88 0.03 65 / 0.16)" />
									{:else if frame.sceneType === 'marquee'}
										<rect x="26" y="28" width="148" height="44" fill="none" stroke="oklch(0.92 0.05 64 / 0.6)" stroke-width="2" />
										<line x1="42" y1="44" x2="158" y2="44" stroke="oklch(0.92 0.03 65 / 0.5)" stroke-width="3" />
										<line x1="58" y1="58" x2="142" y2="58" stroke="oklch(0.82 0.03 65 / 0.35)" stroke-width="2" />
										<line x1="100" y1="72" x2="100" y2="132" stroke="oklch(0.82 0.02 65 / 0.25)" />
									{:else}
										<path d="M0,74 Q50,24 100,74 T200,74" fill="none" stroke="oklch(0.9 0.02 65 / 0.5)" stroke-width="2.5" />
										<line x1="0" y1="74" x2="200" y2="74" stroke="oklch(0.88 0.02 65 / 0.35)" stroke-width="2" />
										<line x1="50" y1="74" x2="50" y2="132" stroke="oklch(0.88 0.02 65 / 0.3)" stroke-width="2" />
										<line x1="150" y1="74" x2="150" y2="132" stroke="oklch(0.88 0.02 65 / 0.3)" stroke-width="2" />
									{/if}
								</svg>
							</div>

							<div class="frame-caption">
								<span class="frame-name">{frame.title}</span>
								<span class="mono frame-meta">{frame.aperture}</span>
							</div>

							<div class="sprocket-row" aria-hidden="true">
								<span></span><span></span><span></span><span></span><span></span><span></span>
							</div>
						</article>
					{/each}
				</div>
			</div>

			<!-- Machined 8x Optical Inspection Loupe -->
			<div
				class="optical-loupe"
				data-optical-loupe
				role="application"
				aria-label="8x optical inspection loupe"
			>
				<div class="loupe-lens">
					<span class="crosshair-h" aria-hidden="true"></span>
					<span class="crosshair-v" aria-hidden="true"></span>
					<span class="loupe-tag mono">8× · {activeFrame.edgeCode}</span>
				</div>
			</div>
		</div>
	</section>

	<!-- Compact Darkroom Bench Control Strip -->
	<footer class="darkroom-bench" aria-label="Darkroom Inspection Controls">
		<div class="frame-strip-nav">
			{#each FRAMES as frame, idx (frame.id)}
				<button
					type="button"
					class={['jump-btn mono', { 'is-active': activeFrameIndex === idx }]}
					onclick={() => lightbox?.jumpToFrame(idx)}
				>
					{frame.edgeCode}
				</button>
			{/each}
		</div>

		<div class="meter-wrap">
			<span class="mono meter-label">DENSITOMETER {meterLevel}% · ({loupeX}, {loupeY})</span>
			<div class="meter-track">
				<div class="meter-bar" data-meter-bar></div>
			</div>
		</div>

		<div class="bench-actions">
			<button type="button" class="lab-btn primary mono" onclick={() => lightbox?.flingLoupe()}>
				GLIDE LOUPE
			</button>
			<button type="button" class="lab-btn mono" onclick={() => lightbox?.centerLoupe()}>
				CENTER
			</button>
			<button
				type="button"
				class={['lab-btn mono', { 'is-on': snapEnabled }]}
				aria-pressed={snapEnabled}
				onclick={() => (snapEnabled = !snapEnabled)}
			>
				GATE: {snapEnabled ? 'DETENT' : 'FREE'}
			</button>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.125 0.008 45);
		color: oklch(0.92 0.015 72);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.darkroom {
		--noir: oklch(0.125 0.008 45);
		--panel: oklch(0.165 0.01 48);
		--deep: oklch(0.095 0.006 45);
		--silver: var(--stock-tint, oklch(0.92 0.015 72));
		--amber: oklch(0.74 0.145 58);
		--muted: oklch(0.64 0.014 60);
		--line: oklch(0.92 0.015 72 / 0.16);
		--line-strong: oklch(0.92 0.015 72 / 0.32);

		min-height: 100dvh;
		width: 100%;
		background: var(--noir);
		color: var(--silver);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.darkroom *,
	.darkroom *::before,
	.darkroom *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.amber {
		color: var(--amber);
	}

	.safelight-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.1rem;
		background: var(--deep);
		border-bottom: 1px solid var(--line);
	}

	.lab-brand {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.safelight {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		background: var(--amber);
		box-shadow: 0 0 12px var(--amber);
	}

	.brand-name {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.brand-sub {
		display: none;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.stock-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.stock-tab,
	.jump-btn,
	.lab-btn {
		min-height: 44px;
		padding: 0.4rem 0.7rem;
		border: 1px solid var(--line-strong);
		background: transparent;
		color: var(--silver);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.stock-tab.is-active,
	.jump-btn.is-active,
	.lab-btn.primary,
	.lab-btn.is-on {
		background: var(--amber);
		color: oklch(0.12 0.01 45);
		border-color: var(--amber);
	}

	.light-table-canvas {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1.1rem;
		padding: 1.25rem 1.1rem;
	}

	.table-title-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 0.75rem;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--amber);
		font-weight: 700;
	}

	.stage-title {
		margin: 0.2rem 0 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.55rem, 3.8vw, 2.35rem);
		line-height: 1.05;
	}

	.optical-readout {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.sep {
		color: var(--line-strong);
	}

	.lightbox-table {
		position: relative;
		width: 100%;
		min-height: 320px;
		background: radial-gradient(circle at 50% 50%, oklch(0.24 0.014 62), oklch(0.115 0.008 45) 78%);
		border: 1px solid var(--line-strong);
		padding: 1.75rem 1rem;
		display: flex;
		align-items: center;
		overflow: hidden;
	}

	.strip-viewport {
		width: 100%;
		overflow: hidden;
	}

	.film-strip {
		display: flex;
		gap: 16px;
		width: max-content;
		cursor: grab;
		padding: 0.5rem 0;
	}

	.film-frame {
		width: 230px;
		background: oklch(0.085 0.005 45);
		border: 1px solid var(--line);
		padding: 0.55rem;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		filter: contrast(var(--stock-contrast, 1.1));
		transition: border-color 220ms ease;
	}

	.film-frame.is-focused {
		border-color: var(--amber);
		box-shadow: 0 0 24px oklch(0.74 0.145 58 / 0.18);
	}

	.sprocket-row {
		display: flex;
		justify-content: space-between;
		padding-inline: 0.25rem;
	}

	.sprocket-row span {
		width: 16px;
		height: 9px;
		border-radius: 2px;
		background: oklch(0.2 0.01 50);
		border: 1px solid oklch(0.3 0.01 50);
	}

	.frame-edge {
		display: flex;
		justify-content: space-between;
		font-size: 0.58rem;
		color: var(--amber);
		letter-spacing: 0.1em;
	}

	.frame-aperture {
		border: 1px solid var(--line);
		overflow: hidden;
	}

	.frame-art {
		display: block;
		width: 100%;
		height: auto;
	}

	.frame-caption {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		font-size: 0.72rem;
	}

	.frame-name {
		font-weight: 600;
	}

	.frame-meta {
		font-size: 0.62rem;
		color: var(--muted);
	}

	.optical-loupe {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 132px;
		height: 132px;
		margin: -66px 0 0 -66px;
		border-radius: 50%;
		border: 4px solid oklch(0.32 0.012 52);
		background: radial-gradient(circle, oklch(0.95 0.02 72 / 0.12), oklch(0.1 0.01 45 / 0.35));
		box-shadow: 0 14px 36px oklch(0 0 0 / 0.65), inset 0 0 0 1px var(--amber);
		backdrop-filter: contrast(1.22) brightness(1.12);
		cursor: grab;
		z-index: 4;
		display: grid;
		place-items: center;
	}

	.loupe-lens {
		position: relative;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		display: grid;
		place-items: center;
	}

	.crosshair-h,
	.crosshair-v {
		position: absolute;
		background: oklch(0.74 0.145 58 / 0.45);
		pointer-events: none;
	}

	.crosshair-h {
		width: 72%;
		height: 1px;
	}

	.crosshair-v {
		width: 1px;
		height: 72%;
	}

	.loupe-tag {
		position: absolute;
		bottom: 14px;
		font-size: 0.58rem;
		color: var(--amber);
		letter-spacing: 0.08em;
		background: oklch(0.1 0.008 45 / 0.75);
		padding: 0.1rem 0.35rem;
	}

	.darkroom-bench {
		background: var(--deep);
		border-top: 1px solid var(--line);
		padding: 0.9rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.frame-strip-nav {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 0.3rem;
	}

	.meter-wrap {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.meter-label {
		font-size: 0.62rem;
		color: var(--muted);
		letter-spacing: 0.08em;
	}

	.meter-track {
		height: 6px;
		background: oklch(0.2 0.01 50);
		overflow: hidden;
	}

	.meter-bar {
		width: 100%;
		height: 100%;
		background: var(--amber);
		transform-origin: left center;
		transform: scaleX(0.64);
	}

	.bench-actions {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.35rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.stock-tab:not(.is-active):hover,
		.jump-btn:not(.is-active):hover,
		.lab-btn:not(.primary):not(.is-on):hover {
			border-color: var(--amber);
			background: oklch(0.2 0.015 52);
		}
	}

	@media (min-width: 900px) {
		.safelight-bar {
			padding: 0.85rem 2.25rem;
		}

		.brand-sub {
			display: inline;
		}

		.light-table-canvas {
			padding: 1.75rem 2.25rem;
		}

		.lightbox-table {
			min-height: 410px;
			padding: 2.5rem 2rem;
		}

		.film-frame {
			width: 264px;
		}

		.darkroom-bench {
			padding: 0.95rem 2.25rem;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 1.75rem;
		}

		.frame-strip-nav {
			display: inline-flex;
		}

		.meter-wrap {
			width: 260px;
		}

		.bench-actions {
			display: inline-flex;
		}
	}
</style>
