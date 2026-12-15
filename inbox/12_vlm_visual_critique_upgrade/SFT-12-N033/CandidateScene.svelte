<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type AuditState = 'STABLE' | 'MONITOR' | 'QUARANTINE';

	interface CastRecord {
		readonly id: string;
		readonly inv: string;
		readonly piece: string;
		readonly rhPct: string;
		readonly rhVal: number;
		readonly tempC: string;
		readonly lux: string;
		readonly state: AuditState;
		readonly gallery: string;
		readonly note: string;
	}

	const CASTS: readonly CastRecord[] = [
		{
			id: 'gg-01',
			inv: 'BOL-1822',
			piece: 'Torso of the Belvedere (Plaster)',
			rhPct: '47.2% RH',
			rhVal: 47.2,
			tempC: '20.1 °C',
			lux: '110 lx',
			state: 'STABLE',
			gallery: 'SALA II',
			note: 'Surface gypsum firm; dry brush micro-dusting scheduled ahead of autumn equinox inspection.'
		},
		{
			id: 'gg-02',
			inv: 'BOL-1794',
			piece: 'Fresco Pigment Study: Ultramarine',
			rhPct: '53.8% RH',
			rhVal: 53.8,
			tempC: '21.4 °C',
			lux: '65 lx',
			state: 'MONITOR',
			gallery: 'SALA IV',
			note: 'Elevated humidity near north courtyard clerestory; conditioned silica buffer cartridge queued.'
		},
		{
			id: 'gg-03',
			inv: 'BOL-1841',
			piece: 'Corinthian Capital Piece-Mould',
			rhPct: '59.1% RH',
			rhVal: 59.1,
			tempC: '22.0 °C',
			lux: '50 lx',
			state: 'QUARANTINE',
			gallery: 'LAB B',
			note: 'Hairline salt efflorescence detected along base plinth; moved to dry conservation chamber.'
		},
		{
			id: 'gg-04',
			inv: 'BOL-1808',
			piece: 'Nike of Samothrace Drapery Cast',
			rhPct: '46.5% RH',
			rhVal: 46.5,
			tempC: '19.8 °C',
			lux: '125 lx',
			state: 'STABLE',
			gallery: 'SALA I',
			note: 'Iron armature X-ray verified free of oxidation; shellac patina intact across wing folds.'
		},
		{
			id: 'gg-05',
			inv: 'BOL-1856',
			piece: 'Laocoön Head & Neck Study',
			rhPct: '48.9% RH',
			rhVal: 48.9,
			tempC: '20.3 °C',
			lux: '95 lx',
			state: 'STABLE',
			gallery: 'SALA III',
			note: 'Recent laser-profilometry baseline logged; plaster seams stable with zero hairline propagation.'
		},
		{
			id: 'gg-06',
			inv: 'BOL-1779',
			piece: 'Portico dei Servi Keystone Cast',
			rhPct: '54.4% RH',
			rhVal: 54.4,
			tempC: '21.1 °C',
			lux: '80 lx',
			state: 'MONITOR',
			gallery: 'SALA IV',
			note: 'Minor darkening along recessed acanthus undercut; dehumidifier intake calibrated to 48% target.'
		}
	];

	let selectedId = $state<string>(CASTS[0].id);
	let vaultMode = $state<'OPEN DISPLAY' | 'QUARANTINE LOCK'>('OPEN DISPLAY');

	const activeCast = $derived(CASTS.find((c) => c.id === selectedId) ?? CASTS[0]);

	const gessoAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.gesso-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power2.out'
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="gesso-shell" {@attach gessoAttachment}>
	<header class="audit-bar gesso-block">
		<div class="brand-lock">
			<span class="monogram" aria-hidden="true">GG</span>
			<div>
				<p class="brand-name">GALLERIA GESSO</p>
				<p class="brand-sub">BOLOGNA · PLASTER CAST CONSERVATION &amp; HYGROMETRY ARCHIVE</p>
			</div>
		</div>

		<div class="vault-actions" role="group" aria-label="Conservation room protocol">
			<button
				type="button"
				class="proto-btn"
				class:is-active={vaultMode === 'OPEN DISPLAY'}
				aria-pressed={vaultMode === 'OPEN DISPLAY'}
				onclick={() => {
					vaultMode = 'OPEN DISPLAY';
				}}
			>
				OPEN DISPLAY
			</button>
			<button
				type="button"
				class="proto-btn is-quarantine"
				class:is-active={vaultMode === 'QUARANTINE LOCK'}
				aria-pressed={vaultMode === 'QUARANTINE LOCK'}
				onclick={() => {
					vaultMode = 'QUARANTINE LOCK';
				}}
			>
				QUARANTINE LOCK
			</button>
		</div>
	</header>

	<section class="audit-grid" aria-labelledby="gesso-heading">
		<div class="ledger-pane gesso-block">
			<div class="pane-head">
				<div>
					<p class="pane-kicker">GYPSOTHECA BOLOGNESE · CONSERVATION REGISTRY</p>
					<h1 id="gesso-heading" class="pane-title">Conservation Condition Ledger</h1>
				</div>
				<span class="pane-sub">6 PLASTER CASTS · SAFE CORRIDOR 45–52% RH</span>
			</div>

			<div class="cast-list">
				{#each CASTS as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						class="cast-row"
						class:is-selected={isSelected}
						aria-pressed={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="c-inv">{item.inv}</span>
						<span class="c-main">
							<strong class="c-piece">{item.piece}</strong>
							<span class="c-loc">{item.gallery} · {item.tempC} · {item.lux}</span>
						</span>
						<span class="c-rh">{item.rhPct}</span>
						<span class="state-tag" data-state={item.state}>{item.state}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="detail-card gesso-block" aria-label="Selected cast condition dossier">
			<div class="card-top">
				<span class="inv-badge">{activeCast.inv} · {activeCast.gallery}</span>
				<span class="state-tag" data-state={activeCast.state}>{activeCast.state}</span>
			</div>
			<h2 class="piece-title">{activeCast.piece}</h2>
			<p class="piece-note">{activeCast.note}</p>

			<div class="hygro-box">
				<div class="hygro-head">
					<span>RELATIVE HUMIDITY PROFILE (TARGET 45–52% RH)</span>
					<span>{activeCast.rhPct}</span>
				</div>
				<svg class="hygro-svg" viewBox="0 0 360 110" role="img" aria-label="Gallery humidity safe corridor">
					<rect x="20" y="30" width="320" height="44" fill="oklch(0.5 0.11 150 / 0.1)" stroke="oklch(0.45 0.11 150 / 0.35)" stroke-dasharray="3 3" />
					{#each CASTS as c, i (c.id)}
						<rect
							x={34 + i * 52}
							y={100 - (c.rhVal - 35) * 3.1}
							width="28"
							height={(c.rhVal - 35) * 3.1}
							fill={c.id === selectedId ? 'oklch(0.5 0.12 42)' : 'oklch(0.2 0.014 60 / 0.25)'}
						/>
						<text x={48 + i * 52} y="108" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="8" fill="currentColor">
							{c.inv.slice(-4)}
						</text>
					{/each}
				</svg>
			</div>

			<dl class="audit-specs">
				<div>
					<dt>HUMIDITY</dt>
					<dd>{activeCast.rhPct}</dd>
				</div>
				<div>
					<dt>TEMPERATURE</dt>
					<dd>{activeCast.tempC}</dd>
				</div>
				<div>
					<dt>ILLUMINANCE</dt>
					<dd>{activeCast.lux}</dd>
				</div>
				<div>
					<dt>VAULT PROTOCOL</dt>
					<dd>{vaultMode}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<footer class="climate-strip gesso-block" aria-label="Museum environmental conservation sensors">
		<div class="cs-cell">
			<span class="cs-k">SILICA BUFFER BANK</span>
			<strong class="cs-v">84% CAPACITY · SALA IV</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">UV FILTRATION</span>
			<strong class="cs-v">&lt; 12 µW/LM · MUSEUM GRADE</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">AIR EXCHANGE</span>
			<strong class="cs-v">0.6 ACH · HEPA H14</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">NEXT CONSERVATOR LOG</span>
			<strong class="cs-v">18:00 CET · DR. FERRARI</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.013 82);
		color: oklch(0.2 0.014 60);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.gesso-shell {
		--paper: oklch(0.955 0.013 82);
		--card: oklch(0.985 0.009 82);
		--ink: oklch(0.2 0.014 60);
		--muted: oklch(0.42 0.016 60);
		--ochre: oklch(0.5 0.12 42);
		--green: oklch(0.44 0.13 150);
		--red: oklch(0.54 0.18 28);
		--rule: oklch(0.2 0.014 60 / 0.18);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--paper);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.2rem;
	}

	.audit-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1.25rem;
		background: var(--card);
		border: 1px solid var(--rule);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.monogram {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1px solid var(--ink);
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 0.95rem;
		font-weight: 600;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.vault-actions {
		display: flex;
		gap: 0.5rem;
	}

	.proto-btn {
		min-height: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--ink);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.proto-btn.is-active {
		background: var(--ink);
		color: var(--card);
	}

	.proto-btn.is-quarantine.is-active {
		background: var(--red);
		border-color: var(--red);
		color: oklch(0.99 0.005 82);
	}

	.audit-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.2rem;
		flex: 1;
	}

	.ledger-pane {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.pane-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 1.05rem 1.25rem;
		border-bottom: 1px solid var(--rule);
	}

	.pane-kicker {
		margin: 0 0 0.25rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		color: var(--ochre);
	}

	.pane-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(1.35rem, 2.2vw, 1.85rem);
		font-weight: 500;
	}

	.pane-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.cast-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.cast-row {
		width: 100%;
		text-align: left;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		padding: 0.85rem 1.25rem;
		display: grid;
		grid-template-columns: 78px 1fr;
		gap: 0.35rem 0.75rem;
		align-items: center;
		cursor: pointer;
	}

	.cast-row:last-child {
		border-bottom: 0;
	}

	.cast-row.is-selected {
		background: oklch(0.5 0.12 42 / 0.08);
		border-left-color: var(--ochre);
	}

	.c-inv {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		color: var(--ochre);
	}

	.c-main {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.c-piece {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.c-loc {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.c-rh {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-variant-numeric: tabular-nums;
	}

	.state-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		font-weight: 700;
		padding: 0.22rem 0.5rem;
		border: 1px solid currentColor;
		justify-self: start;
	}

	.state-tag[data-state='STABLE'] {
		color: var(--green);
	}

	.state-tag[data-state='MONITOR'] {
		color: var(--ochre);
	}

	.state-tag[data-state='QUARANTINE'] {
		color: var(--red);
	}

	.detail-card {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.inv-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--ochre);
	}

	.piece-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.55rem;
		font-weight: 500;
	}

	.piece-note {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.hygro-box {
		border: 1px solid var(--rule);
		background: var(--paper);
		padding: 0.85rem;
	}

	.hygro-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
		margin-bottom: 0.45rem;
	}

	.hygro-svg {
		width: 100%;
		height: 105px;
		display: block;
		color: var(--ink);
	}

	.audit-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.audit-specs div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.audit-specs dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.audit-specs dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.climate-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--card);
		border: 1px solid var(--rule);
	}

	.cs-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.cs-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.cs-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 1024px) {
		.gesso-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.audit-grid {
			grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
			align-items: stretch;
		}

		.cast-row {
			grid-template-columns: 84px 1fr 82px 98px;
			flex: 1;
		}

		.state-tag {
			justify-self: end;
		}

		.climate-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.cs-cell {
			border-bottom: 0;
		}

		.cs-cell:last-child {
			border-right: 0;
		}
	}
</style>
