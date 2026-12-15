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
		{ id: "ax-1", code: "N109-W1", title: "Roving Tabindex Rail", status: "ACTIVE", metric: "WAI-ARIA", score: 48, spec: "Arrow/Home/End keys", detail: "Implemented keyboard roving tabindex across Pollen Atlas tabs with full ARIA role, controls, and selection sync." },
		{ id: "ax-2", code: "N109-W2", title: "Polite Live Announcer", status: "VERIFIED", metric: "LIVE", score: 63, spec: "aria-live='polite'", detail: "Announces selection and confirmation transitions in Pollen Atlas without interrupting assistive speech." },
		{ id: "ax-3", code: "N109-W3", title: "Native Modal Dialog", status: "ACTIVE", metric: "DIALOG", score: 34, spec: "showModal() / Esc", detail: "Replaced blocking browser alerts with a native dialog protocol sheet supporting Escape and focus return." },
		{ id: "ax-4", code: "N109-W4", title: "Two-Step Inline Confirm", status: "READY", metric: "SAFE", score: 92, spec: "No window.confirm()", detail: "Protected destructive archive actions behind a reversible inline two-step confirmation control." }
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

<section class="pollen-atlas-shell" aria-label="Pollen Atlas iridescent chromatic light workspace" {@attach attachMotion}>
	<header class="masthead">
		<div>
			<span class="kicker">N109 · ROVING TABINDEX · ARIA-LIVE · NATIVE DIALOG</span>
			<h1>Pollen Atlas</h1>
		</div>
		<div class="stat-badge">{activeItem.code} · {activeItem.metric}</div>
	</header>

	<div class="deck-bar"><div class="arch-controls">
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

	<div class="card-matrix" role="tablist" aria-label="Pollen Atlas collection">
		{#each ITEMS as item, idx (item.id)}
			<div role="presentation" class={['matrix-card', { 'is-active': item.id === activeItem.id }]}>
				<div class="folio-top">
					<span class="mono-meta">{item.code}</span>
					<span class="status-pill">{item.status}</span>
				</div>
				<h3>{item.title}</h3>
				<p class="card-sub">{item.spec}</p>
				<button
					type="button"
					role="tab"
					id="tab-N109-{idx}"
					aria-controls="panel-N109"
					class={['ctrl-btn', { 'is-active': item.id === activeItem.id }]}
					aria-selected={item.id === activeItem.id}
					tabindex={item.id === activeItem.id ? 0 : -1}
					onclick={() => selectRecord(idx)}
					onkeydown={(ev) => onTabKeydown(ev, idx)}
				>
					{item.id === activeItem.id ? 'Inspecting' : 'Inspect'}
				</button>
			</div>
		{/each}
	</div>

	<main class="inspector-dock">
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
		<div class="inspector-copy" id="panel-N109" role="tabpanel" aria-labelledby="tab-N109-{activeIndex}">
			<span class="kicker">ACTIVE SPECIMEN · {activeItem.metric}</span>
			<h2>{activeItem.title}</h2>
			<p class="detail-copy">{activeItem.detail}</p>
			<div class="meter-track"><div class="meter-fill" style:width="{activeItem.score}%"></div></div>
		</div>
	</main>
	<div class="live-strip" role="status" aria-live="polite">{liveMessage}</div>
	<dialog {@attach syncDialog(dialogOpen)} class="protocol-dialog" aria-labelledby="dlg-title-N109">
		<div class="dlg-inner">
			<span class="kicker">NATIVE DIALOG · ACCESSIBLE PROTOCOL</span>
			<h2 id="dlg-title-N109">Pollen Atlas Verification Protocol</h2>
			<p class="detail-copy">All tabs support Arrow, Home, and End keyboard traversal. Destructive actions require inline confirmation instead of blocking browser alerts.</p>
			<button type="button" class="ctrl-btn is-active" onclick={() => (dialogOpen = false)}>Close Protocol</button>
		</div>
	</dialog>
	<footer class="foot-bar">
		<span>N109 · IRIDESCENT CHROMATIC LIGHT · SVELTE 5.60.2 · VITE+</span>
		<span>RECORD {activeIndex + 1} / {ITEMS.length} · {activeItem.code}</span>
	</footer>
</section>

<style>
	.pollen-atlas-shell {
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
		grid-template-rows: auto auto auto 1fr auto auto;
		gap: clamp(0.85rem, 2vw, 1.35rem);
	}
	.pollen-atlas-shell *, .pollen-atlas-shell *::before, .pollen-atlas-shell *::after { box-sizing: border-box; }
	.kicker { display: block; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; letter-spacing: 0.1em; color: var(--accent); font-weight: 600; }
	h1 { margin: 0.2rem 0 0; font-size: clamp(1.5rem, 3.2vw, 2.45rem); line-height: 1.05; overflow-wrap: anywhere; }
	h2 { margin: 0; font-size: clamp(1.25rem, 2.4vw, 1.9rem); line-height: 1.12; overflow-wrap: anywhere; }
	.detail-copy { margin: 0; font-size: 0.95rem; line-height: 1.55; color: var(--muted); }
	.mono-meta { font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.08em; color: var(--muted); }
	.folio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; }
	.status-pill { display: inline-flex; align-items: center; padding: 0.22rem 0.55rem; border: 1px solid var(--accent); color: var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.68rem; font-weight: 700; width: fit-content; }
	.art-frame { background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); padding: 0.65rem; display: grid; place-items: center; }
	.art-canvas { display: block; width: 100%; height: 185px; }
	.arch-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }
	.ctrl-btn { min-height: 44px; min-width: 44px; padding: 0.55rem 0.9rem; border: var(--bw) solid var(--border); border-radius: var(--rad); background: var(--panel); color: var(--ink); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; }
	.ctrl-btn.is-active { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
	.meter-track { width: 100%; height: 8px; background: var(--border); border-radius: var(--rad); overflow: hidden; }
	.meter-fill { height: 100%; background: var(--accent); }
	.ctrl-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.foot-bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.7rem; color: var(--muted); }
	.masthead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.9rem; padding-bottom: 0.9rem; border-bottom: var(--bw) solid var(--strong-border); }
	.stat-badge { padding: 0.55rem 0.95rem; border: var(--bw) solid var(--accent); background: var(--panel); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.78rem; color: var(--accent); font-weight: 700; }
	.card-matrix { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem; }
	.matrix-card { padding: 1rem; background: var(--surface); border: var(--bw) solid var(--border); border-radius: var(--rad); box-shadow: var(--shadow); display: flex; flex-direction: column; justify-content: space-between; gap: 0.6rem; }
	.matrix-card.is-active { border-color: var(--accent); }
	.matrix-card h3 { margin: 0; font-size: 1.15rem; line-height: 1.18; }
	.card-sub { margin: 0; font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.72rem; color: var(--muted); }
	.inspector-dock { padding: clamp(1rem, 2.4vw, 1.65rem); background: var(--panel); border: var(--bw) solid var(--border); border-radius: var(--rad); display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; align-items: center; }
	.inspector-copy { display: flex; flex-direction: column; gap: 0.75rem; }
	@media (min-width: 720px) { .card-matrix { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
	@media (min-width: 1120px) { .card-matrix { grid-template-columns: repeat(4, minmax(0, 1fr)); } .inspector-dock { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }
	.live-strip { padding: 0.65rem 1rem; background: var(--panel); border-left: 3px solid var(--accent); font-family: 'JetBrains Mono Variable', ui-monospace, monospace; font-size: 0.74rem; color: var(--ink); }
	.protocol-dialog { padding: 0; border: var(--bw) solid var(--strong-border); border-radius: var(--rad); background: var(--surface); color: var(--ink); max-width: min(480px, 92vw); }
	.protocol-dialog::backdrop { background: oklch(0.08 0.01 260 / 0.65); }
	.dlg-inner { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.9rem; }
	@media (hover: hover) and (pointer: fine) {
		.ctrl-btn:not(.is-active):hover {
			border-color: var(--accent);
		}
	}
</style>
