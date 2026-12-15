<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque';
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
		{ id: "ax-1", code: "N039-W1", title: "Roving Tabindex Rail", status: "ACTIVE", metric: "WAI-ARIA", score: 49, spec: "Arrow/Home/End keys", detail: "Implemented keyboard roving tabindex across Korona Optik tabs with full ARIA role, controls, and selection sync." },
		{ id: "ax-2", code: "N039-W2", title: "Polite Live Announcer", status: "VERIFIED", metric: "LIVE", score: 73, spec: "aria-live='polite'", detail: "Announces selection and confirmation transitions in Korona Optik without interrupting assistive speech." },
		{ id: "ax-3", code: "N039-W3", title: "Native Modal Dialog", status: "ACTIVE", metric: "DIALOG", score: 70, spec: "showModal() / Esc", detail: "Replaced blocking browser alerts with a native dialog protocol sheet supporting Escape and focus return." },
		{ id: "ax-4", code: "N039-W4", title: "Two-Step Inline Confirm", status: "READY", metric: "SAFE", score: 78, spec: "No window.confirm()", detail: "Protected destructive archive actions behind a reversible inline two-step confirmation control." }
	];

	let activeIndex = $state(0);
	const activeItem = $derived(ITEMS[activeIndex] ?? ITEMS[0]);
	let dialogOpen = $state(false);
	let confirmStep = $state(false);
	let archivedIds = $state<string[]>([]);
	let liveMessage = $state('Ready. Use Arrow keys, Home, or End to navigate records.');
	const isArchived = $derived(archivedIds.includes(activeItem.id));
	const syncDialog = (open: boolean): Attachment<HTMLDialogElement> => (el) => {
		const onClose = (): void => {
			dialogOpen = false;
		};
		el.addEventListener('close', onClose);
		if (open && !el.open) el.showModal();
		else if (!open && el.open) el.close();
		return () => {
			el.removeEventListener('close', onClose);
			if (el.open) el.close();
		};
	};

	const selectRecord = (idx: number): void => {
		activeIndex = idx;
		confirmStep = false;
		const rec = ITEMS[idx];
		if (rec) liveMessage = `Selected ${rec.title} (${rec.code}).`;
	};

	const onTabKeydown = (ev: KeyboardEvent, idx: number): void => {
		let next = idx;
		if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = (idx + 1) % ITEMS.length;
		else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = (idx - 1 + ITEMS.length) % ITEMS.length;
		else if (ev.key === 'Home') next = 0;
		else if (ev.key === 'End') next = ITEMS.length - 1;
		else return;
		ev.preventDefault();
		selectRecord(next);
		const list = (ev.currentTarget as HTMLElement | null)?.closest('[role="tablist"]');
		const tabs = list?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
		tabs?.[next]?.focus();
	};

	const commitArchive = (): void => {
		if (!isArchived) {
			archivedIds = [...archivedIds, activeItem.id];
			liveMessage = `Archived ${activeItem.title} cleanly without blocking dialogs.`;
		}
		confirmStep = false;
	};

	const attachMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-kinetic]', { y: -6, duration: 3.0, repeat: -1, yoyo: true, ease: 'sine.inOut' });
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

<section class="korona-optik-shell" aria-label="Korona Optik architectural concrete brass workspace" {@attach attachMotion}>
	<header class="masthead">
		<div class="brand-lockup">
			<span class="kicker">N039 · ROVING TABINDEX · ARIA-LIVE · NATIVE DIALOG</span>
			<h1>Korona Optik</h1>
		</div>
		<div class="arch-controls">
			<button type="button" class="ctrl-btn" onclick={() => (dialogOpen = true)}>Audit Protocol</button>
			{#if !confirmStep}
				<button type="button" class="ctrl-btn" disabled={isArchived} onclick={() => (confirmStep = true)}>
					{isArchived ? 'Record Archived' : 'Archive Record'}
				</button>
			{:else}
				<button type="button" class="ctrl-btn is-active" onclick={commitArchive}>Confirm Archive</button>
				<button type="button" class="ctrl-btn" onclick={() => (confirmStep = false)}>Cancel</button>
			{/if}
		</div>
	</header>

	<div class="accent-rule" aria-hidden="true"><div class="accent-runner" data-kinetic-bar></div></div>

	<main class="broadsheet-main">
		<div class="hero-folio" id="panel-N039" role="tabpanel" aria-labelledby="tab-N039-{activeIndex}">
			<div class="folio-top">
				<span class="status-pill">{activeItem.status}</span>
				<span class="mono-meta">{activeItem.code} · {activeItem.spec}</span>
			</div>
			<h2 class="display-title">{activeItem.title}</h2>
			<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<line x1="24" y1="154" x2="336" y2="154" stroke="var(--accent)" stroke-width="1.5" />
			<rect x="44" y="48" width="64" height="106" fill="none" stroke="var(--border)" stroke-width="1.4" />
			<rect x="124" y="24" width="112" height="130" fill="none" stroke="var(--border)" stroke-width="1.4" />
			<rect x="252" y="64" width="64" height="90" fill="none" stroke="var(--border)" stroke-width="1.4" />
			<g data-kinetic>
				<rect x="140" y="40" width="80" height="114" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="2" />
				<line x1="124" y1="88" x2="236" y2="88" stroke="var(--accent)" stroke-width="1.4" />
				<line x1="180" y1="24" x2="180" y2="154" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="5 5" />
			</g>
		</svg></div>
			<p class="detail-copy">{activeItem.detail}</p>
		</div>

		<aside class="index-column">
			<div class="col-head"><span>RECORD INDEX</span><span>{ITEMS.length} ENTRIES</span></div>
			<div class="item-list" role="tablist" aria-label="Korona Optik records">
			{#each ITEMS as item, idx (item.id)}
				<button
					type="button"
					role="tab"
					id="tab-N039-{idx}"
					aria-controls="panel-N039"
					class={['item-btn', { 'is-active': item.id === activeItem.id }]}
					aria-selected={item.id === activeItem.id}
					tabindex={item.id === activeItem.id ? 0 : -1}
					onclick={() => selectRecord(idx)}
					onkeydown={(ev) => onTabKeydown(ev, idx)}
				>
					<span class="item-code">{item.code}</span>
					<span class="item-name">{item.title}</span>
					<span class="item-metric">{item.metric}</span>
				</button>
			{/each}
		</div>
			<div class="meter-card">
				<div class="meter-head"><span>CALIBRATION INDEX</span><strong>{activeItem.metric}</strong></div>
				<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
			</div>
		</aside>
	</main>

	<section class="spec-strip" aria-label="Technical specifications">
		<div class="spec-cell"><span class="spec-k">ACTIVE SPEC</span><strong>{activeItem.spec}</strong></div>
		<div class="spec-cell"><span class="spec-k">TELEMETRY</span><strong>{activeItem.metric}</strong></div>
		<div class="spec-cell"><span class="spec-k">VIEWPORT CONTRACT</span><strong>390 · 768 · 1440 · 0PX BLEED</strong></div>
	</section>
	<div class="live-strip" role="status" aria-live="polite">{liveMessage}</div>
	<dialog {@attach syncDialog(dialogOpen)} class="protocol-dialog" aria-labelledby="dlg-title-N039">
		<div class="dlg-inner">
			<span class="kicker">NATIVE DIALOG · ACCESSIBLE PROTOCOL</span>
			<h2 id="dlg-title-N039">Korona Optik Verification Protocol</h2>
			<p class="detail-copy">All tabs support Arrow, Home, and End keyboard traversal. Destructive actions require inline confirmation instead of blocking browser alerts.</p>
			<button type="button" class="ctrl-btn is-active" onclick={() => (dialogOpen = false)}>Close Protocol</button>
		</div>
	</dialog>
	<footer class="foot-bar">
		<span>N039 · ARCHITECTURAL CONCRETE BRASS · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.korona-optik-shell {
		--bg: oklch(0.21 0.009 242);
		--surface: oklch(0.265 0.011 242);
		--panel: oklch(0.175 0.008 242);
		--ink: oklch(0.935 0.012 82);
		--muted: oklch(0.72 0.014 82);
		--accent: oklch(0.76 0.125 78);
		--accent-ink: oklch(0.16 0.01 78);
		--border: oklch(0.37 0.014 242);
		--strong-border: oklch(0.76 0.125 78);
		--rad: 2px;
		--bw: 1px;
		--shadow: 0 12px 28px oklch(0.08 0.008 242 / 0.42);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: linear-gradient(90deg, oklch(0.34 0.01 242 / 0.25) 1px, transparent 1px), linear-gradient(0deg, oklch(0.34 0.01 242 / 0.25) 1px, transparent 1px);
		background-size: 48px 48px;
		color: var(--ink);
		font-family: 'Bricolage Grotesque Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto auto 1fr auto auto auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.korona-optik-shell *, .korona-optik-shell *::before, .korona-optik-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.col-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.meter-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
	.ctrl-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.item-list { display: grid; gap: 0.5rem; }
	.item-btn { min-height: 48px; min-width: 44px; width: 100%; padding: 0.65rem 0.85rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.6rem; text-align: left; }
	.item-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.item-code { opacity: 0.75; font-size: 0.68rem; }
	.item-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.item-metric { font-size: 0.7rem; opacity: 0.85; }
	.meter-card { display: flex; flex-direction: column; gap: 0.45rem; padding-top: 0.65rem; border-top: 1px solid var(--border); }
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 1rem; border-bottom: 2px solid var(--strong-border); }
	.accent-rule { height: 5px; background: var(--border); overflow: hidden; }
	.accent-runner { width: 38%; height: 100%; background: var(--accent); }
	.broadsheet-main { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: stretch; }
	.hero-folio, .index-column { background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: clamp(1rem, 2.4vw, 1.85rem); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; min-width: 0; }
	.hero-folio { border-left: 4px solid var(--accent); }
	.display-title { font-size: clamp(1.75rem, 3.8vw, 3.1rem); line-height: 1.02; margin: 0; }
	.spec-strip { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.75rem; }
	.spec-cell { padding: 0.9rem 1.1rem; background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: flex; flex-direction: column; gap: 0.25rem; }
	@media (min-width: 900px) {
		.broadsheet-main { grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.95fr); }
		.spec-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	}
	.live-strip { padding: 0.65rem 1rem; background: var(--panel); border-left: 3px solid var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; color: var(--ink); }
	.protocol-dialog { padding: 0; border: var(--bw) solid var(--strong-border); border-radius: var(--rad); background: var(--surface); color: var(--ink); max-width: min(480px, 92vw); }
	.protocol-dialog::backdrop { background: oklch(0.08 0.01 260 / 0.65); }
	.dlg-inner { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.9rem; }
	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover, .item-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
