<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const uid=$props.id();
  const colors=['#f4c935', '#ff8570', '#88cd7d'];
  const labels=['Lime', 'Peach', 'Apple'];
  let flavor=$state(0),fill=$state(84),bubbles=$state(false);
</script>

<main>
<article>
<header>
<b>19</b>
<h1>Cafe soda</h1>
</header>
<section><h2>Soda bottle</h2>

<label>Level　{fill}%<input type="range" bind:value={fill}/></label>
<nav>{#each labels as name,i (name)}
<button aria-pressed={flavor===i} onclick={()=>flavor=i}>{name}</button>
{/each}</nav>
<button aria-pressed={bubbles} onclick={()=>bubbles=!bubbles}>Bubbles</button>
</section>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Cafe soda">
<defs><clipPath id={uid}><path d="M213 60H327V180L401 247V467H139V247L213 180Z"/></clipPath></defs>
<g clip-path={'url(#'+uid+')'}>
<rect width="540" height="540" fill="var(--soft)" stroke="none"/>
<rect width="540" height="540" y={467-4.07*fill} fill={colors[flavor]} stroke="none"/>
{#if bubbles}
 {#each Array(57) as _,i (i)}
 <circle cx={83+i*137%371} cy={467-4.07*fill+25+i*83%361} r={4+i%13} fill="#fff6" stroke="none"/>
 {/each}
{/if}
</g>
<path d="M213 60H327V180L401 247V467H139V247L213 180Z" stroke-width="8"/>
<rect x="196" y="30" width="148" height="44" fill="var(--wash)" stroke-width="7"/><circle cx="270" cy="325" r="56" fill="var(--paper)" stroke-width="6"/><text x="270" y="337" fill="currentColor">POP</text>
</svg>
</figure>
</article>
</main>

<style>
  main {
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --on:#f2f2e6; --wash:#c84e32; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{grid-template-areas:"h" "s" "f"}
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.62fr minmax(300px,1fr) }}
  article{gap:0;background:var(--soft);border-radius:20px;overflow:hidden}header,section{padding:24px}figure{background:var(--wash);height:100%;min-height:320px}b{border-radius:50%}svg{display:block;width:100%;max-height:77dvh}text{font:500 36px "Instrument Serif",serif;stroke:none;text-anchor:middle}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  rect{transition:fill .3s,y .22s}nav button{min-height:55px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
