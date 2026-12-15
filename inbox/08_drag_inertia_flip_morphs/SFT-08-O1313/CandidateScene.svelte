<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const color="#273279";
  let angle=$state(318);
  let r=$derived(angle*Math.PI/180);
  let s=$derived(Math.sin(r));

  let last=0,t=0,frame=0,id=-1;
  let speed=$state(0);
  let damping=$state(94);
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
    const angleStep=(e.clientX-last)*1.178;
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
    <header><span>Stripe screen</span><h1>Moiré</h1></header>
    <figure>
      <svg onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up} viewBox="0 0 600 520" role="img" aria-label="Moiré" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><rect width="600" height="520" fill="#dce3f2"/><rect x="73" y="36" width="453" height="445" rx="216" fill="#666fc6"/>
{#each [-1,1] as d(d)}<path transform="rotate({d*(21+23*s)} 300 260)" d="M117 260H483" stroke={d>0?color:"#c7ecf5"} stroke-width="324" stroke-linecap="butt" stroke-dasharray="8 14"/>{/each}
      </svg>
    </figure>
    <aside>
<output>{Math.round(angle)}° · {Math.round(speed*60)}°/s</output>
<label>Coast {damping}%<input type="range" min="78" max="98" bind:value={damping}/></label>
<nav><button onclick={()=>turn(-14)}>Reverse</button><button class="go" onclick={()=>turn(14)}>Wind</button><button onclick={brake}>Brake</button></nav>
<small>Drag the stripe screen left or right</small>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}aside{border:1px dashed var(--key);padding:16px}h1{text-transform:uppercase;font-size:clamp(31px,4.1vw,51px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{cursor:ew-resize;touch-action:none;user-select:none;justify-self:center;width:min(100%,720px)}svg{max-height:none;border-radius:0 76px}output{font:600 clamp(17px,2vw,30px) monospace}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
