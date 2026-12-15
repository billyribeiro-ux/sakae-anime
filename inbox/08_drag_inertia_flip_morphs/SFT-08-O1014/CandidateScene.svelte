<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {prefersReducedMotion} from 'svelte/motion';
  let power=$state(65);
  let paused=$derived(prefersReducedMotion.current);
  function build(){
    return Array.from({length:31},(_,i)=>{
      const x=300+119*Math.sin(i*.4),y=42+i*14;
      return {x,y,px:x,py:y,fixed:i===0||i===30};
    })
  }
  let p=$state(build());
  function reset(){p=build()}
  function kick(){p.forEach((a,i)=>{if(!a.fixed){a.py=a.y+power*.16;a.px=a.x+power*.13*Math.sin(i*.25)}})}
  function tick(){
    for(const a of p)if(!a.fixed){
      const {x,y}=a;
      a.x=Math.min(527,Math.max(63,x+(x-a.px)*.979));
      a.y=Math.min(478,Math.max(48,y+(y-a.py)*.979+.45));
      a.px=x;a.py=y;
    }
    for(let pass=0;pass<6;pass++)for(let j=1;j<p.length;j++){
      const a=p[j-1],b=p[j],x=b.x-a.x,y=b.y-a.y;
      const f=(1-18/Math.max(.001,Math.hypot(x,y)))/(a.fixed||b.fixed?1:2);
      if(!a.fixed){a.x+=x*f;a.y+=y*f}
      if(!b.fixed){b.x-=x*f;b.y-=y*f}
    }
  }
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
    <header><span>Glowing filament</span><h1>Rift</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Rift" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g {@attach run}><polyline points={p.map(a=>a.x+','+a.y).join(' ')} stroke="#ca85fa" stroke-width="5"/>
{#each p as a,i(i)}<g transform="translate({a.x} {a.y})"><circle r={i%2?9:22} fill={i%2?'#58edff':'#f171b8'}/><circle r="38" stroke="#ffe4ff77" stroke-width="2"/></g>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Lift · {power}<input type="range" min="10" bind:value={power}/></label>
<button class="go" onclick={()=>{kick();tick()}}>Pluck ↗</button>
<nav><button onclick={()=>paused=!paused}>{paused?'Play':'Pause'}</button>
<button onclick={()=>{paused=true;tick()}}>Step</button>
<button onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a h" "a f";grid-template-columns:1fr 1.6fr}}
  header{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-direction:row-reverse}aside{border-block:1px solid;padding-block:1em}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer} .go{font-size:1.23em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
