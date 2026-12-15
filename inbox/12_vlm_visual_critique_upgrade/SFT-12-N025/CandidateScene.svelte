<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface MirrorSpec {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly apertureMm: string;
		readonly surfaceRms: string;
		readonly pvWave: string;
		readonly coating: string;
		readonly reflectivity: string;
		readonly strehl: string;
		readonly zernike: readonly number[];
		readonly note: string;
	}

	const MIRRORS: readonly MirrorSpec[] = [
		{
			id: 'vm-01',
			code: 'VM-400P',
			name: 'Parabolic Zerodur Primary',
			apertureMm: '400 mm f/3.2',
			surfaceRms: 'λ/24 RMS',
			pvWave: 'λ/6 P-V',
			coating: 'Enhanced Silver + SiO₂',
			reflectivity: '98.6%',
			strehl: '0.986',
			zernike: [18, 12, 24, 9, 14, 7, 11, 5],
			note: 'Interferometrically figured in Munich ISO-5 cleanroom for wide-field astronomical astrographs.'
		},
		{
			id: 'vm-02',
			code: 'VM-620H',
			name: 'Hyperbolic Ritchey-Chrétien',
			apertureMm: '620 mm f/8.0',
			surfaceRms: 'λ/30 RMS',
			pvWave: 'λ/8 P-V',
			coating: 'Protected Aluminum 96',
			reflectivity: '96.4%',
			strehl: '0.991',
			zernike: [12, 9, 15, 6, 10, 5, 8, 4],
			note: 'Zero-expansion ceramic glass substrate with hexagonal lightweighted rear ribs.'
		},
		{
			id: 'vm-03',
			code: 'VM-250F',
			name: 'Optical Flat Reference',
			apertureMm: '250 mm ∞',
			surfaceRms: 'λ/40 RMS',
			pvWave: 'λ/12 P-V',
			coating: 'Bare Fused Silica',
			reflectivity: '99.1%',
			strehl: '0.996',
			zernike: [6, 5, 8, 4, 5, 3, 4, 2],
			note: 'Fizeau transmission reference plate certified at 632.8 nm He-Ne laser wavelength.'
		},
		{
			id: 'vm-04',
			code: 'VM-800S',
			name: 'Segmented Hexagonal Array',
			apertureMm: '800 mm f/2.4',
			surfaceRms: 'λ/28 RMS',
			pvWave: 'λ/7 P-V',
			coating: 'Dielectric Broadband',
			reflectivity: '99.4%',
			strehl: '0.989',
			zernike: [15, 11, 19, 8, 12, 6, 9, 5],
			note: 'Ion-beam figured silicon-carbide mirror segment with active edge-sensor mounting pads.'
		}
	];

	let selectedId = $state<string>(MIRRORS[0].id);
	const activeMirror = $derived(MIRRORS.find((m) => m.id === selectedId) ?? MIRRORS[0]);

	const mirrorAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.mirror-block', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.06,
					ease: 'power3.out'
				});

				gsap.to('.specular-sweep', {
					xPercent: 180,
					duration: 2.9,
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

<main class="mirror-shell" {@attach mirrorAttachment}>
	<header class="lab-bar mirror-block">
		<div class="brand-lock">
			<span class="chrome-disc" aria-hidden="true"></span>
			<div>
				<p class="brand-name">VEKTOR MIRRORWORKS</p>
				<p class="lab-loc">MÜNCHEN · FIZEAU INTERFEROMETRY &amp; ION-BEAM FIGURING</p>
			</div>
		</div>
		<span class="he-ne-pill">He-Ne 632.8 NM · STREHL {activeMirror.strehl}</span>
	</header>

	<section class="bench-split" aria-labelledby="vektor-heading">
		<div class="copy-col mirror-block">
			<div>
				<p class="kicker">MUNICH OPTICS CLEANROOM · WAVEFRONT CERTIFICATION</p>
				<h1 id="vektor-heading" class="hero-title">
					Figured to<br />
					<span class="chrome-ink">λ/40 Wavefront.</span>
				</h1>
				<p class="hero-lead">
					Ultra-low-expansion Zerodur and fused-silica astronomical primaries verified via
					phase-shifting Fizeau interferometry on pneumatically isolated granite optical tables.
				</p>
			</div>

			<div class="mirror-tabs" role="tablist" aria-label="Select optical mirror assembly">
				{#each MIRRORS as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="m-tab"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="mt-code">{item.code}</span>
						<span class="mt-name">{item.name}</span>
						<span class="mt-rms">{item.surfaceRms}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="interferogram-card mirror-block" aria-label="Selected mirror interferogram plate">
			<div class="optic-plate">
				<div class="specular-sweep" aria-hidden="true"></div>
				<svg
					class="fringe-svg"
					viewBox="0 0 320 190"
					role="img"
					aria-label={`Interferogram fringes for ${activeMirror.name}`}
				>
					<circle cx="160" cy="95" r="78" fill="none" stroke="currentColor" stroke-width="1.6" />
					<circle cx="160" cy="95" r="62" fill="none" stroke="oklch(0.86 0.06 228)" stroke-width="1.2" opacity="0.78" />
					<circle cx="160" cy="95" r="46" fill="none" stroke="currentColor" stroke-width="1" opacity="0.58" />
					<circle cx="160" cy="95" r="30" fill="none" stroke="oklch(0.86 0.06 228)" stroke-width="1" opacity="0.45" />
					<circle cx="160" cy="95" r="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
					<line x1="48" y1="95" x2="272" y2="95" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.4" />
					<line x1="160" y1="10" x2="160" y2="180" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.4" />
				</svg>
				<span class="plate-tag">{activeMirror.code} · {activeMirror.reflectivity} REFLECTANCE</span>
			</div>

			<div class="plate-body">
				<h2 class="plate-title">{activeMirror.name}</h2>
				<p class="plate-note">{activeMirror.note}</p>

				<div class="zernike-box">
					<div class="zb-head">
						<span>ZERNIKE RESIDUAL TERMS (Z4–Z11 · NM RMS)</span>
						<span>P-V {activeMirror.pvWave}</span>
					</div>
					<div class="z-bars">
						{#each activeMirror.zernike as val, idx (idx)}
							<div class="z-col">
								<span class="z-track"><span class="z-fill" style:height={`${val * 3.5}%`}></span></span>
								<span class="z-lbl">Z{idx + 4}</span>
							</div>
						{/each}
					</div>
				</div>

				<dl class="optic-grid">
					<div>
						<dt>APERTURE</dt>
						<dd>{activeMirror.apertureMm}</dd>
					</div>
					<div>
						<dt>WAVEFRONT</dt>
						<dd>{activeMirror.surfaceRms}</dd>
					</div>
					<div>
						<dt>COATING</dt>
						<dd>{activeMirror.coating}</dd>
					</div>
					<div>
						<dt>STREHL RATIO</dt>
						<dd class="is-ice">{activeMirror.strehl}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="cleanroom-strip mirror-block" aria-label="Cleanroom environmental metrology">
		<div class="cr-cell">
			<span class="cr-k">CLEANROOM CLASS</span>
			<strong class="cr-v">ISO CLASS 5 · LAMINAR</strong>
		</div>
		<div class="cr-cell">
			<span class="cr-k">THERMAL STABILITY</span>
			<strong class="cr-v">20.00 °C ±0.02 °C</strong>
		</div>
		<div class="cr-cell">
			<span class="cr-k">OPTICAL BENCH ISOLATION</span>
			<strong class="cr-v">1.1 HZ PNEUMATIC GRANITE</strong>
		</div>
		<div class="cr-cell">
			<span class="cr-k">CERTIFICATION STANDARD</span>
			<strong class="cr-v">ISO 10110-5 WAVEFRONT</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.01 255);
		color: oklch(0.96 0.006 240);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.mirror-shell {
		--bg: oklch(0.11 0.01 255);
		--panel: oklch(0.155 0.012 255);
		--ink: oklch(0.96 0.006 240);
		--muted: oklch(0.76 0.01 240);
		--ice: oklch(0.86 0.06 228);
		--border: oklch(0.96 0.006 240 / 0.2);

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

	.lab-bar {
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

	.chrome-disc {
		width: 16px;
		height: 16px;
		border-radius: 999px;
		background: radial-gradient(circle at 35% 35%, oklch(0.99 0 0), oklch(0.5 0.03 250));
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.lab-loc {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.he-ne-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--ice);
		padding: 0.35rem 0.65rem;
		border: 1px solid oklch(0.86 0.06 228 / 0.45);
	}

	.bench-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		flex: 1;
	}

	.copy-col {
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
		color: var(--ice);
	}

	.hero-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.chrome-ink {
		color: var(--ice);
	}

	.hero-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.mirror-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.m-tab {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 78px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.m-tab.is-active {
		border-color: oklch(0.86 0.06 228 / 0.55);
		border-left-color: var(--ice);
		background: oklch(0.2 0.018 250);
	}

	.mt-code,
	.mt-rms {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		color: var(--ice);
		font-weight: 700;
	}

	.mt-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.interferogram-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
	}

	.optic-plate {
		position: relative;
		overflow: hidden;
		flex: 1;
		background: oklch(0.09 0.012 255);
		border-bottom: 1px solid var(--border);
		padding: 1.5rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.specular-sweep {
		position: absolute;
		inset: -20% auto -20% -35%;
		width: 40%;
		background: linear-gradient(90deg, transparent, oklch(0.95 0.03 230 / 0.14), transparent);
		transform: skewX(-18deg);
		pointer-events: none;
	}

	.fringe-svg {
		width: 100%;
		height: 230px;
		display: block;
		color: var(--ink);
	}

	.plate-tag {
		display: inline-block;
		margin-top: 0.45rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--ice);
	}

	.plate-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.plate-title {
		margin: 0;
		font-size: 1.4rem;
		font-weight: 700;
	}

	.plate-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.zernike-box {
		background: oklch(0.11 0.01 255);
		border: 1px solid var(--border);
		padding: 0.75rem 0.9rem;
	}

	.zb-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		color: var(--muted);
		margin-bottom: 0.5rem;
	}

	.z-bars {
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: 0.4rem;
		height: 54px;
	}

	.z-col {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.2rem;
	}

	.z-track {
		flex: 1;
		width: 100%;
		display: flex;
		align-items: flex-end;
		background: oklch(0.96 0.006 240 / 0.06);
	}

	.z-fill {
		width: 100%;
		background: var(--ice);
		transition: height 200ms ease;
	}

	.z-lbl {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.optic-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.optic-grid div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.optic-grid dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.optic-grid dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	.optic-grid dd.is-ice {
		color: var(--ice);
	}

	.cleanroom-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.cr-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.cr-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.cr-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 1024px) {
		.mirror-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.bench-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.cleanroom-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.cr-cell {
			border-bottom: 0;
		}

		.cr-cell:last-child {
			border-right: 0;
		}
	}
</style>
