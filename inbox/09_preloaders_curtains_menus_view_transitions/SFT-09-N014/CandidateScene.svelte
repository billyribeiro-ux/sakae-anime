<script lang="ts">
	import '@fontsource-variable/unbounded';
	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface NavSlat {
		id: string;
		idx: string;
		label: string;
		tag: string;
		summary: string;
	}

	const SLATS: NavSlat[] = [
		{ id: 'kb-01', idx: '01', label: 'MONOLITH PRESS', tag: 'PUBLICATIONS', summary: 'Heavy industrial letterpress editions bound in exposed steel wire.' },
		{ id: 'kb-02', idx: '02', label: 'TYPE FOUNDRY', tag: 'SPECIMENS', summary: 'Wide brutalist display grotesques calibrated for architectural signage.' },
		{ id: 'kb-03', idx: '03', label: 'ARCHIVE 1984', tag: 'EXHIBITIONS', summary: 'Four decades of Ruhr Valley industrial poster typography and press proofs.' },
		{ id: 'kb-04', idx: '04', label: 'COMMISSION', tag: 'INQUIRIES', summary: 'Bespoke editorial identity systems for cultural institutions and factories.' }
	];

	let activeSlat = $state(0);
	let drawerOpen = $state(false);
	let reducedMotion = $state(false);
	let barShift = $state(0);

	const currentSlat = $derived(SLATS[activeSlat] ?? SLATS[0]);

	const attachSlatRig: Attachment<HTMLElement> = (node) => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', onMotion);
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const p = { v: 0 };
		const ctx = gsap.context(() => {
			gsap.to(p, {
				v: 100,
				duration: 2.4,
				ease: 'sine.inOut',
				yoyo: true,
				repeat: -1,
				onUpdate: () => {
					barShift = Math.round(p.v);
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

<div class="kraft-root" {@attach attachSlatRig}>
	<header class="kraft-bar">
		<div class="brand">
			<span class="k-badge" aria-hidden="true">KB</span>
			<span class="brand-name">KRAFTBAU PRESS</span>
			<span class="brand-sub">INDUSTRIAL EDITORIAL · ESSEN</span>
		</div>
		<button type="button" class="menu-cta" onclick={() => (drawerOpen = !drawerOpen)} aria-expanded={drawerOpen}>
			{drawerOpen ? 'CLOSE SLATS' : 'OPEN SLAT MENU'}
		</button>
	</header>

	{#if drawerOpen}
		<nav class="slat-drawer" aria-label="Kraftbau Press navigation">
			{#each SLATS as slat, idx (slat.id)}
				<button
					type="button"
					class={['drawer-slat', { active: idx === activeSlat }]}
					style:--delay="{idx * 45}ms"
					onclick={() => {
						activeSlat = idx;
						drawerOpen = false;
					}}
				>
					<span class="ds-idx">{slat.idx}</span>
					<strong>{slat.label}</strong>
					<span class="ds-tag">{slat.tag}</span>
				</button>
			{/each}
		</nav>
	{/if}

	<main class="kraft-main">
		<div class="kraft-grid">
			<div class="copy-col">
				<span class="kicker">BRUTALIST NAVIGATION · @STARTING-STYLE SLAT DRAWER</span>
				<h1 class="kraft-h1">
					STEEL<br />
					SLAT<br />
					<span class="blue-txt">DRAWER.</span>
				</h1>
				<p class="kraft-lead">
					Four staggered steel navigation slats sweep in via native CSS @starting-style transitions—
					delivering instantaneous brutalist routing without heavy layout thrash.
				</p>

				<div class="actions">
					<button type="button" class="kraft-btn" onclick={() => (drawerOpen = true)}>
						DEPLOY SLAT OVERLAY
					</button>
				</div>
			</div>

			<div class="slat-preview">
				{#each SLATS as slat, idx (slat.id)}
					{const isCurrent = $derived(idx === activeSlat)}
					<button
						type="button"
						class={['preview-slat', { active: isCurrent }]}
						onclick={() => (activeSlat = idx)}
						aria-pressed={isCurrent}
					>
						<div class="ps-head">
							<span>{slat.idx} · {slat.tag}</span>
							<span>{isCurrent ? 'ACTIVE' : 'SELECT'}</span>
						</div>
						<strong>{slat.label}</strong>
						<p>{slat.summary}</p>
					</button>
				{/each}
				<div class="scan-bar" aria-hidden="true">
					<span style:width="{barShift}%"></span>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.kraft-root {
		--bg: oklch(14.5% 0.01 255);
		--panel: oklch(19.5% 0.012 255);
		--ink: oklch(94% 0.008 90);
		--ink-muted: oklch(72% 0.01 250);
		--blue: oklch(62% 0.2 255);
		--rule: oklch(94% 0.008 90 / 0.2);
		--font-display: 'Unbounded Variable', 'Unbounded', system-ui, sans-serif;
		--font-sans: 'Archivo Variable', 'Archivo', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.kraft-bar {
		position: sticky;
		top: 0;
		z-index: 40;
		height: 58px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(14.5% 0.01 255 / 0.94);
		border-bottom: 2px solid var(--ink);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.k-badge {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		background: var(--blue);
		font-family: var(--font-display);
		font-size: 0.72rem;
		font-weight: 800;
	}

	.brand-name {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.88rem;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--ink-muted);
	}

	.menu-cta {
		min-height: 44px;
		padding: 0 0.95rem;
		background: var(--blue);
		color: var(--ink);
		border: 1px solid var(--blue);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		cursor: pointer;
	}

	.slat-drawer {
		position: fixed;
		inset: 58px 0 0 0;
		z-index: 36;
		background: oklch(11% 0.01 255 / 0.96);
		display: grid;
		grid-template-rows: repeat(4, 1fr);
		gap: 2px;
		padding: 1rem;
	}

	.drawer-slat {
		padding: 1.25rem;
		background: var(--panel);
		border: 2px solid var(--rule);
		color: var(--ink);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		cursor: pointer;
		text-align: left;
		transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0ms), opacity 240ms ease var(--delay, 0ms);
	}

	@starting-style {
		.drawer-slat {
			transform: translateX(-48px);
			opacity: 0;
		}
	}

	.drawer-slat.active {
		border-color: var(--blue);
	}

	.ds-idx,
	.ds-tag {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--blue);
	}

	.drawer-slat strong {
		font-family: var(--font-display);
		font-size: clamp(1.2rem, 3vw, 2.2rem);
		flex: 1;
	}

	.kraft-main {
		padding: 1.5rem 1rem 3rem;
	}

	.kraft-grid {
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
		color: var(--blue);
		font-weight: 700;
	}

	.kraft-h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(2.4rem, 7vw, 4.9rem);
		line-height: 0.94;
		letter-spacing: -0.04em;
		min-height: 2.85em;
	}

	.blue-txt {
		color: var(--blue);
	}

	.kraft-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.kraft-btn {
		min-height: 44px;
		padding: 0.65rem 1.15rem;
		background: var(--ink);
		color: var(--bg);
		border: 2px solid var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.slat-preview {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.preview-slat {
		padding: 1rem 1.15rem;
		background: var(--panel);
		border: 2px solid var(--rule);
		color: var(--ink);
		text-align: left;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		cursor: pointer;
	}

	.preview-slat.active {
		border-color: var(--blue);
	}

	.ps-head {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--blue);
	}

	.preview-slat strong {
		font-family: var(--font-display);
		font-size: 1.05rem;
	}

	.preview-slat p {
		margin: 0;
		font-size: 0.84rem;
		color: var(--ink-muted);
	}

	.scan-bar {
		height: 4px;
		background: var(--panel);
		border: 1px solid var(--rule);
	}

	.scan-bar span {
		display: block;
		height: 100%;
		background: var(--blue);
	}

	@media (min-width: 768px) {
		.kraft-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: inline;
		}

		.kraft-main {
			padding: 2rem 1.75rem 3.5rem;
		}
	}

	@media (min-width: 1200px) {
		.kraft-bar {
			padding: 0 2.5rem;
		}

		.kraft-main {
			min-height: calc(100dvh - 58px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.kraft-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}
	}
</style>
