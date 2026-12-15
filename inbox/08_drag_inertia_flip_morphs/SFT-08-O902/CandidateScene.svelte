<script lang="ts">
  import '@fontsource-variable/inter';
  import {prefersReducedMotion} from 'svelte/motion';
  let position=$state(30);
  let goal=$state(1);
  let held=$state(false);
  let manual=$derived(prefersReducedMotion.current);
  let wins=$state(0);
  let tries=$state(0);
  let hit=$derived(Math.abs(position-(goal*20+10))<7);
  function runner(){
    if(held||manual)return;
    let frame=0;
    function tick(t:number){
      position=50+46*Math.sin(t*.0021);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  }
  function play(){
    if(held){goal=(goal+3)%5}
    else{tries++;if(hit)wins++}
    held=!held;
  }
</script>

<main>
  <article>
    <header><span>Duck rescue</span><h1>Pond Patrol</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Pond Patrol" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M0 347Q74 306 148 347T296 347T444 347T600 347V520H0Z" fill="#067bb5"/>
{#each Array(5) as _,j(j)}<g transform="translate({100+j*100} {330+14*Math.sin(j*3)})">
<ellipse rx="45" ry="33" fill={j===goal?'#ff4c37':'#ffde44'}/><circle cx="21" cy="-32" r="25" fill={j===goal?'#ff4c37':'#ffde44'}/><path d="M40 -29H59" stroke="#f58a27" stroke-width="12"/><circle r="5" cx="28" cy="-39" fill="#181722"/><ellipse rx="21" ry="12" cx="-12" fill="#fff9"/><circle cy="-75" r="17" stroke="currentColor" stroke-width="6"/></g>{/each}
{#each Array(13) as _,i(i)}<path d="M{i*46} {395+39*(i%3)}q18 7 39 0" stroke="white" stroke-width="4"/>{/each}<g {@attach runner} transform="translate({position*5+50} 0)"><path d="M0 -45V{held?237:120}q0 35 29 4" stroke="currentColor" stroke-width="11"/>
<rect x="-33" y="26" width="66" height="58" fill="var(--key)" rx="10"/></g>
      </svg>
    </figure>
    <aside>
<span>Score {wins} / {tries}</span>
<output>{held?(hit?'Perfect!':'Just missed'):' Catch the red duck. '}</output>
<button class="go" onclick={play}>{held?'Play again':' Hook '}</button>
<nav><button aria-pressed={manual} onclick={()=>manual=!manual}>Manual</button>
{#if manual}<button disabled={held} onclick={()=>position=(position+95)%100}>−5</button><button disabled={held} onclick={()=>position=(position+5)%100}>+5</button>{/if}</nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  header{padding:1.3em;background:var(--key);color:var(--on);border-radius:22px 22px 0 0}aside{padding-inline:12px}button{border-radius:8px}figure{background:radial-gradient(var(--line) 1px,transparent 1px) 0 0/15px 15px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font-size:clamp(19px,2vw,32px)}.go{font-size:1.35em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
