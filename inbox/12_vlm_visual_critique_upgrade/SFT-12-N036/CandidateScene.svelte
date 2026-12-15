<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface ProfileEntry {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly sectionMm: string;
		readonly wallMm: string;
		readonly finish: string;
		readonly spanM: string;
		readonly weightKgM: string;
	}

	const PROFILES: readonly ProfileEntry[] = [
		{
			id: 'mb-01',
			code: 'MW-38R',
			name: 'Milled Round Handrail',
			sectionMm: 'Ø 38.0 mm',
			wallMm: '3.5 mm',
			finish: 'Hand-Waxed Raw Brass',
			spanM: '2.40 m',
			weightKgM: '3.22 kg/m'
		},
		{
			id: 'mb-02',
			code: 'MW-50F',
			name: 'Chamfered Balustrade Bar',
			sectionMm: '50 × 12 mm',
			wallMm: 'Solid Billet',
			finish: 'Bead-Blasted Bronze',
			spanM: '1.85 m',
			weightKgM: '5.08 kg/m'
		},
		{
			id: 'mb-03',
			code: 'MW-24C',
			name: 'Recessed Concrete Shadow Gap',
			sectionMm: '24 × 18 mm',
			wallMm: '2.5 mm',
			finish: 'Satin Patinated Brass',
			spanM: '3.20 m',
			weightKgM: '1.46 kg/m'
		},
		{
			id: 'mb-04',
			code: 'MW-64T',
			name: 'T-Section Curtain Wall Mullion',
			sectionMm: '64 × 22 mm',
			wallMm: '4.0 mm',
			finish: 'Burnished Architectural Bronze',
			spanM: '3.60 m',
			weightKgM: '4.18 kg/m'
		},
		{
			id: 'mb-05',
			code: 'MW-18S',
			name: 'Terrazzo Expansion Strip',
			sectionMm: '18 × 4 mm',
			wallMm: 'Solid Strip',
			finish: 'Honed Flush Brass',
			spanM: '4.00 m',
			weightKgM: '0.62 kg/m'
		}
	];

	let selectedId = $state<string>(PROFILES[0].id);
	const activeProfile = $derived(PROFILES.find((p) => p.id === selectedId) ?? PROFILES[0]);

	const baselAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.basel-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="basel-shell" {@attach baselAttachment}>
	<header class="mauer-bar basel-block">
		<div class="brand-lock">
			<span class="brass-mark" aria-hidden="true"></span>
			<div>
				<p class="brand-name">MAUERWERK BASEL</p>
				<p class="loc-tag">BASEL · ARCHITECTURAL CONCRETE &amp; EXTRUDED BRASS PROFILES</p>
			</div>
		</div>
		<span class="sia-tag">SIA 262 · CuZn39Pb3 EXTRUSION SCHEDULE</span>
	</header>

	<section class="spec-split" aria-labelledby="basel-heading">
		<div class="copy-pane basel-block">
			<p class="kicker">RHEIN ARCHITECTURAL METALWORK · MILLING TOLERANCE ±0.1 MM</p>
			<h1 id="basel-heading" class="basel-title">
				Exposed Aggregate.<br />
				<span class="brass-ink">0.1mm Brass Joinery.</span>
			</h1>
			<p class="basel-lead">
				Precision-extruded brass handrails, shadow-gap reveals, and recessed expansion profiles
				engineered to seat flush into board-formed architectural concrete across Basel and Zürich.
			</p>
		</div>

		<aside class="profile-card basel-block" aria-label="Active brass profile specification">
			<div class="card-top">
				<span class="code-tag">{activeProfile.code}</span>
				<span class="span-tag">MAX SPAN {activeProfile.spanM}</span>
			</div>

			<div class="section-preview">
				<svg class="ext-svg" viewBox="0 0 200 120" role="img" aria-label={`Cross section for ${activeProfile.name}`}>
					<rect x="24" y="20" width="152" height="80" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3" />
					<circle cx="100" cy="60" r="34" fill="none" stroke="oklch(0.78 0.125 82)" stroke-width="6" />
					<line x1="100" y1="12" x2="100" y2="108" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="2 3" />
					<line x1="46" y1="60" x2="154" y2="60" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="2 3" />
				</svg>
				<div>
					<h2 class="prof-name">{activeProfile.name}</h2>
					<p class="prof-finish">{activeProfile.finish}</p>
				</div>
			</div>

			<dl class="prof-grid">
				<div>
					<dt>SECTION</dt>
					<dd>{activeProfile.sectionMm}</dd>
				</div>
				<div>
					<dt>WALL GAUGE</dt>
					<dd>{activeProfile.wallMm}</dd>
				</div>
				<div>
					<dt>LINEAR WEIGHT</dt>
					<dd>{activeProfile.weightKgM}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<section class="ledger-wrap basel-block" aria-labelledby="profiles-heading">
		<div class="ledger-head">
			<h2 id="profiles-heading" class="ledger-label">TABULAR MILLING SCHEDULE (5 PROFILES)</h2>
			<span class="ledger-sub">STANDARD MILL LENGTH 6,000 MM · CONCEALED ANCHOR CLIPS</span>
		</div>
		<div class="prof-list" role="tablist" aria-label="Select railing profile">
			{#each PROFILES as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					role="tab"
					class="prof-row"
					class:is-selected={isSelected}
					aria-selected={isSelected}
					onclick={() => {
						selectedId = item.id;
					}}
				>
					<span class="pr-code">{item.code}</span>
					<strong class="pr-name">{item.name}</strong>
					<span class="pr-fin">{item.finish}</span>
					<span class="pr-sec">{item.sectionMm}</span>
					<span class="pr-span">{item.spanM}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.19 0.008 85);
		color: oklch(0.95 0.01 86);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.basel-shell {
		--bg: oklch(0.19 0.008 85);
		--panel: oklch(0.24 0.009 85);
		--ink: oklch(0.95 0.01 86);
		--muted: oklch(0.76 0.012 86);
		--brass: oklch(0.78 0.125 82);
		--border: oklch(0.78 0.125 82 / 0.28);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--bg);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.2rem;
	}

	.mauer-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--border);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.brass-mark {
		width: 12px;
		height: 28px;
		background: var(--brass);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.loc-tag {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.sia-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--brass);
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--border);
	}

	.spec-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.copy-pane {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.8rem;
	}

	.kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--brass);
	}

	.basel-title {
		margin: 0;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.96;
		letter-spacing: -0.03em;
	}

	.brass-ink {
		color: var(--brass);
	}

	.basel-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.profile-card {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.9rem;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
	}

	.code-tag {
		color: var(--brass);
		font-weight: 700;
	}

	.span-tag {
		color: var(--muted);
	}

	.section-preview {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.9rem;
		align-items: center;
		padding: 0.75rem;
		background: oklch(0.16 0.008 85);
		border: 1px solid var(--border);
	}

	.ext-svg {
		width: 160px;
		height: 98px;
		display: block;
		color: var(--ink);
	}

	.prof-name {
		margin: 0 0 0.25rem;
		font-size: 1.35rem;
		font-weight: 700;
	}

	.prof-finish {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--brass);
	}

	.prof-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.prof-grid div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.prof-grid dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.prof-grid dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
		font-weight: 700;
	}

	.ledger-wrap {
		background: var(--panel);
		border: 1px solid var(--border);
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.ledger-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.85rem 1.25rem;
		border-bottom: 1px solid var(--border);
	}

	.ledger-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--brass);
	}

	.ledger-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.prof-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.prof-row {
		width: 100%;
		min-height: 50px;
		padding: 0.75rem 1.25rem;
		border: 0;
		border-bottom: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 74px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.prof-row:last-child {
		border-bottom: 0;
	}

	.prof-row.is-selected {
		background: oklch(0.78 0.125 82 / 0.12);
		border-left-color: var(--brass);
	}

	.pr-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--brass);
		font-weight: 700;
	}

	.pr-name {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.pr-fin,
	.pr-span {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	.pr-sec {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
	}

	@media (min-width: 768px) {
		.section-preview {
			grid-template-columns: 165px 1fr;
		}

		.prof-row {
			grid-template-columns: 82px 1fr 190px 104px 72px;
		}

		.pr-fin,
		.pr-span {
			display: inline;
		}
	}

	@media (min-width: 1024px) {
		.basel-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.spec-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}
	}
</style>
