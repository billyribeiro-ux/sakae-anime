<script lang="ts">
  import '@fontsource-variable/space-grotesk';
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
    <header><span>Folding hourglass</span><h1>Night Bloom</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Night Bloom" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach motor}><path d="M119 55H481L119 465H481Z" stroke="#fee193" stroke-width="8" fill="#a5733455"/>
 {#each Array(87) as _,i(i)}<circle cx={300+(i*47%181-87)*Math.cos((i+t*9)*.08)*.76} cy={75+(i*23+t*52)%370} r="5" fill="#ffae4d"/>{/each}
 <g transform="translate(300 260)">{#each Array(12) as _,i(i)}<ellipse transform="rotate({30*i+t*8})" cy="-51" rx="21" ry={49+29*Math.cos(t+i)} fill="#e5573cd9" stroke="#ffc375" stroke-width="2"/>{/each}</g></g>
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
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.35fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(140deg,var(--paper) 56%,var(--tint) 56%)}h1{line-height:.94;text-transform:uppercase}button{border-radius:5px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
