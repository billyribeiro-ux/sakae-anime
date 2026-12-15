<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface LampUnit {
		readonly id: string;
		readonly bay: string;
		readonly projector: string;
		readonly lampSpec: string;
		readonly hoursLogged: string;
		readonly lifePct: number;
		readonly footLamberts: string;
		readonly colorTempK: string;
		readonly shutterDeg: string;
		readonly throwM: string;
		readonly note: string;
	}

	const UNITS: readonly LampUnit[] = [
		{
			id: 'kl-01',
			bay: 'BOOTH A · 70MM',
			projector: 'Philips DP70 Todd-AO',
			lampSpec: '4.5 kW Xenon Short-Arc',
			hoursLogged: '412 / 1,200 h',
			lifePct: 34,
			footLamberts: '14.2 fL',
			colorTempK: '5,420 K',
			shutterDeg: '180° Dual',
			throwM: '28.4 m',
			note: 'Curved gate tension calibrated for 5-perf 70mm archival prints; 6-track magnetic penthouse active.'
		},
		{
			id: 'kl-02',
			bay: 'BOOTH B · 35MM',
			projector: 'Ernemann X Twin',
			lampSpec: '2.5 kW Carbon-Arc Retro',
			hoursLogged: '188 / 800 h',
			lifePct: 24,
			footLamberts: '13.8 fL',
			colorTempK: '5,280 K',
			shutterDeg: '172.8° Sync',
			throwM: '24.0 m',
			note: 'Changeover cue-mark shutter synchronized to 24.000 fps crystal motor with oil-bath intermittent.'
		},
		{
			id: 'kl-03',
			bay: 'BOOTH C · 16MM',
			projector: 'Kinoton FP18 Studio',
			lampSpec: '1.6 kW Xenon Compact',
			hoursLogged: '624 / 1,500 h',
			lifePct: 42,
			footLamberts: '14.0 fL',
			colorTempK: '5,500 K',
			shutterDeg: '180° Three-Blade',
			throwM: '16.5 m',
			note: 'Optical and double-system sep-mag interlock verified for silent-era European restorations.'
		},
		{
			id: 'kl-04',
			bay: 'BOOTH D · NITRATE',
			projector: 'Bauer B14 Fire-Trap',
			lampSpec: '2.0 kW Cold-Mirror Xenon',
			hoursLogged: '95 / 1,000 h',
			lifePct: 10,
			footLamberts: '13.6 fL',
			colorTempK: '5,350 K',
			shutterDeg: '165° Cooled',
			throwM: '21.2 m',
			note: 'IR-absorbing dichroic cold mirror and sealed fire-trap magazines certified for cellulose nitrate.'
		}
	];

	let selectedId = $state<string>(UNITS[0].id);
	const activeUnit = $derived(UNITS.find((u) => u.id === selectedId) ?? UNITS[0]);

	const boothAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.kino-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.shutter-blade', {
					rotate: 360,
					svgOrigin: '90 90',
					duration: 4.2,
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

<main class="licht-shell" {@attach boothAttachment}>
	<header class="booth-bar kino-block">
		<div class="brand-lock">
			<span class="arc-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">KINO LICHTSPIEL</p>
				<p class="booth-loc">ZÜRICH · 70MM &amp; 35MM PROJECTION ENGINEERING</p>
			</div>
		</div>
		<span class="sync-pill">SMPTE RP-98 · 24.000 FPS CRYSTAL LOCK</span>
	</header>

	<section class="hero-fold" aria-labelledby="licht-heading">
		<div class="copy-pane kino-block">
			<div>
				<p class="kicker">PROJECTION ROOM TELEMETRY · LUMINOUS FLUX BENCH</p>
				<h1 id="licht-heading" class="licht-title">
					14 Foot-Lamberts.<br />
					<span class="amber-ink">Locked at 24 fps.</span>
				</h1>
				<p class="licht-lead">
					Precision xenon arc photometry, dichroic cold-mirror thermal protection, and rotary
					shutter phase telemetry across four dedicated celluloid projection bays in Zürich.
				</p>
			</div>

			<div class="unit-tabs" role="tablist" aria-label="Select projection booth">
				{#each UNITS as unit (unit.id)}
					{const isSelected = $derived(unit.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="unit-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = unit.id;
						}}
					>
						<span class="ub-bay">{unit.bay}</span>
						<strong class="ub-proj">{unit.projector}</strong>
						<span class="ub-fl">{unit.footLamberts}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="shutter-card kino-block" aria-label="Rotary shutter and lamp diagnostics">
			<div class="shutter-stage">
				<svg
					class="shutter-svg"
					viewBox="0 0 180 180"
					role="img"
					aria-label={`Rotary shutter diagram for ${activeUnit.projector}`}
				>
					<circle cx="90" cy="90" r="76" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.3" />
					<circle cx="90" cy="90" r="54" fill="none" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.25" />
					<g class="shutter-blade">
						<path d="M90 90 L90 18 A72 72 0 0 1 162 90 Z" fill="oklch(0.78 0.16 70 / 0.35)" stroke="oklch(0.78 0.16 70)" stroke-width="1.5" />
						<path d="M90 90 L90 162 A72 72 0 0 1 18 90 Z" fill="oklch(0.78 0.16 70 / 0.35)" stroke="oklch(0.78 0.16 70)" stroke-width="1.5" />
					</g>
					<circle cx="90" cy="90" r="8" fill="oklch(0.78 0.16 70)" />
				</svg>
				<div class="stage-meta">
					<span class="stage-pill">{activeUnit.bay} · {activeUnit.footLamberts}</span>
					<span class="stage-sub">SHUTTER {activeUnit.shutterDeg} · THROW {activeUnit.throwM}</span>
				</div>
			</div>

			<div class="shutter-body">
				<h2 class="proj-heading">{activeUnit.projector}</h2>
				<p class="proj-note">{activeUnit.note}</p>

				<div class="lamp-bar-wrap">
					<div class="lamp-bar-head">
						<span>XENON ENVELOPE WEAR</span>
						<span>{activeUnit.hoursLogged} ({activeUnit.lifePct}%)</span>
					</div>
					<div class="lamp-track">
						<div class="lamp-fill" style:width={`${activeUnit.lifePct}%`}></div>
					</div>
				</div>

				<dl class="lamp-metrics">
					<div>
						<dt>ARC SOURCE</dt>
						<dd>{activeUnit.lampSpec}</dd>
					</div>
					<div>
						<dt>COLOR TEMP</dt>
						<dd>{activeUnit.colorTempK}</dd>
					</div>
					<div>
						<dt>SCREEN LUMINANCE</dt>
						<dd class="is-amber">{activeUnit.footLamberts}</dd>
					</div>
					<div>
						<dt>THROW DISTANCE</dt>
						<dd>{activeUnit.throwM}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="optical-train kino-block" aria-label="Projection optical path diagram">
		<div class="train-head">
			<span>OPTICAL TRAIN SCHEMATIC · {activeUnit.bay}</span>
			<span>COLD MIRROR → SHUTTER → GATE → ANAMORPHIC → SCREEN</span>
		</div>
		<svg class="train-svg" viewBox="0 0 920 84" role="img" aria-label="Cinema projector optical train">
			<polygon points="86,42 250,24 250,60" fill="oklch(0.78 0.16 70 / 0.16)" />
			<polygon points="250,24 440,34 440,50 250,60" fill="oklch(0.78 0.16 70 / 0.24)" />
			<polygon points="440,34 860,12 860,72 440,50" fill="oklch(0.78 0.16 70 / 0.12)" />
			<circle cx="86" cy="42" r="14" fill="oklch(0.78 0.16 70)" />
			<rect x="244" y="16" width="12" height="52" fill="oklch(0.95 0.01 86)" opacity="0.7" />
			<rect x="434" y="20" width="12" height="44" fill="oklch(0.78 0.16 70)" />
			<rect x="610" y="18" width="18" height="48" fill="none" stroke="oklch(0.95 0.01 86)" stroke-width="2" />
			<line x1="860" y1="8" x2="860" y2="76" stroke="oklch(0.95 0.01 86)" stroke-width="3" />
			<text x="86" y="76" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="currentColor">XENON ARC</text>
			<text x="250" y="79" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="currentColor">SHUTTER</text>
			<text x="440" y="79" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="currentColor">FILM GATE</text>
			<text x="619" y="79" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="currentColor">PRIME LENS</text>
			<text x="860" y="83" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="10" fill="oklch(0.78 0.16 70)">{activeUnit.footLamberts}</text>
		</svg>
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

	.licht-shell {
		--bg: oklch(0.11 0.008 260);
		--panel: oklch(0.155 0.009 260);
		--ink: oklch(0.95 0.01 86);
		--muted: oklch(0.75 0.012 86);
		--amber: oklch(0.78 0.16 70);
		--border: oklch(0.95 0.01 86 / 0.18);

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

	.booth-bar {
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

	.arc-dot {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--amber);
		box-shadow: 0 0 12px var(--amber);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.booth-loc {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.sync-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
		padding: 0.35rem 0.65rem;
		border: 1px solid oklch(0.78 0.16 70 / 0.45);
	}

	.hero-fold {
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
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		color: var(--amber);
	}

	.licht-title {
		margin: 0 0 0.85rem;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 500;
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	.amber-ink {
		color: var(--amber);
		font-style: italic;
	}

	.licht-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.unit-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.unit-btn {
		width: 100%;
		min-height: 50px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 120px 1fr auto;
		gap: 0.65rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.unit-btn.is-active {
		border-color: oklch(0.78 0.16 70 / 0.55);
		border-left-color: var(--amber);
		background: oklch(0.19 0.012 260);
	}

	.ub-bay {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
		font-weight: 700;
	}

	.ub-proj {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.ub-fl {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.78rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.shutter-card {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.shutter-stage {
		padding: 1.15rem 1.25rem;
		background: oklch(0.12 0.008 260);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.shutter-svg {
		width: 146px;
		height: 146px;
		color: var(--ink);
	}

	.stage-meta {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		align-items: flex-start;
	}

	.stage-pill {
		background: var(--amber);
		color: oklch(0.11 0.008 260);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.76rem;
		font-weight: 700;
		padding: 0.3rem 0.65rem;
	}

	.stage-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.shutter-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.proj-heading {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.45rem;
		font-weight: 500;
	}

	.proj-note {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.lamp-bar-wrap {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.lamp-bar-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.lamp-track {
		height: 6px;
		background: oklch(0.95 0.01 86 / 0.14);
	}

	.lamp-fill {
		height: 100%;
		background: var(--amber);
		transition: width 220ms ease;
	}

	.lamp-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.lamp-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.lamp-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.lamp-metrics dd {
		margin: 0.25rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.lamp-metrics dd.is-amber {
		color: var(--amber);
	}

	.optical-train {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 0.9rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.train-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.train-svg {
		width: 100%;
		height: 78px;
		display: block;
		color: var(--ink);
	}

	@media (min-width: 1024px) {
		.licht-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.hero-fold {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}
	}
</style>
