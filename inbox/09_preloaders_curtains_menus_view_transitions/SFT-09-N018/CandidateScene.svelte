<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	let bloomPct = $state(42);
	let reducedMotion = $state(false);
	const bloomProxy = { b: 42 };

	function replayBloom() {
		if (reducedMotion) {
			bloomPct = 100;
			return;
		}
		gsap.killTweensOf(bloomProxy);
		bloomProxy.b = 0;
		gsap.to(bloomProxy, {
			b: 100,
			duration: 1.4,
			ease: 'power3.out',
			onUpdate: () => {
				bloomPct = Math.round(bloomProxy.b);
			}
		});
	}

	const attachPetalPreloader: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			bloomPct = 100;
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			gsap.to(bloomProxy, {
				b: 96,
				duration: 2.5,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					bloomPct = Math.round(bloomProxy.b);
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

<div class="skog-root" {@attach attachPetalPreloader}>
	<header class="skog-bar">
		<div class="brand">
			<span class="petal-mark" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Skog Botanik</span>
				<span class="brand-sub">FOREST CONSERVATORY · OSLO</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">BLOOM {bloomPct}%</span>
			<span class="chip sage">8-PETAL IRIS</span>
		</div>
	</header>

	<main class="skog-main">
		<div class="skog-grid">
			<div class="copy-col">
				<span class="kicker">BOTANICAL ENTRY · RADIAL PETAL IRIS PRELOADER</span>
				<h1 class="skog-h1">
					Radial<br />
					<em>Petal</em><br />
					Unfold.
				</h1>
				<p class="skog-lead">
					Eight overlapping botanical sepals rotate and unfurl around a central spore aperture as
					the Oslo conservatory catalogue initializes.
				</p>

				<div class="actions">
					<button type="button" class="skog-cta" onclick={replayBloom}>
						REPLAY PETAL UNFOLD
					</button>
				</div>

				<dl class="specs">
					<div><dt>IRIS</dt><dd>8 Botanical Petals</dd></div>
					<div><dt>APERTURE</dt><dd>{bloomPct}%</dd></div>
					<div><dt>BIOME</dt><dd>Boreal Canopy</dd></div>
					<div><dt>LOCATION</dt><dd>Oslo · 59°N</dd></div>
				</dl>
			</div>

			<div class="petal-stage">
				<svg viewBox="0 0 360 360" class="petal-svg" aria-label="Radial botanical petal preloader">
					<rect width="360" height="360" fill="oklch(13% 0.022 152)" />
					<circle cx="180" cy="180" r="136" fill="none" stroke="oklch(71% 0.08 142 / 0.25)" stroke-dasharray="4 6" />
					{#each [0, 45, 90, 135, 180, 225, 270, 315] as angle (angle)}
						<g transform="translate(180 180) rotate({angle + bloomPct * 0.45}) translate(0 {-22 - bloomPct * 0.65})">
							<ellipse rx="24" ry="54" fill="oklch(48% 0.085 144 / 0.72)" stroke="oklch(77% 0.12 85 / 0.65)" stroke-width="1.2" />
						</g>
					{/each}
					<circle cx="180" cy="180" r="24" fill="oklch(77% 0.12 85)" />
				</svg>
				<div class="stage-foot">
					<span>SKOG BOTANIK · OSLO</span>
					<span>UNFOLD {bloomPct}%</span>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.skog-root {
		--bg: oklch(15.5% 0.025 152);
		--panel: oklch(20.5% 0.028 150);
		--ink: oklch(94% 0.014 95);
		--ink-muted: oklch(73% 0.024 138);
		--sage: oklch(71% 0.08 142);
		--amber: oklch(77% 0.12 85);
		--rule: oklch(94% 0.014 95 / 0.16);
		--font-serif: 'Fraunces Variable', 'Fraunces', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.skog-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(15.5% 0.025 152 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.petal-mark {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		border: 1.5px solid var(--sage);
		background: radial-gradient(circle, var(--amber) 34%, transparent 38%);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.18rem;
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

	.chip.sage {
		border-color: var(--sage);
		color: var(--sage);
	}

	.skog-main {
		padding: 1.5rem 1rem 3rem;
	}

	.skog-grid {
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

	.skog-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.5rem, 6.2vw, 4.9rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.skog-h1 em {
		font-style: italic;
		color: var(--sage);
	}

	.skog-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.skog-cta {
		min-height: 44px;
		padding: 0.65rem 1.15rem;
		background: var(--amber);
		color: oklch(14% 0.02 150);
		border: 1px solid var(--amber);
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
		font-size: 0.85rem;
	}

	.petal-stage {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.petal-svg {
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
		color: var(--sage);
	}

	@media (min-width: 768px) {
		.skog-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.skog-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.skog-bar {
			padding: 0 2.5rem;
		}

		.skog-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.skog-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}
	}
</style>
