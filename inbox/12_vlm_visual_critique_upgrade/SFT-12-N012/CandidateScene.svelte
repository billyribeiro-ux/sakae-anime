<script lang="ts">
	import '@fontsource-variable/fraunces';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface TapeCue {
		readonly id: string;
		readonly reelId: string;
		readonly surface: string;
		readonly micRig: string;
		readonly ips: '15 IPS' | '30 IPS';
		readonly peakDb: string;
		readonly duration: string;
		readonly biasEq: string;
		readonly category: 'Footsteps' | 'Rain' | 'Metal' | 'Interior';
		readonly bars: readonly number[];
	}

	const CUES: readonly TapeCue[] = [
		{
			id: 'fv-01',
			reelId: 'MAG-041',
			surface: 'Wet Cobblestone · Rue de Seine',
			micRig: 'Neumann U47 + Coles 4038 Pair',
			ips: '15 IPS',
			peakDb: '-3.4 dBFS',
			duration: '01:42:18',
			biasEq: 'CCIR +3 dB',
			category: 'Footsteps',
			bars: [38, 62, 74, 48, 86, 68, 52, 79, 44, 60, 72, 54]
		},
		{
			id: 'fv-02',
			reelId: 'MAG-048',
			surface: 'Heavy Downpour on Zinc Roof',
			micRig: 'Schoeps MK4 ORTF Stereo',
			ips: '30 IPS',
			peakDb: '-5.1 dBFS',
			duration: '03:18:04',
			biasEq: 'AES 30 IPS',
			category: 'Rain',
			bars: [66, 72, 69, 75, 71, 68, 74, 70, 67, 73, 69, 71]
		},
		{
			id: 'fv-03',
			reelId: 'MAG-053',
			surface: 'Cast-Iron Metro Gate Latch',
			micRig: 'Sennheiser MKH 416 + Contact',
			ips: '30 IPS',
			peakDb: '-1.8 dBFS',
			duration: '00:24:11',
			biasEq: 'AES 30 IPS',
			category: 'Metal',
			bars: [22, 92, 54, 28, 18, 88, 41, 24, 16, 30, 76, 20]
		},
		{
			id: 'fv-04',
			reelId: 'MAG-061',
			surface: 'Parquet Creak · Haussmann Hall',
			micRig: 'Neumann KM84 Tight Cardioid',
			ips: '15 IPS',
			peakDb: '-6.2 dBFS',
			duration: '00:58:09',
			biasEq: 'CCIR 15 IPS',
			category: 'Interior',
			bars: [30, 44, 68, 52, 36, 48, 64, 40, 28, 58, 42, 34]
		},
		{
			id: 'fv-05',
			reelId: 'MAG-067',
			surface: 'Gravel Courtyard · Slow Pace',
			micRig: 'RCA 44BX Figure-8 Ribbon',
			ips: '15 IPS',
			peakDb: '-4.0 dBFS',
			duration: '02:05:19',
			biasEq: 'CCIR +3 dB',
			category: 'Footsteps',
			bars: [46, 58, 42, 76, 62, 48, 80, 56, 44, 70, 52, 40]
		},
		{
			id: 'fv-06',
			reelId: 'MAG-072',
			surface: 'Storm Drain Overflow · Night',
			micRig: 'DPA 4006 Omnidirectional Pair',
			ips: '30 IPS',
			peakDb: '-4.6 dBFS',
			duration: '04:12:00',
			biasEq: 'AES 30 IPS',
			category: 'Rain',
			bars: [60, 64, 78, 70, 66, 72, 76, 68, 62, 74, 66, 64]
		}
	];

	type CueFilter = 'All' | TapeCue['category'];
	const FILTERS: readonly CueFilter[] = ['All', 'Footsteps', 'Rain', 'Metal', 'Interior'];

	let activeFilter = $state<CueFilter>('All');
	let selectedId = $state<string>(CUES[0].id);
	let transportSpeed = $state<'15 IPS' | '30 IPS'>('15 IPS');

	const visibleCues = $derived(
		activeFilter === 'All' ? CUES : CUES.filter((c) => c.category === activeFilter)
	);

	const activeCue = $derived(CUES.find((c) => c.id === selectedId) ?? CUES[0]);
	const cueIndex = $derived(CUES.findIndex((c) => c.id === activeCue.id));
	const supplyPackR = $derived(22 + ((5 - Math.max(0, cueIndex)) * 2.4));
	const takeupPackR = $derived(20 + (Math.max(0, cueIndex) * 2.6));

	const stageAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.foley-fade', {
					y: 16,
					opacity: 0,
					duration: 0.65,
					stagger: 0.06,
					ease: 'power3.out'
				});

				gsap.to('.vu-bar-fill', {
					scaleY: 0.55,
					duration: 0.9,
					ease: 'sine.inOut',
					stagger: { each: 0.07, repeat: -1, yoyo: true }
				});

				gsap.to('.tape-reel', {
					rotate: 360,
					transformOrigin: '50% 50%',
					duration: 6.5,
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

<main class="foley-shell" {@attach stageAttachment}>
	<header class="stage-bar foley-fade">
		<div class="brand-lock">
			<span class="rec-lamp" aria-hidden="true"></span>
			<div>
				<p class="brand-title">FOLEYVAULT PARIS</p>
				<p class="brand-sub">STAGE B · 1/4" MAGNETIC TAPE ARCHIVE &amp; OPTICAL TRANSFER</p>
			</div>
		</div>
		<div class="bar-controls">
			<div class="speed-group" role="group" aria-label="Nagra tape transport speed">
				<button
					type="button"
					class="spd-btn"
					class:is-on={transportSpeed === '15 IPS'}
					onclick={() => {
						transportSpeed = '15 IPS';
					}}
				>
					15 IPS
				</button>
				<button
					type="button"
					class="spd-btn"
					class:is-on={transportSpeed === '30 IPS'}
					onclick={() => {
						transportSpeed = '30 IPS';
					}}
				>
					30 IPS
				</button>
			</div>
			<span class="deck-status">{activeCue.reelId} · {activeCue.peakDb}</span>
		</div>
	</header>

	<section class="studio-grid" aria-labelledby="foley-heading">
		<div class="editorial-pane foley-fade">
			<div>
				<p class="kicker">SOUNDSTAGE B · NAGRA IV-S MASTERING DESK</p>
				<h1 id="foley-heading" class="studio-title">
					Analog Texture,<br />
					<em>Cut to Magnetic Tape.</em>
				</h1>
				<p class="studio-copy">
					Location-matched foley pits, vintage ribbon microphones, and 1/4-inch ferric master
					reels recorded in Paris for archival cinema restoration and optical soundtrack transfers.
				</p>
			</div>

			<div class="filter-row" role="tablist" aria-label="Filter foley cues by category">
				{#each FILTERS as filter (filter)}
					<button
						type="button"
						role="tab"
						class="tag-btn"
						class:is-active={activeFilter === filter}
						aria-selected={activeFilter === filter}
						onclick={() => {
							activeFilter = filter;
						}}
					>
						{filter}
					</button>
				{/each}
			</div>
		</div>

		<aside class="vu-deck foley-fade" aria-label="Active magnetic tape cue meter and reels">
			<div class="deck-head">
				<span class="mono-id">{activeCue.reelId} · {activeCue.biasEq}</span>
				<span class="mono-ips">{transportSpeed} · {activeCue.duration}</span>
			</div>

			<div class="transport-visual">
				<svg class="reels-svg" viewBox="0 0 360 114" role="img" aria-label={`Quarter-inch magnetic tape transport reels at ${transportSpeed}`}>
					<line x1="88" y1="92" x2="272" y2="92" stroke="oklch(0.78 0.15 70)" stroke-width="2" stroke-opacity="0.72" />
					<circle cx="88" cy="54" r={supplyPackR} fill="oklch(0.78 0.15 70 / 0.14)" stroke="oklch(0.78 0.15 70 / 0.45)" stroke-width="1" />
					<circle cx="272" cy="54" r={takeupPackR} fill="oklch(0.78 0.15 70 / 0.14)" stroke="oklch(0.78 0.15 70 / 0.45)" stroke-width="1" />
					<g class="tape-reel">
						<circle cx="88" cy="54" r="38" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
						<circle cx="88" cy="54" r="14" fill="none" stroke="oklch(0.78 0.15 70)" stroke-width="2" />
						<line x1="88" y1="22" x2="88" y2="38" stroke="currentColor" stroke-width="2" />
						<line x1="60" y1="70" x2="74" y2="62" stroke="currentColor" stroke-width="2" />
						<line x1="116" y1="70" x2="102" y2="62" stroke="currentColor" stroke-width="2" />
					</g>
					<g class="tape-reel">
						<circle cx="272" cy="54" r="38" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
						<circle cx="272" cy="54" r="14" fill="none" stroke="oklch(0.78 0.15 70)" stroke-width="2" />
						<line x1="272" y1="22" x2="272" y2="38" stroke="currentColor" stroke-width="2" />
						<line x1="244" y1="70" x2="258" y2="62" stroke="currentColor" stroke-width="2" />
						<line x1="300" y1="70" x2="286" y2="62" stroke="currentColor" stroke-width="2" />
					</g>
					<rect x="150" y="72" width="60" height="26" fill="oklch(0.11 0.008 260)" stroke="oklch(0.78 0.15 70)" stroke-width="1.5" />
					<text x="180" y="88" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="8.5" fill="oklch(0.78 0.15 70)">{transportSpeed}</text>
					<text x="180" y="22" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="8.5" fill="currentColor" opacity="0.55">{activeCue.reelId} · {activeCue.biasEq}</text>
				</svg>
			</div>

			<h2 class="deck-title">{activeCue.surface}</h2>
			<p class="deck-mic">{activeCue.micRig}</p>

			<div class="vu-meter" aria-hidden="true">
				{#each activeCue.bars as level, idx (idx)}
					<div class="vu-col">
						<div class="vu-bar-fill" style:height={`${level}%`}></div>
					</div>
				{/each}
			</div>

			<div class="deck-foot">
				<span>PEAK MODULATION</span>
				<strong class="peak-val">{activeCue.peakDb}</strong>
			</div>
		</aside>
	</section>

	<section class="cue-section foley-fade" aria-labelledby="cue-list-heading">
		<div class="cue-head">
			<h2 id="cue-list-heading" class="section-label">MAGNETIC REEL ARCHIVE ({visibleCues.length} CUES)</h2>
			<span class="stage-spec">FLOOR NOISE −74 dBA · STAGE B RT60 0.34 s · SMPTE 24 FPS</span>
		</div>
		<div class="cue-stack">
			{#each visibleCues as cue (cue.id)}
				{const isSelected = $derived(cue.id === selectedId)}
				<button
					type="button"
					class="cue-card"
					class:is-selected={isSelected}
					aria-pressed={isSelected}
					onclick={() => {
						selectedId = cue.id;
						transportSpeed = cue.ips;
					}}
				>
					<div class="cc-top">
						<span class="cc-id">{cue.reelId}</span>
						<span class="cc-cat">{cue.category}</span>
					</div>
					<strong class="cc-name">{cue.surface}</strong>
					<span class="cc-meta">{cue.ips} · {cue.peakDb} · {cue.duration}</span>
				</button>
			{/each}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.11 0.008 260);
		color: oklch(0.95 0.01 84);
		font-family: 'Inter Variable', system-ui, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.foley-shell {
		--bg: oklch(0.11 0.008 260);
		--panel: oklch(0.155 0.009 260);
		--ink: oklch(0.95 0.01 84);
		--muted: oklch(0.74 0.012 84);
		--amber: oklch(0.78 0.15 70);
		--red: oklch(0.64 0.21 26);
		--border: oklch(0.95 0.01 84 / 0.18);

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
		gap: 1.25rem;
	}

	.stage-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--border);
	}

	.brand-lock {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.rec-lamp {
		width: 12px;
		height: 12px;
		border-radius: 999px;
		background: var(--red);
		box-shadow: 0 0 12px var(--red);
		flex-shrink: 0;
	}

	.brand-title {
		margin: 0;
		font-size: 0.92rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.brand-sub {
		margin: 0.15rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.bar-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem;
	}

	.speed-group {
		display: flex;
		border: 1px solid var(--border);
	}

	.spd-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 0.85rem;
		border: 0;
		background: transparent;
		color: var(--muted);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.spd-btn.is-on {
		background: var(--amber);
		color: oklch(0.11 0.008 260);
	}

	.deck-status {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.75rem;
		color: var(--amber);
		padding: 0.4rem 0.65rem;
		border: 1px solid oklch(0.78 0.15 70 / 0.45);
	}

	.studio-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		flex: 1;
	}

	.editorial-pane {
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

	.studio-title {
		margin: 0 0 0.85rem;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: clamp(2.4rem, 4.4vw, 4.1rem);
		font-weight: 500;
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	.studio-title em {
		color: var(--amber);
		font-style: italic;
	}

	.studio-copy {
		margin: 0;
		max-width: 54ch;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.filter-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tag-btn {
		min-height: 46px;
		min-width: 46px;
		padding: 0 0.95rem;
		box-sizing: border-box;
		border: 1px solid var(--border);
		background: var(--panel);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tag-btn.is-active {
		background: var(--amber);
		border-color: var(--amber);
		color: oklch(0.11 0.008 260);
		font-weight: 700;
	}

	.vu-deck {
		background: var(--panel);
		border: 1px solid var(--border);
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.deck-head {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--amber);
	}

	.transport-visual {
		border: 1px solid var(--border);
		background: oklch(0.12 0.008 260);
		padding: 0.5rem;
	}

	.reels-svg {
		width: 100%;
		height: 98px;
		display: block;
		color: var(--ink);
	}

	.deck-title {
		margin: 0;
		font-family: 'Fraunces Variable', Georgia, serif;
		font-size: 1.45rem;
		font-weight: 500;
	}

	.deck-mic {
		margin: -0.4rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
	}

	.vu-meter {
		height: 76px;
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: 0.35rem;
		align-items: end;
		padding: 0.65rem;
		background: oklch(0.11 0.008 260);
		border: 1px solid var(--border);
	}

	.vu-col {
		height: 100%;
		display: flex;
		align-items: flex-end;
	}

	.vu-bar-fill {
		width: 100%;
		background: linear-gradient(to top, oklch(0.78 0.15 70), oklch(0.64 0.21 26));
		transform-origin: bottom center;
	}

	.deck-foot {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		color: var(--muted);
		border-top: 1px solid var(--border);
		padding-top: 0.7rem;
	}

	.peak-val {
		color: var(--amber);
		font-size: 0.95rem;
	}

	.cue-section {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.cue-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		align-items: baseline;
	}

	.section-label {
		margin: 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.74rem;
		letter-spacing: 0.12em;
		color: var(--amber);
	}

	.stage-spec {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.cue-stack {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.65rem;
	}

	.cue-card {
		text-align: left;
		padding: 0.85rem 1rem;
		background: var(--panel);
		border: 1px solid var(--border);
		border-left: 3px solid transparent;
		color: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		cursor: pointer;
	}

	.cue-card.is-selected {
		border-color: oklch(0.78 0.15 70 / 0.55);
		border-left-color: var(--amber);
		background: oklch(0.18 0.012 260);
	}

	.cc-top {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
	}

	.cc-id {
		color: var(--amber);
		font-weight: 700;
	}

	.cc-cat {
		color: var(--muted);
	}

	.cc-name {
		font-size: 0.94rem;
		font-weight: 600;
	}

	.cc-meta {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	@media (min-width: 768px) {
		.cue-stack {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.foley-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.studio-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}

		.cue-stack {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
