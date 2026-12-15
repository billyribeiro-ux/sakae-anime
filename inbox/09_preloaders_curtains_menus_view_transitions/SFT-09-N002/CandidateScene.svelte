<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface MonographSpread {
		id: string;
		page: string;
		title: string;
		grid: string;
		year: string;
		glyph: string;
		notes: string;
	}

	const SPREADS: MonographSpread[] = [
		{ id: 'ek-01', page: 'PP. 014—015', title: 'Raster & Proportion', grid: '12-Column Modulor', year: '1961', glyph: 'I', notes: 'Asymmetric Swiss typographic folio bound in Smyth-sewn signatures; each page turns across a 180-degree spine.' },
		{ id: 'ek-02', page: 'PP. 048—049', title: 'Akzidenz Geometrie', grid: '8-Column Baseline', year: '1967', glyph: 'II', notes: 'High-contrast vermilion index markers anchor the recto margin as the leaf sweeps through perspective.' },
		{ id: 'ek-03', page: 'PP. 112—113', title: 'Plakat Architektur', grid: '6-Column Exhibition', year: '1973', glyph: 'III', notes: 'Exhibition monograph demonstrating modular poster scaling from A4 proof to F4 Weltformat.' }
	];

	let activeSpread = $state(0);
	let turning = $state(false);
	let reducedMotion = $state(false);
	let leafEl: HTMLElement | null = null;

	const currentSpread = $derived(SPREADS[activeSpread] ?? SPREADS[0]);

	function flipToSpread(idx: number) {
		if (idx === activeSpread || turning) return;
		if (reducedMotion || !leafEl) {
			activeSpread = idx;
			return;
		}
		turning = true;
		const tl = gsap.timeline({
			onComplete: () => {
				turning = false;
			}
		});
		tl.to(leafEl, {
			rotateY: -90,
			duration: 0.36,
			ease: 'power2.in',
			onComplete: () => {
				activeSpread = idx;
			}
		}).fromTo(
			leafEl,
			{ rotateY: 90 },
			{ rotateY: 0, duration: 0.44, ease: 'power3.out' }
		);
	}

	const attachBookRig: Attachment<HTMLElement> = (node) => {
		leafEl = node.querySelector<HTMLElement>('[data-flip-leaf]');
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', onMotion);
				leafEl = null;
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			if (leafEl) {
				gsap.fromTo(
					leafEl,
					{ rotateY: -12 },
					{ rotateY: 8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }
				);
			}
		}, node);

		return () => {
			mq.removeEventListener('change', onMotion);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			leafEl = null;
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="kober-root" {@attach attachBookRig}>
	<header class="kober-bar">
		<div class="brand">
			<span class="red-box" aria-hidden="true"></span>
			<span class="brand-name">EDITION KOBER</span>
			<span class="brand-sub">MONOGRAFIE PRESS · BASEL</span>
		</div>
		<div class="hud">
			<span class="tag">{currentSpread.page}</span>
			<span class="tag red">VOL. 0{activeSpread + 1}</span>
		</div>
	</header>

	<main class="book-main">
		<div class="book-grid">
			<div class="copy-col">
				<span class="kicker">SWISS MONOGRAPH · 3D BOOK-FLIP TRANSITION</span>
				<h1 class="kober-h1">
					BOUND<br />
					FOLIO<br />
					<span class="red-txt">FLIP.</span>
				</h1>
				<p class="kober-lead">
					Select a monograph signature to turn the physical recto plate through 180° around its
					central linen binding—pairing International Style grids with crisp 3D perspective.
				</p>

				<div class="spread-tabs" role="group" aria-label="Turn to monograph spread">
					{#each SPREADS as sp, idx (sp.id)}
						{const isCurrent = $derived(idx === activeSpread)}
						<button
							type="button"
							class={['sp-btn', { active: isCurrent }]}
							onclick={() => flipToSpread(idx)}
							aria-pressed={isCurrent}
						>
							{sp.glyph} · {sp.year}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>SPREAD</dt><dd>{currentSpread.title}</dd></div>
					<div><dt>GRID</dt><dd>{currentSpread.grid}</dd></div>
					<div><dt>FOLIO</dt><dd>{currentSpread.page}</dd></div>
					<div><dt>YEAR</dt><dd>{currentSpread.year}</dd></div>
				</dl>
			</div>

			<div class="folio-stage">
				<div class="folio-leaf" data-flip-leaf>
					<div class="leaf-top">
						<span>{currentSpread.page}</span>
						<span>{currentSpread.grid.toUpperCase()}</span>
					</div>
					<div class="leaf-center">
						<span class="roman-num">{currentSpread.glyph}</span>
						<h2 class="leaf-title">{currentSpread.title}</h2>
						<p class="leaf-notes">{currentSpread.notes}</p>
					</div>
					<div class="leaf-foot">
						<span>EDITION KOBER · BASEL</span>
						<span>{currentSpread.year}</span>
					</div>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.kober-root {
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

	.kober-bar {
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

	.red-box {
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

	.book-main {
		padding: 1.5rem 1rem 3rem;
	}

	.book-grid {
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

	.kober-h1 {
		margin: 0;
		font-weight: 900;
		font-size: clamp(2.8rem, 8.2vw, 5.9rem);
		line-height: 0.88;
		letter-spacing: -0.04em;
		min-height: 2.75em;
	}

	.red-txt {
		color: var(--red);
	}

	.kober-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.6em;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.spread-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.sp-btn {
		min-height: 44px;
		padding: 0.6rem 1rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.sp-btn.active {
		background: var(--ink);
		color: var(--paper);
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--ink);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.15rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.folio-stage {
		perspective: 1500px;
		padding: 1rem;
		border: 2px solid var(--ink);
		background: var(--paper-alt);
	}

	.folio-leaf {
		min-height: 360px;
		padding: 1.35rem;
		border: 2px solid var(--ink);
		border-left: 8px solid var(--red);
		background: var(--paper);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		transform-origin: left center;
		box-shadow: 18px 20px 44px oklch(13% 0.01 260 / 0.14);
		will-change: transform;
	}

	.leaf-top,
	.leaf-foot {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		font-weight: 700;
	}

	.leaf-center {
		margin: 1.25rem 0;
	}

	.roman-num {
		display: block;
		font-size: clamp(4.2rem, 10vw, 6.8rem);
		font-weight: 900;
		line-height: 0.85;
		color: var(--red);
		margin-bottom: 0.75rem;
	}

	.leaf-title {
		margin: 0 0 0.55rem;
		font-size: clamp(1.6rem, 3vw, 2.3rem);
		font-weight: 800;
	}

	.leaf-notes {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.5;
		max-width: 44ch;
	}

	@media (min-width: 768px) {
		.kober-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: inline;
		}

		.book-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.kober-bar {
			padding: 0 2.5rem;
		}

		.book-main {
			min-height: calc(100dvh - 58px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.book-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.folio-leaf {
			min-height: 460px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.folio-leaf {
			transform: none !important;
		}
	}
</style>
