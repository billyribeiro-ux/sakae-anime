<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {prefersReducedMotion} from 'svelte/motion';
  let power=$state(65);
  let paused=$derived(prefersReducedMotion.current);
  const rest=Array.from({length:48},(_,i)=>{
    const a=i*Math.PI/24;return 150+24*Math.sin(9*a)
  });
  let radii=$state(rest.slice());
  const speed=rest.map((_,i)=>6*Math.cos(i*.4));
  function kick(){speed.forEach((_,i)=>speed[i]=power*.18*Math.cos(i*.34))}
  function tick(){
    const delta=radii.map((r,i)=>r-rest[i]);
    radii=delta.map((x,i)=>{
      const lap=delta[(i+47)%48]+delta[(i+1)%48]-2*x;
      speed[i]=(speed[i]+lap*.19-x*.034)*.977;
      return Math.max(43,Math.min(228,radii[i]+speed[i]));
    });
  }
  function reset(){radii=rest.slice();speed.fill(0)}

  function run(){
    if(paused)return;
    let id=0,last=performance.now(),carry=0;
    function frame(t:number){
      carry+=Math.min(66,t-last);last=t;
      while(carry>=1000/60){tick();carry-=1000/60}
      id=requestAnimationFrame(frame);
    }
    id=requestAnimationFrame(frame);
    return ()=>cancelAnimationFrame(id);
  }
</script>

<main>
  <article>
    <header><span>Breathing blossom</span><h1>Wisteria</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Wisteria" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach run}><g transform="translate(300 260)">{#each radii as r,i(i)}<ellipse rx="18" ry={r*.56} cy={-r*.49} transform="rotate({i*7.5})" fill={i%2?'#aa377b':'#e2728b'} stroke="#571d4f" stroke-width="2"/>{/each}<circle r="48" fill="#ffcd57"/></g></g>
      </svg>
    </figure>
    <aside>
<label>Compression · {power}<input type="range" min="10" bind:value={power}/></label>
<button class="go" onclick={()=>{kick();tick()}}>Pulse ↗</button>
<nav><button onclick={()=>paused=!paused}>{paused?'Play':'Pause'}</button>
<button onclick={()=>{paused=true;tick()}}>Step</button>
<button onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.55fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;flex-direction:column-reverse;gap:1em}figure{border-radius:46% 46% 14px 14px;background:linear-gradient(25deg,var(--tint),transparent)}button{border-radius:2px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer} .go{font-size:1.23em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
