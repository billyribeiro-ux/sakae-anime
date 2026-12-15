<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface NorenRoom {
		id: string;
		kanji: string;
		title: string;
		weave: string;
		dye: string;
		notes: string;
	}

	const ROOMS: NorenRoom[] = [
		{ id: 'nr-01', kanji: '藍', title: 'Aizome Dye House', weave: 'Hand-Loomed Hemp', dye: 'Fermented Sukumo Indigo', notes: 'Four split linen noren panels sweep vertically across the threshold as guests move between Kyoto textile rooms.' },
		{ id: 'nr-02', kanji: '墨', title: 'Sumi Drying Courtyard', weave: 'Unbleached Bast Fiber', dye: 'Pine Soot & Persimmon', notes: 'Natural kakishibu tannin stiffens the curtain panels so each reveal settles with architectural poise.' },
		{ id: 'nr-03', kanji: '茶', title: 'Cha-Shitsu Pavilion', weave: 'Raw Silk Gauze', dye: 'Roasted Chestnut Bark', notes: 'Quiet vertical curtain transitions pair with a tactile fullscreen index drawer for calm navigation.' }
	];

	let activeRoom = $state(0);
	let menuOpen = $state(false);
	let reducedMotion = $state(false);
	let rootEl: HTMLElement | null = null;

	const currentRoom = $derived(ROOMS[activeRoom] ?? ROOMS[0]);

	function transitionRoom(idx: number) {
		menuOpen = false;
		if (reducedMotion || !rootEl) {
			activeRoom = idx;
			return;
		}
		const panels = gsap.utils.toArray<HTMLElement>('[data-noren-panel]', rootEl);
		const tl = gsap.timeline();
		tl.to(panels, {
			scaleY: 1,
			duration: 0.42,
			stagger: 0.05,
			ease: 'power2.inOut',
			onComplete: () => {
				activeRoom = idx;
			}
		}).to(panels, {
			scaleY: 0.16,
			duration: 0.56,
			stagger: 0.05,
			ease: 'power3.out'
		});
	}

	const attachNoren: Attachment<HTMLElement> = (node) => {
		rootEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', onMotion);
				rootEl = null;
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			const panels = gsap.utils.toArray<HTMLElement>('[data-noren-panel]', node);
			gsap.fromTo(
				panels,
				{ scaleY: 0.42 },
				{ scaleY: 0.14, duration: 2.2, stagger: 0.08, ease: 'sine.inOut', yoyo: true, repeat: -1 }
			);
		}, node);

		return () => {
			mq.removeEventListener('change', onMotion);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			rootEl = null;
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="noren-root" {@attach attachNoren}>
	<header class="noren-bar">
		<div class="brand">
			<span class="seal" aria-hidden="true">暖</span>
			<div>
				<span class="brand-name">Noren Studio</span>
				<span class="brand-sub">INDIGO TEXTILE ARCHITECTURE · KYOTO</span>
			</div>
		</div>
		<button
			type="button"
			class={['menu-trigger', { open: menuOpen }]}
			onclick={() => (menuOpen = !menuOpen)}
			aria-expanded={menuOpen}
		>
			{menuOpen ? 'CLOSE INDEX' : 'OPEN MENU'}
		</button>
	</header>

	{#if menuOpen}
		<nav class="noren-drawer" aria-label="Studio room directory">
			<div class="drawer-inner">
				<span class="kicker">ROOM DIRECTORY · SPLIT NOREN CURTAIN</span>
				<div class="drawer-links">
					{#each ROOMS as rm, idx (rm.id)}
						<button type="button" class="drawer-item" onclick={() => transitionRoom(idx)}>
							<span class="di-kanji">{rm.kanji}</span>
							<span class="di-title">{rm.title}</span>
							<span class="di-dye">{rm.dye}</span>
						</button>
					{/each}
				</div>
			</div>
		</nav>
	{/if}

	<main class="noren-main">
		<div class="noren-grid">
			<div class="copy-col">
				<span class="kicker">THRESHOLD TEXTILES · SPLIT CURTAIN TRANSITION</span>
				<h1 class="noren-h1">
					Indigo<br />
					<em>Noren</em><br />
					Curtains.
				</h1>
				<p class="noren-lead">
					Four staggered linen noren panels descend and lift in quiet rhythm to transition between
					Kyoto dyeing studios, paired with an accessible fullscreen index overlay.
				</p>

				<div class="tabs" role="group" aria-label="Transition to textile room">
					{#each ROOMS as rm, idx (rm.id)}
						{const isCurrent = $derived(idx === activeRoom)}
						<button
							type="button"
							class={['tab-btn', { active: isCurrent }]}
							onclick={() => transitionRoom(idx)}
							aria-pressed={isCurrent}
						>
							<span>{rm.kanji}</span>
							<span>0{idx + 1}</span>
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>ROOM</dt><dd>{currentRoom.title}</dd></div>
					<div><dt>WEAVE</dt><dd>{currentRoom.weave}</dd></div>
					<div><dt>DYE</dt><dd>{currentRoom.dye}</dd></div>
					<div><dt>PANELS</dt><dd>4 Linen Drops</dd></div>
				</dl>
			</div>

			<div class="curtain-stage">
				<div class="room-plate">
					<span class="plate-kanji">{currentRoom.kanji}</span>
					<div class="plate-copy">
						<h2>{currentRoom.title}</h2>
						<p>{currentRoom.notes}</p>
					</div>
				</div>
				<div class="noren-panels" aria-hidden="true">
					{#each [0, 1, 2, 3] as p (p)}
						<span class="n-panel" data-noren-panel></span>
					{/each}
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.noren-root {
		--bg: oklch(93.8% 0.013 84);
		--panel: oklch(89.6% 0.016 80);
		--ink: oklch(18% 0.02 252);
		--ink-muted: oklch(43% 0.018 245);
		--indigo: oklch(30% 0.075 256);
		--rule: oklch(18% 0.02 252 / 0.16);
		--font-serif: 'Newsreader Variable', 'Newsreader', Georgia, serif;
		--font-sans: 'Inter Variable', 'Inter', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.noren-bar {
		position: sticky;
		top: 0;
		z-index: 40;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(93.8% 0.013 84 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.seal {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border: 1.5px solid var(--indigo);
		color: var(--indigo);
		font-family: var(--font-serif);
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.2rem;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.menu-trigger {
		min-height: 44px;
		padding: 0 1rem;
		background: var(--indigo);
		color: var(--bg);
		border: 1px solid var(--indigo);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.noren-drawer {
		position: fixed;
		inset: 60px 0 0 0;
		z-index: 35;
		background: oklch(24% 0.06 256 / 0.97);
		color: var(--bg);
		display: grid;
		place-items: center;
		padding: 1.5rem;
		transition: opacity 220ms ease;
	}

	@starting-style {
		.noren-drawer {
			opacity: 0;
		}
	}

	.drawer-inner {
		width: min(760px, 100%);
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.drawer-links {
		display: flex;
		flex-direction: column;
		border-top: 1px solid oklch(94% 0.01 84 / 0.2);
	}

	.drawer-item {
		min-height: 68px;
		padding: 1rem 0;
		background: transparent;
		border: 0;
		border-bottom: 1px solid oklch(94% 0.01 84 / 0.2);
		color: var(--bg);
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		cursor: pointer;
		text-align: left;
	}

	.di-kanji {
		font-family: var(--font-serif);
		font-size: 1.8rem;
	}

	.di-title {
		font-family: var(--font-serif);
		font-size: 1.6rem;
		flex: 1;
	}

	.di-dye {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		opacity: 0.78;
	}

	.noren-main {
		padding: 1.5rem 1rem 3rem;
	}

	.noren-grid {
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
		color: var(--indigo);
	}

	.noren-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 400;
		font-size: clamp(2.6rem, 6.2vw, 5rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.noren-h1 em {
		font-style: italic;
		color: var(--indigo);
	}

	.noren-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.tabs {
		display: flex;
		gap: 0.5rem;
	}

	.tab-btn {
		min-width: 72px;
		min-height: 44px;
		padding: 0 0.85rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		cursor: pointer;
	}

	.tab-btn.active {
		background: var(--indigo);
		border-color: var(--indigo);
		color: var(--bg);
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

	.curtain-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 3;
		min-height: 340px;
		border: 1px solid var(--rule);
		background: var(--panel);
		overflow: hidden;
	}

	.room-plate {
		position: absolute;
		inset: 0;
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		background: linear-gradient(150deg, var(--bg), var(--panel));
	}

	.plate-kanji {
		font-family: var(--font-serif);
		font-size: clamp(4.5rem, 11vw, 7.5rem);
		line-height: 1;
		color: var(--indigo);
		opacity: 0.22;
		align-self: flex-end;
	}

	.plate-copy h2 {
		margin: 0 0 0.4rem;
		font-family: var(--font-serif);
		font-size: 1.85rem;
		font-weight: 400;
	}

	.plate-copy p {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.55;
		max-width: 44ch;
	}

	.noren-panels {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 6px;
		pointer-events: none;
	}

	.n-panel {
		background: var(--indigo);
		transform-origin: top center;
		will-change: transform;
	}

	@media (min-width: 768px) {
		.noren-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.noren-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.noren-bar {
			padding: 0 2.5rem;
		}

		.noren-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.noren-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}

		.curtain-stage {
			min-height: 490px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.n-panel {
			transform: scaleY(0.12) !important;
		}
	}
</style>
