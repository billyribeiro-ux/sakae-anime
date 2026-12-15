<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const size=15;
  function seed(){return Array.from({length:size*size},(_,i)=>i===112?180:i%7===0?3:0)}
  let board=$state<number[]>(seed()),generation=$state(0);
  function advance(){
   const get=(i:number,dx:number,dy:number)=>board[((Math.floor(i/size)+dy+size)%size)*size+(i%size+dx+size)%size];
   board=board.map((v,i)=>v-(v>=4?4:0)+[get(i,-1,0),get(i,1,0),get(i,0,1),get(i,0,-1)].filter(x=>x>=4).length);
   generation++;
  }
  function iterate(steps:number){for(let i=0;i<steps;i++)advance()}
</script>

<main>
<article>
<header><span>◉　Kinetic–17</span><h1>Hourglass</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Hourglass">
{#each board as state,i (i)}
<path transform="translate({69+i%size*33} {28+Math.floor(i/size)*33})" d="M0 -17L17 0L0 17L-17 0Z" fill={['var(--soft)','var(--light)','var(--wash)','var(--key)','currentColor'][Math.min(state,4)]} stroke-width="1.5"/>
{/each}
<g transform="translate(300 259)"><circle r="34" fill="var(--ink)"/><text y="7" style="font:600 21px monospace;text-anchor:middle;fill:var(--paper);stroke:none">{board[112]}</text></g>
</svg>
</figure>
<aside><h2>Sand pile</h2>

<p>Four grains spill one to each adjacent site.</p>
<output>Step　{generation}</output>
<nav><button onclick={advance}>+1</button><button onclick={()=>iterate(5)}>+5</button></nav>
<nav><button onclick={()=>board[Math.floor(size/2)*size+Math.floor(size/2)]^=1}>Poke</button><button onclick={()=>{board=seed();generation=0}}>Reset</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#0c1624; --ink:#e4eeff; --key:#9cd8ff; --wash:#34539f; --light:#bbeaed;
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
  header{display:flex;align-items:center;gap:24px;justify-content:center}article{gap:8px}figure{background:linear-gradient(130deg,var(--soft),transparent);clip-path:polygon(8% 0,100% 0,100% 92%,92% 100%,0 100%,0 8%)}aside{padding:18px}button{border-radius:34px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  output{font:600 24px monospace}nav:first-of-type button{min-height:60px;background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
