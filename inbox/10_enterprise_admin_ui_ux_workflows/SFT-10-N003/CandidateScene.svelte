<script lang="ts">
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/cormorant-garamond/600.css';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type LoanStatus = 'All' | 'On Loan' | 'In Transit' | 'Vaulted' | 'Conservation';

	interface ArtworkLot {
		id: string;
		accession: string;
		title: string;
		artist: string;
		institution: string;
		status: Exclude<LoanStatus, 'All'>;
		luxLimit: string;
		climateSealed: boolean;
		courierAssigned: boolean;
		indemnityActive: boolean;
		notes: string;
	}

	const INITIAL_LOTS: ArtworkLot[] = [
		{
			id: 'cv-01',
			accession: 'ACC-1912.04',
			title: 'Still Life with Ochre Vessel',
			artist: 'G. Morandi (1949)',
			institution: 'Kunsthalle Basel',
			status: 'On Loan',
			luxLimit: '150 lx',
			climateSealed: true,
			courierAssigned: true,
			indemnityActive: true,
			notes: 'Displayed in Gallery II under UV-filtered glazing; condition check logged 08:00 CET.'
		},
		{
			id: 'cv-02',
			accession: 'ACC-1884.19',
			title: 'Study of Limestone Arches',
			artist: 'C. Corot (1862)',
			institution: 'Musée Fabre',
			status: 'In Transit',
			luxLimit: '50 lx',
			climateSealed: true,
			courierAssigned: true,
			indemnityActive: true,
			notes: 'Climate-buffered crate #09 en route via Lyon air-ride van; shock logger 0.04g nominal.'
		},
		{
			id: 'cv-03',
			accession: 'ACC-1961.08',
			title: 'Alabaster Relief No. 7',
			artist: 'B. Hepworth (1958)',
			institution: 'North Wing Vault B',
			status: 'Vaulted',
			luxLimit: '200 lx',
			climateSealed: true,
			courierAssigned: false,
			indemnityActive: false,
			notes: 'Stored on acid-free plinth; scheduled for autumn Venice Biennale loan review.'
		},
		{
			id: 'cv-04',
			accession: 'ACC-1790.22',
			title: 'Botanical Folio — Plate IV',
			artist: 'P.-J. Redouté (1804)',
			institution: 'Paper Lab East',
			status: 'Conservation',
			luxLimit: '45 lx',
			climateSealed: false,
			courierAssigned: false,
			indemnityActive: true,
			notes: 'Non-invasive pigment spectroscopy underway prior to hinging in Japanese kozo tissue.'
		}
	];

	const HUMIDITY_RH = [49.8, 50.1, 50.4, 50.2, 49.9, 50.0, 50.3, 50.5, 50.1, 49.7, 50.0, 50.2];
	const VAULT_SENSORS = [
		{ zone: 'Gallery II · RH', pct: 50 },
		{ zone: 'Vault B · RH', pct: 48 },
		{ zone: 'Crate 09 · Buffer', pct: 51 }
	];
	const FILTERS: LoanStatus[] = ['All', 'On Loan', 'In Transit', 'Vaulted', 'Conservation'];

	let lots = $state<ArtworkLot[]>(INITIAL_LOTS.map((l) => ({ ...l })));
	let activeFilter = $state<LoanStatus>('All');
	let selectedId = $state<string>(INITIAL_LOTS[0]?.id ?? 'cv-01');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let statusNotice = $state('Vault climate stable · 50.1% RH · 20.4°C');

	const visibleLots = $derived.by(() =>
		activeFilter === 'All' ? lots : lots.filter((l) => l.status === activeFilter)
	);

	const activeLot = $derived.by(
		() => lots.find((l) => l.id === selectedId) ?? lots[0] ?? INITIAL_LOTS[0]
	);

	const climateCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, HUMIDITY_RH.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([48, 52]).range([h - 10, 10]);
		const l = line<number>()
			.x((_d, i) => x(i))
			.y((d) => y(d))
			.curve(curveMonotoneX);
		const a = area<number>()
			.x((_d, i) => x(i))
			.y0(h - 6)
			.y1((d) => y(d))
			.curve(curveMonotoneX);
		return {
			linePath: l(HUMIDITY_RH) ?? '',
			areaPath: a(HUMIDITY_RH) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'm1', label: 'Filter artworks in transit', tag: 'TRANSIT', run: () => setFilter('In Transit') },
		{ id: 'm2', label: 'Filter conservation lab works', tag: 'LAB', run: () => setFilter('Conservation') },
		{ id: 'm3', label: 'Show complete collection registry', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'm4', label: 'Certify provenance & courier signoff', tag: 'SIGN', run: () => certifySelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: LoanStatus) {
		const apply = () => {
			activeFilter = next;
		};
		if (
			typeof document !== 'undefined' &&
			typeof document.startViewTransition === 'function' &&
			!reducedMotion
		) {
			document.startViewTransition(apply);
		} else {
			apply();
		}
	}

	function toggleControl(id: string, key: 'climateSealed' | 'courierAssigned' | 'indemnityActive') {
		lots = lots.map((l) => (l.id === id ? { ...l, [key]: !l[key] } : l));
		statusNotice = `Updated ${key} on ${id.toUpperCase()}`;
	}

	function certifySelected() {
		const target = activeLot;
		if (!target) return;
		lots = lots.map((l) =>
			l.id === target.id
				? { ...l, climateSealed: true, courierAssigned: true, indemnityActive: true }
				: l
		);
		statusNotice = `Certified registrar dossier for ${target.accession}`;
	}

	const mountVault: Attachment<HTMLElement> = (node) => {
		reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				paletteOpen = !paletteOpen;
				paletteQuery = '';
			} else if (e.key === 'Escape') {
				paletteOpen = false;
				drawerOpen = false;
			}
		};
		window.addEventListener('keydown', onKeyDown);

		const ctx = gsap.context(() => {
			if (reducedMotion) return;

			gsap.to('.climate-dot', {
				opacity: 0.35,
				duration: 1.5,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.hygro-cursor', {
				x: 294,
				duration: 5.0,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.sensor-fill', {
				scaleX: 0.91,
				transformOrigin: 'left center',
				duration: 1.8,
				stagger: { each: 0.35, repeat: -1, yoyo: true },
				ease: 'sine.inOut'
			});
		}, node);

		return () => {
			window.removeEventListener('keydown', onKeyDown);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="museum-shell" {@attach mountVault}>
	<header class="topbar">
		<div class="brand">
			<span class="plinth-mark" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
					<rect x="3" y="4" width="14" height="12" />
					<path d="M6 12l3-3 2.5 2.5L14 9" />
				</svg>
			</span>
			<span class="brand-name">Curatoris Vault</span>
			<span class="brand-sub">Provenance &amp; Institutional Loan Registry</span>
		</div>
		<div class="top-actions">
			<span class="climate-pill">
				<span class="climate-dot" aria-hidden="true"></span>
				<span>50.1% RH</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Catalogue</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="gallery-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">REGISTRAR ARCHIVE · PROVENANCE CONTROL</p>
				<h1>Collection Loans &amp; Conservation Ledger</h1>
				<p class="lead">
					Oversee institutional loan agreements, crate shock telemetry, and gallery micro-climate tolerances across permanent holdings.
				</p>
			</div>
			<div class="metrics">
				<div class="metric-tile">
					<span class="mono-k">REGISTERED LOTS</span>
					<strong>{lots.length} WORKS</strong>
				</div>
				<div class="metric-tile">
					<span class="mono-k">INDEMNITY COVER</span>
					<strong>CHF 48.2M</strong>
				</div>
				<div class="metric-tile">
					<span class="mono-k">MEAN LUX</span>
					<strong>112 lx</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="registry-card" aria-label="Artwork Loan Registry">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Loan status filter">
						{#each FILTERS as f (f)}
							<button
								type="button"
								role="tab"
								aria-selected={activeFilter === f}
								class={['filter-pill', { active: activeFilter === f }]}
								onclick={() => setFilter(f)}
							>
								{f}
							</button>
						{/each}
					</div>
					<span class="mono-note">{statusNotice}</span>
				</div>

				<div class="lot-list">
					{#each visibleLots as lot (lot.id)}
						<button
							type="button"
							class={['lot-row', { selected: activeLot?.id === lot.id }]}
							onclick={() => {
								selectedId = lot.id;
								drawerOpen = true;
							}}
						>
							<div class="lot-info">
								<span class="mono-acc">{lot.accession} · {lot.luxLimit}</span>
								<strong class="lot-title">{lot.title}</strong>
								<span class="lot-sub">{lot.artist} — {lot.institution}</span>
							</div>
							<span class={['lot-badge', { transit: lot.status === 'In Transit', lab: lot.status === 'Conservation' }]}>
								{lot.status}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="climate-col" aria-label="Micro-Climate Telemetry">
				<div class="panel">
					<div class="panel-top">
						<span class="mono-k">GALLERY II · RELATIVE HUMIDITY</span>
						<span class="mono-acc">±0.4% TOL</span>
					</div>
					<svg class="rh-svg" viewBox="0 0 320 88" role="img" aria-label="Relative humidity telemetry curve">
						<path d={climateCurve.areaPath} fill="oklch(54% 0.12 48 / 0.14)" />
						<path d={climateCurve.linePath} fill="none" stroke="oklch(54% 0.12 48)" stroke-width="2" />
						<line
							class="hygro-cursor"
							x1="12"
							y1="8"
							x2="12"
							y2="82"
							stroke="oklch(24% 0.02 55 / 0.55)"
							stroke-width="1.4"
							stroke-dasharray="3 3"
						/>
					</svg>
				</div>

				<div class="panel">
					<div class="panel-top">
						<span class="mono-k">HYGROMETER ZONES</span>
						<span class="mono-acc">3 ACTIVE</span>
					</div>
					<div class="sensor-list">
						{#each VAULT_SENSORS as s (s.zone)}
							<div>
								<div class="sensor-top">
									<span class="mono-k">{s.zone}</span>
									<span class="mono-acc">{s.pct}%</span>
								</div>
								<div class="sensor-track">
									<div class="sensor-fill" style:width={`${s.pct + 24}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeLot}
					<div class="panel">
						<div class="panel-top">
							<span class="mono-k">DOSSIER PREVIEW</span>
							<span class="mono-acc">{activeLot.accession}</span>
						</div>
						<p class="preview-title">{activeLot.title}</p>
						<p class="preview-notes">{activeLot.notes}</p>
						<div class="actions">
							<button type="button" class="primary-btn" onclick={() => (drawerOpen = true)}>
								Open Dossier
							</button>
							<button type="button" class="ghost-btn" onclick={certifySelected}>
								Certify
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeLot}
		<div class="backdrop" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Provenance Dossier">
			<div class="drawer-head">
				<div>
					<span class="mono-acc">{activeLot.accession}</span>
					<h2>{activeLot.title}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close dossier" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="preview-notes">{activeLot.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.climateSealed}
					class={['switch-row', { on: activeLot.climateSealed }]}
					onclick={() => toggleControl(activeLot.id, 'climateSealed')}
				>
					<span>Micro-Climate Glazing Sealed</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.courierAssigned}
					class={['switch-row', { on: activeLot.courierAssigned }]}
					onclick={() => toggleControl(activeLot.id, 'courierAssigned')}
				>
					<span>Registrar Courier Assigned</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeLot.indemnityActive}
					class={['switch-row', { on: activeLot.indemnityActive }]}
					onclick={() => toggleControl(activeLot.id, 'indemnityActive')}
				>
					<span>State Indemnity Certificate</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="backdrop" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Registry Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search provenance actions..."
				bind:value={paletteQuery}
			/>
			<div>
				{#each matchingCommands as cmd (cmd.id)}
					<button
						type="button"
						class="palette-item"
						onclick={() => {
							cmd.run();
							paletteOpen = false;
						}}
					>
						<span>{cmd.label}</span>
						<span class="mono-acc">{cmd.tag}</span>
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	.museum-shell {
		--alabaster: oklch(96% 0.014 82);
		--stone: oklch(92.5% 0.016 80);
		--card: oklch(98.2% 0.008 82);
		--border: oklch(83% 0.018 76);
		--ink: oklch(21% 0.02 55);
		--muted: oklch(46% 0.02 58);
		--ochre: oklch(54% 0.12 48);
		min-height: 100dvh;
		overflow-x: clip;
		background: var(--alabaster);
		color: var(--ink);
		font-family: 'Plus Jakarta Sans Variable', system-ui, sans-serif;
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		contain: layout;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		background: oklch(97.5% 0.01 82 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.plinth-mark {
		width: 30px;
		height: 30px;
		border-radius: 6px;
		border: 1px solid var(--ochre);
		color: var(--ochre);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 600;
		font-size: 1.4rem;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-size: 0.78rem;
		color: var(--muted);
		border-left: 1px solid var(--border);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-actions {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.climate-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--ochre);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(54% 0.12 48 / 0.35);
	}

	.climate-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--ochre);
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--ochre);
	}

	.gallery-main {
		max-width: 1360px;
		margin: 0 auto;
		padding: 20px 16px 40px;
	}

	.hero-head {
		contain: layout;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
		margin-bottom: 20px;
	}

	.eyebrow {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: var(--ochre);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-weight: 600;
		font-size: clamp(1.95rem, 3.6vw, 2.85rem);
		line-height: 1.06;
		min-height: 1.15em;
	}

	.lead {
		margin: 0;
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.55;
		max-width: 60ch;
		min-height: 2.8em;
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 10px;
	}

	.metric-tile {
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.metric-tile strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.98rem;
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		letter-spacing: 0.06em;
		color: var(--muted);
	}

	.mono-acc {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--ochre);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.registry-card,
	.panel {
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 12px;
		min-width: 0;
	}

	.card-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 12px 14px;
		border-bottom: 1px solid var(--border);
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.filter-pill {
		min-height: 44px;
		min-width: 44px;
		padding: 0 12px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font-size: 0.8rem;
		font-family: inherit;
		cursor: pointer;
	}

	.filter-pill.active {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.lot-row {
		width: 100%;
		min-height: 74px;
		text-align: left;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.lot-row:last-child {
		border-bottom: 0;
	}

	.lot-row.selected {
		background: oklch(54% 0.12 48 / 0.08);
	}

	.lot-info {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.lot-title {
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.25rem;
		font-weight: 600;
	}

	.lot-sub {
		font-size: 0.82rem;
		color: var(--muted);
	}

	.lot-badge {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.lot-badge.transit {
		border-color: var(--ochre);
		color: var(--ochre);
	}

	.lot-badge.lab {
		background: var(--stone);
	}

	.climate-col {
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
	}

	.panel {
		padding: 14px;
	}

	.panel-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10px;
	}

	.rh-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.sensor-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.sensor-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.sensor-track {
		height: 7px;
		border-radius: 999px;
		background: var(--stone);
		overflow: hidden;
	}

	.sensor-fill {
		height: 100%;
		background: var(--ochre);
	}

	.preview-title {
		margin: 0 0 6px;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.3rem;
		font-weight: 600;
	}

	.preview-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.5;
	}

	.actions {
		display: flex;
		gap: 8px;
	}

	.primary-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 8px;
		font: inherit;
		font-size: 0.82rem;
		cursor: pointer;
	}

	.primary-btn {
		border: 1px solid var(--ink);
		background: var(--ink);
		color: var(--card);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--alabaster);
		color: var(--ink);
	}

	.backdrop {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(20% 0.02 55 / 0.4);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--card);
		border-left: 1px solid var(--border);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
	}

	@starting-style {
		.drawer {
			opacity: 0;
			transform: translateX(24px);
		}
	}

	.drawer-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 10px;
	}

	.drawer-head h2 {
		margin: 4px 0 0;
		font-family: 'Cormorant Garamond', Georgia, serif;
		font-size: 1.55rem;
	}

	.switches {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.switch-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 12px;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--alabaster);
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	.pill {
		width: 40px;
		height: 22px;
		border-radius: 999px;
		background: var(--border);
		padding: 2px;
		display: inline-flex;
		align-items: center;
	}

	.switch-row.on .pill {
		background: var(--ochre);
	}

	.knob {
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--card);
		transition: transform 0.2s ease;
	}

	.switch-row.on .knob {
		transform: translateX(18px);
	}

	.palette {
		position: fixed;
		top: 84px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 50;
		width: min(500px, calc(100vw - 32px));
		background: var(--card);
		border: 1px solid var(--ochre);
		border-radius: 12px;
		overflow: hidden;
		transition: opacity 0.18s ease, transform 0.22s ease;
	}

	@starting-style {
		.palette {
			opacity: 0;
			transform: translate(-50%, -10px);
		}
	}

	.palette-input {
		width: 100%;
		min-height: 48px;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: var(--alabaster);
		color: var(--ink);
		font: inherit;
	}

	.palette-item {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.lot-row:hover,
		.palette-item:hover {
			background: var(--stone);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.climate-pill {
			display: inline-flex;
		}
		.gallery-main {
			padding: 24px 24px 48px;
		}
		.hero-head {
			grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
			align-items: end;
		}
	}

	@media (min-width: 1024px) {
		.workspace-grid {
			grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.9fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.drawer,
		.palette,
		.knob {
			transition: none;
		}
	}
</style>
