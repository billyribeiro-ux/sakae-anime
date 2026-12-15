<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { CustomEase } from 'gsap/CustomEase';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';

	interface BridgeSpan {
		id: string;
		code: string;
		name: string;
		river: string;
		spanM: string;
		clearance: string;
		primaryPath: string;
		tensionPath: string;
	}

	const SPANS: readonly BridgeSpan[] = [
		{
			id: 'viaduct',
			code: 'BR-01',
			name: 'Cable-Stayed Viaduct',
			river: 'RHINE CROSSING · BASEL',
			spanM: '480 M',
			clearance: '68 M',
			primaryPath: 'M40,290 L190,290 L190,90 L214,90 L214,290 L506,290 L506,90 L530,90 L530,290 L680,290',
			tensionPath: 'M70,290 L202,110 L360,290 L518,110 L650,290 M120,290 L202,155 L290,290 M430,290 L518,155 L600,290'
		},
		{
			id: 'arch',
			code: 'BR-02',
			name: 'Parabolic Arch Span',
			river: 'AARE GORGE · BERN',
			spanM: '320 M',
			clearance: '94 M',
			primaryPath: 'M40,240 L680,240 M110,360 Q360,72 610,360',
			tensionPath: 'M180,292 L180,240 M240,214 L240,240 M300,174 L300,240 M360,160 L360,240 M420,174 L420,240 M480,214 L480,240 M540,292 L540,240'
		},
		{
			id: 'cantilever',
			code: 'BR-03',
			name: 'Cantilever Steel Truss',
			river: 'LIMMAT VALLEY · ZÜRICH',
			spanM: '410 M',
			clearance: '54 M',
			primaryPath: 'M40,280 L180,150 L310,235 L410,235 L540,150 L680,280 L40,280',
			tensionPath: 'M120,280 L180,150 L240,280 L310,235 L360,280 L410,235 L480,280 L540,150 L600,280'
		}
	];

	let activeIndex = $state(0);
	let traceProgress = $state(1);
	let showGrid = $state(true);
	let reducedMotion = $state(false);

	const activeSpan = $derived(SPANS[activeIndex] ?? SPANS[0]);

	interface AtlasHandle {
		morphSpan: (idx: number) => void;
		scrub: (v: number) => void;
		replay: () => void;
	}

	let atlas: AtlasHandle | null = null;

	const attachAtlas: Attachment<HTMLElement> = (rootEl) => {
		gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, CustomEase);
		gsap.ticker.wake();
		CustomEase.create('trussSnap', 'M0,0 C0.16,0.88 0.24,1 1,1');

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const primaryEl = rootEl.querySelector<SVGPathElement>('[data-bridge-primary]');
		const tensionEl = rootEl.querySelector<SVGPathElement>('[data-bridge-tension]');
		const drawEls = Array.from(rootEl.querySelectorAll<SVGGeometryElement>('[data-draw]'));

		let drawTl: gsap.core.Timeline | null = null;

		const ctx = gsap.context(() => {
			const playDraw = () => {
				if (drawTl) drawTl.kill();
				if (reducedMotion) {
					gsap.set(drawEls, { drawSVG: '0% 100%' });
					traceProgress = 1;
					return;
				}
				drawTl = gsap.timeline({
					defaults: { ease: 'trussSnap' },
					onUpdate: () => {
						if (drawTl) traceProgress = drawTl.progress();
					}
				});
				drawTl.fromTo(drawEls, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.15, stagger: 0.08 });
			};

			atlas = {
				morphSpan: (idx) => {
					const target = SPANS[idx] ?? SPANS[0];
					if (reducedMotion) {
						primaryEl?.setAttribute('d', target.primaryPath);
						tensionEl?.setAttribute('d', target.tensionPath);
						return;
					}
					if (primaryEl) {
						gsap.to(primaryEl, {
							duration: 0.9,
							ease: 'trussSnap',
							morphSVG: { shape: target.primaryPath, shapeIndex: 'auto' }
						});
					}
					if (tensionEl) {
						gsap.to(tensionEl, {
							duration: 0.9,
							ease: 'trussSnap',
							morphSVG: { shape: target.tensionPath, shapeIndex: 'auto' }
						});
					}
				},
				scrub: (v) => {
					if (!drawTl || reducedMotion) return;
					drawTl.pause();
					drawTl.progress(v);
					traceProgress = v;
				},
				replay: () => playDraw()
			};

			playDraw();
		}, rootEl);

		return () => {
			atlas = null;
			if (drawTl) drawTl.kill();
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};

	function selectSpan(idx: number) {
		activeIndex = idx;
		atlas?.morphSpan(idx);
	}

	function handleScrub(ev: Event) {
		const v = Number.parseFloat((ev.currentTarget as HTMLInputElement).value);
		if (!Number.isNaN(v)) atlas?.scrub(v);
	}
</script>

<main class="bridge-atlas" {@attach attachAtlas}>
	<header class="atlas-bar">
		<div class="firm-mark">
			<span class="brass-dot" aria-hidden="true"></span>
			<span class="firm-name">INGENIEURBÜRO KRAFT</span>
			<span class="firm-city mono">BASEL · STRUCTURAL ATLAS</span>
		</div>

		<div class="span-tabs" role="tablist" aria-label="Bridge typologies">
			{#each SPANS as sp, idx (sp.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeIndex === idx}
					class={['span-btn mono', { 'is-active': activeIndex === idx }]}
					onclick={() => selectSpan(idx)}
				>
					<span>{sp.code}</span>
					<span class="tab-label">{sp.name.split(' ')[0]}</span>
				</button>
			{/each}
		</div>
	</header>

	<section class="elevation-stage" aria-label="Structural Bridge Elevation">
		<div class="elevation-caption">
			<p class="eyebrow mono">{activeSpan.code} · {activeSpan.river}</p>
			<h1 class="span-title">{activeSpan.name}</h1>
		</div>

		<div class="svg-wrap">
			<svg viewBox="0 0 720 420" class="bridge-svg" role="img" aria-label={`Structural elevation for ${activeSpan.name}`}>
				<defs>
					<pattern id="kraft-grid" width="24" height="24" patternUnits="userSpaceOnUse">
						<path d="M 24 0 L 0 0 0 24" fill="none" stroke="oklch(0.77 0.118 82 / 0.1)" stroke-width="0.7" />
					</pattern>
				</defs>
				{#if showGrid}
					<rect width="720" height="420" fill="url(#kraft-grid)" />
				{/if}

				<!-- Datum waterline & abutment foundations -->
				<line x1="20" y1="360" x2="700" y2="360" class="water-datum" data-draw />
				<line x1="20" y1="290" x2="700" y2="290" class="deck-guide" />
				<rect x="28" y="290" width="28" height="70" class="abutment" />
				<rect x="664" y="290" width="28" height="70" class="abutment" />

				<!-- Morphing primary structural span & tension members -->
				<path d={SPANS[0].tensionPath} class="tension-lines" data-bridge-tension data-draw />
				<path d={SPANS[0].primaryPath} class="primary-span" data-bridge-primary data-draw />
			</svg>
		</div>
	</section>

	<footer class="blueprint-footer" aria-label="Elevation Telemetry and Controls">
		<dl class="metrics mono">
			<div>
				<dt>MAIN SPAN</dt>
				<dd class="brass">{activeSpan.spanM}</dd>
			</div>
			<div>
				<dt>CLEARANCE</dt>
				<dd>{activeSpan.clearance}</dd>
			</div>
			<div>
				<dt>DATUM</dt>
				<dd>+0.00 M</dd>
			</div>
		</dl>

		<div class="draft-bar">
			<label class="scrub-ctrl mono">
				<span>INK {Math.round(traceProgress * 100)}%</span>
				<input type="range" min="0" max="1" step="0.005" value={traceProgress} oninput={handleScrub} class="brass-slider" />
			</label>
			<div class="btn-pair">
				<button type="button" class="span-btn primary mono" onclick={() => atlas?.replay()}>
					RE-DRAFT
				</button>
				<button type="button" class={['span-btn mono', { 'is-active': showGrid }]} onclick={() => (showGrid = !showGrid)}>
					GRID
				</button>
			</div>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.17 0.008 75);
		color: oklch(0.92 0.012 85);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.bridge-atlas {
		--concrete: oklch(0.17 0.008 75);
		--deep: oklch(0.14 0.007 75);
		--brass: oklch(0.77 0.118 82);
		--chalk: oklch(0.92 0.012 85);
		--muted: oklch(0.67 0.014 80);
		--line: oklch(0.77 0.118 82 / 0.24);

		min-height: 100dvh;
		width: 100%;
		background: var(--concrete);
		color: var(--chalk);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.bridge-atlas *,
	.bridge-atlas *::before,
	.bridge-atlas *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.brass {
		color: var(--brass);
	}

	.atlas-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.15rem;
		background: var(--deep);
		border-bottom: 1px solid var(--line);
	}

	.firm-mark {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.brass-dot {
		width: 0.55rem;
		height: 0.55rem;
		background: var(--brass);
	}

	.firm-name {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.firm-city {
		display: none;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.span-tabs {
		display: flex;
		gap: 0.3rem;
		flex-wrap: wrap;
	}

	.span-btn {
		min-height: 44px;
		padding: 0.42rem 0.72rem;
		border: 1px solid var(--line);
		background: transparent;
		color: var(--chalk);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		cursor: pointer;
	}

	.span-btn.is-active,
	.span-btn.primary {
		background: var(--brass);
		color: oklch(0.14 0.01 75);
		border-color: var(--brass);
	}

	.elevation-stage {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 1.25rem 1.15rem;
	}

	.elevation-caption {
		width: 100%;
		max-width: 1320px;
		margin-bottom: 0.5rem;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--brass);
		font-weight: 700;
	}

	.span-title {
		margin: 0.2rem 0 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.5rem, 3.8vw, 2.35rem);
	}

	.svg-wrap {
		width: 100%;
		max-width: 980px;
	}

	.bridge-svg {
		width: 100%;
		height: auto;
		display: block;
	}

	.water-datum {
		stroke: oklch(0.77 0.118 82 / 0.45);
		stroke-width: 1.2;
		stroke-dasharray: 6 4;
	}

	.deck-guide {
		stroke: oklch(0.92 0.012 85 / 0.12);
		stroke-width: 1;
	}

	.abutment {
		fill: oklch(0.24 0.01 75);
		stroke: var(--line);
		stroke-width: 1;
	}

	.tension-lines {
		fill: none;
		stroke: var(--brass);
		stroke-width: 1.5;
	}

	.primary-span {
		fill: none;
		stroke: var(--chalk);
		stroke-width: 2.8;
	}

	.blueprint-footer {
		background: var(--deep);
		border-top: 1px solid var(--line);
		padding: 0.9rem 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.metrics {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.metrics dt {
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
		margin-bottom: 0.15rem;
	}

	.metrics dd {
		margin: 0;
		font-size: 0.78rem;
		font-weight: 700;
	}

	.draft-bar {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.scrub-ctrl {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.64rem;
		color: var(--muted);
	}

	.brass-slider {
		flex: 1;
		accent-color: var(--brass);
		cursor: pointer;
	}

	.btn-pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.35rem;
	}

	@media (min-width: 900px) {
		.atlas-bar {
			padding: 0.85rem 2.25rem;
		}

		.firm-city {
			display: inline;
		}

		.elevation-stage {
			padding: 1.75rem 2.25rem;
		}

		.elevation-caption {
			position: absolute;
			top: 1.75rem;
			left: 2.25rem;
			width: auto;
			pointer-events: none;
		}

		.blueprint-footer {
			padding: 0.95rem 2.25rem;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}

		.metrics {
			gap: 2rem;
		}

		.draft-bar {
			flex-direction: row;
			align-items: center;
			gap: 1.25rem;
		}

		.scrub-ctrl {
			width: 220px;
		}

		.btn-pair {
			display: inline-flex;
		}
	}
</style>
