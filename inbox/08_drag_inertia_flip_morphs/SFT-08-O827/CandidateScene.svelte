<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const nodes=[[102, 99], [300, 99], [498, 99], [102, 264], [300, 264], [498, 264], [102, 429], [300, 429], [498, 429]];
  const switches=[[0, 1, 3], [1, 2, 4], [2, 3, 5], [3, 4, 6], [4, 5, 7], [5, 6, 8], [0, 6, 7], [1, 7, 8], [0, 2, 8]];
  const initial=[0, 1, 1, 1, 0, 0, 1, 0, 0];
  let bits=$state([...initial]),moves=$state<number[]>([]);
  function flip(i:number){for(const j of switches[i])bits[j]^=1}
  function undo(){const i=moves.pop();if(i!==undefined)flip(i)}
</script>

<main>
<article>
<header><span>◉　Kinetic–27</span><h1>Array</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Array">
{#each nodes as p,i (i)}
<g transform="translate({p[0]} {p[1]})" style:--fill={bits[i]?'var(--key)':'var(--soft)'}>
<path d="M-77 -67H84L68 67H-92Z" fill="var(--fill)" stroke-width="4"/>
<text y="8" style:fill={bits[i]?'var(--on)':'var(--ink)'}>{i+1}</text>
</g>
{/each}
</svg>
</figure>
<aside><h2>Solar mirror</h2>

<output>{bits.some(Boolean)?'Clear all · '+moves.length+' moves':'All clear!'}</output>
<div>{#each switches as entry,i (i)}
<button aria-pressed={!!bits[i]} onclick={()=>{flip(i);moves.push(i)}}>{i+1}<small>↯ {entry.map(j=>j+1).join(' ')}</small></button>
{/each}</div>
<nav><button disabled={!moves.length} onclick={undo}>Undo</button><button onclick={()=>{moves=[];bits=[...initial]}}>Restart</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --on:#f3f7ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "x" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"x y" "x m";grid-template-columns:1.7fr minmax(300px,1fr)}}
  header{text-align:right}figure{background:radial-gradient(circle,var(--soft) 62%,transparent 62.2%)}aside{border-block:1px solid;padding:15px 0}button{box-shadow:0 3px var(--line)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}div button{padding:7px 0}small{display:block;font:500 12px monospace}output{font:600 clamp(19px,2vw,30px) monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
