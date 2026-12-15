<script lang="ts">
  import '@fontsource-variable/newsreader';
  const uid=$props.id();
  const colors=['#c9813d', '#b5c96e', '#a84638'];
  const labels=['Black', 'Green', 'Berry'];
  let flavor=$state(0),fill=$state(68),bubbles=$state(false);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Tea room">
<defs><clipPath id={uid}><path d="M75 176H414Q414 433 244 433Q75 433 75 176Z"/></clipPath></defs>
<g clip-path={'url(#'+uid+')'}>
<rect width="540" height="540" fill="var(--soft)" stroke="none"/>
<rect width="540" height="540" y={433-2.57*fill} fill={colors[flavor]} stroke="none"/>
{#if bubbles}
 {#each Array(57) as _,i (i)}
 <circle cx={83+i*137%371} cy={433-2.57*fill+25+i*83%361} r={4+i%13} fill="#fff6" stroke="none"/>
 {/each}
{/if}
</g>
<path d="M75 176H414Q414 433 244 433Q75 433 75 176Z" stroke-width="8"/>
<path d="M409 215Q586 169 493 308Q461 354 383 320" stroke-width="16"/><ellipse cx="253" cy="453" rx="199" ry="16" stroke-width="7"/>
</svg>
</figure>
<header>
<b>17</b>
<h1>Tea room</h1>
</header>
<section><h2>Teacup</h2>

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
    --paper:#eee7d9; --ink:#242f2f; --key:#185a5a; --on:#fff6d6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{grid-template-areas:"f" "h" "s"}
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.55fr minmax(326px,1fr) }}
  main{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:11px 11px}figure{background:var(--paper);outline:1px solid;outline-offset:4px}header,section{background:var(--paper);padding:18px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  rect{transition:fill .3s,y .22s}nav button{min-height:55px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
