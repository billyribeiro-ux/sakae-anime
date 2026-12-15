<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	type RecordStatus = 'ACTIVE' | 'VERIFIED' | 'READY' | 'FIXED' | 'HOLD' | 'UNVERIFIED';

	interface DomainRecord {
		readonly id: string;
		readonly code: string;
		readonly title: string;
		readonly status: RecordStatus;
		readonly metric: string;
		readonly score: number;
		readonly spec: string;
		readonly detail: string;
	}

	const ITEMS: readonly DomainRecord[] = [
		{ id: "rn-1", code: "N052-A1", title: "Search Query State", status: "FIXED", metric: "59 MS", score: 59, spec: "let query = $state()", detail: "Eliminated invalid rune variable prefixing in Opalin Studio so reactive filter queries compile cleanly." },
		{ id: "rn-2", code: "N052-A2", title: "Derived Gain Trim", status: "FIXED", metric: "+80 DB", score: 80, spec: "const gain = $derived()", detail: "Moved mutable trim offset into $state() while keeping computed gain read-only via $derived()." },
		{ id: "rn-3", code: "N052-A3", title: "Proxy Integrity", status: "VERIFIED", metric: "43 HZ", score: 43, spec: "Non-destructured $state", detail: "Preserved reactive property reads in Opalin Studio without destructuring state proxies or fictional module paths." },
		{ id: "rn-4", code: "N052-A4", title: "Native Event Binding", status: "READY", metric: "67%", score: 67, spec: "onclick handler", detail: "Repaired malformed button attribute shorthand into explicit typed onclick event handlers." }
	];

	let activeIndex = $state(0);
	const selectedItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let query = $state('');
	let trimOffset = $state(0);
	const filtered = $derived(ITEMS.filter((it) => `${it.title} ${it.spec} ${it.code}`.toLowerCase().includes(query.trim().toLowerCase())));
	const activeItem = $derived(filtered.find((it) => it.id === selectedItem.id) ?? filtered[0] ?? ITEMS[0]);
	const activePos = $derived(Math.max(0, ITEMS.findIndex((it) => it.id === activeItem.id)));
	const effectiveScore = $derived(Math.min(100, Math.max(0, activeItem.score + trimOffset)));

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { rotation: 3.5, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
				if (node.querySelector('[data-kinetic-bar]')) {
					gsap.to('[data-kinetic-bar]', { xPercent: 140, duration: 3.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
				}
			}, node);
			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-kinetic], [data-kinetic-bar]'), { clearProps: 'all' });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section class="opalin-studio-shell" aria-label="Opalin Studio japanese wabi sabi workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N052 · REPAIRED RUNES · PURE $DERIVED · ZERO FICTIONAL APIS</span>
			<h1>Opalin Studio</h1>
		</div>
		<div class="arch-controls">
			<label class="search-field">
				<span class="sr-label">Filter</span>
				<input type="search" bind:value={query} placeholder="Filter repaired runes..." aria-label="Filter repaired runes" />
			</label>
			<div class="trim-group" role="group" aria-label="Derived trim offset">
				<button type="button" class="ctrl-btn" onclick={() => (trimOffset = Math.max(-15, trimOffset - 3))}>-3</button>
				<span class="trim-val">TRIM {trimOffset >= 0 ? `+${trimOffset}` : trimOffset} · {effectiveScore}%</span>
				<button type="button" class="ctrl-btn" onclick={() => (trimOffset = Math.min(15, trimOffset + 3))}>+3</button>
			</div>
		</div>
	</header>

	<nav class="ribbon-nav" aria-label="Curatorial index">
		<div class="item-list" role="group" aria-label="Opalin Studio records">
			{#each filtered as item (item.id)}
				<button
					type="button"
					class={['item-btn', { 'is-active': item.id === activeItem.id }]}
					aria-pressed={item.id === activeItem.id}
					onclick={() => (activeIndex = ITEMS.findIndex((x) => x.id === item.id))}
				>
					<span class="item-code">{item.code}</span>
					<span class="item-name">{item.title}</span>
					<span class="item-metric">{item.metric}</span>
				</button>
						{:else}
				<div class="empty-state" role="status">
					<span>No records match "{query}".</span>
					<button type="button" class="ctrl-btn" onclick={() => (query = '')}>Reset Filter</button>
				</div>
			{/each}
		</div>
	</nav>

	<main class="plinth-frame">
		<div class="art-frame plinth-art"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<circle cx="180" cy="90" r="62" fill="none" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="160 28 90 18" />
			<path d="M 38 118 Q 112 72 180 96 T 322 68" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<g data-kinetic>
				<path d="M 52 126 C 102 92 138 118 182 88 C 224 60 264 98 312 64" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" />
				<circle cx="182" cy="88" r="5" fill="var(--accent)" />
				<circle cx="248" cy="82" r="3.5" fill="var(--ink)" />
			</g>
		</svg></div>
		<article class="plinth-meta">
			<span class="status-pill">{activeItem.status}</span>
			<h2 class="display-title">{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
			<div class="meter-track"><div class="meter-fill" style:width="{effectiveScore}%"></div></div>
			<div class="plinth-specs">
				<div><span class="spec-k">CATALOG ID</span><strong>{activeItem.code}</strong></div>
				<div><span class="spec-k">MEASUREMENT</span><strong>{activeItem.metric}</strong></div>
				<div><span class="spec-k">CONTRACT</span><strong>{activeItem.spec}</strong></div>
			</div>
		</article>
	</main>

	<footer class="foot-bar">
		<span>N052 · JAPANESE WABI SABI · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.opalin-studio-shell {
		--bg: oklch(0.936 0.016 82);
		--surface: oklch(0.896 0.019 78);
		--panel: oklch(0.962 0.012 82);
		--ink: oklch(0.21 0.013 58);
		--muted: oklch(0.44 0.016 62);
		--accent: oklch(0.54 0.13 56);
		--accent-ink: oklch(0.98 0.008 82);
		--border: oklch(0.78 0.018 76);
		--strong-border: oklch(0.28 0.018 58);
		--rad: 3px;
		--bw: 1px;
		--shadow: 0 6px 20px oklch(0.22 0.02 60 / 0.05);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: linear-gradient(180deg, oklch(0.95 0.015 84 / 0.5), oklch(0.91 0.018 78 / 0.5));
		color: var(--ink);
		font-family: 'Newsreader Variable', Georgia, serif;
		display: grid;
		grid-template-rows: auto auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.opalin-studio-shell *, .opalin-studio-shell *::before, .opalin-studio-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.trim-val { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--accent); padding: 0.35rem 0.6rem; border: 1px solid var(--border); background: var(--panel); }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
	.item-list { display: grid; gap: 0.5rem; }
	.item-btn { min-height: 48px; min-width: 44px; width: 100%; padding: 0.65rem 0.85rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.6rem; text-align: left; }
	.item-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.item-code { opacity: 0.75; font-size: 0.68rem; }
	.item-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.item-metric { font-size: 0.7rem; opacity: 0.85; }
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.85rem; border-bottom: 1px solid var(--border); }
	.ribbon-nav .item-list { grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
	.plinth-frame { padding: clamp(1.1rem, 2.8vw, 2.2rem); background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.5rem; align-items: center; }
	.plinth-meta { display: flex; flex-direction: column; gap: 1rem; }
	.display-title { margin: 0; font-size: clamp(1.65rem, 3.4vw, 2.8rem); line-height: 1.06; }
	.plinth-specs { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.75rem; padding-top: 0.9rem; border-top: 1px solid var(--border); }
	.plinth-specs > div { display: flex; flex-direction: column; gap: 0.2rem; }
	@media (min-width: 920px) { .plinth-frame { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }
	.search-field { display: flex; align-items: center; gap: 0.5rem; }
	.sr-label { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--muted); }
	.search-field input { min-height: 44px; padding: 0.5rem 0.75rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.78rem; width: min(210px, 100%); }
	.trim-group { display: flex; align-items: center; gap: 0.45rem; }
	.meter-track { height: 7px; width: 100%; background: var(--bg); border: 1px solid var(--border); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); transition: width 0.25s ease; }
	.empty-state { padding: 0.85rem; border: var(--bw) dashed var(--border); border-radius: var(--rad); background: var(--panel); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.6rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; color: var(--muted); }
	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
