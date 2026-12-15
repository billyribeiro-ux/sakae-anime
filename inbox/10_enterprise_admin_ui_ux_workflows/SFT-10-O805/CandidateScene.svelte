<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const dock=[4, 0];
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
<header><span>◉　Flight–05</span><h1>Sky mail</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Sky mail">
<rect width="600" height="520" fill="#8abcc9" stroke="none"/>
<circle cx="175" cy="127" r="102" fill="#ffcc56" stroke="none"/>
{#each Array(4) as _,i (i)}
 <path transform="translate({i*145-54} {177+i%2*130})" d="M0 0Q0 -57 53 -42Q95 -129 164 -43Q225 -57 225 0Z" fill="#fcf1d9" stroke="none"/>
{/each}
{#each Array(12) as _,i (i)}
 <g transform="translate({52*i-13} {420-i*71%92})">
  <path d="M0 0L26 -22L52 0V210H0Z" fill={i%3?'#3d6774':'#234255'} stroke="#21404b"/>
  <path d="M14 11H36M14 27H36M14 43H36" stroke="#f8d787" stroke-width="7"/>
 </g>
{/each}
<g transform="translate(100 60)">
 <polyline points={route.map(([x,y])=>[x*100,y*100]).join(' ')} stroke="var(--key)" stroke-width="9"/>
 <circle cx={dock[0]*100} cy={dock[1]*100} r="46" stroke="var(--key)" stroke-width="6" stroke-dasharray="8 6"/>
 <g class="pilot" transform="translate({u[0]*100} {u[1]*100})">
<path d="M0 -45L43 27L0 11L-43 27Z" fill="#e85234" stroke-width="4"/>
 </g>
</g>
</svg>
</figure>
<aside><h2>Courier flyer</h2>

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
    --paper:#f2e6ce; --ink:#292725; --key:#7c471f; --wash:#948c75; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  figure{border:1px solid var(--line);background:repeating-linear-gradient(0deg,var(--paper) 0 23px,var(--line) 23px 24px)}header{padding-top:14px;border-top:8px solid}h1{color:var(--key)}aside{border-bottom:1px dashed;padding-bottom:20px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  .pilot{transition:transform .3s}nav:first-of-type button{font-size:23px;min-height:58px;background:var(--ink);color:var(--paper)}
  output{font:600 clamp(22px,2vw,31px) monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
