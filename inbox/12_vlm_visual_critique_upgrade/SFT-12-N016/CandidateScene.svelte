<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { line, curveCatmullRom } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface HallProfile {
		readonly id: string;
		readonly hallCode: string;
		readonly name: string;
		readonly volumeM3: string;
		readonly rt60Sec: string;
		readonly c80Db: string;
		readonly seats: number;
		readonly baffleMaterial: string;
		readonly curveHz: readonly number[];
	}

	const HALLS: readonly HallProfile[] = [
		{
			id: 'tw-01',
			hallCode: 'CHAMBER-A',
			name: 'Donau Recital Hall',
			volumeM3: '4,820 m³',
			rt60Sec: '1.68 s',
			c80Db: '+1.4 dB',
			seats: 420,
			baffleMaterial: 'Fluted Concrete + Brushed Brass Diffusers',
			curveHz: [1.92, 1.84, 1.72, 1.68, 1.61, 1.48, 1.32]
		},
		{
			id: 'tw-02',
			hallCode: 'SYMPHONY-B',
			name: 'Musikforum Graz',
			volumeM3: '16,400 m³',
			rt60Sec: '2.12 s',
			c80Db: '-0.8 dB',
			seats: 1380,
			baffleMaterial: 'Suspended Oak Canopies + Cast Aggregate',
			curveHz: [2.35, 2.28, 2.18, 2.12, 2.04, 1.86, 1.62]
		},
		{
			id: 'tw-03',
			hallCode: 'STUDIO-C',
			name: 'Scoring Stage Wien',
			volumeM3: '2,150 m³',
			rt60Sec: '0.94 s',
			c80Db: '+4.8 dB',
			seats: 96,
			baffleMaterial: 'Perforated Brass Louvers + Mineral Wool',
			curveHz: [1.08, 1.01, 0.96, 0.94, 0.91, 0.85, 0.78]
		},
		{
			id: 'tw-04',
			hallCode: 'ATRIUM-D',
			name: 'Kunsthalle Basel Vault',
			volumeM3: '9,120 m³',
			rt60Sec: '1.88 s',
			c80Db: '+0.4 dB',
			seats: 640,
			baffleMaterial: 'Board-Formed Concrete + Micro-Slit Bronze',
			curveHz: [2.14, 2.02, 1.93, 1.88, 1.79, 1.64, 1.42]
		}
	];

	let activeId = $state<string>(HALLS[0].id);
	let occupied = $state<boolean>(true);
	const activeHall = $derived(HALLS.find((h) => h.id === activeId) ?? HALLS[0]);

	const adjustedCurve = $derived(
		activeHall.curveHz.map((v) => (occupied ? v : Number((v * 1.11).toFixed(2))))
	);

	const rtPath = $derived.by(() => {
		const pts = adjustedCurve;
		const x = scaleLinear().domain([0, pts.length - 1]).range([18, 422]);
		const y = scaleLinear().domain([0.6, 2.65]).range([164, 18]);
		const gen = line<number>()
			.x((_, i) => x(i))
			.y((d) => y(d))
			.curve(curveCatmullRom.alpha(0.5));
		return gen([...pts]) ?? '';
	});

	const hallAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.acoustic-slab', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.wave-pulse', {
					xPercent: 180,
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

<main class="acoustic-shell" {@attach hallAttachment}>
	<header class="studio-bar acoustic-slab">
		<div class="brand-lock">
			<span class="brass-pip" aria-hidden="true"></span>
			<div>
				<p class="brand-name">TRAGWERK ACOUSTIC</p>
				<p class="studio-loc">WIEN · CONCERT HALL REVERBERATION &amp; DIFFUSION LAB</p>
			</div>
		</div>
		<div class="occ-toggle" role="group" aria-label="Hall occupancy state">
			<button
				type="button"
				class="occ-btn"
				class:is-on={occupied}
				onclick={() => {
					occupied = true;
				}}
			>
				OCCUPIED
			</button>
			<button
				type="button"
				class="occ-btn"
				class:is-on={!occupied}
				onclick={() => {
					occupied = false;
				}}
			>
				REHEARSAL EMPTY
			</button>
		</div>
	</header>

	<section class="hero-fold" aria-labelledby="tragwerk-heading">
		<div class="hero-copy acoustic-slab">
			<div>
				<p class="kicker">ISO 3382-1 ROOM ACOUSTICS · OCTAVE DECAY BENCH</p>
				<h1 id="tragwerk-heading" class="hero-title">
					Tuned Concrete.<br />
					<span class="brass-ink">Measured Silence.</span>
				</h1>
				<p class="hero-lead">
					Parametric Schroeder brass diffusers and fluted cast-concrete side walls calibrated for
					warm low-frequency envelopment and crisp early lateral reflections.
				</p>
			</div>

			<div class="hall-tabs" role="tablist" aria-label="Select concert hall acoustic profile">
				{#each HALLS as hall (hall.id)}
					{const isSelected = $derived(hall.id === activeId)}
					<button
						type="button"
						role="tab"
						class="hall-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							activeId = hall.id;
						}}
					>
						<span class="hb-code">{hall.hallCode}</span>
						<span class="hb-name">{hall.name}</span>
						<span class="hb-rt">{hall.rt60Sec}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="rt-panel acoustic-slab" aria-label="Octave band RT60 reverberation curve">
			<div class="panel-top">
				<span class="mono-code">{activeHall.hallCode} · {activeHall.seats} SEATS</span>
				<span class="mono-rt">MID-BAND RT60: {adjustedCurve[3].toFixed(2)} s</span>
			</div>

			<div class="chart-stage">
				<div class="wave-pulse" aria-hidden="true"></div>
				<svg
					class="rt-svg"
					viewBox="0 0 440 184"
					role="img"
					aria-label={`RT60 decay curve for ${activeHall.name}`}
				>
					<line x1="18" y1="44" x2="422" y2="44" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.28" />
					<line x1="18" y1="104" x2="422" y2="104" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.28" />
					<line x1="18" y1="164" x2="422" y2="164" stroke="currentColor" stroke-width="0.8" opacity="0.4" />
					<path d={rtPath} fill="none" stroke="oklch(0.76 0.12 82)" stroke-width="2.8" />
				</svg>
				<div class="freq-axis" aria-hidden="true">
					<span>125Hz</span><span>250Hz</span><span>500Hz</span><span>1kHz</span><span>2kHz</span><span>4kHz</span><span>8kHz</span>
				</div>
			</div>

			<div class="panel-body">
				<h2 class="hall-title">{activeHall.name}</h2>
				<p class="hall-baffle">{activeHall.baffleMaterial}</p>
				<dl class="hall-specs">
					<div>
						<dt>AIR VOLUME</dt>
						<dd>{activeHall.volumeM3}</dd>
					</div>
					<div>
						<dt>CLARITY C80</dt>
						<dd>{activeHall.c80Db}</dd>
					</div>
					<div>
						<dt>SEATING</dt>
						<dd>{activeHall.seats}</dd>
					</div>
					<div>
						<dt>STATE</dt>
						<dd class="is-brass">{occupied ? 'OCCUPIED' : 'EMPTY'}</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<footer class="clarity-strip acoustic-slab" aria-label="Concert hall acoustic clarity metrics">
		<div class="cs-cell">
			<span class="cs-k">NOISE CRITERION</span>
			<strong class="cs-v">NC-15 · FLOATING SLAB</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">EARLY DECAY TIME</span>
			<strong class="cs-v">1.58 s · 1 KHZ OCTAVE</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">LATERAL FRACTION</span>
			<strong class="cs-v">LF80 0.24 · ENVELOPING</strong>
		</div>
		<div class="cs-cell">
			<span class="cs-k">BASS RATIO (BR)</span>
			<strong class="cs-v">1.14 · WARM TIMBRE</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.19 0.008 85);
		color: oklch(0.94 0.01 86);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.acoustic-shell {
		--bg: oklch(0.19 0.008 85);
		--panel: oklch(0.24 0.009 85);
		--ink: oklch(0.94 0.01 86);
		--muted: oklch(0.75 0.012 86);
		--brass: oklch(0.76 0.12 82);
		--border: oklch(0.76 0.12 82 / 0.28);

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

	.studio-bar {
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

	.brass-pip {
		width: 12px;
		height: 12px;
		background: var(--brass);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.studio-loc {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.occ-toggle {
		display: flex;
		border: 1px solid var(--border);
	}

	.occ-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.85rem;
		border: 0;
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.occ-btn.is-on {
		background: var(--brass);
		color: oklch(0.16 0.008 85);
	}

	.hero-fold {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
		flex: 1;
	}

	.hero-copy {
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

	.hero-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.5vw, 4.2rem);
		font-weight: 700;
		line-height: 0.96;
		letter-spacing: -0.03em;
	}

	.brass-ink {
		color: var(--brass);
	}

	.hero-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.hall-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.hall-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 98px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.hall-btn.is-active {
		border-color: var(--brass);
		border-left-color: var(--brass);
		background: oklch(0.28 0.014 84);
	}

	.hb-code,
	.hb-rt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--brass);
		font-weight: 700;
	}

	.hb-name {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.rt-panel {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.panel-top {
		display: flex;
		justify-content: space-between;
		padding: 0.85rem 1.2rem;
		border-bottom: 1px solid var(--border);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--brass);
	}

	.chart-stage {
		position: relative;
		overflow: hidden;
		background: oklch(0.16 0.008 85);
		padding: 1rem 1.15rem 0.75rem;
		border-bottom: 1px solid var(--border);
	}

	.wave-pulse {
		position: absolute;
		inset: 0 auto 0 -30%;
		width: 30%;
		background: linear-gradient(90deg, transparent, oklch(0.76 0.12 82 / 0.12), transparent);
		pointer-events: none;
	}

	.rt-svg {
		width: 100%;
		height: 175px;
		display: block;
		color: var(--ink);
	}

	.freq-axis {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
		margin-top: 0.4rem;
	}

	.panel-body {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.hall-title {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 700;
	}

	.hall-baffle {
		margin: 0;
		font-size: 0.9rem;
		color: var(--muted);
	}

	.hall-specs {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.hall-specs div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.hall-specs dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.hall-specs dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.88rem;
		font-weight: 700;
	}

	.hall-specs dd.is-brass {
		color: var(--brass);
	}

	.clarity-strip {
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
		.acoustic-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.hero-fold {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.clarity-strip {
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
