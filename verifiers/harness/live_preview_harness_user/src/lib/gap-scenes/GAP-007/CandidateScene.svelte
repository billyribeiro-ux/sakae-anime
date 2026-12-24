<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import lottie, { type AnimationDirection, type AnimationItem } from 'lottie-web';
	import { createCeramicLottieData } from './ceramicLottieData';

	interface FiringChapter {
		id: string;
		kanji: string;
		label: string;
		temp: string;
		segment: [number, number];
		note: string;
	}

	const CHAPTERS: readonly FiringChapter[] = [
		{
			id: 'full',
			kanji: '全',
			label: 'Full Cycle',
			temp: '1,240 °C',
			segment: [0, 180],
			note: 'Complete stoneware firing, glaze vapor reduction, and 24k urushi kintsugi joinery.'
		},
		{
			id: 'throw',
			kanji: '轆',
			label: 'Wheel Throw',
			temp: '22 °C',
			segment: [0, 60],
			note: 'Hand-centering Shigaraki stoneware clay on a slow kick-wheel plinth.'
		},
		{
			id: 'glaze',
			kanji: '窯',
			label: 'Kiln Glaze',
			temp: '1,240 °C',
			segment: [60, 120],
			note: 'Wood-ash atmosphere vitrifies iron-rich slip into matte charcoal stoneware.'
		},
		{
			id: 'kintsugi',
			kanji: '金',
			label: 'Kintsugi Seam',
			temp: '28 °C',
			segment: [120, 180],
			note: 'Raw urushi lacquer dusted with 24k gold powder honors the vessel fracture.'
		}
	];

	const SPEEDS: readonly number[] = [0.5, 1, 1.75];

	let activeChapter = $state(0);
	let currentFrame = $state(0);
	let totalFrames = $state(180);
	let isPlaying = $state(true);
	let speed = $state(1);
	let direction = $state<AnimationDirection>(1);
	let reducedMotion = $state(false);

	const chapterMeta = $derived(CHAPTERS[activeChapter] ?? CHAPTERS[0]);

	interface LottieController {
		selectChapter: (idx: number) => void;
		scrubFrame: (frame: number) => void;
		togglePlay: () => void;
		setSpeed: (s: number) => void;
		toggleDirection: () => void;
	}

	let ctrl: LottieController | null = null;

	const attachLottieStage: Attachment<HTMLDivElement> = (container) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const animData = createCeramicLottieData();
		const anim: AnimationItem = lottie.loadAnimation({
			container,
			renderer: 'svg',
			loop: true,
			autoplay: !reducedMotion,
			animationData: animData
		});

		totalFrames = animData.op;

		if (reducedMotion) {
			anim.goToAndStop(142, true);
			currentFrame = 142;
			isPlaying = false;
		} else {
			anim.goToAndPlay(18, true);
			isPlaying = true;
		}

		let frameThrottle = 0;
		const onEnterFrame = () => {
			frameThrottle += 1;
			if (frameThrottle % 3 === 0) {
				currentFrame = Math.round(anim.currentRawFrame);
			}
		};
		anim.addEventListener('enterFrame', onEnterFrame);

		ctrl = {
			selectChapter: (idx) => {
				const chap = CHAPTERS[idx] ?? CHAPTERS[0];
				if (reducedMotion) {
					const mid = Math.round((chap.segment[0] + chap.segment[1]) / 2);
					anim.goToAndStop(mid, true);
					currentFrame = mid;
					return;
				}
				anim.playSegments(chap.segment, true);
				isPlaying = true;
			},
			scrubFrame: (frame) => {
				anim.goToAndStop(frame, true);
				currentFrame = Math.round(frame);
				isPlaying = false;
			},
			togglePlay: () => {
				if (reducedMotion) return;
				if (isPlaying) {
					anim.pause();
					isPlaying = false;
				} else {
					anim.play();
					isPlaying = true;
				}
			},
			setSpeed: (s) => {
				anim.setSpeed(s);
			},
			toggleDirection: () => {
				const nextDir: AnimationDirection = direction === 1 ? -1 : 1;
				direction = nextDir;
				anim.setDirection(nextDir);
			}
		};

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			if (reducedMotion) {
				anim.goToAndStop(142, true);
				currentFrame = 142;
				isPlaying = false;
			} else {
				anim.play();
				isPlaying = true;
			}
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			mq.removeEventListener('change', onMotionChange);
			ctrl = null;
			anim.removeEventListener('enterFrame', onEnterFrame);
			anim.stop();
			anim.destroy();
		};
	};

	function chooseChapter(idx: number) {
		activeChapter = idx;
		ctrl?.selectChapter(idx);
	}

	function chooseSpeed(s: number) {
		speed = s;
		ctrl?.setSpeed(s);
	}

	function handleScrub(ev: Event) {
		const input = ev.currentTarget as HTMLInputElement;
		const val = Number.parseFloat(input.value);
		if (!Number.isNaN(val)) {
			ctrl?.scrubFrame(val);
		}
	}
</script>

<main class="wabi-shell">
	<header class="wabi-header">
		<div class="studio-mark">
			<span class="hanko" aria-hidden="true">窯</span>
			<span class="studio-name">KILN &amp; KINTSUGI STUDIO</span>
			<span class="sep">/</span>
			<span class="studio-sub">KYOTO CERAMIC MONOGRAPH</span>
		</div>
		<div class="frame-readout mono">
			<span>FRAME {String(currentFrame).padStart(3, '0')} / {totalFrames}</span>
			<span class="sep">·</span>
			<span class="gold">{chapterMeta.temp}</span>
		</div>
	</header>

	<section class="monograph-grid" aria-label="Kyoto Ceramic Vessel Showcase">
		<div class="vessel-stage">
			<div class="stage-head">
				<div>
					<p class="eyebrow mono">KYOTO ARCHIVE · SHIGARAKI IRON CLAY &amp; URUSHI GOLD</p>
					<h1 class="vessel-title">{chapterMeta.label} — Shigaraki Chawan</h1>
				</div>
				<div class="kanji-seal" aria-hidden="true">{chapterMeta.kanji}</div>
			</div>

			<div class="lottie-frame">
				<div class="lottie-host" {@attach attachLottieStage}></div>
			</div>

			<p class="vessel-note">{chapterMeta.note}</p>
		</div>

		<aside class="craft-rail" aria-label="Ceramic Kiln Monograph Controls">
			<div class="rail-block">
				<div class="block-head">
					<span class="eyebrow mono">KILN CHAPTERS</span>
					<span class="mono gold-tag">I — IV</span>
				</div>
				<div class="chapter-list" role="tablist" aria-label="Ceramic process chapters">
					{#each CHAPTERS as chap, idx (chap.id)}
						<button
							type="button"
							role="tab"
							aria-selected={activeChapter === idx}
							class={['chapter-btn', { 'is-active': activeChapter === idx }]}
							onclick={() => chooseChapter(idx)}
						>
							<span class="chap-kanji">{chap.kanji}</span>
							<span class="chap-label">{chap.label}</span>
							<span class="mono chap-range">{chap.segment[0]}–{chap.segment[1]}</span>
						</button>
					{/each}
				</div>
			</div>

			<div class="rail-block">
				<div class="block-head">
					<span class="eyebrow mono">SEQUENCE STUDY</span>
					<span class="mono gold-tag">{currentFrame} / {totalFrames}</span>
				</div>
				<label class="scrub-wrap">
					<span class="sr-only">Scrub ceramic study sequence</span>
					<input
						type="range"
						min="0"
						max={totalFrames - 1}
						step="1"
						value={currentFrame}
						oninput={handleScrub}
						class="wabi-slider"
					/>
				</label>
				<div class="btn-row">
					<button type="button" class="craft-btn primary" onclick={() => ctrl?.togglePlay()}>
						{isPlaying ? 'STILL' : 'FLOW'}
					</button>
					<button type="button" class="craft-btn" onclick={() => ctrl?.toggleDirection()}>
						{direction === 1 ? 'FORWARD →' : '← REVERSE'}
					</button>
				</div>
			</div>

			<div class="rail-block">
				<div class="block-head">
					<span class="eyebrow mono">CADENCE</span>
					<span class="mono gold-tag">{speed}×</span>
				</div>
				<div class="speed-grid">
					{#each SPEEDS as s (s)}
						<button
							type="button"
							class={['craft-btn', { 'is-active': speed === s }]}
							onclick={() => chooseSpeed(s)}
						>
							{s}×
						</button>
					{/each}
				</div>
			</div>

			<div class="rail-block">
				<div class="block-head">
					<span class="eyebrow mono">PROVENANCE</span>
					<span class="mono gold-tag">KYOTO</span>
				</div>
				<dl class="meta-rows">
					<div class="m-row">
						<dt>CLAY BODY</dt>
						<dd class="mono">SHIGARAKI IRON</dd>
					</div>
					<div class="m-row">
						<dt>JOINERY</dt>
						<dd class="mono">24K URUSHI GOLD</dd>
					</div>
					<div class="m-row">
						<dt>FIRING</dt>
						<dd class="mono">ANAGAMA 1,280°C</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.945 0.015 84);
		color: oklch(0.21 0.01 60);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.wabi-shell {
		--washi: oklch(0.945 0.015 84);
		--clay: oklch(0.895 0.019 78);
		--sumi: oklch(0.21 0.01 60);
		--gold: oklch(0.64 0.125 78);
		--hanko: oklch(0.5 0.17 28);
		--muted: oklch(0.47 0.015 68);
		--line: oklch(0.21 0.01 60 / 0.15);
		--line-strong: oklch(0.21 0.01 60 / 0.28);

		min-height: 100dvh;
		width: 100%;
		background: var(--washi);
		color: var(--sumi);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.wabi-shell *,
	.wabi-shell *::before,
	.wabi-shell *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.gold {
		color: var(--gold);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	.wabi-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem;
		padding: 0.85rem 1rem;
		border-bottom: 1px solid var(--line-strong);
		background: var(--washi);
	}

	.studio-mark {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.76rem;
		letter-spacing: 0.1em;
		font-weight: 700;
	}

	.hanko {
		width: 1.4rem;
		height: 1.4rem;
		display: grid;
		place-items: center;
		border: 1.5px solid var(--hanko);
		color: var(--hanko);
		font-size: 0.78rem;
		font-weight: 700;
		flex-shrink: 0;
	}

	.sep {
		color: var(--muted);
	}

	.studio-sub {
		color: var(--muted);
		font-weight: 500;
	}

	.frame-readout {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.72rem;
		font-weight: 600;
	}

	.monograph-grid {
		flex: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
	}

	.vessel-stage {
		padding: 1.15rem 1rem 1.35rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		border-bottom: 1px solid var(--line-strong);
	}

	.stage-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 0.75rem;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.64rem;
		letter-spacing: 0.13em;
		color: var(--muted);
		font-weight: 600;
		text-transform: uppercase;
	}

	.vessel-title {
		margin: 0.25rem 0 0;
		font-size: clamp(1.5rem, 5vw, 2.35rem);
		line-height: 1.08;
		letter-spacing: -0.022em;
		font-weight: 500;
	}

	.kanji-seal {
		width: 44px;
		height: 44px;
		border: 1.5px solid var(--hanko);
		color: var(--hanko);
		display: grid;
		place-items: center;
		font-size: 1.3rem;
		flex-shrink: 0;
	}

	.lottie-frame {
		background: var(--clay);
		border: 1px solid var(--line-strong);
		padding: 0.75rem;
		display: grid;
		place-items: center;
		min-height: 290px;
	}

	.lottie-host {
		width: 100%;
		max-width: 540px;
		aspect-ratio: 520 / 420;
	}

	.vessel-note {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.5;
		color: var(--muted);
		max-width: 58ch;
	}

	.craft-rail {
		background: var(--clay);
		display: flex;
		flex-direction: column;
	}

	.rail-block {
		padding: 1rem;
		border-bottom: 1px solid var(--line-strong);
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.rail-block:last-child {
		border-bottom: none;
		flex: 1;
	}

	.block-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	.gold-tag {
		font-size: 0.64rem;
		font-weight: 700;
		color: var(--gold);
		letter-spacing: 0.08em;
	}

	.chapter-list {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.chapter-btn {
		min-height: 46px;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--line-strong);
		background: var(--washi);
		color: var(--sumi);
		display: grid;
		grid-template-columns: 1.6rem 1fr auto;
		align-items: center;
		gap: 0.55rem;
		text-align: left;
		cursor: pointer;
	}

	.chapter-btn.is-active {
		background: var(--sumi);
		color: var(--washi);
		border-color: var(--sumi);
	}

	.chap-kanji {
		font-size: 0.95rem;
		color: var(--gold);
	}

	.chap-label {
		font-size: 0.82rem;
		font-weight: 600;
	}

	.chap-range {
		font-size: 0.66rem;
		opacity: 0.75;
	}

	.scrub-wrap {
		display: flex;
		align-items: center;
		min-height: 44px;
	}

	.wabi-slider {
		width: 100%;
		accent-color: var(--gold);
		cursor: pointer;
	}

	.btn-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.45rem;
	}

	.speed-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.45rem;
	}

	.craft-btn {
		min-height: 44px;
		padding: 0.5rem 0.6rem;
		border: 1px solid var(--line-strong);
		background: var(--washi);
		color: var(--sumi);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		cursor: pointer;
	}

	.craft-btn.primary,
	.craft-btn.is-active {
		background: var(--sumi);
		color: var(--washi);
		border-color: var(--sumi);
	}

	.meta-rows {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.m-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		padding: 0.4rem 0;
		border-bottom: 1px solid var(--line);
		font-size: 0.72rem;
	}

	.m-row:last-child {
		border-bottom: none;
	}

	.m-row dt {
		color: var(--muted);
		font-weight: 600;
		letter-spacing: 0.08em;
	}

	.m-row dd {
		margin: 0;
		font-weight: 700;
	}

	@media (hover: hover) and (pointer: fine) {
		.chapter-btn:not(.is-active):hover,
		.craft-btn:not(.primary):not(.is-active):hover {
			background: oklch(0.86 0.02 78);
			border-color: var(--sumi);
		}
	}

	@media (min-width: 768px) {
		.wabi-header {
			padding: 0.9rem 1.75rem;
		}

		.vessel-stage {
			padding: 1.5rem 1.75rem;
		}
	}

	@media (min-width: 1200px) {
		.wabi-shell {
			height: 100dvh;
			max-height: 100dvh;
		}

		.wabi-header {
			padding: 0.85rem 2rem;
		}

		.monograph-grid {
			grid-template-columns: minmax(320px, 0.85fr) minmax(0, 1.9fr);
			min-height: 0;
		}

		.vessel-stage {
			order: 2;
			padding: 1.75rem 2.5rem;
			border-bottom: none;
			border-left: 1px solid var(--line-strong);
			justify-content: space-between;
		}

		.lottie-frame {
			flex: 1;
			min-height: 0;
		}

		.craft-rail {
			order: 1;
			background: var(--washi);
			overflow-y: auto;
		}

		.rail-block {
			padding: 0.95rem 1.35rem;
		}
	}
</style>
