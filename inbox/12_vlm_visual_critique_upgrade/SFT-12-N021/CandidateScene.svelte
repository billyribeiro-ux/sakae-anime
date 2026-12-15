<script lang="ts">
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface InkPlate {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly lpi: string;
		readonly angleDeg: string;
		readonly densityD: string;
		readonly deltaE: string;
		readonly dotGain50: string;
		readonly swatch: string;
		readonly inkKeyZones: readonly number[];
		readonly pressNote: string;
	}

	const PLATES: readonly InkPlate[] = [
		{
			id: 'dl-01',
			code: 'SW-RED-032',
			name: 'Signal Vermilion Offset',
			lpi: '175 LPI',
			angleDeg: '75°',
			densityD: '1.62 D',
			deltaE: 'ΔE 0.34',
			dotGain50: '+11.4%',
			swatch: 'oklch(0.55 0.22 27)',
			inkKeyZones: [42, 68, 84, 76, 52, 64, 88, 92, 70, 58, 74, 46],
			pressNote:
				'Calibrated on uncoated 140 gsm Munken Lynx; midtone dot gain held at 11.4% across 12 fountain zones.'
		},
		{
			id: 'dl-02',
			code: 'SW-BLU-293',
			name: 'Alpine Cobalt Process',
			lpi: '200 LPI',
			angleDeg: '15°',
			densityD: '1.58 D',
			deltaE: 'ΔE 0.29',
			dotGain50: '+9.8%',
			swatch: 'oklch(0.46 0.19 258)',
			inkKeyZones: [34, 48, 62, 74, 86, 80, 68, 54, 66, 78, 52, 38],
			pressNote:
				'Stochastic FM screening for cartographic contour hairlines down to 0.08 mm with zero slur.'
		},
		{
			id: 'dl-03',
			code: 'SW-BLK-001',
			name: 'Carbon Archival Black',
			lpi: '175 LPI',
			angleDeg: '45°',
			densityD: '1.88 D',
			deltaE: 'ΔE 0.18',
			dotGain50: '+13.1%',
			swatch: 'oklch(0.14 0.01 260)',
			inkKeyZones: [88, 92, 78, 84, 94, 90, 82, 76, 88, 95, 86, 72],
			pressNote:
				'Double-hit dense black for Swiss museum exhibition posters with zero bronzing on satin stock.'
		},
		{
			id: 'dl-04',
			code: 'SW-OCH-118',
			name: 'Oxide Warm Ochre',
			lpi: '150 LPI',
			angleDeg: '0°',
			densityD: '1.44 D',
			deltaE: 'ΔE 0.41',
			dotGain50: '+10.6%',
			swatch: 'oklch(0.68 0.15 74)',
			inkKeyZones: [50, 58, 66, 72, 60, 48, 54, 68, 76, 62, 52, 44],
			pressNote:
				'Mineral-pigment spot separation formulated for archival monograph tint blocks and architectural plates.'
		}
	];

	let selectedId = $state<string>(PLATES[0].id);
	let activeZone = $state<number>(6);
	let pointerShift = $state<number>(0);

	const activePlate = $derived(PLATES.find((p) => p.id === selectedId) ?? PLATES[0]);

	const pressAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const onMove = (ev: PointerEvent) => {
			if (ev.pointerType !== 'mouse' || isReduced) return;
			const r = node.getBoundingClientRect();
			if (r.width > 0) {
				pointerShift = ((ev.clientX - r.left) / r.width - 0.5) * 20;
			}
		};
		node.addEventListener('pointermove', onMove, { passive: true });

		let ctx: gsap.Context | null = null;
		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.press-block', {
					y: 16,
					opacity: 0,
					duration: 0.55,
					stagger: 0.06,
					ease: 'power3.out'
				});

				gsap.to('.ink-bar-scan', {
					scaleX: 1,
					duration: 2.2,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);
		}

		return () => {
			node.removeEventListener('pointermove', onMove);
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="limmat-shell" {@attach pressAttachment}>
	<header class="press-bar press-block">
		<div class="brand-lock">
			<span class="cmyk-dots" aria-hidden="true">
				<span style:background="oklch(0.55 0.22 27)"></span>
				<span style:background="oklch(0.46 0.19 258)"></span>
				<span style:background="oklch(0.68 0.15 74)"></span>
				<span style:background="oklch(0.14 0.01 260)"></span>
			</span>
			<span class="brand-name">DRUCKEREI LIMMAT</span>
		</div>
		<span class="press-meta">ZÜRICH · HEIDELBERG SPEEDMASTER XL-106 · ISO 12647-2</span>
	</header>

	<section class="fold-grid" aria-labelledby="limmat-heading">
		<div class="hero-pane press-block">
			<p class="kicker">DENSITOMETER PROOF SHEET · PRESS RUN № 418</p>
			<h1 id="limmat-heading" class="hero-title">
				Offset Ink,<br />
				<span class="accent-ink">Held to ΔE 0.3.</span>
			</h1>
			<p class="hero-lead">
				Spectrophotometric press-side verification for archival Swiss monographs and museum
				editions. Every ink fountain zone is closed-loop balanced against ISO 12647-2 target
				curves before sheet sign-off.
			</p>

			<div class="plate-list" role="tablist" aria-label="Select offset ink plate">
				{#each PLATES as plate (plate.id)}
					{const isSelected = $derived(plate.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="plate-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = plate.id;
						}}
					>
						<span class="swatch-sq" style:background={plate.swatch} aria-hidden="true"></span>
						<span class="pb-text">
							<span class="pb-code">{plate.code} · {plate.angleDeg}</span>
							<strong class="pb-name">{plate.name}</strong>
						</span>
						<span class="pb-de">{plate.deltaE}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="proof-deck press-block" aria-label="Active offset ink calibration proof">
			<div class="swatch-stage" style:background={activePlate.swatch}>
				<div class="crop-marks" aria-hidden="true">
					<span>┌</span><span>┐</span>
				</div>
				<div
					class="reg-target"
					style:transform={`translate3d(${pointerShift.toFixed(1)}px, 0, 0)`}
					aria-hidden="true"
				>
					⊕
				</div>
				<div class="stage-bottom">
					<span class="stage-code">{activePlate.code} · {activePlate.lpi} · ANGLE {activePlate.angleDeg}</span>
					<span class="stage-code">TVI {activePlate.dotGain50}</span>
				</div>
			</div>

			<div class="proof-body">
				<div class="curve-row">
					<div>
						<p class="curve-label">TONE VALUE INCREASE · 0–100% HALFTONE</p>
						<p class="proof-note">{activePlate.pressNote}</p>
					</div>
					<svg class="tvi-svg" viewBox="0 0 180 96" role="img" aria-label="Halftone dot gain curve">
						<rect x="10" y="8" width="160" height="78" fill="none" stroke="currentColor" stroke-opacity="0.2" />
						<line x1="10" y1="86" x2="170" y2="8" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="3 3" />
						<path d="M 10 86 Q 82 28, 170 8" fill="none" stroke={activePlate.swatch} stroke-width="2.5" />
						<circle cx="90" cy="36" r="3.5" fill={activePlate.swatch} />
					</svg>
				</div>

				<div class="scan-rail" aria-hidden="true">
					<div class="ink-bar-scan" style:background={activePlate.swatch}></div>
				</div>

				<dl class="density-grid">
					<div>
						<dt>SOLID DENSITY</dt>
						<dd>{activePlate.densityD}</dd>
					</div>
					<div>
						<dt>COLOR DRIFT</dt>
						<dd>{activePlate.deltaE}</dd>
					</div>
					<div>
						<dt>50% DOT GAIN</dt>
						<dd>{activePlate.dotGain50}</dd>
					</div>
					<div>
						<dt>SCREEN RULING</dt>
						<dd>{activePlate.lpi}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="fountain-section press-block" aria-labelledby="fountain-heading">
		<div class="fountain-head">
			<div>
				<h2 id="fountain-heading" class="fountain-title">12-ZONE INK FOUNTAIN COLOR BAR</h2>
				<span class="fountain-sub">
					ACTIVE ZONE Z{String(activeZone + 1).padStart(2, '0')} · KEY OPENING {activePlate.inkKeyZones[activeZone]}% · MUNKEN LYNX 140 GSM
				</span>
			</div>
			<span class="fountain-sub">SHEET FORMAT 700 × 1000 MM · 14,500 SPH</span>
		</div>

		<div class="zone-strip" role="group" aria-label="Select ink fountain zone">
			{#each activePlate.inkKeyZones as opening, idx (idx)}
				<button
					type="button"
					class="zone-cell"
					class:is-active={activeZone === idx}
					onclick={() => {
						activeZone = idx;
					}}
				>
					<span class="zone-bar-wrap" aria-hidden="true">
						<span
							class="zone-bar"
							style:height={`${opening}%`}
							style:background={activePlate.swatch}
						></span>
					</span>
					<span class="zone-val">{opening}%</span>
					<span class="zone-id">Z{String(idx + 1).padStart(2, '0')}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.965 0.006 88);
		color: oklch(0.14 0.01 260);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.limmat-shell {
		--paper: oklch(0.965 0.006 88);
		--card: oklch(0.992 0.004 88);
		--ink: oklch(0.14 0.01 260);
		--muted: oklch(0.4 0.012 260);
		--red: oklch(0.55 0.22 27);
		--rule: oklch(0.14 0.01 260 / 0.2);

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
		gap: 1.25rem;
	}

	.press-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 2px solid var(--ink);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.7rem;
	}

	.cmyk-dots {
		display: flex;
		gap: 3px;
	}

	.cmyk-dots span {
		width: 10px;
		height: 10px;
		display: block;
	}

	.brand-name {
		font-size: 0.92rem;
		font-weight: 800;
		letter-spacing: 0.14em;
	}

	.press-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.fold-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
		flex: 1;
	}

	.hero-pane {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.kicker {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--red);
	}

	.hero-title {
		margin: 0;
		font-size: clamp(2.5rem, 4.6vw, 4.35rem);
		font-weight: 800;
		line-height: 0.96;
		letter-spacing: -0.035em;
	}

	.accent-ink {
		color: var(--red);
	}

	.hero-lead {
		margin: 0;
		max-width: 56ch;
		font-size: 0.98rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.plate-list {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.5rem;
	}

	.plate-btn {
		width: 100%;
		min-height: 54px;
		display: grid;
		grid-template-columns: 16px 1fr auto;
		align-items: center;
		gap: 0.85rem;
		padding: 0.65rem 0.95rem;
		text-align: left;
		background: var(--card);
		border: 1px solid var(--rule);
		color: var(--ink);
		cursor: pointer;
	}

	.plate-btn.is-active {
		border-color: var(--ink);
		box-shadow: inset 4px 0 0 var(--ink);
	}

	.swatch-sq {
		width: 16px;
		height: 32px;
	}

	.pb-text {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
	}

	.pb-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.pb-name {
		font-size: 0.94rem;
		font-weight: 700;
	}

	.pb-de {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.proof-deck {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.swatch-stage {
		position: relative;
		flex: 1;
		min-height: 240px;
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		color: oklch(0.99 0.004 88);
	}

	.crop-marks {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1.1rem;
		opacity: 0.7;
	}

	.reg-target {
		align-self: center;
		font-size: 3.4rem;
		line-height: 1;
		will-change: transform;
	}

	.stage-bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.stage-code {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		background: oklch(0.14 0.01 260 / 0.55);
		padding: 0.28rem 0.55rem;
	}

	.proof-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.curve-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.85rem;
		align-items: center;
	}

	.curve-label {
		margin: 0 0 0.35rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.proof-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--ink);
	}

	.tvi-svg {
		width: 100%;
		max-width: 190px;
		height: auto;
		display: block;
		color: var(--ink);
	}

	.scan-rail {
		height: 4px;
		background: oklch(0.14 0.01 260 / 0.12);
		overflow: hidden;
	}

	.ink-bar-scan {
		height: 100%;
		width: 100%;
		transform: scaleX(0.32);
		transform-origin: left center;
	}

	.density-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.density-grid div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.density-grid dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.density-grid dd {
		margin: 0.25rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.95rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.fountain-section {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 1rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.fountain-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.fountain-title {
		margin: 0;
		font-size: 0.86rem;
		font-weight: 800;
		letter-spacing: 0.12em;
	}

	.fountain-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.zone-strip {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 0.4rem;
	}

	.zone-cell {
		border: 1px solid var(--rule);
		background: var(--paper);
		padding: 0.45rem 0.25rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		cursor: pointer;
		color: var(--ink);
	}

	.zone-cell.is-active {
		border-color: var(--ink);
		background: var(--card);
	}

	.zone-bar-wrap {
		width: 100%;
		height: 54px;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		padding: 0 0.35rem;
		box-sizing: border-box;
	}

	.zone-bar {
		width: 100%;
		min-height: 4px;
		transition: height 200ms ease;
	}

	.zone-val {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.zone-id {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.curve-row {
			grid-template-columns: 1fr 180px;
		}

		.density-grid {
			grid-template-columns: repeat(4, 1fr);
		}

		.zone-strip {
			grid-template-columns: repeat(12, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.limmat-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.fold-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			align-items: stretch;
		}
	}
</style>
