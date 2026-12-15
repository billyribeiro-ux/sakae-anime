<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface PaperSheet {
		id: string;
		kanji: string;
		name: string;
		gsm: string;
		fiber: string;
		notes: string;
	}

	const SHEETS: PaperSheet[] = [
		{ id: 'kp-01', kanji: '楮', name: 'Kozo Translucent 32', gsm: '32 g/m²', fiber: 'Mulberry Inner Bark', notes: 'Translucent shoji lattice screen glides horizontally to unveil hand-laid Echizen washi sheets.' },
		{ id: 'kp-02', kanji: '雁', name: 'Gampi Silk 48', gsm: '48 g/m²', fiber: 'Wild Mountain Gampi', notes: 'Lustrous archival paper pressed on cedar drying boards with natural deckle margins.' },
		{ id: 'kp-03', kanji: '三', name: 'Mitsumata Ivory 64', gsm: '64 g/m²', fiber: 'Three-Forked Bark', notes: 'Warm ivory rag sheet engineered for woodblock edition printing and quiet screen partitions.' }
	];

	let activeSheet = $state(0);
	let shojiOffset = $state(22);
	let reducedMotion = $state(false);
	const shojiProxy = { x: 22 };

	const currentSheet = $derived(SHEETS[activeSheet] ?? SHEETS[0]);

	function slideShoji(idx: number) {
		if (idx === activeSheet) return;
		if (reducedMotion) {
			activeSheet = idx;
			return;
		}
		gsap.killTweensOf(shojiProxy);
		const tl = gsap.timeline();
		tl.to(shojiProxy, {
			x: 0,
			duration: 0.36,
			ease: 'power2.inOut',
			onUpdate: () => {
				shojiOffset = Math.round(shojiProxy.x);
			},
			onComplete: () => {
				activeSheet = idx;
			}
		}).to(shojiProxy, {
			x: 68,
			duration: 0.55,
			ease: 'power3.out',
			onUpdate: () => {
				shojiOffset = Math.round(shojiProxy.x);
			}
		});
	}

	const attachShoji: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			shojiOffset = 88;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			gsap.to(shojiProxy, {
				x: 64,
				duration: 2.8,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					shojiOffset = Math.round(shojiProxy.x);
				}
			});
		}, node);

		return () => {
			mq.removeEventListener('change', onMotion);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="koto-root" {@attach attachShoji}>
	<header class="koto-bar">
		<div class="brand">
			<span class="seal" aria-hidden="true">紙</span>
			<div>
				<span class="brand-name">Koto Paperworks</span>
				<span class="brand-sub">ECHIZEN WASHI MILL · FUKUI</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">OPEN {shojiOffset}%</span>
			<span class="chip warm">{currentSheet.gsm}</span>
		</div>
	</header>

	<main class="koto-main">
		<div class="koto-grid">
			<div class="copy-col">
				<span class="kicker">CEDAR LATTICE · SHOJI SLIDE VIEW TRANSITION</span>
				<h1 class="koto-h1">
					Shoji<br />
					<em>Washi</em><br />
					Partitions.
				</h1>
				<p class="koto-lead">
					Select a hand-laid paper grade to slide the translucent cedar-lattice shoji screen closed
					and open—diffusing warm light across kozo and gampi fibers.
				</p>

				<div class="tabs" role="group" aria-label="Select washi paper sheet">
					{#each SHEETS as sh, idx (sh.id)}
						{const isCurrent = $derived(idx === activeSheet)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => slideShoji(idx)}
							aria-pressed={isCurrent}
						>
							<span>{sh.kanji}</span>
							<span>{sh.gsm}</span>
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>SHEET</dt><dd>{currentSheet.name}</dd></div>
					<div><dt>WEIGHT</dt><dd>{currentSheet.gsm}</dd></div>
					<div><dt>FIBER</dt><dd>{currentSheet.fiber}</dd></div>
					<div><dt>SLIDE</dt><dd>{shojiOffset}%</dd></div>
				</dl>
			</div>

			<div class="shoji-stage">
				<div class="washi-plate">
					<span class="big-kanji">{currentSheet.kanji}</span>
					<div class="plate-info">
						<h2>{currentSheet.name}</h2>
						<p>{currentSheet.notes}</p>
					</div>
				</div>
				<div class="shoji-screen" style:transform="translateX({shojiOffset}%)" aria-hidden="true">
					<div class="lattice-grid"></div>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.koto-root {
		--bg: oklch(93.8% 0.013 84);
		--panel: oklch(89.5% 0.016 80);
		--ink: oklch(19% 0.014 62);
		--ink-muted: oklch(44% 0.015 65);
		--cedar: oklch(48% 0.075 56);
		--rule: oklch(19% 0.014 62 / 0.16);
		--font-serif: 'Newsreader Variable', 'Newsreader', Georgia, serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.koto-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(93.8% 0.013 84 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.seal {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border: 1.5px solid var(--cedar);
		color: var(--cedar);
		font-family: var(--font-serif);
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.2rem;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.hud {
		display: flex;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.chip.warm {
		border-color: var(--cedar);
		color: var(--cedar);
	}

	.koto-main {
		padding: 1.5rem 1rem 3rem;
	}

	.koto-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.copy-col {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--cedar);
	}

	.koto-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.6rem, 6.2vw, 5rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.koto-h1 em {
		font-style: italic;
		color: var(--cedar);
	}

	.koto-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tab-btn {
		min-height: 44px;
		padding: 0 0.9rem;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--bg);
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.85rem;
	}

	.shoji-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--cedar);
		background: var(--panel);
		overflow: hidden;
	}

	.washi-plate {
		position: absolute;
		inset: 0;
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.big-kanji {
		font-family: var(--font-serif);
		font-size: clamp(4.5rem, 11vw, 7rem);
		line-height: 1;
		color: var(--cedar);
		opacity: 0.35;
	}

	.plate-info h2 {
		margin: 0 0 0.4rem;
		font-family: var(--font-serif);
		font-size: 1.8rem;
		font-weight: 400;
	}

	.plate-info p {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 42ch;
	}

	.shoji-screen {
		position: absolute;
		inset: 0;
		background: oklch(96% 0.01 84 / 0.88);
		border-left: 6px solid var(--cedar);
		pointer-events: none;
		will-change: transform;
	}

	.lattice-grid {
		width: 100%;
		height: 100%;
		background-image:
			linear-gradient(to right, oklch(48% 0.075 56 / 0.35) 2px, transparent 2px),
			linear-gradient(to bottom, oklch(48% 0.075 56 / 0.35) 2px, transparent 2px);
		background-size: 64px 80px;
	}

	@media (min-width: 768px) {
		.koto-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.koto-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.koto-bar {
			padding: 0 2.5rem;
		}

		.koto-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.koto-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.shoji-stage {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.shoji-screen {
			display: none;
		}
	}
</style>
