<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const color="#f774ad";
  let angle=$state(233);
  let r=$derived(angle*Math.PI/180);


  let last=0,t=0,frame=0,id=-1;
  let speed=$state(0);
  let damping=$state(96);
  function brake(){cancelAnimationFrame(frame);speed=0}
  onDestroy(brake);
  function down(e:PointerEvent){
    if(id!==-1)return;
    brake();
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
    id=e.pointerId;last=e.clientX;t=e.timeStamp;
  }
  function move(e:PointerEvent){
    if(id!==e.pointerId)return;
    const angleStep=(e.clientX-last)*0.998;
    angle+=angleStep;
    speed=Math.min(23,Math.max(-23,.47*speed+angleStep*9/Math.max(e.timeStamp-t,6)));
    last=e.clientX;t=e.timeStamp;
  }
  function turn(rate:number){
    brake();
    if(prefersReducedMotion.current){angle+=rate*3;return}
    speed=rate;
    let start=performance.now();
    function tick(now:number){
      const dt=Math.max(0,Math.min(3,(now-start)*.06));
      const fall=(damping/100)**dt;
      angle+=speed*(1-fall)/(1-damping/100);
      speed*=fall;start=now;
      if(Math.abs(speed)>.12)frame=requestAnimationFrame(tick);
      else speed=0;
    }
    frame=requestAnimationFrame(tick);
  }
  function up(e:PointerEvent){if(id===e.pointerId){id=-1;turn(speed)}}
</script>

<main>
  <article>
    <header><span>Rail illusion</span><h1>Loop City</h1></header>
    <figure>
      <svg onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up} viewBox="0 0 600 520" role="img" aria-label="Loop City" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><rect width="600" height="520" fill="#301147"/><path d="M52 261C52 661 550 -105 550 261S52 -123 52 261" stroke="#5a348e" stroke-width="56"/>
{#each Array(10) as _,i(i)}<circle cx={300+246*Math.cos(r+i*.14)} cy={261+126*Math.sin(2*(r+i*.14))} r={18+i} fill={i===9?color:"#9aeae9"}/>{/each}
      </svg>
    </figure>
    <aside>
<output>{Math.round(angle)}° · {Math.round(speed*60)}°/s</output>
<label>Coast {damping}%<input type="range" min="78" max="98" bind:value={damping}/></label>
<nav><button onclick={()=>turn(-14)}>Reverse</button><button class="go" onclick={()=>turn(14)}>Wind</button><button onclick={brake}>Brake</button></nav>
<small>Drag the rail illusion left or right</small>
    </aside>
  </article>
</main>

<style>
  main{--paper:#101335;--ink:#f2f2ff;--key:#99c2ff;--on:#091223;--wash:#5031c2;--alt:#fc74ac;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{cursor:ew-resize;touch-action:none;user-select:none;justify-self:center;width:min(100%,720px)}svg{max-height:none;border-radius:0 76px}output{font:600 clamp(17px,2vw,30px) monospace}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
