<script lang="ts">
	import '@fontsource-variable/archivo';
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
		{ id: "ax-1", code: "N069-W1", title: "Roving Tabindex Rail", status: "ACTIVE", metric: "WAI-ARIA", score: 63, spec: "Arrow/Home/End keys", detail: "Implemented keyboard roving tabindex across Fries Depot tabs with full ARIA role, controls, and selection sync." },
		{ id: "ax-2", code: "N069-W2", title: "Polite Live Announcer", status: "VERIFIED", metric: "LIVE", score: 90, spec: "aria-live='polite'", detail: "Announces selection and confirmation transitions in Fries Depot without interrupting assistive speech." },
		{ id: "ax-3", code: "N069-W3", title: "Native Modal Dialog", status: "ACTIVE", metric: "DIALOG", score: 62, spec: "showModal() / Esc", detail: "Replaced blocking browser alerts with a native dialog protocol sheet supporting Escape and focus return." },
		{ id: "ax-4", code: "N069-W4", title: "Two-Step Inline Confirm", status: "READY", metric: "SAFE", score: 65, spec: "No window.confirm()", detail: "Protected destructive archive actions behind a reversible inline two-step confirmation control." }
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
				gsap.to('[data-kinetic]', { x: 18, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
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

<section class="fries-depot-shell" aria-label="Fries Depot swiss editorial print workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N069 · ROVING TABINDEX · ARIA-LIVE · NATIVE DIALOG</span>
			<h1>Fries Depot</h1>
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

	<nav class="ribbon-nav" aria-label="Curatorial index">
		<div class="item-list" role="tablist" aria-label="Fries Depot records">
			{#each ITEMS as item, idx (item.id)}
				<button
					type="button"
					role="tab"
					id="tab-N069-{idx}"
					aria-controls="panel-N069"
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
	</nav>

	<main class="plinth-frame">
		<div class="art-frame plinth-art"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<line x1="20" y1="30" x2="340" y2="30" stroke="var(--border)" stroke-width="1" />
			<line x1="20" y1="90" x2="340" y2="90" stroke="var(--border)" stroke-width="1" />
			<line x1="20" y1="150" x2="340" y2="150" stroke="var(--border)" stroke-width="1" />
			<line x1="90" y1="14" x2="90" y2="166" stroke="var(--border)" stroke-width="1" />
			<line x1="180" y1="14" x2="180" y2="166" stroke="var(--border)" stroke-width="1" />
			<line x1="270" y1="14" x2="270" y2="166" stroke="var(--border)" stroke-width="1" />
			<rect x="20" y="30" width="70" height="60" fill="var(--accent)" opacity="0.16" />
			<g data-kinetic>
				<rect x="90" y="30" width="90" height="120" fill="none" stroke="var(--accent)" stroke-width="2" />
				<circle cx="180" cy="90" r="34" fill="none" stroke="var(--ink)" stroke-width="1.5" />
				<line x1="140" y1="90" x2="220" y2="90" stroke="var(--accent)" stroke-width="1.75" />
				<line x1="180" y1="50" x2="180" y2="130" stroke="var(--accent)" stroke-width="1.75" />
				<circle cx="270" cy="90" r="8" fill="var(--accent)" />
			</g>
		</svg></div>
		<div class="plinth-meta" id="panel-N069" role="tabpanel" aria-labelledby="tab-N069-{activeIndex}">
			<span class="status-pill">{activeItem.status}</span>
			<h2 class="display-title">{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
			<div class="plinth-specs">
				<div><span class="spec-k">CATALOG ID</span><strong>{activeItem.code}</strong></div>
				<div><span class="spec-k">MEASUREMENT</span><strong>{activeItem.metric}</strong></div>
				<div><span class="spec-k">CONTRACT</span><strong>{activeItem.spec}</strong></div>
			</div>
		</div>
	</main>
	<div class="live-strip" role="status" aria-live="polite">{liveMessage}</div>
	<dialog {@attach syncDialog(dialogOpen)} class="protocol-dialog" aria-labelledby="dlg-title-N069">
		<div class="dlg-inner">
			<span class="kicker">NATIVE DIALOG · ACCESSIBLE PROTOCOL</span>
			<h2 id="dlg-title-N069">Fries Depot Verification Protocol</h2>
			<p class="detail-copy">All tabs support Arrow, Home, and End keyboard traversal. Destructive actions require inline confirmation instead of blocking browser alerts.</p>
			<button type="button" class="ctrl-btn is-active" onclick={() => (dialogOpen = false)}>Close Protocol</button>
		</div>
	</dialog>
	<footer class="foot-bar">
		<span>N069 · SWISS EDITORIAL PRINT · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.fries-depot-shell {
		--bg: oklch(0.962 0.008 88);
		--surface: oklch(0.928 0.011 86);
		--panel: oklch(0.985 0.005 88);
		--ink: oklch(0.15 0.012 260);
		--muted: oklch(0.41 0.014 260);
		--accent: oklch(0.55 0.215 27);
		--accent-ink: oklch(0.985 0.004 88);
		--border: oklch(0.76 0.014 86);
		--strong-border: oklch(0.16 0.012 260);
		--rad: 0px;
		--bw: 1.5px;
		--shadow: none;

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: repeating-linear-gradient(90deg, oklch(0.84 0.01 86 / 0.35) 0 1px, transparent 1px 120px);
		color: var(--ink);
		font-family: 'Archivo Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto auto 1fr auto auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.fries-depot-shell *, .fries-depot-shell *::before, .fries-depot-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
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
