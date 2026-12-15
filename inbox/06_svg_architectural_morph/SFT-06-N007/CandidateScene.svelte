<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
	import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
	import type { Attachment } from 'svelte/attachments';

	gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);

	interface JoineryStudy {
		id: string;
		name: string;
		kanji: string;
		timber: string;
		tolerance: string;
		leftTimber: string;
		rightTimber: string;
		wedgePin: string;
	}

	const JOINTS: JoineryStudy[] = [
		{
			id: 'kanawa',
			name: 'Kanawa-tsugi',
			kanji: '金輪継ぎ',
			timber: 'Hinoki Cypress · 120mm',
			tolerance: '±0.15 mm',
			leftTimber:
				'M 64 168 L 352 168 L 352 214 L 444 214 L 444 252 L 320 252 L 320 312 L 64 312 Z',
			rightTimber:
				'M 696 168 L 408 168 L 408 214 L 456 214 L 456 258 L 368 258 L 368 312 L 696 312 Z',
			wedgePin: 'M 366 130 L 394 130 L 388 350 L 372 350 Z'
		},
		{
			id: 'kama',
			name: 'Kama-tsugi',
			kanji: '鎌継ぎ',
			timber: 'Sugi Cedar · 135mm',
			tolerance: '±0.10 mm',
			leftTimber:
				'M 64 168 L 330 168 L 330 218 L 390 218 L 430 194 L 460 240 L 430 286 L 390 262 L 330 262 L 330 312 L 64 312 Z',
			rightTimber:
				'M 696 168 L 374 168 L 374 206 L 424 186 L 474 240 L 424 294 L 374 274 L 374 312 L 696 312 Z',
			wedgePin: 'M 342 146 L 364 146 L 364 334 L 342 334 Z'
		},
		{
			id: 'ari',
			name: 'Ari-tsugi',
			kanji: '蟻継ぎ',
			timber: 'Keyaki Zelkova · 150mm',
			tolerance: '±0.12 mm',
			leftTimber:
				'M 64 168 L 340 168 L 340 208 L 448 184 L 448 296 L 340 272 L 340 312 L 64 312 Z',
			rightTimber:
				'M 696 168 L 366 168 L 366 196 L 460 176 L 460 304 L 366 284 L 366 312 L 696 312 Z',
			wedgePin: 'M 402 150 L 426 150 L 422 330 L 406 330 Z'
		}
	];

	let activeIndex = $state(0);
	let exploded = $state(false);
	let reducedMotion = $state(false);
	let svgEl: SVGSVGElement | null = null;

	const activeJoint = $derived(JOINTS[activeIndex] ?? JOINTS[0]);

	function selectJoint(index: number) {
		if (index === activeIndex) return;
		activeIndex = index;
		const j = JOINTS[index];
		if (!svgEl || !j) return;

		const left = svgEl.querySelector<SVGPathElement>('[data-left-timber]');
		const right = svgEl.querySelector<SVGPathElement>('[data-right-timber]');
		const pin = svgEl.querySelector<SVGPathElement>('[data-wedge-pin]');

		if (reducedMotion) {
			left?.setAttribute('d', j.leftTimber);
			right?.setAttribute('d', j.rightTimber);
			pin?.setAttribute('d', j.wedgePin);
			return;
		}

		const tl = gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.inOut' } });
		if (left) tl.to(left, { morphSVG: j.leftTimber }, 0);
		if (right) tl.to(right, { morphSVG: j.rightTimber }, 0.04);
		if (pin) tl.to(pin, { morphSVG: j.wedgePin }, 0.08);
	}

	function toggleAssembly() {
		exploded = !exploded;
		if (!svgEl || reducedMotion) return;
		const rightGroup = svgEl.querySelector<SVGGElement>('[data-mating-group]');
		const pinGroup = svgEl.querySelector<SVGGElement>('[data-pin-group]');
		if (rightGroup) {
			gsap.to(rightGroup, { x: exploded ? 36 : 0, duration: 0.75, ease: 'power3.inOut' });
		}
		if (pinGroup) {
			gsap.to(pinGroup, { y: exploded ? -42 : 0, duration: 0.75, ease: 'power3.inOut' });
		}
	}

	const attachJoinerySvg: Attachment<SVGSVGElement> = (node) => {
		svgEl = node;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const handleMotionChange = (ev: MediaQueryListEvent) => {
			reducedMotion = ev.matches;
		};
		mq.addEventListener('change', handleMotionChange);

		if (reducedMotion) {
			return () => {
				mq.removeEventListener('change', handleMotionChange);
				svgEl = null;
			};
		}

		gsap.ticker.add(gsap.updateRoot);
		gsap.ticker.lagSmoothing(0);

		const ctx = gsap.context(() => {
			const lines = node.querySelectorAll<SVGElement>('[data-wabi-draw]');
			gsap.fromTo(
				lines,
				{ drawSVG: '0%' },
				{ drawSVG: '100%', duration: 1.5, stagger: 0.07, ease: 'power2.out' }
			);

			const mating = node.querySelector<SVGGElement>('[data-mating-ambient]');
			if (mating) {
				gsap.to(mating, {
					x: 16,
					duration: 2.8,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1
				});
			}

			const pinAmbient = node.querySelector<SVGGElement>('[data-pin-ambient]');
			if (pinAmbient) {
				gsap.to(pinAmbient, {
					y: -14,
					duration: 2.8,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1
				});
			}
		}, node);

		let disposed = false;
		const onVisibility = () => {
			if (disposed) return;
			if (document.hidden) {
				gsap.ticker.sleep();
			} else {
				gsap.ticker.wake();
			}
		};
		document.addEventListener('visibilitychange', onVisibility);

		return () => {
			disposed = true;
			document.removeEventListener('visibilitychange', onVisibility);
			mq.removeEventListener('change', handleMotionChange);
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.remove(gsap.updateRoot);
			gsap.ticker.sleep();
			queueMicrotask(() => gsap.ticker.sleep());
			svgEl = null;
		};
	};
</script>

<div class="washi-root">
	<header class="topbar">
		<div class="brand-lockup">
			<span class="hanko-seal" aria-hidden="true">木</span>
			<div class="brand-text">
				<span class="brand-name">Kigumi Craft</span>
				<span class="brand-sub">TRADITIONAL TIMBER JOINERY · KYOTO</span>
			</div>
		</div>
		<div class="header-pills">
			<span class="pill">{activeJoint.kanji}</span>
			<span class="pill cedar">{activeJoint.tolerance}</span>
		</div>
	</header>

	<main class="washi-shell">
		<section class="hero-grid">
			<div class="hero-copy">
				<p class="eyebrow">PLATE 07 · NAIL-LESS TIMBER MECHANICS</p>
				<h1>Interlocking cypress without iron.</h1>
				<p class="hero-lead">
					Traditional Japanese splicing joints resist tension, shear, and seasonal humidity purely
					through carved mortise geometry and a tapered hardwood wedge. Select a joint to morph the
					cut profile.
				</p>

				<div class="joint-controls" role="group" aria-label="Timber joinery studies">
					{#each JOINTS as joint, i (joint.id)}
						<button
							type="button"
							class={['washi-btn', { active: i === activeIndex }]}
							onclick={() => selectJoint(i)}
						>
							{joint.name}
						</button>
					{/each}
					<button type="button" class="cedar-btn" onclick={toggleAssembly}>
						{exploded ? 'Seat Joint' : 'Separate Fit'}
					</button>
				</div>

				<dl class="wood-specs">
					<div class="wood-cell">
						<dt>Species &amp; Section</dt>
						<dd>{activeJoint.timber}</dd>
					</div>
					<div class="wood-cell">
						<dt>Chisel Tolerance</dt>
						<dd>{activeJoint.tolerance}</dd>
					</div>
				</dl>
			</div>

			<div class="scroll-plate">
				<div class="plate-meta">
					<span>DRAWING // {activeJoint.name.toUpperCase()} ({activeJoint.kanji})</span>
					<span>ORTHOGRAPHIC PLAN</span>
				</div>

				<div class="svg-stage">
					<svg
						{@attach attachJoinerySvg}
						viewBox="0 0 760 480"
						role="img"
						aria-label="Kigumi Craft mortise and tenon joinery architectural SVG drawing"
					>
						<!-- Sumi ink datum axis -->
						<line
							data-wabi-draw
							x1="36"
							y1="240"
							x2="724"
							y2="240"
							stroke="oklch(62% 0.02 72)"
							stroke-width="1"
							stroke-dasharray="6 6"
						/>

						<!-- Left beam (stationary male tenon) -->
						<path
							data-left-timber
							data-wabi-draw
							d={JOINTS[0].leftTimber}
							fill="oklch(89% 0.028 80)"
							stroke="oklch(20% 0.012 68)"
							stroke-width="2"
						/>

						<!-- Right beam (mating female mortise) -->
						<g data-mating-group>
							<g data-mating-ambient>
								<path
									data-right-timber
									data-wabi-draw
									d={JOINTS[0].rightTimber}
									fill="oklch(85% 0.032 76 / 0.85)"
									stroke="oklch(20% 0.012 68)"
									stroke-width="2"
								/>
							</g>
						</g>

						<!-- Locking hardwood shachi-sen pin -->
						<g data-pin-group>
							<g data-pin-ambient>
								<path
									data-wedge-pin
									data-wabi-draw
									d={JOINTS[0].wedgePin}
									fill="oklch(58% 0.11 44 / 0.28)"
									stroke="oklch(58% 0.11 44)"
									stroke-width="2"
								/>
							</g>
						</g>

						<text x="64" y="388" class="sumi-label">MEGI (FEMALE MORTISE)</text>
						<text x="332" y="388" class="sumi-label">SHACHI-SEN KEY</text>
						<text x="546" y="388" class="sumi-label">OGI (MALE TENON)</text>
					</svg>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		background: oklch(94% 0.018 84);
		color: oklch(20% 0.012 68);
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
	}

	.washi-root {
		min-height: 100dvh;
		overflow-x: clip;
		background: oklch(94% 0.018 84);
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 20;
		height: 60px;
		contain: layout;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 clamp(16px, 3vw, 36px);
		background: oklch(94% 0.018 84 / 0.94);
		border-bottom: 1px solid oklch(80% 0.02 78);
		backdrop-filter: blur(8px);
	}

	.brand-lockup {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.hanko-seal {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border: 1.5px solid oklch(58% 0.11 44);
		color: oklch(58% 0.11 44);
		font-family: 'Newsreader Variable', serif;
		font-size: 0.9rem;
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.08;
	}

	.brand-name {
		font-family: 'Newsreader Variable', serif;
		font-weight: 600;
		font-size: 1.2rem;
	}

	.brand-sub {
		display: none;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.64rem;
		letter-spacing: 0.12em;
		color: oklch(46% 0.018 72);
	}

	.header-pills {
		display: flex;
		gap: 8px;
	}

	.pill {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		padding: 5px 10px;
		border: 1px solid oklch(76% 0.02 78);
	}

	.pill.cedar {
		border-color: oklch(58% 0.11 44);
		color: oklch(48% 0.1 44);
	}

	.washi-shell {
		max-width: 1380px;
		margin: 0 auto;
		padding: clamp(24px, 4vw, 52px) clamp(16px, 3vw, 36px) 56px;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: clamp(24px, 3.5vw, 48px);
		align-items: start;
	}

	.hero-copy {
		contain: layout;
	}

	.eyebrow {
		margin: 0 0 12px;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		letter-spacing: 0.14em;
		color: oklch(52% 0.1 44);
	}

	h1 {
		margin: 0 0 16px;
		font-family: 'Newsreader Variable', serif;
		font-weight: 500;
		font-size: clamp(2.35rem, 4.8vw, 4rem);
		line-height: 1.04;
		min-height: 2.85em;
	}

	.hero-lead {
		margin: 0 0 24px;
		font-size: 0.98rem;
		line-height: 1.64;
		min-height: 4.8em;
		max-width: 50ch;
		color: oklch(36% 0.016 70);
	}

	.joint-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 24px;
	}

	.washi-btn,
	.cedar-btn {
		min-height: 44px;
		min-width: 44px;
		padding: 0 16px;
		border: 1px solid oklch(74% 0.02 78);
		background: oklch(96% 0.014 84);
		color: oklch(20% 0.012 68);
		font-family: 'Plus Jakarta Sans Variable', sans-serif;
		font-size: 0.88rem;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
	}

	.washi-btn.active {
		background: oklch(20% 0.012 68);
		border-color: oklch(20% 0.012 68);
		color: oklch(95% 0.014 84);
	}

	.cedar-btn {
		border-color: oklch(58% 0.11 44);
		color: oklch(48% 0.11 44);
	}

	.wood-specs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
		margin: 0;
	}

	.wood-cell {
		padding: 14px;
		border: 1px solid oklch(80% 0.02 78);
		background: oklch(91% 0.02 82);
	}

	.wood-cell dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: oklch(46% 0.018 72);
		margin-bottom: 6px;
	}

	.wood-cell dd {
		margin: 0;
		font-size: 0.96rem;
		font-weight: 600;
	}

	.scroll-plate {
		border: 1px solid oklch(78% 0.02 78);
		background: oklch(96% 0.014 84);
		padding: 16px;
	}

	.plate-meta {
		display: flex;
		justify-content: space-between;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		color: oklch(44% 0.018 72);
		padding-bottom: 12px;
		margin-bottom: 12px;
		border-bottom: 1px solid oklch(82% 0.02 78);
	}

	.svg-stage {
		width: 100%;
		aspect-ratio: 760 / 480;
		overflow: hidden;
	}

	.svg-stage svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.sumi-label {
		fill: oklch(44% 0.018 72);
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 11px;
		letter-spacing: 0.08em;
	}

	@media (min-width: 768px) {
		.brand-sub {
			display: block;
		}
	}

	@media (min-width: 1024px) {
		.hero-grid {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.washi-btn:hover:not(.active),
		.cedar-btn:hover {
			background: oklch(90% 0.022 82);
			border-color: oklch(58% 0.11 44);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.washi-btn,
		.cedar-btn {
			transition: none;
		}
	}
</style>
