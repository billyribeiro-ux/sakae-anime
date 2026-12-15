<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const sites=[["T1", 81, 93], ["T2", 305, 93], ["T3", 519, 93], ["Bus", 306, 273], ["City", 493, 424], ["Inn", 89, 418]] as const;
  const links=[[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [4, 5]];
  let source=$state(0),target=$state(4);
  let path=$derived.by(()=>{
   const queue=[[source]];
   const seen=[source];
   for(const chain of queue){
    const last=chain[chain.length-1];
    if(last===target)return chain;
    for(const [a,b] of links){
     const next=last===a?b:last===b?a:-1;
     if(next>=0&&!seen.includes(next)){
      seen.push(next);queue.push([...chain,next]);
     }
    }
   }
   return [];
  });
  function reverse(){[source,target]=[target,source]}
</script>

<main>
<article>
<header><span>◉　Metro–16</span><h1>Arc north</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Arc north">
<rect width="600" height="520" rx="18" fill="#d5dec5" stroke="none"/>
<path d="M3 50H597V127H3Z" fill="#768e88" stroke="none"/>
{#each Array(6) as _,j (j)}
 <path d="M{42+j*100} 51V16" stroke="#485962" stroke-width="40"/>
{/each}
<path d="M464 218L620 329M11 266L-8 429H264" stroke="#859f84" stroke-width="88"/>
<path d="M0 213H600" stroke-width="52" stroke="var(--soft)"/><path d="M0 213H600" stroke-width="7" stroke-dasharray="24 12"/>
<g transform="translate(151 221) rotate(-22)">
 <path d="M-90 -24L-66 -10L-12 -14L-44 -91L-18 -91L26 -17L80 -12Q124 0 80 12L26 17L-18 91L-44 91L-12 14L-66 10L-90 24L-81 0Z" fill="#fff1d9" stroke="#ea532e" stroke-width="6"/>
</g>
{#each links as [a,b],i (i)}
 <path d="M{sites[a][1]} {sites[a][2]}L{sites[b][1]} {sites[b][2]}" stroke-width="13" stroke="var(--wash)"/>
{/each}
<polyline points={path.map(i=>sites[i][1]+','+sites[i][2]).join(' ')} stroke="#f2542b" stroke-width="15" stroke-linejoin="round"/>
{#each sites as [name,x,y],i (name)}
 <circle cx={x} cy={y} r={source===i||target===i?30:16} fill={target===i?'var(--key)':'var(--paper)'} stroke-width="5"/>
 <text x={x} y={y+55} style="paint-order:stroke;stroke:var(--paper);stroke-width:6px">{name}</text>
{/each}
</svg>
</figure>
<aside><h2>Airport connector</h2>

<output>{sites[source][0]} → {sites[target][0]}</output>
<p>{path.length-1} hops · {path.map(i=>sites[i][0]).join(' / ')}</p>
<div>{#each sites as site,i (i)}
<button aria-pressed={source===i} onclick={()=>source=i}>{site[0]}</button>
{/each}</div>
<nav><button onclick={()=>target=(target+1)%sites.length}>Next end</button><button onclick={reverse}>Reverse</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#061828; --ink:#dff4ff; --key:#6ee9ff; --on:#081e2b; --wash:#184d68; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{gap:12px}header{display:flex;align-items:center;justify-content:space-between;border-block:4px solid;padding:10px 0}figure{background:radial-gradient(var(--line) .85px,transparent 1px);background-size:16px 16px}aside{padding:16px;background:var(--soft)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}div button{padding:0}output{font:600 clamp(20px,2.2vw,32px) monospace}nav button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
