<script lang="ts">
  import '@fontsource-variable/archivo';
  const uid=$props.id();
  const colors=['#e66049', '#fcc252', '#d085d5'];
  const labels=['Guava', 'Mango', 'Grape'];
  let flavor=$state(0),fill=$state(52),bubbles=$state(false);
</script>

<main>
<article>
<header>
<b>20</b>
<h1>House fizz</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="House fizz">
<defs><clipPath id={uid}><path d="M54 133H486Q503 386 270 386Q37 386 54 133Z"/></clipPath></defs>
<g clip-path={'url(#'+uid+')'}>
<rect width="540" height="540" fill="var(--soft)" stroke="none"/>
<rect width="540" height="540" y={386-2.53*fill} fill={colors[flavor]} stroke="none"/>
{#if bubbles}
 {#each Array(57) as _,i (i)}
 <circle cx={83+i*137%371} cy={386-2.53*fill+25+i*83%361} r={4+i%13} fill="#fff6" stroke="none"/>
 {/each}
{/if}
</g>
<path d="M54 133H486Q503 386 270 386Q37 386 54 133Z" stroke-width="8"/>
<path d="M270 387V467M141 468H399" stroke-width="17"/><circle cx="412" cy="136" r="77" stroke="#e3a332" stroke-width="12"/>
</svg>
</figure>
<section><h2>Fruit punch</h2>

<label>Level　{fill}%<input type="range" bind:value={fill}/></label>
<nav>{#each labels as name,i (name)}
<button aria-pressed={flavor===i} onclick={()=>flavor=i}>{name}</button>
{/each}</nav>
<button aria-pressed={bubbles} onclick={()=>bubbles=!bubbles}>Bubbles</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --on:#1a1616; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  rect{transition:fill .3s,y .22s}nav button{min-height:55px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
