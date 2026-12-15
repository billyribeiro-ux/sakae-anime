<script lang="ts">
	import type { Attachment } from 'svelte/attachments';

	const SCENES = [
		{ id: 'SFT-02-N011', title: 'Maison Pellicule', detail: 'Split-curtain shutter & tilt-shift focus pull', world: '35mm cinema noir' },
		{ id: 'SFT-02-N012', title: 'TypoWerk Zürich', detail: 'Rolling odometer drums & 4×4 checkerboard', world: 'Swiss editorial print' },
		{ id: 'SFT-02-N013', title: 'Ateneo Pietra', detail: '3D perspective scroll flip-book & card flip', world: 'Museum warm alabaster' },
		{ id: 'SFT-02-N014', title: 'Stahlwerk Studio', detail: 'Velocity speed-lines & 5×3 random blocks', world: 'Kinetic brutalism' },
		{ id: 'SFT-02-N015', title: 'Auralis Mastering', detail: '2D Canvas stereo waveform scrub console', world: 'Liquid chrome optics' },
		{ id: 'SFT-02-N016', title: 'Villa Caliza', detail: 'Inner-frame parallax & rising scroll curtain', world: 'Concrete & brass' },
		{ id: 'SFT-02-N017', title: 'Katsura Tea & Clay', detail: 'Pinned 5-card radial stoneware glaze fan', world: 'Japanese wabi-sabi' },
		{ id: 'SFT-02-N018', title: 'Atelier Solène', detail: 'OKLCH solar gradient shift & herbarium trail', world: 'Organic botanical fluid' },
		{ id: 'SFT-02-N019', title: 'Stratos Imaging', detail: '2D Canvas pixelate-to-sharp orbital SAR', world: 'Aerospace telemetry HUD' },
		{ id: 'SFT-02-N020', title: 'Prisme Atelier', detail: '2D Canvas 12-fold crystal kaleidoscope scrub', world: 'Iridescent chromatic light' },
		{ id: 'SFT-02-N001', title: 'Sable & Silver', detail: '35mm aperture zoom & horizontal contact reel', world: '35mm cinema noir' },
		{ id: 'SFT-02-N002', title: 'Baukunst Archiv', detail: 'CSS scroll-driven Weltformat poster archive', world: 'Swiss editorial print' },
		{ id: 'SFT-02-N003', title: 'Fondazione Marmo', detail: 'Peeling alabaster exhibition room cards', world: 'Museum warm alabaster' },
		{ id: 'SFT-02-N004', title: 'Kragstein Press', detail: 'Typographic scale portal & kinetic marquee', world: 'Kinetic brutalism' },
		{ id: 'SFT-02-N005', title: 'Klangwerk Acoustics', detail: 'Exploded-spec hardware & acoustic bars', world: 'Liquid chrome optics' },
		{ id: 'SFT-02-N006', title: 'Casa Salina', detail: 'Cross-section reveal & dawn/dusk shutter', world: 'Concrete & brass' },
		{ id: 'SFT-02-N007', title: 'Kobo Shizuku', detail: 'Lenis inertia veils & sticky haiku notes', world: 'Japanese wabi-sabi' },
		{ id: 'SFT-02-N008', title: 'Maison Herbaire', detail: 'Peeling scent cards & OKLCH surface shifts', world: 'Organic botanical fluid' },
		{ id: 'SFT-02-N009', title: 'Valkyrie Launch Systems', detail: 'Altitude telemetry rail & stage separation', world: 'Aerospace telemetry HUD' },
		{ id: 'SFT-02-N010', title: 'Pavillon Verre', detail: 'Dichroic light veil & horizontal gallery run', world: 'Iridescent chromatic light' },
		{ id: 'SFT-10-Q001', title: 'Silvergate Post', detail: 'Render farm & grading queue', world: '35mm cinema noir' },
		{ id: 'SFT-10-Q002', title: 'Satzwerk', detail: 'Editorial approval & issue board', world: 'Swiss editorial print' },
		{ id: 'SFT-10-Q003', title: 'Vellum Hall', detail: 'Conservation & provenance dossiers', world: 'Museum warm alabaster' },
		{ id: 'SFT-10-Q004', title: 'Gantry West', detail: 'Dispatch kanban control room', world: 'Kinetic brutalism' },
		{ id: 'SFT-10-Q005', title: 'Specular Fab', detail: 'Wafer telemetry & live charts', world: 'Liquid chrome optics' },
		{ id: 'SFT-10-Q006', title: 'Plumbline Estates', detail: 'Portfolio & BIM milestone wizard', world: 'Concrete & brass' },
		{ id: 'SFT-10-Q007', title: 'Yohaku', detail: 'Release sign-off & diff studio', world: 'Japanese wabi-sabi' },
		{ id: 'SFT-10-Q008', title: 'Loam Signal', detail: 'Greenhouse node automation', world: 'Organic botanical fluid' },
		{ id: 'SFT-10-Q009', title: 'Apogee Works', detail: 'Mission-ops pipeline + ⌘K palette', world: 'Aerospace telemetry HUD' },
		{ id: 'SFT-10-Q010', title: 'Halation', detail: 'Asset pipeline, inspector & toasts', world: 'Iridescent chromatic light' },
		{ id: 'SFT-07-Q001', title: 'Frontrow Society', detail: 'ui.card-flip · 3D season passes', world: '35mm cinema noir' },
		{ id: 'SFT-07-Q002', title: 'Raster Neue', detail: 'pointer.hover-curtain-split-reveal', world: 'Swiss editorial print' },
		{ id: 'SFT-07-Q003', title: 'Cortile Bianco', detail: 'pointer.hover-fan-cards · study deck', world: 'Museum warm alabaster' },
		{ id: 'SFT-07-Q004', title: 'Cinder Bloc', detail: 'ui.scroll-marquee-velocity · Lenis', world: 'Kinetic brutalism' },
		{ id: 'SFT-07-Q005', title: 'Argento Optical', detail: 'image.hover-inner-parallax · lens stack', world: 'Liquid chrome optics' },
		{ id: 'SFT-07-Q006', title: 'Formwork Archive', detail: 'pointer.hover-image-pixelate · canvas', world: 'Concrete & brass' },
		{ id: 'SFT-07-Q007', title: 'Hollow Reed', detail: 'pointer.click-ripple · matter-js basin', world: 'Japanese wabi-sabi' },
		{ id: 'SFT-07-Q008', title: 'FernAxis Conservatory', detail: 'pointer.drag-rotate-3d · inertia pod', world: 'Organic botanical fluid' },
		{ id: 'SFT-07-Q009', title: 'Karman Vector', detail: 'ui.background-gradient-shift · ops wall', world: 'Aerospace telemetry HUD' },
		{ id: 'SFT-07-Q010', title: 'Prismatica Stage', detail: 'pointer.drag-sortable · cue rack + beams', world: 'Iridescent chromatic light' },
		{ id: 'SFT-07-Q011', title: 'Spliceworks Editorial', detail: 'ui.sortable-drag · splice bench filmstrip', world: '35mm cinema noir' },
		{ id: 'SFT-07-Q012', title: 'Kontur Annual', detail: 'pointer.hover-image-tilt-shift · focus band', world: 'Swiss editorial print' },
		{ id: 'SFT-07-Q013', title: 'Atelier Gesso', detail: 'pointer.image-trail · plaster study cards', world: 'Museum warm alabaster' },
		{ id: 'SFT-07-Q014', title: 'Poster Riot', detail: 'image.hover-cursor-image-trail · echoes', world: 'Kinetic brutalism' },
		{ id: 'SFT-07-Q015', title: 'Vaporwell Studio', detail: 'pointer.cursor-trail · mercury beads', world: 'Liquid chrome optics' },
		{ id: 'SFT-07-Q016', title: 'Foundry FM', detail: 'ui.waveform-scrub · brass playhead', world: 'Concrete & brass' }
	];
	const VIEWPORTS = [
		{ label: '390×844', w: 390, h: 844 },
		{ label: '768×1024', w: 768, h: 1024 },
		{ label: '1440×900', w: 1440, h: 900 }
	];

	let current = $state(SCENES[0].id);
	let vp = $state(2);
	let fit = $state(true);
	let reloadKey = $state(0);
	let availW = $state(1200);
	let availH = $state(800);

	const width = $derived(VIEWPORTS[vp].w);
	const height = $derived(VIEWPORTS[vp].h);
	const scale = $derived(fit ? Math.min(1, availW / width, availH / height) : 1);
	const scene = $derived(SCENES.find((s) => s.id === current) ?? SCENES[0]);

	const stage: Attachment<HTMLElement> = (el) => {
		const ro = new ResizeObserver(() => {
			availW = el.clientWidth;
			availH = el.clientHeight;
		});
		ro.observe(el);
		return () => ro.disconnect();
	};
</script>

<main class="viewer">
	<header class="bar">
		<strong>Sakae-Anime · Dept 02 / 07 / 10 Live Gallery</strong>
		<div class="controls">
			{#each VIEWPORTS as v, i}
				<button type="button" class:active={vp === i} onclick={() => (vp = i)}>{v.label}</button>
			{/each}
			<button type="button" class:active={fit} onclick={() => (fit = !fit)} aria-pressed={fit}>Fit</button>
			<button type="button" onclick={() => (reloadKey += 1)}>↻ Replay</button>
			<a href={`/preview/${current}`} target="_blank" rel="noreferrer">Open ↗</a>
		</div>
	</header>

	<div class="body">
		<nav class="list" aria-label="Scenes">
			{#each SCENES as s (s.id)}
				<button type="button" class="item" class:active={current === s.id} onclick={() => (current = s.id)} aria-pressed={current === s.id}>
					<b>{s.title}</b>
					<span>{s.detail}</span>
					<small>{s.id} · {s.world}</small>
				</button>
			{/each}
		</nav>

		<section class="stage" {@attach stage} aria-label="Scene preview">
			<div class="frame" style:width={`${width * scale}px`} style:height={`${height * scale}px`}>
				{#key `${current}-${reloadKey}`}
					<iframe
						src={`/preview/${current}`}
						title={`${scene.title} — ${scene.detail}`}
						style:width={`${width}px`}
						style:height={`${height}px`}
						style:transform={`scale(${scale})`}
					></iframe>
				{/key}
			</div>
			<p class="caption">{scene.id} · {scene.title} — {width}×{height}{fit && scale < 1 ? ` · scaled ${Math.round(scale * 100)}%` : ''}</p>
		</section>
	</div>
</main>

<style>
	.viewer {
		height: 100dvh;
		display: grid;
		grid-template-rows: auto 1fr;
		background: oklch(14% 0.01 260);
		color: oklch(95% 0.01 90);
		font: 400 0.85rem / 1.45 system-ui, sans-serif;
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1rem;
		align-items: center;
		justify-content: space-between;
		padding: 0.6rem 1rem;
		border-bottom: 1px solid oklch(95% 0.01 90 / 0.14);
	}
	.bar strong {
		letter-spacing: 0.06em;
	}
	.controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.controls button,
	.controls a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 0.8rem;
		background: none;
		border: 1px solid oklch(95% 0.01 90 / 0.22);
		border-radius: 6px;
		color: inherit;
		font: inherit;
		font-size: 0.74rem;
		letter-spacing: 0.08em;
		text-decoration: none;
		cursor: pointer;
	}
	.controls .active {
		background: oklch(80% 0.11 205 / 0.18);
		border-color: oklch(80% 0.11 205);
		color: oklch(85% 0.1 205);
	}
	.body {
		min-height: 0;
		display: grid;
		grid-template-columns: 280px 1fr;
	}
	.list {
		min-height: 0;
		overflow-y: auto;
		display: grid;
		gap: 0.4rem;
		align-content: start;
		padding: 0.8rem;
		border-right: 1px solid oklch(95% 0.01 90 / 0.14);
	}
	.item {
		display: grid;
		gap: 0.15rem;
		text-align: left;
		min-height: 64px;
		background: none;
		border: 1px solid oklch(95% 0.01 90 / 0.14);
		border-radius: 8px;
		padding: 0.55rem 0.7rem;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	.item b {
		font-size: 0.86rem;
	}
	.item span {
		font-size: 0.72rem;
		color: oklch(75% 0.015 260);
	}
	.item small {
		font-size: 0.6rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: oklch(62% 0.02 260);
	}
	.item.active {
		border-color: oklch(80% 0.11 205);
		background: oklch(80% 0.11 205 / 0.1);
	}
	.stage {
		min-width: 0;
		min-height: 0;
		display: grid;
		place-items: center;
		align-content: center;
		gap: 0.7rem;
		padding: 1rem;
		overflow: auto;
		background: repeating-linear-gradient(45deg, oklch(17% 0.01 260) 0 12px, oklch(15% 0.01 260) 12px 24px);
	}
	.frame {
		position: relative;
		overflow: hidden;
		border: 1px solid oklch(95% 0.01 90 / 0.25);
		border-radius: 6px;
		box-shadow: 0 24px 60px oklch(8% 0.01 260 / 0.7);
		background: oklch(14% 0.01 260);
	}
	iframe {
		display: block;
		border: 0;
		transform-origin: top left;
	}
	.caption {
		margin: 0;
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: oklch(68% 0.02 260);
	}
	@media (max-width: 900px) {
		.body {
			grid-template-columns: 1fr;
			grid-template-rows: auto 1fr;
		}
		.list {
			grid-auto-flow: column;
			grid-auto-columns: 220px;
			overflow-x: auto;
			overflow-y: hidden;
			border-right: 0;
			border-bottom: 1px solid oklch(95% 0.01 90 / 0.14);
		}
	}
	@media (hover: hover) and (pointer: fine) {
		.item:hover {
			border-color: oklch(80% 0.11 205 / 0.6);
		}
		.controls button:hover,
		.controls a:hover {
			border-color: oklch(80% 0.11 205);
		}
	}
</style>
