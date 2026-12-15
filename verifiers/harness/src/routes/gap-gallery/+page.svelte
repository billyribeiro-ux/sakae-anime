<script lang="ts">
	import type { Attachment } from 'svelte/attachments';

	const SCENES = [
		{ id: 'GAP-001', title: 'Büro Lindner', detail: 'SplitText · ScrambleTextPlugin · CustomEase', world: 'Swiss editorial print' },
		{ id: 'GAP-002', title: 'Horlogerie Valmont', detail: 'DrawSVGPlugin · MorphSVGPlugin', world: 'Concrete & brass' },
		{ id: 'GAP-003', title: 'Meridian Astrodynamics', detail: 'MotionPathPlugin orbital telemetry', world: 'Aerospace telemetry HUD' },
		{ id: 'GAP-004', title: 'Kino Archival Lab', detail: 'Draggable · InertiaPlugin 35mm loupe', world: '35mm cinema noir' },
		{ id: 'GAP-005', title: 'Herbarium Solis', detail: 'matter-js 2D rigid-body botanical vault', world: 'Organic botanical fluid' },
		{ id: 'GAP-006', title: 'Klangwerk Modular', detail: 'animejs v5 brutalist step sequencer', world: 'Kinetic brutalism' },
		{ id: 'GAP-007', title: 'Kiln & Kintsugi Studio', detail: 'lottie-web Bodymovin vector playback', world: 'Japanese wabi-sabi' },
		{ id: 'GAP-008', title: 'Valkyr Lidar Optics', detail: 'postprocessing · troika · BVH · simplex terrain', world: 'Liquid chrome optics' },
		{ id: 'GAP-009', title: 'Spectra Optical Foundry', detail: 'gl-matrix · film-burn · wave · kaleidoscope · metaballs · truchet', world: 'Iridescent chromatic light' },
		{ id: 'GAP-010', title: 'Fondazione Bellini', detail: 'pixi.js v8 · particle-morph · cursor-trail', world: 'Museum warm alabaster' },
		{ id: 'GAP-011', title: 'Atelier Lumière Noir', detail: 'curtainsjs · depth parallax · light-sweep · pixel-sort · tilt-shift · glitch', world: '35mm cinema noir' },
		{ id: 'GAP-012', title: 'Nordisk Clearing', detail: 'bits-ui · runed · d3 · lightweight-charts · valibot · phosphor · ViewTransition', world: 'Swiss editorial print' },
		{ id: 'GAP-013', title: 'Atelier Hokusai Press', detail: 'Kuwahara oil-paint · pencil · watercolor · ascii · halftone · pixelate', world: 'Japanese wabi-sabi' },
		{ id: 'GAP-014', title: 'Pelagos Bio-Sim Lab', detail: 'Gray-Scott reaction-diffusion · Game of Life · ocean · blocks · checkerboard', world: 'Organic botanical fluid' },
		{ id: 'GAP-015', title: 'Éditions Corbusier', detail: 'card-flip · fan · book-flip · rotate-3d · skew · sortable · speed-lines · trail', world: 'Concrete & brass' },
		{ id: 'GAP-016', title: 'Verlag Sternberg', detail: 'SplitText · CustomEase Vienna architectural manifesto', world: 'Swiss editorial print' },
		{ id: 'GAP-017', title: 'Atelier Verrerie', detail: 'Three.js · postprocessing · Troika 3D dichroic glass pavilion', world: 'Iridescent chromatic light' },
		{ id: 'GAP-018', title: 'Atelier Calderon', detail: 'matter-js suspended kinetic mobile sculpture', world: 'Museum warm alabaster' },
		{ id: 'GAP-019', title: 'Maison Prisme', detail: 'gl-matrix · WebGL2 caustic kaleidoscope & Truchet loom', world: 'Liquid chrome optics' },
		{ id: 'GAP-020', title: 'Vattenkraft Grid', detail: 'bits-ui · runed · d3 · lightweight-charts · valibot energy OS', world: 'Aerospace telemetry HUD' },
		{ id: 'GAP-021', title: 'Ingenieurbüro Kraft', detail: 'DrawSVGPlugin · MorphSVGPlugin · CustomEase bridge atlas', world: 'Concrete & brass' },
		{ id: 'GAP-022', title: 'Maison Vélours', detail: 'curtainsjs couture lookbook wave & light-sweep plane', world: '35mm cinema noir' },
		{ id: 'GAP-023', title: 'Kinetik Archiv', detail: 'animejs v5 brutalist exhibition poster wall', world: 'Kinetic brutalism' },
		{ id: 'GAP-024', title: 'Observatoire Delaunay', detail: 'pixi.js v8 celestial astrolabe GPU star morph', world: 'Aerospace telemetry HUD' },
		{ id: 'GAP-025', title: 'Kobo Sumiya', detail: 'WebGL2 sumi-e ink wash · halftone · drypoint press', world: 'Japanese wabi-sabi' },
		{ id: 'GAP-026', title: 'Maison Verre', detail: 'WebGL2 SDF raymarched iridescent optical glass & liquid rhodium', world: 'Iridescent chromatic light' }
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
		<strong>Sakae-Anime · GAP-001..GAP-025 Live Review Gallery</strong>
		<div class="controls">
			{#each VIEWPORTS as v, i (v.label)}
				<button type="button" class={[{ active: vp === i }]} onclick={() => (vp = i)}>{v.label}</button>
			{/each}
			<button type="button" class={[{ active: fit }]} onclick={() => (fit = !fit)} aria-pressed={fit}>Fit</button>
			<button type="button" onclick={() => (reloadKey += 1)}>↻ Replay</button>
			<a href={`/gap-preview/${current}`} target="_blank" rel="noreferrer">Open ↗</a>
		</div>
	</header>

	<div class="body">
		<nav class="list" aria-label="GAP Scenes">
			{#each SCENES as s (s.id)}
				<button
					type="button"
					class={['item', { active: current === s.id }]}
					onclick={() => (current = s.id)}
					aria-pressed={current === s.id}
				>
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
						src={`/gap-preview/${current}`}
						title={`${scene.title} — ${scene.detail}`}
						style:width={`${width}px`}
						style:height={`${height}px`}
						style:transform={`scale(${scale})`}
					></iframe>
				{/key}
			</div>
			<p class="caption">
				{scene.id} · {scene.title} — {width}×{height}{fit && scale < 1 ? ` · scaled ${Math.round(scale * 100)}%` : ''}
			</p>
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
		grid-template-columns: 290px 1fr;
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
