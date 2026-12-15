<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface ThrusterMode {
		readonly id: string;
		readonly code: string;
		readonly name: string;
		readonly ispSec: string;
		readonly thrustMn: string;
		readonly dischargeV: string;
		readonly powerKw: string;
		readonly massFlow: string;
		readonly note: string;
	}

	const MODES: readonly ThrusterMode[] = [
		{
			id: 'it-01',
			code: 'HET-450',
			name: 'High-Isp Cruise Burn',
			ispSec: '2,180 s',
			thrustMn: '245 mN',
			dischargeV: '450 V',
			powerKw: '4.5 kW',
			massFlow: '11.4 mg/s Xe',
			note: 'Xenon hall-current channel stabilized in vacuum chamber 03 at 1.4×10⁻⁵ Torr.'
		},
		{
			id: 'it-02',
			code: 'HET-300',
			name: 'High-Thrust Orbit Raising',
			ispSec: '1,740 s',
			thrustMn: '340 mN',
			dischargeV: '300 V',
			powerKw: '4.8 kW',
			massFlow: '19.8 mg/s Xe',
			note: 'Increased anode mass flow rate for rapid GTO-to-GEO spiral transfer maneuvers.'
		},
		{
			id: 'it-03',
			code: 'HET-600',
			name: 'Deep-Space Stationkeeping',
			ispSec: '2,520 s',
			thrustMn: '165 mN',
			dischargeV: '600 V',
			powerKw: '3.6 kW',
			massFlow: '6.7 mg/s Xe',
			note: 'Magnetically shielded boron-nitride channel walls minimize ion sputter erosion.'
		},
		{
			id: 'it-04',
			code: 'HET-800',
			name: 'Heliocentric Sprint Mode',
			ispSec: '2,890 s',
			thrustMn: '210 mN',
			dischargeV: '800 V',
			powerKw: '5.9 kW',
			massFlow: '7.4 mg/s Xe',
			note: 'Dual-stage anode acceleration validated for 18,000-hour continuous deep-space endurance.'
		}
	];

	let selectedId = $state<string>(MODES[0].id);
	const activeMode = $derived(MODES.find((m) => m.id === selectedId) ?? MODES[0]);

	const ionAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.ion-block', {
					y: 12,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.plume-core', {
					scaleX: 1.12,
					opacity: 0.92,
					transformOrigin: 'left center',
					duration: 1.8,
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

<main class="bremen-shell" {@attach ionAttachment}>
	<header class="stand-bar ion-block">
		<div class="brand-lock">
			<span class="xenon-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">IONTHRUSTER BREMEN</p>
				<p class="loc-tag">VACUUM CHAMBER 03 · HALL-EFFECT XENON PROPULSION STAND</p>
			</div>
		</div>
		<span class="vac-pill">CHAMBER 1.4×10⁻⁵ TORR · CRYOPUMP ACTIVE</span>
	</header>

	<section class="stand-grid" aria-labelledby="bremen-heading">
		<div class="copy-pane ion-block">
			<div>
				<p class="kicker">BREMEN ELECTRIC PROPULSION · HALL-EFFECT TEST CELL</p>
				<h1 id="bremen-heading" class="bremen-title">
					{activeMode.ispSec} Isp.<br />
					<span class="xenon-ink">Xenon Plasma.</span>
				</h1>
				<p class="bremen-lead">
					Magnetically shielded boron-nitride discharge channels validated under high-vacuum
					xenon flow for geostationary orbit raising and multi-year interplanetary transit.
				</p>
			</div>

			<div class="mode-tabs" role="tablist" aria-label="Select Hall-effect thruster throttle mode">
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
						<span class="mb-isp">{item.ispSec}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="plume-card ion-block" aria-label="Xenon plasma plume telemetry">
			<div class="plume-stage">
				<div class="thruster-nozzle" aria-hidden="true"></div>
				<div class="plume-core" aria-hidden="true"></div>
				<span class="plume-pill">{activeMode.code} · {activeMode.dischargeV} · {activeMode.powerKw}</span>
			</div>

			<div class="plume-body">
				<h2 class="mode-heading">{activeMode.name}</h2>
				<p class="mode-note">{activeMode.note}</p>
				<dl class="ion-metrics">
					<div>
						<dt>SPECIFIC IMPULSE</dt>
						<dd class="is-xenon">{activeMode.ispSec}</dd>
					</div>
					<div>
						<dt>THRUST</dt>
						<dd>{activeMode.thrustMn}</dd>
					</div>
					<div>
						<dt>DISCHARGE</dt>
						<dd>{activeMode.dischargeV}</dd>
					</div>
					<div>
						<dt>XENON FLOW</dt>
						<dd>{activeMode.massFlow}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="chamber-strip ion-block" aria-label="Vacuum chamber diagnostics">
		<div class="cs-cell">
			<span class="cs-k">HOLLOW CATHODE</span>
			<strong class="cs-v">LaB₆ EMITTER · 14.2 V</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">MAGNETIC SHIELDING</span>
			<strong class="cs-v">BN CHANNEL · ZERO EROSION</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">BEAM DIVERGENCE</span>
			<strong class="cs-v">±19.4° HALF-ANGLE</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">THRUST BALANCE</span>
			<strong class="cs-v">INVERTED PENDULUM · ±0.5 mN</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.1 0.015 252);
		color: oklch(0.96 0.008 230);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.bremen-shell {
		--bg: oklch(0.1 0.015 252);
		--panel: oklch(0.155 0.018 252);
		--ink: oklch(0.96 0.008 230);
		--muted: oklch(0.76 0.014 235);
		--xenon: oklch(0.8 0.16 214);
		--border: oklch(0.84 0.06 220 / 0.24);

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

	.stand-bar {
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

	.xenon-dot {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--xenon);
		box-shadow: 0 0 12px var(--xenon);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.loc-tag {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.vac-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--xenon);
		padding: 0.35rem 0.65rem;
		border: 1px solid oklch(0.8 0.16 214 / 0.45);
	}

	.stand-grid {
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
		color: var(--xenon);
	}

	.bremen-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.xenon-ink {
		color: var(--xenon);
	}

	.bremen-lead {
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
		grid-template-columns: 78px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.m-btn.is-active {
		border-color: var(--xenon);
		border-left-color: var(--xenon);
		background: oklch(0.2 0.028 242);
	}

	.mb-code,
	.mb-isp {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--xenon);
		font-weight: 700;
	}

	.mb-name {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.plume-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.plume-stage {
		position: relative;
		min-height: 220px;
		overflow: hidden;
		background: radial-gradient(circle at 22% 50%, oklch(0.24 0.09 220), oklch(0.08 0.015 252) 72%);
		border-bottom: 1px solid var(--border);
		display: flex;
		align-items: center;
		padding: 1.25rem;
	}

	.thruster-nozzle {
		width: 46px;
		height: 82px;
		background: linear-gradient(180deg, oklch(0.42 0.02 240), oklch(0.22 0.02 245));
		border: 1px solid var(--border);
		flex-shrink: 0;
		z-index: 1;
	}

	.plume-core {
		height: 62px;
		flex: 1;
		margin-left: -4px;
		background: linear-gradient(
			90deg,
			oklch(0.92 0.14 210 / 0.92),
			oklch(0.76 0.18 220 / 0.45) 45%,
			transparent 96%
		);
		filter: blur(4px);
		border-radius: 0 999px 999px 0;
	}

	.plume-pill {
		position: absolute;
		bottom: 0.85rem;
		left: 1rem;
		background: oklch(0.1 0.015 252 / 0.88);
		border: 1px solid var(--border);
		padding: 0.28rem 0.6rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--xenon);
	}

	.plume-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.mode-heading {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 700;
	}

	.mode-note {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.ion-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.ion-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.ion-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.ion-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
		font-weight: 700;
	}

	.ion-metrics dd.is-xenon {
		color: var(--xenon);
	}

	.chamber-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.cs-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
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
		.bremen-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.stand-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.chamber-strip {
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
