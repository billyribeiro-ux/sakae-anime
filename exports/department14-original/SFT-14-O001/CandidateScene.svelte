<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type { Snippet } from 'svelte';

  let { title = 'After Rain', children }: { title?: string; children?: Snippet } = $props();
  let reel = $state(0);
  const exposure = $derived(reel ? 'Silver' : 'Amber');
  const noise = (i: number) => Math.abs(Math.sin(i * 38.9) * 43758.54) % 1;
</script>

{#snippet city()}
  {#each [0, 1, 2] as layer (layer)}
    <g fill={['#643932','#391f22','#140f15'][layer]}>
      {#each Array(24) as _, i (i)}
        {const x = i * 65 - layer * 18}
        {const h = 55 + (1 - layer * .23) * (110 + Math.abs(x - 1060) * .34) * (.3 + noise(i + 43 * layer))}
        <g transform={'translate(' + x + ',' + (566 - h) + ')'}>
          <rect width="68" height={h} />
          <path d="M12 0v-9h29v9m-9 -9v-28" stroke="currentColor" stroke-width="1" style:color="#27171a" />
          {#each Array(22) as __, j (j)}
            {const y = 9 + Math.floor(j / 4) * 13}
            {#if y < h && noise(j * 733 + i * 27 + layer) > .64}
              <rect x={8 + j % 4 * 14} {y} width="6" height="3" fill="#ffbd6c" opacity={.25 + noise(j + i) * .7} />
            {/if}
          {/each}
        </g>
      {/each}
    </g>
  {/each}
{/snippet}

<main class={{cool: reel === 1}}>
  <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="haze" cx="72%" cy="48%" r="61%">
        <stop stop-color="#ffe497"/><stop offset=".2" stop-color="#eb6537"/>
        <stop offset=".51" stop-color="#65242a"/><stop offset="1" stop-color="#100e17"/>
      </radialGradient>
      <pattern id="drizzle" width="172" height="190" patternUnits="userSpaceOnUse">
        {#each Array(64) as _, i (i)}
          <path d={'M'+noise(i)*172+' '+noise(i+74)*190+'l-4 24'} stroke="#ffdccb" opacity={noise(i+3)*.18} />
        {/each}
      </pattern>
    </defs>
    <rect width="1440" height="900" fill="url(#haze)" />
    <circle cx="1040" cy="374" r="118" fill="#ffe7aa" />
    {@render city()}
    <g transform="translate(0 1132) scale(1 -1)" opacity=".7">{@render city()}</g>
    {#each Array(350) as _, k (k)}
      <rect x={1040 + (noise(k)-.5)*(156 + k*.9)} y={566 + k} width={noise(k+7)*70} height="2" fill="#ff9958" opacity={.52*noise(k+3)} />
    {/each}
    <rect class="rain" x="-180" y="-190" width="1800" height="1100" fill="url(#drizzle)" />
  </svg>
  <header><strong>◐　Lantern Negative</strong><span>35 MM　/　02</span></header>
  <section>
    <div>
      <small>Night studies　 —　 Yokohama</small>
      <h1>{title}</h1>
      {#if children}{@render children()}{:else}<p>A city in two exposures</p>{/if}
    </div>
    <button type="button" onclick={() => reel = 1 - reel} aria-label="Switch exposure">
      <span aria-live="polite">0{reel + 1}　 /　 {exposure}</span>　⇄
    </button>
  </section>
</main>

<style>
  main { position:relative; isolation:isolate; min-height:100dvh; display:flex; flex-direction:column; justify-content:space-between; padding:7vw 6vw 10vw; background:oklch(14% .02 12); color:oklch(96% .035 84) }
  svg, main::before { position:absolute; inset:0; width:100%; height:100%; z-index:-2; object-position:77%; }
  svg { width:max(100%,160dvh); left:auto; right:min(0px, (100% - 160dvh)*.26) }
  main { overflow:clip }
  .cool svg { filter:hue-rotate(184deg) saturate(.55) }
  main::before { content:''; z-index:-1; background:linear-gradient(#090810aa,transparent 24% 46%,#08070bcc 91%),repeating-linear-gradient(transparent 0 2px,#0e080e2b 2px 3px) }
  header,section { display:flex; justify-content:space-between; gap:2rem }
  section { flex-direction:column; align-items:start }
  header,small,button { font:500 clamp(10px,1vw,14px) monospace; letter-spacing:.13em; text-transform:uppercase }
  h1,p { margin:0; font:400 clamp(5rem,19vw,15rem)/1.07 'Instrument Serif',serif; letter-spacing:-.045em }
  p { font-size:clamp(1.4rem,2.4vw,3rem); letter-spacing:0 }
  button { min-width:44px; min-height:52px; padding:0 1.5rem; background:#130e13aa; color:inherit; border:1px solid; border-radius:3rem; cursor:pointer }
  button:focus-visible { outline:3px solid; outline-offset:5px }
  @media (hover: hover) and (pointer: fine) { button:hover { background:#fff4d8; color:#231016 } }
  @media (min-width:768px) { main { padding:5vw } }
  @media (min-width:1200px) { section { flex-direction:row; align-items:end } main::before { background:linear-gradient(80deg,#0d0c14c9,transparent 72%),linear-gradient(transparent 60%,#0c090dbb) } }
  @media (prefers-reduced-motion:no-preference) { .rain { animation:fall .67s linear infinite } }
  @keyframes fall { to { transform:translateY(190px) } }
</style>
