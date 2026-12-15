<script lang="ts">
	import '@fontsource-variable/syne';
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
		{ id: "rn-1", code: "N012-A1", title: "Search Query State", status: "FIXED", metric: "78 MS", score: 78, spec: "let query = $state()", detail: "Eliminated invalid rune variable prefixing in Satzbau Presse so reactive filter queries compile cleanly." },
		{ id: "rn-2", code: "N012-A2", title: "Derived Gain Trim", status: "FIXED", metric: "+82 DB", score: 82, spec: "const gain = $derived()", detail: "Moved mutable trim offset into $state() while keeping computed gain read-only via $derived()." },
		{ id: "rn-3", code: "N012-A3", title: "Proxy Integrity", status: "VERIFIED", metric: "76 HZ", score: 76, spec: "Non-destructured $state", detail: "Preserved reactive property reads in Satzbau Presse without destructuring state proxies or fictional module paths." },
		{ id: "rn-4", code: "N012-A4", title: "Native Event Binding", status: "READY", metric: "91%", score: 91, spec: "onclick handler", detail: "Repaired malformed button attribute shorthand into explicit typed onclick event handlers." }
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
				gsap.to('[data-kinetic]', { y: -6, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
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

<section class="satzbau-presse-shell" aria-label="Satzbau Presse iridescent chromatic light workspace" {@attach attachMotion}>
	<div class="drafting-border">
		<header class="masthead">
			<div>
				<span class="kicker">N012 · REPAIRED RUNES · PURE $DERIVED · ZERO FICTIONAL APIS</span>
				<h1>Satzbau Presse</h1>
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

		<main class="drafting-body">
			<section class="drafting-canvas">
				<div class="folio-top">
					<span class="mono-meta">SHEET {activeItem.code} · SCALE 1:1</span>
					<span class="status-pill">{activeItem.status}</span>
				</div>
				<div class="art-frame tall-art"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<line x1="24" y1="112" x2="152" y2="86" stroke="var(--ink)" stroke-width="2" />
			<polygon points="180,26 126,144 234,144" fill="var(--accent)" fill-opacity="0.12" stroke="var(--ink)" stroke-width="1.8" />
			<g data-kinetic>
				<line x1="208" y1="76" x2="334" y2="42" stroke="oklch(0.76 0.18 320)" stroke-width="2.2" />
				<line x1="212" y1="88" x2="336" y2="78" stroke="oklch(0.78 0.16 205)" stroke-width="2.2" />
				<line x1="216" y1="100" x2="334" y2="116" stroke="oklch(0.82 0.16 142)" stroke-width="2.2" />
				<line x1="220" y1="112" x2="328" y2="148" stroke="oklch(0.80 0.17 65)" stroke-width="2.2" />
			</g>
		</svg></div>
				<div class="drafting-caption">
					<h2>{activeItem.title}</h2>
					<p class="detail-copy">{activeItem.detail}</p>
					<div class="meter-track"><div class="meter-fill" style:width="{effectiveScore}%"></div></div>
				</div>
			</section>

			<aside class="title-block">
				<div class="col-head"><span>LAYERS</span><span>{ITEMS.length}</span></div>
				<div class="item-list" role="group" aria-label="Satzbau Presse records">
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
				<div class="tb-stamp">
					<div><span class="spec-k">SPEC</span><strong>{activeItem.spec}</strong></div>
					<div><span class="spec-k">METRIC</span><strong>{activeItem.metric}</strong></div>
				</div>
			</aside>
		</main>
	</div>

	<footer class="foot-bar">
		<span>N012 · IRIDESCENT CHROMATIC LIGHT · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.satzbau-presse-shell {
		--bg: oklch(0.135 0.026 282);
		--surface: oklch(0.19 0.032 282);
		--panel: oklch(0.105 0.022 282);
		--ink: oklch(0.955 0.012 292);
		--muted: oklch(0.72 0.026 286);
		--accent: oklch(0.76 0.165 316);
		--accent-ink: oklch(0.14 0.024 290);
		--border: oklch(0.34 0.042 288);
		--strong-border: oklch(0.76 0.165 316);
		--rad: 10px;
		--bw: 1px;
		--shadow: 0 14px 36px oklch(0.06 0.03 285 / 0.55);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: radial-gradient(circle at 82% 16%, oklch(0.32 0.10 315 / 0.30), transparent 48%), radial-gradient(circle at 18% 82%, oklch(0.30 0.09 205 / 0.25), transparent 52%);
		color: var(--ink);
		font-family: 'Syne Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.satzbau-presse-shell *, .satzbau-presse-shell *::before, .satzbau-presse-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.col-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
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
	.drafting-border { border: 2px solid var(--strong-border); padding: clamp(0.85rem, 2vw, 1.5rem); display: grid; grid-template-rows: auto 1fr; gap: 1.1rem; background: var(--surface); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.85rem; border-bottom: 1.5px solid var(--strong-border); }
	.drafting-body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.1rem; align-items: stretch; }
	.drafting-canvas { padding: 1.1rem; background: var(--panel); border: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; }
	.drafting-caption { display: flex; flex-direction: column; gap: 0.45rem; }
	.title-block { padding: 1rem; background: var(--bg); border: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem; }
	.tb-stamp { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.65rem; padding-top: 0.8rem; border-top: 1.5px solid var(--strong-border); }
	.tb-stamp > div { display: flex; flex-direction: column; gap: 0.2rem; }
	@media (min-width: 960px) { .drafting-body { grid-template-columns: minmax(0, 1.5fr) 330px; } }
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
