<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface CeramicVessel {
		readonly id: string;
		readonly accession: string;
		readonly title: string;
		readonly kiln: string;
		readonly lacquer: string;
		readonly archived: boolean;
	}

	const INITIAL_VESSELS: readonly CeramicVessel[] = [
		{ id: 'v-01', accession: 'KA-014', title: 'Ash-Glaze Chawan', kiln: 'Bizen Wood-Fired', lacquer: 'Urushi + 24k Gold Dust', archived: false },
		{ id: 'v-02', accession: 'KA-029', title: 'Split Rim Mizusashi', kiln: 'Shigaraki Anagama', lacquer: 'Bengara Red Urushi', archived: false },
		{ id: 'v-03', accession: 'KA-041', title: 'Iron-Slip Tokkuri', kiln: 'Karatsu Climbing Kiln', lacquer: 'Silver Powdered Seam', archived: false }
	];

	let vessels = $state<CeramicVessel[]>(INITIAL_VESSELS.map((v) => ({ ...v })));
	let focusedIndex = $state(0);
	let pendingArchiveId = $state<string | null>(null);
	let liveAnnouncement = $state('Select a vessel to inspect provenance or archive its kiln record.');
	let dialogEl: HTMLDialogElement | null = null;
	const toolbarButtons: Array<HTMLButtonElement | null> = [];

	const attachDialog: Attachment<HTMLDialogElement> = (node) => {
		dialogEl = node;
		return () => {
			if (dialogEl === node) dialogEl = null;
		};
	};

	function attachToolbarButton(index: number): Attachment<HTMLButtonElement> {
		return (node) => {
			toolbarButtons[index] = node;
			return () => {
				if (toolbarButtons[index] === node) toolbarButtons[index] = null;
			};
		};
	}

	const activeVessel = $derived(vessels[focusedIndex] ?? vessels[0]);

	function handleToolbarKeydown(event: KeyboardEvent, index: number): void {
		let next = index;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
			next = (index + 1) % vessels.length;
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
			next = (index - 1 + vessels.length) % vessels.length;
		} else if (event.key === 'Home') {
			next = 0;
		} else if (event.key === 'End') {
			next = vessels.length - 1;
		} else {
			return;
		}
		event.preventDefault();
		focusedIndex = next;
		pendingArchiveId = null;
		toolbarButtons[next]?.focus();
		liveAnnouncement = `Focused ${vessels[next]?.title ?? ''}.`;
	}

	function confirmArchive(id: string): void {
		vessels = vessels.map((v) => (v.id === id ? { ...v, archived: !v.archived } : v));
		const updated = vessels.find((v) => v.id === id);
		pendingArchiveId = null;
		liveAnnouncement = updated
			? `${updated.title} marked as ${updated.archived ? 'archived in vault' : 'active on plinth'}.`
			: 'Record updated.';
	}

	function openNotesDialog(): void {
		if (dialogEl && !dialogEl.open) {
			dialogEl.showModal();
			liveAnnouncement = `Opened conservation notes for ${activeVessel.title}.`;
		}
	}

	function closeNotesDialog(): void {
		if (dialogEl?.open) {
			dialogEl.close();
			liveAnnouncement = 'Closed conservation notes dialog.';
		}
	}

	const attachSeamMotion: Attachment<HTMLElement> = (node) => {
		const mm = gsap.matchMedia();

		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const ctx = gsap.context(() => {
				gsap.to('[data-gold-seam]', {
					strokeDashoffset: -36,
					duration: 4.2,
					repeat: -1,
					ease: 'none'
				});
			}, node);

			return () => ctx.revert();
		});

		mm.add('(prefers-reduced-motion: reduce)', () => {
			gsap.set(node.querySelectorAll('[data-gold-seam]'), { clearProps: 'strokeDashoffset' });
			return () => {};
		});

		return () => {
			mm.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<section class="wabi-shell" aria-label="Kintsugi Archive accessible ceramic ledger" {@attach attachSeamMotion}>
	<header class="wabi-head">
		<div>
			<span class="kicker">ROVING TABINDEX · NATIVE DIALOG · ARIA-LIVE</span>
			<h1>Kintsugi Archive</h1>
		</div>
		<button type="button" class="dialog-trigger" onclick={openNotesDialog}>
			Kiln Protocol
		</button>
	</header>

	<div class="vessel-toolbar" role="toolbar" aria-label="Ceramic vessels">
		{#each vessels as vessel, idx (vessel.id)}
			<button
				{@attach attachToolbarButton(idx)}
				type="button"
				class={['vessel-tab', { 'is-active': idx === focusedIndex }]}
				tabindex={idx === focusedIndex ? 0 : -1}
				aria-pressed={idx === focusedIndex}
				onclick={() => {
					focusedIndex = idx;
					pendingArchiveId = null;
					liveAnnouncement = `Selected ${vessel.title}.`;
				}}
				onkeydown={(e) => handleToolbarKeydown(e, idx)}
			>
				<span class="acc">{vessel.accession}</span>
				<span class="name">{vessel.title}</span>
			</button>
		{/each}
	</div>

	<main class="vessel-detail">
		<div class="seam-plate" aria-hidden="true">
			<svg viewBox="0 0 260 120" class="seam-svg">
				<path
					d="M 20 88 Q 76 26 130 66 T 240 34"
					fill="none"
					stroke="var(--clay-line)"
					stroke-width="2"
				/>
				<path
					data-gold-seam
					d="M 20 88 Q 76 26 130 66 T 240 34"
					fill="none"
					stroke="var(--gold)"
					stroke-width="2.5"
					stroke-dasharray="18 18"
				/>
			</svg>
		</div>

		<div class="detail-copy">
			<span class="status-tag">{activeVessel.archived ? 'VAULT ARCHIVED' : 'ON PLINTH'}</span>
			<h2>{activeVessel.title}</h2>
			<dl class="meta-grid">
				<div>
					<dt>Kiln Provenance</dt>
					<dd>{activeVessel.kiln}</dd>
				</div>
				<div>
					<dt>Joinery Lacquer</dt>
					<dd>{activeVessel.lacquer}</dd>
				</div>
			</dl>

			<div class="confirm-zone">
				{#if pendingArchiveId === activeVessel.id}
					<button
						type="button"
						class="confirm-yes"
						onclick={() => confirmArchive(activeVessel.id)}
					>
						Confirm {activeVessel.archived ? 'Restore' : 'Archive'}
					</button>
					<button
						type="button"
						class="confirm-cancel"
						onclick={() => {
							pendingArchiveId = null;
							liveAnnouncement = 'Cancelled archive action.';
						}}
					>
						Cancel
					</button>
				{:else}
					<button
						type="button"
						class="archive-btn"
						onclick={() => {
							pendingArchiveId = activeVessel.id;
							liveAnnouncement = `Confirm ${activeVessel.archived ? 'restoring' : 'archiving'} ${activeVessel.title}.`;
						}}
					>
						{activeVessel.archived ? 'Restore to Plinth' : 'Archive Vessel'}
					</button>
				{/if}
			</div>
		</div>
	</main>

	<p class="live-strip" role="status" aria-live="polite">{liveAnnouncement}</p>

	<dialog {@attach attachDialog} class="kiln-dialog" aria-labelledby="kiln-dialog-title">
		<h2 id="kiln-dialog-title">Urushi &amp; Kiln Storage Protocol</h2>
		<p>
			Maintain 55% relative humidity during lacquer curing. Two-step confirmation prevents accidental
			vault state changes without invoking blocking browser alerts.
		</p>
		<button type="button" class="dialog-close" onclick={closeNotesDialog}>Close Protocol</button>
	</dialog>
</section>

<style>
	.wabi-shell {
		--paper: oklch(0.945 0.016 82);
		--stone: oklch(0.905 0.02 78);
		--ink: oklch(0.22 0.018 55);
		--muted: oklch(0.45 0.02 62);
		--gold: oklch(0.66 0.14 78);
		--clay-line: oklch(0.76 0.025 74);

		min-height: 100dvh;
		width: 100%;
		max-width: 100%;
		overflow-x: clip;
		box-sizing: border-box;
		padding: clamp(1rem, 3vw, 2.5rem);
		background: var(--paper);
		color: var(--ink);
		font-family: 'Newsreader Variable', Georgia, serif;
		display: grid;
		grid-template-rows: auto auto 1fr auto;
		gap: clamp(1rem, 2.5vw, 1.75rem);
	}

	.wabi-shell *,
	.wabi-shell *::before,
	.wabi-shell *::after {
		box-sizing: border-box;
	}

	.wabi-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--clay-line);
	}

	.kicker {
		display: block;
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.7rem;
		letter-spacing: 0.11em;
		color: var(--muted);
	}

	h1 {
		margin: 0.2rem 0 0;
		font-size: clamp(1.9rem, 4vw, 2.9rem);
		font-weight: 500;
		line-height: 1.05;
	}

	.dialog-trigger,
	.archive-btn,
	.confirm-yes,
	.confirm-cancel,
	.dialog-close {
		min-height: 44px;
		min-width: 44px;
		padding: 0.6rem 1.05rem;
		border: 1px solid var(--ink);
		background: var(--stone);
		color: var(--ink);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.76rem;
		cursor: pointer;
	}

	.confirm-yes {
		background: var(--ink);
		color: var(--paper);
	}

	.vessel-toolbar {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.6rem;
	}

	.vessel-tab {
		min-height: 54px;
		min-width: 44px;
		padding: 0.75rem 1rem;
		border: 1px solid var(--clay-line);
		background: var(--stone);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.15rem;
		text-align: left;
		cursor: pointer;
	}

	.vessel-tab.is-active {
		border-color: var(--gold);
		background: var(--paper);
		box-shadow: inset 0 -3px 0 var(--gold);
	}

	.acc {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.name {
		font-size: 1.08rem;
	}

	.vessel-detail {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
		padding: clamp(1.1rem, 2.6vw, 2rem);
		background: var(--stone);
		border: 1px solid var(--clay-line);
		align-content: start;
	}

	.seam-plate {
		background: var(--paper);
		border: 1px solid var(--clay-line);
		padding: 0.75rem;
	}

	.seam-svg {
		display: block;
		width: 100%;
		max-height: 150px;
	}

	.detail-copy {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.status-tag {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--gold);
	}

	h2 {
		margin: 0;
		font-size: clamp(1.5rem, 3vw, 2.2rem);
		font-weight: 500;
	}

	.meta-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
		padding-block: 0.75rem;
		border-block: 1px solid var(--clay-line);
	}

	.meta-grid dt {
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.meta-grid dd {
		margin: 0.2rem 0 0;
		font-size: 0.98rem;
	}

	.confirm-zone {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
	}

	.live-strip {
		margin: 0;
		padding: 0.75rem 1rem;
		background: var(--stone);
		border-left: 3px solid var(--gold);
		font-family: 'JetBrains Mono Variable', ui-monospace, monospace;
		font-size: 0.76rem;
		color: var(--ink);
	}

	.kiln-dialog {
		max-width: min(92vw, 30rem);
		padding: 1.5rem;
		border: 1px solid var(--ink);
		background: var(--paper);
		color: var(--ink);
	}

	.kiln-dialog::backdrop {
		background: oklch(0.15 0.01 60 / 0.55);
	}

	.dialog-trigger:focus-visible,
	.vessel-tab:focus-visible,
	.archive-btn:focus-visible,
	.confirm-yes:focus-visible,
	.confirm-cancel:focus-visible,
	.dialog-close:focus-visible {
		outline: 2px solid var(--gold);
		outline-offset: 2px;
	}

	@media (hover: hover) and (pointer: fine) {
		.dialog-trigger:hover,
		.archive-btn:hover {
			background: var(--ink);
			color: var(--paper);
		}
	}

	@media (min-width: 768px) {
		.vessel-toolbar {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.vessel-detail {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
			align-items: center;
		}
	}
</style>
