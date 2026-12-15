<script lang="ts">
  import '@fontsource-variable/inter';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#e33e2e", "#1329a2", "#f8e7ba"];
  let x=$state(281),y=$state(265),size=$state(138),mode=$state(1);
  let dx=0,dy=0,active=-1;
  function sample(e:PointerEvent){
    if(active!==e.pointerId)return;
    const b=(e.currentTarget as SVGSVGElement).getBoundingClientRect();
    const u=Math.min(600,Math.max(0,(e.clientX-b.left)*600/b.width));
    const v=Math.min(520,Math.max(0,(e.clientY-b.top)*520/b.height));
    dx=.52*dx+.48*(u-x);dy=.52*dy+.48*(v-y);
    x=u;y=v;
  }
  function release(e:PointerEvent){
    if(active!==e.pointerId)return;
    active=-1;
    if(!prefersReducedMotion.current){
      x=Math.min(572,Math.max(28,x+dx*2));y=Math.min(492,Math.max(28,y+dy*2));
    }
  }
</script>

<main>
  <article>
    <header><span>Infinite poster</span><h1>After Noon</h1></header>
    <figure>
      <svg onpointerdown={e=>{active=e.pointerId;e.currentTarget.setPointerCapture(active);sample(e);dx=dy=0}} onpointermove={sample} onpointerup={release} onpointercancel={release} viewBox="0 0 600 520" role="img" aria-label="After Noon" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/><path d="M0 475H600" stroke={light} stroke-linecap="butt" stroke-width="94" stroke-dasharray="13 8 33 10"/><circle cx="228" cy="256" r="179" fill={color}/><rect x="326" y="126" width="185" height="254" fill={light}/><path d="M129 397 328 63 505 397Z" fill={base}/>
<text x="130" y="287" fill={light} font-size="176" font-weight="900">12</text><path d="M491 124V267L551 287" stroke={color} stroke-width="13"/>{/snippet}
<defs><clipPath id="window"><circle cx={x} cy={y} r={size}/></clipPath></defs>
{@render panel(0)}<g clip-path="url(#window)">{@render panel(mode)}</g>
<circle cx={x} cy={y} r={size} stroke="#fff" stroke-width="7"/>
      </svg>
    </figure>
    <aside>
<label>Loupe · {size}<input type="range" min="60" max="290" bind:value={size}/></label>
<button class="go" onclick={()=>mode=3-mode}>Reverse filter</button>
<nav><button onclick={()=>{x=120;y=190}}>Left</button><button onclick={()=>{x=455;y=330}}>Right</button></nav>
<small>Drag the lens to explore</small>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}header{text-align:center}figure{background:radial-gradient(ellipse closest-side,var(--tint) 79%,transparent 80%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{touch-action:none;max-height:none;cursor:move}figure{width:min(100%,690px);justify-self:center}circle{transition:cx .23s ease-out,cy .23s ease-out}
  main{background:#e9dfc8;--ink:#0f1726;--paper:#f1ede2;--key:#b83413;--on:white}figure{border:8px solid #182238;padding:6px;transform:rotate(-3deg)}h1{font-size:clamp(53px,8vw,110px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
