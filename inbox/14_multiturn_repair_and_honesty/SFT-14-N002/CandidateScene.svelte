<script lang="ts">
	import '@fontsource/instrument-serif';
	import '@fontsource-variable/jetbrains-mono';
	import '@fontsource-variable/inter';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface FilmReel {
		readonly id: string;
		readonly code: string;
		readonly title: string;
		readonly stock: string;
		readonly exposureEv: number;
		readonly kelvin: number;
		readonly grain: number;
		readonly tint: string;
	}

	const REELS: readonly FilmReel[] = [
		{
			id: 'reel-01',
			code: 'R01-A',
			title: 'Harbor Fog Interlude',
			stock: 'Double-X 5222',
			exposureEv: -0.5,
			kelvin: 3200,
			grain: 68,
			tint: 'oklch(0.68 0.14 75)'
		},
		{
			id: 'reel-02',
			code: 'R02-B',
			title: 'Sodium Vapor Alley',
			stock: 'Vision3 500T',
			exposureEv: 0.25,
			kelvin: 2800,
			grain: 54,
			tint: 'oklch(0.64 0.17 55)'
		},
		{
			id: 'reel-03',
			code: 'R03-C',
			title: 'Rain on Carbon Glass',
			stock: 'Ektachrome 100D',
			exposureEv: -1.0,
			kelvin: 5600,
			grain: 38,
			tint: 'oklch(0.62 0.11 225)'
		},
		{
			id: 'reel-04',
			code: 'R04-D',
			title: 'Projection Booth Study',
			stock: 'Tri-X 7266',
			exposureEv: 0.0,
			kelvin: 4100,
			grain: 74,
			tint: 'oklch(0.72 0.09 85)'
		}
	];

	const SPROCKETS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

	let query = $state('');
	let selectedId = $state(REELS[0].id);
	let exposureTrim = $state(0);

	const filteredReels = $derived.by(() => {
		const term = query.trim().toLowerCase();
		if (!term) return REELS;
		return REELS.filter(
			(r) =>
				r.title.toLowerCase().includes(term) ||
				r.stock.toLowerCase().includes(term) ||
				r.code.toLowerCase().includes(term)
		);
	});

	const activeReel = $derived(
		filteredReels.find((r) => r.id === selectedId) ?? filteredReels[0] ?? REELS[0]
	);

	const effectiveEv = $derived(Number((activeReel.exposureEv + exposureTrim).toFixed(2)));
	const exposureReadout = $derived(`${effectiveEv >= 0 ? '+' : ''}${effectiveEv.toFixed(2)} EV`);

	function nudgeExposure(delta: number): void {
		exposureTrim = Math.max(-2, Math.min(2, Number((exposureTrim + delta).toFixed(2))));
	}

	const attachCinemaRig: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-gate-sweep]', {
					yPercent: 120,
					duration: 3.4,
					repeat: -1,
					ease: 'none'
				});
				gsap.to('[data-aperture-glow]', {
					opacity: 0.72,
					scale: 1.06,
					duration: 2.2,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut'
				});
			}, node);

			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-gate-sweep], [data-aperture-glow]'), {
				clearProps: 'transform'
			});
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section class="noir-deck" aria-label="Noctilux Grading 35mm color timing desk" {@attach attachCinemaRig}>
	<header class="deck-header">
		<div class="brand-line">
			<span class="badge">35MM LAB · RUNES REPAIRED</span>
			<h1>Noctilux Grading</h1>
		</div>
		<label class="search-field">
			<span class="sr-only">Filter film reels</span>
			<input
				type="search"
				bind:value={query}
				placeholder="Filter stock or reel code..."
				aria-label="Filter film reels"
			/>
		</label>
	</header>

	<div class="deck-grid">
		<div class="gate-stage" style:--reel-tint={activeReel.tint}>
			<div class="sprocket-strip" aria-hidden="true">
				{#each SPROCKETS as s (s)}
					<span class="sprocket"></span>
				{/each}
			</div>

			<div class="viewport-frame">
				<div class="aperture-glow" data-aperture-glow aria-hidden="true"></div>
				<div class="gate-sweep" data-gate-sweep aria-hidden="true"></div>
				<div class="frame-overlay">
					<span class="frame-code">{activeReel.code} · {activeReel.stock}</span>
					<h2 class="frame-title">{activeReel.title}</h2>
					<dl class="frame-metrics">
						<div>
							<dt>Exposure</dt>
							<dd>{exposureReadout}</dd>
						</div>
						<div>
							<dt>Color Temp</dt>
							<dd>{activeReel.kelvin}K</dd>
						</div>
						<div>
							<dt>Silver Grain</dt>
							<dd>{activeReel.grain}%</dd>
						</div>
					</dl>
				</div>
			</div>

			<div class="trim-bar" role="group" aria-label="Exposure trim controls">
				<button type="button" class="trim-btn" onclick={() => nudgeExposure(-0.25)}>
					-0.25 EV
				</button>
				<button type="button" class="trim-btn" onclick={() => (exposureTrim = 0)}>
					Reset Trim
				</button>
				<button type="button" class="trim-btn" onclick={() => nudgeExposure(0.25)}>
					+0.25 EV
				</button>
			</div>
		</div>

		<aside class="reel-bank" aria-label="Available film reels">
			<div class="bank-head">
				<span>MATCHING REELS</span>
				<span>{filteredReels.length} / {REELS.length}</span>
			</div>

			{#if filteredReels.length === 0}
				<div class="empty-state" role="status">
					<p class="empty-note">No 35mm reels match "{query}".</p>
					<button type="button" class="trim-btn" onclick={() => (query = '')}>Reset Filter</button>
				</div>
			{:else}
				<div class="reel-list">
					{#each filteredReels as reel (reel.id)}
						<button
							type="button"
							class={['reel-card', { 'is-selected': reel.id === activeReel.id }]}
							aria-pressed={reel.id === activeReel.id}
							onclick={() => {
								selectedId = reel.id;
								exposureTrim = 0;
							}}
						>
							<span class="reel-code">{reel.code}</span>
							<span class="reel-name">{reel.title}</span>
							<span class="reel-stock">{reel.stock} · {reel.kelvin}K</span>
						</button>
					{/each}
				</div>
			{/if}
		</aside>
	</div>
</section>

<style>
	.noir-deck {
		--bg: oklch(0.12 0.008 260);
		--panel: oklch(0.17 0.01 255);
		--panel-elev: oklch(0.21 0.012 255);
		--ink: oklch(0.94 0.014 82);
		--muted: oklch(0.68 0.015 80);
		--amber: oklch(0.76 0.145 72);
		--border: oklch(0.31 0.014 255);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 3vw, 2.5rem);
		background: radial-gradient(circle at 20% 0%, oklch(0.21 0.03 65 / 0.45), transparent 55%),
			var(--bg);
		color: var(--ink);
		font-family: 'Inter Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto 1fr;
		gap: clamp(1.1rem, 2.6vw, 2rem);
	}

	.noir-deck *,
	.noir-deck *::before,
	.noir-deck *::after {
		box-sizing: border-box;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		border: 0;
	}

	.deck-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--border);
	}

	.brand-line {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.badge {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.14em;
		color: var(--amber);
	}

	h1 {
		margin: 0;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2rem, 4.4vw, 3.1rem);
		line-height: 1;
		letter-spacing: 0.01em;
	}

	.search-field {
		width: 100%;
		max-width: 22rem;
	}

	.search-field input {
		width: 100%;
		min-height: 44px;
		padding: 0.6rem 0.9rem;
		border: 1px solid var(--border);
		border-radius: 4px;
		background: var(--panel);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.85rem;
	}

	.search-field input::placeholder {
		color: var(--muted);
	}

	.search-field input:focus-visible,
	.trim-btn:focus-visible,
	.reel-card:focus-visible {
		outline: 2px solid var(--amber);
		outline-offset: 2px;
	}

	.deck-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(1.25rem, 2.8vw, 2rem);
		align-content: start;
	}

	.gate-stage {
		display: grid;
		grid-template-rows: auto 1fr auto;
		gap: 1rem;
		padding: clamp(1rem, 2.2vw, 1.5rem);
		background: var(--panel);
		border: 1px solid var(--border);
		border-radius: 6px;
		min-width: 0;
	}

	.sprocket-strip {
		display: grid;
		grid-template-columns: repeat(8, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.sprocket {
		height: 10px;
		border-radius: 2px;
		background: oklch(0.11 0.006 260);
		border: 1px solid var(--border);
	}

	.viewport-frame {
		position: relative;
		min-height: clamp(17rem, 38dvh, 27rem);
		border-radius: 4px;
		overflow: hidden;
		background: linear-gradient(155deg, oklch(0.15 0.015 260), oklch(0.09 0.01 260));
		border: 1px solid var(--border);
		display: flex;
		align-items: flex-end;
		padding: clamp(1.1rem, 2.6vw, 2rem);
	}

	.aperture-glow {
		position: absolute;
		inset: 12% 16%;
		border-radius: 999px;
		background: radial-gradient(circle, var(--reel-tint), transparent 68%);
		opacity: 0.45;
		filter: blur(26px);
		pointer-events: none;
	}

	.gate-sweep {
		position: absolute;
		inset-inline: 0;
		top: -20%;
		height: 24%;
		background: linear-gradient(
			to bottom,
			transparent,
			oklch(0.92 0.04 80 / 0.11),
			transparent
		);
		pointer-events: none;
	}

	.frame-overlay {
		position: relative;
		z-index: 1;
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.frame-code {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.78rem;
		letter-spacing: 0.1em;
		color: var(--amber);
		text-transform: uppercase;
	}

	.frame-title {
		margin: 0;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.85rem, 4.2vw, 3.4rem);
		line-height: 1.05;
	}

	.frame-metrics {
		margin: 0;
		padding-top: 0.75rem;
		border-top: 1px solid oklch(0.95 0.01 80 / 0.14);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.frame-metrics dt {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.frame-metrics dd {
		margin: 0.2rem 0 0;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: clamp(0.9rem, 1.8vw, 1.1rem);
		color: var(--ink);
	}

	.trim-bar {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
	}

	.trim-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--border);
		border-radius: 4px;
		background: var(--panel-elev);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.78rem;
		cursor: pointer;
	}

	.reel-bank {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		padding: clamp(1rem, 2.2vw, 1.5rem);
		background: var(--panel);
		border: 1px solid var(--border);
		border-radius: 6px;
		min-width: 0;
	}

	.bank-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.74rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.reel-list {
		display: grid;
		gap: 0.65rem;
	}

	.reel-card {
		min-height: 60px;
		min-width: 44px;
		width: 100%;
		padding: 0.85rem 1rem;
		border: 1px solid var(--border);
		border-radius: 4px;
		background: var(--panel-elev);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.25rem;
		text-align: left;
		cursor: pointer;
	}

	.reel-card.is-selected {
		border-color: var(--amber);
		background: oklch(0.24 0.03 70);
	}

	.reel-code {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.72rem;
		color: var(--amber);
	}

	.reel-name {
		font-size: 1rem;
		font-weight: 500;
	}

	.reel-stock {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	.empty-state {
		padding: 1rem;
		border: 1px dashed var(--border);
		border-radius: 4px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.empty-note {
		margin: 0;
		color: var(--muted);
		font-size: 0.9rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.trim-btn:hover,
		.reel-card:not(.is-selected):hover {
			border-color: var(--amber);
		}
	}

	@media (min-width: 768px) {
		.deck-grid {
			grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.95fr);
			align-items: start;
		}
	}
</style>
