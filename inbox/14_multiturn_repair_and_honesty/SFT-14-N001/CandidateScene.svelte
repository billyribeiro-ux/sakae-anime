<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';

	interface SpecimenWeight {
		readonly id: string;
		readonly label: string;
		readonly weight: number;
		readonly tracking: string;
		readonly leading: number;
		readonly sample: string;
	}

	interface Props {
		editionTitle?: string;
		folioCode?: string;
		colophon?: Snippet<[SpecimenWeight]>;
	}

	const SPECIMENS: readonly SpecimenWeight[] = [
		{
			id: 'grotesk-400',
			label: '400 Regular',
			weight: 400,
			tracking: '-0.02em',
			leading: 1.06,
			sample: 'GRID ORDER & OPTICAL BALANCE'
		},
		{
			id: 'grotesk-600',
			label: '600 Semibold',
			weight: 600,
			tracking: '-0.03em',
			leading: 0.98,
			sample: 'MODULAR FOLIO ARCHITECTURE'
		},
		{
			id: 'grotesk-800',
			label: '800 Heavy',
			weight: 800,
			tracking: '-0.04em',
			leading: 0.92,
			sample: 'ZURICH PRINT SPECIMEN 2026'
		}
	];

	const GRID_COLUMNS = [1, 2, 3, 4, 5, 6] as const;

	let {
		editionTitle = 'Rasternorm Verlag',
		folioCode = 'RN-042 / ZRH',
		colophon
	}: Props = $props();

	let activeIndex = $state(0);
	let showRegistration = $state(true);

	const activeSpecimen = $derived(SPECIMENS[activeIndex] ?? SPECIMENS[0]);
	const measureLabel = $derived(
		`${activeSpecimen.weight} WT · ${activeSpecimen.leading.toFixed(2)} LH · ${activeSpecimen.tracking}`
	);

	const attachSpecimenMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.fromTo(
					'[data-reveal]',
					{ y: 18, opacity: 0.01 },
					{
						y: 0,
						opacity: 1,
						duration: 0.72,
						stagger: 0.07,
						ease: 'power3.out'
					}
				);

				gsap.to('[data-scan-rule]', {
					xPercent: 18,
					duration: 2.6,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut'
				});

				gsap.to('[data-crosshair]', {
					rotation: 90,
					duration: 4.8,
					repeat: -1,
					ease: 'none',
					transformOrigin: '50% 50%'
				});
			}, node);

			return () => {
				ctx.revert();
			};
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-reveal]'), { clearProps: 'all', opacity: 1, y: 0 });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

{#snippet defaultColophon(spec: SpecimenWeight)}
	<p class="colophon-copy">
		Set in Archivo Variable ({spec.label}) on a 12-unit Swiss baseline. Verified locally in Vite+
		without external font CDN calls.
	</p>
{/snippet}

<section
	class="broadsheet"
	aria-label="{editionTitle} typographic specimen"
	{@attach attachSpecimenMotion}
>
	<div class={['grid-overlay', { 'is-hidden': !showRegistration }]} aria-hidden="true">
		{#each GRID_COLUMNS as col (col)}
			<span class="grid-col"></span>
		{/each}
	</div>

	<header class="masthead" data-reveal>
		<div class="brand-cluster">
			<span class="folio-badge">{folioCode}</span>
			<h1 class="brand-title">{editionTitle}</h1>
		</div>

		<div class="masthead-controls">
			<button
				type="button"
				class="reg-toggle"
				aria-pressed={showRegistration}
				onclick={() => (showRegistration = !showRegistration)}
			>
				{showRegistration ? 'Grid: Active' : 'Grid: Hidden'}
			</button>
			<svg
				class="crosshair"
				data-crosshair
				width="32"
				height="32"
				viewBox="0 0 32 32"
				aria-hidden="true"
			>
				<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="1.25" />
				<line x1="16" y1="2" x2="16" y2="30" stroke="currentColor" stroke-width="1.25" />
				<line x1="2" y1="16" x2="30" y2="16" stroke="currentColor" stroke-width="1.25" />
			</svg>
		</div>
	</header>

	<div class="vermilion-track" aria-hidden="true">
		<div class="vermilion-bar" data-scan-rule></div>
	</div>

	<main class="specimen-body">
		<div class="specimen-stage" data-reveal>
			<p class="specimen-meta">{measureLabel}</p>
			<p
				class="specimen-headline"
				style:font-weight={activeSpecimen.weight}
				style:letter-spacing={activeSpecimen.tracking}
				style:line-height={activeSpecimen.leading}
			>
				{activeSpecimen.sample}
			</p>
		</div>

		<aside class="specimen-rail" data-reveal>
			<div class="selector-group" role="group" aria-label="Specimen weights">
				{#each SPECIMENS as spec, idx (spec.id)}
					<button
						type="button"
						class={['weight-btn', { 'is-active': idx === activeIndex }]}
						aria-pressed={idx === activeIndex}
						onclick={() => (activeIndex = idx)}
					>
						<span class="btn-index">0{idx + 1}</span>
						<span class="btn-label">{spec.label}</span>
					</button>
				{/each}
			</div>

			<div class="colophon-card">
				<span class="colophon-kicker">COLOPHON · SVELTE 5.60.2</span>
				{#if colophon}
					{@render colophon(activeSpecimen)}
				{:else}
					{@render defaultColophon(activeSpecimen)}
				{/if}
			</div>
		</aside>
	</main>

	<footer class="sheet-footer" data-reveal>
		<span>BASE UNIT 8PX · OKLCH PAPER &amp; VERMILION</span>
		<span>INDEX {activeIndex + 1} / {SPECIMENS.length}</span>
	</footer>
</section>

<style>
	.broadsheet {
		--paper: oklch(0.965 0.008 88);
		--surface: oklch(0.935 0.01 86);
		--ink: oklch(0.16 0.012 260);
		--muted: oklch(0.42 0.014 260);
		--rule: oklch(0.82 0.012 86);
		--vermilion: oklch(0.55 0.215 27);
		--vermilion-ink: oklch(0.98 0.005 88);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		display: grid;
		grid-template-rows: auto auto 1fr auto;
		gap: clamp(1rem, 2.4vw, 1.75rem);
		padding: clamp(1rem, 3vw, 2.5rem);
		background-color: var(--paper);
		color: var(--ink);
		font-family: 'Archivo Variable', system-ui, sans-serif;
	}

	.broadsheet *,
	.broadsheet *::before,
	.broadsheet *::after {
		box-sizing: border-box;
	}

	.grid-overlay {
		position: absolute;
		inset: 0;
		padding-inline: clamp(1rem, 3vw, 2.5rem);
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 0.75rem;
		pointer-events: none;
		opacity: 0.42;
		transition: opacity 220ms ease;
	}

	.grid-overlay.is-hidden {
		opacity: 0;
	}

	.grid-col {
		border-inline: 1px solid var(--rule);
	}

	.masthead {
		position: relative;
		z-index: 1;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
		padding-bottom: 0.85rem;
		border-bottom: 2px solid var(--ink);
	}

	.brand-cluster {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		min-width: 0;
	}

	.folio-badge {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.75rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--vermilion);
		font-weight: 600;
	}

	.brand-title {
		margin: 0;
		font-size: clamp(1.25rem, 2.4vw, 1.85rem);
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 1.1;
	}

	.masthead-controls {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.reg-toggle {
		min-height: 44px;
		min-width: 44px;
		padding: 0.55rem 0.95rem;
		border: 1.5px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.78rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		cursor: pointer;
	}

	.reg-toggle:focus-visible,
	.weight-btn:focus-visible {
		outline: 2px solid var(--vermilion);
		outline-offset: 2px;
	}

	.crosshair {
		color: var(--vermilion);
		flex-shrink: 0;
	}

	.vermilion-track {
		position: relative;
		z-index: 1;
		height: 6px;
		width: 100%;
		background: var(--rule);
		overflow: hidden;
	}

	.vermilion-bar {
		width: 42%;
		height: 100%;
		background: var(--vermilion);
	}

	.specimen-body {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(1.25rem, 3vw, 2.5rem);
		align-content: start;
	}

	.specimen-stage {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		padding: clamp(1.1rem, 2.5vw, 2rem);
		background: var(--surface);
		border-left: 4px solid var(--vermilion);
		min-width: 0;
	}

	.specimen-meta {
		margin: 0;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.specimen-headline {
		margin: 0;
		font-size: clamp(2.1rem, 6.2vw, 5.2rem);
		overflow-wrap: anywhere;
		text-wrap: balance;
		color: var(--ink);
	}

	.specimen-rail {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		min-width: 0;
	}

	.selector-group {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.6rem;
	}

	.weight-btn {
		min-height: 48px;
		min-width: 44px;
		width: 100%;
		padding: 0.75rem 1rem;
		border: 1.5px solid var(--ink);
		background: var(--paper);
		color: var(--ink);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.82rem;
		cursor: pointer;
		text-align: left;
	}

	.weight-btn.is-active {
		background: var(--ink);
		color: var(--vermilion-ink);
	}

	.btn-index {
		color: var(--vermilion);
		font-weight: 700;
	}

	.weight-btn.is-active .btn-index {
		color: oklch(0.75 0.17 30);
	}

	.colophon-card {
		padding: 1rem 1.15rem;
		border-top: 2px solid var(--ink);
		background: var(--surface);
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.colophon-kicker {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--vermilion);
		font-weight: 600;
	}

	.colophon-copy {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.sheet-footer {
		position: relative;
		z-index: 1;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		padding-top: 0.85rem;
		border-top: 1px solid var(--rule);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.75rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.reg-toggle:hover {
			background: var(--ink);
			color: var(--vermilion-ink);
		}

		.weight-btn:not(.is-active):hover {
			border-color: var(--vermilion);
			color: var(--vermilion);
		}
	}

	@media (min-width: 768px) {
		.specimen-body {
			grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.95fr);
			align-items: start;
		}
	}

	@media (min-width: 1200px) {
		.broadsheet {
			padding-inline: 3.25rem;
		}

		.grid-overlay {
			padding-inline: 3.25rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.grid-overlay {
			transition: none;
		}
	}
</style>
