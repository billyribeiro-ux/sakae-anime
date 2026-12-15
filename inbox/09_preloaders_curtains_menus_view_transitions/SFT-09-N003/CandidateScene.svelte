<script lang="ts">
	import '@fontsource/cormorant-garamond/500.css';
	import '@fontsource/cormorant-garamond/600-italic.css';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface MarbleRoom {
		id: string;
		code: string;
		title: string;
		stone: string;
		wing: string;
		lux: string;
		notes: string;
	}

	const ROOMS: MarbleRoom[] = [
		{ id: 'gm-01', code: 'SALA I · CARRARA', title: 'Galleria dell’Alba', stone: 'Statuario Venato', wing: 'East Clerestory', lux: '185 lx', notes: 'An oblique specular light-sweep glides diagonally across honed marble slabs as visitors transition between museum wings.' },
		{ id: 'gm-02', code: 'SALA II · SIENA', title: 'Chiostro Dorato', stone: 'Giallo Antico', wing: 'South Loggia', lux: '210 lx', notes: 'Warm ochre limestone veins catch a calibrated 42-degree beam sweep before unveiling the next sculptural room.' },
		{ id: 'gm-03', code: 'SALA III · VERONA', title: 'Rotonda Calcare', stone: 'Rosso Ammonitico', wing: 'North Vault', lux: '160 lx', notes: 'Diffused skylight refraction washes over carved fossiliferous stone with zero harsh luminance jump.' }
	];

	let activeRoom = $state(0);
	let sweeping = $state(false);
	let reducedMotion = $state(false);
	let beamEl: HTMLElement | null = null;

	const currentRoom = $derived(ROOMS[activeRoom] ?? ROOMS[0]);

	function sweepToRoom(idx: number) {
		if (idx === activeRoom || sweeping) return;
		if (reducedMotion || !beamEl) {
			activeRoom = idx;
			return;
		}
		sweeping = true;
		const tl = gsap.timeline({
			onComplete: () => {
				sweeping = false;
			}
		});
		tl.fromTo(beamEl, { xPercent: -130 }, {
			xPercent: 0,
			duration: 0.42,
			ease: 'power2.in',
			onComplete: () => {
				activeRoom = idx;
			}
		}).to(beamEl, { xPercent: 140, duration: 0.52, ease: 'power3.out' });
	}

	const attachSweepRig: Attachment<HTMLElement> = (node) => {
		beamEl = node.querySelector<HTMLElement>('[data-light-beam]');
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', onMotion);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', onMotion);
				beamEl = null;
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		const ctx = gsap.context(() => {
			if (beamEl) {
				gsap.fromTo(
					beamEl,
					{ xPercent: -125 },
					{ xPercent: 135, duration: 2.9, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.6 }
				);
			}
		}, node);

		return () => {
			mq.removeEventListener('change', onMotion);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			beamEl = null;
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
		};
	};
</script>

<div class="marmo-root" {@attach attachSweepRig}>
	<header class="marmo-bar">
		<div class="brand">
			<span class="seal" aria-hidden="true"></span>
			<div>
				<span class="brand-name">Galleria Marmo</span>
				<span class="brand-sub">SCULPTURAL WING · CARRARA</span>
			</div>
		</div>
		<div class="hud">
			<span class="chip">{currentRoom.lux}</span>
			<span class="chip warm">{currentRoom.code}</span>
		</div>
	</header>

	<main class="marmo-main">
		<div class="marmo-grid">
			<div class="copy-col">
				<span class="kicker">CLERESTORY OPTICS · SPECULAR LIGHT-SWEEP TRANSITION</span>
				<h1 class="marmo-h1">
					Raking<br />
					<em>Light Sweep</em><br />
					Galleries.
				</h1>
				<p class="marmo-lead">
					Transition between Carrara and Siena stone rooms via a specular diagonal light-sweep
					curtain—modeling architectural sunbeams traversing honed alabaster surfaces.
				</p>

				<div class="room-tabs" role="group" aria-label="Select gallery room">
					{#each ROOMS as rm, idx (rm.id)}
						{const isCurrent = $derived(idx === activeRoom)}
						<button
							type="button"
							class={['rm-btn', { active: isCurrent }]}
							onclick={() => sweepToRoom(idx)}
							aria-pressed={isCurrent}
						>
							0{idx + 1} · {rm.wing.split(' ')[0]}
						</button>
					{/each}
				</div>

				<dl class="specs">
					<div><dt>GALLERY</dt><dd>{currentRoom.title}</dd></div>
					<div><dt>STONE</dt><dd>{currentRoom.stone}</dd></div>
					<div><dt>WING</dt><dd>{currentRoom.wing}</dd></div>
					<div><dt>ILLUMINANCE</dt><dd>{currentRoom.lux}</dd></div>
				</dl>
			</div>

			<div class="room-stage">
				<div class="marble-plate">
					<div class="plate-head">
						<span>{currentRoom.code}</span>
						<span>{currentRoom.stone.toUpperCase()}</span>
					</div>
					<div class="arch-art" aria-hidden="true">
						<svg viewBox="0 0 420 240" class="arch-svg">
							<rect width="420" height="240" fill="oklch(89% 0.018 82)" />
							<path d="M90 240 V110 A120 100 0 0 1 330 110 V240 Z" fill="oklch(82% 0.022 76)" stroke="oklch(52% 0.09 62)" stroke-width="1.5" />
							<path d="M135 240 V128 A75 68 0 0 1 285 128 V240 Z" fill="oklch(93% 0.014 84)" />
						</svg>
					</div>
					<div class="plate-foot">
						<h2>{currentRoom.title}</h2>
						<p>{currentRoom.notes}</p>
					</div>
					<div class="light-beam" data-light-beam aria-hidden="true"></div>
				</div>
			</div>
		</div>
	</main>
</div>

<style>
	.marmo-root {
		--bg: oklch(94.8% 0.014 84);
		--panel: oklch(91% 0.017 80);
		--ink: oklch(20% 0.018 55);
		--ink-muted: oklch(44% 0.018 60);
		--bronze: oklch(52% 0.09 62);
		--rule: oklch(20% 0.018 55 / 0.16);
		--font-serif: 'Cormorant Garamond', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
		--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace;

		min-height: 100dvh;
		width: 100%;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--font-sans);
		overflow-x: clip;
	}

	.marmo-bar {
		position: sticky;
		top: 0;
		z-index: 30;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0 1rem;
		background: oklch(94.8% 0.014 84 / 0.92);
		border-bottom: 1px solid var(--rule);
		contain: layout;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.seal {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		border: 1.5px solid var(--bronze);
		flex-shrink: 0;
	}

	.brand-name {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.3rem;
		font-weight: 600;
		line-height: 1;
	}

	.brand-sub {
		display: none;
		font-family: var(--font-mono);
		font-size: 0.58rem;
		color: var(--ink-muted);
	}

	.hud {
		display: flex;
		gap: 0.45rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.64rem;
		padding: 0.28rem 0.55rem;
		border: 1px solid var(--rule);
		background: var(--panel);
	}

	.chip.warm {
		border-color: var(--bronze);
		color: var(--bronze);
	}

	.marmo-main {
		padding: 1.5rem 1rem 3rem;
	}

	.marmo-grid {
		max-width: 1360px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.75rem;
		align-items: start;
	}

	.copy-col {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		contain: layout;
	}

	.kicker {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		letter-spacing: 0.14em;
		color: var(--bronze);
	}

	.marmo-h1 {
		margin: 0;
		font-family: var(--font-serif);
		font-weight: 500;
		font-size: clamp(2.7rem, 6.2vw, 5.1rem);
		line-height: 0.95;
		min-height: 2.85em;
	}

	.marmo-h1 em {
		font-style: italic;
		color: var(--bronze);
	}

	.marmo-lead {
		margin: 0;
		max-width: 46ch;
		min-height: 4.8em;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.room-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.rm-btn {
		min-height: 44px;
		padding: 0.6rem 0.95rem;
		border: 1px solid var(--rule);
		background: var(--panel);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		cursor: pointer;
	}

	.rm-btn.active {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--bg);
	}

	.specs {
		margin: 0.25rem 0 0;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.specs dt {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		color: var(--ink-muted);
		margin-bottom: 0.2rem;
	}

	.specs dd {
		margin: 0;
		font-size: 0.85rem;
		font-weight: 600;
	}

	.room-stage {
		border: 1px solid var(--rule);
		background: var(--panel);
		padding: 0.85rem;
	}

	.marble-plate {
		position: relative;
		padding: 1.15rem;
		border: 1px solid var(--rule);
		background: var(--bg);
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		overflow: hidden;
	}

	.plate-head {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 0.64rem;
		color: var(--bronze);
	}

	.arch-art {
		aspect-ratio: 420 / 240;
		border: 1px solid var(--rule);
		overflow: hidden;
	}

	.arch-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.plate-foot h2 {
		margin: 0 0 0.35rem;
		font-family: var(--font-serif);
		font-size: 1.7rem;
		font-weight: 500;
	}

	.plate-foot p {
		margin: 0;
		font-size: 0.86rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.light-beam {
		pointer-events: none;
		position: absolute;
		inset: -20%;
		background: linear-gradient(112deg, transparent 28%, oklch(99% 0.025 82 / 0.82) 48%, oklch(78% 0.1 72 / 0.35) 56%, transparent 72%);
		will-change: transform;
	}

	@media (min-width: 768px) {
		.marmo-bar {
			padding: 0 1.75rem;
		}

		.brand-sub {
			display: block;
		}

		.marmo-main {
			padding: 2rem 1.75rem 3.5rem;
		}

		.specs {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	@media (min-width: 1200px) {
		.marmo-bar {
			padding: 0 2.5rem;
		}

		.marmo-main {
			min-height: calc(100dvh - 60px);
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
		}

		.marmo-grid {
			width: 100%;
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: 3rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.light-beam {
			display: none;
		}
	}
</style>
