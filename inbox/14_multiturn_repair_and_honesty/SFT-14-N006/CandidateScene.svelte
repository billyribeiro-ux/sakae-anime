<script lang="ts">
	import '@fontsource/cormorant-garamond';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface ConservationEntry {
		readonly id: string;
		readonly catalog: string;
		readonly title: string;
		readonly medium: string;
		readonly humidityPct: number;
		readonly luxLimit: number;
		readonly notes: string;
	}

	const ENTRIES: readonly ConservationEntry[] = [
		{
			id: 'calce-01',
			catalog: 'FC-104',
			title: 'Travertine Bust of a Geometer',
			medium: 'Honed Roman Travertine · c. 1680',
			humidityPct: 48,
			luxLimit: 150,
			notes: 'Micro-crystalline wax consolidation completed on left clavicle; zero salt efflorescence.'
		},
		{
			id: 'calce-02',
			catalog: 'FC-219',
			title: 'Alabaster Relief with Plumb Line',
			medium: 'Volterra Alabaster · c. 1742',
			humidityPct: 44,
			luxLimit: 85,
			notes: 'Low-UV grazing light calibrated at 18 degrees to preserve translucent gypsum veins.'
		},
		{
			id: 'calce-03',
			catalog: 'FC-308',
			title: 'Fresco Fragment: Umber Arch',
			medium: 'Buon Fresco on Lime Plaster · c. 1595',
			humidityPct: 50,
			luxLimit: 60,
			notes: 'Mounted on honeycomb aluminum backing with breathable lime-casein perimeter.'
		}
	];

	let activeId = $state(ENTRIES[0].id);
	let highContrast = $state(false);

	const selected = $derived(ENTRIES.find((e) => e.id === activeId) ?? ENTRIES[0]);

	const attachGalleryLight: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-plumb-line]', {
					rotation: 2.2,
					duration: 3.6,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut',
					transformOrigin: '50% 0%'
				});
				gsap.fromTo(
					'[data-folio-panel]',
					{ y: 14, opacity: 0.01 },
					{ y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power2.out' }
				);
			}, node);

			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-folio-panel]'), { clearProps: 'all', opacity: 1, y: 0 });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section
	class={['alabaster-shell', { 'is-high-contrast': highContrast }]}
	aria-label="Fondazione Calce conservation dossier"
	{@attach attachGalleryLight}
>
	<header class="dossier-head" data-folio-panel>
		<div class="museum-mark">
			<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
				<rect x="3" y="3" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" />
				<circle cx="14" cy="14" r="5" fill="none" stroke="currentColor" stroke-width="1.5" />
				<line x1="14" y1="3" x2="14" y2="9" stroke="currentColor" stroke-width="1.5" />
			</svg>
			<div>
				<span class="kicker">VANILLA OKLCH · ZERO TAILWIND · ZERO LUCIDE</span>
				<h1>Fondazione Calce</h1>
			</div>
		</div>

		<button
			type="button"
			class="contrast-btn"
			aria-pressed={highContrast}
			onclick={() => (highContrast = !highContrast)}
		>
			{highContrast ? 'Contrast: AAA Ink' : 'Contrast: Warm Gallery'}
		</button>
	</header>

	<main class="dossier-layout">
		<article class="plinth-stage" data-folio-panel>
			<div class="plinth-graphic" aria-hidden="true">
				<svg viewBox="0 0 240 140" class="arch-svg">
					<path
						d="M 40 130 L 40 62 A 80 54 0 0 1 200 62 L 200 130"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
					/>
					<g data-plumb-line>
						<line x1="120" y1="14" x2="120" y2="96" stroke="var(--ochre)" stroke-width="1.4" />
						<polygon points="115,96 125,96 120,108" fill="var(--ochre)" />
					</g>
					<line x1="20" y1="130" x2="220" y2="130" stroke="currentColor" stroke-width="1.2" />
				</svg>
			</div>

			<div class="plinth-copy">
				<span class="catalog-id">{selected.catalog}</span>
				<h2>{selected.title}</h2>
				<p class="medium">{selected.medium}</p>
				<p class="notes">{selected.notes}</p>

				<dl class="climate-bar">
					<div>
						<dt>Relative Humidity</dt>
						<dd>{selected.humidityPct}% RH</dd>
					</div>
					<div>
						<dt>Max Illumination</dt>
						<dd>{selected.luxLimit} lx</dd>
					</div>
				</dl>
			</div>
		</article>

		<aside class="catalog-rail" data-folio-panel aria-label="Collection records">
			<span class="rail-label">COLLECTION DOSSIERS</span>
			<div class="rail-list">
				{#each ENTRIES as entry (entry.id)}
					<button
						type="button"
						class={['rail-item', { 'is-active': entry.id === selected.id }]}
						aria-pressed={entry.id === selected.id}
						onclick={() => (activeId = entry.id)}
					>
						<span class="item-code">{entry.catalog}</span>
						<span class="item-title">{entry.title}</span>
					</button>
				{/each}
			</div>
		</aside>
	</main>
</section>

<style>
	@layer tokens, base, layout, components;

	@layer tokens {
		.alabaster-shell {
			--bg: oklch(0.955 0.015 80);
			--surface: oklch(0.922 0.018 78);
			--ink: oklch(0.21 0.018 55);
			--muted: oklch(0.43 0.02 60);
			--ochre: oklch(0.54 0.125 65);
			--border: oklch(0.82 0.02 75);
		}

		.alabaster-shell.is-high-contrast {
			--bg: oklch(0.985 0.004 80);
			--surface: oklch(0.95 0.006 80);
			--ink: oklch(0.12 0.01 55);
			--muted: oklch(0.32 0.012 55);
			--ochre: oklch(0.42 0.13 55);
			--border: oklch(0.62 0.015 65);
		}
	}

	@layer base {
		.alabaster-shell {
			min-height: 100dvh;
			width: 100%;
			max-width: 100%;
			overflow-x: clip;
			box-sizing: border-box;
			padding: clamp(1rem, 3.2vw, 2.75rem);
			background: var(--bg);
			color: var(--ink);
			font-family: 'Inter Variable', system-ui, sans-serif;
		}

		.alabaster-shell *,
		.alabaster-shell *::before,
		.alabaster-shell *::after {
			box-sizing: border-box;
		}
	}

	@layer layout {
		.alabaster-shell {
			display: grid;
			grid-template-rows: auto 1fr;
			gap: clamp(1.25rem, 3vw, 2.25rem);
		}

		.dossier-head {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			justify-content: space-between;
			gap: 1rem;
			padding-bottom: 1rem;
			border-bottom: 1px solid var(--border);
		}

		.dossier-layout {
			display: grid;
			grid-template-columns: minmax(0, 1fr);
			gap: clamp(1.25rem, 3vw, 2.25rem);
			align-content: start;
		}

		@media (min-width: 768px) {
			.dossier-layout {
				grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.9fr);
				align-items: start;
			}
		}
	}

	@layer components {
		.museum-mark {
			display: flex;
			align-items: center;
			gap: 0.85rem;
			color: var(--ochre);
		}

		.kicker {
			display: block;
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 0.7rem;
			letter-spacing: 0.11em;
			color: var(--ochre);
		}

		h1 {
			margin: 0.15rem 0 0;
			font-family: 'Cormorant Garamond', Georgia, serif;
			font-weight: 600;
			font-size: clamp(1.85rem, 3.6vw, 2.85rem);
			line-height: 1;
			color: var(--ink);
		}

		.contrast-btn {
			min-height: 44px;
			min-width: 44px;
			padding: 0.6rem 1rem;
			border: 1px solid var(--ink);
			border-radius: 2px;
			background: transparent;
			color: var(--ink);
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 0.75rem;
			cursor: pointer;
		}

		.plinth-stage {
			background: var(--surface);
			border: 1px solid var(--border);
			padding: clamp(1.1rem, 2.6vw, 2rem);
			display: grid;
			gap: 1.25rem;
		}

		.plinth-graphic {
			border: 1px solid var(--border);
			background: var(--bg);
			padding: 1rem;
			color: var(--muted);
		}

		.arch-svg {
			display: block;
			width: 100%;
			max-height: 170px;
		}

		.catalog-id {
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 0.76rem;
			letter-spacing: 0.1em;
			color: var(--ochre);
		}

		h2 {
			margin: 0.3rem 0 0.4rem;
			font-family: 'Cormorant Garamond', Georgia, serif;
			font-weight: 600;
			font-size: clamp(1.65rem, 3.2vw, 2.45rem);
			line-height: 1.1;
		}

		.medium {
			margin: 0 0 0.75rem;
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 0.78rem;
			color: var(--muted);
		}

		.notes {
			margin: 0;
			font-size: 0.96rem;
			line-height: 1.6;
			color: var(--ink);
		}

		.climate-bar {
			margin: 1.15rem 0 0;
			padding-top: 0.9rem;
			border-top: 1px solid var(--border);
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.75rem;
		}

		.climate-bar dt {
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 0.7rem;
			text-transform: uppercase;
			color: var(--muted);
		}

		.climate-bar dd {
			margin: 0.2rem 0 0;
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 1.05rem;
			font-weight: 600;
		}

		.catalog-rail {
			display: flex;
			flex-direction: column;
			gap: 0.75rem;
		}

		.rail-label {
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 0.72rem;
			letter-spacing: 0.1em;
			color: var(--muted);
		}

		.rail-list {
			display: grid;
			gap: 0.65rem;
		}

		.rail-item {
			min-height: 58px;
			min-width: 44px;
			width: 100%;
			padding: 0.85rem 1rem;
			border: 1px solid var(--border);
			background: var(--surface);
			color: var(--ink);
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: 0.25rem;
			text-align: left;
			cursor: pointer;
		}

		.rail-item.is-active {
			border-color: var(--ochre);
			background: var(--bg);
			box-shadow: inset 3px 0 0 var(--ochre);
		}

		.item-code {
			font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
			font-size: 0.72rem;
			color: var(--ochre);
		}

		.item-title {
			font-family: 'Cormorant Garamond', Georgia, serif;
			font-size: 1.18rem;
			font-weight: 600;
		}

		.contrast-btn:focus-visible,
		.rail-item:focus-visible {
			outline: 2px solid var(--ochre);
			outline-offset: 2px;
		}

		@media (hover: hover) and (pointer: fine) {
			.contrast-btn:hover {
				background: var(--ink);
				color: var(--bg);
			}

			.rail-item:not(.is-active):hover {
				border-color: var(--ochre);
			}
		}
	}
</style>
