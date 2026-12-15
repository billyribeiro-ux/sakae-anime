<script lang="ts">
  import '@fontsource-variable/newsreader';
  const dock=[1, 3];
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
<header><span>◉　Flight–06</span><h1>Hive nurse</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Hive nurse">
<rect x="8" y="8" width="584" height="504" rx="62" fill="#254135"/>
 <path d="M100 60H500V460H100Z M200 60V460M300 60V460M400 60V460M100 160H500M100 260H500M100 360H500" stroke="#a9c18e" stroke-width="2"/>
{#each Array(7) as _,i (i)}
 <g transform="translate({[100,400,100,300,500,100,500][i]} {[60,60,260,460,260,460,460][i]})">
 {#each Array(5) as _,j (j)}
 <ellipse cy="-29" rx="14" ry="22" transform="rotate({j*72})" fill="#fff0c8" stroke="#254135"/>
 {/each}
 <circle r="18" fill="#efa324"/>
 </g>
{/each}
<g transform="translate(100 60)">
 <polyline points={route.map(([x,y])=>[x*100,y*100]).join(' ')} stroke="#ffc425" stroke-width="9"/>
 <circle cx={dock[0]*100} cy={dock[1]*100} r="46" stroke="#ffc425" stroke-width="6" stroke-dasharray="8 6"/>
 <g class="pilot" transform="translate({u[0]*100} {u[1]*100})">
<ellipse cx="-26" rx="23" ry="33" fill="#fff"/><ellipse cx="26" rx="23" ry="33" fill="#fff"/><ellipse rx="26" ry="38" fill="#ffd039" stroke-width="5"/><path d="M-27 0H27M-21 -17H21" stroke-width="8"/>
 </g>
</g>
</svg>
</figure>
<aside><h2>Nursery drone</h2>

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
    --paper:#eee7d9; --ink:#242f2f; --key:#185a5a; --wash:#cf9966; --light:#887663;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"x" "m" "y"}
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
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.6fr minmax(318px,1fr)}}
  article{padding:clamp(15px,2.5vw,32px);border-radius:20px;background:var(--paper);box-shadow:0 9px 0 var(--line),0 25px 55px #0003}main{background:var(--soft)}figure{background:var(--soft);border-radius:17px}button{border-radius:6px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  .pilot{transition:transform .3s}nav:first-of-type button{font-size:23px;min-height:58px;background:var(--ink);color:var(--paper)}
  output{font:600 clamp(22px,2vw,31px) monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
