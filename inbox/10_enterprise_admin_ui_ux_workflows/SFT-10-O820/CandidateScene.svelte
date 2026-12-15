<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const units=['Seed', 'Heat', 'Air', 'Basin'];
  const positions=[[122, 201], [305, 345], [384, 103], [489, 353]];
  const demand=[14, 22, 39, 29];
  let running=$state([true,false,true,true]);
  let watts=$derived(demand.reduce((sum,v,i)=>sum+(running[i]?v:0),0));
</script>

<main>
<article>
<header><span>◉　Flight–20</span><h1>Green bank</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Green bank">
{#each Array(12) as _,i (i)}
<ellipse cx={85+i*173%427} cy={113+i*173%299} rx="55" ry="88" fill="var(--wash)" stroke-width="4" transform="rotate({i*51} {85+i*173%427} {113+i*173%299})"/>
{/each}
{#each positions as p,i (i)}
 <g transform="translate({p[0]} {p[1]})">
 <circle r="36" stroke-width="4" fill={running[i]?'var(--key)':'var(--paper)'}/>
 <text y="8" style:fill={running[i]?'var(--on)':'currentColor'}>{i+1}</text>
 </g>
{/each}
</svg>
</figure>
<aside><h2>Roof farm</h2>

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
    --paper:#160f12; --ink:#fff1c8; --key:#ff6944; --on:#180d0b; --wash:#562632; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  svg{display:block;width:100%;max-height:58dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"m m" "x y";grid-template-columns:1.85fr minmax(305px,1fr)}}
  header{display:flex;align-items:center;gap:24px;justify-content:center}article{gap:8px}figure{background:linear-gradient(130deg,var(--soft),transparent);clip-path:polygon(8% 0,100% 0,100% 92%,92% 100%,0 100%,0 8%)}aside{padding:18px}button{border-radius:34px}button[aria-pressed=true]{background:var(--key);color:var(--on)}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  output{font:600 clamp(16px,1.8vw,24px) monospace}button{text-align:left;padding-inline:14px}em{float:right;font-style:normal}aside{gap:8px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
