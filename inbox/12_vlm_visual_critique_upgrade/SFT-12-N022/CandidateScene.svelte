<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type PrintGrade = 'ARCHIVAL A' | 'INSPECT' | 'HOLD';

	interface PrintBooking {
		readonly id: string;
		readonly vaultCode: string;
		readonly title: string;
		readonly director: string;
		readonly gauge: string;
		readonly reels: number;
		readonly shrinkagePct: string;
		readonly spliceCount: string;
		readonly aspectRatio: string;
		readonly gateRatio: number;
		readonly grade: PrintGrade;
		readonly screeningTime: string;
		readonly note: string;
	}

	const BOOKINGS: readonly PrintBooking[] = [
		{
			id: 'cb-01',
			vaultCode: 'VIE-35-104',
			title: 'Der Dritte Mann (1949)',
			director: 'Carol Reed',
			gauge: '35mm Nitrate Print',
			reels: 6,
			shrinkagePct: '0.42%',
			spliceCount: '02 Ultrasonic',
			aspectRatio: '1.37 : 1',
			gateRatio: 1.37,
			grade: 'ARCHIVAL A',
			screeningTime: '19:30 · SAAL 1',
			note: 'Zero perforation tears; magnetic-optical check completed by chief projectionist prior to vault transfer.'
		},
		{
			id: 'cb-02',
			vaultCode: 'VIE-35-219',
			title: 'La Notte (1961)',
			director: 'Michelangelo Antonioni',
			gauge: '35mm Safety Print',
			reels: 7,
			shrinkagePct: '0.68%',
			spliceCount: '05 Cement',
			aspectRatio: '1.85 : 1',
			gateRatio: 1.85,
			grade: 'INSPECT',
			screeningTime: '21:15 · SAAL 2',
			note: 'Reel 3 head leader requires ultrasonic splice re-taping before changeover threading on Ernemann B.'
		},
		{
			id: 'cb-03',
			vaultCode: 'VIE-16-088',
			title: 'Menschen am Sonntag (1930)',
			director: 'Robert Siodmak',
			gauge: '16mm Tinted Print',
			reels: 4,
			shrinkagePct: '1.41%',
			spliceCount: '09 Archival',
			aspectRatio: '1.33 : 1',
			gateRatio: 1.33,
			grade: 'HOLD',
			screeningTime: '22:45 · SAAL 1',
			note: 'Base shrinkage measured at 1.41%; held in cold vault at 38% RH for slow humidity reconditioning.'
		},
		{
			id: 'cb-04',
			vaultCode: 'VIE-35-312',
			title: 'Les Enfants du Paradis (1945)',
			director: 'Marcel Carné',
			gauge: '35mm Silver Gelatin',
			reels: 10,
			shrinkagePct: '0.31%',
			spliceCount: '01 Ultrasonic',
			aspectRatio: '1.37 : 1',
			gateRatio: 1.37,
			grade: 'ARCHIVAL A',
			screeningTime: '17:00 · SAAL 1',
			note: 'Intermission split between Reel 5 and Reel 6 verified; dual changeover cue marks clean.'
		},
		{
			id: 'cb-05',
			vaultCode: 'VIE-35-147',
			title: 'M — Eine Stadt sucht einen Mörder (1931)',
			director: 'Fritz Lang',
			gauge: '35mm Safety Restoration',
			reels: 6,
			shrinkagePct: '0.52%',
			spliceCount: '03 Cement',
			aspectRatio: '1.19 : 1',
			gateRatio: 1.19,
			grade: 'ARCHIVAL A',
			screeningTime: '20:00 · SAAL 2',
			note: 'Early Movietone optical track calibrated to 7.5 kHz roll-off filter; aperture mask 1.19:1 fitted.'
		},
		{
			id: 'cb-06',
			vaultCode: 'VIE-35-402',
			title: 'Ordet (1955)',
			director: 'Carl Theodor Dreyer',
			gauge: '35mm Acetate Print',
			reels: 7,
			shrinkagePct: '0.79%',
			spliceCount: '04 Ultrasonic',
			aspectRatio: '1.37 : 1',
			gateRatio: 1.37,
			grade: 'INSPECT',
			screeningTime: '23:10 · SAAL 2',
			note: 'Minor edge warp detected on Reel 2 tail; hand-rewind tension verification scheduled at 18:30.'
		}
	];

	let selectedId = $state<string>(BOOKINGS[0].id);
	let boothLock = $state<'CLEARED' | 'HOLD PRINT'>('CLEARED');
	let activeReelIndex = $state<number>(1);

	const activeBooking = $derived(BOOKINGS.find((b) => b.id === selectedId) ?? BOOKINGS[0]);
	const reelNumbers = $derived(Array.from({ length: activeBooking.reels }, (_, i) => i + 1));
	const gateWidth = $derived(Math.round(Math.min(204, 118 * activeBooking.gateRatio)));
	const gateX = $derived(Math.round(180 - gateWidth / 2));

	const boothAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.cinema-item', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.06,
					ease: 'power3.out'
				});

				gsap.to('.reel-spin', {
					rotate: 360,
					transformOrigin: '50% 50%',
					duration: 8,
					ease: 'none',
					repeat: -1
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="belvedere-shell" {@attach boothAttachment}>
	<header class="booth-bar cinema-item">
		<div class="brand-lock">
			<svg class="reel-icon" viewBox="0 0 36 36" aria-hidden="true">
				<g class="reel-spin">
					<circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" stroke-width="1.8" />
					<circle cx="18" cy="10" r="3" fill="currentColor" />
					<circle cx="25" cy="22" r="3" fill="currentColor" />
					<circle cx="11" cy="22" r="3" fill="currentColor" />
				</g>
			</svg>
			<div>
				<p class="brand-name">CINEMATHEQUE BELVEDERE</p>
				<p class="brand-sub">WIEN · 35MM PRINT TRAFFIC &amp; PROJECTION BOOTH CLEARANCE</p>
			</div>
		</div>

		<div class="booth-actions" role="group" aria-label="Projection booth print clearance">
			<button
				type="button"
				class="act-btn"
				class:is-active={boothLock === 'CLEARED'}
				aria-pressed={boothLock === 'CLEARED'}
				onclick={() => {
					boothLock = 'CLEARED';
				}}
			>
				CLEAR BOOTH
			</button>
			<button
				type="button"
				class="act-btn is-hold"
				class:is-active={boothLock === 'HOLD PRINT'}
				aria-pressed={boothLock === 'HOLD PRINT'}
				onclick={() => {
					boothLock = 'HOLD PRINT';
				}}
			>
				HOLD PRINT
			</button>
		</div>
	</header>

	<section class="projection-stage cinema-item" aria-labelledby="belvedere-heading">
		<div class="gate-monitor">
			<div class="gate-head">
				<span class="vault-tag">{activeBooking.vaultCode} · {activeBooking.screeningTime}</span>
				<span class="grade-pill" data-grade={activeBooking.grade}>{activeBooking.grade}</span>
			</div>

			<div class="film-frame-box">
				<svg
					class="gate-svg"
					viewBox="0 0 360 166"
					role="img"
					aria-label={`Aperture gate mask ${activeBooking.aspectRatio} for ${activeBooking.title}`}
				>
					{#each [14, 48, 82, 116, 146] as py (py)}
						<rect x="16" y={py} width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.32" />
						<rect x="330" y={py} width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.32" />
					{/each}
					<line x1="48" y1="8" x2="48" y2="158" stroke="oklch(0.8 0.14 70)" stroke-opacity="0.35" stroke-dasharray="2 3" />
					<rect
						x={gateX}
						y="22"
						width={gateWidth}
						height="122"
						fill="oklch(0.8 0.14 70 / 0.08)"
						stroke="oklch(0.8 0.14 70)"
						stroke-width="1.6"
					/>
					<circle cx={gateX + gateWidth - 14} cy="34" r="4" fill="oklch(0.8 0.14 70)" />
					<text x="180" y="79" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="13" font-weight="700" fill="oklch(0.95 0.01 86)">
						{activeBooking.aspectRatio}
					</text>
					<text x="180" y="98" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="oklch(0.8 0.14 70)">
						REEL {String(activeReelIndex).padStart(2, '0')} / {String(activeBooking.reels).padStart(2, '0')} · PROJ {activeReelIndex % 2 === 1 ? 'A' : 'B'}
					</text>
				</svg>
			</div>

			<div class="changeover-deck">
				<div class="co-head">
					<span>CHANGEOVER REEL CUE MATRIX</span>
					<span>PROJECTOR {activeReelIndex % 2 === 1 ? 'A (ODD)' : 'B (EVEN)'}</span>
				</div>
				<div class="reel-pills" role="group" aria-label="Select projection reel">
					{#each reelNumbers as r (r)}
						<button
							type="button"
							class="reel-chip"
							class:is-active={activeReelIndex === r}
							onclick={() => {
								activeReelIndex = r;
							}}
						>
							R{String(r).padStart(2, '0')}
						</button>
					{/each}
				</div>
			</div>
		</div>

		<aside class="dossier-pane" aria-label="Selected film print condition dossier">
			<div>
				<p class="pane-kicker">EVENING REPERTORY PROGRAM · SAAL 1 &amp; SAAL 2</p>
				<h1 id="belvedere-heading" class="film-heading">{activeBooking.title}</h1>
				<p class="film-dir">{activeBooking.director} · {activeBooking.gauge}</p>
			</div>

			<p class="film-note">{activeBooking.note}</p>

			<dl class="booth-specs">
				<div>
					<dt>BOOTH STATE</dt>
					<dd class="is-amber">{boothLock}</dd>
				</div>
				<div>
					<dt>BASE SHRINKAGE</dt>
					<dd>{activeBooking.shrinkagePct}</dd>
				</div>
				<div>
					<dt>SPLICES / GATE</dt>
					<dd>{activeBooking.spliceCount} · {activeBooking.aspectRatio}</dd>
				</div>
				<div>
					<dt>VAULT CLIMATE</dt>
					<dd>4.2 °C · 34% RH</dd>
				</div>
			</dl>

			<div class="projector-bar">
				<span>ERNEMANN X · 24.000 FPS</span>
				<span>ARC 14.1 fL · 5,400 K</span>
				<span>SHIFT B · ON DUTY</span>
			</div>
		</aside>
	</section>

	<section class="vault-grid-section cinema-item" aria-label="Evening vault print queue">
		<div class="queue-head">
			<span class="queue-title">VAULT PRINT TRAFFIC QUEUE (6 ARCHIVAL PRINTS)</span>
			<span class="queue-sub">NITRATE &amp; SAFETY LOG · CLICK ANY PRINT TO LOAD GATE</span>
		</div>
		<div class="vault-grid">
			{#each BOOKINGS as item (item.id)}
				{const isSelected = $derived(item.id === selectedId)}
				<button
					type="button"
					class="vault-card"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = item.id;
						activeReelIndex = 1;
					}}
				>
					<span class="vc-top">
						<span class="b-code">{item.vaultCode}</span>
						<span class="grade-pill" data-grade={item.grade}>{item.grade}</span>
					</span>
					<strong class="b-title">{item.title}</strong>
					<span class="b-dir">{item.director} · {item.gauge}</span>
					<span class="vc-foot">
						<span>{item.screeningTime}</span>
						<span>{item.reels} REELS · {item.aspectRatio}</span>
					</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.008 260);
		color: oklch(0.95 0.01 86);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.belvedere-shell {
		--bg: oklch(0.11 0.008 260);
		--panel: oklch(0.15 0.01 260);
		--ink: oklch(0.95 0.01 86);
		--muted: oklch(0.74 0.016 86);
		--amber: oklch(0.8 0.14 70);
		--border: oklch(0.95 0.01 86 / 0.14);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--bg);
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.booth-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
		padding: 0.9rem 1.15rem;
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.85rem;
	}

	.reel-icon {
		width: 32px;
		height: 32px;
		color: var(--amber);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.brand-sub {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.booth-actions {
		display: flex;
		gap: 0.5rem;
	}

	.act-btn {
		min-height: 44px;
		padding: 0 1rem;
		border: 1px solid var(--border);
		background: var(--bg);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.act-btn.is-active {
		background: var(--amber);
		color: var(--bg);
		border-color: var(--amber);
	}

	.act-btn.is-hold.is-active {
		background: oklch(0.6 0.19 28);
		color: var(--ink);
		border-color: oklch(0.6 0.19 28);
	}

	.projection-stage {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.15rem;
	}

	.gate-monitor,
	.dossier-pane {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.gate-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	.vault-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		color: var(--amber);
	}

	.grade-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		font-weight: 700;
		padding: 0.22rem 0.5rem;
		border: 1px solid var(--border);
	}

	.grade-pill[data-grade='ARCHIVAL A'] {
		border-color: oklch(0.72 0.14 150);
		color: oklch(0.76 0.14 150);
	}

	.grade-pill[data-grade='INSPECT'] {
		border-color: var(--amber);
		color: var(--amber);
	}

	.grade-pill[data-grade='HOLD'] {
		border-color: oklch(0.64 0.19 28);
		color: oklch(0.72 0.18 28);
	}

	.film-frame-box {
		background: oklch(0.08 0.006 260);
		border: 1px solid var(--border);
		padding: 0.85rem;
	}

	.gate-svg {
		width: 100%;
		height: 170px;
		display: block;
		color: var(--ink);
	}

	.changeover-deck {
		border: 1px solid var(--border);
		background: oklch(0.11 0.008 260);
		padding: 0.85rem 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.co-head {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.reel-pills {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.reel-chip {
		min-width: 44px;
		min-height: 44px;
		padding: 0 0.55rem;
		border: 1px solid var(--border);
		background: var(--panel);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.reel-chip.is-active {
		background: var(--amber);
		color: var(--bg);
		border-color: var(--amber);
	}

	.pane-kicker {
		margin: 0 0 0.35rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.1em;
		color: var(--amber);
	}

	.film-heading {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(1.65rem, 2.8vw, 2.35rem);
		font-weight: 600;
		line-height: 1.08;
	}

	.film-dir {
		margin: 0.35rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		color: var(--amber);
	}

	.film-note {
		margin: 0;
		font-size: 0.94rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.booth-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.booth-specs div {
		padding: 0.7rem 0.85rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.booth-specs dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.booth-specs dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.booth-specs dd.is-amber {
		color: var(--amber);
	}

	.projector-bar {
		margin-top: auto;
		padding-top: 0.75rem;
		border-top: 1px solid var(--border);
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.vault-grid-section {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		flex: 1;
	}

	.queue-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.queue-title {
		color: var(--amber);
		font-weight: 700;
	}

	.queue-sub {
		color: var(--muted);
	}

	.vault-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.75rem;
	}

	.vault-card {
		width: 100%;
		min-height: 112px;
		padding: 0.9rem 1rem;
		border: 1px solid var(--border);
		background: var(--panel);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		text-align: left;
		cursor: pointer;
	}

	.vault-card.is-selected {
		border-color: var(--amber);
		background: oklch(0.8 0.14 70 / 0.1);
	}

	.vc-top,
	.vc-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
	}

	.vc-foot {
		margin-top: auto;
		padding-top: 0.35rem;
		color: var(--muted);
	}

	.b-code {
		color: var(--amber);
		font-weight: 700;
	}

	.b-title {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.b-dir {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.vault-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.belvedere-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.projection-stage {
			grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
			align-items: stretch;
		}

		.vault-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
