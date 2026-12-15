<script lang="ts">
	import '@fontsource-variable/space-grotesk';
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
		{ id: "ax-1", code: "N089-W1", title: "Roving Tabindex Rail", status: "ACTIVE", metric: "WAI-ARIA", score: 64, spec: "Arrow/Home/End keys", detail: "Implemented keyboard roving tabindex across Decke Statik tabs with full ARIA role, controls, and selection sync." },
		{ id: "ax-2", code: "N089-W2", title: "Polite Live Announcer", status: "VERIFIED", metric: "LIVE", score: 90, spec: "aria-live='polite'", detail: "Announces selection and confirmation transitions in Decke Statik without interrupting assistive speech." },
		{ id: "ax-3", code: "N089-W3", title: "Native Modal Dialog", status: "ACTIVE", metric: "DIALOG", score: 67, spec: "showModal() / Esc", detail: "Replaced blocking browser alerts with a native dialog protocol sheet supporting Escape and focus return." },
		{ id: "ax-4", code: "N089-W4", title: "Two-Step Inline Confirm", status: "READY", metric: "SAFE", score: 80, spec: "No window.confirm()", detail: "Protected destructive archive actions behind a reversible inline two-step confirmation control." }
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
				gsap.to('[data-kinetic]', { scaleX: 1.07, rotation: -6, duration: 3.1, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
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

<section class="decke-statik-shell" aria-label="Decke Statik liquid chrome optics workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N089 · ROVING TABINDEX · ARIA-LIVE · NATIVE DIALOG</span>
			<h1>Decke Statik</h1>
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

	<section class="diag-upper">
		<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<ellipse cx="180" cy="90" rx="126" ry="56" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<ellipse cx="180" cy="90" rx="88" ry="40" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<g data-kinetic>
				<ellipse cx="180" cy="90" rx="108" ry="26" fill="none" stroke="var(--accent)" stroke-width="2" />
				<ellipse cx="180" cy="90" rx="52" ry="52" fill="var(--accent)" fill-opacity="0.12" stroke="var(--ink)" stroke-width="1.5" />
				<circle cx="180" cy="90" r="8" fill="var(--accent)" />
			</g>
		</svg></div>
		<div class="diag-select">
			<div class="col-head"><span>DIAGNOSTIC MODULES</span><span>{ITEMS.length}</span></div>
			<div class="item-list" role="tablist" aria-label="Decke Statik records">
			{#each ITEMS as item, idx (item.id)}
				<button
					type="button"
					role="tab"
					id="tab-N089-{idx}"
					aria-controls="panel-N089"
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
		</div>
	</section>

	<main class="diag-dock">
		<div class="dock-card" id="panel-N089" role="tabpanel" aria-labelledby="tab-N089-{activeIndex}">
			<span class="spec-k">01 · ACTIVE MODULE</span>
			<h2>{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
		</div>
		<article class="dock-card">
			<span class="spec-k">02 · CONTRACT SPECIFICATION</span>
			<strong class="kpi-big">{activeItem.metric}</strong>
			<p class="mono-meta">{activeItem.spec}</p>
			<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
		</article>
		<article class="dock-card">
			<span class="spec-k">03 · RUNTIME GUARANTEE</span>
			<span class="status-pill">{activeItem.status}</span>
			<p class="detail-copy">Zero horizontal overflow at 390×844, 768×1024, and 1440×900 with deterministic GSAP attachment teardown.</p>
		</article>
	</main>
	<div class="live-strip" role="status" aria-live="polite">{liveMessage}</div>
	<dialog {@attach syncDialog(dialogOpen)} class="protocol-dialog" aria-labelledby="dlg-title-N089">
		<div class="dlg-inner">
			<span class="kicker">NATIVE DIALOG · ACCESSIBLE PROTOCOL</span>
			<h2 id="dlg-title-N089">Decke Statik Verification Protocol</h2>
			<p class="detail-copy">All tabs support Arrow, Home, and End keyboard traversal. Destructive actions require inline confirmation instead of blocking browser alerts.</p>
			<button type="button" class="ctrl-btn is-active" onclick={() => (dialogOpen = false)}>Close Protocol</button>
		</div>
	</dialog>
	<footer class="foot-bar">
		<span>N089 · LIQUID CHROME OPTICS · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.decke-statik-shell {
		--bg: oklch(0.165 0.012 255);
		--surface: oklch(0.22 0.015 255);
		--panel: oklch(0.13 0.010 255);
		--ink: oklch(0.95 0.008 245);
		--muted: oklch(0.72 0.014 245);
		--accent: oklch(0.81 0.075 224);
		--accent-ink: oklch(0.14 0.012 245);
		--border: oklch(0.36 0.018 250);
		--strong-border: oklch(0.81 0.075 224);
		--rad: 8px;
		--bw: 1px;
		--shadow: 0 12px 30px oklch(0.06 0.01 255 / 0.50);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: linear-gradient(135deg, oklch(0.24 0.016 250 / 0.55) 0%, oklch(0.14 0.012 255) 48%, oklch(0.22 0.02 230 / 0.45) 100%);
		color: var(--ink);
		font-family: 'Space Grotesk Variable', system-ui, sans-serif;
		display: grid;
		grid-template-rows: auto auto 1fr auto auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.decke-statik-shell *, .decke-statik-shell *::before, .decke-statik-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.col-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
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
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible, .item-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; padding-bottom: 0.85rem; border-bottom: var(--bw) solid var(--border); }
	.diag-upper { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: stretch; }
	.diag-select { padding: 1rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem; }
	.diag-dock { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: stretch; }
	.dock-card { padding: 1.15rem; background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.65rem; }
	.kpi-big { font-size: clamp(1.5rem, 2.8vw, 2.2rem); color: var(--accent); }
	@media (min-width: 920px) {
		.diag-upper { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); }
		.diag-dock { grid-template-columns: repeat(3, minmax(0, 1fr)); }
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
