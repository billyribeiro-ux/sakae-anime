<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import {
		buildCaliberBridgePath,
		buildChapterTicks,
		buildGearPath,
		buildGuillocheRings,
		buildHairspringPath,
		buildWheelCrossings
	} from './horologyMath';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);

	interface CaliberSpec {
		readonly id: 'lyre' | 'maltese' | 'chronometer' | 'perpetual';
		readonly ref: string;
		readonly name: string;
		readonly subtitle: string;
		readonly frequency: string;
		readonly jewels: string;
		readonly reserve: string;
		readonly diameter: string;
		readonly note: string;
		readonly bridgePath: string;
	}

	const CX = 340;
	const CY = 340;

	const CALIBERS: readonly CaliberSpec[] = [
		{
			id: 'lyre',
			ref: 'CAL. 1894-I',
			name: 'Lyre Tourbillon',
			subtitle: 'Three-arm beveled steel carriage with free-sprung Breguet overcoil',
			frequency: '21,600 vph',
			jewels: '33 rubies',
			reserve: '78 hours',
			diameter: '31.4 mm',
			note: 'Hand-chamfered 45° anglage with black-polished titanium cage.',
			bridgePath: buildCaliberBridgePath(CX, CY, 'lyre', 124)
		},
		{
			id: 'maltese',
			ref: 'CAL. 1912-II',
			name: 'Maltese Stop-Work',
			subtitle: 'Geneva cross barrel limiter isolating the flattest torque plateau',
			frequency: '18,000 vph',
			jewels: '29 rubies',
			reserve: '96 hours',
			diameter: '33.0 mm',
			note: 'Isochronism stabilized across the central 64 hours of unwind.',
			bridgePath: buildCaliberBridgePath(CX, CY, 'maltese', 124)
		},
		{
			id: 'chronometer',
			ref: 'CAL. 1938-III',
			name: 'Marine Twin-Cock',
			subtitle: 'Symmetrical double-bridge balance cock engineered for deck observatories',
			frequency: '28,800 vph',
			jewels: '37 rubies',
			reserve: '68 hours',
			diameter: '34.2 mm',
			note: 'Adjusted in six positions to −0.4 / +0.8 seconds per diem.',
			bridgePath: buildCaliberBridgePath(CX, CY, 'chronometer', 128)
		},
		{
			id: 'perpetual',
			ref: 'CAL. 1961-IV',
			name: 'Quantième Cam',
			subtitle: 'Five-lobe instantaneous midnight-jump perpetual calendar snail',
			frequency: '21,600 vph',
			jewels: '41 rubies',
			reserve: '84 hours',
			diameter: '32.6 mm',
			note: 'Mechanically programmed through the secular year 2100.',
			bridgePath: buildCaliberBridgePath(CX, CY, 'perpetual', 122)
		}
	];

	// Precomputed mathematical horological paths (clean concentric & tangent geometry)
	const mainBarrelGear = buildGearPath(CX, CY, 60, 250, 239);
	const greatWheelCrossings = buildWheelCrossings(CX, CY, 5, 138, 218, 0.11);
	// Pinions nested cleanly inside the outer movement recesses (zero tooth overlap)
	const upperPinionGear = buildGearPath(CX + 132, CY - 132, 24, 50, 44);
	const upperPinionCrossings = buildWheelCrossings(CX + 132, CY - 132, 4, 16, 36, 0.16);
	const lowerEscapeGear = buildGearPath(CX - 132, CY + 132, 20, 44, 38);
	const lowerEscapeCrossings = buildWheelCrossings(CX - 132, CY + 132, 3, 14, 31, 0.2);
	const guillocheRings = buildGuillocheRings(CX, CY, [154, 166, 178, 190, 202], 36, 2.8);
	const hairspringPath = buildHairspringPath(CX, CY, 7, 14, 72);
	const chapterTicks = buildChapterTicks(CX, CY, 294);

	// Outer rubies mathematically locked onto the 3 Lyre lobes (r = 104, -90° / 30° / 150°)
	const RUBY_JEWELS = [
		{ x: CX, y: CY, r: 7.5 },
		{ x: CX + 132, y: CY - 132, r: 5.2 },
		{ x: CX - 132, y: CY + 132, r: 5.2 },
		{ x: CX, y: CY - 104, r: 4.8 },
		{ x: CX + 90.07, y: CY + 52, r: 4.8 },
		{ x: CX - 90.07, y: CY + 52, r: 4.8 }
	] as const;

	let activeIndex = $state(0);
	let traceProgress = $state(100);
	let isOscillating = $state(true);
	let showDraftingGrid = $state(true);
	let balanceAngle = $state(0);

	const activeCaliber = $derived(CALIBERS[activeIndex]);

	let svgRoot: SVGSVGElement | null = null;
	let drawTimeline: gsap.core.Timeline | null = null;
	let balanceTween: gsap.core.Tween | null = null;
	let gearTweenA: gsap.core.Tween | null = null;
	let gearTweenB: gsap.core.Tween | null = null;
	let gearTweenC: gsap.core.Tween | null = null;

	function runEngravingTrace(): void {
		if (!svgRoot) return;
		drawTimeline?.kill();
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const strokes = svgRoot.querySelectorAll<SVGGeometryElement>('[data-engrave]');
		const bridge = svgRoot.querySelector<SVGPathElement>('[data-morph-bridge]');

		if (reduced) {
			gsap.set(strokes, { drawSVG: '100%' });
			if (bridge) gsap.set(bridge, { attr: { d: activeCaliber.bridgePath } });
			traceProgress = 100;
			return;
		}

		traceProgress = 0;
		drawTimeline = gsap.timeline({
			onUpdate: () => {
				if (drawTimeline) {
					traceProgress = Math.round(drawTimeline.progress() * 100);
				}
			}
		});

		drawTimeline.fromTo(
			strokes,
			{ drawSVG: '0%' },
			{
				drawSVG: '100%',
				duration: 1.55,
				stagger: 0.032,
				ease: 'power3.inOut'
			}
		);
	}

	function selectCaliber(index: number): void {
		if (index === activeIndex) return;
		activeIndex = index;
		if (!svgRoot) return;
		const bridge = svgRoot.querySelector<SVGPathElement>('[data-morph-bridge]');
		const bridgeShadow = svgRoot.querySelector<SVGPathElement>('[data-morph-bridge-inner]');
		if (!bridge) return;

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			gsap.set(bridge, { attr: { d: CALIBERS[index].bridgePath } });
			if (bridgeShadow) gsap.set(bridgeShadow, { attr: { d: CALIBERS[index].bridgePath } });
			return;
		}

		gsap.to(bridge, {
			morphSVG: CALIBERS[index].bridgePath,
			duration: 0.85,
			ease: 'power3.inOut'
		});
		if (bridgeShadow) {
			gsap.to(bridgeShadow, {
				morphSVG: CALIBERS[index].bridgePath,
				duration: 0.95,
				ease: 'power3.inOut'
			});
		}
	}

	function handleScrub(event: Event): void {
		const target = event.currentTarget as HTMLInputElement;
		const pct = Number(target.value);
		traceProgress = pct;
		if (drawTimeline) {
			drawTimeline.pause();
			drawTimeline.progress(pct / 100);
		}
	}

	function toggleOscillation(): void {
		isOscillating = !isOscillating;
		if (isOscillating) {
			balanceTween?.play();
			gearTweenA?.play();
			gearTweenB?.play();
			gearTweenC?.play();
		} else {
			balanceTween?.pause();
			gearTweenA?.pause();
			gearTweenB?.pause();
			gearTweenC?.pause();
		}
	}

	const attachHorologyPlate: Attachment<SVGSVGElement> = (node) => {
		svgRoot = node;
		gsap.ticker.wake();
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const ctx = gsap.context(() => {
			runEngravingTrace();

			if (!reduced) {
				const hairspring = node.querySelector<SVGGElement>('[data-balance-assembly]');
				const gearMain = node.querySelector<SVGGElement>('[data-gear-main]');
				const gearUpper = node.querySelector<SVGGElement>('[data-gear-upper]');
				const gearLower = node.querySelector<SVGGElement>('[data-gear-lower]');

				if (hairspring) {
					const angleProxy = { deg: -26 };
					balanceTween = gsap.to(angleProxy, {
						deg: 26,
						duration: 0.95,
						repeat: -1,
						yoyo: true,
						ease: 'sine.inOut',
						onUpdate: () => {
							balanceAngle = Math.round(angleProxy.deg);
							gsap.set(hairspring, {
								rotation: angleProxy.deg,
								transformOrigin: '50% 50%'
							});
						}
					});
				}
				if (gearMain) {
					gearTweenA = gsap.to(gearMain, {
						rotation: 360,
						duration: 48,
						repeat: -1,
						ease: 'none',
						svgOrigin: `${CX} ${CY}`
					});
				}
				if (gearUpper) {
					gearTweenB = gsap.to(gearUpper, {
						rotation: -360,
						duration: 24,
						repeat: -1,
						ease: 'none',
						svgOrigin: `${CX + 132} ${CY - 132}`
					});
				}
				if (gearLower) {
					gearTweenC = gsap.to(gearLower, {
						rotation: -360,
						duration: 18,
						repeat: -1,
						ease: 'none',
						svgOrigin: `${CX - 132} ${CY + 132}`
					});
				}
			}
		}, node);

		return () => {
			drawTimeline?.kill();
			balanceTween?.kill();
			gearTweenA?.kill();
			gearTweenB?.kill();
			gearTweenC?.kill();
			drawTimeline = null;
			balanceTween = null;
			gearTweenA = null;
			gearTweenB = null;
			gearTweenC = null;
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
			svgRoot = null;
		};
	};
</script>

<main class="atelier-sheet">
	<header class="masthead">
		<div class="brand-block">
			<span class="monogram" aria-hidden="true">HV</span>
			<div class="brand-copy">
				<span class="brand-name">HORLOGERIE VALMONT</span>
				<span class="brand-origin">GENÈVE · MANUFACTURE DE HAUTE HORLOGERIE · EST. 1894</span>
			</div>
		</div>

		<div class="caliber-nav" role="tablist" aria-label="Horological calibers">
			{#each CALIBERS as cal, idx (cal.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeIndex === idx}
					class={['cal-pill', { 'is-active': activeIndex === idx }]}
					onclick={() => selectCaliber(idx)}
				>
					<span class="cal-num">0{idx + 1}</span>
					<span class="cal-code">{cal.ref}</span>
				</button>
			{/each}
		</div>
	</header>

	<div class="editorial-spread">
		<aside class="monograph-col">
			<div class="edition-meta">
				<span class="kicker">{activeCaliber.ref} · PLANCHE TECHNIQUE</span>
				<span class="osc-readout">
					<span class="ruby-dot" aria-hidden="true"></span>
					AMPLITUDE {balanceAngle >= 0 ? `+${balanceAngle}°` : `${balanceAngle}°`}
				</span>
			</div>

			<h1 class="plate-title">{activeCaliber.name}</h1>
			<p class="plate-lead">{activeCaliber.subtitle}</p>
			<p class="plate-note">{activeCaliber.note}</p>

			<dl class="spec-ledger">
				<div class="spec-row">
					<dt>Frequency</dt>
					<dd>{activeCaliber.frequency}</dd>
				</div>
				<div class="spec-row">
					<dt>Jeweling</dt>
					<dd>{activeCaliber.jewels}</dd>
				</div>
				<div class="spec-row">
					<dt>Power Reserve</dt>
					<dd>{activeCaliber.reserve}</dd>
				</div>
				<div class="spec-row">
					<dt>Caliber Ø</dt>
					<dd>{activeCaliber.diameter}</dd>
				</div>
			</dl>

			<div class="provenance-ledger" aria-label="Movement finishing ledger">
				<div class="prov-row">
					<span>ESCAPEMENT</span>
					<strong>Swiss Lever · Free-Sprung</strong>
				</div>
				<div class="prov-row">
					<span>FINISHING</span>
					<strong>Côtes de Genève · 45° Anglage</strong>
				</div>
				<div class="prov-row">
					<span>CERTIFICATION</span>
					<strong>Poinçon de Genève · 6 Positions</strong>
				</div>
			</div>

			<section class="engraver-desk" aria-label="Engraving bench controls">
				<div class="scrub-header">
					<label for="burin-scrub">BURIN ENGRAVING TRACE</label>
					<span class="mono-val">{traceProgress}%</span>
				</div>
				<input
					id="burin-scrub"
					class="burin-slider"
					type="range"
					min="0"
					max="100"
					value={traceProgress}
					oninput={handleScrub}
				/>
				<div class="desk-actions">
					<button type="button" class="action-primary" onclick={runEngravingTrace}>
						Re-Engrave Plate
					</button>
					<button
						type="button"
						class={['action-secondary', { 'is-on': isOscillating }]}
						onclick={toggleOscillation}
					>
						{isOscillating ? 'Halt Balance' : 'Release Balance'}
					</button>
					<button
						type="button"
						class={['action-secondary', { 'is-on': showDraftingGrid }]}
						onclick={() => (showDraftingGrid = !showDraftingGrid)}
					>
						{showDraftingGrid ? 'Hide Grid' : 'Show Grid'}
					</button>
				</div>
			</section>
		</aside>

		<section class="plate-stage" aria-label="Precision horological caliber engraving">
			<div class="plate-frame">
				<div class="plate-corner tl">PL. {activeIndex + 1} / IV</div>
				<div class="plate-corner tr">SCALE 4 : 1 · GENEVA SEAL</div>
				<div class="plate-corner bl">ANCHOR ESCAPEMENT · BREGUET OVERCOIL</div>
				<div class="plate-corner br">PRUSSIAN INK ON COTTON RAG</div>

				<svg
					{@attach attachHorologyPlate}
					class="caliber-svg"
					viewBox="0 0 680 680"
					role="img"
					aria-label={`Technical horological engraving of ${activeCaliber.name}`}
				>
					<defs>
						<pattern id="archival-grid" width="34" height="34" patternUnits="userSpaceOnUse">
							<path
								d="M 34 0 L 0 0 0 34"
								fill="none"
								stroke="oklch(0.42 0.08 256 / 0.11)"
								stroke-width="0.7"
							/>
						</pattern>
						<radialGradient id="plate-paper-glow" cx="50%" cy="50%" r="52%">
							<stop offset="0%" stop-color="oklch(0.99 0.005 88)" />
							<stop offset="72%" stop-color="oklch(0.962 0.01 86)" />
							<stop offset="100%" stop-color="oklch(0.932 0.014 82)" />
						</radialGradient>
					</defs>

					<rect x="0" y="0" width="680" height="680" fill="url(#plate-paper-glow)" />
					{#if showDraftingGrid}
						<rect x="0" y="0" width="680" height="680" fill="url(#archival-grid)" />
						<!-- Construction axes -->
						<line
							x1="340"
							y1="26"
							x2="340"
							y2="654"
							stroke="oklch(0.42 0.1 256 / 0.22)"
							stroke-width="0.8"
							stroke-dasharray="4 6"
						/>
						<line
							x1="26"
							y1="340"
							x2="654"
							y2="340"
							stroke="oklch(0.42 0.1 256 / 0.22)"
							stroke-width="0.8"
							stroke-dasharray="4 6"
						/>
					{/if}

					<!-- Outer bezel & precision chapter ring -->
					<circle
						data-engrave
						cx={CX}
						cy={CY}
						r="306"
						fill="none"
						stroke="oklch(0.18 0.025 258)"
						stroke-width="1.6"
					/>
					<circle
						data-engrave
						cx={CX}
						cy={CY}
						r="294"
						fill="none"
						stroke="oklch(0.42 0.13 256 / 0.55)"
						stroke-width="0.9"
					/>
					<circle
						data-engrave
						cx={CX}
						cy={CY}
						r="270"
						fill="none"
						stroke="oklch(0.18 0.025 258 / 0.35)"
						stroke-width="0.75"
					/>

					<!-- 60 chapter graduation ticks -->
					{#each chapterTicks as tick, i (i)}
						<line
							x1={tick.x1}
							y1={tick.y1}
							x2={tick.x2}
							y2={tick.y2}
							stroke={tick.cardinal
								? 'oklch(0.51 0.19 25)'
								: tick.major
									? 'oklch(0.18 0.025 258)'
									: 'oklch(0.18 0.025 258 / 0.42)'}
							stroke-width={tick.cardinal ? 2.1 : tick.major ? 1.25 : 0.75}
						/>
					{/each}

					<!-- Secondary upper meshing gear (24 teeth, cleanly recessed) -->
					<g data-gear-upper>
						<path
							data-engrave
							d={upperPinionGear}
							fill="oklch(0.42 0.12 256 / 0.06)"
							stroke="oklch(0.38 0.12 256)"
							stroke-width="1.15"
						/>
						{#each upperPinionCrossings as cut, i (i)}
							<path
								d={cut}
								fill="none"
								stroke="oklch(0.38 0.12 256 / 0.65)"
								stroke-width="0.8"
							/>
						{/each}
						<circle
							cx={CX + 132}
							cy={CY - 132}
							r="11"
							fill="none"
							stroke="oklch(0.18 0.025 258)"
							stroke-width="1.05"
						/>
					</g>

					<!-- Lower escapement pinion (20 teeth, cleanly recessed) -->
					<g data-gear-lower>
						<path
							data-engrave
							d={lowerEscapeGear}
							fill="oklch(0.42 0.12 256 / 0.06)"
							stroke="oklch(0.38 0.12 256)"
							stroke-width="1.15"
						/>
						{#each lowerEscapeCrossings as cut, i (i)}
							<path
								d={cut}
								fill="none"
								stroke="oklch(0.38 0.12 256 / 0.65)"
								stroke-width="0.8"
							/>
						{/each}
						<circle
							cx={CX - 132}
							cy={CY + 132}
							r="10"
							fill="none"
							stroke="oklch(0.18 0.025 258)"
							stroke-width="1.05"
						/>
					</g>

					<!-- Main barrel great wheel (54 involute teeth + 5-spoke crossings) -->
					<g data-gear-main>
						<path
							data-engrave
							d={mainBarrelGear}
							fill="oklch(0.18 0.025 258 / 0.028)"
							stroke="oklch(0.18 0.025 258)"
							stroke-width="1.25"
						/>
						<circle
							data-engrave
							cx={CX}
							cy={CY}
							r="224"
							fill="none"
							stroke="oklch(0.18 0.025 258 / 0.45)"
							stroke-width="0.8"
						/>
						{#each greatWheelCrossings as cut, i (i)}
							<path
								d={cut}
								fill="oklch(0.972 0.007 86 / 0.65)"
								stroke="oklch(0.18 0.025 258 / 0.5)"
								stroke-width="0.85"
							/>
						{/each}
					</g>

					<!-- Engine-turned rose guilloché rings -->
					<g>
						{#each guillocheRings as ring, i (i)}
							<path
								data-engrave
								d={ring}
								fill="none"
								stroke="oklch(0.42 0.13 256 / 0.48)"
								stroke-width="0.85"
							/>
						{/each}
					</g>

					<!-- MorphSVG central Geneva bridge silhouette (double beveled stroke) -->
					<path
						data-morph-bridge-inner
						d={CALIBERS[0].bridgePath}
						fill="oklch(0.975 0.006 86 / 0.88)"
						stroke="oklch(0.42 0.13 256 / 0.35)"
						stroke-width="6"
					/>
					<path
						data-engrave
						data-morph-bridge
						d={CALIBERS[0].bridgePath}
						fill="none"
						stroke="oklch(0.16 0.025 258)"
						stroke-width="2.1"
					/>

					<!-- Live oscillating balance wheel & Breguet overcoil hairspring -->
					<g data-balance-assembly>
						<circle
							data-engrave
							cx={CX}
							cy={CY}
							r="82"
							fill="none"
							stroke="oklch(0.18 0.025 258)"
							stroke-width="1.6"
						/>
						<circle
							cx={CX}
							cy={CY}
							r="76"
							fill="none"
							stroke="oklch(0.42 0.13 256 / 0.6)"
							stroke-width="0.75"
							stroke-dasharray="3 3"
						/>
						<line
							x1={CX - 82}
							y1={CY}
							x2={CX + 82}
							y2={CY}
							stroke="oklch(0.18 0.025 258 / 0.7)"
							stroke-width="1.2"
						/>
						<path
							data-engrave
							d={hairspringPath}
							fill="none"
							stroke="oklch(0.40 0.16 256)"
							stroke-width="1.3"
							stroke-linecap="round"
						/>
					</g>

					<!-- Synthetic corundum ruby jewel bearings -->
					{#each RUBY_JEWELS as jewel, i (i)}
						<circle
							cx={jewel.x}
							cy={jewel.y}
							r={jewel.r + 3.5}
							fill="oklch(0.97 0.007 86)"
							stroke="oklch(0.18 0.025 258)"
							stroke-width="1"
						/>
						<circle
							cx={jewel.x}
							cy={jewel.y}
							r={jewel.r}
							fill="oklch(0.51 0.19 25)"
							stroke="oklch(0.36 0.14 25)"
							stroke-width="0.9"
						/>
						<circle
							cx={jewel.x - jewel.r * 0.28}
							cy={jewel.y - jewel.r * 0.28}
							r={jewel.r * 0.24}
							fill="oklch(0.92 0.04 25)"
						/>
					{/each}
				</svg>
			</div>
		</section>
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.965 0.009 86);
		color: oklch(0.17 0.022 258);
	}

	.atelier-sheet {
		--paper: oklch(0.965 0.009 86);
		--paper-card: oklch(0.985 0.005 88);
		--ink: oklch(0.17 0.022 258);
		--muted: oklch(0.45 0.02 255);
		--cobalt: oklch(0.42 0.14 256);
		--vermilion: oklch(0.51 0.19 25);
		--hairline: oklch(0.17 0.022 258 / 0.14);
		--hairline-strong: oklch(0.17 0.022 258 / 0.28);

		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		background: var(--paper);
		color: var(--ink);
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
	}

	.masthead {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 0.9rem 1.15rem;
		border-bottom: 1px solid var(--hairline);
		background: var(--paper-card);
	}

	.brand-block {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.monogram {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1.25px solid var(--ink);
		font-family: Georgia, 'Times New Roman', serif;
		font-size: 0.82rem;
		letter-spacing: 0.08em;
		font-weight: 600;
		flex-shrink: 0;
	}

	.brand-copy {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.brand-name {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.18em;
	}

	.brand-origin {
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.caliber-nav {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.cal-pill {
		min-height: 44px;
		padding: 0.4rem 0.75rem;
		display: flex;
		align-items: center;
		gap: 0.45rem;
		background: transparent;
		border: 1px solid var(--hairline-strong);
		color: var(--ink);
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		cursor: pointer;
		transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
	}

	.cal-pill.is-active {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--paper-card);
	}

	.cal-num {
		color: var(--vermilion);
		font-weight: 700;
	}

	.cal-pill.is-active .cal-num {
		color: oklch(0.84 0.08 25);
	}

	.editorial-spread {
		flex: 1;
		display: grid;
		grid-template-columns: 1fr;
	}

	.monograph-col {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 1.35rem 1.15rem 1.5rem;
		border-bottom: 1px solid var(--hairline);
	}

	.edition-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.66rem;
		letter-spacing: 0.12em;
		color: var(--cobalt);
	}

	.osc-readout {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--ink);
	}

	.ruby-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--vermilion);
	}

	.plate-title {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(2.1rem, 7vw, 3.35rem);
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	.plate-lead {
		margin: 0;
		font-size: 0.96rem;
		line-height: 1.5;
		color: var(--ink);
	}

	.plate-note {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.55;
		color: var(--muted);
		padding-left: 0.85rem;
		border-left: 2px solid var(--cobalt);
	}

	.spec-ledger {
		margin: 0.25rem 0 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border-top: 1px solid var(--hairline-strong);
		border-left: 1px solid var(--hairline);
	}

	.spec-row {
		padding: 0.7rem 0.8rem;
		border-right: 1px solid var(--hairline);
		border-bottom: 1px solid var(--hairline);
		background: var(--paper-card);
	}

	.spec-row dt {
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
		margin-bottom: 0.25rem;
	}

	.spec-row dd {
		margin: 0;
		font-size: 0.95rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.provenance-ledger {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--hairline);
	}

	.prov-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.75rem;
		padding: 0.55rem 0;
		border-bottom: 1px solid var(--hairline);
		font-size: 0.74rem;
	}

	.prov-row span {
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.prov-row strong {
		font-weight: 500;
		color: var(--ink);
		text-align: right;
	}

	.engraver-desk {
		margin-top: auto;
		padding-top: 1rem;
		border-top: 1px solid var(--hairline);
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.scrub-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: var(--muted);
	}

	.mono-val {
		color: var(--cobalt);
		font-weight: 700;
	}

	.burin-slider {
		width: 100%;
		accent-color: var(--cobalt);
		height: 28px;
		cursor: pointer;
	}

	.desk-actions {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.45rem;
	}

	.action-primary,
	.action-secondary {
		min-height: 44px;
		padding: 0.55rem 0.9rem;
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.68rem;
		letter-spacing: 0.11em;
		text-transform: uppercase;
		cursor: pointer;
		transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
	}

	.action-primary {
		background: var(--cobalt);
		border: 1px solid var(--cobalt);
		color: var(--paper-card);
		font-weight: 600;
	}

	.action-secondary {
		background: var(--paper-card);
		border: 1px solid var(--hairline-strong);
		color: var(--ink);
	}

	.action-secondary.is-on {
		border-color: var(--ink);
	}

	.plate-stage {
		display: grid;
		place-items: center;
		padding: 1.1rem;
		background: oklch(0.942 0.011 84);
	}

	.plate-frame {
		position: relative;
		width: 100%;
		max-width: 680px;
		aspect-ratio: 1 / 1;
		border: 1px solid var(--hairline-strong);
		background: var(--paper-card);
		box-shadow: 0 20px 50px oklch(0.18 0.02 258 / 0.08);
		overflow: hidden;
	}

	.caliber-svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	.plate-corner {
		position: absolute;
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 0.56rem;
		letter-spacing: 0.13em;
		color: var(--muted);
		pointer-events: none;
		z-index: 2;
	}

	.plate-corner.tl {
		top: 0.7rem;
		left: 0.85rem;
	}

	.plate-corner.tr {
		top: 0.7rem;
		right: 0.85rem;
	}

	.plate-corner.bl {
		bottom: 0.7rem;
		left: 0.85rem;
	}

	.plate-corner.br {
		bottom: 0.7rem;
		right: 0.85rem;
	}

	@media (min-width: 768px) {
		.masthead {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			padding: 0.85rem 1.75rem;
		}

		.caliber-nav {
			display: flex;
			flex-wrap: nowrap;
		}

		.desk-actions {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.plate-stage {
			padding: 1.75rem;
		}
	}

	@media (min-width: 1200px) {
		.editorial-spread {
			grid-template-columns: minmax(420px, 470px) 1fr;
		}

		.monograph-col {
			padding: 2.25rem 2.25rem 2rem;
			border-bottom: 0;
			border-right: 1px solid var(--hairline);
		}

		.plate-stage {
			padding: 1.5rem 2.5rem;
		}

		.plate-frame {
			max-width: min(740px, calc(100dvh - 110px));
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.cal-pill:not(.is-active):hover {
			border-color: var(--cobalt);
			color: var(--cobalt);
		}

		.action-primary:hover {
			background: var(--ink);
			border-color: var(--ink);
		}

		.action-secondary:hover {
			border-color: var(--cobalt);
			color: var(--cobalt);
		}
	}
</style>
