<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import type { Snippet } from 'svelte';
  let { title = 'Tide', children }: { title?: string; children?: Snippet } = $props();
  let active = $state(0);
  const labels = ['Original', 'Reverse'];
  const caption = $derived(labels[active]);
</script>

{#snippet legend()}<span>Field drawing</span>{/snippet}
<main>
  <header><strong>❋　Fernwood Studio</strong><span>Sintra　/　17</span></header>
  <article>
    <section><h1>{title}</h1><small>Fig.　17　 /　 {#if children}{@render children()}{:else}{@render legend()}{/if}</small></section>
    <figure role="img" aria-label="Wind moving across a shallow bay" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <g class="drift">
      <circle cy="-159" cx="-47" r="92" fill="var(--a)"/>
      {#each Array(47) as _, i (i)}
        <ellipse cx={55*Math.sin(i*.126)} cy={i*7-161} rx={25+205*Math.sin(i*.066)} ry={9+i*.6} fill="var(--bg)" stroke="var(--ink)" stroke-width="2.2"/>
      {/each}
    </g>
  </svg></figure>
    <div class="controls"><button type="button" aria-pressed={active === 1} onclick={() => active = 1 - active}>Flip proof　↔</button>
    <span aria-live="polite">{caption}</span></div>
  </article>
  <footer><span>Specimen archive</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #102a27 l c h); --ink:oklch(from #eef4cb l c h); --a:#a9db67; --b:#538c6b; --c:#f5d181;
    color:var(--ink); background:radial-gradient(ellipse at center,#84ab4b1a,transparent 70%),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh; border-block-end:1px solid; }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:center }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:400 clamp(2rem,22vw,8rem)/1.03 'Instrument Serif',serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:center }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:50px; cursor:pointer }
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
    h1 { font-size:min(11.2vw,16dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 6s cubic-bezier(.7,0,.3,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.7,0,.3,1) }
  }
  @keyframes drift { to { transform:rotate(-18deg) } }
</style>
