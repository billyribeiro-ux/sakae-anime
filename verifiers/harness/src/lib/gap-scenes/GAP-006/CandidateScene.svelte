<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { animate, createScope, createTimeline, engine, spring, stagger, svg } from 'animejs';

	type PatternId = 'radial' | 'diagonal' | 'edges' | 'axis';
	type SpringId = 'tight' | 'bouncy' | 'heavy';

	interface PatternSpec {
		id: PatternId;
		code: string;
		label: string;
		from: 'center' | 'first' | 'last' | 'random';
		axis?: 'x' | 'y';
	}

	const COLS = 8;
	const ROWS = 5;
	const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => ({
		index: i,
		code: `${String(Math.floor(i / COLS) + 1)}${String((i % COLS) + 1)}`
	}));

	const PATTERNS: readonly PatternSpec[] = [
		{ id: 'radial', code: 'PTN-01', label: 'RADIAL PULSE', from: 'center' },
		{ id: 'diagonal', code: 'PTN-02', label: 'DIAGONAL SWEEP', from: 'first' },
		{ id: 'edges', code: 'PTN-03', label: 'REVERSE CASCADE', from: 'last' },
		{ id: 'axis', code: 'PTN-04', label: 'AXIS SYNCOPATE', from: 'first', axis: 'x' }
	];

	const SPRINGS: readonly { id: SpringId; label: string; stiffness: number; damping: number }[] = [
		{ id: 'tight', label: 'TIGHT', stiffness: 340, damping: 22 },
		{ id: 'bouncy', label: 'BOUNCY', stiffness: 220, damping: 10 },
		{ id: 'heavy', label: 'HEAVY', stiffness: 150, damping: 16 }
	];

	const BPMS: readonly number[] = [90, 124, 156];

	let activePattern = $state<PatternId>('radial');
	let activeSpring = $state<SpringId>('bouncy');
	let bpm = $state(124);
	let isPlaying = $state(true);
	let originCell = $state(19);
	let cycleCount = $state(1);
	let reducedMotion = $state(false);

	interface SequencerHandle {
		triggerFromCell: (idx: number) => void;
		setPattern: (id: PatternId) => void;
		setSpring: (id: SpringId) => void;
		setBpm: (nextBpm: number) => void;
		togglePlay: () => void;
	}

	let sequencer: SequencerHandle | null = null;

	const attachSequencer: Attachment<HTMLElement> = (rootEl) => {
		engine.resume();

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const scope = createScope({ root: rootEl });

		let loopTl: ReturnType<typeof createTimeline> | null = null;
		let waveAnim: ReturnType<typeof animate> | null = null;
		let currentPattern: PatternId = 'radial';
		let currentSpring: SpringId = 'bouncy';
		let currentBpm = 124;

		const getSpringEase = (id: SpringId) => {
			const spec = SPRINGS.find((s) => s.id === id) ?? SPRINGS[1];
			return spring({ stiffness: spec.stiffness, damping: spec.damping, mass: 1 });
		};

		const buildLoop = () => {
			if (loopTl) {
				loopTl.revert();
				loopTl = null;
			}
			if (waveAnim) {
				waveAnim.revert();
				waveAnim = null;
			}

			const cells = rootEl.querySelectorAll<HTMLElement>('[data-pad]');
			const wavePath = rootEl.querySelector<SVGPathElement>('[data-wave-path]');

			if (reducedMotion) {
				isPlaying = false;
				return;
			}

			const pat = PATTERNS.find((p) => p.id === currentPattern) ?? PATTERNS[0];
			const beatMs = Math.round(60000 / currentBpm);
			const easeVal = getSpringEase(currentSpring);

			scope.add(() => {
				loopTl = createTimeline({
					loop: true,
					defaults: {
						duration: beatMs,
						ease: easeVal
					},
					onLoop: () => {
						cycleCount += 1;
					}
				});

				loopTl.add(
					cells,
					{
						scale: [
							{ to: 0.72, duration: Math.round(beatMs * 0.42), ease: 'outQuad' },
							{ to: 1, duration: Math.round(beatMs * 0.75), ease: easeVal }
						],
						rotate: [
							{ to: 6, duration: Math.round(beatMs * 0.35), ease: 'outQuad' },
							{ to: 0, duration: Math.round(beatMs * 0.75), ease: easeVal }
						],
						borderRadius: [
							{ to: '10px', duration: Math.round(beatMs * 0.4) },
							{ to: '0px', duration: Math.round(beatMs * 0.6) }
						],
						delay: stagger(36, {
							grid: [COLS, ROWS],
							from: pat.from,
							axis: pat.axis
						})
					},
					0
				);

				if (wavePath) {
					const drawables = svg.createDrawable(wavePath);
					waveAnim = animate(drawables, {
						draw: ['0 0', '0 1', '1 1'],
						duration: beatMs * 3,
						ease: 'inOutSine',
						loop: true
					});
				}
			});

			isPlaying = true;
		};

		sequencer = {
			triggerFromCell: (idx) => {
				originCell = idx;
				if (reducedMotion) return;
				const cells = rootEl.querySelectorAll<HTMLElement>('[data-pad]');
				const easeVal = getSpringEase(currentSpring);
				scope.add(() => {
					animate(cells, {
						scale: [
							{ to: 0.62, duration: 160, ease: 'outQuad' },
							{ to: 1, duration: 480, ease: easeVal }
						],
						translateY: [
							{ to: -6, duration: 160, ease: 'outQuad' },
							{ to: 0, duration: 480, ease: easeVal }
						],
						delay: stagger(34, { grid: [COLS, ROWS], from: idx })
					});
				});
			},
			setPattern: (id) => {
				currentPattern = id;
				buildLoop();
			},
			setSpring: (id) => {
				currentSpring = id;
				buildLoop();
			},
			setBpm: (nextBpm) => {
				currentBpm = nextBpm;
				buildLoop();
			},
			togglePlay: () => {
				if (reducedMotion) return;
				if (isPlaying) {
					loopTl?.pause();
					waveAnim?.pause();
					isPlaying = false;
				} else {
					loopTl?.play();
					waveAnim?.play();
					isPlaying = true;
				}
			}
		};

		buildLoop();

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			buildLoop();
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			mq.removeEventListener('change', onMotionChange);
			sequencer = null;
			if (loopTl) {
				loopTl.revert();
				loopTl = null;
			}
			if (waveAnim) {
				waveAnim.revert();
				waveAnim = null;
			}
			scope.revert();
			engine.pause();
		};
	};

	function choosePattern(id: PatternId) {
		activePattern = id;
		sequencer?.setPattern(id);
	}

	function chooseSpring(id: SpringId) {
		activeSpring = id;
		sequencer?.setSpring(id);
	}

	function chooseBpm(val: number) {
		bpm = val;
		sequencer?.setBpm(val);
	}
</script>

<main class="brutalist-deck" {@attach attachSequencer}>
	<div class="hardware-chassis">
		<header class="deck-bar">
			<div class="brand-strip">
				<span class="orange-block" aria-hidden="true"></span>
				<span class="brand-name">KLANGWERK MODULAR</span>
				<span class="sep">//</span>
				<span class="brand-sub">MK-V STEP MATRIX</span>
			</div>
			<div class="clock-strip mono">
				<span>PAD #{String(originCell + 1).padStart(2, '0')}</span>
				<span class="sep">·</span>
				<span>{bpm} BPM</span>
				<span class="sep">·</span>
				<span class="orange">BAR {String(cycleCount).padStart(3, '0')}</span>
			</div>
		</header>

		<section class="console-body" aria-label="Modular Sequencer Console">
			<div class="oscilloscope-bar">
				<span class="mono osc-tag">SIGNAL BUS A // OSCILLOSCOPE</span>
				<svg class="osc-svg" viewBox="0 0 640 54" role="img" aria-label="Audio signal waveform">
					<line x1="0" y1="27" x2="640" y2="27" class="osc-mid" />
					<path
						d="M0,27 L40,27 L58,8 L78,46 L98,14 L118,40 L142,27 L190,27 L208,6 L228,48 L248,12 L268,42 L292,27 L340,27 L358,10 L378,44 L398,16 L418,38 L442,27 L490,27 L508,8 L528,46 L548,14 L568,40 L592,27 L640,27"
						class="osc-wave"
						data-wave-path
					/>
				</svg>
			</div>

			<div class="pad-grid" role="group" aria-label="40 modular step pads">
				{#each CELLS as cell (cell.index)}
					<button
						type="button"
						class={['matrix-pad mono', { 'is-origin': originCell === cell.index }]}
						onclick={() => sequencer?.triggerFromCell(cell.index)}
					>
						<span class="pad-core" data-pad>
							<span class="pad-code">{cell.code}</span>
						</span>
					</button>
				{/each}
			</div>
		</section>

		<footer class="hardware-strip" aria-label="Sequencer Hardware Controls">
			<div class="hw-bank">
				<span class="hw-label mono">PROPAGATION</span>
				<div class="hw-row">
					{#each PATTERNS as pat (pat.id)}
						<button
							type="button"
							class={['seg-btn mono', { 'is-active': activePattern === pat.id }]}
							onclick={() => choosePattern(pat.id)}
						>
							{pat.label}
						</button>
					{/each}
				</div>
			</div>

			<div class="hw-bank">
				<span class="hw-label mono">ENVELOPE</span>
				<div class="hw-row">
					{#each SPRINGS as sp (sp.id)}
						<button
							type="button"
							class={['seg-btn mono', { 'is-active': activeSpring === sp.id }]}
							onclick={() => chooseSpring(sp.id)}
						>
							{sp.label}
						</button>
					{/each}
				</div>
			</div>

			<div class="hw-bank">
				<span class="hw-label mono">CLOCK</span>
				<div class="hw-row">
					{#each BPMS as val (val)}
						<button
							type="button"
							class={['seg-btn mono', { 'is-active': bpm === val }]}
							onclick={() => chooseBpm(val)}
						>
							{val}
						</button>
					{/each}
					<button type="button" class="transport-btn mono" onclick={() => sequencer?.togglePlay()}>
						{isPlaying ? '■ HOLD' : '▶ RUN'}
					</button>
				</div>
			</div>
		</footer>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.91 0.008 90);
		color: oklch(0.14 0.006 255);
		font-family: 'Helvetica Neue', 'Inter', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.brutalist-deck {
		--bone: oklch(0.91 0.008 90);
		--bone-deep: oklch(0.855 0.009 88);
		--ink: oklch(0.14 0.006 255);
		--charcoal: oklch(0.19 0.008 255);
		--orange: oklch(0.58 0.21 32);
		--muted: oklch(0.42 0.008 255);

		min-height: 100dvh;
		width: 100%;
		background: var(--bone);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.brutalist-deck *,
	.brutalist-deck *::before,
	.brutalist-deck *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.orange {
		color: var(--orange);
	}

	.deck-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem;
		padding: 0.85rem 1rem;
		background: var(--ink);
		color: var(--bone);
		border-bottom: 2px solid var(--ink);
	}

	.brand-strip {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		font-weight: 800;
	}

	.orange-block {
		width: 0.7rem;
		height: 0.7rem;
		background: var(--orange);
		flex-shrink: 0;
	}

	.sep {
		color: oklch(0.58 0.008 255);
	}

	.brand-sub {
		color: oklch(0.76 0.008 90);
		font-weight: 600;
	}

	.clock-strip {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.74rem;
		font-weight: 700;
	}

	.oscilloscope-bar {
		background: var(--ink);
		color: var(--bone);
		border: 2px solid var(--ink);
		padding: 0.55rem 0.75rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.osc-tag {
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		color: oklch(0.75 0.008 90);
	}

	.osc-svg {
		width: 100%;
		height: 44px;
		display: block;
	}

	.osc-mid {
		stroke: oklch(0.91 0.008 90 / 0.18);
		stroke-width: 1;
		stroke-dasharray: 4 4;
	}

	.osc-wave {
		fill: none;
		stroke: var(--orange);
		stroke-width: 2.5;
		stroke-linejoin: miter;
	}

	.pad-grid {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 6px;
		padding: 0.65rem;
		background: var(--bone-deep);
		border: 2px solid var(--ink);
	}

	.matrix-pad {
		min-width: 44px;
		min-height: 48px;
		border: none;
		background: transparent;
		color: var(--bone);
		display: flex;
		align-items: stretch;
		justify-content: stretch;
		font-size: 0.68rem;
		font-weight: 700;
		cursor: pointer;
		padding: 0;
	}

	.pad-core {
		flex: 1;
		border: 2px solid var(--ink);
		background: var(--charcoal);
		display: grid;
		place-items: center;
		will-change: transform;
	}

	.matrix-pad.is-origin .pad-core {
		background: var(--orange);
		color: oklch(0.98 0.005 90);
	}

	.pad-code {
		pointer-events: none;
	}

	.hardware-chassis {
		flex: 1;
		display: flex;
		flex-direction: column;
		width: 100%;
		max-width: 1320px;
		margin-inline: auto;
		background: var(--bone);
		border-inline: 2px solid var(--ink);
	}

	.console-body {
		flex: 1;
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.hardware-strip {
		background: var(--bone-deep);
		border-top: 2px solid var(--ink);
		padding: 0.95rem 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.hw-bank {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.hw-label {
		font-size: 0.6rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.hw-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.seg-btn,
	.transport-btn {
		flex: 1 1 auto;
		min-height: 44px;
		padding: 0.45rem 0.65rem;
		border: 2px solid var(--ink);
		background: var(--bone);
		color: var(--ink);
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.seg-btn.is-active {
		background: var(--orange);
		color: oklch(0.98 0.005 90);
	}

	.transport-btn {
		background: var(--ink);
		color: var(--bone);
	}

	@media (hover: hover) and (pointer: fine) {
		.matrix-pad:not(.is-origin):hover .pad-core {
			background: oklch(0.32 0.01 255);
		}

		.seg-btn:not(.is-active):hover {
			background: oklch(0.82 0.01 88);
		}

		.transport-btn:hover {
			background: var(--orange);
		}
	}

	@media (min-width: 768px) {
		.deck-bar {
			padding: 0.9rem 1.75rem;
		}

		.console-body {
			padding: 1.5rem 1.75rem;
		}

		.pad-grid {
			grid-template-columns: repeat(8, minmax(0, 1fr));
			gap: 10px;
			padding: 1rem;
		}
	}

	@media (min-width: 1100px) {
		.brutalist-deck {
			height: 100dvh;
			max-height: 100dvh;
			padding: 1.25rem;
			background: oklch(0.84 0.008 90);
		}

		.hardware-chassis {
			border: 2px solid var(--ink);
			box-shadow: 0 24px 60px oklch(0.14 0.006 255 / 0.14);
			min-height: 0;
		}

		.pad-grid {
			flex: 1;
			align-content: center;
		}

		.matrix-pad {
			aspect-ratio: auto;
			min-height: 76px;
		}

		.hardware-strip {
			padding: 1rem 1.75rem;
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
			gap: 1.5rem;
		}

		.hw-row {
			flex-wrap: nowrap;
		}

		.seg-btn,
		.transport-btn {
			flex: 0 0 auto;
		}
	}
</style>
