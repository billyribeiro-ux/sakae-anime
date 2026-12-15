<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface FlightCommand {
		id: string;
		key: string;
		label: string;
		sector: string;
		status: string;
	}

	const COMMANDS: FlightCommand[] = [
		{ id: 'af-01', key: 'G 1', label: 'Orbital Insertion Telemetry', sector: 'LEO-540', status: 'NOMINAL' },
		{ id: 'af-02', key: 'G 2', label: 'Fairing Acoustic Envelope', sector: 'MAX-Q', status: 'ARMED' },
		{ id: 'af-03', key: 'G 3', label: 'Downrange Radar Handover', sector: 'KIRUNA', status: 'LOCKED' },
		{ id: 'af-04', key: 'G 4', label: 'Autonomous Range Safety', sector: 'FTS-A', status: 'VERIFIED' }
	];

	let activeCmd = $state(0);
	let paletteOpen = $state(false);
	let query = $state('');
	let radarAngle = $state(0);
	let reducedMotion = $state(false);

	const filtered = $derived(
		COMMANDS.filter((c) => `${c.label} ${c.sector}`.toLowerCase().includes(query.trim().toLowerCase()))
	);
	const currentCmd = $derived(COMMANDS[activeCmd] ?? COMMANDS[0]);

	function selectCommand(id: string) {
		const idx = COMMANDS.findIndex((c) => c.id === id);
		if (idx !== -1) activeCmd = idx;
		paletteOpen = false;
	}

	const attachPaletteRig: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		const onKey = (ev: KeyboardEvent) => {
			if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
				ev.preventDefault();
				paletteOpen = !paletteOpen;
			} else if (ev.key === 'Escape') {
				paletteOpen = false;
			}
		};
		window.addEventListener('keydown', onKey);

		if (reducedMotion) {
			return () => {
				window.removeEventListener('keydown', onKey);
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const p = { a: 0 };
		const ctx = gsap.context(() => {
			gsap.to(p, {
				a: 360,
				duration: 4.5,
				ease: 'none',
				repeat: -1,
				onUpdate: () => {
					radarAngle = Math.round(p.a);
				}
			});
		}, node);

		return () => {
			window.removeEventListener('keydown', onKey);
			mq.removeEventListener('change', onMotion);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="apogee-root" {@attach attachPaletteRig}>
	<header class="apogee-bar">
		<div class="brand">
			<span class="orb-mark" aria-hidden="true"></span>
			<div>
				<span class="brand-name">APOGEE FLIGHT</span>
				<span class="brand-sub">TELEMETRY COMMAND DECK · ESKILSTUNA</span>
			</div>
		</div>
		<button type="button" class="cmd-trigger" onclick={() => (paletteOpen = !paletteOpen)} aria-expanded={paletteOpen}>
			⌘K COMMANDS
		</button>
	</header>

	{#if paletteOpen}
		<div class="palette-backdrop" role="dialog" aria-label="Flight telemetry command palette">
			<div class="palette-box">
				<div class="palette-head">
					<input
						type="search"
						class="palette-input"
						placeholder="Filter orbital channels..."
						bind:value={query}
						aria-label="Filter orbital channels"
					/>
					<button type="button" class="esc-btn" onclick={() => (paletteOpen = false)}>ESC</button>
				</div>
				<div class="palette-list">
					{#each filtered as cmd (cmd.id)}
						<button type="button" class="palette-item" onclick={() => selectCommand(cmd.id)}>
							<span class="pi-key">{cmd.key}</span>
							<strong>{cmd.label}</strong>
							<span class="pi-sec">{cmd.sector}</span>
						</button>
					{/each}
				</div>
			</div>
		</div>
	{/if}

	<main class="apogee-main">
		<div class="apogee-grid">
			<div class="copy-col">
				<span class="kicker">ORBITAL NAVIGATION · ⌘K COMMAND PALETTE OVERLAY</span>
				<h1 class="apogee-h1">
					Orbital<br />
					<span class="cyan-txt">Command</span><br />
					Palette.
				</h1>
				<p class="apogee-lead">
					Press ⌘K or tap the command trigger to summon a keyboard-first telemetry router built
					with @starting-style transitions and live ground-track radar sweep.
				</p>

				<div class="actions">
					<button type="button" class="apogee-cta" onclick={() => (paletteOpen = true)}>
						OPEN ⌘K TELEMETRY PALETTE
					</button>
				</div>

				<dl class="specs">
					<div><dt>CHANNEL</dt><dd>{currentCmd.label}</dd></div>
					<div><dt>SECTOR</dt><dd>{currentCmd.sector}</dd></div>
					<div><dt>STATUS</dt><dd>{currentCmd.status}</dd></div>
					<div><dt>SWEEP</dt><dd>{radarAngle}°</dd></div>
				</dl>
			</div>

			<div class="radar-stage">
				<svg viewBox="0 0 360 360" class="radar-svg" aria-label="Orbital ground-track radar sweep">
					<rect width="360" height="360" fill="oklch(10% 0.018 242)" />
					<circle cx="180" cy="180" r="142" fill="none" stroke="oklch(78% 0.14 205 / 0.28)" />
					<circle cx="180" cy="180" r="96" fill="none" stroke="oklch(78% 0.14 205 / 0.22)" stroke-dasharray="4 6" />
					<circle cx="180" cy="180" r="48" fill="none" stroke="oklch(78% 0.14 205 / 0.22)" />
					<g transform="translate(180 180) rotate({radarAngle})">
						<line x1="0" y1="0" x2="0" y2="-142" stroke="oklch(78% 0.14 205)" stroke-width="2" />
						<circle cx="0" cy="-96" r="5" fill="oklch(76% 0.15 72)" />
					</g>
				</svg>
				<div class="stage-foot">
					<span>{currentCmd.sector} · {currentCmd.status}</span>
					<span>AZIMUTH {String(radarAngle).padStart(3, '0')}°</span>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.apogee-root {
		--bg: oklch(11% 0.018 242);
		--panel: oklch(16% 0.022 242);
		--ink: oklch(94% 0.012 225);
		--ink-muted: oklch(72% 0.02 230);
		--cyan: oklch(78% 0.14 205);
		--amber: oklch(76% 0.15 72);
		--rule: oklch(78% 0.14 205 / 0.22);
		--font-sans: 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.apogee-bar {
		position: sticky;
		top: 0;
		z-index: 40;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(11% 0.018 242 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.orb-mark {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		border: 1.5px solid var(--cyan);
		background: radial-gradient(circle, var(--amber) 24%, transparent 30%);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: 0.08em;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.cmd-trigger {
		min-height: 44px;
		padding: 0 0.95rem;
		background: var(--panel);
		border: 1px solid var(--cyan);
		color: var(--cyan);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		cursor: pointer;
	}

	.palette-backdrop {
		position: fixed;
		inset: 0;
		z-index: 50;
		background: oklch(8% 0.015 242 / 0.8);
		display: grid;
		place-items: center;
		padding: 1rem;
		transition: opacity 200ms ease;
	}

	@starting-style {
		.palette-backdrop {
			opacity: 0;
		}
	}

	.palette-box {
		width: min(560px, 100%);
		background: var(--panel);
		border: 1px solid var(--cyan);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.palette-head {
		display: flex;
		gap: 0.5rem;
	}

	.palette-input {
		flex: 1;
		min-height: 44px;
		padding: 0 0.85rem;
		background: var(--bg);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.8rem;
	}

	.esc-btn {
		min-width: 48px;
		min-height: 44px;
		background: var(--bg);
		border: 1px solid var(--rule);
		color: var(--ink-muted);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		cursor: pointer;
	}

	.palette-list {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.palette-item {
		min-height: 48px;
		padding: 0.65rem 0.85rem;
		background: var(--bg);
		border: 1px solid var(--rule);
		color: var(--ink);
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		cursor: pointer;
		text-align: left;
	}

	.pi-key,
	.pi-sec {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--cyan);
	}

	.palette-item strong {
		flex: 1;
		font-size: 0.88rem;
	}

	.apogee-main {
		padding: 1.5rem 1rem 3rem;
	}

	.apogee-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.copy-col {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--amber);
	}

	.apogee-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.cyan-txt {
		color: var(--cyan);
	}

	.apogee-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.apogee-cta {
		min-height: 44px;
		padding: 0.65rem 1.15rem;
		background: var(--cyan);
		color: oklch(11% 0.018 242);
		border: 1px solid var(--cyan);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.specs dd {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.84rem;
	}

	.radar-stage {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.radar-svg {
		display: block;
		width: 100%;
		aspect-ratio: 1;
		max-height: 440px;
	}

	.stage-foot {
		display: flex;
		justify-content: space-between;
		padding-top: 0.65rem;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--cyan);
	}

	@media (min-width: 768px) {
		.apogee-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.apogee-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.apogee-bar {
			padding: 0 2.5rem;
		}

		.apogee-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.apogee-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}
	}
</style>
