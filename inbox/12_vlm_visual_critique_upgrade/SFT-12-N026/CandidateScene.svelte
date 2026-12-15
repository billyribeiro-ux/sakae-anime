<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface Luminaire {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly kelvin: string;
		readonly cri: string;
		readonly r9Val: string;
		readonly lumens: string;
		readonly beamDeg: string;
		readonly body: string;
		readonly glowOklch: string;
	}

	const LUMINAIRES: readonly Luminaire[] = [
		{
			id: 'aw-01',
			code: 'WB-2700',
			name: 'Stuttgart Wall Sconce',
			kelvin: '2,700 K',
			cri: 'CRI 98',
			r9Val: 'R9 95',
			lumens: '840 lm',
			beamDeg: '64° Asymmetric',
			body: 'Cast Basalt Concrete + Solid Brass Louver',
			glowOklch: 'oklch(0.84 0.14 78 / 0.45)'
		},
		{
			id: 'aw-02',
			code: 'WB-3000',
			name: 'Cantilever Linear Pendant',
			kelvin: '3,000 K',
			cri: 'CRI 97',
			r9Val: 'R9 93',
			lumens: '1,920 lm',
			beamDeg: '88° Batwing',
			body: 'Extruded Milled Brass + Opal Glass Diffuser',
			glowOklch: 'oklch(0.88 0.11 86 / 0.45)'
		},
		{
			id: 'aw-03',
			code: 'WB-2200',
			name: 'Plinth Reading Monolith',
			kelvin: '2,200 K',
			cri: 'CRI 99',
			r9Val: 'R9 97',
			lumens: '520 lm',
			beamDeg: '36° Grazing',
			body: 'Board-Formed Aggregate + Burnished Bronze',
			glowOklch: 'oklch(0.76 0.16 64 / 0.48)'
		},
		{
			id: 'aw-04',
			code: 'WB-2700S',
			name: 'Museum Track Framing Spot',
			kelvin: '2,700 K',
			cri: 'CRI 98',
			r9Val: 'R9 96',
			lumens: '1,180 lm',
			beamDeg: '18° Precision',
			body: 'Anodized Cast Iron + Milled Brass Baffle',
			glowOklch: 'oklch(0.82 0.13 76 / 0.45)'
		}
	];

	let selectedId = $state<string>(LUMINAIRES[0].id);
	const activeLamp = $derived(LUMINAIRES.find((l) => l.id === selectedId) ?? LUMINAIRES[0]);

	const lampAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.werk-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.kelvin-halo', {
					scale: 1.12,
					opacity: 0.85,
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

<main class="werk-shell" {@attach lampAttachment}>
	<header class="werk-bar werk-block">
		<div class="brand-lock">
			<span class="brass-sq" aria-hidden="true"></span>
			<div>
				<p class="brand-name">ATELIER WERKBUND</p>
				<p class="loc-tag">STUTTGART · ARCHITECTURAL LUMINAIRES &amp; GONIOPHOTOMETRY</p>
			</div>
		</div>
		<span class="tm-pill">IES TM-30-20 · Rf 96 · Rg 101</span>
	</header>

	<section class="lamp-grid" aria-labelledby="werk-heading">
		<div class="copy-col werk-block">
			<div>
				<p class="kicker">STUTTGART PHOTOMETRIC CHAMBER · MUSEUM LIGHTING</p>
				<h1 id="werk-heading" class="werk-title">
					Warm Brass,<br />
					<span class="brass-ink">True CRI 98.</span>
				</h1>
				<p class="werk-lead">
					Cast-basalt and milled solid-brass architectural fixtures engineered with zero-flicker
					constant-current drivers and dark-baffle optics for galleries and quiet interiors.
				</p>
			</div>

			<div class="lamp-tabs" role="tablist" aria-label="Select architectural luminaire">
				{#each LUMINAIRES as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="lamp-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="lb-code">{item.code}</span>
						<span class="lb-name">{item.name}</span>
						<span class="lb-k">{item.kelvin}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="photometry-card werk-block" aria-label="Selected luminaire photometric chamber">
			<div class="chamber-view">
				<div
					class="kelvin-halo"
					style:background={`radial-gradient(circle, ${activeLamp.glowOklch}, transparent 68%)`}
					aria-hidden="true"
				></div>
				<svg class="polar-svg" viewBox="0 0 260 190" role="img" aria-label={`Polar beam distribution for ${activeLamp.name}`}>
					<circle cx="130" cy="30" r="50" fill="none" stroke="currentColor" stroke-opacity="0.18" />
					<circle cx="130" cy="30" r="100" fill="none" stroke="currentColor" stroke-opacity="0.18" />
					<circle cx="130" cy="30" r="145" fill="none" stroke="currentColor" stroke-opacity="0.14" />
					<path d="M 130 30 C 185 75, 190 155, 130 172 C 70 155, 75 75, 130 30 Z" fill="oklch(0.79 0.13 82 / 0.28)" stroke="oklch(0.79 0.13 82)" stroke-width="1.8" />
					<circle cx="130" cy="30" r="5" fill="oklch(0.79 0.13 82)" />
				</svg>
				<span class="chamber-pill">{activeLamp.code} · {activeLamp.kelvin} · {activeLamp.beamDeg}</span>
			</div>

			<div class="chamber-body">
				<h2 class="lamp-heading">{activeLamp.name}</h2>
				<p class="lamp-mat">{activeLamp.body}</p>
				<dl class="photo-grid">
					<div>
						<dt>COLOR TEMP</dt>
						<dd>{activeLamp.kelvin}</dd>
					</div>
					<div>
						<dt>FIDELITY</dt>
						<dd class="is-brass">{activeLamp.cri} / {activeLamp.r9Val}</dd>
					</div>
					<div>
						<dt>OUTPUT</dt>
						<dd>{activeLamp.lumens}</dd>
					</div>
					<div>
						<dt>OPTIC BEAM</dt>
						<dd>{activeLamp.beamDeg}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="driver-strip werk-block" aria-label="Photometric driver and dimming specifications">
		<div class="ds-cell">
			<span class="ds-k">DIMMING CURVE</span>
			<strong class="ds-v">DALI-2 DT8 · 0.1% LOG</strong>
		</div>
		<div class="ds-cell">
			<span class="ds-k">FLICKER INDEX</span>
			<strong class="ds-v">&lt; 0.002 · IEEE 1789</strong>
		</div>
		<div class="ds-cell">
			<span class="ds-k">UNIFIED GLARE</span>
			<strong class="ds-v">UGR &lt; 13 · DEEP BAFFLE</strong>
		</div>
		<div class="ds-cell">
			<span class="ds-k">THERMAL SINK</span>
			<strong class="ds-v">SOLID BRASS · 42 °C MAX</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.14 0.008 82);
		color: oklch(0.96 0.01 86);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.werk-shell {
		--bg: oklch(0.14 0.008 82);
		--panel: oklch(0.195 0.009 82);
		--ink: oklch(0.96 0.01 86);
		--muted: oklch(0.78 0.014 86);
		--brass: oklch(0.79 0.13 82);
		--border: oklch(0.82 0.08 82 / 0.3);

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

	.werk-bar {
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

	.brass-sq {
		width: 14px;
		height: 14px;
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

	.tm-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--border);
	}

	.lamp-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
		flex: 1;
	}

	.copy-col {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--brass);
	}

	.werk-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.5vw, 4.2rem);
		font-weight: 700;
		line-height: 0.96;
		letter-spacing: -0.03em;
	}

	.brass-ink {
		color: var(--brass);
	}

	.werk-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.lamp-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.lamp-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 80px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.lamp-btn.is-active {
		border-color: var(--brass);
		border-left-color: var(--brass);
		background: oklch(0.24 0.015 80);
	}

	.lb-code,
	.lb-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--brass);
		font-weight: 700;
	}

	.lb-name {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.photometry-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.chamber-view {
		position: relative;
		overflow: hidden;
		background: oklch(0.11 0.008 82);
		border-bottom: 1px solid var(--border);
		padding: 1rem 1.25rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}

	.kelvin-halo {
		position: absolute;
		width: 240px;
		height: 240px;
		top: -40px;
		left: 50%;
		transform: translateX(-50%);
		border-radius: 999px;
		pointer-events: none;
	}

	.polar-svg {
		position: relative;
		width: 100%;
		max-width: 280px;
		height: 185px;
		display: block;
		color: var(--ink);
	}

	.chamber-pill {
		position: relative;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--brass);
	}

	.chamber-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.lamp-heading {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 700;
	}

	.lamp-mat {
		margin: 0;
		font-size: 0.9rem;
		color: var(--muted);
	}

	.photo-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.photo-grid div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.photo-grid dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.photo-grid dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.photo-grid dd.is-brass {
		color: var(--brass);
	}

	.driver-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.ds-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.ds-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.ds-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 1024px) {
		.werk-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.lamp-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.driver-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.ds-cell {
			border-bottom: 0;
		}

		.ds-cell:last-child {
			border-right: 0;
		}
	}
</style>
