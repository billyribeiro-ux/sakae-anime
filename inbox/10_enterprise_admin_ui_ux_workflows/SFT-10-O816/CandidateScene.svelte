<script lang="ts">
  import '@fontsource-variable/newsreader';
  const units=['Dining', 'Gate', 'Lounge', 'Tram'];
  const positions=[[149, 105], [442, 111], [146, 409], [442, 409]];
  const demand=[14, 23, 35, 34];
  let running=$state([true,false,true,true]);
  let watts=$derived(demand.reduce((sum,v,i)=>sum+(running[i]?v:0),0));
</script>

<main>
<article>
<header><span>◉　Flight–16</span><h1>Cloud nine</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Cloud nine">
<rect x="247" y="31" width="106" height="458" fill="var(--wash)"/><path d="M96 105H501M96 409H501" stroke-width="23"/><path d="M300 56V466" stroke-width="9" stroke-dasharray="25 19"/>
{#each positions as p,i (i)}
 <g transform="translate({p[0]} {p[1]})">
 <circle r="36" stroke-width="4" fill={running[i]?'var(--key)':'var(--paper)'}/>
 <text y="8" style:fill={running[i]?'var(--on)':'currentColor'}>{i+1}</text>
 </g>
{/each}
</svg>
</figure>
<aside><h2>Air port</h2>

<output>{watts} / 100 kW　{watts>100?'Over':'OK'}</output>
{#each units as name,i (name)}
<button aria-pressed={running[i]} onclick={()=>running[i]=!running[i]}>{i+1}　{name}<em>{demand[i]}</em></button>
{/each}
<button onclick={()=>running=running.map(()=>false)}>All off</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#f3ead9; --ink:#342d28; --key:#82371b; --on:#fff8e5; --wash:#a3ad8f; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.72fr minmax(284px,1fr)}}
  figure{border:1px solid var(--line);background:repeating-linear-gradient(0deg,var(--paper) 0 23px,var(--line) 23px 24px)}header{padding-top:14px;border-top:8px solid}h1{color:var(--key)}aside{border-bottom:1px dashed;padding-bottom:20px}button[aria-pressed=true]{background:var(--key);color:var(--on)}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  output{font:600 clamp(16px,1.8vw,24px) monospace}button{text-align:left;padding-inline:14px}em{float:right;font-style:normal}aside{gap:8px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
