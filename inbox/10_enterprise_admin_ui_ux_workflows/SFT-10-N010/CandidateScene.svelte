<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import { scaleLinear } from 'd3-scale';
	import { area, curveMonotoneX, line } from 'd3-shape';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type TokenTier = 'All' | 'Primitive' | 'Semantic' | 'Component' | 'Drift';

	interface ColorToken {
		id: string;
		name: string;
		oklchVal: string;
		apcaLc: string;
		tier: Exclude<TokenTier, 'All'>;
		swatch: string;
		p3Enabled: boolean;
		autoPublish: boolean;
		wcagStrict: boolean;
		notes: string;
	}

	const INITIAL_TOKENS: ColorToken[] = [
		{
			id: 'cg-t1',
			name: '--surface-action-primary',
			oklchVal: 'oklch(54% 0.22 272)',
			apcaLc: 'Lc 74.2',
			tier: 'Semantic',
			swatch: 'oklch(54% 0.22 272)',
			p3Enabled: true,
			autoPublish: true,
			wcagStrict: true,
			notes: 'Primary CTA violet-indigo; passes APCA Lc 74 against pearl white on both sRGB and Display-P3.'
		},
		{
			id: 'cg-t2',
			name: '--prism-cyan-500',
			oklchVal: 'oklch(68% 0.16 208)',
			apcaLc: 'Lc 63.8',
			tier: 'Primitive',
			swatch: 'oklch(68% 0.16 208)',
			p3Enabled: true,
			autoPublish: true,
			wcagStrict: false,
			notes: 'Core optical cyan ramp anchor; clamped cleanly for sRGB fallback via CSS gamut mapping.'
		},
		{
			id: 'cg-t3',
			name: '--badge-focus-magenta',
			oklchVal: 'oklch(60% 0.24 328)',
			apcaLc: 'Lc 58.1',
			tier: 'Component',
			swatch: 'oklch(60% 0.24 328)',
			p3Enabled: true,
			autoPublish: false,
			wcagStrict: true,
			notes: 'Used in keyboard focus rings and high-priority release pills across web & native iOS.'
		},
		{
			id: 'cg-t4',
			name: '--text-muted-legacy',
			oklchVal: 'oklch(62% 0.02 275)',
			apcaLc: 'Lc 48.5',
			tier: 'Drift',
			swatch: 'oklch(62% 0.02 275)',
			p3Enabled: false,
			autoPublish: false,
			wcagStrict: false,
			notes: 'Drifted below Lc 60 body-text threshold in dark-mode override; recommended lightness 50%.'
		}
	];

	const APCA_SERIES = [68, 71, 74, 72, 76, 79, 77, 81, 83, 80, 84, 86];
	const GAMUTS = [
		{ label: 'DISPLAY-P3 COVERAGE', pct: 94 },
		{ label: 'APCA >= LC 60', pct: 89 },
		{ label: 'NPM / CSS SYNC', pct: 97 }
	];
	const FILTERS: TokenTier[] = ['All', 'Primitive', 'Semantic', 'Component', 'Drift'];

	let tokens = $state<ColorToken[]>(INITIAL_TOKENS.map((t) => ({ ...t })));
	let activeFilter = $state<TokenTier>('All');
	let selectedId = $state<string>(INITIAL_TOKENS[0]?.id ?? 'cg-t1');
	let drawerOpen = $state(false);
	let paletteOpen = $state(false);
	let paletteQuery = $state('');
	let reducedMotion = $state(false);
	let syncMessage = $state('Token graph v4.18 · 1 contrast drift flagged');

	const visibleTokens = $derived.by(() =>
		activeFilter === 'All' ? tokens : tokens.filter((t) => t.tier === activeFilter)
	);

	const activeToken = $derived.by(
		() => tokens.find((t) => t.id === selectedId) ?? tokens[0] ?? INITIAL_TOKENS[0]
	);

	const apcaCurve = $derived.by(() => {
		const w = 320;
		const h = 88;
		const x = scaleLinear()
			.domain([0, APCA_SERIES.length - 1])
			.range([8, w - 8]);
		const y = scaleLinear().domain([60, 92]).range([h - 10, 10]);
		const l = line<number>()
			.x((_d, i) => x(i))
			.y((d) => y(d))
			.curve(curveMonotoneX);
		const a = area<number>()
			.x((_d, i) => x(i))
			.y0(h - 6)
			.y1((d) => y(d))
			.curve(curveMonotoneX);
		return {
			linePath: l(APCA_SERIES) ?? '',
			areaPath: a(APCA_SERIES) ?? ''
		};
	});

	const COMMANDS = [
		{ id: 'x1', label: 'Isolate contrast drift tokens', tag: 'DRIFT', run: () => setFilter('Drift') },
		{ id: 'x2', label: 'Show semantic brand tokens', tag: 'SEM', run: () => setFilter('Semantic') },
		{ id: 'x3', label: 'Show complete token registry', tag: 'ALL', run: () => setFilter('All') },
		{ id: 'x4', label: 'Auto-remediate contrast & publish', tag: 'FIX', run: () => fixSelected() }
	];

	const matchingCommands = $derived.by(() => {
		const q = paletteQuery.trim().toLowerCase();
		if (!q) return COMMANDS;
		return COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	});

	function setFilter(next: TokenTier) {
		const apply = () => {
			activeFilter = next;
		};
		if (
			typeof document !== 'undefined' &&
			typeof document.startViewTransition === 'function' &&
			!reducedMotion
		) {
			document.startViewTransition(apply);
		} else {
			apply();
		}
	}

	function fixSelected() {
		const target = activeToken;
		if (!target) return;
		tokens = tokens.map((t) =>
			t.id === target.id
				? { ...t, tier: 'Semantic', apcaLc: 'Lc 72.4', wcagStrict: true, autoPublish: true }
				: t
		);
		syncMessage = `Remediated ${target.name} · APCA Lc 72.4 published`;
	}

	function toggleTokenFlag(id: string, key: 'p3Enabled' | 'autoPublish' | 'wcagStrict') {
		tokens = tokens.map((t) => (t.id === id ? { ...t, [key]: !t[key] } : t));
		syncMessage = `Updated ${key} on ${id.toUpperCase()}`;
	}

	const mountChroma: Attachment<HTMLElement> = (node) => {
		reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				paletteOpen = !paletteOpen;
				paletteQuery = '';
			} else if (e.key === 'Escape') {
				paletteOpen = false;
				drawerOpen = false;
			}
		};
		window.addEventListener('keydown', onKeyDown);

		const ctx = gsap.context(() => {
			if (reducedMotion) return;

			gsap.to('.prism-dot', {
				opacity: 0.35,
				scale: 0.84,
				duration: 1.3,
				repeat: -1,
				yoyo: true,
				ease: 'sine.inOut'
			});

			gsap.to('.spec-sweep', {
				x: 294,
				duration: 3.6,
				repeat: -1,
				ease: 'none'
			});

			gsap.to('.gamut-fill', {
				scaleX: 0.89,
				transformOrigin: 'left center',
				duration: 1.5,
				stagger: { each: 0.3, repeat: -1, yoyo: true },
				ease: 'sine.inOut'
			});
		}, node);

		return () => {
			window.removeEventListener('keydown', onKeyDown);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="prism-shell" {@attach mountChroma}>
	<header class="topbar">
		<div class="brand">
			<span class="prism-mark" aria-hidden="true"></span>
			<span class="brand-name">ChromaGrid Ops</span>
			<span class="brand-sub">Design Token &amp; OKLCH Color System · v4.18</span>
		</div>
		<div class="top-right">
			<span class="p3-pill">
				<span class="prism-dot" aria-hidden="true"></span>
				<span>DISPLAY-P3 SYNC</span>
			</span>
			<button
				type="button"
				class="cmd-btn"
				onclick={() => {
					paletteOpen = true;
					paletteQuery = '';
				}}
			>
				<span>Tokens</span>
				<kbd>⌘K</kbd>
			</button>
		</div>
	</header>

	<main class="prism-main">
		<section class="hero-head">
			<div>
				<p class="eyebrow">DESIGN SYSTEM OPS · PERCEPTUAL OKLCH PIPELINE</p>
				<h1>Token Registry &amp; Contrast Governance</h1>
				<p class="lead">
					Audit perceptual APCA contrast scores, manage Display-P3 gamut clamping, and publish semantic color ramps across client apps.
				</p>
			</div>
			<div class="kpi-strip">
				<div class="kpi-tile">
					<span class="mono-k">APCA MEAN</span>
					<strong>Lc 76.4</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">P3 TOKENS</span>
					<strong>184 / 192</strong>
				</div>
				<div class="kpi-tile">
					<span class="mono-k">DRIFT ALERTS</span>
					<strong>{tokens.filter((t) => t.tier === 'Drift').length}</strong>
				</div>
			</div>
		</section>

		<div class="workspace-grid">
			<section class="prism-card" aria-label="Color Token Registry">
				<div class="card-bar">
					<div class="filters" role="tablist" aria-label="Token tier filter">
						{#each FILTERS as f (f)}
							<button
								type="button"
								role="tab"
								aria-selected={activeFilter === f}
								class={['filter-btn', { active: activeFilter === f }]}
								onclick={() => setFilter(f)}
							>
								{f}
							</button>
						{/each}
					</div>
					<span class="mono-note">{syncMessage}</span>
				</div>

				<div class="token-list">
					{#each visibleTokens as tk (tk.id)}
						<button
							type="button"
							class={['token-row', { selected: activeToken?.id === tk.id }]}
							onclick={() => {
								selectedId = tk.id;
								drawerOpen = true;
							}}
						>
							<div class="token-left">
								<span class="swatch-chip" style:background={tk.swatch} aria-hidden="true"></span>
								<div>
									<strong class="token-name">{tk.name}</strong>
									<span class="mono-sub">{tk.oklchVal} · {tk.apcaLc}</span>
								</div>
							</div>
							<span class={['tier-pill', { drift: tk.tier === 'Drift' }]}>{tk.tier}</span>
						</button>
					{/each}
				</div>
			</section>

			<aside class="side-stack" aria-label="Chromatic Telemetry">
				<div class="prism-card pad">
					<div class="panel-top">
						<span class="mono-k">APCA COMPLIANCE SCORE (LC)</span>
						<span class="mono-accent">OKLCH</span>
					</div>
					<svg class="apca-svg" viewBox="0 0 320 88" role="img" aria-label="APCA compliance curve">
						<defs>
							<linearGradient id="cg-prism-stroke" x1="0" y1="0" x2="1" y2="0">
								<stop offset="0%" stop-color="oklch(62% 0.19 215)" />
								<stop offset="50%" stop-color="oklch(56% 0.22 275)" />
								<stop offset="100%" stop-color="oklch(60% 0.23 328)" />
							</linearGradient>
							<linearGradient id="cg-prism-area" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stop-color="oklch(60% 0.2 280 / 0.22)" />
								<stop offset="100%" stop-color="oklch(60% 0.2 280 / 0.01)" />
							</linearGradient>
						</defs>
						<path d={apcaCurve.areaPath} fill="url(#cg-prism-area)" />
						<path d={apcaCurve.linePath} fill="none" stroke="url(#cg-prism-stroke)" stroke-width="2.4" />
						<line
							class="spec-sweep"
							x1="12"
							y1="6"
							x2="12"
							y2="82"
							stroke="oklch(56% 0.22 275 / 0.65)"
							stroke-width="1.5"
						/>
					</svg>
				</div>

				<div class="prism-card pad">
					<div class="panel-top">
						<span class="mono-k">PIPELINE HEALTH</span>
						<span class="mono-accent">3 TARGETS</span>
					</div>
					<div class="gamut-list">
						{#each GAMUTS as g (g.label)}
							<div>
								<div class="gamut-top">
									<span class="mono-k">{g.label}</span>
									<span class="mono-accent">{g.pct}%</span>
								</div>
								<div class="gamut-track">
									<div class="gamut-fill" style:width={`${g.pct}%`}></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				{#if activeToken}
					<div class="prism-card pad">
						<div class="panel-top">
							<span class="mono-k">SELECTED TOKEN</span>
							<span class="mono-accent">{activeToken.apcaLc}</span>
						</div>
						<p class="tok-title">{activeToken.name}</p>
						<p class="tok-notes">{activeToken.notes}</p>
						<div class="btn-row">
							<button type="button" class="prism-btn" onclick={() => (drawerOpen = true)}>
								Publish Drawer
							</button>
							<button type="button" class="ghost-btn" onclick={fixSelected}>
								Auto-Fix
							</button>
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</main>

	{#if drawerOpen && activeToken}
		<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		<div class="drawer" role="dialog" aria-modal="true" aria-label="Token Inspector">
			<div class="drawer-head">
				<div>
					<span class="mono-accent">{activeToken.oklchVal}</span>
					<h2>{activeToken.name}</h2>
				</div>
				<button type="button" class="ghost-btn" aria-label="Close drawer" onclick={() => (drawerOpen = false)}>
					✕
				</button>
			</div>
			<p class="tok-notes">{activeToken.notes}</p>
			<div class="switches">
				<button
					type="button"
					role="switch"
					aria-checked={activeToken.p3Enabled}
					class={['sw-row', { on: activeToken.p3Enabled }]}
					onclick={() => toggleTokenFlag(activeToken.id, 'p3Enabled')}
				>
					<span>Emit Display-P3 Gamut Value</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeToken.autoPublish}
					class={['sw-row', { on: activeToken.autoPublish }]}
					onclick={() => toggleTokenFlag(activeToken.id, 'autoPublish')}
				>
					<span>Auto-Publish to CSS &amp; iOS</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
				<button
					type="button"
					role="switch"
					aria-checked={activeToken.wcagStrict}
					class={['sw-row', { on: activeToken.wcagStrict }]}
					onclick={() => toggleTokenFlag(activeToken.id, 'wcagStrict')}
				>
					<span>Enforce APCA Lc >= 60 Gate</span>
					<span class="pill"><span class="knob"></span></span>
				</button>
			</div>
		</div>
	{/if}

	{#if paletteOpen}
		<div class="scrim" role="presentation" onclick={() => (paletteOpen = false)}></div>
		<div class="palette" role="dialog" aria-modal="true" aria-label="Token Command Palette">
			<input
				type="text"
				class="palette-input"
				placeholder="Search token commands..."
				bind:value={paletteQuery}
			/>
			<div>
				{#each matchingCommands as cmd (cmd.id)}
					<button
						type="button"
						class="palette-item"
						onclick={() => {
							cmd.run();
							paletteOpen = false;
						}}
					>
						<span>{cmd.label}</span>
						<span class="mono-accent">{cmd.tag}</span>
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	.prism-shell {
		--bg: oklch(97% 0.008 280);
		--card: oklch(99.5% 0.004 280);
		--tint: oklch(94.5% 0.015 275);
		--border: oklch(86% 0.02 275);
		--ink: oklch(16% 0.02 270);
		--muted: oklch(46% 0.02 270);
		--violet: oklch(54% 0.22 275);
		--magenta: oklch(58% 0.23 328);
		--cyan: oklch(62% 0.17 210);
		min-height: 100dvh;
		overflow-x: clip;
		background:
			radial-gradient(circle at 12% 0%, oklch(88% 0.08 210 / 0.35), transparent 38%),
			radial-gradient(circle at 88% 8%, oklch(88% 0.08 320 / 0.3), transparent 40%),
			var(--bg);
		color: var(--ink);
		font-family: 'Inter Variable', system-ui, sans-serif;
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		contain: layout;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		background: oklch(98.5% 0.006 280 / 0.9);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.prism-mark {
		width: 28px;
		height: 28px;
		border-radius: 8px;
		background: linear-gradient(135deg, var(--cyan), var(--violet), var(--magenta));
		flex-shrink: 0;
	}

	.brand-name {
		font-family: 'Bricolage Grotesque Variable', sans-serif;
		font-weight: 700;
		font-size: 1.12rem;
		white-space: nowrap;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
		border-left: 1px solid var(--border);
		padding-left: 10px;
		white-space: nowrap;
	}

	.top-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.p3-pill {
		display: none;
		align-items: center;
		gap: 7px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--violet);
		padding: 0 10px;
		height: 32px;
		border-radius: 999px;
		border: 1px solid oklch(54% 0.22 275 / 0.35);
		background: var(--card);
	}

	.prism-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--cyan), var(--magenta));
	}

	.cmd-btn {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--ink);
		font: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}

	.cmd-btn kbd {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--violet);
	}

	.prism-main {
		max-width: 1380px;
		margin: 0 auto;
		padding: 20px 16px 40px;
	}

	.hero-head {
		contain: layout;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
		margin-bottom: 20px;
	}

	.eyebrow {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		color: var(--violet);
	}

	h1 {
		margin: 0 0 8px;
		font-family: 'Bricolage Grotesque Variable', sans-serif;
		font-size: clamp(1.8rem, 3.3vw, 2.6rem);
		line-height: 1.08;
		min-height: 2.3em;
	}

	.lead {
		margin: 0;
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.5;
		max-width: 60ch;
		min-height: 3.2em;
	}

	.kpi-strip {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 10px;
	}

	.kpi-tile {
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.kpi-tile strong {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.98rem;
	}

	.mono-k {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		color: var(--muted);
	}

	.mono-accent {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--violet);
	}

	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		align-items: start;
	}

	.prism-card {
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 14px;
		min-width: 0;
	}

	.pad {
		padding: 14px;
	}

	.card-bar {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: space-between;
		gap: 10px;
		padding: 12px 14px;
		border-bottom: 1px solid var(--border);
		contain: layout;
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.filter-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 12px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--muted);
		font: inherit;
		font-size: 0.8rem;
		cursor: pointer;
	}

	.filter-btn.active {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--card);
	}

	.mono-note {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
	}

	.token-row {
		width: 100%;
		min-height: 74px;
		text-align: left;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.token-row:last-child {
		border-bottom: 0;
	}

	.token-row.selected {
		background: var(--tint);
	}

	.token-left {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.swatch-chip {
		width: 28px;
		height: 28px;
		border-radius: 8px;
		border: 1px solid oklch(16% 0.02 270 / 0.18);
		flex-shrink: 0;
	}

	.token-name {
		display: block;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.84rem;
	}

	.mono-sub {
		display: block;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--muted);
		margin-top: 2px;
	}

	.tier-pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
	}

	.tier-pill.drift {
		border-color: var(--magenta);
		color: var(--magenta);
	}

	.side-stack {
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
	}

	.panel-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10px;
	}

	.apca-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.gamut-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.gamut-top {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.gamut-track {
		height: 7px;
		border-radius: 999px;
		background: var(--tint);
		overflow: hidden;
	}

	.gamut-fill {
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), var(--violet), var(--magenta));
	}

	.tok-title {
		margin: 0 0 6px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.9rem;
		font-weight: 600;
	}

	.tok-notes {
		margin: 0 0 12px;
		color: var(--muted);
		font-size: 0.84rem;
		line-height: 1.5;
	}

	.btn-row {
		display: flex;
		gap: 8px;
	}

	.prism-btn,
	.ghost-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 14px;
		border-radius: 10px;
		font: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}

	.prism-btn {
		border: 1px solid var(--violet);
		background: linear-gradient(135deg, var(--violet), var(--magenta));
		color: var(--card);
	}

	.ghost-btn {
		border: 1px solid var(--border);
		background: var(--bg);
		color: var(--ink);
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: oklch(16% 0.02 270 / 0.4);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		z-index: 50;
		width: min(420px, 100vw);
		background: var(--card);
		border-left: 1px solid var(--border);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
	}

	@starting-style {
		.drawer {
			opacity: 0;
			transform: translateX(24px);
		}
	}

	.drawer-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 10px;
	}

	.drawer-head h2 {
		margin: 4px 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 1rem;
	}

	.switches {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.sw-row {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 12px;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--bg);
		color: var(--ink);
		font: inherit;
		font-size: 0.85rem;
		cursor: pointer;
	}

	.pill {
		width: 40px;
		height: 22px;
		border-radius: 999px;
		background: var(--border);
		padding: 2px;
		display: inline-flex;
		align-items: center;
	}

	.sw-row.on .pill {
		background: var(--violet);
	}

	.knob {
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--card);
		transition: transform 0.2s ease;
	}

	.sw-row.on .knob {
		transform: translateX(18px);
	}

	.palette {
		position: fixed;
		top: 84px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 50;
		width: min(500px, calc(100vw - 32px));
		background: var(--card);
		border: 1px solid var(--violet);
		border-radius: 14px;
		overflow: hidden;
		transition: opacity 0.18s ease, transform 0.22s ease;
	}

	@starting-style {
		.palette {
			opacity: 0;
			transform: translate(-50%, -10px);
		}
	}

	.palette-input {
		width: 100%;
		min-height: 48px;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: var(--bg);
		color: var(--ink);
		font: inherit;
	}

	.palette-item {
		min-height: 48px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 14px;
		border: 0;
		border-bottom: 1px solid var(--border);
		background: transparent;
		color: var(--ink);
		font: inherit;
		font-size: 0.86rem;
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.token-row:hover,
		.palette-item:hover {
			background: var(--tint);
		}
	}

	@media (min-width: 768px) {
		.brand-sub,
		.p3-pill {
			display: inline-flex;
		}
		.prism-main {
			padding: 24px 24px 48px;
		}
		.hero-head {
			grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
			align-items: end;
		}
	}

	@media (min-width: 1024px) {
		.workspace-grid {
			grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.9fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.drawer,
		.palette,
		.knob {
			transition: none;
		}
	}
</style>
