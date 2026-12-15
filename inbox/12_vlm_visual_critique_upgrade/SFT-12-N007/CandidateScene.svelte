<script lang="ts">
	import '@fontsource-variable/newsreader';
	import '@fontsource-variable/jetbrains-mono';
	import gsap from 'gsap';
	import type { Attachment } from 'svelte/attachments';

	interface VesselRecord {
		readonly id: string;
		readonly kilnCode: string;
		readonly name: string;
		readonly clayBody: string;
		readonly firingHours: number;
		readonly peakTempC: number;
		readonly ashGlaze: string;
		readonly kilnShelf: string;
		readonly note: string;
		readonly bodyPath: string;
		readonly footPath: string;
		readonly rimCx: number;
		readonly rimCy: number;
		readonly rimRx: number;
		readonly rimRy: number;
		readonly peakX: number;
		readonly peakY: number;
		readonly dimensions: string;
	}

	const VESSELS: readonly VesselRecord[] = [
		{
			id: 'kk-01',
			kilnCode: 'ANAGAMA-14',
			name: 'Kurotani Tea Bowl (Chawan)',
			clayBody: 'Coarse Shigaraki Iron Clay',
			firingHours: 108,
			peakTempC: 1295,
			ashGlaze: 'Natural Red Pine Fly-Ash',
			kilnShelf: 'Front Firebox Ledge',
			note: 'Placed on the front shelf beside the firebox; vitrified olive-ochre shoulder with quiet charcoal scorch.',
			bodyPath: 'M80 62 C 72 104, 84 146, 112 162 L 168 162 C 196 146, 208 104, 200 62 Z',
			footPath: 'M112 162 L 116 174 L 164 174 L 168 162',
			rimCx: 140,
			rimCy: 62,
			rimRx: 60,
			rimRy: 11,
			peakX: 356,
			peakY: 22,
			dimensions: 'Ø 124 mm × H 86 mm'
		},
		{
			id: 'kk-02',
			kilnCode: 'ANAGAMA-15',
			name: 'Tall Water Jar (Mizusashi)',
			clayBody: 'Unwashed Tamba Stoneware',
			firingHours: 116,
			peakTempC: 1310,
			ashGlaze: 'Kiln-Drip Amber Feldspar',
			kilnShelf: 'Central Flue Arch',
			note: 'Wheel-thrown slowly without rib smoothing; subtle spiral throwing rings catch diffused shoji light.',
			bodyPath: 'M98 34 C 92 78, 90 128, 102 164 L 178 164 C 190 128, 188 78, 182 34 Z',
			footPath: 'M102 164 L 106 174 L 174 174 L 178 164',
			rimCx: 140,
			rimCy: 34,
			rimRx: 42,
			rimRy: 8,
			peakX: 392,
			peakY: 18,
			dimensions: 'Ø 152 mm × H 194 mm'
		},
		{
			id: 'kk-03',
			kilnCode: 'ANAGAMA-16',
			name: 'Incense Vessel (Koro)',
			clayBody: 'Kyoto Mountain Clay + Sand',
			firingHours: 96,
			peakTempC: 1260,
			ashGlaze: 'Matte Cedar Ash Veil',
			kilnShelf: 'Rear Reduction Floor',
			note: 'Cooled over five days in sealed reduction atmosphere to preserve raw iron speckles and quiet grain.',
			bodyPath: 'M96 76 C 72 98, 76 142, 114 156 L 166 156 C 204 142, 208 98, 184 76 Z',
			footPath: 'M106 152 L 100 174 M140 156 L 140 174 M174 152 L 180 174',
			rimCx: 140,
			rimCy: 76,
			rimRx: 44,
			rimRy: 9,
			peakX: 320,
			peakY: 30,
			dimensions: 'Ø 118 mm × H 92 mm'
		},
		{
			id: 'kk-04',
			kilnCode: 'ANAGAMA-17',
			name: 'Hanging Flower Vessel (Hanaire)',
			clayBody: 'Ayabe Riverbed Stoneware',
			firingHours: 112,
			peakTempC: 1285,
			ashGlaze: 'Smoked Iron-Oxide Blush',
			kilnShelf: 'Side-Stoke Draft Channel',
			note: 'Hand-carved from a single block of aged mountain clay; scarred on one flank by falling pine embers.',
			bodyPath: 'M116 24 C 110 74, 108 130, 120 166 L 160 166 C 172 130, 170 74, 164 24 Z',
			footPath: 'M120 166 L 126 174 L 154 174 L 160 166',
			rimCx: 140,
			rimCy: 24,
			rimRx: 24,
			rimRy: 6,
			peakX: 374,
			peakY: 25,
			dimensions: 'Ø 82 mm × H 238 mm'
		}
	];

	let selectedId = $state<string>(VESSELS[0].id);
	const activeVessel = $derived(VESSELS.find((v) => v.id === selectedId) ?? VESSELS[0]);

	const kilnAttachment: Attachment<HTMLElement> = (node) => {
		const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let ctx: gsap.Context | null = null;

		if (!isReduced) {
			ctx = gsap.context(() => {
				gsap.from('.wabi-rise', {
					y: 16,
					opacity: 0,
					duration: 0.78,
					stagger: 0.08,
					ease: 'power2.out'
				});

				gsap.to('.kiln-breath', {
					opacity: 0.72,
					scale: 1.05,
					duration: 3.8,
					ease: 'sine.inOut',
					repeat: -1,
					yoyo: true
				});
			}, node);
		}

		return () => {
			ctx?.revert();
			gsap.ticker.sleep();
		};
	};
</script>

<main class="wabi-shell" {@attach kilnAttachment}>
	<header class="wabi-header wabi-rise">
		<div class="seal-lockup">
			<span class="hanko-seal" aria-hidden="true">窯</span>
			<div>
				<p class="kiln-brand">KUROTANI KILN</p>
				<p class="kiln-region">AYABE, KYOTO · WOOD-FIRED ANAGAMA ARCHIVE</p>
			</div>
		</div>
		<span class="season-mark">AUTUMN FIRING № 14 · RED PINE FUEL</span>
	</header>

	<section class="ma-layout" aria-labelledby="wabi-heading">
		<div class="vessel-editorial wabi-rise">
			<div>
				<p class="kicker">IMPERMANENCE &amp; MEASURED SILENCE</p>
				<h1 id="wabi-heading" class="wabi-title">
					Ash, Clay, and<br />
					<em>Patient Fire.</em>
				</h1>
				<p class="wabi-prose">
					Each stoneware vessel is shaped from unwashed Ayabe mountain clay and fired continuously
					for five days in a hillside tunnel kiln, where windborne red-pine ash vitrifies into
					natural glaze without synthetic pigments.
				</p>
			</div>

			<div class="vessel-tabs" role="tablist" aria-label="Select stoneware vessel">
				{#each VESSELS as item (item.id)}
					{const isSelected = $derived(item.id === selectedId)}
					<button
						type="button"
						role="tab"
						class="vessel-btn"
						class:is-active={isSelected}
						aria-selected={isSelected}
						onclick={() => {
							selectedId = item.id;
						}}
					>
						<span class="v-code">{item.kilnCode}</span>
						<span class="v-name">{item.name}</span>
						<span class="v-temp">{item.peakTempC} °C</span>
					</button>
				{/each}
			</div>
		</div>

		<aside class="tokonoma-alcove wabi-rise" aria-label="Vessel study alcove">
			<div class="alcove-frame">
				<div class="kiln-breath" aria-hidden="true"></div>
				<svg
					class="vessel-silhouette"
					viewBox="0 0 280 198"
					role="img"
					aria-label={`Silhouette profile of ${activeVessel.name}`}
				>
					<line x1="140" y1="12" x2="140" y2="184" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.22" />
					<path
						d={activeVessel.bodyPath}
						fill="currentColor"
						opacity="0.14"
						stroke="currentColor"
						stroke-width="1.5"
					/>
					<path d={activeVessel.footPath} fill="none" stroke="currentColor" stroke-width="1.5" />
					<ellipse
						cx={activeVessel.rimCx}
						cy={activeVessel.rimCy}
						rx={activeVessel.rimRx}
						ry={activeVessel.rimRy}
						fill="none"
						stroke="currentColor"
						stroke-width="1.2"
						opacity="0.72"
					/>
					<line x1="36" y1="174" x2="244" y2="174" stroke="currentColor" stroke-width="0.9" opacity="0.38" />
					<text x="140" y="191" text-anchor="middle" font-family="'JetBrains Mono Variable', monospace" font-size="8.5" fill="currentColor" opacity="0.6">
						{activeVessel.dimensions}
					</text>
				</svg>
				<p class="alcove-caption">{activeVessel.kilnCode} · {activeVessel.ashGlaze}</p>
			</div>

			<div class="firing-ledger">
				<h2 class="vessel-title">{activeVessel.name}</h2>
				<p class="vessel-note">{activeVessel.note}</p>
				<dl class="kiln-stats">
					<div>
						<dt>CLAY BODY</dt>
						<dd>{activeVessel.clayBody}</dd>
					</div>
					<div>
						<dt>KILN SHELF</dt>
						<dd>{activeVessel.kilnShelf}</dd>
					</div>
					<div>
						<dt>STOKING DURATION</dt>
						<dd>{activeVessel.firingHours} Hours</dd>
					</div>
					<div>
						<dt>PEAK PYROMETER</dt>
						<dd class="is-rust">{activeVessel.peakTempC} °C</dd>
					</div>
				</dl>
			</div>
		</aside>
	</section>

	<section class="thermal-curve wabi-rise" aria-label="Anagama 5-day firing temperature log">
		<div class="tc-head">
			<span>ANAGAMA PYROMETER CURVE · 0H PREHEAT → 108H REDUCTION SOAK → 5-DAY SEALED COOLING</span>
			<span>PEAK {activeVessel.peakTempC} °C · 4.2 CORDS SPLIT RED PINE</span>
		</div>
		<svg class="curve-svg" viewBox="0 0 600 84" role="img" aria-label="Kiln firing temperature profile">
			<line x1="20" y1="72" x2="580" y2="72" stroke="currentColor" stroke-opacity="0.25" />
			<line x1="20" y1="22" x2="580" y2="22" stroke="oklch(0.49 0.11 38)" stroke-opacity="0.3" stroke-dasharray="4 4" />
			<path d="M 20 70 Q 120 64, 210 38 T 360 18 L 420 18 Q 500 44, 580 68" fill="none" stroke="oklch(0.49 0.11 38)" stroke-width="2.2" />
			<circle cx={activeVessel.peakX} cy={activeVessel.peakY} r="4.5" fill="oklch(0.49 0.11 38)" />
			<text x="576" y="16" text-anchor="end" font-family="'JetBrains Mono Variable', monospace" font-size="9" fill="oklch(0.49 0.11 38)">{activeVessel.peakTempC} °C · {activeVessel.kilnCode}</text>
		</svg>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: oklch(0.945 0.015 80);
		color: oklch(0.2 0.01 58);
		font-family: 'Newsreader Variable', Georgia, serif;
		-webkit-font-smoothing: antialiased;
	}

	.wabi-shell {
		--paper: oklch(0.945 0.015 80);
		--card: oklch(0.972 0.011 80);
		--ink: oklch(0.2 0.01 58);
		--muted: oklch(0.43 0.014 58);
		--rust: oklch(0.49 0.11 38);
		--rule: oklch(0.2 0.01 58 / 0.16);

		min-height: 100dvh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 1.25rem 1rem 1.75rem;
		box-sizing: border-box;
		overflow-x: clip;
		background: var(--paper);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.25rem;
	}

	.wabi-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--rule);
	}

	.seal-lockup {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.hanko-seal {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1.5px solid var(--rust);
		color: var(--rust);
		font-size: 1.05rem;
		font-weight: 600;
	}

	.kiln-brand {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: 0.12em;
	}

	.kiln-region,
	.season-mark {
		margin: 0.12rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.ma-layout {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
		flex: 1;
	}

	.vessel-editorial {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.1rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--rust);
	}

	.wabi-title {
		margin: 0 0 0.85rem;
		font-size: clamp(2.6rem, 4.8vw, 4.4rem);
		font-weight: 400;
		line-height: 0.98;
		letter-spacing: -0.02em;
	}

	.wabi-title em {
		font-style: italic;
		color: var(--rust);
	}

	.wabi-prose {
		margin: 0;
		max-width: 52ch;
		font-size: 1rem;
		line-height: 1.65;
		color: var(--muted);
	}

	.vessel-tabs {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--rule);
		background: var(--card);
	}

	.vessel-btn {
		width: 100%;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 0;
		border-bottom: 1px solid var(--rule);
		border-left: 3px solid transparent;
		background: transparent;
		color: var(--ink);
		display: grid;
		grid-template-columns: 96px 1fr auto;
		gap: 0.5rem;
		align-items: center;
		text-align: left;
		cursor: pointer;
	}

	.vessel-btn:last-child {
		border-bottom: 0;
	}

	.vessel-btn.is-active {
		background: oklch(0.49 0.11 38 / 0.08);
		border-left-color: var(--rust);
	}

	.v-code,
	.v-temp {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.72rem;
		color: var(--rust);
	}

	.v-name {
		font-size: 1rem;
		font-weight: 500;
	}

	.tokonoma-alcove {
		background: var(--card);
		border: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
	}

	.alcove-frame {
		position: relative;
		overflow: hidden;
		flex: 1;
		background: oklch(0.925 0.017 78);
		border-bottom: 1px solid var(--rule);
		padding: 1.5rem 1.25rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.kiln-breath {
		position: absolute;
		width: 260px;
		height: 260px;
		border-radius: 999px;
		background: radial-gradient(circle, oklch(0.75 0.09 54 / 0.28), transparent 70%);
		pointer-events: none;
	}

	.vessel-silhouette {
		position: relative;
		width: 100%;
		max-width: 340px;
		height: 245px;
		color: var(--ink);
	}

	.alcove-caption {
		margin: 0.3rem 0 0;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.7rem;
		color: var(--muted);
	}

	.firing-ledger {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.vessel-title {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 500;
	}

	.vessel-note {
		margin: 0;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.kiln-stats {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		border-top: 1px solid var(--rule);
		border-left: 1px solid var(--rule);
	}

	.kiln-stats div {
		padding: 0.6rem 0.75rem;
		border-right: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
	}

	.kiln-stats dt {
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.62rem;
		color: var(--muted);
	}

	.kiln-stats dd {
		margin: 0.2rem 0 0;
		font-size: 0.88rem;
		font-weight: 600;
	}

	.kiln-stats dd.is-rust {
		color: var(--rust);
		font-family: 'JetBrains Mono Variable', monospace;
	}

	.thermal-curve {
		background: var(--card);
		border: 1px solid var(--rule);
		padding: 0.9rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.tc-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: 'JetBrains Mono Variable', monospace;
		font-size: 0.68rem;
		color: var(--muted);
	}

	.curve-svg {
		width: 100%;
		height: 76px;
		display: block;
		color: var(--ink);
	}

	@media (min-width: 1024px) {
		.wabi-shell {
			padding: 1.5rem 2.25rem 2rem;
		}

		.ma-layout {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
			align-items: stretch;
		}
	}
</style>
