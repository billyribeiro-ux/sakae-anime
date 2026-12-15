<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import Lenis from 'lenis';
	import Tempus from 'tempus';
	import type { Attachment } from 'svelte/attachments';

	interface ReelCue {
		readonly id: string;
		readonly reelNo: string;
		readonly title: string;
		readonly year: number;
		readonly stock: string;
		readonly timecode: string;
		readonly aspect: '1.37:1' | '1.85:1' | '2.39:1';
		readonly restorationNote: string;
		readonly contrastLuma: string;
	}

	const REELS: readonly ReelCue[] = [
		{
			id: 'sh-01',
			reelNo: 'REEL 01',
			title: 'Harbor Fog at Pier Nine',
			year: 1954,
			stock: 'Kodak Plus-X 5231',
			timecode: '00:14:08:19',
			aspect: '1.37:1',
			restorationNote: 'Wet-gate 4K scan from original nitrate camera negative; splice marks preserved.',
			contrastLuma: '14.6:1'
		},
		{
			id: 'sh-02',
			reelNo: 'REEL 02',
			title: 'Midnight Switchyard No. 4',
			year: 1959,
			stock: 'Ilford FP3 35mm',
			timecode: '00:38:51:04',
			aspect: '1.85:1',
			restorationNote: 'Optical soundtrack re-recorded via laser reader; silver retention calibrated to D-max 2.18.',
			contrastLuma: '15.2:1'
		},
		{
			id: 'sh-03',
			reelNo: 'REEL 03',
			title: 'Rain Over Gare du Nord',
			year: 1962,
			stock: 'Eastman Double-X 5222',
			timecode: '01:02:17:22',
			aspect: '2.39:1',
			restorationNote: 'Anamorphic squeeze corrected optically; shadow toe lifted 6% without crushing grain.',
			contrastLuma: '13.9:1'
		},
		{
			id: 'sh-04',
			reelNo: 'REEL 04',
			title: 'Last Ferry to Trieste',
			year: 1966,
			stock: 'Agfa Gevapan 36',
			timecode: '01:26:44:11',
			aspect: '1.85:1',
			restorationNote: 'Duplicate fine-grain master positive stabilized; flicker compensation locked at 24.000 fps.',
			contrastLuma: '14.8:1'
		}
	];

	type GateAspect = '1.37:1' | '1.85:1' | '2.39:1';
	const ASPECTS: readonly GateAspect[] = ['1.37:1', '1.85:1', '2.39:1'];

	let selectedReelId = $state<string>(REELS[0].id);
	let activeAspect = $state<GateAspect>('1.85:1');
	let frameCount = $state<number>(20371);
	let reducedMotion = $state<boolean>(false);

	const activeReel = $derived(REELS.find((r) => r.id === selectedReelId) ?? REELS[0]);

	const gateHeightPct = $derived.by(() => {
		if (activeAspect === '2.39:1') return 62;
		if (activeAspect === '1.85:1') return 78;
		return 92;
	});

	const noirStageAttachment: Attachment<HTMLElement> = (node) => {
		const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mql.matches;

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mql.addEventListener('change', onMotionChange);

		let ctx: gsap.Context | null = null;
		let lenis: Lenis | null = null;
		let unsubscribeTempus: (() => void) | null = null;
		let lastTick = 0;

		if (!reducedMotion) {
			ctx = gsap.context(() => {
				const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
				tl.from('.noir-reveal', {
					y: 26,
					opacity: 0,
					duration: 0.8,
					stagger: 0.09
				})
					.from(
						'.sprocket-hole',
						{
							scaleY: 0,
							opacity: 0,
							duration: 0.5,
							stagger: 0.03
						},
						0.2
					)
					.from(
						'.cue-row',
						{
							x: -18,
							opacity: 0,
							duration: 0.6,
							stagger: 0.07
						},
						0.35
					);

				gsap.to('.shutter-beam', {
					xPercent: 180,
					duration: 2.8,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);

			lenis = new Lenis({
				duration: 1.1,
				smoothWheel: true,
				autoRaf: false
			});

			Tempus.play();
			unsubscribeTempus = Tempus.add((time) => {
				lenis?.raf(time);
				if (time - lastTick > 84) {
					lastTick = time;
					frameCount += 2;
				}
			});
		} else {
			Tempus.pause();
		}

		return () => {
			mql.removeEventListener('change', onMotionChange);
			unsubscribeTempus?.();
			Tempus.pause();
			lenis?.destroy();
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="noir-shell" {@attach noirStageAttachment}>
	<header class="vault-header noir-reveal">
		<div class="vault-brand">
			<span class="safelight-badge" aria-hidden="true"></span>
			<div>
				<p class="vault-name">SILVERHALIDE ARCHIVE</p>
				<p class="vault-sub">35MM NITRATE &amp; SAFETY VAULT · SCREENING ROOM B</p>
			</div>
		</div>
		<div class="vault-status" aria-label="Projection speed and frame counter">
			<span class="status-pill">24.000 FPS</span>
			<span class="status-frame">FRM {String(frameCount).padStart(6, '0')}</span>
		</div>
	</header>

	<section class="screening-grid" aria-labelledby="noir-heading">
		<div class="editorial-column noir-reveal">
			<p class="eyebrow">RESTORATION CUE SHEET · HIGH-CONTRAST SILVER GELATIN</p>
			<h1 id="noir-heading" class="noir-title">
				Shadow Detail,<br />
				<span class="amber-accent">Calibrated in Light.</span>
			</h1>
			<p class="noir-lead">
				Every projection gate, SMPTE timecode, and nitrate splice log is calibrated against a true
				deep-black optical ground for silver-gelatin tonal fidelity and glare-free amber safelight
				booth monitoring.
			</p>

			<div class="gate-controls" role="group" aria-label="Projection gate aspect ratio">
				<span class="control-label">GATE MASK</span>
				<div class="aspect-buttons">
					{#each ASPECTS as ratio (ratio)}
						<button
							type="button"
							class="aspect-btn"
							class:is-active={activeAspect === ratio}
							aria-pressed={activeAspect === ratio}
							onclick={() => {
								activeAspect = ratio;
							}}
						>
							{ratio}
						</button>
					{/each}
				</div>
			</div>
		</div>

		<section class="film-monitor noir-reveal" aria-label="35mm projection gate preview">
			<div class="sprocket-rail" aria-hidden="true">
				{#each [0, 1, 2, 3, 4, 5, 6, 7] as idx (idx)}
					<span class="sprocket-hole"></span>
				{/each}
			</div>

			<div class="gate-viewport">
				<div class="shutter-beam" aria-hidden="true"></div>
				<div class="aperture-frame" style:height={`${gateHeightPct}%`}>
					<div class="frame-scrim">
						<div class="frame-top-hud">
							<span class="hud-chip">{activeReel.reelNo}</span>
							<span class="hud-chip">{activeAspect}</span>
							<span class="hud-chip">CONTRAST {activeReel.contrastLuma}</span>
						</div>

						<div class="frame-center">
							<p class="frame-stock">{activeReel.stock} · {activeReel.year}</p>
							<h2 class="frame-title">{activeReel.title}</h2>
						</div>

						<div class="frame-bottom-hud">
							<span class="timecode-readout">TC {activeReel.timecode}</span>
							<span class="dmax-readout">D-MAX 2.18</span>
						</div>
					</div>
				</div>
			</div>

			<div class="sprocket-rail" aria-hidden="true">
				{#each [0, 1, 2, 3, 4, 5, 6, 7] as idx (idx)}
					<span class="sprocket-hole"></span>
				{/each}
			</div>
		</section>
	</section>

	<section class="cue-ledger" aria-labelledby="cue-heading">
		<div class="ledger-head">
			<h2 id="cue-heading" class="ledger-title">ARCHIVAL REEL CUE LOG</h2>
			<p class="ledger-note">{activeReel.restorationNote}</p>
		</div>

		<div class="cue-list" role="list">
			{#each REELS as reel (reel.id)}
				{const isSelected = $derived(reel.id === selectedReelId)}
				<button
					type="button"
					class="cue-row"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedReelId = reel.id;
						activeAspect = reel.aspect;
					}}
				>
					<span class="cue-id">{reel.reelNo}</span>
					<span class="cue-title">{reel.title}</span>
					<span class="cue-stock">{reel.stock}</span>
					<span class="cue-tc">{reel.timecode}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.008 260);
		color: oklch(0.94 0.012 88);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.noir-shell {
		--bg: oklch(0.11 0.008 260);
		--surface: oklch(0.16 0.009 260);
		--surface-raised: oklch(0.2 0.01 260);
		--ink: oklch(0.95 0.012 88);
		--ink-secondary: oklch(0.79 0.014 88);
		--amber: oklch(0.78 0.16 70);
		--border-crisp: oklch(0.95 0.012 88 / 0.24);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 3.5rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: radial-gradient(
			circle at 75% 15%,
			oklch(0.2 0.025 70 / 0.35),
			var(--bg) 55%
		);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 1.75rem;
	}

	.vault-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--border-crisp);
	}

	.vault-brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.safelight-badge {
		width: 0.75rem;
		height: 0.75rem;
		border-radius: 999px;
		background: var(--amber);
		box-shadow: 0 0 14px oklch(0.78 0.16 70 / 0.65);
		flex-shrink: 0;
	}

	.vault-name {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.vault-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--ink-secondary);
	}

	.vault-status {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
		font-variant-numeric: tabular-nums;
	}

	.status-pill {
		padding: 0.3rem 0.6rem;
		border: 1px solid var(--amber);
		color: var(--amber);
		background: oklch(0.78 0.16 70 / 0.12);
	}

	.status-frame {
		color: var(--ink);
		padding: 0.3rem 0.6rem;
		border: 1px solid var(--border-crisp);
		background: var(--surface);
	}

	.screening-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.75rem;
		align-items: center;
	}

	.editorial-column {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		min-width: 0;
	}

	.eyebrow {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		letter-spacing: 0.12em;
		color: var(--amber);
	}

	.noir-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(2.5rem, 9.5vw, 4.6rem);
		font-weight: 400;
		line-height: 1.02;
		letter-spacing: -0.02em;
		color: var(--ink);
	}

	.amber-accent {
		color: var(--amber);
		font-style: italic;
	}

	.noir-lead {
		margin: 0;
		max-width: 50ch;
		font-size: 1rem;
		line-height: 1.6;
		color: var(--ink-secondary);
	}

	.gate-controls {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding-top: 0.25rem;
	}

	.control-label {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--ink-secondary);
	}

	.aspect-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.aspect-btn {
		min-width: 48px;
		min-height: 48px;
		padding: 0 1rem;
		border: 1px solid var(--border-crisp);
		background: var(--surface);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
		font-variant-numeric: tabular-nums;
		cursor: pointer;
		transition:
			background-color 160ms ease,
			border-color 160ms ease,
			color 160ms ease;
	}

	.aspect-btn.is-active {
		background: var(--amber);
		border-color: var(--amber);
		color: oklch(0.11 0.008 260);
		font-weight: 700;
	}

	.aspect-btn:focus-visible,
	.cue-row:focus-visible {
		outline: 2px solid var(--amber);
		outline-offset: 2px;
	}

	.film-monitor {
		background: oklch(0.08 0.005 260);
		border: 1px solid var(--border-crisp);
		padding: 0.875rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		min-width: 0;
	}

	.sprocket-rail {
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: 0.5rem;
		padding: 0 0.25rem;
	}

	.sprocket-hole {
		height: 0.55rem;
		border-radius: 2px;
		background: oklch(0.24 0.01 260);
		border: 1px solid oklch(0.95 0.012 88 / 0.18);
	}

	.gate-viewport {
		position: relative;
		height: 17.5rem;
		background: linear-gradient(
			135deg,
			oklch(0.14 0.01 260),
			oklch(0.22 0.015 70 / 0.65) 48%,
			oklch(0.1 0.006 260)
		);
		border: 1px solid oklch(0.95 0.012 88 / 0.28);
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.75rem;
		box-sizing: border-box;
	}

	.shutter-beam {
		position: absolute;
		inset: 0 auto 0 -45%;
		width: 42%;
		background: linear-gradient(
			90deg,
			transparent,
			oklch(0.95 0.012 88 / 0.11),
			transparent
		);
		pointer-events: none;
		will-change: transform;
	}

	.aperture-frame {
		position: relative;
		width: 100%;
		border: 1px solid var(--amber);
		background: oklch(0.09 0.006 260 / 0.84);
		transition: height 280ms cubic-bezier(0.22, 1, 0.36, 1);
		display: flex;
	}

	.frame-scrim {
		width: 100%;
		padding: 0.875rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.5rem;
		box-sizing: border-box;
	}

	.frame-top-hud,
	.frame-bottom-hud {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.4rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-variant-numeric: tabular-nums;
	}

	.hud-chip {
		padding: 0.2rem 0.45rem;
		background: oklch(0.12 0.008 260 / 0.92);
		border: 1px solid var(--border-crisp);
		color: var(--ink);
	}

	.frame-center {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.frame-stock {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--amber);
	}

	.frame-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(1.35rem, 4.5vw, 2.15rem);
		font-weight: 400;
		line-height: 1.08;
		color: var(--ink);
	}

	.timecode-readout {
		color: var(--amber);
		font-weight: 700;
		letter-spacing: 0.06em;
	}

	.dmax-readout {
		color: var(--ink-secondary);
	}

	.cue-ledger {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		border-top: 1px solid var(--border-crisp);
		padding-top: 1.25rem;
	}

	.ledger-head {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.ledger-title {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.8rem;
		letter-spacing: 0.12em;
		color: var(--amber);
	}

	.ledger-note {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.5;
		color: var(--ink-secondary);
		max-width: 68ch;
	}

	.cue-list {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--border-crisp);
	}

	.cue-row {
		width: 100%;
		min-height: 54px;
		padding: 0.85rem 0.75rem;
		border: 0;
		border-bottom: 1px solid var(--border-crisp);
		background: var(--surface);
		color: var(--ink);
		text-align: left;
		cursor: pointer;
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr) auto;
		gap: 0.35rem 0.75rem;
		align-items: center;
		font-family: inherit;
		transition: background-color 160ms ease;
	}

	.cue-row.is-selected {
		background: var(--surface-raised);
		box-shadow: inset 4px 0 0 var(--amber);
	}

	.cue-id,
	.cue-stock,
	.cue-tc {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-variant-numeric: tabular-nums;
	}

	.cue-id {
		color: var(--amber);
		font-weight: 700;
	}

	.cue-title {
		font-weight: 600;
		font-size: 0.98rem;
	}

	.cue-stock {
		display: none;
		color: var(--ink-secondary);
	}

	.cue-tc {
		color: var(--ink);
	}

	@media (hover: hover) and (pointer: fine) {
		.aspect-btn:not(.is-active):hover {
			border-color: var(--amber);
			color: var(--amber);
		}

		.cue-row:not(.is-selected):hover {
			background: oklch(0.22 0.012 260);
		}
	}

	@media (min-width: 768px) {
		.noir-shell {
			padding: 2rem 2rem 4rem;
		}

		.gate-viewport {
			height: 21rem;
		}

		.cue-row {
			grid-template-columns: 6rem minmax(0, 1.5fr) minmax(0, 1fr) 7.5rem;
			padding: 0.95rem 1rem;
		}

		.cue-stock {
			display: block;
		}

		.cue-tc {
			text-align: right;
		}
	}

	@media (min-width: 1200px) {
		.noir-shell {
			padding: 2.5rem 3.5rem 4.5rem;
		}

		.screening-grid {
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
			gap: 2.75rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.shutter-beam {
			display: none;
		}

		.aperture-frame,
		.aspect-btn,
		.cue-row {
			transition: none;
		}
	}
</style>
