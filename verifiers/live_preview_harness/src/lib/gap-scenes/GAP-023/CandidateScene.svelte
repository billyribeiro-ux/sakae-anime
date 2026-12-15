<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { animate, createScope, engine, spring, stagger } from 'animejs';

	const TILES = Array.from({ length: 24 }, (_, i) => ({
		idx: i,
		code: String(i + 1).padStart(2, '0'),
		glyph: ['K', 'I', 'N', 'E', 'T', 'I', 'K', '·', 'F', 'R', 'A', 'N', 'K', 'F', 'U', 'R', 'T', '·', '2', '0', '2', '6', 'I', 'V'][i] ?? '·'
	}));

	type PulseMode = 'center' | 'first' | 'last';

	let originIdx = $state(9);
	let pulseMode = $state<PulseMode>('center');
	let isRunning = $state(true);
	let reducedMotion = $state(false);

	interface PosterHandle {
		rippleFrom: (idx: number) => void;
		setMode: (m: PulseMode) => void;
		toggle: () => void;
	}

	let poster: PosterHandle | null = null;

	const attachWall: Attachment<HTMLElement> = (rootEl) => {
		engine.resume();
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		let timerId = 0;
		let running = !reducedMotion;
		let currentMode: PulseMode = 'center';

		const scope = createScope({ root: rootEl }).add((self) => {
			const fireWave = (from: number | PulseMode) => {
				if (reducedMotion) return;
				animate('[data-poster-tile]', {
					scale: [
						{ to: 0.84, duration: 180, ease: 'outQuad' },
						{ to: 1, ease: spring({ stiffness: 320, damping: 14 }) }
					],
					rotateZ: [
						{ to: -5, duration: 160, ease: 'outQuad' },
						{ to: 0, ease: spring({ stiffness: 280, damping: 16 }) }
					],
					delay: stagger(42, { grid: [6, 4], from })
				});
			};

			self?.add('ripple', (idx: number) => {
				originIdx = idx;
				fireWave(idx);
			});

			if (!reducedMotion) {
				fireWave(originIdx);
				timerId = window.setInterval(() => {
					if (running) {
						fireWave(currentMode);
					}
				}, 2200);
			} else {
				isRunning = false;
			}
		});

		poster = {
			rippleFrom: (idx) => {
				scope.methods.ripple?.(idx);
			},
			setMode: (m) => {
				currentMode = m;
				if (!reducedMotion) {
					animate('[data-poster-tile]', {
						scale: [
							{ to: 0.86, duration: 180, ease: 'outQuad' },
							{ to: 1, ease: spring({ stiffness: 320, damping: 14 }) }
						],
						delay: stagger(42, { grid: [6, 4], from: m })
					});
				}
			},
			toggle: () => {
				if (reducedMotion) return;
				running = !running;
				isRunning = running;
			}
		};

		return () => {
			window.clearInterval(timerId);
			poster = null;
			scope.revert();
			engine.pause();
		};
	};

	function chooseMode(m: PulseMode) {
		pulseMode = m;
		poster?.setMode(m);
	}
</script>

<main class="poster-wall" {@attach attachWall}>
	<header class="wall-bar">
		<div class="brand-lock">
			<span class="signal-sq" aria-hidden="true"></span>
			<span class="brand">KINETIK ARCHIV</span>
			<span class="city mono">FRANKFURT · KUNSTHALLE IV</span>
		</div>
		<div class="bar-controls">
			<div class="mode-strip" role="tablist" aria-label="Wave origin">
				{#each (['center', 'first', 'last'] as const) as m (m)}
					<button
						type="button"
						role="tab"
						aria-selected={pulseMode === m}
						class={['bar-btn mono', { 'is-active': pulseMode === m }]}
						onclick={() => chooseMode(m)}
					>
						{m.toUpperCase()}
					</button>
				{/each}
			</div>
			<button type="button" class="bar-btn primary mono" onclick={() => poster?.toggle()}>
				{isRunning ? 'HOLD' : 'PULSE'}
			</button>
		</div>
	</header>

	<section class="poster-grid" aria-label="Kinetic Exhibition Poster Wall">
		{#each TILES as tile (tile.idx)}
			<button
				type="button"
				class={['poster-tile', { 'is-origin': originIdx === tile.idx }]}
				data-poster-tile
				onclick={() => poster?.rippleFrom(tile.idx)}
			>
				<span class="tile-code mono">{tile.code}</span>
				<span class="tile-glyph">{tile.glyph}</span>
			</button>
		{/each}
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.92 0.008 88);
		color: oklch(0.14 0.006 255);
		font-family: 'Helvetica Neue', 'Inter', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.poster-wall {
		--bone: oklch(0.92 0.008 88);
		--ink: oklch(0.14 0.006 255);
		--signal: oklch(0.56 0.21 28);
		--muted: oklch(0.45 0.008 255);

		min-height: 100dvh;
		width: 100%;
		background: var(--bone);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.poster-wall *,
	.poster-wall *::before,
	.poster-wall *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.wall-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.15rem;
		border-bottom: 2px solid var(--ink);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.signal-sq {
		width: 0.7rem;
		height: 0.7rem;
		background: var(--signal);
	}

	.brand {
		font-size: 0.82rem;
		font-weight: 800;
		letter-spacing: 0.14em;
	}

	.city {
		display: none;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.bar-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.mode-strip {
		display: inline-flex;
		gap: 0.25rem;
	}

	.bar-btn {
		min-height: 44px;
		padding: 0.4rem 0.7rem;
		border: 2px solid var(--ink);
		background: var(--bone);
		color: var(--ink);
		font-size: 0.64rem;
		font-weight: 800;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.bar-btn.is-active,
	.bar-btn.primary {
		background: var(--ink);
		color: var(--bone);
	}

	.poster-grid {
		flex: 1;
		padding: 1rem;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.poster-tile {
		min-height: 88px;
		border: 2px solid var(--ink);
		background: var(--ink);
		color: var(--bone);
		padding: 0.65rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		align-items: flex-start;
		cursor: pointer;
		will-change: transform;
	}

	.poster-tile.is-origin {
		background: var(--signal);
		color: oklch(0.98 0.005 90);
	}

	.tile-code {
		font-size: 0.62rem;
		opacity: 0.75;
	}

	.tile-glyph {
		align-self: flex-end;
		font-size: clamp(1.6rem, 4vw, 2.85rem);
		font-weight: 800;
		line-height: 0.9;
	}

	@media (min-width: 900px) {
		.wall-bar {
			padding: 0.9rem 2.25rem;
		}

		.city {
			display: inline;
		}

		.poster-grid {
			padding: 1.5rem 2.25rem;
			grid-template-columns: repeat(6, minmax(0, 1fr));
			gap: 0.85rem;
		}
	}
</style>
