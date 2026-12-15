<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#231723", "#ad2b25", "#f9b85b"];
  let x=$state(381),y=$state(265),size=$state(138),mode=$state(1);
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
    <header><span>Silhouette</span><h1>Intermission</h1></header>
    <figure>
      <svg onpointerdown={e=>{active=e.pointerId;e.currentTarget.setPointerCapture(active);sample(e);dx=dy=0}} onpointermove={sample} onpointerup={release} onpointercancel={release} viewBox="0 0 600 520" role="img" aria-label="Intermission" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/><circle cx="310" cy="246" r="193" fill={light}/><path d="M0 420 255 173 331 248 400 186 600 363V520H0" fill={color}/><path d="M12 0Q154 166 39 378L99 520H0V0M560 0Q469 90 582 348L514 520H600V0" fill={base}/>
{/snippet}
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
  main{--paper:#061a21;--ink:#f8eed2;--key:#f48a52;--on:#190e0e;--wash:#233e4b;--alt:#7ee7c7;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}figure{padding:12px;border:1px solid var(--line);background:var(--tint)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg{touch-action:none;max-height:none;cursor:move}figure{width:min(100%,690px);justify-self:center}circle{transition:cx .23s ease-out,cy .23s ease-out}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
