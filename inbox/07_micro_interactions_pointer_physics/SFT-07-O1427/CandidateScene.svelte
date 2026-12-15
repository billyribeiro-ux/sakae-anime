<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {prefersReducedMotion} from 'svelte/motion';
  const [base,tone,high]=["#133f37", "#7db149", "#efb758"];
  let turn=$state(128);
  const goal=166;
  let delta=$derived(((goal-turn)%360+540)%360-180);
  let pointer=-1,x=0,speed=0;
  function grab(e:PointerEvent){
    pointer=e.pointerId;
    (e.currentTarget as SVGSVGElement).setPointerCapture(pointer);
    x=e.clientX;speed=0;
  }
  function drag(e:PointerEvent){
    if(e.pointerId!==pointer)return;
    const step=(e.clientX-x)*.74;
    turn+=step;speed=.42*speed+.58*step;x=e.clientX;
  }
  function snap(e:PointerEvent){
    if(e.pointerId!==pointer)return;
    pointer=-1;
    turn=Math.round(turn+(prefersReducedMotion.current?0:speed*1.25));
    if(Math.abs(delta)<=3)turn+=delta;
  }
</script>

<main>
  <article>
    <header><span>Lily compass</span><h1>Leaf Spin</h1></header>
    <figure>
      <svg onpointerdown={grab} onpointermove={drag} onpointerup={snap} onpointercancel={snap} viewBox="0 0 600 520" role="img" aria-label="Leaf Spin" fill="none" stroke-linecap="round" stroke-linejoin="round">
<circle cx="300" cy="260" r="248" fill={base}/>
<g transform="translate(300 260) rotate({turn})">
{#each Array(7) as _,j(j)}<ellipse transform="rotate({j*360/7})" cy="-112" rx="71" ry="114" fill={j%2?tone:high}/>{/each}<circle r="50" fill={base}/><path d="M0 -214V-145" stroke="#12111c" stroke-width="23"/><path d="M0 -214V-145" stroke="white" stroke-width="11"/>
</g>
<path transform="rotate({goal} 300 260)" d="M274 19H326L300 64Z" fill={high} stroke="#15151b" stroke-width="5"/>
      </svg>
    </figure>
    <aside>
<output>{delta===0?'Locked':Math.abs(Math.round(delta))+'° '+(delta>0?'clockwise':'counterclockwise')}</output>
<small>Slide left or right to line up the white mark and triangle.</small>
<nav><button onclick={()=>turn=Math.round(turn)-1}>−1°</button><button onclick={()=>turn=Math.round(turn)+1}>+1°</button></nav>
<button class="go" onclick={()=>turn+=Math.sign(delta)*Math.min(15,Math.abs(delta))} disabled={delta===0}>Nudge closer</button>
<button onclick={()=>turn=128}>Start over</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}@media(min-width:940px){article{grid-template-areas:"f" "h" "a";grid-template-columns:1fr}header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}aside{display:flex;flex-wrap:wrap;justify-content:center;align-items:center}aside>*{min-width:110px}}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:500 clamp(23px,2.4vw,36px) Georgia,serif}svg{cursor:ew-resize;touch-action:none;max-height:none}figure{width:min(100%,724px);justify-self:center}
  @media(min-width:940px){article{grid-template-columns:1.4fr 1fr;grid-template-areas:"f h" "f a"}aside{display:grid}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
