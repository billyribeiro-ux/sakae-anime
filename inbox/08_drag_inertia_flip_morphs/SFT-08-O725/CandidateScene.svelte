<script lang="ts">
  import '@fontsource-variable/fraunces';
  let gap=$state(54),speed=$state(4);
  let reverse=$state(false),hold=$state(false);
</script>

<main>
<article>
<header>
<b>25</b>
<h1>Dinghy</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Dinghy">
{#each Array(4) as _,i (i)}
<path d="M0 {385+i*35}q45 -31 90 0t90 0t90 0t90 0t90 0t90 0" stroke-width="12" stroke="var(--wash)"/>
{/each}
<g style:--rate={speed+'s'} class={{hold,reverse}}>
 {#each Array(6) as _,i (i)}
 <g transform="translate({270+(i-2.5)*gap} {270+68*Math.sin(i*1.6)})">
 <g class="rise" style:animation-delay={-i*speed/6+'s'}>
 <path d="M-39 0H39L23 26H-23Z" fill="var(--key)" stroke-width="3"/><path d="M0 -7V-88L38 -7Z" fill="var(--light)"/>
 </g>
 </g>
 {/each}
</g>
</svg>
</figure>
<section><h2>Little boats</h2>

<label>Spacing<input type="range" min="44" max="86" bind:value={gap}/></label>
<nav><button aria-pressed={hold} onclick={()=>hold=!hold}>{hold?'Resume':'Hold'}</button><button aria-pressed={reverse} onclick={()=>reverse=!reverse}>Reverse</button></nav>
<label>Period　{speed}s<input type="range" min="1" max="7" bind:value={speed}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --wash:#317869; --light:#f9b281;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,55px)}
  article{display:grid;align-items:center;width:min(100%,1210px);min-width:0;gap:clamp(18px,3vw,40px)}
  article>*{min-width:0}
  header{grid-area:h;display:flex;align-items:center;gap:16px}
  h1{font-size:clamp(32px,4.4vw,66px)}
  b{display:grid;place-items:center;flex-shrink:0;width:46px;height:46px;font:700 16px monospace;background:var(--key);color:var(--on)}
  section{grid-area:s;display:grid;gap:13px}
  h2{margin:0;font:650 clamp(12px,1.1vw,18px)/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
  figure{grid-area:f;margin:0;display:grid;place-items:center;overflow:hidden;animation:up 1.28s cubic-bezier(.21,.71,.15,1) both}
  @keyframes up{from{opacity:.16;transform:translateY(24px) scale(.93)}}
  button{font-weight:600;padding:.5em .55em;background:var(--paper);transition:.18s}
  button:active{transform:translateY(2px)}
  article{grid-template-areas:"h" "f" "s"}
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.68fr minmax(298px,1fr) }}
  header{align-items:start;flex-direction:column}b{background:transparent;border:1px solid;color:var(--ink);border-radius:50%}figure{background:var(--soft);clip-path:polygon(7% 0,100% 0,100% 93%,93% 100%,0 100%,0 7%)}button{border-radius:16px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  .rise{animation:crest var(--rate) ease-in-out infinite}.hold .rise{animation-play-state:paused}.reverse .rise{animation-direction:reverse}
  @keyframes crest{0%,100%{transform:translateY(49px) rotate(-9deg)}50%{transform:translateY(-79px) rotate(13deg)}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
