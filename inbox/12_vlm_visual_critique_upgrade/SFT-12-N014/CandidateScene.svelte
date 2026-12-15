<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface CraneSpec {
		readonly id: string;
		readonly model: string;
		readonly capacityT: string;
		readonly outreachM: string;
		readonly hoistSpeed: string;
		readonly windLimit: string;
		readonly railLoadKn: string;
		readonly berth: string;
		readonly curvePath: string;
	}

	const CRANES: readonly CraneSpec[] = [
		{
			id: 'kw-01',
			model: 'KW-850 GANTRY',
			capacityT: '85.0 T',
			outreachM: '68.0 M',
			hoistSpeed: '90 M/MIN',
			windLimit: '24 M/S',
			railLoadKn: '640 kN/m',
			berth: 'MAASVLAKTE II · BERTH 09',
			curvePath: 'M 24 22 L 130 22 Q 245 34, 380 78'
		},
		{
			id: 'kw-02',
			model: 'KW-1200 HEAVY LIFT',
			capacityT: '120.0 T',
			outreachM: '54.0 M',
			hoistSpeed: '62 M/MIN',
			windLimit: '22 M/S',
			railLoadKn: '890 kN/m',
			berth: 'EUROPOORT · QUAY 04',
			curvePath: 'M 24 14 L 110 14 Q 220 32, 380 86'
		},
		{
			id: 'kw-03',
			model: 'KW-640 PANAMAX',
			capacityT: '64.0 T',
			outreachM: '62.5 M',
			hoistSpeed: '105 M/MIN',
			windLimit: '26 M/S',
			railLoadKn: '510 kN/m',
			berth: 'WAALHAVEN · PIER 12',
			curvePath: 'M 24 32 L 155 32 Q 260 44, 380 74'
		},
		{
			id: 'kw-04',
			model: 'KW-980 TWIN-HOIST',
			capacityT: '98.0 T',
			outreachM: '72.0 M',
			hoistSpeed: '82 M/MIN',
			windLimit: '25 M/S',
			railLoadKn: '740 kN/m',
			berth: 'AMALIAHAVEN · BERTH 02',
			curvePath: 'M 24 18 L 145 18 Q 255 36, 380 80'
		}
	];

	let activeId = $state<string>(CRANES[0].id);
	const activeCrane = $derived(CRANES.find((c) => c.id === activeId) ?? CRANES[0]);

	const craneAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.steel-block', {
					y: 18,
					opacity: 0,
					duration: 0.6,
					stagger: 0.06,
					ease: 'power4.out'
				});

				gsap.to('.trolley-head', {
					x: 118,
					duration: 2.8,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="kran-shell" {@attach craneAttachment}>
	<header class="port-bar steel-block">
		<div class="port-brand">
			<span class="hazard-mark" aria-hidden="true"></span>
			<div>
				<p class="brand-name">KRANBAU WERK</p>
				<p class="port-loc">ROTTERDAM · MARITIME STRUCTURAL STEEL &amp; SHIP-TO-SHORE GANTRIES</p>
			</div>
		</div>
		<span class="wind-badge">NORTH SEA ANEMOMETER · 11.4 M/S · CLEAR</span>
	</header>

	<section class="gantry-grid" aria-labelledby="kran-heading">
		<div class="spec-hero steel-block">
			<div>
				<p class="kicker">PORT OF ROTTERDAM · STRUCTURAL LOAD LEDGER</p>
				<h1 id="kran-heading" class="kran-title">
					PORT STEEL.<br />
					<span class="orange-ink">RATED TO 120T.</span>
				</h1>
				<p class="kran-copy">
					Box-girder ship-to-shore container cranes engineered for ultra-large 24,000 TEU vessels
					along Maasvlakte II and Europoort deep-water berths.
				</p>
			</div>

			<div class="crane-tabs" role="tablist" aria-label="Select maritime crane model">
				{#each CRANES as crane (crane.id)}
					{const isSelected = $derived(crane.id === activeId)}
					<button
						type="button"
						role="tab"
						class="crane-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							activeId = crane.id;
						}}
					>
						<span class="cb-model">{crane.model}</span>
						<span class="cb-berth">{crane.berth}</span>
						<span class="cb-cap">{crane.capacityT}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="load-deck steel-block" aria-label="Selected crane structural diagram">
			<div class="diagram-box">
				<svg
					class="crane-svg"
					viewBox="0 0 380 180"
					role="img"
					aria-label={`Gantry crane schematic for ${activeCrane.model}`}
				>
					<line x1="16" y1="48" x2="364" y2="48" stroke="currentColor" stroke-width="5" />
					<line x1="94" y1="48" x2="66" y2="160" stroke="currentColor" stroke-width="4.5" />
					<line x1="226" y1="48" x2="254" y2="160" stroke="currentColor" stroke-width="4.5" />
					<line x1="80" y1="104" x2="240" y2="104" stroke="currentColor" stroke-width="3" />
					<line x1="16" y1="162" x2="364" y2="162" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" />
					<g class="trolley-head">
						<rect x="96" y="51" width="36" height="14" fill="oklch(0.68 0.21 40)" />
						<line x1="114" y1="65" x2="114" y2="120" stroke="oklch(0.68 0.21 40)" stroke-width="2.2" />
						<rect x="96" y="120" width="36" height="18" fill="oklch(0.68 0.21 40)" />
					</g>
				</svg>
				<span class="berth-tag">{activeCrane.berth} · RAIL {activeCrane.railLoadKn}</span>
			</div>

			<div class="moment-box">
				<div class="mb-head">
					<span>OUTREACH LOAD-MOMENT ENVELOPE (20M → {activeCrane.outreachM})</span>
					<span class="orange-ink">{activeCrane.capacityT} PEAK</span>
				</div>
				<svg class="moment-svg" viewBox="0 0 400 100" role="img" aria-label="Boom outreach load moment curve">
					<line x1="20" y1="88" x2="386" y2="88" stroke="currentColor" stroke-opacity="0.25" />
					<line x1="20" y1="10" x2="20" y2="88" stroke="currentColor" stroke-opacity="0.25" />
					<path d={activeCrane.curvePath} fill="none" stroke="oklch(0.68 0.21 40)" stroke-width="3" />
				</svg>
			</div>

			<dl class="load-matrix">
				<div class="lm-cell">
					<dt>SAFE WORKING LOAD</dt>
					<dd class="is-orange">{activeCrane.capacityT}</dd>
				</div>
				<div class="lm-cell">
					<dt>MAX OUTREACH</dt>
					<dd>{activeCrane.outreachM}</dd>
				</div>
				<div class="lm-cell">
					<dt>HOIST VELOCITY</dt>
					<dd>{activeCrane.hoistSpeed}</dd>
				</div>
				<div class="lm-cell">
					<dt>GUST CUTOFF</dt>
					<dd>{activeCrane.windLimit}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<footer class="quay-strip steel-block" aria-label="Quay rail and storm lock telemetry">
		<div class="qs-cell">
			<span class="qs-k">QUAY RAIL GAUGE</span>
			<strong class="qs-v">30.48 M · A150 CRANE RAIL</strong>
		</div>
		<div class="qs-cell">
			<span class="qs-k">STORM PIN LOCK</span>
			<strong class="qs-v">ENGAGED &gt; 24 M/S</strong>
		</div>
		<div class="qs-cell">
			<span class="qs-k">ANTI-SWAY SERVO</span>
			<strong class="qs-v">LASER + IMU · ±15 MM</strong>
		</div>
		<div class="qs-cell">
			<span class="qs-k">SHORE POWER BUS</span>
			<strong class="qs-v">10 KV AC · REGEN 38%</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.006 260);
		color: oklch(0.96 0.005 90);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.kran-shell {
		--bg: oklch(0.11 0.006 260);
		--panel: oklch(0.16 0.008 260);
		--ink: oklch(0.96 0.005 90);
		--muted: oklch(0.76 0.008 90);
		--orange: oklch(0.68 0.21 40);
		--border: oklch(0.96 0.005 90 / 0.22);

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

	.port-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.15rem;
		background: var(--panel);
		border: 2px solid var(--border);
	}

	.port-brand {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.hazard-mark {
		width: 18px;
		height: 30px;
		background: repeating-linear-gradient(-45deg, var(--orange), var(--orange) 5px, var(--bg) 5px, var(--bg) 10px);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.92rem;
		font-weight: 800;
		letter-spacing: 0.08em;
	}

	.port-loc {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.wind-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--orange);
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--orange);
	}

	.gantry-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		flex: 1;
	}

	.spec-hero {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--orange);
	}

	.kran-title {
		margin: 0 0 0.85rem;
		font-family: 'Unbounded Variable', sans-serif;
		font-size: clamp(2.2rem, 4.1vw, 3.65rem);
		font-weight: 800;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.orange-ink {
		color: var(--orange);
	}

	.kran-copy {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.crane-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.crane-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 2px solid var(--border);
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 0.4rem 0.75rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.crane-btn.is-active {
		border-color: var(--orange);
		background: oklch(0.68 0.21 40 / 0.14);
	}

	.cb-model {
		font-family: 'Unbounded Variable', sans-serif;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.cb-berth {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.cb-cap {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
		font-weight: 700;
		color: var(--orange);
	}

	.load-deck {
		background: var(--panel);
		border: 2px solid var(--border);
		display: flex;
		flex-direction: column;
	}

	.diagram-box {
		position: relative;
		flex: 1;
		padding: 1.5rem 1.25rem;
		background: oklch(0.13 0.007 260);
		border-bottom: 2px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.crane-svg {
		width: 100%;
		height: 215px;
		display: block;
		color: var(--ink);
	}

	.berth-tag {
		display: inline-block;
		align-self: flex-start;
		margin-top: 0.5rem;
		background: var(--orange);
		color: oklch(0.11 0.006 260);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-weight: 800;
		padding: 0.25rem 0.6rem;
	}

	.moment-box {
		padding: 1rem 1.25rem;
		border-bottom: 2px solid var(--border);
	}

	.mb-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
		margin-bottom: 0.35rem;
	}

	.moment-svg {
		width: 100%;
		height: 100px;
		display: block;
		color: var(--ink);
	}

	.load-matrix {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
	}

	.lm-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.lm-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.lm-cell dd {
		margin: 0.25rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.05rem;
		font-weight: 700;
	}

	.lm-cell dd.is-orange {
		color: var(--orange);
	}

	.quay-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 2px solid var(--border);
	}

	.qs-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.qs-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.qs-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 768px) {
		.crane-btn {
			grid-template-columns: 195px 1fr auto;
		}

		.cb-berth {
			display: inline;
		}
	}

	@media (min-width: 1024px) {
		.kran-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.gantry-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.quay-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.qs-cell {
			border-bottom: 0;
		}

		.qs-cell:last-child {
			border-right: 0;
		}
	}
</style>
