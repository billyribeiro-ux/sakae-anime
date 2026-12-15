<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface IndexItem {
		id: string;
		no: string;
		title: string;
		category: string;
		year: string;
		notes: string;
	}

	const ITEMS: IndexItem[] = [
		{ id: 'bb-01', no: '01', title: 'Bogen System A4', category: 'GRID ARCHITECTURE', year: '2026', notes: 'Native document.startViewTransition morphs Swiss editorial index cards cleanly between list and detail states.' },
		{ id: 'bb-02', no: '02', title: 'Rhein Plakat 128', category: 'EXHIBITION POSTER', year: '2025', notes: 'Named view-transition-name anchors preserve geometric continuity across vermilion headline rules.' },
		{ id: 'bb-03', no: '03', title: 'Katalog Modular', category: 'BOOK DESIGN', year: '2024', notes: 'Zero-flash state transition with graceful fallback when View Transitions API or motion is disabled.' }
	];

	let activeIdx = $state(0);
	let pulseOffset = $state(0);
	let reducedMotion = $state(false);

	const currentItem = $derived(ITEMS[activeIdx] ?? ITEMS[0]);

	function switchWithViewTransition(idx: number) {
		if (idx === activeIdx) return;
		const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
		if (!reducedMotion && typeof doc.startViewTransition === 'function') {
			doc.startViewTransition(() => {
				activeIdx = idx;
			});
		} else {
			activeIdx = idx;
		}
	}

	const attachIndexRig: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const proxy = { x: 0 };
		const ctx = gsap.context(() => {
			gsap.to(proxy, {
				x: 100,
				duration: 2.6,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					pulseOffset = Math.round(proxy.x);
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

<div class="bogen-root" {@attach attachIndexRig}>
	<header class="bogen-bar">
		<div class="brand">
			<span class="red-sq" aria-hidden="true"></span>
			<span class="brand-name">BASLER BOGEN</span>
			<span class="brand-sub">EDITORIAL INDEX · BASEL</span>
		</div>
		<div class="hud">
			<span class="tag">VT API READY</span>
			<span class="tag red">ITEM {currentItem.no}</span>
		</div>
	</header>

	<main class="bogen-main">
		<div class="bogen-grid">
			<div class="copy-col">
				<span class="kicker">NATIVE PLATFORM API · VIEW TRANSITION INDEX</span>
				<h1 class="bogen-h1">
					VIEW<br />
					INDEX<br />
					<span class="red-txt">MORPH.</span>
				</h1>
				<p class="bogen-lead">
					Select any monograph entry to trigger native document.startViewTransition—morphing the
					editorial hero card and vermilion index rule with browser-composited smoothness.
				</p>

				<div class="index-list" role="group" aria-label="Switch editorial index item">
					{#each ITEMS as item, idx (item.id)}
						{const isCurrent = $derived(idx === activeIdx)}
						<button
							type="button"
							class={['idx-row', { active: isCurrent }]}
							onclick={() => switchWithViewTransition(idx)}
							aria-pressed={isCurrent}
						>
							<span class="ir-no">{item.no}</span>
							<strong>{item.title}</strong>
							<span class="ir-cat">{item.category}</span>
						</button>
					{/each}
				</div>
			</div>

			<div class="vt-stage">
				<article class="vt-card">
					<div class="vt-head">
						<span>{currentItem.category}</span>
						<span>{currentItem.year}</span>
					</div>
					<div class="vt-num">{currentItem.no}</div>
					<h2>{currentItem.title}</h2>
					<p>{currentItem.notes}</p>
					<div class="vt-meter" aria-hidden="true">
						<span style:width="{pulseOffset}%"></span>
					</div>
				</article>
			</div>
		</div>
	</main>
</div>

<style>
	.bogen-root {
		--paper: oklch(96% 0.009 88);
		--paper-alt: oklch(92% 0.012 85);
		--ink: oklch(13% 0.01 260);
		--ink-muted: oklch(40% 0.012 260);
		--red: oklch(57% 0.22 27);
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--paper);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.bogen-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 58px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(96% 0.009 88 / 0.92);
		border-bottom: 2px solid var(--ink);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.red-sq {
		width: 14px;
		height: 14px;
		background: var(--red);
		flex-shrink: 0;
	}

	.brand-name {
		font-weight: 800;
		font-size: 0.92rem;
		letter-spacing: 0.06em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--ink-muted);
	}

	.hud {
		display: flex;
		gap: 0.45rem;
	}

	.tag {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--ink);
	}

	.tag.red {
		background: var(--red);
		border-color: var(--red);
		color: var(--paper);
		font-weight: 700;
	}

	.bogen-main {
		padding: 1.5rem 1rem 3rem;
	}

	.bogen-grid {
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
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		color: var(--red);
		font-weight: 700;
	}

	.bogen-h1 {
		margin: 0;
		font-weight: 900;
		font-size: clamp(2.8rem, 8vw, 5.8rem);
		line-height: 0.88;
		letter-spacing: -0.04em;
		min-height: 2.75em;
	}

	.red-txt {
		color: var(--red);
	}

	.bogen-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.6em;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.index-list {
		display: flex;
		flex-direction: column;
		border-top: 2px solid var(--ink);
	}

	.idx-row {
		min-height: 54px;
		padding: 0.75rem 0.65rem;
		background: transparent;
		border: 0;
		border-bottom: 1px solid var(--ink);
		color: var(--ink);
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
		cursor: pointer;
		text-align: left;
	}

	.idx-row.active {
		background: var(--ink);
		color: var(--paper);
	}

	.ir-no {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		color: var(--red);
		font-weight: 700;
	}

	.idx-row strong {
		flex: 1;
		font-size: 1rem;
	}

	.ir-cat {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		opacity: 0.78;
	}

	.vt-stage {
		padding: 1rem;
		border: 2px solid var(--ink);
		background: var(--paper-alt);
	}

	.vt-card {
		min-height: 360px;
		padding: 1.4rem;
		border: 2px solid var(--ink);
		background: var(--paper);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.85rem;
		view-transition-name: bogen-active-card;
	}

	.vt-head {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--red);
		font-weight: 700;
	}

	.vt-num {
		font-size: clamp(4.5rem, 11vw, 7.5rem);
		font-weight: 900;
		line-height: 0.85;
		letter-spacing: -0.05em;
	}

	.vt-card h2 {
		margin: 0;
		font-size: clamp(1.6rem, 3vw, 2.3rem);
		font-weight: 800;
	}

	.vt-card p {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.5;
	}

	.vt-meter {
		height: 4px;
		background: oklch(13% 0.01 260 / 0.14);
		overflow: hidden;
	}

	.vt-meter span {
		display: block;
		height: 100%;
		background: var(--red);
	}

	@media (min-width: 768px) {
		.bogen-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: inline;
		}

		.bogen-main {
			padding: 2rem 1.75rem 3.5rem;
		}
	}

	@media (min-width: 1200px) {
		.bogen-bar {
			padding: 0 2.5rem;
		}

		.bogen-main {
			min-height: calc(100dvh - 58px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.bogen-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.vt-card {
			min-height: 460px;
		}
	}
</style>
