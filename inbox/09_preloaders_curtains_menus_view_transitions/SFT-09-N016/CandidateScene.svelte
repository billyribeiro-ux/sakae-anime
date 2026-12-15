<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface PracticeSection {
		id: string;
		no: string;
		title: string;
		city: string;
		scope: string;
		notes: string;
	}

	const SECTIONS: PracticeSection[] = [
		{ id: 'ss-01', no: '01', title: 'Structural Pavilions', city: 'Frankfurt', scope: 'Board-Formed Concrete', notes: 'Fullscreen architectural blueprint menu overlaid on a calibrated brass structural grid.' },
		{ id: 'ss-02', no: '02', title: 'Civic Foundations', city: 'Munich', scope: 'Post-Tensioned Bridges', notes: 'Interactive elevation indices cross-fade cleanly with zero layout shift across all viewports.' },
		{ id: 'ss-03', no: '03', title: 'Material Monograph', city: 'Basel', scope: 'Brass & Aggregate', notes: 'Tactile index ledger pairing architectural section drawings with live coordinate readouts.' }
	];

	let activeSec = $state(0);
	let menuOpen = $state(false);
	let scanPos = $state(20);
	let reducedMotion = $state(false);

	const currentSec = $derived(SECTIONS[activeSec] ?? SECTIONS[0]);

	const attachBlueprint: Attachment<HTMLElement> = (node) => {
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
		const p = { x: 12 };
		const ctx = gsap.context(() => {
			gsap.to(p, {
				x: 88,
				duration: 2.5,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					scanPos = Math.round(p.x);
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

<div class="stahl-root" {@attach attachBlueprint}>
	<header class="stahl-bar">
		<div class="brand">
			<span class="brass-sq" aria-hidden="true"></span>
			<div>
				<span class="brand-name">STAHL &amp; STEIN</span>
				<span class="brand-sub">ARCHITECTURAL PRACTICE · FRANKFURT</span>
			</div>
		</div>
		<button type="button" class="menu-btn" onclick={() => (menuOpen = !menuOpen)} aria-expanded={menuOpen}>
			{menuOpen ? 'CLOSE BLUEPRINT' : 'BLUEPRINT MENU'}
		</button>
	</header>

	{#if menuOpen}
		<nav class="bp-overlay" aria-label="Stahl & Stein practice directory">
			<div class="bp-inner">
				<span class="kicker">ARCHITECTURAL INDEX · GRID OVERLAY</span>
				{#each SECTIONS as sec, idx (sec.id)}
					<button
						type="button"
						class={['bp-row', { active: idx === activeSec }]}
						onclick={() => {
							activeSec = idx;
							menuOpen = false;
						}}
					>
						<span>{sec.no}</span>
						<strong>{sec.title}</strong>
						<span>{sec.city}</span>
					</button>
				{/each}
			</div>
		</nav>
	{/if}

	<main class="stahl-main">
		<div class="stahl-grid">
			<div class="copy-col">
				<span class="kicker">ARCHITECTURAL OVERLAY · BRASS BLUEPRINT MENU</span>
				<h1 class="stahl-h1">
					Blueprint<br />
					<span class="brass-txt">Elevation</span><br />
					Menu.
				</h1>
				<p class="stahl-lead">
					A fullscreen brass-grid blueprint menu unfolds over cast-concrete elevation schematics,
					paired with a live architectural section scanline.
				</p>

				<div class="tabs" role="group" aria-label="Select architectural practice section">
					{#each SECTIONS as sec, idx (sec.id)}
						{const isCurrent = $derived(idx === activeSec)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => (activeSec = idx)}
							aria-pressed={isCurrent}
						>
							{sec.no} · {sec.city}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>DIVISION</dt><dd>{currentSec.title}</dd></div>
					<div><dt>CITY</dt><dd>{currentSec.city}</dd></div>
					<div><dt>SCOPE</dt><dd>{currentSec.scope}</dd></div>
					<div><dt>DATUM</dt><dd>+{scanPos}.0 m</dd></div>
				</dl>
			</div>

			<div class="elevation-stage">
				<svg viewBox="0 0 460 320" class="bp-svg" aria-label="{currentSec.title} elevation drawing">
					<rect width="460" height="320" fill="oklch(14% 0.008 75)" />
					<path d="M32 256 H428 M76 256 V96 H224 V256 M224 140 H384 V256" fill="none" stroke="oklch(73% 0.115 82)" stroke-width="2" />
					<line x1={32 + scanPos * 3.9} y1="24" x2={32 + scanPos * 3.9} y2="296" stroke="oklch(93% 0.01 84 / 0.55)" stroke-dasharray="4 4" />
					<circle cx={32 + scanPos * 3.9} cy="140" r="6" fill="oklch(73% 0.115 82)" />
				</svg>
				<div class="stage-foot">
					<span>{currentSec.no} · {currentSec.title.toUpperCase()}</span>
					<span>SECTION X = {scanPos}%</span>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.stahl-root {
		--bg: oklch(17% 0.008 75);
		--panel: oklch(22% 0.01 75);
		--ink: oklch(93% 0.01 84);
		--ink-muted: oklch(72% 0.012 80);
		--brass: oklch(73% 0.115 82);
		--rule: oklch(93% 0.01 84 / 0.16);
		--font-sans: 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.stahl-bar {
		position: sticky;
		top: 0;
		z-index: 40;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(17% 0.008 75 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.brass-sq {
		width: 18px;
		height: 18px;
		border: 2px solid var(--brass);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: 0.08em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.menu-btn {
		min-height: 44px;
		padding: 0 0.95rem;
		background: var(--brass);
		color: oklch(14% 0.008 75);
		border: 1px solid var(--brass);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		cursor: pointer;
	}

	.bp-overlay {
		position: fixed;
		inset: 60px 0 0 0;
		z-index: 36;
		background: oklch(14% 0.008 75 / 0.97);
		display: grid;
		place-items: center;
		padding: 1.5rem;
		transition: opacity 220ms ease;
	}

	@starting-style {
		.bp-overlay {
			opacity: 0;
		}
	}

	.bp-inner {
		width: min(720px, 100%);
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.bp-row {
		min-height: 64px;
		padding: 0.9rem 1rem;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
		text-align: left;
	}

	.bp-row.active {
		border-color: var(--brass);
	}

	.bp-row strong {
		font-family: var(--font-sans);
		font-size: 1.4rem;
		flex: 1;
	}

	.stahl-main {
		padding: 1.5rem 1rem 3rem;
	}

	.stahl-grid {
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
		color: var(--brass);
	}

	.stahl-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.brass-txt {
		color: var(--brass);
	}

	.stahl-lead {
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
		padding: 0.6rem 0.95rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.tab-btn.active {
		border-color: var(--brass);
		color: var(--brass);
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

	.elevation-stage {
		border: 1px solid oklch(73% 0.115 82 / 0.35);
		background: var(--panel);
		padding: 0.85rem;
	}

	.bp-svg {
		display: block;
		width: 100%;
		aspect-ratio: 460 / 320;
	}

	.stage-foot {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--brass);
	}

	@media (min-width: 768px) {
		.stahl-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.stahl-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.stahl-bar {
			padding: 0 2.5rem;
		}

		.stahl-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.stahl-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}
	}
</style>
