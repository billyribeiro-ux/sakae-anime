<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {prefersReducedMotion} from 'svelte/motion';
  let position=$state(30);
  let goal=$state(0);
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
    <header><span>Midnight chime</span><h1>Clocksmith</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Clocksmith" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 260)"><circle r="242" fill="#39342b" stroke="#ba8743" stroke-width="14"/><circle r="218" stroke="#ffde92" stroke-width="25" stroke-dasharray="2 21"/>
{#each Array(5) as _,j(j)}<g transform="rotate({j*72})"><path d="M-26 -119V-166Q0 -210 26 -166V-119L37 -109H-37Z" fill={goal===j?'#f85b38':'#ebc47d'}/><circle cy="-104" r="8" fill="#d9882b"/></g>{/each}</g><g {@attach runner} transform="rotate({position*3.6-36} 300 260)"><path d="M300 61 286 260 300 327 314 260Z" fill="white"/><circle cx="300" cy="260" r="22" fill="#ff7a30"/></g>
      </svg>
    </figure>
    <aside>
<span>Score {wins} / {tries}</span>
<output>{held?(hit?'Perfect!':'Just missed'):' Strike the red bell. '}</output>
<button class="go" onclick={play}>{held?'Play again':' Strike '}</button>
<nav><button aria-pressed={manual} onclick={()=>manual=!manual}>Manual</button>
{#if manual}<button disabled={held} onclick={()=>position=(position+95)%100}>−5</button><button disabled={held} onclick={()=>position=(position+5)%100}>+5</button>{/if}</nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d0cfbe;--ink:#222720;--key:#47412a;--on:#fff6de;--wash:#b39a48;--alt:#545750;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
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
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:4fr 7fr}header{align-self:end}aside{align-self:start}}
  figure{background:var(--tint);border-radius:48% 48% 2px 2px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font-size:clamp(19px,2vw,32px)}.go{font-size:1.35em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
