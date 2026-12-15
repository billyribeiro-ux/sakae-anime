<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {prefersReducedMotion} from 'svelte/motion';
  let speed=$state(1);
  let back=$state(false);
  let paused=$derived(prefersReducedMotion.current);
  let t=$state(9);
  function tick(step:number){t+=step*speed*(back?-1:1)}
  function motor(){
    if(paused)return;
    let id=0,last=performance.now();
    function frame(now:number){
      tick(Math.min(44,now-last)*.001);last=now;
      id=requestAnimationFrame(frame);
    }
    id=requestAnimationFrame(frame);
    return ()=>cancelAnimationFrame(id);
  }
</script>

<main>
  <article>
    <header><span>Perpetual escapement</span><h1>Mechanical Eternity</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Mechanical Eternity" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="foil"><stop stop-color="#915829"/><stop offset=".4" stop-color="#ffeacc"/><stop offset=".81" stop-color="#ad7c44"/><stop offset="1" stop-color="#f3ca81"/></linearGradient></defs><g {@attach motor}><path d="M201 0V520H399V0" fill="#643d2c"/><path d="M213 0V520M387 0V520" stroke="#eabd80" stroke-width="4" stroke-dasharray="4 13"/>
 <circle cx="300" cy="260" r="221" stroke="url(#foil)" stroke-width="41" fill="#161b20"/>
 <g transform="translate(300 260)">{#each Array(60) as _,j(j)}<path transform="rotate({j*6})" d="M0 -193v{j%5?7:22}" stroke="#eac98b" stroke-width={j%5?2:6}/>{/each}
 {#each [[-64,47,79],[60,72,46],[66,-37,62],[-47,-81,58]] as gear,i(i)}
 <g transform="translate({gear[0]} {gear[1]}) rotate({t*(i%2?-320:320)/gear[2]})"><circle r={gear[2]} stroke="url(#foil)" stroke-width="15" stroke-dasharray="8 11"/><circle r={gear[2]-12} stroke="#ac813c" stroke-width="13"/>
 {#each [0,60,120] as a(a)}<path transform="rotate({a})" d="M0 {-gear[2]+17}V{gear[2]-17}" stroke="#cf9d5d" stroke-width="8"/>{/each}<circle r="12" fill="#96272e"/></g>{/each}
 <path d="M0 22V-141" transform="rotate({t*6+65})" stroke="#fff2da" stroke-width="9"/><path d="M0 25V-111" transform="rotate({t*.5-53})" stroke="#fff" stroke-width="15"/>
 <path d="M0 30V-181" transform="rotate({t*60})" stroke="#fd6643" stroke-width="4"/><circle r="21" fill="url(#foil)"/></g></g>
      </svg>
    </figure>
    <aside>
<label>Rate　{speed}×<input type="range" min=".25" max="3" step=".25" bind:value={speed}/></label>
<nav><button aria-pressed={back} onclick={()=>back=!back}>Reverse</button><button onclick={()=>{paused=true;tick(.5)}}>Step</button></nav>
<button class="go" onclick={()=>paused=!paused}>{paused?'Run':'Pause'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#252320;--ink:#eadfcd;--key:#e7b870;--on:#28221b;--wash:#46433b;--alt:#e2dcd0;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.64fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:1px solid;padding-bottom:1em}h1{font-style:italic}aside{padding-top:8px}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
