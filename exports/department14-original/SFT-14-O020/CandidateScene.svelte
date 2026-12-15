<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type { Snippet } from 'svelte';
  let { title = 'Fossil', children }: { title?: string; children?: Snippet } = $props();
  let active = $state(0);
  const labels = ['Front', 'Back'];
  const caption = $derived(labels[active]);
</script>

{#snippet legend()}<span>Light sculpture</span>{/snippet}
<main>
  <header><strong>✧　Violet Bureau</strong><span>Oslo　/　13</span></header>
  <article>
    <section><h1>{title}</h1><small>Band　13　 /　 {#if children}{@render children()}{:else}{@render legend()}{/if}</small></section>
    <figure role="img" aria-label="The whorls of a nautilus shell" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <linearGradient id="foil" x2="1" y2="0.58">
        <stop stop-color="var(--b)"/><stop offset=".32" stop-color="var(--a)"/>
        <stop offset=".54" stop-color="var(--c)"/><stop offset=".78" stop-color="var(--a)"/>
        <stop offset="1" stop-color="var(--b)"/>
      </linearGradient>
    </defs>
    <circle r="276" fill="none" stroke="url(#foil)" stroke-width="1.5"/>
    <g class="drift">
      {#each Array(115) as _, i (i)}
        <ellipse transform="rotate({i*8}) translate({163*.981**i} 0) scale({.981**i})" rx="105" ry="78" stroke="var(--bg)" stroke-width="2.5" fill="url(#foil)"/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip frame　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Visible spectrum</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #190d27 l c h); --ink:oklch(from #fff4fd l c h); --a:#e4a2ff; --b:#7647ed; --c:#ff7183;
    color:var(--ink); background:radial-gradient(circle at 50% 52%,#8034e82e,transparent 62%),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,22vw,8rem)/1.03 'Bricolage Grotesque Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:60px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro" "art" "controls"; grid-template-columns:1fr; grid-template-rows:auto 1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(63vw,46dvh)); grid-area:art }
    h1 { font-size:min(8.8vw,16dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 4s cubic-bezier(.45,0,.25,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.45,0,.25,1) }
  }
  @keyframes drift { to { transform:scale(.91) rotate(-8deg) } }
</style>
