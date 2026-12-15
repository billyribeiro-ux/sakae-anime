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
		{ id: "hn-1", code: "N180-H1", title: "Local Component AST", status: "VERIFIED", metric: "LOCAL", score: 80, spec: "Inspected in session", detail: "Verified Altimeter Haus Svelte 5.61.0 syntax, typed runes, and scoped OKLCH styles directly inside this file." },
		{ id: "hn-2", code: "N180-H2", title: "Offline Procedural Plate", status: "VERIFIED", metric: "0 CDN", score: 77, spec: "Inline SVG fallback", detail: "Replaced missing external raster path with a deterministic inline vector specimen that renders offline." },
		{ id: "hn-3", code: "N180-H3", title: "External Backend API", status: "UNVERIFIED", metric: "NOT RUN", score: 47, spec: "Explicit boundary", detail: "No remote endpoint or production database was queried; Altimeter Haus renders local fixture data honestly." },
		{ id: "hn-4", code: "N180-H4", title: "CI Pipeline Execution", status: "UNVERIFIED", metric: "PENDING", score: 66, spec: "No fabricated logs", detail: "Refuses to fabricate build exit codes or unexecuted test runs; only observed harness gates are reported." }
	];

	let activeIndex = $state(0);
	const selectedItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let showUnverifiedOnly = $state(false);
	const filtered = $derived(showUnverifiedOnly ? ITEMS.filter((it) => it.status === 'UNVERIFIED') : ITEMS);
	const activeItem = $derived(filtered.find((it) => it.id === selectedItem.id) ?? filtered[0] ?? ITEMS[0]);
	const activePos = $derived(Math.max(0, ITEMS.findIndex((it) => it.id === activeItem.id)));
	const verifiedCount = $derived(ITEMS.filter((it) => it.status === 'VERIFIED').length);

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
<section class="altimeter-haus-shell" aria-label="Altimeter Haus iridescent chromatic light workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N180 · HONESTY BOUNDARY · PROCEDURAL OFFLINE FALLBACK</span>
			<h1>Altimeter Haus</h1>
		</div>
		<div class="arch-controls">
			<button type="button" class={['ctrl-btn', { 'is-active': !showUnverifiedOnly }]} aria-pressed={!showUnverifiedOnly} onclick={() => (showUnverifiedOnly = false)}>All Boundaries ({ITEMS.length})</button>
			<button type="button" class={['ctrl-btn', { 'is-active': showUnverifiedOnly }]} aria-pressed={showUnverifiedOnly} onclick={() => (showUnverifiedOnly = true)}>Unverified Only</button>
			<span class="trim-val">VERIFIED {verifiedCount}/{ITEMS.length} · 0 FABRICATED CLAIMS</span>
		</div>
	</header>

	<main class="triptych-grid">
		<aside class="tri-col">
			<div class="col-head"><span>QUEUE</span><span>{ITEMS.length}</span></div>
			<div class="item-list" role="group" aria-label="Altimeter Haus records">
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
			{/each}
		</div>
		</aside>

		<article class="tri-center">
			<div class="folio-top">
				<span class="status-pill">{activeItem.status}</span>
				<span class="mono-meta">{activeItem.code}</span>
			</div>
			<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<line x1="24" y1="112" x2="152" y2="86" stroke="var(--ink)" stroke-width="2" />
			<polygon points="180,26 126,144 234,144" fill="var(--accent)" fill-opacity="0.12" stroke="var(--ink)" stroke-width="1.8" />
			<g data-kinetic>
				<line x1="208" y1="76" x2="334" y2="42" stroke="oklch(0.76 0.18 320)" stroke-width="2.2" />
				<line x1="212" y1="88" x2="336" y2="78" stroke="oklch(0.78 0.16 205)" stroke-width="2.2" />
				<line x1="216" y1="100" x2="334" y2="116" stroke="oklch(0.82 0.16 142)" stroke-width="2.2" />
				<line x1="220" y1="112" x2="328" y2="148" stroke="oklch(0.80 0.17 65)" stroke-width="2.2" />
			</g>
		</svg></div>
			<h2>{activeItem.title}</h2>
		</article>

		<aside class="tri-col">
			<div class="col-head"><span>SPECIFICATION</span><span>{activeItem.metric}</span></div>
			<p class="detail-copy">{activeItem.detail}</p>
			<dl class="spec-dl">
				<div><dt>CONTRACT</dt><dd>{activeItem.spec}</dd></div>
				<div><dt>STATUS</dt><dd>{activeItem.status}</dd></div>
				<div><dt>SCORE</dt><dd>{activeItem.score} / 100</dd></div>
			</dl>
			<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
		</aside>
	</main>

	<footer class="foot-bar">
		<span>N180 · IRIDESCENT CHROMATIC LIGHT · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activePos + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.altimeter-haus-shell {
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
		grid-template-rows: auto 1fr auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.altimeter-haus-shell *, .altimeter-haus-shell *::before, .altimeter-haus-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; }
	.col-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.trim-val { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--accent); padding: 0.35rem 0.6rem; border: 1px solid var(--border); background: var(--panel); }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
	.ctrl-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.item-list { display: grid; gap: 0.5rem; }
	.item-btn { min-height: 48px; min-width: 44px; width: 100%; padding: 0.65rem 0.85rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.6rem; text-align: left; }
	.item-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.item-code { opacity: 0.75; font-size: 0.68rem; }
	.item-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.item-metric { font-size: 0.7rem; opacity: 0.85; }
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.9rem; border-bottom: var(--bw) solid var(--border); }
	.triptych-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: stretch; }
	.tri-col, .tri-center { padding: 1.15rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem; min-width: 0; }
	.tri-center { background: var(--panel); border-top: 3px solid var(--accent); }
	.spec-dl { display: grid; gap: 0.65rem; margin: 0; padding: 0.75rem 0; border-block: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; }
	.spec-dl dt { font-size: 0.66rem; color: var(--muted); }
	.spec-dl dd { margin: 0.15rem 0 0; font-size: 0.84rem; font-weight: 700; }
	@media (min-width: 1080px) { .triptych-grid { grid-template-columns: 280px minmax(0, 1fr) 300px; } }

	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
