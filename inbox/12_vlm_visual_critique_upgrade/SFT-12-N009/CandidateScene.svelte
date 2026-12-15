<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { line, curveMonotoneX } from 'd3-shape';
	import gsap from 'gsap';
	import Tempus from 'tempus';
	import type { Attachment } from 'svelte/attachments';

	type SubsystemStatus = 'NOMINAL' | 'CAUTION' | 'HOLD';

	interface TelemetryChannel {
		readonly id: string;
		readonly bus: string;
		readonly subsystem: string;
		readonly reading: string;
		readonly threshold: string;
		readonly unitOwner: string;
		readonly status: SubsystemStatus;
		readonly trend: readonly number[];
	}

	const CHANNELS: readonly TelemetryChannel[] = [
		{
			id: 'ch-lox',
			bus: 'PROP-01',
			subsystem: 'LOX Tank Ullage Pressure',
			reading: '342.8 kPa',
			threshold: '320–360 kPa',
			unitOwner: 'PROPULSION LEAD',
			status: 'NOMINAL',
			trend: [336, 338, 340, 341, 342, 343, 342.8]
		},
		{
			id: 'ch-tvc',
			bus: 'GNC-04',
			subsystem: 'Gimbal Actuator Temp',
			reading: '68.4 °C',
			threshold: '< 70.0 °C',
			unitOwner: 'GNC OFFICER',
			status: 'CAUTION',
			trend: [59, 61, 63, 65, 66.5, 67.8, 68.4]
		},
		{
			id: 'ch-imu',
			bus: 'AVN-02',
			subsystem: 'Ring Laser Gyro Drift',
			reading: '0.004 °/hr',
			threshold: '< 0.015 °/hr',
			unitOwner: 'AVIONICS',
			status: 'NOMINAL',
			trend: [0.005, 0.004, 0.004, 0.005, 0.004, 0.004, 0.004]
		},
		{
			id: 'ch-range',
			bus: 'RNG-09',
			subsystem: 'Downrange Wind Shear',
			reading: '19.6 m/s',
			threshold: '< 18.0 m/s',
			unitOwner: 'RANGE WEATHER',
			status: 'HOLD',
			trend: [14.2, 15.1, 16.4, 17.5, 18.3, 19.1, 19.6]
		},
		{
			id: 'ch-pwr',
			bus: 'PWR-05',
			subsystem: 'Internal Li-Ion Bus Voltage',
			reading: '28.4 V',
			threshold: '27.2–29.5 V',
			unitOwner: 'ELECTRICAL',
			status: 'NOMINAL',
			trend: [28.6, 28.5, 28.5, 28.4, 28.4, 28.4, 28.4]
		},
		{
			id: 'ch-tps',
			bus: 'THM-07',
			subsystem: 'Aft Heatshield Cavity',
			reading: '21.8 °C',
			threshold: '< 35.0 °C',
			unitOwner: 'THERMAL OPS',
			status: 'NOMINAL',
			trend: [20.4, 20.8, 21.1, 21.3, 21.5, 21.7, 21.8]
		}
	];

	let selectedId = $state<string>(CHANNELS[0].id);
	let flightState = $state<'POLLING' | 'GO' | 'HOLD'>('POLLING');
	let missionSec = $state<number>(252);

	const activeChannel = $derived(CHANNELS.find((c) => c.id === selectedId) ?? CHANNELS[0]);
	const nominalCount = $derived(CHANNELS.filter((c) => c.status === 'NOMINAL').length);

	const sparkPath = $derived.by(() => {
		const data = activeChannel.trend;
		const min = Math.min(...data);
		const max = Math.max(...data);
		const x = scaleLinear().domain([0, data.length - 1]).range([12, 348]);
		const y = scaleLinear()
			.domain([min - (max - min || 1) * 0.18, max + (max - min || 1) * 0.18])
			.range([98, 16]);
		const gen = line<number>()
			.x((_, i) => x(i))
			.y((d) => y(d))
			.curve(curveMonotoneX);
		return gen([...data]) ?? '';
	});

	const formattedClock = $derived.by(() => {
		const mins = Math.floor(missionSec / 60);
		const secs = missionSec % 60;
		return `T-00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
	});

	const consoleAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;
		let unsub: (() => void) | null = null;
		let lastTick = 0;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.hud-block', {
					y: 14,
					opacity: 0,
					duration: 0.55,
					stagger: 0.05,
					ease: 'power3.out'
				});

				gsap.to('.radar-sweep', {
					xPercent: 220,
					duration: 2.6,
					ease: 'none',
					repeat: -1
				});
			}, node);

			Tempus.play();
			unsub = Tempus.add((time) => {
				if (time - lastTick >= 450 && missionSec > 0) {
					lastTick = time;
					missionSec = Math.max(0, missionSec - 1);
				}
			});
		} else {
			Tempus.pause();
		}

		return () => {
			unsub?.();
			Tempus.pause();
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="hud-shell" {@attach consoleAttachment}>
	<header class="flight-bar hud-block">
		<div class="mission-id">
			<span class="beacon" aria-hidden="true"></span>
			<div>
				<p class="org-name">STRATOPORT DYNAMICS</p>
				<p class="vehicle-tag">PAD 04B · SUBORBITAL FLIGHT DIRECTOR CONSOLE</p>
			</div>
		</div>

		<div class="command-cluster">
			<span class="mission-clock" aria-live="off">{formattedClock}</span>
			<button
				type="button"
				class="cmd-btn cmd-go"
				class:is-engaged={flightState === 'GO'}
				aria-pressed={flightState === 'GO'}
				onclick={() => {
					flightState = 'GO';
				}}
			>
				GO FOR LAUNCH
			</button>
			<button
				type="button"
				class="cmd-btn cmd-hold"
				class:is-engaged={flightState === 'HOLD'}
				aria-pressed={flightState === 'HOLD'}
				onclick={() => {
					flightState = 'HOLD';
				}}
			>
				HOLD CLOCK
			</button>
		</div>
	</header>

	<section class="summary-strip hud-block" aria-label="Mission director status summary">
		<div class="sum-cell">
			<span class="sum-k">DIRECTOR STATE</span>
			<strong class="sum-v is-cyan">{flightState}</strong>
		</div>
		<div class="sum-cell">
			<span class="sum-k">NOMINAL BUSES</span>
			<strong class="sum-v">0{nominalCount} / 0{CHANNELS.length}</strong>
		</div>
		<div class="sum-cell">
			<span class="sum-k">ACTIVE ALERTS</span>
			<strong class="sum-v is-amber">01 CAUTION · 01 HOLD</strong>
		</div>
		<div class="sum-cell">
			<span class="sum-k">PAD UMBILICAL</span>
			<strong class="sum-v">ARMED · AUTO RETRACT</strong>
		</div>
	</section>

	<section class="console-grid" aria-labelledby="telemetry-heading">
		<div class="bus-pane hud-block">
			<div class="pane-head">
				<div>
					<p class="pane-kicker">VEHICLE AVIONICS · 500 HZ TELEMETRY FRAME</p>
					<h1 id="telemetry-heading" class="panel-title">FLIGHT TELEMETRY BUS</h1>
				</div>
				<span class="pane-sub">6 PRIORITY CHANNELS · PAD 04B</span>
			</div>

			<div class="channel-list">
				{#each CHANNELS as ch (ch.id)}
					{const isSelected = $derived(ch.id === selectedId)}
					<button
						type="button"
						class="channel-row"
						class:is-selected={isSelected}
						aria-pressed={isSelected}
						onclick={() => {
							selectedId = ch.id;
						}}
					>
						<span class="c-bus">{ch.bus}</span>
						<span class="c-main">
							<strong class="c-sub">{ch.subsystem}</strong>
							<span class="c-own">{ch.unitOwner} · Limit {ch.threshold}</span>
						</span>
						<span class="c-read">{ch.reading}</span>
						<span class="status-tag" data-status={ch.status}>{ch.status}</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="detail-pane hud-block" aria-label="Selected telemetry channel live trend">
			<div class="dp-top">
				<span class="dp-bus">{activeChannel.bus} · {activeChannel.unitOwner}</span>
				<span class="status-tag" data-status={activeChannel.status}>{activeChannel.status}</span>
			</div>

			<div>
				<h2 class="dp-title">{activeChannel.subsystem}</h2>
				<p class="dp-reading">{activeChannel.reading}</p>
			</div>

			<div class="spark-box">
				<div class="radar-sweep" aria-hidden="true"></div>
				<div class="sb-head">
					<span>T-60S TREND BUFFER</span>
					<span>NOMINAL BAND: {activeChannel.threshold}</span>
				</div>
				<svg class="spark-svg" viewBox="0 0 360 112" role="img" aria-label={`Trend line for ${activeChannel.subsystem}`}>
					<line x1="12" y1="30" x2="348" y2="30" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 4" />
					<line x1="12" y1="64" x2="348" y2="64" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 4" />
					<line x1="12" y1="98" x2="348" y2="98" stroke="currentColor" stroke-opacity="0.28" />
					<path d={sparkPath} fill="none" stroke="oklch(0.8 0.13 210)" stroke-width="2.4" />
				</svg>
			</div>

			<dl class="dp-metrics">
				<div>
					<dt>CURRENT READING</dt>
					<dd class="is-cyan">{activeChannel.reading}</dd>
				</div>
				<div>
					<dt>SAFE ENVELOPE</dt>
					<dd>{activeChannel.threshold}</dd>
				</div>
				<div>
					<dt>CONSOLE OWNER</dt>
					<dd>{activeChannel.unitOwner}</dd>
				</div>
				<div>
					<dt>CLOCK MODE</dt>
					<dd>{flightState}</dd>
				</div>
			</dl>
		</aside>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.12 0.014 252);
		color: oklch(0.95 0.008 230);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.hud-shell {
		--bg: oklch(0.12 0.014 252);
		--panel: oklch(0.165 0.016 252);
		--ink: oklch(0.95 0.008 230);
		--muted: oklch(0.76 0.015 235);
		--cyan: oklch(0.8 0.13 210);
		--amber: oklch(0.8 0.15 78);
		--red: oklch(0.68 0.21 26);
		--green: oklch(0.76 0.15 152);
		--border: oklch(0.8 0.05 230 / 0.22);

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
		gap: 1.15rem;
	}

	.flight-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1.2rem;
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.mission-id {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.beacon {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--cyan);
		box-shadow: 0 0 12px var(--cyan);
		flex-shrink: 0;
	}

	.org-name {
		margin: 0;
		font-size: 0.94rem;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.vehicle-tag {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.command-cluster {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.mission-clock {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--cyan);
		padding: 0.5rem 0.8rem;
		border: 1px solid var(--border);
		background: var(--bg);
		font-variant-numeric: tabular-nums;
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.95rem;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.cmd-go.is-engaged {
		background: var(--green);
		border-color: var(--green);
		color: oklch(0.12 0.014 252);
	}

	.cmd-hold.is-engaged {
		background: var(--red);
		border-color: var(--red);
		color: oklch(0.98 0.005 230);
	}

	.summary-strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		background: var(--panel);
		border: 1px solid var(--border);
	}

	.sum-cell {
		padding: 0.8rem 1rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.sum-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.sum-v {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.is-cyan {
		color: var(--cyan);
	}

	.is-amber {
		color: var(--amber);
	}

	.console-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.2rem;
		flex: 1;
	}

	.bus-pane {
		background: var(--panel);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
	}

	.pane-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 1rem 1.2rem;
		border-bottom: 1px solid var(--border);
	}

	.pane-kicker {
		margin: 0 0 0.2rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--cyan);
	}

	.panel-title {
		margin: 0;
		font-size: clamp(1.3rem, 2.2vw, 1.75rem);
		font-weight: 700;
	}

	.pane-sub {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.channel-list {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.channel-row {
		width: 100%;
		text-align: left;
		border: 0;
		border-bottom: 1px solid var(--border);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		padding: 0.85rem 1.2rem;
		display: grid;
		grid-template-columns: 74px 1fr;
		gap: 0.35rem 0.75rem;
		align-items: center;
		cursor: pointer;
	}

	.channel-row:last-child {
		border-bottom: 0;
	}

	.channel-row.is-selected {
		background: oklch(0.8 0.13 210 / 0.1);
		border-left-color: var(--cyan);
	}

	.c-bus {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.c-main {
		display: flex;
		flex-direction: column;
		gap: 0.14rem;
	}

	.c-sub {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.c-own {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.c-read {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.82rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.status-tag {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		font-weight: 700;
		padding: 0.22rem 0.5rem;
		border: 1px solid currentColor;
		justify-self: start;
	}

	.status-tag[data-status='NOMINAL'] {
		color: var(--green);
	}

	.status-tag[data-status='CAUTION'] {
		color: var(--amber);
	}

	.status-tag[data-status='HOLD'] {
		color: var(--red);
	}

	.detail-pane {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.2rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.dp-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.dp-bus {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--cyan);
		font-weight: 700;
	}

	.dp-title {
		margin: 0 0 0.25rem;
		font-size: 1.45rem;
		font-weight: 700;
	}

	.dp-reading {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 2.15rem;
		font-weight: 700;
		color: var(--cyan);
	}

	.spark-box {
		position: relative;
		overflow: hidden;
		background: var(--bg);
		border: 1px solid var(--border);
		padding: 0.85rem;
	}

	.radar-sweep {
		position: absolute;
		inset: 0 auto 0 -28%;
		width: 28%;
		background: linear-gradient(90deg, transparent, oklch(0.8 0.13 210 / 0.14), transparent);
		pointer-events: none;
	}

	.sb-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.65rem;
		color: var(--muted);
		margin-bottom: 0.4rem;
	}

	.spark-svg {
		width: 100%;
		height: 112px;
		display: block;
		color: var(--ink);
	}

	.dp-metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--border);
		border-left: 1px solid var(--border);
	}

	.dp-metrics div {
		padding: 0.65rem 0.75rem;
		border-right: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.dp-metrics dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.dp-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
		font-weight: 700;
	}

	@media (min-width: 1024px) {
		.hud-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.summary-strip {
			grid-template-columns: repeat(4, 1fr);
		}

		.sum-cell {
			border-bottom: 0;
		}

		.sum-cell:last-child {
			border-right: 0;
		}

		.console-grid {
			grid-template-columns: minmax(0, 1.32fr) minmax(0, 1fr);
			align-items: stretch;
		}

		.channel-row {
			grid-template-columns: 78px 1fr 96px 96px;
			flex: 1;
		}

		.status-tag {
			justify-self: end;
		}
	}
</style>
