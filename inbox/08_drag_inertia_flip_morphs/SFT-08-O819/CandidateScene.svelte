<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const size=14;
  function seed(){return Array.from({length:size*size},(_,i)=>(i*31+Math.floor(i/17))%3)}
  let board=$state(seed()),generation=$state(0);
  function advance(){
   const get=(i:number,dx:number,dy:number)=>board[((Math.floor(i/size)+dy+size)%size)*size+(i%size+dx+size)%size];
   board=board.map((v,i)=>{
    const next=(v+1)%3;
    return get(i,1,0)===next||get(i,0,-1)===next?next:v;
   });
   generation++;
  }
  function iterate(steps:number){for(let i=0;i<steps;i++)advance()}
</script>

<main>
<article>
<header><span>◉　Kinetic–19</span><h1>Chromatic ring</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Chromatic ring">
{#each board as state,i (i)}
<path transform="rotate({i%size*360/size} 300 260)" d="M300 {226-Math.floor(i/size)*15}h{14+Math.floor(i/size)*3}" stroke={['var(--key)','currentColor','var(--wash)'][state]} stroke-width="12"/>
{/each}
</svg>
</figure>
<aside><h2>Cyclic ring</h2>

<p>Three colors compete. A successor takes over from above or right.</p>
<output>Step　{generation}</output>
<nav><button onclick={advance}>+1</button><button onclick={()=>iterate(5)}>+5</button></nav>
<nav><button onclick={()=>board[Math.floor(size/2)*size+Math.floor(size/2)]^=1}>Poke</button><button onclick={()=>{board=seed();generation=0}}>Reset</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#061828; --ink:#dff4ff; --key:#6ee9ff; --wash:#184d68; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  @media(min-width:870px){article{grid-template-areas:"m x" "y x";grid-template-columns:minmax(284px,1fr) 1.7fr}}
  article{background:var(--soft);border-radius:42px;box-shadow:0 22px 44px #0002;gap:0;overflow:hidden}header,aside{padding:24px}figure{background:var(--paper);height:100%;border:2px solid var(--line);border-radius:42px}button{border-radius:22px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  output{font:600 24px monospace}nav:first-of-type button{min-height:60px;background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
