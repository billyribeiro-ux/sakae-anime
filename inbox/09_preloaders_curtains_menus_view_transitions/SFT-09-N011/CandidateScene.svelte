<script lang="ts">
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource/instrument-serif/400-italic.css';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface Screening {
		id: string;
		code: string;
		title: string;
		director: string;
		time: string;
		notes: string;
	}

	const SCREENINGS: Screening[] = [
		{ id: 'ccr-01', code: 'SALLE A · 35MM', title: 'La Règle du Soir', director: 'Claire Moreau', time: '20:15', notes: 'Circular iris-diaphragm shutter expands from center to reveal the full cinema programme overlay.' },
		{ id: 'ccr-02', code: 'SALLE B · NITRATE', title: 'Quai des Brumes II', director: 'Jean-Luc Perrin', time: '22:00', notes: 'Restored 1.37:1 academy ratio print screened with live mechanical aperture transitions.' },
		{ id: 'ccr-03', code: 'SALLE C · 16MM', title: 'Carnet de Montmartre', director: 'Agnès Delval', time: '23:30', notes: 'Late-night archival double bill with iris-mask focus cues and silver-halide programme notes.' }
	];

	let activeScreening = $state(0);
	let irisOpen = $state(false);
	let irisRadius = $state(58);
	let reducedMotion = $state(false);
	const irisProxy = { r: 58 };

	const currentScreening = $derived(SCREENINGS[activeScreening] ?? SCREENINGS[0]);

	function toggleIrisMenu() {
		irisOpen = !irisOpen;
	}

	function selectScreening(idx: number) {
		irisOpen = false;
		if (reducedMotion) {
			activeScreening = idx;
			return;
		}
		gsap.killTweensOf(irisProxy);
		const tl = gsap.timeline();
		tl.to(irisProxy, {
			r: 6,
			duration: 0.35,
			ease: 'power2.in',
			onUpdate: () => {
				irisRadius = Math.round(irisProxy.r);
			},
			onComplete: () => {
				activeScreening = idx;
			}
		}).to(irisProxy, {
			r: 72,
			duration: 0.55,
			ease: 'power3.out',
			onUpdate: () => {
				irisRadius = Math.round(irisProxy.r);
			}
		});
	}

	const attachIris: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			irisRadius = 100;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			gsap.to(irisProxy, {
				r: 74,
				duration: 2.4,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					irisRadius = Math.round(irisProxy.r);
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

<div class="renoir-root" {@attach attachIris}>
	<header class="renoir-bar">
		<div class="brand">
			<span class="iris-icon" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Ciné-Club Renoir</span>
				<span class="brand-sub">REPERTORY CINEMA · PARIS 5E</span>
			</div>
		</div>
		<button type="button" class="menu-btn" onclick={toggleIrisMenu} aria-expanded={irisOpen}>
			{irisOpen ? 'CLOSE PROGRAMME' : 'IRIS PROGRAMME'}
		</button>
	</header>

	{#if irisOpen}
		<nav class="iris-overlay" aria-label="Cinema screening programme">
			<div class="overlay-inner">
				<span class="kicker">TONIGHT’S 35MM PROGRAMME</span>
				{#each SCREENINGS as sc, idx (sc.id)}
					<button type="button" class="prog-row" onclick={() => selectScreening(idx)}>
						<span>{sc.time}</span>
						<strong>{sc.title}</strong>
						<span>{sc.code}</span>
					</button>
				{/each}
			</div>
		</nav>
	{/if}

	<main class="renoir-main">
		<div class="renoir-grid">
			<div class="copy-col">
				<span class="kicker">MECHANICAL DIAPHRAGM · IRIS APERTURE TRANSITION</span>
				<h1 class="renoir-h1">
					Circular<br />
					<em>Iris Mask</em><br />
					Programme.
				</h1>
				<p class="renoir-lead">
					An optical iris diaphragm constricts and dilates via CSS clip-path to cut between
					repertory 35mm screenings, paired with an @starting-style cinema programme overlay.
				</p>

				<div class="tabs" role="group" aria-label="Select repertory screening">
					{#each SCREENINGS as sc, idx (sc.id)}
						{const isCurrent = $derived(idx === activeScreening)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => selectScreening(idx)}
							aria-pressed={isCurrent}
						>
							{sc.time}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>TITLE</dt><dd>{currentScreening.title}</dd></div>
					<div><dt>DIRECTOR</dt><dd>{currentScreening.director}</dd></div>
					<div><dt>SCREENING</dt><dd>{currentScreening.time}</dd></div>
					<div><dt>APERTURE</dt><dd>{irisRadius}%</dd></div>
				</dl>
			</div>

			<div class="iris-frame">
				<div class="iris-stage" style:clip-path="circle({irisRadius}% at 50% 50%)">
					<span class="stage-code">{currentScreening.code}</span>
					<h2 class="stage-title">{currentScreening.title}</h2>
					<p class="stage-notes">{currentScreening.notes}</p>
				</div>
				<div class="iris-ring-hud" aria-hidden="true">
					<span>IRIS Ø {irisRadius}%</span>
					<span>{currentScreening.time} · PARIS</span>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.renoir-root {
		--bg: oklch(9.5% 0.008 260);
		--panel: oklch(14.5% 0.01 255);
		--ink: oklch(93% 0.014 82);
		--ink-muted: oklch(70% 0.014 78);
		--amber: oklch(74% 0.14 58);
		--rule: oklch(93% 0.014 82 / 0.16);
		--font-serif: 'Instrument Serif', Georgia, serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.renoir-bar {
		position: sticky;
		top: 0;
		z-index: 40;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(9.5% 0.008 260 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.iris-icon {
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		border: 1.5px solid var(--amber);
		box-shadow: inset 0 0 0 4px var(--bg), inset 0 0 0 6px var(--ink-muted);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.25rem;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.menu-btn {
		min-height: 44px;
		padding: 0 1rem;
		background: var(--amber);
		color: oklch(11% 0.01 260);
		border: 1px solid var(--amber);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		cursor: pointer;
	}

	.iris-overlay {
		position: fixed;
		inset: 60px 0 0 0;
		z-index: 36;
		background: oklch(11% 0.01 260 / 0.97);
		display: grid;
		place-items: center;
		padding: 1.5rem;
		transition: opacity 220ms ease;
	}

	@starting-style {
		.iris-overlay {
			opacity: 0;
		}
	}

	.overlay-inner {
		width: min(720px, 100%);
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.prog-row {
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

	.prog-row strong {
		font-family: var(--font-serif);
		font-size: 1.65rem;
		font-weight: 400;
		flex: 1;
	}

	.renoir-main {
		padding: 1.5rem 1rem 3rem;
	}

	.renoir-grid {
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
		color: var(--amber);
	}

	.renoir-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.8rem, 6.8vw, 5.4rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.renoir-h1 em {
		font-style: italic;
		color: var(--amber);
	}

	.renoir-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		gap: 0.5rem;
	}

	.tab-btn {
		min-width: 72px;
		min-height: 44px;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		border-color: var(--amber);
		color: var(--amber);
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

	.iris-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: oklch(7% 0.006 260);
		overflow: hidden;
	}

	.iris-stage {
		position: absolute;
		inset: 0;
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		text-align: center;
		gap: 0.5rem;
		background: radial-gradient(circle at 50% 45%, oklch(32% 0.06 58), oklch(13% 0.012 260));
		will-change: clip-path;
	}

	.stage-code {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--amber);
	}

	.stage-title {
		margin: 0;
		font-family: var(--font-serif);
		font-size: clamp(2rem, 4vw, 3.2rem);
		font-weight: 400;
	}

	.stage-notes {
		margin: 0;
		max-width: 38ch;
		font-size: 0.86rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.iris-ring-hud {
		position: absolute;
		left: 0.85rem;
		right: 0.85rem;
		bottom: 0.75rem;
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--amber);
		pointer-events: none;
	}

	@media (min-width: 768px) {
		.renoir-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.renoir-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.renoir-bar {
			padding: 0 2.5rem;
		}

		.renoir-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.renoir-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.iris-frame {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.iris-stage {
			clip-path: none !important;
		}
	}
</style>
