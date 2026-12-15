<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Snippet } from 'svelte';
  let { title = 'Flux', children }: { title?: string; children?: Snippet } = $props();
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived(labels[active]);
</script>

{#snippet legend()}<span>Flight dynamics</span>{/snippet}
<main>
  <header><strong>⌖　Apogee House</strong><span>Kiruna　/　15</span></header>
  <article>
    <section><small>Unit　15　 /　 {#if children}{@render children()}{:else}{@render legend()}{/if}</small><h1>{title}</h1></section>
    <figure role="img" aria-label="A twisted coil of molten wire" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="277" stroke="var(--a)" stroke-width="8" stroke-dasharray="1 6.25" fill="none"/><path d="M-295 0H295M0 -295V295" stroke="var(--ink)" opacity=".5" stroke-dasharray="5 9"/>
    <g class="drift">
      {#each Array(76) as _, i (i)}
        <ellipse transform="translate({126*Math.sin(i*.085)} {i*5.1-191}) rotate({31*Math.cos(i*.085)})" rx="130" ry="58" fill="none" stroke="url(#foil)" stroke-width="5"/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip cut　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Tracking station</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #081c23 l c h); --ink:oklch(from #ddfffd l c h); --a:#52edcb; --b:#13889a; --c:#ff624b;
    color:var(--ink); background:linear-gradient(#7ee4ff0b 1px,transparent 1px) 0 0/32px 32px,linear-gradient(90deg,#7ee4ff0b 1px,transparent 1px) 0 0/32px 32px,var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:start }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:start }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:0; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro art" "controls art"; grid-template-columns:1fr 1.25fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(52vw,72dvh)); grid-area:art }
    h1 { font-size:min(11.4vw,24dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 5s ease-in-out infinite alternate }
    figure { transition: transform .55s ease-in-out }
  }
  @keyframes drift { to { transform:translateY(-14px) scale(.965) } }
</style>
