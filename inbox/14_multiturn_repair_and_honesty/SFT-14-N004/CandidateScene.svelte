<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface BayManifest {
		readonly id: string;
		readonly bay: string;
		readonly cargo: string;
		readonly tonnage: number;
		readonly status: 'LOADING' | 'CLEARED' | 'HOLD';
		readonly crane: string;
	}

	const MANIFESTS: readonly BayManifest[] = [
		{ id: 'bay-01', bay: 'BAY-01', cargo: 'Rolled Coil 440B', tonnage: 184, status: 'LOADING', crane: 'Gantry North-2' },
		{ id: 'bay-02', bay: 'BAY-02', cargo: 'Turbine Housing', tonnage: 92, status: 'CLEARED', crane: 'Gantry East-4' },
		{ id: 'bay-03', bay: 'BAY-03', cargo: 'Rail Girder 18M', tonnage: 240, status: 'HOLD', crane: 'Gantry South-1' },
		{ id: 'bay-04', bay: 'BAY-04', cargo: 'Cast Press Bed', tonnage: 136, status: 'LOADING', crane: 'Gantry West-3' }
	];

	type FilterMode = 'ALL' | 'LOADING' | 'CLEARED' | 'HOLD';
	const FILTERS: readonly FilterMode[] = ['ALL', 'LOADING', 'CLEARED', 'HOLD'];

	let filter = $state<FilterMode>('ALL');
	let priorityBay = $state(MANIFESTS[0].id);

	const visibleRows = $derived(
		filter === 'ALL' ? MANIFESTS : MANIFESTS.filter((m) => m.status === filter)
	);

	const totalTonnage = $derived(visibleRows.reduce((sum, r) => sum + r.tonnage, 0));

	const attachKineticHazard: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-stripe-track]', {
					xPercent: -25,
					duration: 4.5,
					repeat: -1,
					ease: 'none'
				});
				gsap.fromTo(
					'[data-bay-card]',
					{ y: 12, opacity: 0.01 },
					{ y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
				);
			}, node);

			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-bay-card]'), { clearProps: 'all', opacity: 1, y: 0 });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section class="brutal-board" aria-label="Stahlwerk Dispatch freight bay control" {@attach attachKineticHazard}>
	<div class="hazard-marquee" aria-hidden="true">
		<div class="hazard-track" data-stripe-track></div>
	</div>

	<header class="board-header">
		<div class="title-block">
			<span class="stamp">ZERO OVERFLOW · CLS LOCKED · 390→1440</span>
			<h1>STAHLWERK DISPATCH</h1>
		</div>

		<div class="tonnage-box">
			<span class="tonnage-label">ACTIVE LOAD</span>
			<strong class="tonnage-val">{totalTonnage} T</strong>
		</div>
	</header>

	<nav class="filter-strip" aria-label="Bay status filter">
		{#each FILTERS as mode (mode)}
			<button
				type="button"
				class={['filter-btn', { 'is-active': filter === mode }]}
				aria-pressed={filter === mode}
				onclick={() => (filter = mode)}
			>
				{mode}
			</button>
		{/each}
	</nav>

	<main class="bay-grid">
		{#each visibleRows as row (row.id)}
			<article class={['bay-card', { 'is-priority': row.id === priorityBay }]} data-bay-card>
				<div class="card-top">
					<span class="bay-code">{row.bay}</span>
					<span class="status-pill" data-status={row.status}>{row.status}</span>
				</div>
				<h2 class="cargo-name">{row.cargo}</h2>
				<dl class="bay-specs">
					<div>
						<dt>CRANE</dt>
						<dd>{row.crane}</dd>
					</div>
					<div>
						<dt>MASS</dt>
						<dd>{row.tonnage} T</dd>
					</div>
				</dl>
				<button
					type="button"
					class="dispatch-btn"
					aria-pressed={row.id === priorityBay}
					onclick={() => (priorityBay = row.id)}
				>
					{row.id === priorityBay ? 'PRIORITY LOCKED' : 'ASSIGN PRIORITY'}
				</button>
			</article>
		{/each}
	</main>

	<footer class="board-footer">
		<span>PRIORITY BAY: {priorityBay.toUpperCase()}</span>
		<span>MIN TARGET 44×44PX · 0PX BLEED</span>
	</footer>
</section>

<style>
	.brutal-board {
		--bg: oklch(0.95 0.012 95);
		--card: oklch(0.99 0.005 95);
		--ink: oklch(0.14 0.01 260);
		--signal: oklch(0.84 0.19 94);
		--alert: oklch(0.58 0.22 28);
		--ok: oklch(0.52 0.16 148);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.8vw, 2.25rem);
		background: var(--bg);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		display: grid;
		grid-template-rows: auto auto auto 1fr auto;
		gap: clamp(1rem, 2.2vw, 1.5rem);
	}

	.brutal-board *,
	.brutal-board *::before,
	.brutal-board *::after {
		box-sizing: border-box;
	}

	.hazard-marquee {
		width: 100%;
		height: 16px;
		overflow: hidden;
		border: 2px solid var(--ink);
		background: var(--signal);
	}

	.hazard-track {
		width: 200%;
		height: 100%;
		background: repeating-linear-gradient(
			-45deg,
			var(--ink) 0 14px,
			var(--signal) 14px 28px
		);
	}

	.board-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 1rem;
		border-bottom: 3px solid var(--ink);
	}

	.title-block {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		min-width: 0;
	}

	.stamp {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		background: var(--ink);
		color: var(--signal);
		padding: 0.25rem 0.5rem;
		width: fit-content;
		max-width: 100%;
	}

	h1 {
		margin: 0;
		font-family: 'Unbounded Variable', system-ui, sans-serif;
		font-size: clamp(1.45rem, 4.2vw, 2.85rem);
		font-weight: 800;
		line-height: 1.04;
		letter-spacing: -0.03em;
		overflow-wrap: anywhere;
	}

	.tonnage-box {
		border: 3px solid var(--ink);
		background: var(--signal);
		padding: 0.6rem 1rem;
		display: flex;
		flex-direction: column;
		min-width: 8.5rem;
	}

	.tonnage-label {
		font-size: 0.68rem;
		font-weight: 700;
	}

	.tonnage-val {
		font-family: 'Unbounded Variable', system-ui, sans-serif;
		font-size: 1.45rem;
		line-height: 1.15;
	}

	.filter-strip {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.6rem;
	}

	.filter-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.6rem 0.85rem;
		border: 2px solid var(--ink);
		background: var(--card);
		color: var(--ink);
		font-family: inherit;
		font-size: 0.8rem;
		font-weight: 700;
		cursor: pointer;
	}

	.filter-btn.is-active {
		background: var(--ink);
		color: var(--signal);
	}

	.bay-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
		align-content: start;
	}

	.bay-card {
		border: 3px solid var(--ink);
		background: var(--card);
		padding: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		box-shadow: 5px 5px 0 var(--ink);
		min-width: 0;
	}

	.bay-card.is-priority {
		background: oklch(0.96 0.05 94);
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	.bay-code {
		font-weight: 700;
		font-size: 0.85rem;
	}

	.status-pill {
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.2rem 0.55rem;
		border: 2px solid var(--ink);
		background: var(--signal);
	}

	.status-pill[data-status='HOLD'] {
		background: var(--alert);
		color: var(--card);
	}

	.status-pill[data-status='CLEARED'] {
		background: var(--ok);
		color: var(--card);
	}

	.cargo-name {
		margin: 0;
		font-family: 'Unbounded Variable', system-ui, sans-serif;
		font-size: clamp(1.05rem, 2.2vw, 1.35rem);
		line-height: 1.2;
		overflow-wrap: anywhere;
	}

	.bay-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
		padding-top: 0.6rem;
		border-top: 2px solid var(--ink);
	}

	.bay-specs dt {
		font-size: 0.68rem;
		opacity: 0.72;
	}

	.bay-specs dd {
		margin: 0.15rem 0 0;
		font-weight: 700;
		font-size: 0.86rem;
	}

	.dispatch-btn {
		min-height: 46px;
		min-width: 44px;
		width: 100%;
		padding: 0.65rem 0.85rem;
		border: 2px solid var(--ink);
		background: var(--ink);
		color: var(--card);
		font-family: inherit;
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.bay-card.is-priority .dispatch-btn {
		background: var(--signal);
		color: var(--ink);
	}

	.filter-btn:focus-visible,
	.dispatch-btn:focus-visible {
		outline: 3px solid var(--alert);
		outline-offset: 2px;
	}

	.board-footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		padding-top: 0.85rem;
		border-top: 3px solid var(--ink);
		font-size: 0.76rem;
		font-weight: 700;
	}

	@media (hover: hover) and (pointer: fine) {
		.filter-btn:not(.is-active):hover {
			background: var(--signal);
		}

		.dispatch-btn:hover {
			transform: translate(-2px, -2px);
			box-shadow: 3px 3px 0 var(--ink);
		}
	}

	@media (min-width: 768px) {
		.filter-strip {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.bay-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.bay-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
</style>
