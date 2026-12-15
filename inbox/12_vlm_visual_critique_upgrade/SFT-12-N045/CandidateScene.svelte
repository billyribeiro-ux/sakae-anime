<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface ActuatorMode {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly strokeUm: string;
		readonly fluxMt: string;
		readonly latencyUs: string;
		readonly strehl: string;
		readonly activeCoils: readonly number[];
		readonly note: string;
	}

	const MODES: readonly ActuatorMode[] = [
		{
			id: 'fl-01',
			code: 'FF-64',
			name: 'Zernike Astigmatism Null',
			strokeUm: '48.2 µm',
			fluxMt: '112 mT',
			latencyUs: '340 µs',
			strehl: '0.94',
			activeCoils: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18],
			note: 'Saddle-shaped magnetic potential cancels primary off-axis astigmatism in real time.'
		},
		{
			id: 'fl-02',
			code: 'FF-128',
			name: 'Spherical Meniscus Lock',
			strokeUm: '64.0 µm',
			fluxMt: '148 mT',
			latencyUs: '290 µs',
			strehl: '0.97',
			activeCoils: [5, 6, 7, 8, 9, 10, 11, 12, 13],
			note: 'Concentric radial flux gradient maintains sub-micron parabolic curvature across 180 mm aperture.'
		},
		{
			id: 'fl-03',
			code: 'FF-256',
			name: 'Turbulence Closed-Loop',
			strokeUm: '22.8 µm',
			fluxMt: '86 mT',
			latencyUs: '185 µs',
			strehl: '0.91',
			activeCoils: [1, 3, 5, 8, 9, 11, 14, 15, 17],
			note: 'Shack-Hartmann wavefront sensor drives 2.4 kHz micro-coil updates to suppress atmospheric seeing.'
		},
		{
			id: 'fl-04',
			code: 'FF-512',
			name: 'Coma Off-Axis Trim',
			strokeUm: '36.5 µm',
			fluxMt: '104 mT',
			latencyUs: '240 µs',
			strehl: '0.95',
			activeCoils: [0, 1, 2, 6, 7, 12, 13, 18],
			note: 'Asymmetric lateral flux bias compensates wide-field coma during low-horizon satellite tracking.'
		}
	];

	const COIL_COORDS: readonly { readonly id: number; readonly x: number; readonly y: number }[] = [
		{ id: 0, x: 110, y: 24 },
		{ id: 1, x: 150, y: 24 },
		{ id: 2, x: 190, y: 24 },
		{ id: 3, x: 90, y: 58 },
		{ id: 4, x: 130, y: 58 },
		{ id: 5, x: 170, y: 58 },
		{ id: 6, x: 210, y: 58 },
		{ id: 7, x: 70, y: 92 },
		{ id: 8, x: 110, y: 92 },
		{ id: 9, x: 150, y: 92 },
		{ id: 10, x: 190, y: 92 },
		{ id: 11, x: 230, y: 92 },
		{ id: 12, x: 90, y: 126 },
		{ id: 13, x: 130, y: 126 },
		{ id: 14, x: 170, y: 126 },
		{ id: 15, x: 210, y: 126 },
		{ id: 16, x: 110, y: 160 },
		{ id: 17, x: 150, y: 160 },
		{ id: 18, x: 190, y: 160 }
	];

	let selectedId = $state<string>(MODES[0].id);
	const activeMode = $derived(MODES.find((m) => m.id === selectedId) ?? MODES[0]);

	const delftAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.ferro-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.coil-ring', {
					scale: 1.06,
					transformOrigin: '150px 92px',
					duration: 2.2,
					ease: 'sine.inOut',
					stagger: 0.18,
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

<main class="delft-shell" {@attach delftAttachment}>
	<header class="lab-bar ferro-block">
		<div class="brand-lock">
			<span class="mercury-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">FERROFLUID LABS DELFT</p>
				<p class="loc-tag">TU DELFT CAMPUS · MAGNETIC LIQUID-MIRROR ADAPTIVE OPTICS</p>
			</div>
		</div>
		<span class="loop-pill">SHACK-HARTMANN 2.4 KHZ · STREHL {activeMode.strehl}</span>
	</header>

	<section class="bench-grid" aria-labelledby="delft-heading">
		<div class="copy-pane ferro-block">
			<div>
				<p class="kicker">DEFORMABLE FERROFLUID OPTICS · COIL ARRAY CONTROL</p>
				<h1 id="delft-heading" class="delft-title">
					Liquid Mirror,<br />
					<span class="ice-ink">Shaped by Flux.</span>
				</h1>
				<p class="delft-lead">
					Silver-nanoparticle coated ferrofluid suspended over a hexagonal micro-coil matrix,
					delivering stroke-rich wavefront correction without mechanical piezo hysteresis.
				</p>
			</div>

			<div class="mode-tabs" role="tablist" aria-label="Select ferrofluid actuator mode">
				{#each MODES as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="m-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="mb-code">{item.code}</span>
						<span class="mb-name">{item.name}</span>
						<span class="mb-lat">{item.latencyUs}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="coil-card ferro-block" aria-label="Magnetic actuator coil diagram">
			<div class="coil-stage">
				<svg
					class="coil-svg"
					viewBox="0 0 300 184"
					role="img"
					aria-label={`Hexagonal coil matrix for ${activeMode.name}`}
				>
					<circle class="coil-ring" cx="150" cy="92" r="82" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
					<circle class="coil-ring" cx="150" cy="92" r="56" fill="none" stroke="oklch(0.85 0.08 228)" stroke-width="1.2" opacity="0.45" />
					{#each COIL_COORDS as c (c.id)}
						<circle
							cx={c.x}
							cy={c.y}
							r="11"
							fill={activeMode.activeCoils.includes(c.id) ? 'oklch(0.85 0.08 228 / 0.35)' : 'oklch(0.96 0.006 240 / 0.04)'}
							stroke={activeMode.activeCoils.includes(c.id) ? 'oklch(0.85 0.08 228)' : 'oklch(0.96 0.006 240 / 0.25)'}
							stroke-width="1.4"
						/>
						<circle
							cx={c.x}
							cy={c.y}
							r="2.5"
							fill={activeMode.activeCoils.includes(c.id) ? 'oklch(0.96 0.006 240)' : 'oklch(0.96 0.006 240 / 0.35)'}
						/>
					{/each}
				</svg>
				<span class="coil-pill">{activeMode.code} · {activeMode.fluxMt} · {activeMode.activeCoils.length} ACTIVE COILS</span>
			</div>

			<div class="coil-body">
				<h2 class="mode-heading">{activeMode.name}</h2>
				<p class="mode-note">{activeMode.note}</p>
				<dl class="act-metrics">
					<div>
						<dt>PEAK STROKE</dt>
						<dd>{activeMode.strokeUm}</dd>
					</div>
					<div>
						<dt>FLUX DENSITY</dt>
						<dd>{activeMode.fluxMt}</dd>
					</div>
					<div>
						<dt>LOOP LATENCY</dt>
						<dd class="is-ice">{activeMode.latencyUs}</dd>
					</div>
					<div>
						<dt>STREHL RATIO</dt>
						<dd>{activeMode.strehl}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="fluid-strip ferro-block" aria-label="Ferrofluid carrier and suspension telemetry">
		<div class="fs-cell">
			<span class="fs-k">CARRIER FLUID</span>
			<strong class="fs-v">ETHYLENE GLYCOL · Fe₃O₄</strong>
		</div>
		<div class="fs-cell">
			<span class="fs-k">REFLECTIVE FILM</span>
			<strong class="fs-v">Ag NANOPARTICLE MELLF</strong>
		</div>
		<div class="fs-cell">
			<span class="fs-k">VISCOSITY DAMPING</span>
			<strong class="fs-v">14.2 cP · CRITICAL</strong>
		</div>
		<div class="fs-cell">
			<span class="fs-k">CLEAR APERTURE</span>
			<strong class="fs-v">180 MM · HORIZONTAL</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.012 255);
		color: oklch(0.97 0.006 240);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.delft-shell {
		--bg: oklch(0.1 0.012 255);
		--panel: oklch(0.155 0.014 255);
		--ink: oklch(0.97 0.006 240);
		--muted: oklch(0.78 0.012 240);
		--ice: oklch(0.85 0.08 228);
		--border: oklch(0.97 0.006 240 / 0.22);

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

	.mercury-dot {
		width: 14px;
		height: 14px;
		border-radius: 999px;
		background: var(--ice);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.loc-tag {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.loop-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--ice);
		padding: 0.35rem 0.65rem;
		border: 1px solid oklch(0.85 0.08 228 / 0.45);
	}

	.bench-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		flex: 1;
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
		color: var(--ice);
	}

	.delft-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.ice-ink {
		color: var(--ice);
	}

	.delft-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.mode-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.m-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 68px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.m-btn.is-active {
		border-color: oklch(0.85 0.08 228 / 0.55);
		border-left-color: var(--ice);
		background: oklch(0.2 0.02 250);
	}

	.mb-code,
	.mb-lat {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		color: var(--ice);
		font-weight: 700;
	}

	.mb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.coil-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.coil-stage {
		padding: 1rem;
		background: oklch(0.09 0.012 255);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}

	.coil-svg {
		width: 100%;
		max-width: 340px;
		height: 185px;
		display: block;
		color: var(--ink);
	}

	.coil-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--ice);
	}

	.coil-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.mode-heading {
		margin: 0;
		font-size: 1.4rem;
		font-weight: 700;
	}

	.mode-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.act-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.act-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.act-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.act-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.9rem;
		font-weight: 700;
	}

	.act-metrics dd.is-ice {
		color: var(--ice);
	}

	.fluid-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.fs-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.fs-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.fs-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
	}

	@media (min-width: 1024px) {
		.delft-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.bench-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.fluid-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.fs-cell {
			border-bottom: 0;
		}

		.fs-cell:last-child {
			border-right: 0;
		}
	}
</style>
