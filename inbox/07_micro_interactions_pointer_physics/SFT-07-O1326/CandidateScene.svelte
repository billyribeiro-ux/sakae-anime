<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const color="#edbc4a";
  let angle=$state(29);
  let r=$derived(angle*Math.PI/180);
  let s=$derived(Math.sin(r));

  let last=0,t=0,frame=0,id=-1;
  let speed=$state(0);
  let damping=$state(91);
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
    const angleStep=(e.clientX-last)*0.5660000000000001;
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
    <header><span>Hoist</span><h1>Tower Crane</h1></header>
    <figure>
      <svg onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up} viewBox="0 0 600 520" role="img" aria-label="Tower Crane" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><rect width="600" height="520" fill="#1d2f36"/>{#snippet wheel(size:number)}
<g transform="scale({size/100})">
 <circle r="89" fill={color}/><circle r="93" stroke={color} stroke-width="31" stroke-linecap="butt" stroke-dasharray="24 24.7"/>
 <circle r="58" stroke="#211625" stroke-width="42" stroke-dasharray="20 25.55"/>
 <circle r="19" fill="#4a3630"/>
</g>
{/snippet}<path d="M96 450V140H510M128 420V70L461 140" stroke="#cf9542" stroke-width="24"/>
<path d="M16 452H237" stroke="#da7232" stroke-width="48"/>
<path d="M438 139V{265+109*s}" stroke="#e4daba" stroke-width="5"/>
<g transform="translate(438 {267+109*s})"><path d="M0 0 -104 62H104Z" stroke="#ebe4d2" stroke-width="5"/><rect x="-99" y="52" width="198" height="77" rx="8" fill={color}/><path d="M-87 91H88" stroke="#855125" stroke-width="48" stroke-dasharray="7 18"/></g>
<g transform="translate(119 134) rotate({angle})">{@render wheel(67)}</g>
      </svg>
    </figure>
    <aside>
<output>{Math.round(angle)}° · {Math.round(speed*60)}°/s</output>
<label>Coast {damping}%<input type="range" min="78" max="98" bind:value={damping}/></label>
<nav><button onclick={()=>turn(-14)}>Reverse</button><button class="go" onclick={()=>turn(14)}>Wind</button><button onclick={brake}>Brake</button></nav>
<small>Drag the hoist left or right</small>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d0cfbe;--ink:#222720;--key:#47412a;--on:#fff6de;--wash:#b39a48;--alt:#545750;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{cursor:ew-resize;touch-action:none;user-select:none;justify-self:center;width:min(100%,720px)}svg{max-height:none;border-radius:50% 50% 0 0}output{font:600 clamp(17px,2vw,30px) monospace}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
