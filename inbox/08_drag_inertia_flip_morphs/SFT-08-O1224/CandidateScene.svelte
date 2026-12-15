<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const tx=150,ty=229;
  let x=$state(482),y=$state(402),turn=$state(0);
  let vx=0,vy=0,drag=-1,frame=0,last=0,px=0,py=0;
  let near=$state(800),banks=$state(0),shot=$state(false);
  let distance=$derived(Math.hypot(x-tx,y-ty));
  function stop(){cancelAnimationFrame(frame);vx=vy=0}
  onDestroy(stop);
  function down(e:PointerEvent){
    if(drag!==-1)return;
    stop();drag=e.pointerId;
    (e.currentTarget as HTMLElement).setPointerCapture(drag);
    shot=false;last=e.timeStamp;px=e.clientX;py=e.clientY;
  }
  function move(e:PointerEvent){
    if(drag!==e.pointerId)return;
    const gain=600/(e.currentTarget as HTMLElement).clientWidth;
    const dt=Math.max(8,e.timeStamp-last);last=e.timeStamp;
    const dx=(e.clientX-px)*gain,dy=(e.clientY-py)*gain;px=e.clientX;py=e.clientY;
    vx=.55*vx+7*dx/dt;vy=.55*vy+7*dy/dt;
    x=Math.min(569,Math.max(31,x+dx));y=Math.min(489,Math.max(31,y+dy));
    turn+=dx;
  }
  function step(){
    x+=vx;y+=vy;turn+=vx+vy;
    if(x>569||x<31){vx*=-.75;x=Math.min(569,Math.max(31,x));banks++}
    if(y>489||y<31){vy*=-.82;y=Math.min(489,Math.max(31,y));banks++}
    vx*=.964;vy*=.964;
    near=Math.min(near,Math.hypot(x-tx,y-ty));
    return Math.hypot(vx,vy)>.12;
  }
  function launch(dx:number,dy:number){
    stop();shot=true;banks=0;near=distance;
    vx=Math.min(39,Math.max(-39,dx));vy=Math.min(39,Math.max(-39,dy));
    if(prefersReducedMotion.current){while(step()){ /* settle */ }return}
    let before=performance.now();
    function run(now:number){
      before=Math.max(before,now-80);
      while(now-before>=1000/60){before+=1000/60;if(!step())return}
      frame=requestAnimationFrame(run);
    }
    frame=requestAnimationFrame(run);
  }
  function release(e:PointerEvent){if(e.pointerId===drag){drag=-1;launch(vx,vy)}}
</script>

<main>
  <article>
    <header><span>Bank shot</span><h1>Lime Light</h1></header>
    <figure onpointerdown={down} onpointermove={move} onpointerup={release} onpointercancel={release}>
      <svg viewBox="0 0 600 520" role="img" aria-label="Lime Light" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><rect width="600" height="520" fill="#44383b"/>{#each Array(9) as _,i(i)}<path d="M41 {50+i*53}H561" stroke={i%2?"#91724d":"#bf9567"} stroke-width="41"/>{/each}<path d="M160 110H472V424H160Z" fill="#526a26"/><path d="M0 0H600V520H0Z" stroke="#b68952" stroke-width="63"/><path d="M0 520 600 0M0 0 600 520" stroke="#aec564" stroke-width="8" stroke-dasharray="1 17"/><g transform="translate({tx} {ty})"><circle r="57" fill="#fee86b" stroke="#3a3228" stroke-width="8"/><text text-anchor="middle" y="17" font-size="49" font-weight="800" fill="#141318">★</text></g>
 <circle cx={x+3} cy={y+10} r="30" fill="#0005"/>
 <g transform="translate({x} {y}) rotate({turn})">
 <circle r="29" fill="#f9efc0" stroke="#221614" stroke-width="2"/><circle r="12" fill="#c75721"/><circle r="29" fill="url(#glaze)"/></g>
      </svg>
    </figure>
    <aside>
<output>Best gap · {shot?Math.round(near):"—"}</output>
<div>Graze the marker · {shot?(near<60?'Hit!':'Try again'):'Drag and release'}</div>
<nav>{#each ['←','↑','↓','→'] as label,i(i)}<button aria-label={['Left','Up','Down','Right'][i]} onclick={()=>launch([ -12,0,0,12 ][i],[0,-12,12,0][i])}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>{stop();shot=false;banks=0;near=800;turn=0;x=482;y=402}}>Reset round</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.67fr minmax(318px,1fr)}}
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}nav button{font-size:21px}figure{cursor:grab;touch-action:none;user-select:none;border:8px solid var(--ink);border-radius:21% 8%;padding:0}figure svg{max-height:none}figure:active{cursor:grabbing}output{font-size:clamp(22px,2vw,36px)}
  main{background:#203944}figure{border:11px solid #c78243;border-radius:0}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
