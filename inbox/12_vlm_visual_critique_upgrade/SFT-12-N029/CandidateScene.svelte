<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { line, curveMonotoneX } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface DishLink {
		readonly id: string;
		readonly dish: string;
		readonly target: string;
		readonly band: string;
		readonly snrDb: string;
		readonly latencyMin: string;
		readonly bitrateKbps: string;
		readonly azimuthDeg: string;
		readonly snrSeries: readonly number[];
	}

	const LINKS: readonly DishLink[] = [
		{
			id: 'hr-01',
			dish: 'DSS-74 MADRID',
			target: 'Psyche Deep-Space Probe',
			band: 'X-Band 8.42 GHz',
			snrDb: '+14.8 dB',
			latencyMin: '18.4 min',
			bitrateKbps: '256 kbps',
			azimuthDeg: '214.6° AZ / 41.2° EL',
			snrSeries: [13.2, 13.8, 14.1, 14.5, 14.6, 14.9, 14.8]
		},
		{
			id: 'hr-02',
			dish: 'DSS-63 CANBERRA',
			target: 'Europa Clipper Relay',
			band: 'Ka-Band 32.0 GHz',
			snrDb: '+11.4 dB',
			latencyMin: '42.1 min',
			bitrateKbps: '128 kbps',
			azimuthDeg: '128.4° AZ / 58.9° EL',
			snrSeries: [10.4, 10.7, 11.0, 11.2, 11.1, 11.5, 11.4]
		},
		{
			id: 'hr-03',
			dish: 'DSS-14 GOLDSTONE',
			target: 'Voyager-2 Carrier Lock',
			band: 'S-Band 2.29 GHz',
			snrDb: '+4.2 dB',
			latencyMin: '1152 min',
			bitrateKbps: '0.16 kbps',
			azimuthDeg: '189.1° AZ / 22.4° EL',
			snrSeries: [3.8, 3.9, 4.1, 4.0, 4.2, 4.1, 4.2]
		},
		{
			id: 'hr-04',
			dish: 'DSS-43 TIDBINBILLA',
			target: 'JUICE Jovian Transfer',
			band: 'X-Band 8.44 GHz',
			snrDb: '+13.1 dB',
			latencyMin: '36.8 min',
			bitrateKbps: '192 kbps',
			azimuthDeg: '094.2° AZ / 63.5° EL',
			snrSeries: [12.4, 12.6, 12.9, 13.0, 13.2, 13.1, 13.1]
		}
	];

	let selectedId = $state<string>(LINKS[0].id);
	const activeLink = $derived(LINKS.find((l) => l.id === selectedId) ?? LINKS[0]);

	const snrPath = $derived.by(() => {
		const pts = activeLink.snrSeries;
		const min = Math.min(...pts);
		const max = Math.max(...pts);
		const x = scaleLinear().domain([0, pts.length - 1]).range([12, 388]);
		const y = scaleLinear()
			.domain([min - (max - min || 1) * 0.2, max + (max - min || 1) * 0.2])
			.range([112, 16]);
		const gen = line<number>()
			.x((_, i) => x(i))
			.y((d) => y(d))
			.curve(curveMonotoneX);
		return gen([...pts]) ?? '';
	});

	const relayAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.relay-block', {
					y: 14,
					opacity: 0,
					duration: 0.5,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.carrier-sweep', {
					xPercent: 210,
					duration: 2.5,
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

<main class="relay-shell" {@attach relayAttachment}>
	<header class="dsn-bar relay-block">
		<div class="brand-lock">
			<span class="carrier-dot" aria-hidden="true"></span>
			<div>
				<p class="brand-name">HELIOPAUSE RELAY</p>
				<p class="dsn-loc">DEEP-SPACE X / KA-BAND PARABOLIC DOWNLINK CONSOLE</p>
			</div>
		</div>
		<span class="lock-pill">CARRIER LOCK · {activeLink.azimuthDeg}</span>
	</header>

	<section class="relay-fold" aria-labelledby="relay-heading">
		<div class="hero-pane relay-block">
			<div>
				<p class="kicker">70-METER CASSEGRAIN ARRAY · COHERENT DOWNLINK</p>
				<h1 id="relay-heading" class="relay-title">
					70m Dish Array,<br />
					<span class="cyan-ink">Locked at {activeLink.snrDb}.</span>
				</h1>
				<p class="relay-lead">
					Cryogenically cooled low-noise amplifiers tracking interplanetary spacecraft carriers
					across Madrid, Canberra, and Goldstone deep-space antenna complexes.
				</p>
			</div>

			<div class="dish-tabs" role="tablist" aria-label="Select deep-space ground dish">
				{#each LINKS as link (link.id)}
					{const isSelected = $derived(link.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="dish-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = link.id;
						}}
					>
						<span class="db-dish">{link.dish}</span>
						<span class="db-target">{link.target}</span>
						<span class="db-snr">{link.snrDb}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="snr-panel relay-block" aria-label="Active carrier signal-to-noise chart">
			<div class="snr-head">
				<span class="mono-dish">{activeLink.dish}</span>
				<span class="mono-band">{activeLink.band}</span>
			</div>
			<h2 class="target-heading">{activeLink.target}</h2>

			<div class="trace-box">
				<div class="carrier-sweep" aria-hidden="true"></div>
				<div class="tb-head">
					<span>CARRIER SIGNAL-TO-NOISE (dB-Hz)</span>
					<span class="cyan-ink">{activeLink.snrDb}</span>
				</div>
				<svg class="snr-svg" viewBox="0 0 400 128" role="img" aria-label={`SNR trace for ${activeLink.target}`}>
					<line x1="12" y1="32" x2="388" y2="32" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 4" />
					<line x1="12" y1="72" x2="388" y2="72" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 4" />
					<line x1="12" y1="112" x2="388" y2="112" stroke="currentColor" stroke-opacity="0.3" />
					<path d={snrPath} fill="none" stroke="oklch(0.82 0.14 205)" stroke-width="2.6" />
				</svg>
			</div>

			<dl class="link-metrics">
				<div>
					<dt>CARRIER SNR</dt>
					<dd class="is-cyan">{activeLink.snrDb}</dd>
				</div>
				<div>
					<dt>ONE-WAY LIGHT TIME</dt>
					<dd>{activeLink.latencyMin}</dd>
				</div>
				<div>
					<dt>DOWNLINK RATE</dt>
					<dd>{activeLink.bitrateKbps}</dd>
				</div>
				<div>
					<dt>ANTENNA TRACK</dt>
					<dd>{activeLink.azimuthDeg}</dd>
				</div>
			</dl>
		</aside>
	</section>

	<footer class="dsn-strip relay-block" aria-label="Deep-space receiver cryogenic status">
		<div class="ds-cell">
			<span class="ds-k">HEMT AMPLIFIER</span>
			<strong class="ds-v">12.4 K · CLOSED-CYCLE HE</strong>
		</div>
		<div class="ds-cell">
			<span class="ds-k">SYSTEM NOISE TEMP</span>
			<strong class="ds-v">18.6 K · CLEAR SKY</strong>
		</div>
		<div class="ds-cell">
			<span class="ds-k">CODING SCHEME</span>
			<strong class="ds-v">LDPC 1/2 · ZERO FRAME LOSS</strong>
		</div>
		<div class="ds-cell">
			<span class="ds-k">DOPPLER RESIDUAL</span>
			<strong class="ds-v">+0.012 HZ · COHERENT</strong>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.014 252);
		color: oklch(0.96 0.008 230);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.relay-shell {
		--bg: oklch(0.11 0.014 252);
		--panel: oklch(0.16 0.017 252);
		--ink: oklch(0.96 0.008 230);
		--muted: oklch(0.76 0.014 235);
		--cyan: oklch(0.82 0.14 205);
		--border: oklch(0.84 0.05 225 / 0.22);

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

	.dsn-bar {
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

	.carrier-dot {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--cyan);
		box-shadow: 0 0 12px var(--cyan);
		flex-shrink: 0;
	}

	.brand-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.dsn-loc {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.lock-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cyan);
		padding: 0.35rem 0.65rem;
		border: 1px solid oklch(0.82 0.14 205 / 0.45);
	}

	.relay-fold {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.35rem;
		flex: 1;
	}

	.hero-pane {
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

	.relay-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 700;
		line-height: 0.98;
		letter-spacing: -0.03em;
	}

	.cyan-ink {
		color: var(--cyan);
	}

	.relay-lead {
		margin: 0;
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.dish-tabs {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.dish-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: var(--panel);
		color: var(--ink);
		display: grid;
		grid-template-columns: 126px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.dish-btn.is-active {
		border-color: var(--cyan);
		border-left-color: var(--cyan);
		background: oklch(0.2 0.024 245);
	}

	.db-dish,
	.db-snr {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.db-target {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.snr-panel {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.2rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.95rem;
	}

	.snr-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--cyan);
	}

	.target-heading {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 700;
	}

	.trace-box {
		position: relative;
		overflow: hidden;
		background: var(--bg);
		border: 1px solid var(--border);
		padding: 0.85rem;
	}

	.carrier-sweep {
		position: absolute;
		inset: 0 auto 0 -28%;
		width: 28%;
		background: linear-gradient(90deg, transparent, oklch(0.82 0.14 205 / 0.14), transparent);
		pointer-events: none;
	}

	.tb-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
		margin-bottom: 0.4rem;
	}

	.snr-svg {
		width: 100%;
		height: 132px;
		display: block;
		color: var(--ink);
	}

	.link-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.link-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.link-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.link-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.link-metrics dd.is-cyan {
		color: var(--cyan);
	}

	.dsn-strip {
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
		.relay-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.relay-fold {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.dsn-strip {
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
