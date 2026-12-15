<script lang="ts">
	import '@fontsource/instrument-serif';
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
		{ id: "ax-1", code: "N179-W1", title: "Roving Tabindex Rail", status: "ACTIVE", metric: "WAI-ARIA", score: 63, spec: "Arrow/Home/End keys", detail: "Implemented keyboard roving tabindex across Schub Kontrolle tabs with full ARIA role, controls, and selection sync." },
		{ id: "ax-2", code: "N179-W2", title: "Polite Live Announcer", status: "VERIFIED", metric: "LIVE", score: 70, spec: "aria-live='polite'", detail: "Announces selection and confirmation transitions in Schub Kontrolle without interrupting assistive speech." },
		{ id: "ax-3", code: "N179-W3", title: "Native Modal Dialog", status: "ACTIVE", metric: "DIALOG", score: 63, spec: "showModal() / Esc", detail: "Replaced blocking browser alerts with a native dialog protocol sheet supporting Escape and focus return." },
		{ id: "ax-4", code: "N179-W4", title: "Two-Step Inline Confirm", status: "READY", metric: "SAFE", score: 72, spec: "No window.confirm()", detail: "Protected destructive archive actions behind a reversible inline two-step confirmation control." }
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
				gsap.to('[data-kinetic]', { rotation: 360, duration: 14, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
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
<section class="schub-kontrolle-shell" aria-label="Schub Kontrolle 35mm cinema noir workspace" {@attach attachMotion}>
	<div class="bento-shell">
		<aside class="side-rail">
			<div class="rail-brand">
				<span class="kicker">N179 · ROVING TABINDEX · ARIA-LIVE · NATIVE DIALOG</span>
				<h1>Schub Kontrolle</h1>
			</div>
			<div class="item-list" role="tablist" aria-label="Schub Kontrolle records">
			{#each ITEMS as item, idx (item.id)}
				<button
					type="button"
					role="tab"
					id="tab-N179-{idx}"
					aria-controls="panel-N179"
					aria-selected={idx === activeIndex}
					tabindex={idx === activeIndex ? 0 : -1}
					class={['item-btn', { 'is-active': idx === activeIndex }]}
					onclick={() => selectRecord(idx)}
					onkeydown={(e) => onTabKeydown(e, idx)}
				>
					<span class="item-code">{item.code}</span>
					<span class="item-name">{item.title}</span>
					<span class="item-metric">{item.metric}</span>
				</button>
			{/each}
		</div>
			<div class="rail-foot">
				<span>N179 · 35MM CINEMA NOIR</span>
				<strong>{activeItem.metric}</strong>
			</div>
		</aside>

		<main class="bento-grid">
			<div class="bento-bar"><div class="arch-controls">
			<button type="button" class="ctrl-btn" onclick={() => (dialogOpen = true)}>Audit Protocol</button>
			{#if !confirmStep}
				<button type="button" class="ctrl-btn" disabled={isArchived} onclick={() => (confirmStep = true)}>
					{isArchived ? 'Record Archived' : 'Archive Record'}
				</button>
			{:else}
				<button type="button" class="ctrl-btn is-active" onclick={commitArchive}>Confirm Archive</button>
				<button type="button" class="ctrl-btn" onclick={() => (confirmStep = false)}>Cancel</button>
			{/if}
		</div></div>
			<div class="bento-stage" id="panel-N179" role="tabpanel" aria-labelledby="tab-N179-{activeIndex}">
				<div class="folio-top">
					<span class="status-pill">{activeItem.status}</span>
					<span class="mono-meta">{activeItem.code}</span>
				</div>
				<div class="art-frame"><svg viewBox="0 0 360 180" class="art-canvas" aria-hidden="true">
			<rect x="26" y="20" width="308" height="140" fill="none" stroke="var(--border)" stroke-width="1.2" />
			<rect x="52" y="34" width="256" height="112" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="14 6" />
			<line x1="180" y1="20" x2="180" y2="160" stroke="var(--border)" stroke-width="1" />
			<line x1="26" y1="90" x2="334" y2="90" stroke="var(--border)" stroke-width="1" />
			<g data-kinetic>
				<circle cx="180" cy="90" r="40" fill="none" stroke="var(--accent)" stroke-width="2" />
				<circle cx="180" cy="90" r="14" fill="none" stroke="var(--ink)" stroke-width="1.4" />
				<line x1="130" y1="90" x2="154" y2="90" stroke="var(--accent)" stroke-width="2" />
				<line x1="206" y1="90" x2="230" y2="90" stroke="var(--accent)" stroke-width="2" />
			</g>
		</svg></div>
				<h2>{activeItem.title}</h2>
				<p class="detail-copy">{activeItem.detail}</p>
			</div>
			<div class="bento-kpis">
				<div class="kpi-tile"><span class="spec-k">PRIMARY METRIC</span><strong class="kpi-big">{activeItem.metric}</strong></div>
				<div class="kpi-tile"><span class="spec-k">CONTRACT SPEC</span><strong>{activeItem.spec}</strong></div>
				<div class="kpi-tile">
					<span class="spec-k">SCORE DENSITY</span>
					<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
				</div>
			</div>
		</main>
	</div>

	<div class="live-strip" role="status" aria-live="polite">{liveMessage}</div>
	<dialog {@attach syncDialog(dialogOpen)} class="protocol-dialog" aria-labelledby="dlg-title-N179">
		<div class="dlg-inner">
			<span class="kicker">NATIVE DIALOG · ACCESSIBLE PROTOCOL</span>
			<h2 id="dlg-title-N179">Schub Kontrolle Verification Protocol</h2>
			<p class="detail-copy">All tabs support Arrow, Home, and End keyboard traversal. Destructive actions require inline confirmation instead of blocking browser alerts.</p>
			<button type="button" class="ctrl-btn is-active" onclick={() => (dialogOpen = false)}>Close Protocol</button>
		</div>
	</dialog>
	<footer class="foot-bar">
		<span>N179 · 35MM CINEMA NOIR · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.schub-kontrolle-shell {
		--bg: oklch(0.115 0.008 250);
		--surface: oklch(0.165 0.010 250);
		--panel: oklch(0.095 0.007 250);
		--ink: oklch(0.94 0.014 84);
		--muted: oklch(0.69 0.016 80);
		--accent: oklch(0.74 0.145 60);
		--accent-ink: oklch(0.13 0.01 60);
		--border: oklch(0.28 0.012 250);
		--strong-border: oklch(0.74 0.145 60);
		--rad: 2px;
		--bw: 1px;
		--shadow: 0 14px 36px oklch(0.03 0.005 250 / 0.65);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 2.6vw, 2.25rem);
		background-color: var(--bg);
		background-image: radial-gradient(circle at 75% 20%, oklch(0.24 0.03 60 / 0.28), transparent 55%);
		color: var(--ink);
		font-family: 'Instrument Serif', Georgia, serif;
		display: grid;
		grid-template-rows: 1fr auto auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.schub-kontrolle-shell *, .schub-kontrolle-shell *::before, .schub-kontrolle-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.spec-k { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; }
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
	.bento-shell { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: stretch; }
	.side-rail { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; box-shadow: var(--shadow); }
	.rail-foot { display: flex; justify-content: space-between; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.bento-grid { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; gap: 1rem; min-width: 0; }
	.bento-bar { padding: 0.85rem 1rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); }
	.bento-stage { padding: clamp(1rem, 2.4vw, 1.75rem); background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem; }
	.bento-kpis { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem; }
	.kpi-tile { padding: 1rem; background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: flex; flex-direction: column; justify-content: center; gap: 0.35rem; }
	.kpi-big { font-size: clamp(1.4rem, 2.6vw, 2.1rem); color: var(--accent); }
	@media (min-width: 768px) { .bento-kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
	@media (min-width: 1040px) { .bento-shell { grid-template-columns: 310px minmax(0, 1fr); } }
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
