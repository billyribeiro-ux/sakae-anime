<script lang="ts">
	import type { Attachment } from 'svelte/attachments';

	interface PosterPlate {
		id: string;
		index: string;
		year: string;
		city: string;
		title: string;
		architect: string;
		gridRatio: string;
		dimensions: string;
		notes: string;
		variant: 'arcs' | 'cantilever' | 'matrix' | 'axis';
	}

	interface SectionIndex {
		id: string;
		num: string;
		label: string;
	}

	const SECTIONS: SectionIndex[] = [
		{ id: 'sec-manifesto', num: '01', label: 'Manifesto' },
		{ id: 'sec-plates', num: '02', label: 'Poster Plates' },
		{ id: 'sec-index', num: '03', label: 'Archive Index' }
	];

	const PLATES: PosterPlate[] = [
		{
			id: 'plate-01',
			index: 'PL. 01',
			year: '1958',
			city: 'BASEL',
			title: 'Konstruktive Architektur',
			architect: 'E. Meier-Vogt',
			gridRatio: '12 × 8 · 1:√2 DIN',
			dimensions: '905 × 1280 mm · Weltformat',
			notes:
				'Three-color stone lithograph establishing the asymmetric 60-degree diagonal baseline for municipal exhibition halls.',
			variant: 'arcs'
		},
		{
			id: 'plate-02',
			index: 'PL. 02',
			year: '1962',
			city: 'ZÜRICH',
			title: 'Beton & Lichtführung',
			architect: 'H. R. Keller',
			gridRatio: '9 × 12 · Golden Cut',
			dimensions: '905 × 1280 mm · Offset',
			notes:
				'Orthogonal structural elevation reduced to pure vermilion tension bars and high-contrast grotesque numerals.',
			variant: 'cantilever'
		},
		{
			id: 'plate-03',
			index: 'PL. 03',
			year: '1967',
			city: 'BERN',
			title: 'Raster, Raum, Rhythmus',
			architect: 'C. Lindner',
			gridRatio: '16 × 16 · Modular',
			dimensions: '841 × 1189 mm · A0 Print',
			notes:
				'Mathematical progression of negative intervals demonstrating how typographic density mirrors acoustic reverberation.',
			variant: 'matrix'
		},
		{
			id: 'plate-04',
			index: 'PL. 04',
			year: '1973',
			city: 'GENÈVE',
			title: 'Système Modulor IV',
			architect: 'L. Marchand',
			gridRatio: '6 × 10 · Axial',
			dimensions: '905 × 1280 mm · Silkscreen',
			notes:
				'Bi-axial Swiss transit and pavilion signage monograph printed on uncoated 180gsm cotton rag stock.',
			variant: 'axis'
		}
	];

	const ARCHIVE_LEDGER = [
		{ folio: 'BA-104', exhibition: 'Neue Grafik & Raumordnung', hall: 'Kunsthalle Basel', year: '1958' },
		{ folio: 'BA-119', exhibition: 'Statik der Fläche', hall: 'ETH Hönggerberg', year: '1964' },
		{ folio: 'BA-142', exhibition: 'Typografie als Bauplan', hall: 'Museum für Gestaltung', year: '1969' },
		{ folio: 'BA-168', exhibition: 'Weltformat 1955–1975', hall: 'Baukunst Archiv', year: '1975' }
	];

	let activeSection = $state<number>(0);
	let fallbackProgress = $state<number>(0);
	let selectedPlate = $state<string>('plate-01');

	const scrollObserver: Attachment<HTMLElement> = (root) => {
		const sections = SECTIONS.map((s) => root.querySelector<HTMLElement>(`#${s.id}`)).filter(
			(el): el is HTMLElement => Boolean(el)
		);

		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						const idx = sections.indexOf(entry.target as HTMLElement);
						if (idx !== -1) activeSection = idx;
					}
				}
			},
			{ rootMargin: '-25% 0px -45% 0px', threshold: 0.05 }
		);

		for (const sec of sections) io.observe(sec);

		const onScroll = () => {
			const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
			fallbackProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

		return () => {
			io.disconnect();
			window.removeEventListener('scroll', onScroll);
		};
	};

	function jumpTo(id: string, idx: number) {
		activeSection = idx;
		const el = document.getElementById(id);
		el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
</script>

{#snippet posterGraphic(variant: PosterPlate['variant'])}
	<svg class="poster-svg" viewBox="0 0 420 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
		<rect width="420" height="520" fill="#f3efe6" />
		<!-- Underlying 6x8 Swiss construction grid -->
		<g stroke="#1a1a1c" stroke-opacity="0.12" stroke-width="0.75">
			{#each [70, 140, 210, 280, 350] as x (x)}
				<line x1={x} y1="0" x2={x} y2="520" />
			{/each}
			{#each [65, 130, 195, 260, 325, 390, 455] as y (y)}
				<line x1="0" y1={y} x2="420" y2={y} />
			{/each}
		</g>

		{#if variant === 'arcs'}
			<circle cx="210" cy="240" r="145" fill="#171719" />
			<path d="M210 95 A145 145 0 0 1 355 240 L210 240 Z" fill="#d93829" />
			<circle cx="210" cy="240" r="72" fill="#f3efe6" />
			<rect x="70" y="385" width="280" height="14" fill="#171719" />
			<rect x="70" y="410" width="160" height="14" fill="#d93829" />
		{:else if variant === 'cantilever'}
			<rect x="52" y="65" width="118" height="390" fill="#171719" />
			<rect x="170" y="130" width="198" height="65" fill="#d93829" />
			<rect x="170" y="220" width="142" height="24" fill="#171719" />
			<rect x="170" y="260" width="198" height="195" fill="none" stroke="#171719" stroke-width="3" />
			<line x1="170" y1="260" x2="368" y2="455" stroke="#d93829" stroke-width="2.5" />
		{:else if variant === 'matrix'}
			{#each [0, 1, 2, 3] as row (row)}
				{#each [0, 1, 2] as col (col)}
					<rect
						x={56 + col * 108}
						y={64 + row * 102}
						width="88"
						height="82"
						fill={(row + col) % 3 === 0 ? '#d93829' : (row + col) % 2 === 0 ? '#171719' : 'none'}
						stroke="#171719"
						stroke-width="2"
					/>
				{/each}
			{/each}
		{:else}
			<line x1="56" y1="455" x2="364" y2="65" stroke="#d93829" stroke-width="18" />
			<line x1="56" y1="65" x2="364" y2="455" stroke="#171719" stroke-width="6" />
			<circle cx="210" cy="260" r="88" fill="none" stroke="#171719" stroke-width="10" />
			<rect x="56" y="420" width="130" height="35" fill="#171719" />
		{/if}
	</svg>
{/snippet}

<div class="swiss-root" {@attach scrollObserver}>
	<!-- Native CSS Scroll-Driven Progress Hairline -->
	<div class="progress-rail" aria-hidden="true">
		<div class="progress-fill" style={`--fallback-p: ${fallbackProgress}`}></div>
	</div>

	<!-- Sticky Swiss Editorial Masthead -->
	<header class="swiss-header">
		<div class="header-left">
			<span class="swiss-cross" aria-hidden="true">+</span>
			<span class="archive-brand">BAUKUNST ARCHIV</span>
			<span class="archive-loc">BASEL · ZÜRICH</span>
		</div>

		<nav class="header-nav" aria-label="Archive sections">
			{#each SECTIONS as sec, idx (sec.id)}
				<button
					type="button"
					class="nav-pill"
					class:active={activeSection === idx}
					onclick={() => jumpTo(sec.id, idx)}
				>
					<span class="nav-num">{sec.num}</span>
					<span class="nav-txt">{sec.label}</span>
				</button>
			{/each}
		</nav>
	</header>

	<!-- SECTION 01: First-Fold Swiss Architectural Poster Hero -->
	<section id="sec-manifesto" class="sec-manifesto">
		<div class="manifesto-grid">
			<div class="manifesto-meta-col">
				<div class="sticky-index-badge">
					<span class="big-index">01</span>
					<span class="index-caption">MONOGRAPH<br />WELTFORMAT<br />1958 — 1975</span>
				</div>
				<div class="spec-block">
					<span class="spec-k">TIMELINE ENGINE</span>
					<span class="spec-v">CSS SCROLL() / VIEW()</span>
				</div>
				<div class="spec-block">
					<span class="spec-k">GRID PROPORTION</span>
					<span class="spec-v">12-COL · 1:√2 DIN A0</span>
				</div>
			</div>

			<div class="manifesto-title-col">
				<p class="kicker-line">SCHWEIZERISCHE ARCHITEKTURPLAKATE · EDITION XXVI</p>
				<h1 class="swiss-h1">
					<span class="h1-row">MODULAR</span>
					<span class="h1-row">FORM &amp;</span>
					<span class="h1-row vermilion">SPATIAL PRINT</span>
				</h1>
				<p class="manifesto-lead">
					An archival monograph of Swiss International Typographic architectural posters, driven
					by native CSS Scroll-Driven Animations, orthogonal baseline grids, and precision
					registration hairlines.
				</p>

				<div class="hero-actions">
					<button
						type="button"
						class="primary-swiss-btn"
						onclick={() => jumpTo('sec-plates', 1)}
					>
						INSPECT 04 PLATES →
					</button>
					<div class="scroll-readout">
						<span class="spec-k">ARCHIVE DEPTH</span>
						<span class="spec-v">{Math.round(fallbackProgress * 100)}% SCROLLED</span>
					</div>
				</div>
			</div>

			<figure class="hero-specimen">
				<div class="specimen-head">
					<span>SPECIMEN · PL. 01</span>
					<span>905 × 1280 MM</span>
				</div>
				<div class="specimen-canvas">
					{@render posterGraphic('arcs')}
				</div>
				<figcaption class="specimen-foot">
					<span>Konstruktive Architektur · Basel, 1958</span>
					<span class="vermilion-dot" aria-hidden="true"></span>
				</figcaption>
			</figure>
		</div>
	</section>

	<!-- SECTION 02: Scroll-Driven Poster Plates with Sticky Section Index -->
	<section id="sec-plates" class="sec-plates">
		<div class="plates-layout">
			<aside class="plates-sticky-rail">
				<span class="big-index">02</span>
				<h2 class="rail-heading">Poster Plates</h2>
				<p class="rail-copy">
					Each lithographic plate enters on a native CSS <code>view()</code> timeline,
					expanding from a masked print frame to full archival registration as it crosses the
					reading plane.
				</p>
				<div class="plate-selector">
					{#each PLATES as p (p.id)}
						<button
							type="button"
							class="plate-chip"
							class:selected={selectedPlate === p.id}
							onclick={() => {
								selectedPlate = p.id;
								document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
							}}
						>
							<span>{p.index}</span>
							<span>{p.city}</span>
						</button>
					{/each}
				</div>
			</aside>

			<div class="plates-stream">
				{#each PLATES as plate (plate.id)}
					<article
						id={plate.id}
						class="plate-card"
						class:is-focused={selectedPlate === plate.id}
					>
						<div class="plate-artwork">
							{@render posterGraphic(plate.variant)}
						</div>
						<div class="plate-meta">
							<div class="plate-top-row">
								<span class="plate-tag">{plate.index} · {plate.year}</span>
								<span class="plate-city">{plate.city}</span>
							</div>
							<h3 class="plate-title">{plate.title}</h3>
							<p class="plate-notes">{plate.notes}</p>
							<dl class="plate-specs">
								<div>
									<dt>ARCHITECT</dt>
									<dd>{plate.architect}</dd>
								</div>
								<div>
									<dt>GRID</dt>
									<dd>{plate.gridRatio}</dd>
								</div>
								<div>
									<dt>FORMAT</dt>
									<dd>{plate.dimensions}</dd>
								</div>
							</dl>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- SECTION 03: Archival Exhibition Colophon -->
	<section id="sec-index" class="sec-index">
		<div class="index-layout">
			<div class="index-left">
				<span class="big-index">03</span>
				<h2 class="rail-heading">Exhibition Ledger</h2>
				<p class="rail-copy">
					Catalogued original Weltformat prints held in climate-controlled flat files in Basel.
				</p>
			</div>

			<div class="ledger-table">
				{#each ARCHIVE_LEDGER as row (row.folio)}
					<div class="ledger-row">
						<span class="ledger-folio">{row.folio}</span>
						<span class="ledger-title">{row.exhibition}</span>
						<span class="ledger-hall">{row.hall}</span>
						<span class="ledger-year">{row.year}</span>
					</div>
				{/each}
			</div>
		</div>
	</section>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		background: oklch(0.955 0.012 88);
		color: oklch(0.14 0.008 260);
	}

	.swiss-root {
		--paper: oklch(0.955 0.012 88);
		--paper-alt: oklch(0.925 0.014 86);
		--ink: oklch(0.14 0.008 260);
		--muted: oklch(0.44 0.01 85);
		--vermilion: oklch(0.55 0.21 28);
		--rule: oklch(0.14 0.008 260 / 0.2);

		position: relative;
		min-height: 100dvh;
		width: 100%;
		overflow-x: clip;
		background: var(--paper);
		color: var(--ink);
		font-family: 'Helvetica Neue', 'Inter', Arial, sans-serif;
	}

	/* Scroll progress hairline */
	.progress-rail {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: 3px;
		background: oklch(0.14 0.008 260 / 0.1);
		z-index: 50;
	}

	.progress-fill {
		width: 100%;
		height: 100%;
		background: var(--vermilion);
		transform-origin: left center;
		transform: scaleX(var(--fallback-p, 0));
	}

	/* Header */
	.swiss-header {
		position: sticky;
		top: 0;
		z-index: 40;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		background: oklch(0.955 0.012 88 / 0.94);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--ink);
	}

	.header-left {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.swiss-cross {
		display: grid;
		place-items: center;
		width: 1.65rem;
		height: 1.65rem;
		background: var(--vermilion);
		color: var(--paper);
		font-weight: 700;
		font-size: 1.05rem;
		line-height: 1;
		animation: cross-spin 18s linear infinite;
	}

	.archive-brand {
		font-weight: 800;
		font-size: 0.85rem;
		letter-spacing: 0.12em;
	}

	.archive-loc {
		display: none;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
		letter-spacing: 0.1em;
	}

	.header-nav {
		display: flex;
		gap: 0.35rem;
	}

	.nav-pill {
		min-height: 44px;
		min-width: 44px;
		padding: 0.35rem 0.6rem;
		border: 1px solid var(--rule);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		cursor: pointer;
		transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
	}

	.nav-pill.active {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}

	.nav-num {
		color: var(--vermilion);
		font-weight: 700;
	}

	.nav-txt {
		display: none;
	}

	/* Section 01: Manifesto Hero */
	.sec-manifesto {
		padding: 1.5rem 1rem 3rem;
		border-bottom: 1px solid var(--ink);
	}

	.manifesto-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 1.5rem;
	}

	.manifesto-meta-col {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		border-bottom: 1px solid var(--rule);
		padding-bottom: 1rem;
	}

	.sticky-index-badge {
		display: flex;
		align-items: baseline;
		gap: 0.75rem;
	}

	.big-index {
		font-size: clamp(2.6rem, 6vw, 4.4rem);
		font-weight: 800;
		line-height: 0.85;
		letter-spacing: -0.04em;
		color: var(--vermilion);
	}

	.index-caption {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.64rem;
		line-height: 1.35;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.spec-block {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.spec-k {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.spec-v {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		font-weight: 600;
		color: var(--ink);
	}

	.kicker-line {
		margin: 0 0 0.75rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		color: var(--muted);
	}

	.swiss-h1 {
		margin: 0;
		font-size: clamp(2.6rem, 11vw, 5.4rem);
		font-weight: 800;
		line-height: 0.9;
		letter-spacing: -0.04em;
		text-transform: uppercase;
	}

	.h1-row {
		display: block;
		animation: swiss-rise 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
	}

	.h1-row:nth-child(2) {
		animation-delay: 0.12s;
	}

	.h1-row:nth-child(3) {
		animation-delay: 0.24s;
	}

	.vermilion {
		color: var(--vermilion);
	}

	.manifesto-lead {
		margin: 1.15rem 0 0;
		max-width: 46ch;
		font-size: 0.98rem;
		line-height: 1.55;
		color: oklch(0.26 0.008 260);
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.5rem;
	}

	.primary-swiss-btn {
		min-height: 46px;
		padding: 0.75rem 1.35rem;
		border: 1px solid var(--ink);
		background: var(--ink);
		color: var(--paper);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		cursor: pointer;
		transition: background 0.2s ease, color 0.2s ease;
	}

	.scroll-readout {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.hero-specimen {
		margin: 0;
		border: 1px solid var(--ink);
		background: var(--paper-alt);
		animation: specimen-enter 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
	}

	.specimen-head,
	.specimen-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.5rem 0.75rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.08em;
	}

	.specimen-head {
		border-bottom: 1px solid var(--rule);
	}

	.specimen-foot {
		border-top: 1px solid var(--rule);
	}

	.vermilion-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--vermilion);
	}

	.specimen-canvas {
		padding: 0.65rem;
		background: var(--paper);
	}

	.poster-svg {
		width: 100%;
		height: auto;
		display: block;
		border: 1px solid var(--rule);
	}

	/* Section 02: Poster Plates */
	.sec-plates {
		padding: 3rem 1rem 4rem;
		border-bottom: 1px solid var(--ink);
	}

	.plates-layout {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
	}

	.rail-heading {
		margin: 0.65rem 0 0.5rem;
		font-size: clamp(1.7rem, 4vw, 2.4rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		text-transform: uppercase;
	}

	.rail-copy {
		margin: 0;
		max-width: 34ch;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.rail-copy code {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.82rem;
		color: var(--vermilion);
	}

	.plate-selector {
		margin-top: 1.25rem;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.plate-chip {
		min-height: 44px;
		padding: 0.5rem 0.7rem;
		border: 1px solid var(--rule);
		background: var(--paper);
		color: var(--ink);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.68rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		cursor: pointer;
	}

	.plate-chip.selected {
		border-color: var(--vermilion);
		background: var(--vermilion);
		color: var(--paper);
	}

	.plates-stream {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.plate-card {
		border: 1px solid var(--ink);
		background: var(--paper-alt);
		display: grid;
		gap: 0;
	}

	.plate-card.is-focused {
		box-shadow: 6px 6px 0 var(--vermilion);
	}

	.plate-artwork {
		padding: 1rem;
		background: var(--paper);
		border-bottom: 1px solid var(--rule);
	}

	.plate-meta {
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.plate-top-row {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--vermilion);
		font-weight: 700;
	}

	.plate-city {
		color: var(--muted);
	}

	.plate-title {
		margin: 0;
		font-size: 1.55rem;
		font-weight: 800;
		letter-spacing: -0.02em;
	}

	.plate-notes {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: oklch(0.28 0.008 260);
	}

	.plate-specs {
		margin: 0.4rem 0 0;
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule);
		display: grid;
		gap: 0.55rem;
	}

	.plate-specs dt {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.plate-specs dd {
		margin: 0.1rem 0 0;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--ink);
	}

	/* Section 03: Index Ledger */
	.sec-index {
		padding: 3.5rem 1rem 5rem;
	}

	.index-layout {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		gap: 2rem;
	}

	.ledger-table {
		border-top: 2px solid var(--ink);
	}

	.ledger-row {
		display: grid;
		grid-template-columns: 72px 1fr;
		gap: 0.3rem 1rem;
		padding: 1rem 0;
		border-bottom: 1px solid var(--rule);
		align-items: baseline;
	}

	.ledger-folio {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.74rem;
		font-weight: 700;
		color: var(--vermilion);
	}

	.ledger-title {
		font-weight: 700;
		font-size: 1.05rem;
	}

	.ledger-hall,
	.ledger-year {
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.ledger-year {
		justify-self: end;
		color: var(--ink);
	}

	@keyframes cross-spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes swiss-rise {
		from {
			opacity: 0;
			transform: translateY(22px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes specimen-enter {
		from {
			opacity: 0.25;
			transform: translateY(18px) scale(0.97);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}

	/* Native CSS Scroll-Driven Animations with @supports progressive enhancement */
	@supports (animation-timeline: scroll()) {
		.progress-fill {
			transform: scaleX(0);
			animation: swiss-progress linear both;
			animation-timeline: scroll(root block);
		}

		.plate-card {
			animation: plate-reveal linear both;
			animation-timeline: view();
			animation-range: entry 0% cover 34%;
		}

		.ledger-row {
			animation: row-slide linear both;
			animation-timeline: view();
			animation-range: entry 0% cover 28%;
		}
	}

	@keyframes swiss-progress {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}

	@keyframes plate-reveal {
		from {
			opacity: 0.2;
			transform: translateY(36px) scale(0.96);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}

	@keyframes row-slide {
		from {
			opacity: 0.25;
			transform: translateX(-18px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	@media (min-width: 768px) {
		.swiss-header {
			padding: 0.75rem 2rem;
		}

		.archive-loc,
		.nav-txt {
			display: inline;
		}

		.sec-manifesto {
			min-height: calc(100dvh - 64px);
			display: flex;
			align-items: center;
			padding: 2.5rem 2rem 3rem;
		}

		.manifesto-grid {
			grid-template-columns: 200px minmax(0, 1.15fr) minmax(280px, 0.85fr);
			align-items: stretch;
			gap: 2rem;
		}

		.manifesto-meta-col {
			flex-direction: column;
			align-items: flex-start;
			justify-content: space-between;
			border-bottom: none;
			border-right: 1px solid var(--rule);
			padding-bottom: 0;
			padding-right: 1.5rem;
		}

		.plates-layout {
			grid-template-columns: 320px minmax(0, 1fr);
			gap: 3rem;
			align-items: start;
		}

		.plates-sticky-rail {
			position: sticky;
			top: 5.5rem;
		}

		.plate-card {
			grid-template-columns: 0.85fr 1.15fr;
		}

		.plate-artwork {
			border-bottom: none;
			border-right: 1px solid var(--rule);
		}

		.index-layout {
			grid-template-columns: 320px minmax(0, 1fr);
			gap: 3rem;
		}

		.ledger-row {
			grid-template-columns: 90px 1.2fr 1fr 70px;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.nav-pill:hover {
			border-color: var(--ink);
		}

		.primary-swiss-btn:hover {
			background: var(--vermilion);
			border-color: var(--vermilion);
		}

		.plate-chip:hover {
			border-color: var(--ink);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.swiss-cross,
		.h1-row,
		.hero-specimen,
		.plate-card,
		.ledger-row {
			animation: none !important;
			opacity: 1 !important;
			transform: none !important;
		}
	}
</style>
