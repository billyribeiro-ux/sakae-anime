<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {prefersReducedMotion} from 'svelte/motion';
  let position=$state(30);
  let goal=$state(2);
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
    <header><span>Ballet balance</span><h1>Satin Step</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Satin Step" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M35 359A265 265 0 0 1 565 359" stroke="#dbaf68" stroke-width="9" stroke-dasharray="2 14"/>
{#each Array(5) as _,j(j)}<g transform="rotate({j*36-72} 300 359)"><path d="M244 142Q300 120 356 142" stroke={goal===j?'#ff6054':'#fffad7'} stroke-width="24"/></g>{/each}
<ellipse cx="300" cy="440" rx="206" ry="27" fill="var(--wash)"/><circle cx="300" cy="395" r="57" fill="#eaa55a"/><g {@attach runner} transform="rotate({position*1.8-90} 300 359)"><path d="M300 355V194M194 199Q298 276 408 199M299 305 420 331" stroke="#fbdec1" stroke-width="15"/><path d="M257 226H343L321 253 386 291Q300 307 214 291L279 253Z" fill="#f86571"/><circle cx="300" cy="186" r="31" fill="#f8c389"/><circle cx="269" cy="164" r="18" fill="#b43030"/></g>
      </svg>
    </figure>
    <aside>
<span>Score {wins} / {tries}</span>
<output>{held?(hit?'Perfect!':'Just missed'):' Point the dancer at red. '}</output>
<button class="go" onclick={play}>{held?'Play again':' Land '}</button>
<nav><button aria-pressed={manual} onclick={()=>manual=!manual}>Manual</button>
{#if manual}<button disabled={held} onclick={()=>position=(position+95)%100}>−5</button><button disabled={held} onclick={()=>position=(position+5)%100}>+5</button>{/if}</nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font-size:clamp(19px,2vw,32px)}.go{font-size:1.35em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
