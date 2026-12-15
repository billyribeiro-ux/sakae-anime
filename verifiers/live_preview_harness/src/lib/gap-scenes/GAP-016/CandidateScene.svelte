<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { CustomEase } from 'gsap/CustomEase';
	import { SplitText } from 'gsap/SplitText';

	type CadenceId = 'platen' | 'folio' | 'cut';

	interface Essay {
		id: string;
		roman: string;
		section: string;
		year: string;
		headline: string;
		excerpt: string;
		author: string;
		folio: string;
	}

	const ESSAYS: readonly Essay[] = [
		{
			id: 'mass',
			roman: 'I',
			section: 'ON MASS & GRAVITY',
			year: '1962',
			headline: 'ARCHITECTURE BEGINS WHERE STONE MEETS SILENCE',
			excerpt:
				'Weight is not an obstacle to overcome but the first instrument of proportion. Every lintel declares its span through the quiet certainty of compression.',
			author: 'H. LINDENBERG',
			folio: 'PP. 014 — 038'
		},
		{
			id: 'light',
			roman: 'II',
			section: 'ON OBLIQUE LIGHT',
			year: '1965',
			headline: 'SHADOW CARVES THE ROOM BEFORE THE WALL DOES',
			excerpt:
				'A deep reveal turns midday glare into a slow sundial across raw plaster. Daylight enters not as brightness, but as measured architectural time.',
			author: 'E. KRAUS',
			folio: 'PP. 042 — 071'
		},
		{
			id: 'silence',
			roman: 'III',
			section: 'ON SPATIAL RHYTHM',
			year: '1968',
			headline: 'PROPORTION IS MUSIC HELD STILL IN TIMBER',
			excerpt:
				'Between two columns lies a pause as deliberate as a rest in a chamber score. Restraint allows every material joint to speak without ornament.',
			author: 'M. WEBER',
			folio: 'PP. 078 — 104'
		}
	];

	const CADENCES: readonly { id: CadenceId; label: string; curve: string }[] = [
		{ id: 'platen', label: 'PLATEN', curve: 'M0,0 C0.12,0.88 0.2,1 1,1' },
		{ id: 'folio', label: 'FOLIO', curve: 'M0,0 C0.22,0.68 0.32,1 1,1' },
		{ id: 'cut', label: 'GUILLOTINE', curve: 'M0,0 C0.06,0.96 0.14,1 1,1' }
	];

	let activeIndex = $state(0);
	let cadenceId = $state<CadenceId>('platen');
	let progress = $state(0);
	let isPlaying = $state(true);
	let reducedMotion = $state(false);

	const activeEssay = $derived(ESSAYS[activeIndex] ?? ESSAYS[0]);

	interface PressHandle {
		playEssay: (idx: number, cadence: CadenceId) => void;
		scrub: (v: number) => void;
		toggle: () => void;
	}

	let press: PressHandle | null = null;

	const attachSpread: Attachment<HTMLElement> = (rootEl) => {
		gsap.registerPlugin(SplitText, CustomEase);
		gsap.ticker.wake();

		for (const c of CADENCES) {
			CustomEase.create(c.id, c.curve);
		}

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const headEl = rootEl.querySelector<HTMLElement>('[data-essay-head]');
		const bodyEl = rootEl.querySelector<HTMLElement>('[data-essay-body]');
		const ruleEl = rootEl.querySelector<HTMLElement>('[data-essay-rule]');

		let headSplit: SplitText | null = null;
		let bodySplit: SplitText | null = null;
		let tl: gsap.core.Timeline | null = null;

		const ctx = gsap.context(() => {
			const renderEssay = (idx: number, cadence: CadenceId) => {
				const item = ESSAYS[idx] ?? ESSAYS[0];
				if (tl) {
					tl.kill();
					tl = null;
				}
				if (headSplit) {
					headSplit.revert();
					headSplit = null;
				}
				if (bodySplit) {
					bodySplit.revert();
					bodySplit = null;
				}

				if (headEl) headEl.textContent = item.headline;
				if (bodyEl) bodyEl.textContent = item.excerpt;

				if (reducedMotion) {
					if (ruleEl) gsap.set(ruleEl, { scaleX: 1 });
					progress = 1;
					isPlaying = false;
					return;
				}

				if (headEl) {
					headSplit = SplitText.create(headEl, {
						type: 'lines,words,chars',
						mask: 'lines'
					});
				}
				if (bodyEl) {
					bodySplit = SplitText.create(bodyEl, {
						type: 'lines',
						mask: 'lines'
					});
				}

				tl = gsap.timeline({
					defaults: { ease: cadence },
					onUpdate: () => {
						if (tl) progress = tl.progress();
					},
					onComplete: () => {
						isPlaying = false;
					}
				});

				isPlaying = true;
				progress = 0;

				if (ruleEl) {
					tl.fromTo(ruleEl, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.65 }, 0);
				}
				if (headSplit && headSplit.chars.length > 0) {
					tl.from(
						headSplit.chars,
						{
							yPercent: 115,
							opacity: 0,
							duration: 0.68,
							stagger: 0.012
						},
						0.05
					);
				}
				if (bodySplit && bodySplit.lines.length > 0) {
					tl.from(
						bodySplit.lines,
						{
							yPercent: 110,
							opacity: 0,
							duration: 0.62,
							stagger: 0.08
						},
						0.25
					);
				}
			};

			press = {
				playEssay: (idx, cadence) => renderEssay(idx, cadence),
				scrub: (v) => {
					if (!tl || reducedMotion) return;
					tl.pause();
					tl.progress(v);
					progress = v;
					isPlaying = false;
				},
				toggle: () => {
					if (!tl || reducedMotion) return;
					if (tl.isActive()) {
						tl.pause();
						isPlaying = false;
					} else {
						if (tl.progress() >= 0.995) tl.restart();
						else tl.play();
						isPlaying = true;
					}
				}
			};

			renderEssay(activeIndex, cadenceId);
		}, rootEl);

		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			press?.playEssay(activeIndex, cadenceId);
		};
		mq.addEventListener('change', onMotion);

		return () => {
			mq.removeEventListener('change', onMotion);
			press = null;
			if (tl) tl.kill();
			if (headSplit) headSplit.revert();
			if (bodySplit) bodySplit.revert();
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};

	function chooseEssay(idx: number) {
		activeIndex = idx;
		press?.playEssay(idx, cadenceId);
	}

	function chooseCadence(id: CadenceId) {
		cadenceId = id;
		press?.playEssay(activeIndex, id);
	}

	function handleScrub(ev: Event) {
		const val = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(val)) press?.scrub(val);
	}
</script>

<main class="press-sheet" {@attach attachSpread}>
	<header class="folio-header">
		<div class="imprint">
			<span class="crimson-mark" aria-hidden="true"></span>
			<span class="imprint-name">VERLAG STERNBERG</span>
			<span class="imprint-city mono">WIEN · ARCHITECTURAL MONOGRAPHS</span>
		</div>

		<div class="essay-nav" role="tablist" aria-label="Manifesto chapters">
			{#each ESSAYS as item, idx (item.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeIndex === idx}
					class={['essay-tab mono', { 'is-active': activeIndex === idx }]}
					onclick={() => chooseEssay(idx)}
				>
					<span class="roman">{item.roman}</span>
					<span>{item.year}</span>
				</button>
			{/each}
		</div>
	</header>

	<article class="spread-grid">
		<div class="meta-column mono">
			<p class="section-tag">{activeEssay.section}</p>
			<div class="meta-block">
				<span class="m-k">ESSAYIST</span>
				<span class="m-v">{activeEssay.author}</span>
			</div>
			<div class="meta-block">
				<span class="m-k">FOLIO</span>
				<span class="m-v">{activeEssay.folio}</span>
			</div>
			<div class="meta-block">
				<span class="m-k">IMPRINT</span>
				<span class="m-v crimson">WIEN · {activeEssay.year}</span>
			</div>
		</div>

		<div class="type-column">
			<h1 class="manifesto-head" data-essay-head>{activeEssay.headline}</h1>
			<div class="crimson-rule" data-essay-rule aria-hidden="true"></div>
			<p class="manifesto-body" data-essay-body>{activeEssay.excerpt}</p>
		</div>
	</article>

	<footer class="press-footer" aria-label="Typesetting Controls">
		<div class="cadence-group">
			<span class="foot-lbl mono">IMPRESSION</span>
			<div class="cadence-row">
				{#each CADENCES as c (c.id)}
					<button
						type="button"
						class={['foot-btn mono', { 'is-active': cadenceId === c.id }]}
						onclick={() => chooseCadence(c.id)}
					>
						{c.label}
					</button>
				{/each}
			</div>
		</div>

		<label class="scrub-box mono">
			<span>PROOF {Math.round(progress * 100)}%</span>
			<input
				type="range"
				min="0"
				max="1"
				step="0.005"
				value={progress}
				oninput={handleScrub}
				class="rag-slider"
				aria-label="Scrub essay reveal"
			/>
		</label>

		<div class="action-pair">
			<button type="button" class="foot-btn primary mono" onclick={() => press?.playEssay(activeIndex, cadenceId)}>
				RE-SET TYPE
			</button>
			<button type="button" class="foot-btn mono" onclick={() => press?.toggle()}>
				{isPlaying ? 'HOLD' : 'FLOW'}
			</button>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.96 0.01 85);
		color: oklch(0.16 0.008 260);
		font-family: 'Helvetica Neue', 'Inter', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.press-sheet {
		--rag: oklch(0.96 0.01 85);
		--rag-alt: oklch(0.925 0.012 84);
		--ink: oklch(0.16 0.008 260);
		--muted: oklch(0.46 0.01 260);
		--crimson: oklch(0.52 0.19 25);
		--line: oklch(0.16 0.008 260 / 0.16);

		min-height: 100dvh;
		width: 100%;
		background: var(--rag);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.press-sheet *,
	.press-sheet *::before,
	.press-sheet *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.crimson {
		color: var(--crimson);
	}

	.folio-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.9rem 1.15rem;
		border-bottom: 1px solid var(--ink);
	}

	.imprint {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.crimson-mark {
		width: 0.55rem;
		height: 1.1rem;
		background: var(--crimson);
	}

	.imprint-name {
		font-size: 0.82rem;
		font-weight: 800;
		letter-spacing: 0.16em;
	}

	.imprint-city {
		display: none;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.essay-nav {
		display: flex;
		gap: 0.3rem;
	}

	.essay-tab,
	.foot-btn {
		min-height: 44px;
		padding: 0.42rem 0.72rem;
		border: 1px solid var(--line);
		background: transparent;
		color: var(--ink);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		cursor: pointer;
	}

	.roman {
		color: var(--crimson);
	}

	.essay-tab.is-active,
	.foot-btn.is-active,
	.foot-btn.primary {
		background: var(--ink);
		color: var(--rag);
		border-color: var(--ink);
	}

	.essay-tab.is-active .roman {
		color: oklch(0.75 0.15 28);
	}

	.spread-grid {
		flex: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.5rem;
		padding: 1.5rem 1.15rem 2rem;
		max-width: 1400px;
		width: 100%;
		margin-inline: auto;
		align-content: center;
	}

	.meta-column {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--line);
	}

	.section-tag {
		grid-column: 1 / -1;
		margin: 0;
		font-size: 0.64rem;
		letter-spacing: 0.16em;
		color: var(--crimson);
		font-weight: 700;
	}

	.meta-block {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.m-k {
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.m-v {
		font-size: 0.72rem;
		font-weight: 700;
	}

	.type-column {
		display: flex;
		flex-direction: column;
		gap: 1.35rem;
	}

	.manifesto-head {
		margin: 0;
		font-size: clamp(2.1rem, 6.4vw, 5.2rem);
		line-height: 0.96;
		letter-spacing: -0.035em;
		font-weight: 800;
		max-width: 17ch;
	}

	.crimson-rule {
		height: 3px;
		background: var(--crimson);
		width: 100%;
	}

	.manifesto-body {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-size: clamp(1.1rem, 2vw, 1.55rem);
		line-height: 1.5;
		color: oklch(0.24 0.01 260);
		max-width: 52ch;
	}

	.press-footer {
		background: var(--rag-alt);
		border-top: 1px solid var(--line);
		padding: 0.9rem 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.cadence-group {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.foot-lbl {
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
		font-weight: 700;
	}

	.cadence-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.scrub-box {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.rag-slider {
		flex: 1;
		accent-color: var(--crimson);
		cursor: pointer;
	}

	.action-pair {
		display: grid;
		grid-template-columns: 1.3fr 1fr;
		gap: 0.35rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.essay-tab:not(.is-active):hover,
		.foot-btn:not(.is-active):not(.primary):hover {
			border-color: var(--crimson);
			background: var(--rag-alt);
		}
	}

	@media (min-width: 900px) {
		.folio-header {
			padding: 0.95rem 2.5rem;
		}

		.imprint-city {
			display: inline;
		}

		.spread-grid {
			grid-template-columns: 240px minmax(0, 1fr);
			gap: 3rem;
			padding: 2.5rem;
			align-items: start;
		}

		.meta-column {
			grid-template-columns: 1fr;
			gap: 1.25rem;
			border-bottom: none;
			border-right: 1px solid var(--line);
			padding-bottom: 0;
			padding-right: 2rem;
		}

		.press-footer {
			padding: 0.95rem 2.5rem;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 1.75rem;
		}

		.cadence-group {
			flex-direction: row;
			align-items: center;
			gap: 0.75rem;
		}

		.cadence-row {
			display: inline-flex;
		}

		.scrub-box {
			width: 240px;
		}

		.action-pair {
			display: inline-flex;
		}
	}
</style>
