<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import gsap from 'gsap';

	type ViewMode = 'plates' | 'folio' | 'index' | 'contact';

	interface MonographPlate {
		id: string;
		code: string;
		title: string;
		year: string;
		city: string;
		scale: string;
		elevation: string;
		notes: string;
		motif: 'villa' | 'chapel' | 'pavilion' | 'unite';
	}

	const INITIAL_PLATES: MonographPlate[] = [
		{
			id: 'p1',
			code: 'PL. I',
			title: 'Villa Savoye',
			year: '1931',
			city: 'POISSY',
			scale: '1 : 200',
			elevation: 'PILOTIS & ROOF PROMENADE',
			notes: 'Reinforced concrete grid raised on slender cylindrical columns with continuous ribbon glazing.',
			motif: 'villa'
		},
		{
			id: 'p2',
			code: 'PL. II',
			title: 'Notre-Dame du Haut',
			year: '1955',
			city: 'RONCHAMP',
			scale: '1 : 150',
			elevation: 'MONOLITHIC SHELL VAULT',
			notes: 'Double-membrane curved concrete canopy floating above deeply splayed polychrome light apertures.',
			motif: 'chapel'
		},
		{
			id: 'p3',
			code: 'PL. III',
			title: 'Pavillon Suisse',
			year: '1933',
			city: 'PARIS',
			scale: '1 : 250',
			elevation: 'CANTILEVERED SLAB & PIERS',
			notes: 'Steel-framed dormitory prism poised upon sculpted pair of tapered reinforced concrete piers.',
			motif: 'pavilion'
		},
		{
			id: 'p4',
			code: 'PL. IV',
			title: 'Unité d’Habitation',
			year: '1952',
			city: 'MARSEILLE',
			scale: '1 : 400',
			elevation: 'BRISE-SOLEIL MODULOR',
			notes: 'Vertical garden city governed by Modulor proportions with deep polychrome loggia screens.',
			motif: 'unite'
		}
	];

	const VIEWS: readonly { id: ViewMode; label: string }[] = [
		{ id: 'plates', label: 'PLATES' },
		{ id: 'folio', label: 'FOLIO' },
		{ id: 'index', label: 'INDEX' },
		{ id: 'contact', label: 'CONTACT' }
	];

	interface TrailStamp {
		id: number;
		x: number;
		y: number;
		rot: number;
		code: string;
		title: string;
	}

	let activeView = $state<ViewMode>('plates');
	let fanSpread = $state(true);
	let flippedIds = $state<Record<string, boolean>>({});
	let parallaxX = $state(0);
	let parallaxY = $state(0);
	let bookPage = $state(0);
	let rotX = $state(-8);
	let rotY = $state(14);
	let isDragging3D = $state(false);
	let dragStartX = 0;
	let dragStartY = 0;
	let plates = $state<MonographPlate[]>([...INITIAL_PLATES]);
	let dragIdx = $state<number | null>(null);
	let ribbonTilt = $state(10);
	let radialGuidesOn = $state(true);
	let trailStamps = $state<TrailStamp[]>([]);
	let stampCounter = 0;
	let reducedMotion = $state(false);

	const activeFolio = $derived(plates[bookPage] ?? INITIAL_PLATES[0]);

	function toggleFlip(id: string) {
		flippedIds = { ...flippedIds, [id]: !flippedIds[id] };
	}

	function handleStageParallax(ev: PointerEvent) {
		const el = ev.currentTarget as HTMLElement;
		const r = el.getBoundingClientRect();
		if (r.width <= 0 || r.height <= 0) return;
		const nx = ((ev.clientX - r.left) / r.width) * 2 - 1;
		const ny = ((ev.clientY - r.top) / r.height) * 2 - 1;
		parallaxX = Math.round(nx * 12);
		parallaxY = Math.round(ny * 8);
	}

	function handleContactMove(ev: PointerEvent) {
		if (reducedMotion) return;
		const el = ev.currentTarget as HTMLElement;
		const r = el.getBoundingClientRect();
		if (r.width <= 0 || r.height <= 0) return;
		stampCounter += 1;
		if (stampCounter % 4 === 0) {
			const plate = plates[stampCounter % plates.length] ?? INITIAL_PLATES[0];
			const next: TrailStamp = {
				id: stampCounter,
				x: Math.round(ev.clientX - r.left),
				y: Math.round(ev.clientY - r.top),
				rot: ((stampCounter % 7) - 3) * 4,
				code: plate.code,
				title: plate.city
			};
			trailStamps = [...trailStamps.slice(-7), next];
		}
	}

	function startRotate3D(ev: PointerEvent) {
		const target = ev.target as HTMLElement | null;
		if (target?.closest('button')) return;
		isDragging3D = true;
		dragStartX = ev.clientX;
		dragStartY = ev.clientY;
		const stage = ev.currentTarget as HTMLElement | null;
		if (stage && typeof stage.setPointerCapture === 'function') {
			try {
				stage.setPointerCapture(ev.pointerId);
			} catch {
				// Synthetic pointer events without active pointerId
			}
		}
	}

	function moveRotate3D(ev: PointerEvent) {
		if (!isDragging3D) return;
		const dx = ev.clientX - dragStartX;
		const dy = ev.clientY - dragStartY;
		dragStartX = ev.clientX;
		dragStartY = ev.clientY;
		rotY = Math.max(-45, Math.min(45, rotY + dx * 0.45));
		rotX = Math.max(-35, Math.min(35, rotX - dy * 0.45));
	}

	function stopRotate3D(ev?: PointerEvent) {
		isDragging3D = false;
		const stage = ev?.currentTarget as HTMLElement | null;
		if (ev && stage && typeof stage.hasPointerCapture === 'function' && stage.hasPointerCapture(ev.pointerId)) {
			stage.releasePointerCapture(ev.pointerId);
		}
	}

	function handleBookKeydown(ev: KeyboardEvent) {
		if (ev.key === 'ArrowLeft') {
			ev.preventDefault();
			rotY = Math.max(-45, rotY - 6);
		} else if (ev.key === 'ArrowRight') {
			ev.preventDefault();
			rotY = Math.min(45, rotY + 6);
		} else if (ev.key === 'ArrowUp') {
			ev.preventDefault();
			rotX = Math.min(35, rotX + 6);
		} else if (ev.key === 'ArrowDown') {
			ev.preventDefault();
			rotX = Math.max(-35, rotX - 6);
		} else if (ev.key === 'Home' || ev.key === '0') {
			ev.preventDefault();
			rotX = -8;
			rotY = 14;
		}
	}

	function movePlate(index: number, delta: number) {
		const target = index + delta;
		if (target < 0 || target >= plates.length) return;
		const next = [...plates];
		const item = next.splice(index, 1)[0];
		if (!item) return;
		next.splice(target, 0, item);
		plates = next;
	}

	function handleDragStart(idx: number) {
		dragIdx = idx;
	}

	function handleDrop(targetIdx: number) {
		if (dragIdx === null || dragIdx === targetIdx) {
			dragIdx = null;
			return;
		}
		const next = [...plates];
		const moved = next.splice(dragIdx, 1)[0];
		if (moved) {
			next.splice(targetIdx, 0, moved);
			plates = next;
		}
		dragIdx = null;
	}

	const attachKineticRibbon: Attachment<HTMLElement> = (rootEl) => {
		gsap.ticker.wake();
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;

		const track = rootEl.querySelector<HTMLElement>('[data-skew-track]');
		let tickerTween: gsap.core.Tween | null = null;

		const ctx = gsap.context(() => {
			if (!reducedMotion && track) {
				tickerTween = gsap.to(track, {
					xPercent: -50,
					duration: 18,
					ease: 'none',
					repeat: -1
				});
			}
		}, rootEl);

		return () => {
			if (tickerTween) tickerTween.kill();
			ctx.revert();
			gsap.globalTimeline.clear();
			gsap.ticker.sleep();
		};
	};

	const attachSpeedLines: Attachment<SVGSVGElement> = (svgEl) => {
		if (reducedMotion) return;
		const lines = svgEl.querySelectorAll<SVGLineElement>('[data-speed-line]');
		if (lines.length === 0) return;

		const tween = gsap.fromTo(
			lines,
			{ opacity: 0.14, strokeDashoffset: 80 },
			{
				opacity: 0.65,
				strokeDashoffset: 0,
				duration: 1.05,
				stagger: 0.06,
				repeat: -1,
				yoyo: true,
				ease: 'power2.inOut'
			}
		);

		return () => {
			tween.kill();
		};
	};
</script>

<main class="monograph-house" {@attach attachKineticRibbon}>
	<!-- Editorial Masthead -->
	<header class="masthead">
		<div class="house-mark">
			<span class="brass-bar" aria-hidden="true"></span>
			<span class="house-name">ÉDITIONS CORBUSIER</span>
			<span class="house-city mono">PARIS · RUE DE SÈVRES</span>
		</div>

		<div class="view-nav" role="tablist" aria-label="Monograph views">
			{#each VIEWS as v (v.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeView === v.id}
					class={['nav-tab mono', { 'is-active': activeView === v.id }]}
					onclick={() => (activeView = v.id)}
				>
					{v.label}
				</button>
			{/each}
		</div>

		<div class="masthead-tools">
			<button
				type="button"
				class="tool-btn mono"
				onclick={() => (fanSpread = !fanSpread)}
			>
				{fanSpread ? 'STACK' : 'SPREAD'}
			</button>
			<label class="tilt-control mono">
				<span>SLANT {ribbonTilt}°</span>
				<input
					type="range"
					min="0"
					max="22"
					step="1"
					bind:value={ribbonTilt}
					class="brass-range"
					aria-label="Architectural ticker slant angle"
				/>
			</label>
		</div>
	</header>

	<!-- Architectural Ticker Ribbon -->
	<div class="skew-ribbon" aria-hidden="true">
		<div class="skew-tilt" style="transform: skewX({reducedMotion ? 0 : -ribbonTilt}deg);">
			<div class="skew-track mono" data-skew-track>
				<span>MODULOR 226 · BÉTON BRUT · POISSY 1931 · RONCHAMP 1955 · MARSEILLE 1952 · PARIS 1933 · ARCHIVAL ELEVATIONS ·</span>
				<span>MODULOR 226 · BÉTON BRUT · POISSY 1931 · RONCHAMP 1955 · MARSEILLE 1952 · PARIS 1933 · ARCHIVAL ELEVATIONS ·</span>
			</div>
		</div>
	</div>

	<!-- Asymmetric Editorial Monograph Spread -->
	<section
		class="spread-layout"
		onpointermove={handleStageParallax}
		onpointerup={stopRotate3D}
		aria-label="Architectural Monograph Spread"
	>
		<!-- Left Editorial Colophon Column -->
		<aside class="editorial-colophon">
			<p class="vol-tag mono">VOL. IV · ARCHIVAL EDITION</p>
			<h1 class="display-heading" data-text="ŒUVRE COMPLÈTE">ŒUVRE COMPLÈTE</h1>
			<p class="colophon-copy">
				Four canonical elevations drafted in Modulor proportion. Select any plate to inspect its colophon, or open the bound folio to examine the sheet in three dimensions.
			</p>

			<dl class="edition-specs mono">
				<div>
					<dt>CATALOGUE</dt>
					<dd>1931 — 1955</dd>
				</div>
				<div>
					<dt>PLATES</dt>
					<dd>04 MONOGRAPHS</dd>
				</div>
				<div>
					<dt>PROPORTION</dt>
					<dd class="brass">1 : 1.618</dd>
				</div>
			</dl>
		</aside>

		<!-- Main Exhibit Canvas -->
		<div class="spread-canvas">
			{#if activeView === 'plates'}
				<div class={['fan-stage', { 'is-fanned': fanSpread }]}>
					{#each plates as plate, idx (plate.id)}
						<button
							type="button"
							class={['flip-card', { 'is-flipped': Boolean(flippedIds[plate.id]) }]}
							style="--fan-angle: {(idx - 1.5) * (fanSpread ? 5.5 : 0.8)}deg; --fan-y: {Math.abs(idx - 1.5) * (fanSpread ? 10 : 1)}px;"
							onclick={() => toggleFlip(plate.id)}
						>
							<span class="card-inner">
								<span class="card-face card-front">
									<span class="plate-head mono">
										<span>{plate.code}</span>
										<span class="brass">{plate.year}</span>
									</span>
									<span class="parallax-window">
										<svg
											viewBox="0 0 240 160"
											class="plate-svg"
											style="transform: translate3d({parallaxX}px, {parallaxY}px, 0) scale(1.1);"
											aria-hidden="true"
										>
											<defs>
												<pattern id={`hatch-${plate.id}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
													<line x1="0" y1="0" x2="0" y2="6" stroke="oklch(0.77 0.118 82 / 0.28)" stroke-width="1" />
												</pattern>
												<pattern id={`grid-${plate.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
													<path d="M 20 0 L 0 0 0 20" fill="none" stroke="oklch(0.92 0.01 85 / 0.07)" stroke-width="0.7" />
												</pattern>
											</defs>
											<!-- Drafting paper ground & fine grid -->
											<rect width="240" height="160" fill="oklch(0.155 0.008 74)" />
											<rect width="240" height="160" fill={`url(#grid-${plate.id})`} />
											<!-- Datum ground line & elevation ticks -->
											<line x1="12" y1="132" x2="228" y2="132" stroke="oklch(0.77 0.118 82 / 0.55)" stroke-width="1" />
											<line x1="12" y1="36" x2="228" y2="36" stroke="oklch(0.92 0.01 85 / 0.14)" stroke-width="0.7" stroke-dasharray="3 3" />

											{#if plate.motif === 'villa'}
												<!-- Villa Savoye: Solarium windbreak, upper volume, ribbon window, pilotis -->
												<path d="M84,26 Q102,16 122,26 L150,26 L150,48 L84,48 Z" fill={`url(#hatch-${plate.id})`} stroke="oklch(0.77 0.118 82)" stroke-width="1.2" />
												<rect x="30" y="48" width="180" height="44" fill="oklch(0.24 0.01 76)" stroke="oklch(0.92 0.012 85)" stroke-width="1.4" />
												<rect x="30" y="61" width="180" height="14" fill="oklch(0.14 0.008 75)" stroke="oklch(0.77 0.118 82)" stroke-width="1" />
												<line x1="75" y1="61" x2="75" y2="75" stroke="oklch(0.77 0.118 82 / 0.65)" stroke-width="0.9" />
												<line x1="120" y1="61" x2="120" y2="75" stroke="oklch(0.77 0.118 82 / 0.65)" stroke-width="0.9" />
												<line x1="165" y1="61" x2="165" y2="75" stroke="oklch(0.77 0.118 82 / 0.65)" stroke-width="0.9" />
												<!-- Recessed ground drum -->
												<rect x="64" y="92" width="112" height="40" fill={`url(#hatch-${plate.id})`} stroke="oklch(0.92 0.012 85 / 0.45)" stroke-width="1" />
												<!-- Five slender pilotis -->
												<line x1="38" y1="92" x2="38" y2="132" stroke="oklch(0.92 0.012 85)" stroke-width="2.4" />
												<line x1="79" y1="92" x2="79" y2="132" stroke="oklch(0.92 0.012 85)" stroke-width="2.4" />
												<line x1="120" y1="92" x2="120" y2="132" stroke="oklch(0.92 0.012 85)" stroke-width="2.4" />
												<line x1="161" y1="92" x2="161" y2="132" stroke="oklch(0.92 0.012 85)" stroke-width="2.4" />
												<line x1="202" y1="92" x2="202" y2="132" stroke="oklch(0.92 0.012 85)" stroke-width="2.4" />
											{:else if plate.motif === 'chapel'}
												<!-- Ronchamp: Sculpted dark shell roof, battered white concrete wall, deep light slots -->
												<path d="M22,64 Q108,24 218,34 L204,58 Q112,50 32,74 Z" fill="oklch(0.28 0.014 78)" stroke="oklch(0.77 0.118 82)" stroke-width="1.4" />
												<path d="M36,72 L198,58 L190,132 L44,132 Z" fill="oklch(0.22 0.01 76)" stroke="oklch(0.92 0.012 85)" stroke-width="1.3" />
												<path d="M168,26 Q182,16 192,28 L192,62 L168,62 Z" fill={`url(#hatch-${plate.id})`} stroke="oklch(0.92 0.012 85 / 0.75)" stroke-width="1.1" />
												<!-- Irregular splayed stained-glass apertures -->
												<rect x="58" y="84" width="14" height="18" fill="oklch(0.77 0.118 82 / 0.65)" />
												<rect x="82" y="78" width="22" height="12" fill="oklch(0.92 0.012 85 / 0.45)" />
												<rect x="114" y="92" width="16" height="22" fill="oklch(0.77 0.118 82 / 0.45)" />
												<rect x="142" y="74" width="12" height="16" fill="oklch(0.65 0.12 36 / 0.65)" />
												<rect x="164" y="96" width="14" height="12" fill="oklch(0.92 0.012 85 / 0.55)" />
												<rect x="82" y="102" width="12" height="16" fill="oklch(0.77 0.118 82 / 0.35)" />
											{:else if plate.motif === 'pavilion'}
												<!-- Pavillon Suisse: Cantilevered prism, horizontal glazing, sculpted concrete piers -->
												<rect x="24" y="34" width="192" height="58" fill="oklch(0.23 0.01 76)" stroke="oklch(0.92 0.012 85)" stroke-width="1.4" />
												<rect x="24" y="46" width="192" height="12" fill={`url(#hatch-${plate.id})`} stroke="oklch(0.77 0.118 82 / 0.8)" stroke-width="0.9" />
												<rect x="24" y="68" width="192" height="12" fill={`url(#hatch-${plate.id})`} stroke="oklch(0.77 0.118 82 / 0.8)" stroke-width="0.9" />
												<!-- Vertical steel mullions -->
												<line x1="62" y1="34" x2="62" y2="92" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="0.8" />
												<line x1="100" y1="34" x2="100" y2="92" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="0.8" />
												<line x1="138" y1="34" x2="138" y2="92" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="0.8" />
												<line x1="176" y1="34" x2="176" y2="92" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="0.8" />
												<!-- Sculpted tapered piers -->
												<polygon points="62,92 84,92 78,132 68,132" fill="oklch(0.77 0.118 82)" />
												<polygon points="156,92 178,92 172,132 162,132" fill="oklch(0.77 0.118 82)" />
												<rect x="96" y="102" width="48" height="30" fill="oklch(0.19 0.008 75)" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="1" />
											{:else}
												<!-- Unité d'Habitation: Roof sculpture, Modulor brise-soleil grid, heavy pilotis -->
												<path d="M72,22 L92,22 L96,34 L68,34 Z" fill="oklch(0.77 0.118 82 / 0.85)" />
												<rect x="136" y="18" width="28" height="16" fill={`url(#hatch-${plate.id})`} stroke="oklch(0.92 0.012 85 / 0.7)" stroke-width="1" />
												<rect x="44" y="34" width="152" height="74" fill="oklch(0.22 0.01 76)" stroke="oklch(0.92 0.012 85)" stroke-width="1.4" />
												<!-- Brise-soleil modular cells -->
												<line x1="44" y1="52" x2="196" y2="52" stroke="oklch(0.77 0.118 82 / 0.75)" stroke-width="1" />
												<line x1="44" y1="70" x2="196" y2="70" stroke="oklch(0.92 0.012 85 / 0.45)" stroke-width="1" />
												<line x1="44" y1="88" x2="196" y2="88" stroke="oklch(0.77 0.118 82 / 0.75)" stroke-width="1" />
												<line x1="82" y1="34" x2="82" y2="108" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="0.9" />
												<line x1="120" y1="34" x2="120" y2="108" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="0.9" />
												<line x1="158" y1="34" x2="158" y2="108" stroke="oklch(0.92 0.012 85 / 0.35)" stroke-width="0.9" />
												<rect x="82" y="52" width="38" height="18" fill="oklch(0.77 0.118 82 / 0.26)" />
												<rect x="120" y="70" width="38" height="18" fill="oklch(0.65 0.12 36 / 0.3)" />
												<!-- Monumental pilotis legs -->
												<polygon points="56,108 72,108 68,132 60,132" fill="oklch(0.92 0.012 85)" />
												<polygon points="112,108 128,108 124,132 116,132" fill="oklch(0.92 0.012 85)" />
												<polygon points="168,108 184,108 180,132 172,132" fill="oklch(0.92 0.012 85)" />
											{/if}

											<!-- Metric architectural scale bar -->
											<line x1="16" y1="147" x2="56" y2="147" stroke="oklch(0.77 0.118 82)" stroke-width="1.2" />
											<line x1="16" y1="143" x2="16" y2="150" stroke="oklch(0.77 0.118 82)" stroke-width="1" />
											<line x1="36" y1="145" x2="36" y2="150" stroke="oklch(0.77 0.118 82)" stroke-width="1" />
											<line x1="56" y1="143" x2="56" y2="150" stroke="oklch(0.77 0.118 82)" stroke-width="1" />
										</svg>
									</span>
									<span class="plate-title">{plate.title}</span>
									<span class="plate-sub mono">
										<span>{plate.city}</span>
										<span class="brass">{plate.scale}</span>
									</span>
								</span>

								<span class="card-face card-back">
									<span class="plate-head mono">
										<span>COLOPHON</span>
										<span class="brass">{plate.code}</span>
									</span>
									<span class="back-body">
										<span class="back-title">{plate.title}</span>
										<span class="back-elev mono brass">{plate.elevation}</span>
										<span class="back-notes">{plate.notes}</span>
									</span>
									<span class="back-foot mono">RETURN TO ELEVATION</span>
								</span>
							</span>
						</button>
					{/each}
				</div>
			{:else if activeView === 'folio'}
				<div class="book-stage">
					<div
						class="book-viewport"
						role="slider"
						tabindex="0"
						aria-label="Bound monograph angle — drag or use arrow keys to tilt, 0 or Home to reset"
						aria-valuemin={-45}
						aria-valuemax={45}
						aria-valuenow={Math.round(rotY)}
						aria-valuetext={`Pitch ${Math.round(rotX)} degrees, yaw ${Math.round(rotY)} degrees`}
						onpointerdown={startRotate3D}
						onpointermove={moveRotate3D}
						onpointerup={stopRotate3D}
						onpointercancel={stopRotate3D}
						onkeydown={handleBookKeydown}
					>
						<div class="book-rig" style="transform: rotateX({rotX}deg) rotateY({rotY}deg);">
							<div class="book-cover-left">
								<span class="mono brass">{activeFolio.code} · {activeFolio.year}</span>
								<h2>{activeFolio.title}</h2>
								<p class="folio-notes">{activeFolio.notes}</p>
								<span class="mono folio-loc">{activeFolio.city} · {activeFolio.scale}</span>
							</div>
							<div class={['book-leaf', { 'is-turned': bookPage % 2 === 1 }]}>
								<div class="leaf-front">
									<span class="mono brass">RECTO · {activeFolio.elevation}</span>
									<p class="mono">PITCH {Math.round(rotX)}° · YAW {Math.round(rotY)}°</p>
								</div>
								<div class="leaf-back">
									<span class="mono brass">VERSO · MODULOR</span>
									<p class="mono">RATIO 1 : 1.618 · PARIS</p>
								</div>
							</div>
						</div>
					</div>
					<div class="book-actions">
						<button type="button" class="ctrl-btn primary mono" onclick={() => (bookPage = (bookPage + 1) % plates.length)}>
							TURN FOLIO ({bookPage + 1} / {plates.length})
						</button>
						<button type="button" class="ctrl-btn mono" onclick={() => { rotX = -8; rotY = 14; }}>
							LEVEL SHEET
						</button>
					</div>
				</div>
			{:else if activeView === 'index'}
				<div class="sortable-stage">
					<p class="mono sort-hint">CURATORIAL SEQUENCE — DRAG OR REORDER PLATES FOR EXHIBITION CATALOGUE</p>
					<ul class="sortable-list">
						{#each plates as plate, idx (plate.id)}
							<li
								class="sort-item"
								draggable="true"
								ondragstart={() => handleDragStart(idx)}
								ondragover={(e) => e.preventDefault()}
								ondrop={() => handleDrop(idx)}
							>
								<span class="mono sort-rank">0{idx + 1}</span>
								<div class="sort-info">
									<span class="sort-name">{plate.title}</span>
									<span class="mono sort-meta">{plate.code} · {plate.city} · {plate.year} · {plate.scale}</span>
								</div>
								<div class="sort-controls">
									<button type="button" class="mini-btn mono" onclick={() => movePlate(idx, -1)} aria-label={`Move ${plate.title} earlier`}>
										↑
									</button>
									<button type="button" class="mini-btn mono" onclick={() => movePlate(idx, 1)} aria-label={`Move ${plate.title} later`}>
										↓
									</button>
								</div>
							</li>
						{/each}
					</ul>
				</div>
			{:else}
				<div class="trail-stage" onpointermove={handleContactMove} role="region" aria-label="Archival contact sheet">
					{#if radialGuidesOn}
						<svg class="speed-svg" {@attach attachSpeedLines} viewBox="0 0 600 360" aria-hidden="true">
							{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as i (i)}
								<line
									x1="300"
									y1="180"
									x2={300 + Math.cos((i / 12) * Math.PI * 2) * 340}
									y2={180 + Math.sin((i / 12) * Math.PI * 2) * 210}
									class="speed-ray"
									stroke-dasharray="48 24"
									data-speed-line
								/>
							{/each}
						</svg>
					{/if}
					<div class="trail-center">
						<span class="mono brass">GLIDE CURSOR TO PLACE ARCHIVAL PROOF STAMPS</span>
						<div class="contact-bar">
							<span class="mono trail-count">PROOFS: {trailStamps.length}</span>
							<button type="button" class="mini-btn mono" onclick={() => (radialGuidesOn = !radialGuidesOn)}>
								RADIAL RAYS: {radialGuidesOn ? 'ON' : 'OFF'}
							</button>
						</div>
					</div>
					{#each trailStamps as stamp (stamp.id)}
						<div
							class="trail-card mono"
							style="left: {stamp.x}px; top: {stamp.y}px; transform: translate(-50%, -50%) rotate({stamp.rot}deg);"
						>
							<span class="brass">{stamp.code}</span>
							<span>{stamp.title}</span>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.175 0.008 75);
		color: oklch(0.925 0.012 85);
		font-family: 'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.monograph-house {
		--concrete: oklch(0.175 0.008 75);
		--elev: oklch(0.22 0.009 75);
		--deep: oklch(0.145 0.007 75);
		--brass: oklch(0.77 0.118 82);
		--chalk: oklch(0.925 0.012 85);
		--muted: oklch(0.67 0.014 80);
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

	.monograph-house *,
	.monograph-house *::before,
	.monograph-house *::after {
		box-sizing: border-box;
	}

	.mono {
		font-family: 'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
		font-variant-numeric: tabular-nums;
	}

	.brass {
		color: var(--brass);
	}

	.masthead {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.1rem;
		background: var(--deep);
		border-bottom: 1px solid var(--line);
	}

	.house-mark {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.brass-bar {
		width: 3px;
		height: 1.05rem;
		background: var(--brass);
	}

	.house-name {
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.12em;
	}

	.house-city {
		display: none;
		font-size: 0.65rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.view-nav {
		display: flex;
		gap: 0.3rem;
		flex-wrap: wrap;
	}

	.nav-tab,
	.tool-btn,
	.ctrl-btn,
	.mini-btn {
		min-height: 44px;
		padding: 0.45rem 0.75rem;
		border: 1px solid var(--line);
		background: transparent;
		color: var(--chalk);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.nav-tab.is-active,
	.ctrl-btn.primary {
		background: var(--brass);
		color: oklch(0.14 0.01 75);
		border-color: var(--brass);
	}

	.masthead-tools {
		display: none;
		align-items: center;
		gap: 0.75rem;
	}

	.tilt-control {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.brass-range {
		width: 88px;
		accent-color: var(--brass);
		cursor: pointer;
	}

	.skew-ribbon {
		overflow: hidden;
		border-bottom: 1px solid var(--line);
		background: oklch(0.155 0.008 75);
		padding: 0.42rem 0;
	}

	.skew-tilt {
		will-change: transform;
		transition: transform 120ms ease-out;
	}

	.skew-track {
		display: flex;
		width: max-content;
		gap: 2rem;
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		color: var(--brass);
		white-space: nowrap;
		will-change: transform;
	}

	.spread-layout {
		flex: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
		padding: 1.25rem 1rem 1.75rem;
	}

	.editorial-colophon {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--line);
	}

	.vol-tag {
		margin: 0;
		font-size: 0.64rem;
		letter-spacing: 0.16em;
		color: var(--brass);
		font-weight: 700;
	}

	/* Dual-layer Color-Split Hover Typography */
	.display-heading {
		position: relative;
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: clamp(1.85rem, 4.5vw, 2.85rem);
		line-height: 1.02;
		letter-spacing: -0.02em;
		color: var(--chalk);
	}

	.display-heading::after {
		content: attr(data-text);
		position: absolute;
		inset: 0;
		color: var(--brass);
		clip-path: inset(0 0 54% 0);
		transition: clip-path 320ms ease;
		pointer-events: none;
	}

	@media (hover: hover) and (pointer: fine) {
		.display-heading:hover::after {
			clip-path: inset(0 0 0% 0);
		}
	}

	.colophon-copy {
		margin: 0;
		font-size: 0.84rem;
		line-height: 1.6;
		color: var(--muted);
		max-width: 38ch;
	}

	.edition-specs {
		margin: 0.5rem 0 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.65rem;
		padding-top: 0.85rem;
		border-top: 1px solid var(--line);
	}

	.edition-specs dt {
		font-size: 0.58rem;
		letter-spacing: 0.12em;
		color: var(--muted);
		margin-bottom: 0.2rem;
	}

	.edition-specs dd {
		margin: 0;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.spread-canvas {
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-width: 0;
	}

	.fan-stage {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.9rem;
		align-items: center;
		padding: 0.75rem 0.2rem;
		perspective: 1200px;
	}

	.flip-card {
		background: transparent;
		border: none;
		padding: 0;
		min-height: 270px;
		cursor: pointer;
		text-align: left;
		color: inherit;
		perspective: 1100px;
		transform: rotate(var(--fan-angle, 0deg)) translateY(var(--fan-y, 0px));
		transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.card-inner {
		position: relative;
		display: block;
		width: 100%;
		height: 270px;
		transform-style: preserve-3d;
		transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.flip-card.is-flipped .card-inner {
		transform: rotateY(180deg);
	}

	.card-face {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		background: var(--deep);
		border: 1px solid var(--line-strong);
		padding: 0.8rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.55rem;
	}

	.card-back {
		transform: rotateY(180deg);
		background: oklch(0.205 0.012 78);
		border-color: var(--brass);
	}

	.plate-head {
		display: flex;
		justify-content: space-between;
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.parallax-window {
		display: block;
		overflow: hidden;
		border: 1px solid var(--line);
		height: 152px;
	}

	.plate-svg {
		width: 100%;
		height: 100%;
		display: block;
		transition: transform 140ms ease-out;
	}

	.plate-title {
		font-family: Georgia, 'Times New Roman', serif;
		font-size: 1rem;
		font-weight: 400;
	}

	.plate-sub {
		display: flex;
		justify-content: space-between;
		font-size: 0.6rem;
		color: var(--muted);
		letter-spacing: 0.08em;
	}

	.back-body {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.back-title {
		font-family: Georgia, 'Times New Roman', serif;
		font-size: 1.15rem;
	}

	.back-elev {
		font-size: 0.64rem;
		letter-spacing: 0.08em;
		font-weight: 700;
	}

	.back-notes {
		font-size: 0.76rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.back-foot {
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		color: var(--brass);
	}

	/* 3D Folio Stage */
	.book-stage {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.2rem;
		padding: 1rem 0;
	}

	.book-viewport {
		width: 100%;
		min-height: 290px;
		display: grid;
		place-items: center;
		perspective: 1100px;
		cursor: grab;
		touch-action: none;
		border: 1px solid var(--line);
		background: oklch(0.155 0.008 75);
		padding: 1.5rem;
	}

	.book-rig {
		display: grid;
		grid-template-columns: 1fr 1fr;
		width: min(500px, 100%);
		min-height: 220px;
		transform-style: preserve-3d;
		transition: transform 100ms ease-out;
	}

	.book-cover-left {
		background: var(--elev);
		border: 1px solid var(--line-strong);
		padding: 1.15rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.book-cover-left h2 {
		margin: 0;
		font-family: Georgia, 'Times New Roman', serif;
		font-weight: 400;
		font-size: 1.3rem;
	}

	.folio-notes {
		margin: 0;
		font-size: 0.78rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.folio-loc {
		font-size: 0.62rem;
		color: var(--muted);
	}

	.book-leaf {
		position: relative;
		transform-origin: left center;
		transform-style: preserve-3d;
		transition: transform 620ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.book-leaf.is-turned {
		transform: rotateY(-155deg);
	}

	.leaf-front,
	.leaf-back {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		border: 1px solid var(--brass);
		background: var(--deep);
		padding: 1.15rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.leaf-back {
		transform: rotateY(180deg);
		background: oklch(0.2 0.012 78);
	}

	.book-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	/* Sortable Index Stage */
	.sortable-stage {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.sort-hint {
		margin: 0;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	.sortable-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.sort-item {
		display: grid;
		grid-template-columns: 36px 1fr auto;
		align-items: center;
		gap: 0.75rem;
		padding: 0.85rem 1rem;
		background: var(--deep);
		border: 1px solid var(--line);
		cursor: grab;
	}

	.sort-rank {
		font-size: 0.82rem;
		font-weight: 700;
		color: var(--brass);
	}

	.sort-info {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.sort-name {
		font-family: Georgia, 'Times New Roman', serif;
		font-size: 1rem;
	}

	.sort-meta {
		font-size: 0.64rem;
		color: var(--muted);
	}

	.sort-controls {
		display: flex;
		gap: 0.35rem;
	}

	/* Contact Sheet Trail Stage */
	.trail-stage {
		position: relative;
		min-height: 360px;
		background: var(--deep);
		border: 1px solid var(--line);
		overflow: hidden;
		display: grid;
		place-items: center;
	}

	.speed-svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	.speed-ray {
		stroke: var(--brass);
		stroke-width: 1;
	}

	.trail-center {
		position: relative;
		z-index: 2;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.65rem;
		text-align: center;
		padding: 1rem;
	}

	.contact-bar {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.trail-count {
		font-size: 0.68rem;
		color: var(--muted);
	}

	.trail-card {
		position: absolute;
		z-index: 1;
		padding: 0.45rem 0.65rem;
		background: oklch(0.2 0.012 78 / 0.92);
		border: 1px solid var(--brass);
		font-size: 0.62rem;
		display: inline-flex;
		gap: 0.45rem;
		pointer-events: none;
	}

	@media (hover: hover) and (pointer: fine) {
		.nav-tab:not(.is-active):hover,
		.tool-btn:hover,
		.ctrl-btn:not(.primary):hover,
		.mini-btn:hover {
			border-color: var(--brass);
			background: oklch(0.22 0.012 78);
		}
	}

	@media (min-width: 900px) {
		.masthead {
			padding: 0.85rem 2rem;
		}

		.house-city,
		.masthead-tools {
			display: inline-flex;
		}

		.spread-layout {
			grid-template-columns: 300px minmax(0, 1fr);
			gap: 2.25rem;
			padding: 2rem 2.25rem;
			align-items: center;
		}

		.editorial-colophon {
			border-bottom: none;
			border-right: 1px solid var(--line);
			padding-bottom: 0;
			padding-right: 2rem;
			height: 100%;
			justify-content: center;
		}

		.edition-specs {
			grid-template-columns: 1fr;
			gap: 0.75rem;
		}

		.fan-stage {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 1.1rem;
		}

		.flip-card,
		.card-inner {
			min-height: 315px;
			height: 315px;
		}

		.parallax-window {
			height: 185px;
		}
	}
</style>
