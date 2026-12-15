<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface BootSubsystem {
		id: string;
		code: string;
		label: string;
		latency: string;
		status: string;
	}

	const SUBSYSTEMS: BootSubsystem[] = [
		{ id: 'an-01', code: 'SYS-01', label: 'Inertial Ring-Laser Gyro', latency: '0.42 ms', status: 'NOMINAL' },
		{ id: 'an-02', code: 'SYS-02', label: 'Cryogenic Valve Matrix', latency: '1.18 ms', status: 'ARMED' },
		{ id: 'an-03', code: 'SYS-03', label: 'Downrange Telemetry Bus', latency: '0.84 ms', status: 'LOCKED' },
		{ id: 'an-04', code: 'SYS-04', label: 'Flight Termination Link', latency: '0.31 ms', status: 'VERIFIED' }
	];

	let bootPct = $state(18);
	let drawerOpen = $state(false);
	let activeSub = $state(0);
	let reducedMotion = $state(false);
	const bootProxy = { pct: 18 };

	const currentSub = $derived(SUBSYSTEMS[activeSub] ?? SUBSYSTEMS[0]);

	function replayBootSequence() {
		if (reducedMotion) {
			bootPct = 100;
			return;
		}
		gsap.killTweensOf(bootProxy);
		bootProxy.pct = 0;
		gsap.to(bootProxy, {
			pct: 100,
			duration: 1.5,
			ease: 'power2.inOut',
			onUpdate: () => {
				bootPct = Math.round(bootProxy.pct);
			}
		});
	}

	const attachBootRig: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			bootPct = 100;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			gsap.to(bootProxy, {
				pct: 100,
				duration: 2.2,
				ease: 'power2.inOut',
				repeat: -1,
				repeatDelay: 0.9,
				onUpdate: () => {
					bootPct = Math.round(bootProxy.pct);
				}
			});
		}, node);

		return () => {
			mq.removeEventListener('change', onMotion);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="aero-root" {@attach attachBootRig}>
	<header class="aero-bar">
		<div class="brand">
			<span class="hud-sq" aria-hidden="true"></span>
			<div>
				<span class="brand-name">AERONAUTIK NORD</span>
				<span class="brand-sub">AVIONICS PREFLIGHT BOOT · BREMEN</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">BOOT {bootPct}%</span>
			<button type="button" class="drawer-btn" onclick={() => (drawerOpen = !drawerOpen)} aria-expanded={drawerOpen}>
				{drawerOpen ? 'CLOSE' : 'BUS MENU'}
			</button>
		</div>
	</header>

	{#if drawerOpen}
		<aside class="bus-drawer" aria-label="Avionics subsystem menu">
			<div class="drawer-head">
				<span>AVIONICS BUS DIRECTORY</span>
				<button type="button" class="close-btn" onclick={() => (drawerOpen = false)}>ESC</button>
			</div>
			<div class="drawer-list">
				{#each SUBSYSTEMS as sub, idx (sub.id)}
					<button
						type="button"
						class={['bus-row', { active: idx === activeSub }]}
						onclick={() => {
							activeSub = idx;
							drawerOpen = false;
						}}
					>
						<span>{sub.code}</span>
						<strong>{sub.label}</strong>
						<span>{sub.status}</span>
					</button>
				{/each}
			</div>
		</aside>
	{/if}

	<main class="aero-main">
		<div class="aero-grid">
			<div class="copy-col">
				<span class="kicker">PREFLIGHT SEQUENCE · TELEMETRY BOOT PRELOADER</span>
				<h1 class="aero-h1">
					Avionics<br />
					<span class="cyan-txt">Boot</span><br />
					Curtain.
				</h1>
				<p class="aero-lead">
					A staged flight-computer preloader sweeps through four deterministic hardware checks
					before unlocking the live telemetry deck and @starting-style avionics bus drawer.
				</p>

				<div class="actions">
					<button type="button" class="aero-cta" onclick={replayBootSequence}>
						REPLAY PREFLIGHT BOOT
					</button>
					<button type="button" class="sec-cta" onclick={() => (drawerOpen = true)}>
						INSPECT BUS DRAWER
					</button>
				</div>

				<dl class="specs">
					<div><dt>SUBSYSTEM</dt><dd>{currentSub.label}</dd></div>
					<div><dt>LATENCY</dt><dd>{currentSub.latency}</dd></div>
					<div><dt>STATUS</dt><dd>{currentSub.status}</dd></div>
					<div><dt>PROGRESS</dt><dd>{bootPct}%</dd></div>
				</dl>
			</div>

			<div class="boot-console">
				<div class="console-top">
					<span>PREFLIGHT DIAGNOSTIC VEIL</span>
					<span>{String(bootPct).padStart(3, '0')}%</span>
				</div>

				<div class="progress-rail" aria-hidden="true">
					<div class="progress-fill" style:width="{bootPct}%"></div>
				</div>

				<div class="check-grid">
					{#each SUBSYSTEMS as sub, idx (sub.id)}
						{const ready = $derived(bootPct >= (idx + 1) * 24)}
						<div class={['check-item', { ready }]}>
							<span class="ci-code">{sub.code}</span>
							<strong>{sub.label}</strong>
							<span class="ci-stat">{ready ? sub.status : 'CHECKING...'}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.aero-root {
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

	.aero-bar {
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

	.hud-sq {
		width: 20px;
		height: 20px;
		border: 1.5px solid var(--cyan);
		background: linear-gradient(135deg, var(--cyan) 50%, transparent 50%);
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

	.hud {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		font-variant-numeric: tabular-nums;
	}

	.drawer-btn {
		min-height: 44px;
		padding: 0 0.85rem;
		background: var(--cyan);
		color: oklch(11% 0.018 242);
		border: 1px solid var(--cyan);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		cursor: pointer;
	}

	.bus-drawer {
		position: fixed;
		top: 60px;
		right: 0;
		bottom: 0;
		width: min(420px, 100%);
		z-index: 38;
		background: oklch(13% 0.022 242 / 0.98);
		border-left: 1px solid var(--cyan);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
	}

	@starting-style {
		.bus-drawer {
			transform: translateX(32px);
			opacity: 0;
		}
	}

	.drawer-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--amber);
	}

	.close-btn {
		min-width: 44px;
		min-height: 44px;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.66rem;
		cursor: pointer;
	}

	.drawer-list {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.bus-row {
		min-height: 54px;
		padding: 0.75rem;
		background: var(--panel);
		border: 1px solid var(--rule);
		color: var(--ink);
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		cursor: pointer;
		text-align: left;
	}

	.bus-row.active {
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.aero-main {
		padding: 1.5rem 1rem 3rem;
	}

	.aero-grid {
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

	.aero-h1 {
		margin: 0;
		font-weight: 700;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.94;
		min-height: 2.85em;
	}

	.cyan-txt {
		color: var(--cyan);
	}

	.aero-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
	}

	.aero-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--cyan);
		color: oklch(11% 0.018 242);
		border: 1px solid var(--cyan);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
	}

	.sec-cta {
		min-height: 44px;
		padding: 0.65rem 1.1rem;
		background: var(--panel);
		color: var(--ink);
		border: 1px solid var(--rule);
		font-family: var(--font-mono);
		font-size: 0.7rem;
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

	.boot-console {
		padding: 1.25rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.console-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--cyan);
		font-variant-numeric: tabular-nums;
	}

	.progress-rail {
		height: 10px;
		background: oklch(11% 0.018 242);
		border: 1px solid var(--rule);
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), var(--amber));
		transition: width 80ms linear;
	}

	.check-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.75rem;
	}

	.check-item {
		padding: 0.95rem;
		border: 1px solid var(--rule);
		background: oklch(12% 0.02 242);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.check-item.ready {
		border-color: var(--cyan);
	}

	.ci-code {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--amber);
	}

	.ci-stat {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--cyan);
	}

	@media (min-width: 768px) {
		.aero-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.aero-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.check-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.aero-bar {
			padding: 0 2.5rem;
		}

		.aero-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.aero-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}
	}
</style>
