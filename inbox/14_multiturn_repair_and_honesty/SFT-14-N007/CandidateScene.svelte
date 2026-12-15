<script lang="ts">
	import '@fontsource-variable/jetbrains-mono';
	import '@fontsource-variable/space-grotesk';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface MigrationCheck {
		readonly id: string;
		readonly legacy: string;
		readonly modern: string;
		readonly category: 'CONFIG' | 'IMPORT' | 'CLI';
		readonly status: 'VERIFIED';
	}

	const MIGRATIONS: readonly MigrationCheck[] = [
		{
			id: 'mig-01',
			legacy: 'legacy standalone bundler config import',
			modern: 'import { defineConfig } from "vite-plus"',
			category: 'CONFIG',
			status: 'VERIFIED'
		},
		{
			id: 'mig-02',
			legacy: 'import { page } from "legacy-stores"',
			modern: 'import { page } from "$app/state"',
			category: 'IMPORT',
			status: 'VERIFIED'
		},
		{
			id: 'mig-03',
			legacy: 'import { orbit } from "legacy-lib/orbit"',
			modern: 'import { orbit } from "#lib/orbit"',
			category: 'IMPORT',
			status: 'VERIFIED'
		},
		{
			id: 'mig-04',
			legacy: 'test runner from legacy vitest package',
			modern: 'import { describe, it, expect } from "vite-plus/test"',
			category: 'CONFIG',
			status: 'VERIFIED'
		},
		{
			id: 'mig-05',
			legacy: 'legacy node package runner commands',
			modern: 'pnpm install && vp check && vp build',
			category: 'CLI',
			status: 'VERIFIED'
		}
	];

	type CategoryFilter = 'ALL' | 'CONFIG' | 'IMPORT' | 'CLI';
	const CATEGORIES: readonly CategoryFilter[] = ['ALL', 'CONFIG', 'IMPORT', 'CLI'];

	let activeCat = $state<CategoryFilter>('ALL');
	let telemetryStep = $state(1);

	const filtered = $derived(
		activeCat === 'ALL' ? MIGRATIONS : MIGRATIONS.filter((m) => m.category === activeCat)
	);

	const orbitProgress = $derived(((telemetryStep % 6) + 1) * 16);

	const attachHudSweep: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-radar-ring]', {
					rotation: 360,
					duration: 9.5,
					repeat: -1,
					ease: 'none',
					transformOrigin: '50% 50%'
				});
				gsap.to('[data-pulse-dot]', {
					opacity: 0.35,
					duration: 0.9,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut'
				});
			}, node);

			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-radar-ring], [data-pulse-dot]'), {
				clearProps: 'all'
			});
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section class="hud-console" aria-label="Apogee Avionics Vite+ migration telemetry" {@attach attachHudSweep}>
	<header class="hud-header">
		<div class="callsign">
			<span class="dot" data-pulse-dot aria-hidden="true"></span>
			<div>
				<span class="sub">VITE+ 1.10.0 · SVELTEKIT 3.5.2 · PNPM 12.18</span>
				<h1>Apogee Avionics</h1>
			</div>
		</div>

		<button
			type="button"
			class="step-btn"
			onclick={() => (telemetryStep += 1)}
		>
			Cycle Bus Check ({orbitProgress}%)
		</button>
	</header>

	<div class="hud-grid">
		<aside class="orbital-panel">
			<svg viewBox="0 0 220 220" class="radar-svg" aria-hidden="true">
				<circle cx="110" cy="110" r="88" fill="none" stroke="var(--grid)" stroke-width="1" />
				<circle cx="110" cy="110" r="56" fill="none" stroke="var(--grid)" stroke-width="1" />
				<line x1="110" y1="16" x2="110" y2="204" stroke="var(--grid)" stroke-width="1" />
				<line x1="16" y1="110" x2="204" y2="110" stroke="var(--grid)" stroke-width="1" />
				<g data-radar-ring>
					<circle
						cx="110"
						cy="110"
						r="72"
						fill="none"
						stroke="var(--cyan)"
						stroke-width="2"
						stroke-dasharray="34 18 8 18"
					/>
					<circle cx="110" cy="38" r="4.5" fill="var(--cyan)" />
				</g>
			</svg>

			<dl class="bus-stats">
				<div>
					<dt>CONFIG ENTRY</dt>
					<dd>vite.config.ts</dd>
				</div>
				<div>
					<dt>SUBPATH MAP</dt>
					<dd>#lib/*</dd>
				</div>
				<div>
					<dt>STATE API</dt>
					<dd>$app/state</dd>
				</div>
				<div>
					<dt>LOCKFILE</dt>
					<dd>pnpm-lock.yaml</dd>
				</div>
			</dl>
		</aside>

		<main class="ledger-panel">
			<div class="cat-tabs" role="group" aria-label="Migration categories">
				{#each CATEGORIES as cat (cat)}
					<button
						type="button"
						class={['cat-btn', { 'is-active': activeCat === cat }]}
						aria-pressed={activeCat === cat}
						onclick={() => (activeCat = cat)}
					>
						{cat}
					</button>
				{/each}
			</div>

			<div class="rule-list">
				{#each filtered as item (item.id)}
					<article class="rule-row">
						<div class="row-top">
							<span class="cat-tag">{item.category}</span>
							<span class="ok-tag">{item.status}</span>
						</div>
						<p class="legacy-line">REPLACED: {item.legacy}</p>
						<p class="modern-line">{item.modern}</p>
					</article>
				{/each}
			</div>
		</main>
	</div>
</section>

<style>
	.hud-console {
		--bg: oklch(0.11 0.018 248);
		--panel: oklch(0.155 0.022 248);
		--ink: oklch(0.93 0.015 210);
		--muted: oklch(0.68 0.03 220);
		--cyan: oklch(0.79 0.13 200);
		--grid: oklch(0.32 0.035 240);
		--ok: oklch(0.75 0.15 155);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.8vw, 2.25rem);
		background: linear-gradient(180deg, oklch(0.13 0.025 248), var(--bg));
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		display: grid;
		grid-template-rows: auto 1fr;
		gap: clamp(1rem, 2.4vw, 1.75rem);
	}

	.hud-console *,
	.hud-console *::before,
	.hud-console *::after {
		box-sizing: border-box;
	}

	.hud-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--grid);
	}

	.callsign {
		display: flex;
		align-items: center;
		gap: 0.85rem;
	}

	.dot {
		width: 11px;
		height: 11px;
		border-radius: 999px;
		background: var(--cyan);
		box-shadow: 0 0 12px var(--cyan);
		flex-shrink: 0;
	}

	.sub {
		display: block;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: var(--cyan);
	}

	h1 {
		margin: 0.2rem 0 0;
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		font-size: clamp(1.5rem, 3.2vw, 2.3rem);
		font-weight: 600;
		line-height: 1.05;
	}

	.step-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.65rem 1rem;
		border: 1px solid var(--cyan);
		border-radius: 4px;
		background: oklch(0.2 0.04 220);
		color: var(--ink);
		font-family: inherit;
		font-size: 0.78rem;
		cursor: pointer;
	}

	.hud-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
		align-content: start;
	}

	.orbital-panel,
	.ledger-panel {
		background: var(--panel);
		border: 1px solid var(--grid);
		border-radius: 6px;
		padding: clamp(1rem, 2.2vw, 1.5rem);
		min-width: 0;
	}

	.orbital-panel {
		display: grid;
		gap: 1rem;
		align-content: start;
	}

	.radar-svg {
		display: block;
		width: min(100%, 210px);
		margin-inline: auto;
	}

	.bus-stats {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--grid);
	}

	.bus-stats dt {
		font-size: 0.66rem;
		color: var(--muted);
	}

	.bus-stats dd {
		margin: 0.2rem 0 0;
		font-size: 0.84rem;
		color: var(--cyan);
		overflow-wrap: anywhere;
	}

	.ledger-panel {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.cat-tabs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.55rem;
	}

	.cat-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0.55rem 0.75rem;
		border: 1px solid var(--grid);
		border-radius: 4px;
		background: var(--bg);
		color: var(--ink);
		font-family: inherit;
		font-size: 0.76rem;
		cursor: pointer;
	}

	.cat-btn.is-active {
		border-color: var(--cyan);
		color: var(--cyan);
		background: oklch(0.2 0.04 220);
	}

	.rule-list {
		display: grid;
		gap: 0.7rem;
	}

	.rule-row {
		padding: 0.85rem 1rem;
		border: 1px solid var(--grid);
		border-left: 3px solid var(--cyan);
		background: var(--bg);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.row-top {
		display: flex;
		justify-content: space-between;
		font-size: 0.68rem;
	}

	.cat-tag {
		color: var(--muted);
	}

	.ok-tag {
		color: var(--ok);
	}

	.legacy-line {
		margin: 0;
		font-size: 0.76rem;
		color: var(--muted);
		overflow-wrap: anywhere;
	}

	.modern-line {
		margin: 0;
		font-size: 0.85rem;
		color: var(--ink);
		overflow-wrap: anywhere;
	}

	.step-btn:focus-visible,
	.cat-btn:focus-visible {
		outline: 2px solid var(--cyan);
		outline-offset: 2px;
	}

	@media (hover: hover) and (pointer: fine) {
		.step-btn:hover,
		.cat-btn:not(.is-active):hover {
			border-color: var(--cyan);
		}
	}

	@media (min-width: 768px) {
		.cat-tabs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.hud-grid {
			grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.45fr);
			align-items: start;
		}
	}
</style>
