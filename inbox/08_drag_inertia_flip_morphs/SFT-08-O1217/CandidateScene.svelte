<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const tx=407,ty=362;
  let x=$state(108),y=$state(100),turn=$state(0);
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
    if(x>569||x<31){vx*=-.87;x=Math.min(569,Math.max(31,x));banks++}
    if(y>489||y<31){vy*=-.82;y=Math.min(489,Math.max(31,y));banks++}
    vx*=.957;vy*=.957;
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
    <header><span>Moonball</span><h1>Perigee</h1></header>
    <figure onpointerdown={down} onpointermove={move} onpointerup={release} onpointercancel={release}>
      <svg viewBox="0 0 600 520" role="img" aria-label="Perigee" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><rect width="600" height="520" fill="#142340"/>{#each Array(12) as _,i(i)}<ellipse transform="rotate({i*8} 300 260)" cx="300" cy="260" rx="106" ry="320" stroke="#506fb6" stroke-width="2"/>{/each}<circle cx="300" cy="260" r="75" fill="#e06339"/><g transform="translate({tx} {ty})"><rect x="-60" y="-60" width="120" height="120" stroke="#fff" stroke-width="11" stroke-dasharray="19 13"/><circle r="54" fill="#151522"/></g>
 <circle cx={x+3} cy={y+10} r="30" fill="#0005"/>
 <g transform="translate({x} {y}) rotate({turn})">
 <circle r="29" fill="#f5deac" stroke="#221614" stroke-width="2"/><circle cx="0" cy="-9" r="8" fill="#a68560"/><circle cx="13" cy="7" r="4" fill="#806c5c"/><circle r="29" fill="url(#glaze)"/></g>
      </svg>
    </figure>
    <aside>
<output>Rail hits · {banks}</output>
<div>Bank onto the marker · {shot?(distance<60&&banks>0?'Hit!':'Try again'):'Drag and release'}</div>
<nav>{#each ['←','↑','↓','→'] as label,i(i)}<button aria-label={['Left','Up','Down','Right'][i]} onclick={()=>launch([ -12,0,0,12 ][i],[0,-12,12,0][i])}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>{stop();shot=false;banks=0;near=800;turn=0;x=108;y=100}}>Reset round</button>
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
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.74fr 1fr}header{align-self:end}aside{align-self:start}}
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}nav button{font-size:21px}figure{cursor:grab;touch-action:none;user-select:none;border:11px solid var(--ink);border-radius:6px;padding:0}figure svg{max-height:none}figure:active{cursor:grabbing}output{font-size:clamp(22px,2vw,36px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
