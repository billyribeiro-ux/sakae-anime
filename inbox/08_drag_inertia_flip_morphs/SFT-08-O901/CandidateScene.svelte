<script lang="ts">
  import '@fontsource-variable/archivo';
  import {prefersReducedMotion} from 'svelte/motion';
  let position=$state(30);
  let goal=$state(3);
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
    <header><span>Ring toss</span><h1>Lucky Loop</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Lucky Loop" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M37 416H563L590 468H10Z" fill="var(--wash)"/>
{#each Array(5) as _,j(j)}<g transform="translate({100+j*100} 418)">
<path d="M-32 0V-110Q-32 -130 -13 -139V-216H13V-139Q32 -130 32 -110V0Z" fill={j===goal?'#ffbd26':'#2a9975'} stroke="#151a1e" stroke-width="5"/>
<path d="M-16 -110V-36" stroke="#fff6" stroke-width="8"/><path d="M-13 -212H13" stroke="#fff" stroke-width="12"/>
<circle cy="-75" r="16" fill="#fffaca"/></g>{/each}<g {@attach runner} transform="translate({position*5+50} 0)"><ellipse cy={held&&hit?251:128} rx="61" ry="24" stroke="#fe6250" stroke-width="18"/><ellipse cy={held&&hit?247:124} rx="61" ry="24" stroke="#fff7" stroke-width="4"/></g>
      </svg>
    </figure>
    <aside>
<span>Score {wins} / {tries}</span>
<output>{held?(hit?'Perfect!':'Just missed'):' Land on the gold bottle. '}</output>
<button class="go" onclick={play}>{held?'Play again':' Toss '}</button>
<nav><button aria-pressed={manual} onclick={()=>manual=!manual}>Manual</button>
{#if manual}<button disabled={held} onclick={()=>position=(position+95)%100}>−5</button><button disabled={held} onclick={()=>position=(position+5)%100}>+5</button>{/if}</nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a1919;--ink:#f6f4ec;--key:#eef654;--on:#1a1616;--wash:#5e51e1;--alt:#f35a33;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:2fr 3fr}header{align-self:end}aside{align-self:start}}
  article{border-top:10px double;border-bottom:10px double;padding-block:1.5em}header{text-align:center}button{border:2px solid;border-radius:10px}figure{background:repeating-linear-gradient(90deg,transparent 0 24px,var(--tint) 24px 48px);border-radius:50%}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font-size:clamp(19px,2vw,32px)}.go{font-size:1.35em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
