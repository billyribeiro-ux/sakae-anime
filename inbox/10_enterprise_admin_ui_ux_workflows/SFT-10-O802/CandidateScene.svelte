<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const dock=[0, 4];
  const pad=[['←',-1,0],['↑',0,-1],['↓',0,1],['→',1,0]] as const;
  let route=$state([[2,2]]);
  let u=$derived(route[route.length-1]);
  let arrived=$derived(u[0]===dock[0]&&u[1]===dock[1]);
  function move(x:number,y:number){
   const next=[u[0]+x,u[1]+y];
   if(next.every(i=>i>=0&&i<=4)&&!arrived&&route.length<61)route.push(next);
  }
</script>

<main>
<article>
<header><span>◉　Flight–02</span><h1>Warehouse</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Warehouse">
<rect width="600" height="520" fill="#ece0be" stroke="none"/>
{#each Array(5) as _,i (i)}
<path d="M{100+i*100} 0V520" stroke="#685750" stroke-width="66"/>
<path d="M{100+i*100} 0V520" stroke="#bfaa8d" stroke-width="54" stroke-dasharray="19 7"/>
<path d="M46 {60+i*100}H554" stroke="#44293a" stroke-width="3"/>
{/each}
<path d="M149 36H347V84H149Z M152 438H450V479H152Z" fill="#422c32"/>
<g transform="translate(100 60)">
 <polyline points={route.map(([x,y])=>[x*100,y*100]).join(' ')} stroke="#78102f" stroke-width="9"/>
 <circle cx={dock[0]*100} cy={dock[1]*100} r="46" stroke="#78102f" stroke-width="6" stroke-dasharray="8 6"/>
 <g class="pilot" transform="translate({u[0]*100} {u[1]*100})">
<path d="M0 -38L34 -16V21L0 41L-34 21V-16Z" fill="#ae3726" stroke-width="4"/><path d="M0 41V4L34 -16M0 4L-34 -16" stroke-width="4"/>
 </g>
</g>
</svg>
</figure>
<aside><h2>Parcel sorter</h2>

<output>{arrived?'Docked':(route.length-1)+' / 60 moves'}</output>
<p>Guide the unit to the dotted ring.</p>
<nav>{#each pad as [key,x,y] (key)}
<button disabled={arrived||route.length>60} onclick={()=>move(x,y)}>{key}</button>
{/each}</nav>
<nav><button disabled={route.length<2} onclick={()=>route.pop()}>Undo</button><button onclick={()=>route=[[2,2]]}>Restart</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#1a121f; --ink:#fdeaff; --key:#fab5eb; --wash:#4d344f; --light:#8a9ef5;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "y" "x"}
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
  @media(min-width:870px){article{grid-template-areas:"y x" "m x";grid-template-columns:minmax(310px,1fr) 1.6fr}}
  main{background:linear-gradient(150deg,var(--paper) 60%,var(--soft) 60%)}figure{border:3px solid;box-shadow:7px 7px var(--ink);background:var(--paper)}span{display:block;padding-bottom:6px;border-bottom:1px solid}button{border-width:2px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  .pilot{transition:transform .3s}nav:first-of-type button{font-size:23px;min-height:58px;background:var(--ink);color:var(--paper)}
  output{font:600 clamp(22px,2vw,31px) monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
