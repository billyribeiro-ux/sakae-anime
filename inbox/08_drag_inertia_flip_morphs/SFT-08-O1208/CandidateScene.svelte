<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const tx=386,ty=349;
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
    if(x>569||x<31){vx*=-.78;x=Math.min(569,Math.max(31,x));banks++}
    if(y>489||y<31){vy*=-.82;y=Math.min(489,Math.max(31,y));banks++}
    vx*=.948;vy*=.948;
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
    <header><span>Street hoops</span><h1>Rooftop</h1></header>
    <figure onpointerdown={down} onpointermove={move} onpointerup={release} onpointercancel={release}>
      <svg viewBox="0 0 600 520" role="img" aria-label="Rooftop" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><rect width="600" height="520" fill="#375185"/><path d="M0 76H146A174 174 0 0 1 146 424H0ZM600 0 366 520H600Z" fill="#ed5841" stroke="#fff" stroke-width="4"/><path d="M0 173H198V321H0M198 173A74 74 0 0 1 198 321" stroke="white" stroke-width="4"/><g transform="translate({tx} {ty})"><circle r="60" fill="#ffffff92" stroke="#341832" stroke-width="7"/><path d="M-25 2 -4 24 30 -18" stroke="#241438" stroke-width="11"/></g>
 <circle cx={x+3} cy={y+10} r="30" fill="#0005"/>
 <g transform="translate({x} {y}) rotate({turn})">
 <circle r="29" fill="#f88328" stroke="#221614" stroke-width="2"/><path d="M0 -28V28M-28 0H28M-22 -19Q0 0 -22 19M22 -19Q0 0 22 19" stroke="#240e16" stroke-width="3"/><circle r="29" fill="url(#glaze)"/></g>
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
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}nav button{font-size:21px}figure{cursor:grab;touch-action:none;user-select:none;border:12px solid var(--ink);border-radius:50px 0;padding:0}figure svg{max-height:none}figure:active{cursor:grabbing}output{font-size:clamp(22px,2vw,36px)}
  figure{width:min(100%,740px);justify-self:center}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
