<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type ValveState = 'OPEN' | 'CHILL' | 'PURGE';

	interface CryoValve {
		readonly id: string;
		readonly code: string;
		readonly line: string;
		readonly tempK: string;
		readonly pressureBar: string;
		readonly flowKgs: string;
		readonly state: ValveState;
		readonly note: string;
	}

	const VALVES: readonly CryoValve[] = [
		{
			id: 'cp-01',
			code: 'V-CH4-01',
			line: 'Main Liquid Methane Feed',
			tempK: '111.4 K',
			pressureBar: '4.8 bar',
			flowKgs: '142.0 kg/s',
			state: 'CHILL',
			note: 'Subcooled LCH4 recirculation active; turbopump inducer thermal equilibrium reached.'
		},
		{
			id: 'cp-02',
			code: 'V-LOX-04',
			line: 'LOX Preburner Bleed',
			tempK: '90.2 K',
			pressureBar: '6.2 bar',
			flowKgs: '38.4 kg/s',
			state: 'OPEN',
			note: 'Gaseous boil-off vented through flare stack; zero cavitation bubbles detected.'
		},
		{
			id: 'cp-03',
			code: 'V-HE-09',
			line: 'Helium Spin-Start Purge',
			tempK: '245.0 K',
			pressureBar: '18.5 bar',
			flowKgs: '1.8 kg/s',
			state: 'PURGE',
			note: 'Inert seal barrier active between oxidizer and fuel shaft bearings prior to ignition.'
		},
		{
			id: 'cp-04',
			code: 'V-CH4-06',
			line: 'Regenerative Nozzle Jacket',
			tempK: '114.2 K',
			pressureBar: '12.4 bar',
			flowKgs: '64.5 kg/s',
			state: 'CHILL',
			note: 'Copper-alloy cooling channels pre-chilled to prevent thermal shock at mainstage start.'
		},
		{
			id: 'cp-05',
			code: 'V-LOX-11',
			line: 'Main Oxidizer Run Valve',
			tempK: '89.8 K',
			pressureBar: '7.1 bar',
			flowKgs: '418.0 kg/s',
			state: 'OPEN',
			note: 'Dual-redundant pneumatic actuator armed; valve seat leak rate below 0.02 sccm.'
		},
		{
			id: 'cp-06',
			code: 'V-N2-02',
			line: 'Aft Interstage Inert Blanket',
			tempK: '282.0 K',
			pressureBar: '2.1 bar',
			flowKgs: '4.2 kg/s',
			state: 'PURGE',
			note: 'Dry gaseous nitrogen sweep maintaining oxygen concentration below 0.5% in engine bay.'
		}
	];

	type StateFilter = 'All' | ValveState;
	const FILTERS: readonly StateFilter[] = ['All', 'OPEN', 'CHILL', 'PURGE'];

	let activeFilter = $state<StateFilter>('All');
	let selectedId = $state<string>(VALVES[0].id);

	const visibleValves = $derived(
		activeFilter === 'All' ? VALVES : VALVES.filter((v) => v.state === activeFilter)
	);
	const activeValve = $derived(VALVES.find((v) => v.id === selectedId) ?? VALVES[0]);

	const cryoAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.cryo-block', {
					y: 12,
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

<main class="cryo-shell" {@attach cryoAttachment}>
	<header class="pad-bar cryo-block">
		<div class="brand-lock">
			<span class="cryo-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">CRYOPROPULSION KOUROU</p>
				<p class="brand-sub">ELM-4 · LCH4 / LOX TURBOPUMP CHILLDOWN OPERATIONS</p>
			</div>
		</div>
		<span class="pad-temp">LCH4 111.4 K · LOX 90.2 K · PAD ELM-4</span>
	</header>

	<section class="cryo-grid" aria-labelledby="cryo-heading">
		<div class="copy-pane cryo-block">
			<div>
				<p class="kicker">GUIANA SPACE CENTRE · CRYOGENIC MANIFOLD MATRIX</p>
				<h1 id="cryo-heading" class="cryo-title">
					Subcooled Methane,<br />
					<span class="ice-ink">Zero Cavitation.</span>
				</h1>
				<p class="cryo-lead">
					Closed-loop turbopump thermal conditioning and inert helium shaft-seal purging across
					six high-pressure methalox feedlines ahead of T-0 static-fire ignition.
				</p>
			</div>

			<div class="filter-bar" role="tablist" aria-label="Filter cryogenic valves by state">
				{#each FILTERS as filter (filter)}
					<button
						type="button"
						role="tab"
						class="f-btn"
						class:is-active={activeFilter === filter}
						aria-selected={activeFilter === filter}
						onclick={() => {
							activeFilter = filter;
						}}
					>
						{filter}
					</button>
				{/each}
			</div>
		</div>

		<aside class="valve-card cryo-block" aria-label="Active cryogenic valve detail">
			<div class="card-top">
				<span class="v-code">{activeValve.code}</span>
				<span class="state-pill" data-state={activeValve.state}>{activeValve.state}</span>
			</div>

			<div class="pid-box">
				<svg class="pid-svg" viewBox="0 0 360 96" role="img" aria-label={`Propellant manifold schematic for ${activeValve.code}`}>
					<line x1="20" y1="48" x2="128" y2="48" stroke="oklch(0.82 0.14 205)" stroke-width="2.4" />
					<line x1="232" y1="48" x2="340" y2="48" stroke="oklch(0.82 0.14 205)" stroke-width="2.4" />
					<polygon points="128,32 180,48 128,64" fill="oklch(0.82 0.14 205 / 0.2)" stroke="oklch(0.82 0.14 205)" stroke-width="1.8" />
					<polygon points="232,32 180,48 232,64" fill="oklch(0.82 0.14 205 / 0.2)" stroke="oklch(0.82 0.14 205)" stroke-width="1.8" />
					<line x1="180" y1="22" x2="180" y2="48" stroke="currentColor" stroke-width="1.6" />
					<rect x="164" y="10" width="32" height="14" fill="none" stroke="currentColor" stroke-width="1.4" />
					<text x="180" y="84" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="oklch(0.82 0.14 205)">
						{activeValve.code} · {activeValve.flowKgs}
					</text>
				</svg>
			</div>

			<h2 class="v-title">{activeValve.line}</h2>
			<p class="v-note">{activeValve.note}</p>

			<dl class="v-metrics">
				<div>
					<dt>CRYOGEN TEMP</dt>
					<dd class="is-ice">{activeValve.tempK}</dd>
				</div>
				<div>
					<dt>PRESSURE</dt>
					<dd>{activeValve.pressureBar}</dd>
				</div>
				<div>
					<dt>MASS FLOW</dt>
					<dd>{activeValve.flowKgs}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<section class="valve-index cryo-block" aria-labelledby="valves-heading">
		<div class="idx-head">
			<h2 id="valves-heading" class="index-label">MANIFOLD VALVE CHANNELS ({visibleValves.length} ACTIVE)</h2>
			<span class="idx-sub">PNEUMATIC ACTUATION 42 BAR HE · REDUNDANT SOLENOIDS</span>
		</div>
		<div class="valve-grid">
			{#each visibleValves as v (v.id)}
				{const isSelected = $derived(v.id === selectedId)}
				<button
					type="button"
					class="valve-tile"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = v.id;
					}}
				>
					<span class="vt-top">
						<span class="vt-code">{v.code}</span>
						<span class="state-pill" data-state={v.state}>{v.state}</span>
					</span>
					<strong class="vt-line">{v.line}</strong>
					<span class="vt-meta">{v.tempK} · {v.pressureBar} · {v.flowKgs}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.015 252);
		color: oklch(0.96 0.008 230);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.cryo-shell {
		--bg: oklch(0.11 0.015 252);
		--panel: oklch(0.16 0.018 252);
		--ink: oklch(0.96 0.008 230);
		--muted: oklch(0.76 0.014 235);
		--cyan: oklch(0.82 0.14 205);
		--green: oklch(0.76 0.15 152);
		--amber: oklch(0.8 0.15 78);
		--border: oklch(0.84 0.05 225 / 0.22);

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

	.pad-bar {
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

	.cryo-dot {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--cyan);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.brand-sub,
	.pad-temp {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.cryo-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.copy-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--cyan);
	}

	.cryo-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.ice-ink {
		color: var(--cyan);
	}

	.cryo-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.f-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--border);
		background: var(--panel);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.f-btn.is-active {
		background: var(--cyan);
		border-color: var(--cyan);
		color: oklch(0.11 0.015 252);
	}

	.valve-card {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.8rem;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.v-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.state-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		font-weight: 700;
		padding: 0.2rem 0.48rem;
		border: 1px solid currentColor;
	}

	.state-pill[data-state='OPEN'] {
		color: var(--green);
	}

	.state-pill[data-state='CHILL'] {
		color: var(--cyan);
	}

	.state-pill[data-state='PURGE'] {
		color: var(--amber);
	}

	.pid-box {
		background: var(--bg);
		border: 1px solid var(--border);
		padding: 0.55rem;
	}

	.pid-svg {
		width: 100%;
		height: 86px;
		display: block;
		color: var(--ink);
	}

	.v-title {
		margin: 0;
		font-size: 1.4rem;
		font-weight: 700;
	}

	.v-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.v-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.v-metrics div {
		padding: 0.6rem 0.7rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.v-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.v-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.v-metrics dd.is-ice {
		color: var(--cyan);
	}

	.valve-index {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.idx-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.index-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--cyan);
	}

	.idx-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.valve-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.valve-tile {
		text-align: left;
		padding: 0.85rem 1rem;
		background: var(--panel);
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		cursor: pointer;
	}

	.valve-tile.is-selected {
		border-color: var(--cyan);
		border-left-color: var(--cyan);
		background: oklch(0.2 0.025 245);
	}

	.vt-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.vt-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.vt-line {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.vt-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.valve-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.cryo-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.cryo-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.valve-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
