<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const nodes=[[85, 110], [274, 150], [494, 86], [98, 419], [349, 377], [495, 388]];
  const switches=[[0, 1, 3], [1, 2, 4], [2, 3, 5], [0, 3, 4], [1, 4, 5], [0, 2, 5]];
  const initial=[1, 1, 1, 1, 0, 0];
  let bits=$state([...initial]),moves=$state<number[]>([]);
  function flip(i:number){for(const j of switches[i])bits[j]^=1}
  function undo(){const i=moves.pop();if(i!==undefined)flip(i)}
</script>

<main>
<article>
<header><span>◉　Kinetic–23</span><h1>Cross keys</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Cross keys">
<rect width="600" height="520" fill="#e9dbb8" stroke="none"/>
{#each nodes as p,i (i)}
 {#if i<3}
 <path d="M{p[0]} {p[1]}C579 246 51 262 {nodes[i+3][0]} {nodes[i+3][1]}" stroke="#211c1a" stroke-width="37"/>
 <path d="M{p[0]} {p[1]}C579 246 51 262 {nodes[i+3][0]} {nodes[i+3][1]}" stroke={['#f2623f','#285f73','#deb642'][i]} stroke-width="29"/>
 {/if}
{/each}
{#each nodes as p,i (i)}
<g transform="translate({p[0]} {p[1]})" style:--fill={bits[i]?'var(--key)':'var(--soft)'}>
<path d="M-55 -48H55V48H-55Z" fill="var(--fill)" stroke-width="7" stroke="#201f1b"/>
<path d="M-40 -33H40" stroke-width="6" stroke={bits[i]?'var(--on)':'var(--ink)'}/>
<text y="8" style:fill={bits[i]?'var(--on)':'var(--ink)'}>{i+1}</text>
</g>
{/each}
</svg>
</figure>
<aside><h2>Switchyard</h2>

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
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --wash:#4d5e64; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "y" "x"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:58dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"m m" "y x";grid-template-columns:minmax(310px,1fr) 2fr}}
  article{gap:12px}header{display:flex;align-items:center;justify-content:space-between;border-block:4px solid;padding:10px 0}figure{background:radial-gradient(var(--line) .85px,transparent 1px);background-size:16px 16px}aside{padding:16px;background:var(--soft)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}div button{padding:7px 0}small{display:block;font:500 12px monospace}output{font:600 clamp(19px,2vw,30px) monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
