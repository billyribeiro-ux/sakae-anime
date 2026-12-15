<script lang="ts">
	import '@fontsource-variable/syne';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface CoatingStack {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly bandNm: string;
		readonly reflectance: string;
		readonly layers: number;
		readonly damageThreshold: string;
		readonly sheenCss: string;
		readonly curvePath: string;
	}

	const STACKS: readonly CoatingStack[] = [
		{
			id: 'pj-01',
			code: 'AR-BB7',
			name: 'Broadband Visible 7-Layer',
			bandNm: '420–680 nm',
			reflectance: '< 0.18%',
			layers: 7,
			damageThreshold: '12 J/cm²',
			sheenCss: 'linear-gradient(125deg, oklch(0.78 0.17 175), oklch(0.68 0.19 295) 55%, oklch(0.82 0.15 215))',
			curvePath: 'M 20 22 Q 70 76, 140 78 T 300 76 Q 345 70, 380 24'
		},
		{
			id: 'pj-02',
			code: 'AR-UV4',
			name: 'Deep-UV Fused Silica Coat',
			bandNm: '248–400 nm',
			reflectance: '< 0.24%',
			layers: 4,
			damageThreshold: '8.5 J/cm²',
			sheenCss: 'linear-gradient(125deg, oklch(0.72 0.2 285), oklch(0.8 0.16 225) 55%, oklch(0.74 0.18 330))',
			curvePath: 'M 20 74 Q 90 78, 160 72 Q 250 38, 380 20'
		},
		{
			id: 'pj-03',
			code: 'AR-NIR9',
			name: 'Dual-Band Lidar & Visible',
			bandNm: '450–1,064 nm',
			reflectance: '< 0.12%',
			layers: 9,
			damageThreshold: '18 J/cm²',
			sheenCss: 'linear-gradient(125deg, oklch(0.82 0.16 195), oklch(0.78 0.17 145) 55%, oklch(0.7 0.2 275))',
			curvePath: 'M 20 28 Q 95 82, 195 62 T 340 82 L 380 42'
		},
		{
			id: 'pj-04',
			code: 'AR-XUV12',
			name: 'Ultra-Low-Loss Cavity Mirror',
			bandNm: '500–920 nm',
			reflectance: '< 0.08%',
			layers: 12,
			damageThreshold: '22 J/cm²',
			sheenCss: 'linear-gradient(125deg, oklch(0.8 0.16 210), oklch(0.74 0.18 280) 55%, oklch(0.82 0.14 165))',
			curvePath: 'M 20 32 Q 80 86, 200 86 T 340 84 L 380 34'
		}
	];

	let selectedId = $state<string>(STACKS[0].id);
	const activeStack = $derived(STACKS.find((s) => s.id === selectedId) ?? STACKS[0]);
	const layerIndices = $derived(Array.from({ length: activeStack.layers }, (_, i) => i));

	const jenaAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.jena-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.film-glint', {
					xPercent: 160,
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

<main class="jena-shell" {@attach jenaAttachment}>
	<header class="lab-bar jena-block">
		<div class="brand-lock">
			<span class="prism-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">PRISMATIK OPTICS JENA</p>
				<p class="loc-tag">ION-BEAM SPUTTERING · THIN-FILM ANTI-REFLECTIVE LAB</p>
			</div>
		</div>
		<span class="ibs-pill">CHAMBER 4×10⁻⁷ MBAR · SiO₂ / TiO₂ QUARTER-WAVE</span>
	</header>

	<section class="coat-split" aria-labelledby="jena-heading">
		<div class="copy-pane jena-block">
			<div>
				<p class="kicker">JENA DIELECTRIC METALLURGY · SPECTRAL REFLECTANCE</p>
				<h1 id="jena-heading" class="jena-title">
					Sub-0.2%<br />
					Reflectance.
				</h1>
				<p class="jena-lead">
					Dense ion-beam-sputtered dielectric quarter-wave stacks engineered on fused-silica
					substrates for zero-shift environmental stability and high laser damage thresholds.
				</p>
			</div>

			<div class="stack-tabs" role="tablist" aria-label="Select optical coating stack">
				{#each STACKS as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="stack-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="sb-code">{item.code}</span>
						<span class="sb-name">{item.name}</span>
						<span class="sb-ref">{item.reflectance}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="film-card jena-block" aria-label="Selected thin-film coating plate">
			<div class="sheen-plate" style:background={activeStack.sheenCss}>
				<div class="film-glint" aria-hidden="true"></div>
				<span class="sheen-pill">{activeStack.code} · {activeStack.layers} VACUUM LAYERS · {activeStack.bandNm}</span>
			</div>

			<div class="film-body">
				<h2 class="stack-heading">{activeStack.name}</h2>

				<div class="curve-box">
					<div class="cb-head">
						<span>SPECTRAL REFLECTANCE R(λ) · {activeStack.bandNm}</span>
						<span class="is-cyan">AVG {activeStack.reflectance}</span>
					</div>
					<svg class="ref-svg" viewBox="0 0 400 96" role="img" aria-label={`Reflectance curve for ${activeStack.name}`}>
						<line x1="20" y1="86" x2="380" y2="86" stroke="currentColor" stroke-opacity="0.28" />
						<path d={activeStack.curvePath} fill="none" stroke="oklch(0.84 0.14 205)" stroke-width="2.4" />
					</svg>
				</div>

				<div class="strata-strip" aria-label="Alternating dielectric thin-film layers">
					{#each layerIndices as idx (idx)}
						<span class="layer-bar" class:is-high={idx % 2 === 0} title={idx % 2 === 0 ? 'TiO₂ (n=2.35)' : 'SiO₂ (n=1.46)'}></span>
					{/each}
				</div>

				<dl class="stack-metrics">
					<div>
						<dt>PASSBAND</dt>
						<dd>{activeStack.bandNm}</dd>
					</div>
					<div>
						<dt>AVG REFLECTANCE</dt>
						<dd class="is-cyan">{activeStack.reflectance}</dd>
					</div>
					<div>
						<dt>LAYERS</dt>
						<dd>{activeStack.layers} Alternating</dd>
					</div>
					<div>
						<dt>LIDT (1064 NM)</dt>
						<dd>{activeStack.damageThreshold}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="ibs-footer jena-block" aria-label="Ion-beam sputtering chamber telemetry">
		<div class="if-cell">
			<span class="if-k">HIGH-INDEX OXIDE</span>
			<strong class="if-v">TiO₂ / Ta₂O₅ · n = 2.35</strong>
		</div>
		<div class="if-cell">
			<span class="if-k">LOW-INDEX OXIDE</span>
			<strong class="if-v">SiO₂ · n = 1.46</strong>
		</div>
		<div class="if-cell">
			<span class="if-k">OPTICAL MONITORING</span>
			<strong class="if-v">BROADBAND IN-SITU ±0.3 NM</strong>
		</div>
		<div class="if-cell">
			<span class="if-k">MIL-STD COMPLIANCE</span>
			<strong class="if-v">MIL-C-48497A ADHESION</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.015 268);
		color: oklch(0.97 0.006 240);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.jena-shell {
		--bg: oklch(0.1 0.015 268);
		--panel: oklch(0.16 0.018 268);
		--ink: oklch(0.97 0.006 240);
		--muted: oklch(0.8 0.016 250);
		--cyan: oklch(0.84 0.14 205);
		--violet: oklch(0.72 0.18 290);
		--border: oklch(0.92 0.025 250 / 0.24);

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

	.prism-dot {
		width: 14px;
		height: 14px;
		border-radius: 999px;
		background: linear-gradient(135deg, var(--cyan), var(--violet));
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-family: 'Syne Variable', sans-serif;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.loc-tag {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.ibs-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--cyan);
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--border);
	}

	.coat-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
		flex: 1;
	}

	.copy-pane {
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
		color: var(--cyan);
	}

	.jena-title {
		margin: 0 0 0.85rem;
		font-family: 'Syne Variable', sans-serif;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.98;
	}

	.jena-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.stack-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.stack-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 82px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.stack-btn.is-active {
		border-color: var(--cyan);
		border-left-color: var(--cyan);
		background: oklch(0.2 0.026 260);
	}

	.sb-code,
	.sb-ref {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.sb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.film-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.sheen-plate {
		position: relative;
		min-height: 165px;
		overflow: hidden;
		border-bottom: 1px solid var(--border);
		display: flex;
		align-items: flex-end;
		padding: 0.95rem 1.15rem;
	}

	.film-glint {
		position: absolute;
		inset: -20% auto -20% -35%;
		width: 40%;
		background: linear-gradient(90deg, transparent, oklch(1 0 0 / 0.28), transparent);
		transform: skewX(-18deg);
		pointer-events: none;
	}

	.sheen-pill {
		position: relative;
		background: oklch(0.1 0.015 268 / 0.86);
		padding: 0.28rem 0.6rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
	}

	.film-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.stack-heading {
		margin: 0;
		font-family: 'Syne Variable', sans-serif;
		font-size: 1.45rem;
		font-weight: 700;
	}

	.curve-box {
		background: var(--bg);
		border: 1px solid var(--border);
		padding: 0.75rem 0.9rem;
	}

	.cb-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		color: var(--muted);
		margin-bottom: 0.35rem;
	}

	.ref-svg {
		width: 100%;
		height: 82px;
		display: block;
		color: var(--ink);
	}

	.strata-strip {
		display: flex;
		gap: 4px;
		height: 12px;
	}

	.layer-bar {
		flex: 1;
		background: oklch(0.72 0.18 290 / 0.55);
	}

	.layer-bar.is-high {
		background: oklch(0.84 0.14 205 / 0.85);
	}

	.stack-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.stack-metrics div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.stack-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.stack-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.is-cyan {
		color: var(--cyan);
	}

	.ibs-footer {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.if-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.if-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.if-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 1024px) {
		.jena-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.coat-split {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.ibs-footer {
			grid-template-columns: repeat(4, 1fr);
		}

		.if-cell {
			border-bottom: 0;
		}

		.if-cell:last-child {
			border-right: 0;
		}
	}
</style>
