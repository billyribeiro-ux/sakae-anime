<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { CustomEase } from 'gsap/CustomEase';
	import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
	import { SplitText } from 'gsap/SplitText';

	type CharsetMode = 'upperCase' | 'XO' | '01' | 'lowerCase';
	type EaseId = 'swissSnap' | 'detentStep' | 'pressImpact';

	interface DispatchItem {
		id: string;
		index: string;
		city: string;
		code: string;
		coords: string;
		headline: string;
		deck: string;
		route: string;
		checksum: string;
		baud: string;
		desk: string;
		edition: string;
	}

	interface EaseOption {
		id: EaseId;
		label: string;
		curve: string;
		note: string;
	}

	const DISPATCHES: readonly DispatchItem[] = [
		{
			id: 'zurich',
			index: '01',
			city: 'ZÜRICH',
			code: 'ZRH-4719-AX',
			coords: '47.3769°N 08.5417°E',
			headline: 'PRECISION TYPE IN MOTION ACROSS THE ALPINE WIRE',
			deck: 'Automated phototypesetting relays synchronized across four cantonal clearing houses at sub-millisecond cadence.',
			route: 'ZRH → BSL → GVA',
			checksum: '0x9F4A·E201',
			baud: '9600 BD / FSK',
			desk: 'CLEARING DESK IV',
			edition: 'MORNING EDITION · NO. 412'
		},
		{
			id: 'basel',
			index: '02',
			city: 'BASEL',
			code: 'BSL-8830-KP',
			coords: '47.5596°N 07.5886°E',
			headline: 'GRID DISCIPLINE GOVERNS EVERY TELEGRAPH SIGNAL',
			deck: 'Modular twelve-column specimen sheets transmitted over copper trunk lines with zero kerning drift.',
			route: 'BSL → STR → ZRH',
			checksum: '0x7C1B·A890',
			baud: '4800 BD / TDM',
			desk: 'TYPE FOUNDRY II',
			edition: 'NOON WIRE · NO. 413'
		},
		{
			id: 'geneva',
			index: '03',
			city: 'GENÈVE',
			code: 'GVA-2041-MN',
			coords: '46.2044°N 06.1432°E',
			headline: 'CHRONOMETRIC PULSES CALIBRATE CONTINENTAL PRESSES',
			deck: 'Observatory atomic ticks drive simultaneous headline lockup across European diplomatic bulletins.',
			route: 'GVA → BRN → MIL',
			checksum: '0x4E8D·C317',
			baud: '19200 BD / QAM',
			desk: 'HOROLOGY BUREAU',
			edition: 'EVENING DISPATCH · NO. 414'
		},
		{
			id: 'bern',
			index: '04',
			city: 'BERN',
			code: 'BRN-6512-VR',
			coords: '46.9480°N 07.4474°E',
			headline: 'ARCHIVAL PAPER MEETS KINETIC OPTICAL COMPOSING',
			deck: 'High-contrast carbon matrices etched onto 180gsm rag stock directly from live cipher streams.',
			route: 'BRN → ZRH → LUG',
			checksum: '0xB30F·7742',
			baud: '14400 BD / SYNC',
			desk: 'FEDERAL ARCHIVE',
			edition: 'NIGHT TELETYPE · NO. 415'
		}
	];

	const EASE_OPTIONS: readonly EaseOption[] = [
		{
			id: 'swissSnap',
			label: 'Swiss Snap',
			curve: 'M0,0 C0.12,0.88 0.18,1 1,1',
			note: 'Immediate punch, razor settle'
		},
		{
			id: 'detentStep',
			label: 'Escapement',
			curve: 'M0,0 C0.14,0 0.24,0.62 0.44,0.68 0.64,0.74 0.72,1 1,1',
			note: 'Two-stage mechanical catch'
		},
		{
			id: 'pressImpact',
			label: 'Platen Lock',
			curve: 'M0,0 C0.08,0.96 0.26,1.06 0.56,1 0.78,0.97 0.88,1 1,1',
			note: 'Letterpress impulse & lock'
		}
	];

	const CHARSET_OPTIONS: readonly { id: CharsetMode; label: string }[] = [
		{ id: 'upperCase', label: 'A–Z' },
		{ id: '01', label: '01' },
		{ id: 'XO', label: 'XO' },
		{ id: 'lowerCase', label: 'a–z' }
	];

	let activeIndex = $state(0);
	let charsetMode = $state<CharsetMode>('upperCase');
	let easeId = $state<EaseId>('swissSnap');
	let isPlaying = $state(true);
	let progress = $state(0);
	let charCount = $state(0);
	let lineCount = $state(0);
	let easeSvgPath = $state('M0,48 C14,6 22,0 120,0');
	let pulsePhase = $state(0);
	let reducedMotion = $state(false);

	const activeDispatch = $derived(DISPATCHES[activeIndex] ?? DISPATCHES[0]);
	const activeEaseMeta = $derived(EASE_OPTIONS.find((e) => e.id === easeId) ?? EASE_OPTIONS[0]);

	interface EngineHandle {
		playDispatch: (idx: number, mode: CharsetMode, ease: EaseId) => void;
		togglePlay: () => void;
		scrub: (val: number) => void;
		replay: () => void;
	}

	let engine: EngineHandle | null = null;

	const attachWireStage: Attachment<HTMLElement> = (rootEl) => {
		gsap.registerPlugin(SplitText, ScrambleTextPlugin, CustomEase);
		gsap.ticker.wake();

		for (const opt of EASE_OPTIONS) {
			CustomEase.create(opt.id, opt.curve);
		}

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const headlineEl = rootEl.querySelector<HTMLElement>('[data-wire-headline]');
		const deckEl = rootEl.querySelector<HTMLElement>('[data-wire-deck]');
		const codeEl = rootEl.querySelector<HTMLElement>('[data-wire-code]');
		const coordsEl = rootEl.querySelector<HTMLElement>('[data-wire-coords]');
		const editionEl = rootEl.querySelector<HTMLElement>('[data-wire-edition]');
		const routeEl = rootEl.querySelector<HTMLElement>('[data-wire-route]');
		const checksumEl = rootEl.querySelector<HTMLElement>('[data-wire-checksum]');
		const baudEl = rootEl.querySelector<HTMLElement>('[data-wire-baud]');
		const deskEl = rootEl.querySelector<HTMLElement>('[data-wire-desk]');
		const ruleEl = rootEl.querySelector<HTMLElement>('[data-wire-rule]');
		const scanBarEl = rootEl.querySelector<HTMLElement>('[data-wire-scan]');

		let headlineSplit: SplitText | null = null;
		let deckSplit: SplitText | null = null;
		let mainTl: gsap.core.Timeline | null = null;
		let ambientTween: gsap.core.Tween | null = null;

		const ctx = gsap.context(() => {
			const updateEaseSvg = (id: EaseId) => {
				const raw = CustomEase.getSVGData(id, { width: 120, height: 48 });
				if (raw) {
					easeSvgPath = raw;
				}
			};

			const buildAndPlay = (idx: number, mode: CharsetMode, selectedEase: EaseId) => {
				const item = DISPATCHES[idx] ?? DISPATCHES[0];
				updateEaseSvg(selectedEase);

				if (mainTl) {
					mainTl.kill();
					mainTl = null;
				}
				if (headlineSplit) {
					headlineSplit.revert();
					headlineSplit = null;
				}
				if (deckSplit) {
					deckSplit.revert();
					deckSplit = null;
				}

				if (headlineEl) headlineEl.textContent = item.headline;
				if (deckEl) deckEl.textContent = item.deck;

				if (reducedMotion) {
					if (codeEl) codeEl.textContent = item.code;
					if (coordsEl) coordsEl.textContent = item.coords;
					if (editionEl) editionEl.textContent = item.edition;
					if (routeEl) routeEl.textContent = item.route;
					if (checksumEl) checksumEl.textContent = item.checksum;
					if (baudEl) baudEl.textContent = item.baud;
					if (deskEl) deskEl.textContent = item.desk;
					if (ruleEl) gsap.set(ruleEl, { scaleX: 1 });
					charCount = item.headline.replace(/\s+/g, '').length;
					lineCount = 3;
					progress = 1;
					isPlaying = false;
					return;
				}

				if (headlineEl) {
					headlineSplit = SplitText.create(headlineEl, {
						type: 'lines,chars',
						mask: 'lines',
						linesClass: 'wire-line',
						charsClass: 'wire-char'
					});
					charCount = headlineSplit.chars.length;
					lineCount = headlineSplit.lines.length;
				}

				if (deckEl) {
					deckSplit = SplitText.create(deckEl, {
						type: 'lines',
						mask: 'lines',
						linesClass: 'deck-line'
					});
				}

				mainTl = gsap.timeline({
					defaults: { ease: selectedEase },
					onUpdate: () => {
						if (mainTl) {
							progress = mainTl.progress();
						}
					},
					onComplete: () => {
						isPlaying = false;
					}
				});

				isPlaying = true;
				progress = 0;

				if (ruleEl) {
					mainTl.fromTo(
						ruleEl,
						{ scaleX: 0, transformOrigin: 'left center' },
						{ scaleX: 1, duration: 0.55, ease: selectedEase },
						0
					);
				}

				if (headlineSplit && headlineSplit.chars.length > 0) {
					mainTl.from(
						headlineSplit.chars,
						{
							yPercent: 112,
							opacity: 0,
							duration: 0.56,
							stagger: { each: 0.011, from: 'start' },
							ease: selectedEase
						},
						0.02
					);
				}

				if (deckSplit && deckSplit.lines.length > 0) {
					mainTl.from(
						deckSplit.lines,
						{
							yPercent: 105,
							opacity: 0,
							duration: 0.52,
							stagger: 0.06,
							ease: selectedEase
						},
						0.18
					);
				}

				const scrambleTargets: Array<[HTMLElement | null, string, number, number]> = [
					[codeEl, item.code, 0.9, 0.0],
					[coordsEl, item.coords, 1.1, 0.08],
					[editionEl, item.edition, 1.0, 0.14],
					[routeEl, item.route, 0.95, 0.22],
					[checksumEl, item.checksum, 1.25, 0.28],
					[baudEl, item.baud, 1.0, 0.34],
					[deskEl, item.desk, 1.05, 0.4]
				];

				for (const [el, text, dur, at] of scrambleTargets) {
					if (!el) continue;
					mainTl.to(
						el,
						{
							duration: dur,
							scrambleText: {
								text,
								chars: mode,
								speed: 0.55,
								revealDelay: 0.12
							}
						},
						at
					);
				}
			};

			if (!reducedMotion && scanBarEl) {
				ambientTween = gsap.to(scanBarEl, {
					xPercent: 100,
					duration: 3.6,
					ease: 'none',
					repeat: -1,
					onUpdate: () => {
						if (ambientTween) {
							pulsePhase = Math.round(ambientTween.progress() * 100);
						}
					}
				});
			}

			engine = {
				playDispatch: (idx, mode, selectedEase) => {
					buildAndPlay(idx, mode, selectedEase);
				},
				togglePlay: () => {
					if (!mainTl || reducedMotion) return;
					if (mainTl.isActive()) {
						mainTl.pause();
						isPlaying = false;
					} else {
						if (mainTl.progress() >= 0.995) {
							mainTl.restart();
						} else {
							mainTl.play();
						}
						isPlaying = true;
					}
				},
				scrub: (val) => {
					if (!mainTl || reducedMotion) return;
					mainTl.pause();
					mainTl.progress(val);
					progress = val;
					isPlaying = false;
				},
				replay: () => {
					buildAndPlay(activeIndex, charsetMode, easeId);
				}
			};

			buildAndPlay(activeIndex, charsetMode, easeId);
		}, rootEl);

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			engine?.replay();
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			mq.removeEventListener('change', onMotionChange);
			engine = null;
			if (ambientTween) {
				ambientTween.kill();
				ambientTween = null;
			}
			if (mainTl) {
				mainTl.kill();
				mainTl = null;
			}
			if (headlineSplit) {
				headlineSplit.revert();
				headlineSplit = null;
			}
			if (deckSplit) {
				deckSplit.revert();
				deckSplit = null;
			}
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};

	function selectDispatch(idx: number) {
		activeIndex = idx;
		engine?.playDispatch(idx, charsetMode, easeId);
	}

	function selectCharset(mode: CharsetMode) {
		charsetMode = mode;
		engine?.playDispatch(activeIndex, mode, easeId);
	}

	function selectEase(id: EaseId) {
		easeId = id;
		engine?.playDispatch(activeIndex, charsetMode, id);
	}

	function handleScrub(ev: Event) {
		const input = ev.currentTarget as HTMLInputElement;
		const val = Number.parseFloat(input.value);
		if (!Number.isNaN(val)) {
			engine?.scrub(val);
		}
	}
</script>

<main class="broadsheet" {@attach attachWireStage}>
	<!-- Swiss Editorial Masthead with Inline Cantonal Wire Tabs -->
	<header class="masthead">
		<div class="masthead-brand">
			<span class="reg-mark" aria-hidden="true"></span>
			<span class="brand-name">BÜRO LINDNER</span>
			<span class="brand-city mono">ZÜRICH WIRE ARCHIVE</span>
		</div>

		<div class="dispatch-tabs" role="tablist" aria-label="Cantonal wire bureaus">
			{#each DISPATCHES as item, idx (item.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeIndex === idx}
					class={['tab-btn mono', { 'is-active': activeIndex === idx }]}
					onclick={() => selectDispatch(idx)}
				>
					<span class="tab-idx">{item.index}</span>
					<span>{item.city}</span>
				</button>
			{/each}
		</div>

		<div class="masthead-meta mono">
			<span class="signal-dot" aria-hidden="true"></span>
			<span>SYNC {String(pulsePhase).padStart(2, '0')}%</span>
		</div>
	</header>

	<div class="scan-track" aria-hidden="true">
		<div class="scan-bar" data-wire-scan></div>
	</div>

	<!-- Full-Width Broadsheet Hero Spread -->
	<article class="broadsheet-body">
		<div class="wire-kicker-row mono">
			<div class="kicker-cell">
				<span class="kicker-label">WIRE CODE</span>
				<span class="kicker-value" data-wire-code>{activeDispatch.code}</span>
			</div>
			<div class="kicker-cell">
				<span class="kicker-label">STATION</span>
				<span class="kicker-value" data-wire-coords>{activeDispatch.coords}</span>
			</div>
			<div class="kicker-cell">
				<span class="kicker-label">EDITION</span>
				<span class="kicker-value" data-wire-edition>{activeDispatch.edition}</span>
			</div>
			<div class="kicker-cell">
				<span class="kicker-label">COMPOSITION</span>
				<span class="kicker-value">{charCount} GLYPHS · {lineCount} LINES</span>
			</div>
		</div>

		<div class="headline-stage">
			<h1 class="wire-headline" data-wire-headline>{activeDispatch.headline}</h1>
		</div>

		<div class="vermilion-rule" data-wire-rule aria-hidden="true"></div>

		<!-- Three-Column Swiss Broadsheet Folio -->
		<section class="folio-columns" aria-label="Wire Dispatch Analysis and Press Controls">
			<div class="folio-col col-lead">
				<p class="wire-deck" data-wire-deck>{activeDispatch.deck}</p>

				<dl class="telemetry-grid mono">
					<div class="tele-row">
						<dt>TRUNK ROUTE</dt>
						<dd data-wire-route>{activeDispatch.route}</dd>
					</div>
					<div class="tele-row">
						<dt>CHECKSUM</dt>
						<dd data-wire-checksum>{activeDispatch.checksum}</dd>
					</div>
					<div class="tele-row">
						<dt>MODULATION</dt>
						<dd data-wire-baud>{activeDispatch.baud}</dd>
					</div>
					<div class="tele-row">
						<dt>ORIGIN DESK</dt>
						<dd data-wire-desk>{activeDispatch.desk}</dd>
					</div>
				</dl>
			</div>

			<div class="folio-col col-curve">
				<div class="col-head">
					<span class="kicker-label">ESCAPEMENT PROFILE</span>
					<span class="mono vermilion">{activeEaseMeta.label}</span>
				</div>
				<svg class="curve-svg" viewBox="-4 -4 128 56" role="img" aria-label="Platen escapement curve">
					<line x1="0" y1="48" x2="120" y2="48" class="curve-axis" />
					<line x1="0" y1="0" x2="0" y2="48" class="curve-axis" />
					<line x1="0" y1="48" x2="120" y2="0" class="curve-linear" />
					<path d={easeSvgPath} class="curve-stroke" />
				</svg>
				<p class="curve-note">{activeEaseMeta.note}</p>

				<div class="ease-row">
					{#each EASE_OPTIONS as opt (opt.id)}
						<button
							type="button"
							class={['ease-btn mono', { 'is-active': easeId === opt.id }]}
							onclick={() => selectEase(opt.id)}
						>
							{opt.label}
						</button>
					{/each}
				</div>
			</div>

			<div class="folio-col col-press">
				<div class="col-head">
					<span class="kicker-label">TELETYPE ALPHABET</span>
					<span class="mono">{charsetMode.toUpperCase()}</span>
				</div>
				<div class="segmented-row">
					{#each CHARSET_OPTIONS as opt (opt.id)}
						<button
							type="button"
							class={['seg-btn mono', { 'is-active': charsetMode === opt.id }]}
							onclick={() => selectCharset(opt.id)}
						>
							{opt.label}
						</button>
					{/each}
				</div>

				<div class="col-head">
					<span class="kicker-label">PLATEN CADENCE</span>
					<span class="mono vermilion">{Math.round(progress * 100)}%</span>
				</div>
				<label class="scrubber-wrap">
					<span class="sr-only">Scrub dispatch playback</span>
					<input
						type="range"
						min="0"
						max="1"
						step="0.005"
						value={progress}
						oninput={handleScrub}
						class="scrubber"
					/>
				</label>

				<div class="transport-row">
					<button type="button" class="action-btn primary mono" onclick={() => engine?.replay()}>
						RETRANSMIT
					</button>
					<button type="button" class="action-btn mono" onclick={() => engine?.togglePlay()}>
						{isPlaying ? 'HOLD' : 'RESUME'}
					</button>
				</div>
			</div>
		</section>
	</article>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.955 0.011 86);
		color: oklch(0.165 0.008 260);
		font-family: 'Helvetica Neue', 'Inter', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.broadsheet {
		--paper: oklch(0.955 0.011 86);
		--paper-alt: oklch(0.925 0.012 85);
		--ink: oklch(0.165 0.008 260);
		--muted: oklch(0.45 0.01 260);
		--vermilion: oklch(0.56 0.21 28);
		--line: oklch(0.165 0.008 260 / 0.16);
		--line-strong: oklch(0.165 0.008 260 / 0.34);

		min-height: 100dvh;
		width: 100%;
		background: var(--paper);
		color: var(--ink);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.broadsheet *,
	.broadsheet *::before,
	.broadsheet *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.vermilion {
		color: var(--vermilion);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	.masthead {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.1rem;
		border-bottom: 1px solid var(--ink);
	}

	.masthead-brand {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.reg-mark {
		width: 0.65rem;
		height: 0.65rem;
		background: var(--vermilion);
	}

	.brand-name {
		font-size: 0.82rem;
		font-weight: 800;
		letter-spacing: 0.14em;
	}

	.brand-city {
		display: none;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.dispatch-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.tab-btn {
		min-height: 44px;
		padding: 0.4rem 0.72rem;
		border: 1px solid var(--line-strong);
		background: transparent;
		color: var(--ink);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		cursor: pointer;
	}

	.tab-idx {
		color: var(--vermilion);
	}

	.tab-btn.is-active {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}

	.tab-btn.is-active .tab-idx {
		color: oklch(0.75 0.17 30);
	}

	.masthead-meta {
		display: none;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.signal-dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--vermilion);
	}

	.scan-track {
		position: relative;
		height: 2px;
		background: var(--line);
		overflow: hidden;
	}

	.scan-bar {
		position: absolute;
		top: 0;
		left: -25%;
		width: 25%;
		height: 100%;
		background: var(--vermilion);
	}

	.broadsheet-body {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 1.25rem 1.1rem 2rem;
		gap: 1.25rem;
		max-width: 1440px;
		width: 100%;
		margin-inline: auto;
	}

	.wire-kicker-row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--line);
	}

	.kicker-cell {
		display: flex;
		flex-direction: column;
		gap: 0.18rem;
	}

	.kicker-label {
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		color: var(--muted);
		font-weight: 700;
	}

	.kicker-value {
		font-size: 0.72rem;
		font-weight: 700;
	}

	.headline-stage {
		padding: 0.5rem 0;
	}

	.wire-headline {
		margin: 0;
		font-size: clamp(2.1rem, 6.2vw, 5.1rem);
		line-height: 0.96;
		letter-spacing: -0.035em;
		font-weight: 800;
		text-transform: uppercase;
		max-width: 18ch;
	}

	.vermilion-rule {
		height: 4px;
		background: var(--vermilion);
		width: 100%;
	}

	.folio-columns {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.5rem;
		padding-top: 0.5rem;
	}

	.folio-col {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.wire-deck {
		margin: 0;
		font-size: clamp(1rem, 1.5vw, 1.22rem);
		line-height: 1.5;
		color: var(--ink);
		font-weight: 500;
	}

	.telemetry-grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
		padding-top: 0.85rem;
		border-top: 1px solid var(--line);
	}

	.tele-row dt {
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
		margin-bottom: 0.15rem;
	}

	.tele-row dd {
		margin: 0;
		font-size: 0.74rem;
		font-weight: 700;
	}

	.col-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		font-size: 0.66rem;
		font-weight: 700;
	}

	.curve-svg {
		width: 100%;
		height: 86px;
		background: var(--paper-alt);
		border: 1px solid var(--line);
		padding: 0.4rem;
	}

	.curve-axis {
		stroke: var(--line-strong);
		stroke-width: 1;
	}

	.curve-linear {
		stroke: var(--line);
		stroke-width: 1;
		stroke-dasharray: 3 3;
	}

	.curve-stroke {
		fill: none;
		stroke: var(--vermilion);
		stroke-width: 2.2;
	}

	.curve-note {
		margin: 0;
		font-size: 0.76rem;
		color: var(--muted);
	}

	.ease-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.segmented-row {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.35rem;
	}

	.transport-row {
		display: grid;
		grid-template-columns: 1.25fr 1fr;
		gap: 0.45rem;
	}

	.ease-btn,
	.seg-btn,
	.action-btn {
		min-height: 44px;
		padding: 0.45rem 0.5rem;
		border: 1px solid var(--line-strong);
		background: transparent;
		color: var(--ink);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		cursor: pointer;
	}

	.ease-btn.is-active,
	.seg-btn.is-active,
	.action-btn.primary {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}

	.scrubber-wrap {
		display: flex;
		align-items: center;
		min-height: 36px;
	}

	.scrubber {
		width: 100%;
		accent-color: var(--vermilion);
		cursor: pointer;
	}

	@media (hover: hover) and (pointer: fine) {
		.tab-btn:not(.is-active):hover,
		.ease-btn:not(.is-active):hover,
		.seg-btn:not(.is-active):hover,
		.action-btn:not(.primary):hover {
			border-color: var(--vermilion);
			background: var(--paper-alt);
		}
	}

	@media (min-width: 900px) {
		.masthead {
			padding: 0.9rem 2.25rem;
		}

		.brand-city,
		.masthead-meta {
			display: inline-flex;
		}

		.broadsheet-body {
			padding: 1.75rem 2.25rem 2.25rem;
			gap: 1.6rem;
		}

		.wire-kicker-row {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.folio-columns {
			grid-template-columns: 1.35fr 1fr 1fr;
			gap: 2.25rem;
		}

		.col-curve,
		.col-press {
			border-left: 1px solid var(--line);
			padding-left: 2rem;
		}
	}
</style>
