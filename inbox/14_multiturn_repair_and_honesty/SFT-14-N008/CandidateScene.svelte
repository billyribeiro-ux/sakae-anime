<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type LoadCase = 'DEAD' | 'LIVE' | 'SEISMIC';

	interface StructuralSpan {
		readonly id: string;
		readonly bayCode: string;
		readonly spanMeters: number;
		readonly deadKn: number;
		readonly liveKn: number;
		readonly seismicKn: number;
		readonly capacityKn: number;
	}

	const SPANS: readonly StructuralSpan[] = [
		{ id: 'sp-a1', bayCode: 'CANTILEVER A1', spanMeters: 14.5, deadKn: 420, liveKn: 290, seismicKn: 165, capacityKn: 1120 },
		{ id: 'sp-b2', bayCode: 'TRUSS BAY B2', spanMeters: 22.0, deadKn: 610, liveKn: 440, seismicKn: 230, capacityKn: 1480 },
		{ id: 'sp-c3', bayCode: 'PODIUM SLAB C3', spanMeters: 11.2, deadKn: 340, liveKn: 215, seismicKn: 120, capacityKn: 980 },
		{ id: 'sp-d4', bayCode: 'ATRIUM BRIDGE D4', spanMeters: 18.8, deadKn: 515, liveKn: 360, seismicKn: 210, capacityKn: 1240 }
	];

	const LOAD_CASES: readonly LoadCase[] = ['DEAD', 'LIVE', 'SEISMIC'];

	let activeCase = $state<LoadCase>('LIVE');
	let selectedSpanId = $state(SPANS[0].id);

	function loadForCase(span: StructuralSpan, mode: LoadCase): number {
		switch (mode) {
			case 'DEAD':
				return span.deadKn;
			case 'LIVE':
				return span.deadKn + span.liveKn;
			case 'SEISMIC':
				return span.deadKn + span.liveKn + span.seismicKn;
		}
	}

	const selectedSpan = $derived(SPANS.find((s) => s.id === selectedSpanId) ?? SPANS[0]);
	const selectedLoad = $derived(loadForCase(selectedSpan, activeCase));
	const utilizationPct = $derived(Math.round((selectedLoad / selectedSpan.capacityKn) * 100));

	const attachBeamMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-brass-marker]', {
					x: 22,
					duration: 2.8,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut'
				});
			}, node);

			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-brass-marker]'), { clearProps: 'transform' });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section class="concrete-ledger" aria-label="Beton & Messing structural load ledger" {@attach attachBeamMotion}>
	<header class="ledger-head">
		<div>
			<span class="kicker">STRICT TYPESCRIPT 7.1 · ZERO ANY · KEYED EACH</span>
			<h1>Beton &amp; Messing</h1>
		</div>

		<div class="case-switch" role="group" aria-label="Load case selector">
			{#each LOAD_CASES as mode (mode)}
				<button
					type="button"
					class={['case-btn', { 'is-active': activeCase === mode }]}
					aria-pressed={activeCase === mode}
					onclick={() => (activeCase = mode)}
				>
					{mode}
				</button>
			{/each}
		</div>
	</header>

	<div class="ledger-body">
		<article class="beam-inspector">
			<div class="inspector-head">
				<span class="bay-id">{selectedSpan.bayCode}</span>
				<span class="util-badge">{utilizationPct}% UTILIZATION</span>
			</div>

			<svg viewBox="0 0 360 110" class="beam-svg" aria-hidden="true">
				<rect x="16" y="42" width="328" height="22" fill="var(--concrete-deep)" stroke="var(--brass)" stroke-width="1.5" />
				<polygon points="48,64 62,92 34,92" fill="var(--brass)" />
				<polygon points="312,64 326,92 298,92" fill="var(--brass)" />
				<g data-brass-marker>
					<line x1="168" y1="16" x2="168" y2="82" stroke="var(--brass)" stroke-width="2" />
					<circle cx="168" cy="16" r="5" fill="var(--brass)" />
				</g>
			</svg>

			<div class="meter-track" aria-hidden="true">
				<div class="meter-fill" style:width="{Math.min(100, utilizationPct)}%"></div>
			</div>

			<dl class="spec-grid">
				<div>
					<dt>CLEAR SPAN</dt>
					<dd>{selectedSpan.spanMeters.toFixed(1)} m</dd>
				</div>
				<div>
					<dt>APPLIED ({activeCase})</dt>
					<dd>{selectedLoad} kN</dd>
				</div>
				<div>
					<dt>CAPACITY</dt>
					<dd>{selectedSpan.capacityKn} kN</dd>
				</div>
			</dl>
		</article>

		<aside class="span-list" aria-label="Structural bays">
			{#each SPANS as span (span.id)}
				<button
					type="button"
					class={['span-card', { 'is-selected': span.id === selectedSpan.id }]}
					aria-pressed={span.id === selectedSpan.id}
					onclick={() => (selectedSpanId = span.id)}
				>
					<span class="span-name">{span.bayCode}</span>
					<span class="span-meta"
						>{span.spanMeters.toFixed(1)}m · {Math.round(
							(loadForCase(span, activeCase) / span.capacityKn) * 100
						)}%</span
					>
				</button>
			{/each}
		</aside>
	</div>
</section>

<style>
	.concrete-ledger {
		--bg: oklch(0.24 0.01 80);
		--concrete: oklch(0.3 0.012 80);
		--concrete-deep: oklch(0.19 0.008 80);
		--ink: oklch(0.94 0.012 85);
		--muted: oklch(0.73 0.014 82);
		--brass: oklch(0.76 0.125 82);
		--border: oklch(0.42 0.016 80);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 3vw, 2.5rem);
		background: var(--bg);
		color: var(--ink);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto 1fr;
		gap: clamp(1.25rem, 2.8vw, 2rem);
	}

	.concrete-ledger *,
	.concrete-ledger *::before,
	.concrete-ledger *::after {
		box-sizing: border-box;
	}

	.ledger-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 1rem;
		border-bottom: 2px solid var(--brass);
	}

	.kicker {
		display: block;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.11em;
		color: var(--brass);
	}

	h1 {
		margin: 0.2rem 0 0;
		font-size: clamp(1.75rem, 3.8vw, 2.75rem);
		font-weight: 700;
		line-height: 1.05;
	}

	.case-switch {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.case-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.55rem 0.95rem;
		border: 1px solid var(--border);
		background: var(--concrete);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.76rem;
		cursor: pointer;
	}

	.case-btn.is-active {
		border-color: var(--brass);
		background: var(--brass);
		color: var(--concrete-deep);
		font-weight: 700;
	}

	.ledger-body {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
		align-content: start;
	}

	.beam-inspector {
		padding: clamp(1.1rem, 2.6vw, 1.85rem);
		background: var(--concrete);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		min-width: 0;
	}

	.inspector-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.82rem;
	}

	.bay-id {
		color: var(--brass);
		font-weight: 700;
	}

	.util-badge {
		padding: 0.2rem 0.55rem;
		border: 1px solid var(--brass);
		color: var(--ink);
	}

	.beam-svg {
		display: block;
		width: 100%;
		max-height: 140px;
		background: var(--concrete-deep);
		border: 1px solid var(--border);
	}

	.meter-track {
		width: 100%;
		height: 10px;
		background: var(--concrete-deep);
		border: 1px solid var(--border);
	}

	.meter-fill {
		height: 100%;
		background: var(--brass);
		transition: width 220ms ease;
	}

	.spec-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
		padding-top: 0.85rem;
		border-top: 1px solid var(--border);
	}

	.spec-grid dt {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.spec-grid dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: clamp(0.95rem, 1.8vw, 1.15rem);
	}

	.span-list {
		display: grid;
		gap: 0.65rem;
		align-content: start;
	}

	.span-card {
		min-height: 56px;
		min-width: 44px;
		width: 100%;
		padding: 0.85rem 1rem;
		border: 1px solid var(--border);
		background: var(--concrete);
		color: var(--ink);
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.8rem;
		cursor: pointer;
		text-align: left;
	}

	.span-card.is-selected {
		border-color: var(--brass);
		box-shadow: inset 4px 0 0 var(--brass);
		background: var(--concrete-deep);
	}

	.span-meta {
		color: var(--brass);
		flex-shrink: 0;
	}

	.case-btn:focus-visible,
	.span-card:focus-visible {
		outline: 2px solid var(--brass);
		outline-offset: 2px;
	}

	@media (hover: hover) and (pointer: fine) {
		.case-btn:not(.is-active):hover,
		.span-card:not(.is-selected):hover {
			border-color: var(--brass);
		}
	}

	@media (min-width: 768px) {
		.ledger-body {
			grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.9fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.meter-fill {
			transition: none;
		}
	}
</style>
