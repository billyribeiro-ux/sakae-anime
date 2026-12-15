<script lang="ts">
	import '@fontsource/cormorant-garamond/500.css';
	import '@fontsource/cormorant-garamond/600-italic.css';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	let countVal = $state(24);
	let shutterOpen = $state(true);
	let reducedMotion = $state(false);
	const counterProxy = { n: 24 };

	function replayPreloader() {
		if (reducedMotion) {
			countVal = 100;
			shutterOpen = true;
			return;
		}
		shutterOpen = false;
		gsap.killTweensOf(counterProxy);
		counterProxy.n = 0;
		gsap.to(counterProxy, {
			n: 100,
			duration: 1.35,
			ease: 'power2.inOut',
			onUpdate: () => {
				countVal = Math.round(counterProxy.n);
			},
			onComplete: () => {
				shutterOpen = true;
			}
		});
	}

	const attachCounterShutter: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			countVal = 100;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			gsap.to(counterProxy, {
				n: 100,
				duration: 2.3,
				ease: 'power2.inOut',
				repeat: -1,
				repeatDelay: 0.7,
				onUpdate: () => {
					countVal = Math.round(counterProxy.n);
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

<div class="villa-root" {@attach attachCounterShutter}>
	<header class="villa-bar">
		<div class="brand">
			<span class="seal" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Villa Travertino</span>
				<span class="brand-sub">ARCHITECTURAL ARCHIVE · TIVOLI</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">LOAD {String(countVal).padStart(3, '0')}%</span>
			<span class="chip warm">{shutterOpen ? 'UNVEILED' : 'STAGING'}</span>
		</div>
	</header>

	<main class="villa-main">
		<div class="villa-grid">
			<div class="copy-col">
				<span class="kicker">ARCHIVAL ENTRY · 00→100 COUNTER SHUTTER PRELOADER</span>
				<h1 class="villa-h1">
					Measured<br />
					<em>Alabaster</em><br />
					Unveil.
				</h1>
				<p class="villa-lead">
					A calm 00→100 serif preloader counter tracks archival plate preparation before parting
					twin warm-travertine shutters to reveal the Tivoli architectural monograph.
				</p>

				<div class="actions">
					<button type="button" class="villa-cta" onclick={replayPreloader}>
						REPLAY 00→100 SHUTTER
					</button>
				</div>

				<dl class="specs">
					<div><dt>SITE</dt><dd>Tivoli Quarry</dd></div>
					<div><dt>MATERIAL</dt><dd>Roman Travertine</dd></div>
					<div><dt>COUNTER</dt><dd>{countVal}%</dd></div>
					<div><dt>STATE</dt><dd>{shutterOpen ? 'Open' : 'Parting'}</dd></div>
				</dl>
			</div>

			<div class="shutter-vessel">
				<div class="shutter-stage">
					<div class="counter-readout">{String(countVal).padStart(3, '0')}</div>
					<div class="meter-track" aria-hidden="true">
						<span style:width="{countVal}%"></span>
					</div>
					<p class="stage-caption">PREPARING HIGH-RESOLUTION ARCHITECTURAL PLATES · TIVOLI</p>
				</div>
				<div class="shutter-door top" style:transform="translateY(-{Math.min(100, countVal * 0.82)}%)" aria-hidden="true"></div>
				<div class="shutter-door bottom" style:transform="translateY({Math.min(100, countVal * 0.82)}%)" aria-hidden="true"></div>
			</div>
		</div>
	</main>
</div>

<style>
	.villa-root {
		--bg: oklch(94.8% 0.014 84);
		--panel: oklch(90.8% 0.017 80);
		--ink: oklch(20% 0.018 55);
		--ink-muted: oklch(44% 0.018 60);
		--bronze: oklch(52% 0.09 62);
		--rule: oklch(20% 0.018 55 / 0.16);
		--font-serif: 'Cormorant Garamond', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.villa-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(94.8% 0.014 84 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.seal {
		width: 1.4rem;
		height: 1.4rem;
		border: 1.5px solid var(--bronze);
		border-radius: 50%;
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.3rem;
		font-weight: 600;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.hud {
		display: flex;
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

	.chip.warm {
		border-color: var(--bronze);
		color: var(--bronze);
	}

	.villa-main {
		padding: 1.5rem 1rem 3rem;
	}

	.villa-grid {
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
		color: var(--bronze);
	}

	.villa-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 500;
		font-size: clamp(2.7rem, 6.2vw, 5.1rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.villa-h1 em {
		font-style: italic;
		color: var(--bronze);
	}

	.villa-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.villa-cta {
		min-height: 44px;
		padding: 0.65rem 1.2rem;
		background: var(--ink);
		color: var(--bg);
		border: 1px solid var(--ink);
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
		font-size: 0.85rem;
		font-weight: 600;
	}

	.shutter-vessel {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 320px;
		border: 1px solid var(--rule);
		background: var(--panel);
		overflow: hidden;
		display: grid;
		place-items: center;
	}

	.shutter-stage {
		position: relative;
		z-index: 2;
		width: 82%;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.85rem;
	}

	.counter-readout {
		font-family: var(--font-serif);
		font-size: clamp(4.5rem, 12vw, 7.8rem);
		line-height: 0.85;
		color: var(--ink);
		font-variant-numeric: tabular-nums;
	}

	.meter-track {
		width: 100%;
		height: 3px;
		background: var(--rule);
	}

	.meter-track span {
		display: block;
		height: 100%;
		background: var(--bronze);
	}

	.stage-caption {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--ink-muted);
	}

	.shutter-door {
		position: absolute;
		left: 0;
		right: 0;
		height: 50%;
		z-index: 4;
		background: oklch(86% 0.02 78 / 0.88);
		border-color: var(--bronze);
		pointer-events: none;
		will-change: transform;
	}

	.shutter-door.top {
		top: 0;
		border-bottom: 1px solid var(--bronze);
	}

	.shutter-door.bottom {
		bottom: 0;
		border-top: 1px solid var(--bronze);
	}

	@media (min-width: 768px) {
		.villa-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.villa-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.villa-bar {
			padding: 0 2.5rem;
		}

		.villa-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.villa-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.shutter-vessel {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.shutter-door {
			display: none;
		}
	}
</style>
