<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { CustomEase } from 'gsap/CustomEase';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';

	interface CalibreSpec {
		id: string;
		code: string;
		name: string;
		subtitle: string;
		frequency: string;
		jewels: string;
		reserve: string;
		outerPath: string;
		innerPath: string;
		calloutA: string;
		calloutB: string;
	}

	const CALIBRES: readonly CalibreSpec[] = [
		{
			id: 'tourbillon',
			code: 'CAL. V-01',
			name: 'Tourbillon Cage',
			subtitle: 'Tri-arm lyre carriage with free-sprung Breguet overcoil',
			frequency: '21,600 VPH',
			jewels: '33 RUBIES',
			reserve: '72 HOURS',
			outerPath:
				'M320,104 C354,104 374,142 396,174 C422,210 468,214 476,256 C484,296 442,324 416,356 C392,386 382,424 344,424 C308,424 294,388 264,370 C232,352 178,358 164,316 C150,276 188,242 206,208 C224,174 234,124 276,110 C292,105 306,104 320,104 Z',
			innerPath:
				'M320,188 C356,188 386,218 386,260 C386,302 356,332 320,332 C284,332 254,302 254,260 C254,218 284,188 320,188 Z',
			calloutA: 'LYRE CARRIAGE · 0.42g TI',
			calloutB: 'FREE-SPRUNG BALANCE · 3.0 Hz'
		},
		{
			id: 'column-wheel',
			code: 'CAL. V-02',
			name: 'Column Wheel',
			subtitle: 'Eight-pillar vertical clutch chronograph ratchet assembly',
			frequency: '36,000 VPH',
			jewels: '41 RUBIES',
			reserve: '60 HOURS',
			outerPath:
				'M320,112 L344,146 L388,128 L392,172 L438,176 L420,218 L460,242 L426,274 L452,314 L408,326 L412,372 L368,364 L350,406 L320,378 L290,406 L272,364 L228,372 L232,326 L188,314 L214,274 L180,242 L220,218 L202,176 L248,172 L252,128 L296,146 Z',
			innerPath:
				'M320,202 L348,214 L368,240 L368,280 L348,306 L320,318 L292,306 L272,280 L272,240 L292,214 Z',
			calloutA: '8-PILLAR RATCHET · HARDENED STEEL',
			calloutB: 'CLUTCH ENGAGEMENT · 0.08mm'
		},
		{
			id: 'moonphase',
			code: 'CAL. V-03',
			name: 'Astronomical Cam',
			subtitle: '122-year perpetual lunar phase snail & twin-hemisphere disc',
			frequency: '28,800 VPH',
			jewels: '37 RUBIES',
			reserve: '84 HOURS',
			outerPath:
				'M320,110 C404,110 470,176 470,260 C470,344 404,410 320,410 C252,410 198,368 182,308 C222,334 282,326 318,288 C354,250 356,188 320,148 C302,128 294,112 320,110 Z',
			innerPath:
				'M320,192 C354,192 380,224 380,260 C380,296 354,328 320,328 C338,306 344,284 344,260 C344,236 338,214 320,192 Z',
			calloutA: 'LUNAR SNAIL CAM · 59-TOOTH',
			calloutB: 'SYNODIC DRIFT · 1 DAY / 122 YR'
		},
		{
			id: 'skeleton',
			code: 'CAL. V-04',
			name: 'Cantilever Bridge',
			subtitle: 'Openworked architectural mainplate with twin-barrel vaults',
			frequency: '28,800 VPH',
			jewels: '29 RUBIES',
			reserve: '96 HOURS',
			outerPath:
				'M208,142 L432,142 C454,142 468,162 458,184 L416,260 L458,336 C468,358 454,378 432,378 L208,378 C186,378 172,358 182,336 L224,260 L182,184 C172,162 186,142 208,142 Z',
			innerPath:
				'M264,212 L376,212 L352,260 L376,308 L264,308 L288,260 Z',
			calloutA: 'BEVELED ANGLAGE · 45° HAND-POLISH',
			calloutB: 'TWIN BARREL VAULT · SERIES COUPLED'
		}
	];

	const DEGREE_TICKS = Array.from({ length: 36 }, (_, i) => {
		const angle = (i * 10 * Math.PI) / 180;
		const isMajor = i % 3 === 0;
		const r1 = isMajor ? 186 : 194;
		const r2 = 204;
		return {
			id: i,
			x1: 320 + Math.cos(angle) * r1,
			y1: 260 + Math.sin(angle) * r1,
			x2: 320 + Math.cos(angle) * r2,
			y2: 260 + Math.sin(angle) * r2,
			isMajor
		};
	});

	let activeIndex = $state(0);
	let drawProgress = $state(1);
	let showGrid = $state(true);
	let showCallouts = $state(true);
	let oscillate = $state(true);
	let totalStrokePx = $state(0);
	let balanceDeg = $state(0);
	let reducedMotion = $state(false);

	const activeCalibre = $derived(CALIBRES[activeIndex] ?? CALIBRES[0]);

	interface BlueprintHandle {
		morphTo: (idx: number) => void;
		scrubDraw: (val: number) => void;
		replayDraw: () => void;
		setOscillate: (enabled: boolean) => void;
	}

	let blueprint: BlueprintHandle | null = null;

	const attachBlueprint: Attachment<HTMLElement> = (rootEl) => {
		gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, CustomEase);
		gsap.ticker.wake();

		CustomEase.create('horologySnap', 'M0,0 C0.18,0.86 0.24,1 1,1');

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const outerEl = rootEl.querySelector<SVGPathElement>('[data-morph-outer]');
		const innerEl = rootEl.querySelector<SVGPathElement>('[data-morph-inner]');
		const balanceGroup = rootEl.querySelector<SVGGElement>('[data-balance-wheel]');
		const drawTargets = Array.from(rootEl.querySelectorAll<SVGGeometryElement>('[data-draw]'));

		let drawTl: gsap.core.Timeline | null = null;
		let balanceTween: gsap.core.Tween | null = null;

		const computeTotalStroke = () => {
			let sum = 0;
			for (const el of drawTargets) {
				sum += DrawSVGPlugin.getLength(el);
			}
			totalStrokePx = Math.round(sum);
		};

		const ctx = gsap.context(() => {
			computeTotalStroke();

			const startBalance = (enabled: boolean) => {
				if (balanceTween) {
					balanceTween.kill();
					balanceTween = null;
				}
				if (!balanceGroup) return;
				if (!enabled || reducedMotion) {
					gsap.set(balanceGroup, { rotation: 0, svgOrigin: '320 260' });
					balanceDeg = 0;
					return;
				}
				const proxy = { deg: -28 };
				balanceTween = gsap.to(proxy, {
					deg: 28,
					duration: 1.15,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1,
					onUpdate: () => {
						balanceDeg = Math.round(proxy.deg);
						gsap.set(balanceGroup, { rotation: proxy.deg, svgOrigin: '320 260' });
					}
				});
			};

			const buildDrawTimeline = () => {
				if (drawTl) {
					drawTl.kill();
					drawTl = null;
				}
				if (reducedMotion) {
					gsap.set(drawTargets, { drawSVG: '0% 100%' });
					drawProgress = 1;
					return;
				}

				drawTl = gsap.timeline({
					defaults: { ease: 'horologySnap' },
					onUpdate: () => {
						if (drawTl) {
							drawProgress = drawTl.progress();
						}
					}
				});

				drawTl.fromTo(
					drawTargets,
					{ drawSVG: '0%' },
					{
						drawSVG: '100%',
						duration: 1.1,
						stagger: 0.055
					},
					0
				);
			};

			blueprint = {
				morphTo: (idx) => {
					const target = CALIBRES[idx] ?? CALIBRES[0];
					if (reducedMotion) {
						outerEl?.setAttribute('d', target.outerPath);
						innerEl?.setAttribute('d', target.innerPath);
						computeTotalStroke();
						return;
					}
					if (outerEl) {
						gsap.to(outerEl, {
							duration: 0.85,
							ease: 'horologySnap',
							morphSVG: { shape: target.outerPath, type: 'rotational', shapeIndex: 'auto' },
							onComplete: computeTotalStroke
						});
					}
					if (innerEl) {
						gsap.to(innerEl, {
							duration: 0.85,
							ease: 'horologySnap',
							morphSVG: { shape: target.innerPath, type: 'rotational', shapeIndex: 'auto' }
						});
					}
				},
				scrubDraw: (val) => {
					if (!drawTl || reducedMotion) return;
					drawTl.pause();
					drawTl.progress(val);
					drawProgress = val;
				},
				replayDraw: () => {
					buildDrawTimeline();
				},
				setOscillate: (enabled) => {
					startBalance(enabled);
				}
			};

			buildDrawTimeline();
			startBalance(oscillate);
		}, rootEl);

		const onMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
			blueprint?.replayDraw();
			blueprint?.setOscillate(oscillate);
		};
		mq.addEventListener('change', onMotionChange);

		return () => {
			mq.removeEventListener('change', onMotionChange);
			blueprint = null;
			if (balanceTween) {
				balanceTween.kill();
				balanceTween = null;
			}
			if (drawTl) {
				drawTl.kill();
				drawTl = null;
			}
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};

	function selectCalibre(idx: number) {
		activeIndex = idx;
		blueprint?.morphTo(idx);
	}

	function handleScrub(ev: Event) {
		const input = ev.currentTarget as HTMLInputElement;
		const val = Number.parseFloat(input.value);
		if (!Number.isNaN(val)) {
			blueprint?.scrubDraw(val);
		}
	}

	function toggleOscillate() {
		oscillate = !oscillate;
		blueprint?.setOscillate(oscillate);
	}
</script>

<main class="drafting-table" {@attach attachBlueprint}>
	<!-- Top Horology Bar with Inline Calibre Tabs -->
	<header class="atelier-bar">
		<div class="brand-lockup">
			<span class="brass-pip" aria-hidden="true"></span>
			<span class="brand-title">HORLOGERIE VALMONT</span>
			<span class="brand-city mono">GENÈVE · ATELIER HAUTE HORLOGERIE</span>
		</div>

		<div class="calibre-tabs" role="tablist" aria-label="Horological calibres">
			{#each CALIBRES as cal, idx (cal.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeIndex === idx}
					class={['cal-tab mono', { 'is-active': activeIndex === idx }]}
					onclick={() => selectCalibre(idx)}
				>
					<span>{cal.code}</span>
				</button>
			{/each}
		</div>

		<div class="bar-osc mono">
			<span>BALANCE {balanceDeg >= 0 ? `+${balanceDeg}` : balanceDeg}°</span>
		</div>
	</header>

	<!-- Full-Bleed Architectural Blueprint Stage -->
	<section class="blueprint-canvas" aria-label="Horological Calibre Blueprint">
		<div class="plate-overlay-title">
			<p class="eyebrow mono">{activeCalibre.code} · ELEVATION PLATE</p>
			<h1 class="calibre-title">{activeCalibre.name}</h1>
			<p class="calibre-sub">{activeCalibre.subtitle}</p>
		</div>

		<div class="svg-stage">
			<svg
				class="blueprint-svg"
				viewBox="0 0 640 520"
				role="img"
				aria-label={`Technical escapement schematic for ${activeCalibre.name}`}
			>
				<defs>
					<pattern id="valmont-grid" width="32" height="32" patternUnits="userSpaceOnUse">
						<path d="M 32 0 L 0 0 0 32" fill="none" stroke="oklch(0.765 0.118 82 / 0.1)" stroke-width="0.75" />
					</pattern>
				</defs>

				{#if showGrid}
					<rect x="0" y="0" width="640" height="520" fill="url(#valmont-grid)" />
					<line x1="320" y1="18" x2="320" y2="502" class="axis-line" />
					<line x1="28" y1="260" x2="612" y2="260" class="axis-line" />
				{/if}

				<circle cx="320" cy="260" r="218" class="ring-outer" data-draw />
				<circle cx="320" cy="260" r="178" class="ring-inner" data-draw />
				<circle cx="320" cy="260" r="134" class="ring-dashed" data-draw />

				<g class="ticks-layer">
					{#each DEGREE_TICKS as tick (tick.id)}
						<line
							x1={tick.x1}
							y1={tick.y1}
							x2={tick.x2}
							y2={tick.y2}
							class={tick.isMajor ? 'tick-major' : 'tick-minor'}
						/>
					{/each}
				</g>

				<path d={CALIBRES[0].outerPath} class="morph-outer" data-morph-outer data-draw />
				<path d={CALIBRES[0].innerPath} class="morph-inner" data-morph-inner data-draw />

				<g data-balance-wheel>
					<circle cx="320" cy="260" r="56" class="balance-rim" data-draw />
					<line x1="264" y1="260" x2="376" y2="260" class="balance-spoke" data-draw />
					<line x1="320" y1="204" x2="320" y2="316" class="balance-spoke" data-draw />
					<path
						d="M320,260 C328,252 338,260 332,272 C324,284 302,282 298,264 C294,242 318,226 340,236 C362,246 364,280 340,296"
						class="hairspring"
						data-draw
					/>
					<circle cx="320" cy="260" r="9" class="jewel-ring" />
					<circle cx="320" cy="260" r="4.5" class="jewel-core" />
				</g>

				<circle cx="320" cy="112" r="5.5" class="jewel-core" />
				<circle cx="468" cy="260" r="5.5" class="jewel-core" />
				<circle cx="172" cy="260" r="5.5" class="jewel-core" />
				<circle cx="320" cy="408" r="5.5" class="jewel-core" />

				{#if showCallouts}
					<g class="callouts">
						<path d="M432,164 L480,108 L616,108" class="leader-line" data-draw />
						<circle cx="432" cy="164" r="3" class="leader-dot" />
						<text x="616" y="98" text-anchor="end" class="callout-text">{activeCalibre.calloutA}</text>

						<path d="M214,354 L162,412 L24,412" class="leader-line" data-draw />
						<circle cx="214" cy="354" r="3" class="leader-dot" />
						<text x="24" y="402" text-anchor="start" class="callout-text">{activeCalibre.calloutB}</text>
					</g>
				{/if}
			</svg>
		</div>
	</section>

	<!-- Architectural Engineering Title-Block Footer -->
	<footer class="title-block" aria-label="Calibre Specifications and Drafting Controls">
		<dl class="spec-strip mono">
			<div class="spec-cell">
				<dt>FREQUENCY</dt>
				<dd>{activeCalibre.frequency}</dd>
			</div>
			<div class="spec-cell">
				<dt>JEWELING</dt>
				<dd>{activeCalibre.jewels}</dd>
			</div>
			<div class="spec-cell">
				<dt>POWER RESERVE</dt>
				<dd>{activeCalibre.reserve}</dd>
			</div>
			<div class="spec-cell">
				<dt>ENGRAVING</dt>
				<dd class="brass">{totalStrokePx} MM</dd>
			</div>
		</dl>

		<div class="draft-controls">
			<label class="trace-box mono">
				<span>INK TRACE {Math.round(drawProgress * 100)}%</span>
				<input
					type="range"
					min="0"
					max="1"
					step="0.005"
					value={drawProgress}
					oninput={handleScrub}
					class="brass-slider"
					aria-label="Scrub blueprint ink trace"
				/>
			</label>

			<div class="layer-strip">
				<button type="button" class="ctrl-btn primary mono" onclick={() => blueprint?.replayDraw()}>
					RE-TRACE
				</button>
				<button type="button" class={['ctrl-btn mono', { 'is-on': showGrid }]} aria-pressed={showGrid} onclick={() => (showGrid = !showGrid)}>
					GRID
				</button>
				<button type="button" class={['ctrl-btn mono', { 'is-on': showCallouts }]} aria-pressed={showCallouts} onclick={() => (showCallouts = !showCallouts)}>
					NOTES
				</button>
				<button type="button" class={['ctrl-btn mono', { 'is-on': oscillate }]} aria-pressed={oscillate} onclick={toggleOscillate}>
					BALANCE
				</button>
			</div>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.175 0.008 75);
		color: oklch(0.92 0.012 85);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.drafting-table {
		--concrete: oklch(0.175 0.008 75);
		--deep: oklch(0.145 0.007 75);
		--brass: oklch(0.77 0.118 82);
		--chalk: oklch(0.92 0.012 85);
		--muted: oklch(0.67 0.014 80);
		--ruby: oklch(0.56 0.2 18);
		--line: oklch(0.77 0.118 82 / 0.22);
		--line-strong: oklch(0.77 0.118 82 / 0.42);

		min-height: 100dvh;
		width: 100%;
		background: var(--concrete);
		color: var(--chalk);
		display: flex;
		flex-direction: column;
		overflow-x: clip;
	}

	.drafting-table *,
	.drafting-table *::before,
	.drafting-table *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.brass {
		color: var(--brass);
	}

	.atelier-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.1rem;
		background: var(--deep);
		border-bottom: 1px solid var(--line);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.brass-pip {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		background: var(--brass);
	}

	.brand-title {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.brand-city {
		display: none;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.calibre-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.cal-tab,
	.ctrl-btn {
		min-height: 44px;
		padding: 0.4rem 0.72rem;
		border: 1px solid var(--line-strong);
		background: transparent;
		color: var(--chalk);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.cal-tab.is-active,
	.ctrl-btn.primary,
	.ctrl-btn.is-on {
		background: var(--brass);
		color: oklch(0.14 0.01 75);
		border-color: var(--brass);
	}

	.bar-osc {
		display: none;
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		color: var(--brass);
	}

	.blueprint-canvas {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 1rem;
		min-height: 440px;
	}

	.plate-overlay-title {
		width: 100%;
		max-width: 1360px;
		margin-bottom: 0.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.14em;
		color: var(--brass);
		font-weight: 700;
	}

	.calibre-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.55rem, 3.8vw, 2.35rem);
		line-height: 1.05;
	}

	.calibre-sub {
		margin: 0;
		font-size: 0.8rem;
		color: var(--muted);
		max-width: 44ch;
	}

	.svg-stage {
		width: 100%;
		max-width: 720px;
		display: grid;
		place-items: center;
	}

	.blueprint-svg {
		width: 100%;
		height: auto;
		max-height: 540px;
		display: block;
	}

	.axis-line {
		stroke: oklch(0.77 0.118 82 / 0.18);
		stroke-width: 0.8;
		stroke-dasharray: 4 6;
	}

	.ring-outer {
		fill: none;
		stroke: var(--brass);
		stroke-width: 1.5;
	}

	.ring-inner {
		fill: none;
		stroke: oklch(0.92 0.012 85 / 0.45);
		stroke-width: 1;
	}

	.ring-dashed {
		fill: none;
		stroke: oklch(0.77 0.118 82 / 0.45);
		stroke-width: 1;
		stroke-dasharray: 5 5;
	}

	.tick-major {
		stroke: var(--brass);
		stroke-width: 1.6;
	}

	.tick-minor {
		stroke: oklch(0.92 0.012 85 / 0.35);
		stroke-width: 1;
	}

	.morph-outer {
		fill: oklch(0.77 0.118 82 / 0.07);
		stroke: var(--chalk);
		stroke-width: 2.2;
	}

	.morph-inner {
		fill: oklch(0.145 0.007 75 / 0.7);
		stroke: var(--brass);
		stroke-width: 1.8;
	}

	.balance-rim {
		fill: none;
		stroke: var(--brass);
		stroke-width: 2;
	}

	.balance-spoke {
		stroke: oklch(0.92 0.012 85 / 0.65);
		stroke-width: 1.2;
	}

	.hairspring {
		fill: none;
		stroke: var(--brass);
		stroke-width: 1.1;
	}

	.jewel-ring {
		fill: none;
		stroke: var(--brass);
		stroke-width: 1.2;
	}

	.jewel-core {
		fill: var(--ruby);
	}

	.leader-line {
		fill: none;
		stroke: oklch(0.77 0.118 82 / 0.75);
		stroke-width: 1;
	}

	.leader-dot {
		fill: var(--brass);
	}

	.callout-text {
		fill: var(--chalk);
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		font-size: 9.5px;
		letter-spacing: 0.08em;
	}

	.title-block {
		background: var(--deep);
		border-top: 1px solid var(--line);
		padding: 0.9rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.spec-strip {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.spec-cell dt {
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
		margin-bottom: 0.15rem;
	}

	.spec-cell dd {
		margin: 0;
		font-size: 0.76rem;
		font-weight: 700;
	}

	.draft-controls {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.trace-box {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.64rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.brass-slider {
		flex: 1;
		accent-color: var(--brass);
		cursor: pointer;
	}

	.layer-strip {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.35rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.cal-tab:not(.is-active):hover,
		.ctrl-btn:not(.primary):not(.is-on):hover {
			border-color: var(--brass);
			background: oklch(0.22 0.012 78);
		}
	}

	@media (min-width: 900px) {
		.atelier-bar {
			padding: 0.85rem 2.25rem;
		}

		.brand-city,
		.bar-osc {
			display: inline;
		}

		.blueprint-canvas {
			padding: 1.5rem 2.25rem;
		}

		.plate-overlay-title {
			position: absolute;
			top: 1.75rem;
			left: 2.25rem;
			width: auto;
			pointer-events: none;
		}

		.title-block {
			padding: 0.95rem 2.25rem;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 2rem;
		}

		.spec-strip {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 1.75rem;
		}

		.draft-controls {
			flex-direction: row;
			align-items: center;
			gap: 1.25rem;
		}

		.trace-box {
			width: 220px;
		}

		.layer-strip {
			display: inline-flex;
		}
	}
</style>
