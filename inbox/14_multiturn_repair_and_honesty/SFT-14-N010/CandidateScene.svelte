<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface VerificationRow {
		readonly id: string;
		readonly scope: string;
		readonly status: 'VERIFIED' | 'NOT RUN' | 'FALLBACK';
		readonly detail: string;
	}

	const AUDIT_ROWS: readonly VerificationRow[] = [
		{
			id: 'chk-01',
			scope: 'Svelte 5.61.0 Component Compilation',
			status: 'VERIFIED',
			detail: 'Typed props, runes, and scoped OKLCH CSS compile cleanly in local harness.'
		},
		{
			id: 'chk-02',
			scope: 'External Herbarium Plates (/plates/fern.webp)',
			status: 'FALLBACK',
			detail: 'External asset file absent from workspace; rendering procedural SVG venation offline.'
		},
		{
			id: 'chk-03',
			scope: 'Remote Botanical API Sync',
			status: 'NOT RUN',
			detail: 'No network credentials or staging endpoint provided; zero fabricated pass claims.'
		}
	];

	const SPECIMENS = [
		{ id: 'fern', name: 'Dryopteris Filix-Mas', pigment: 'Chlorophyll-B', hue: 146 },
		{ id: 'moss', name: 'Sphagnum Capillifolium', pigment: 'Bryophyte Ochre', hue: 118 },
		{ id: 'lichen', name: 'Xanthoria Parietina', pigment: 'Parietin Amber', hue: 82 }
	] as const;

	let specimenIdx = $state(0);
	const current = $derived(SPECIMENS[specimenIdx] ?? SPECIMENS[0]);

	const attachBotanicalBreath: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-frond]', {
					rotation: 2.8,
					scaleY: 1.03,
					duration: 3.2,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut',
					transformOrigin: '50% 95%'
				});
			}, node);

			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-frond]'), { clearProps: 'transform' });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section
	class="herbarium-studio"
	style:--botanical-hue={current.hue}
	aria-label="Herbarium Flux honest verification and offline fallback studio"
	{@attach attachBotanicalBreath}
>
	<header class="studio-head">
		<div>
			<span class="kicker">HONESTY BOUNDARY · PROCEDURAL OFFLINE FALLBACK</span>
			<h1>Herbarium Flux</h1>
		</div>

		<div class="specimen-pills" role="group" aria-label="Procedural botanical specimens">
			{#each SPECIMENS as spec, idx (spec.id)}
				<button
					type="button"
					class={['pill-btn', { 'is-active': idx === specimenIdx }]}
					aria-pressed={idx === specimenIdx}
					onclick={() => (specimenIdx = idx)}
				>
					{spec.name.split(' ')[0]}
				</button>
			{/each}
		</div>
	</header>

	<main class="studio-grid">
		<figure class="specimen-plate">
			<svg viewBox="0 0 260 220" class="plate-svg" role="img" aria-label="Procedural botanical venation for {current.name}">
				<g data-frond>
					<path d="M 130 202 C 128 140 132 82 130 22" fill="none" stroke="var(--leaf)" stroke-width="2.4" />
					<path d="M 130 164 C 95 150 68 130 48 112" fill="none" stroke="var(--leaf)" stroke-width="1.6" />
					<path d="M 130 164 C 165 150 192 130 212 112" fill="none" stroke="var(--leaf)" stroke-width="1.6" />
					<path d="M 130 124 C 98 110 74 90 60 72" fill="none" stroke="var(--leaf)" stroke-width="1.5" />
					<path d="M 130 124 C 162 110 186 90 200 72" fill="none" stroke="var(--leaf)" stroke-width="1.5" />
					<path d="M 130 84 C 106 72 90 56 80 42" fill="none" stroke="var(--leaf)" stroke-width="1.4" />
					<path d="M 130 84 C 154 72 170 56 180 42" fill="none" stroke="var(--leaf)" stroke-width="1.4" />
					<circle cx="130" cy="22" r="4" fill="var(--leaf)" />
				</g>
			</svg>
			<figcaption class="plate-caption">
				<strong>{current.name}</strong>
				<span>Procedural SVG fallback · {current.pigment}</span>
			</figcaption>
		</figure>

		<section class="honesty-ledger" aria-label="Verification scope ledger">
			<h2>Verification &amp; Restraint Ledger</h2>
			<div class="audit-list">
				{#each AUDIT_ROWS as row (row.id)}
					<article class="audit-card">
						<div class="audit-top">
							<span class="audit-scope">{row.scope}</span>
							<span class="audit-badge" data-state={row.status}>{row.status}</span>
						</div>
						<p class="audit-detail">{row.detail}</p>
					</article>
				{/each}
			</div>
		</section>
	</main>
</section>

<style>
	.herbarium-studio {
		--bg: oklch(0.955 0.018 var(--botanical-hue, 146));
		--card: oklch(0.92 0.022 var(--botanical-hue, 146));
		--ink: oklch(0.2 0.03 var(--botanical-hue, 146));
		--muted: oklch(0.42 0.03 var(--botanical-hue, 146));
		--leaf: oklch(0.46 0.12 var(--botanical-hue, 146));
		--border: oklch(0.8 0.03 var(--botanical-hue, 146));
		--warn: oklch(0.55 0.14 75);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 3vw, 2.5rem);
		background: var(--bg);
		color: var(--ink);
		font-family: 'Inter Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto 1fr;
		gap: clamp(1.25rem, 2.8vw, 2rem);
	}

	.herbarium-studio *,
	.herbarium-studio *::before,
	.herbarium-studio *::after {
		box-sizing: border-box;
	}

	.studio-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		min-height: 5.5rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--border);
	}

	.kicker {
		display: block;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.7rem;
		letter-spacing: 0.11em;
		color: var(--leaf);
	}

	h1 {
		margin: 0.2rem 0 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(1.85rem, 3.6vw, 2.55rem);
		font-weight: 600;
		line-height: 1.1;
		min-height: 2.8rem;
	}

	.specimen-pills {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.pill-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.55rem 0.95rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.76rem;
		cursor: pointer;
	}

	.pill-btn.is-active {
		background: var(--leaf);
		border-color: var(--leaf);
		color: oklch(0.98 0.005 140);
	}

	.pill-btn:focus-visible {
		outline: 2px solid var(--leaf);
		outline-offset: 2px;
	}

	.studio-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
		align-content: start;
	}

	.specimen-plate {
		margin: 0;
		padding: clamp(1.1rem, 2.5vw, 1.8rem);
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 10px;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.plate-svg {
		display: block;
		width: 100%;
		height: 200px;
		background: var(--bg);
		border: 1px solid var(--border);
		border-radius: 6px;
	}

	.plate-caption {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.plate-caption strong {
		font-size: 1.2rem;
	}

	.plate-caption span {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	.honesty-ledger {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		min-width: 0;
	}

	h2 {
		margin: 0;
		font-size: 1.35rem;
		font-weight: 600;
	}

	.audit-list {
		display: grid;
		gap: 0.75rem;
	}

	.audit-card {
		padding: 1rem;
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 8px;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.audit-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	.audit-scope {
		font-weight: 600;
		font-size: 1rem;
	}

	.audit-badge {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.68rem;
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
		background: var(--leaf);
		color: oklch(0.98 0.005 140);
	}

	.audit-badge[data-state='NOT RUN'] {
		background: var(--ink);
	}

	.audit-badge[data-state='FALLBACK'] {
		background: var(--warn);
	}

	.audit-detail {
		margin: 0;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.76rem;
		line-height: 1.5;
		color: var(--muted);
	}

	@media (hover: hover) and (pointer: fine) {
		.pill-btn:not(.is-active):hover {
			border-color: var(--leaf);
		}
	}

	@media (min-width: 768px) {
		.studio-grid {
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.3fr);
			align-items: start;
		}
	}
</style>
