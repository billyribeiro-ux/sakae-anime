<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
    <header><span>Prismatic vinyl</span><h1>Echo Wheel</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Echo Wheel" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach motor}><g transform="translate(300 269) rotate({t*27})"><circle r="234" fill="#28142e"/>{#each Array(48) as _,i(i)}
 <circle r={220-i*3} stroke="hsl({t*35+i*5} 83% 69%)" stroke-width="2.4" stroke-dasharray="{22+i*3} {74+i*4}"/>{/each}
 <circle r="69" fill="#ff867c"/><path d="M-33 0H33M0 -33V33" stroke="#eae1ed" stroke-width="17"/></g><path d="M520 73 470 278 424 308" stroke="#99726c" stroke-width="18"/></g>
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
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.55fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;flex-direction:column-reverse;gap:1em}figure{border-radius:46% 46% 14px 14px;background:linear-gradient(25deg,var(--tint),transparent)}button{border-radius:2px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
