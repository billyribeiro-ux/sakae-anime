<script lang="ts">
  import '@fontsource-variable/fraunces';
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
    <header><span>Lunar botany</span><h1>Moon Orchard</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Moon Orchard" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach motor}><circle cx="300" cy="234" r="206" fill="#f5d988"/><circle cx={300+180*Math.sin(t*.4)} cy="211" r="169" fill="#26635b"/>
 {#each Array(21) as _,j(j)}<g transform="translate(300 461) rotate({Math.sin(j*14+t*.22)*47})">
 <path d="M0 0Q-25 -85 0 {-211-j*5}" stroke="#83ac45" stroke-width="5"/>
 <ellipse cy={-218-j*5} rx="21" ry="48" fill={j%2?'#ed964e':'#d3f37e'}/></g>{/each}</g>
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
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-top:1px solid;padding-top:1.15em}figure{background:radial-gradient(ellipse closest-side,var(--tint) 70%,transparent)}button{border-radius:14px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
