<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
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
    <header><span>Orbital chronograph</span><h1>Atlas Noon</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Atlas Noon" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach motor}><g transform="translate(300 260)"><circle r="209" fill="var(--wash)"/>{#each Array(12) as _,i(i)}
 <ellipse rx={190*Math.cos(i*.27+t*.24)**2+2} ry="198" stroke="#9ae8ff66" stroke-width="2"/><path transform="rotate({i*30})" d="M0 -225V-246" stroke="var(--key)" stroke-width="8"/>{/each}
 {#each Array(4) as _,i(i)}<g transform="rotate({t*21+i*48})"><ellipse rx="257" ry="87" stroke="#ffbf7b" stroke-width="2"/><circle cx={257*Math.cos(t+i)} cy={87*Math.sin(t+i)} r="13" fill="var(--alt)"/></g>{/each}</g></g>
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
  main{--paper:#061828;--ink:#dff4ff;--key:#6ee9ff;--on:#081e2b;--wash:#184d68;--alt:#ff9745;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  header{padding-inline-start:1em;border-left:5px solid var(--key)}article{gap:18px}main{background:radial-gradient(ellipse at 0 100%,var(--tint),transparent 72%),var(--paper)}button{border-radius:30px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
