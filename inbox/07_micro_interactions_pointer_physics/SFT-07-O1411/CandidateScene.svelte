<script lang="ts">
  import '@fontsource-variable/inter';
  const palette=["#f1462c", "#1033be", "#162328"];
  const seed=[{"x":110,"y":154,"turn":0,"tone":1,"scale":1},{"x":205,"y":154,"turn":0,"tone":0,"scale":1},{"x":300,"y":154,"turn":0,"tone":1,"scale":1},{"x":395,"y":154,"turn":0,"tone":1,"scale":1},{"x":490,"y":154,"turn":0,"tone":1,"scale":1},{"x":110,"y":260,"turn":0,"tone":2,"scale":1},{"x":205,"y":260,"turn":0,"tone":2,"scale":1},{"x":300,"y":260,"turn":0,"tone":1,"scale":1},{"x":395,"y":260,"turn":0,"tone":1,"scale":1},{"x":490,"y":260,"turn":0,"tone":2,"scale":1},{"x":110,"y":366,"turn":0,"tone":2,"scale":1},{"x":205,"y":366,"turn":0,"tone":2,"scale":1},{"x":300,"y":366,"turn":0,"tone":1,"scale":1},{"x":395,"y":366,"turn":0,"tone":2,"scale":1},{"x":490,"y":366,"turn":0,"tone":0,"scale":1}];
  let stamps=$state([...seed]);
  let toneIndex=$state(1);
  let size=$state(82);
  let pressed=-1;
  let start=0;
  let previous=$state<number[]>([]);
  function undo(){
    const boundary=previous.at(-1);
    if(boundary===undefined)return;
    stamps=stamps.slice(0,boundary);
    previous=previous.slice(0,-1)
  }
  function dab(x:number,y:number){
    const last=stamps.at(-1);
    const dx=x-(last?.x??0),dy=y-(last?.y??0);
    stamps.push({x,y,turn:Math.round(Math.atan2(dy,dx)*2/Math.PI)*90,tone:toneIndex,scale:size/82});
  }
  function mark(e:PointerEvent){
    if(e.pointerId!==pressed||stamps.length>=96)return;
    const b=(e.currentTarget as SVGSVGElement).getBoundingClientRect();
    let x=(e.clientX-b.x)*600/b.width,y=(e.clientY-b.y)*520/b.height;
    if(x<0||x>600||y<0||y>520)return;
    x=110+95*Math.round((x-110)/95);y=154+106*Math.round((y-154)/106);
    const last=stamps.at(-1);
    if(stamps.length>start&&last&&Math.hypot(x-last.x,y-last.y)<35)return;
    dab(x,y);
  }
  function begin(e:PointerEvent){
    if(pressed!==-1)return;
    e.preventDefault();
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
    pressed=e.pointerId;
    start=stamps.length;
    mark(e);
  }
  function finish(e:PointerEvent){
    if(e.pointerId!==pressed)return;
    pressed=-1;
    if(stamps.length>start)previous.push(start);
  }
</script>

<main>
  <article>
    <header><span>Compositor</span><h1>Type Blocks</h1></header>
    <figure>
      <svg onpointerdown={begin} onpointermove={mark} onpointerup={finish} onpointercancel={finish} viewBox="0 0 600 520" role="img" aria-label="Type Blocks" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill="#f9f4e4"/><path d="M0 259H600" stroke="#e6dcc6" stroke-width="507" stroke-dasharray="1 96"/>
{#each stamps as dot,i(i)}
 {const tone=$derived(palette[dot.tone])}
 <g transform="translate({dot.x} {dot.y}) rotate({dot.turn}) scale({dot.scale})"><rect x="-40" y="-40" width="80" height="80" fill={tone}/><text text-anchor="middle" y="28" fill="white" font-size="78" font-weight="900">{"BLOCK"[i%5]}</text></g>
{/each}
      <path d="M37 41H560M37 478H560" stroke="#142578" stroke-linecap="butt" stroke-width="55" stroke-dasharray="74 23 35 11"/></svg>
    </figure>
    <aside>
<span>Drag to snap onto the grid</span>
<div>{#each palette as shade,j(j)}
<button aria-pressed={toneIndex===j} aria-label={'Pigment '+(j+1)} onclick={()=>toneIndex=j}><i style:background={shade}></i></button>
{/each}</div>
<label>Size {Math.round(size*100/82)}%<input type="range" min="27" max="136" bind:value={size}/></label>
<button class="go" disabled={stamps.length>=96} onclick={()=>{previous.push(stamps.length);dab(300,260)}}>Stamp centre · {stamps.length}/96</button>
<nav><button disabled={!previous.length} onclick={undo}>Undo</button><button onclick={()=>{stamps=[];previous=[]}}>Clear</button><button onclick={()=>{stamps=[...seed];previous=[]}}>Restore</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:minmax(307px,1fr) 1.55fr}}
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}aside{border:1px dashed var(--key);padding:16px}h1{text-transform:uppercase;font-size:clamp(31px,4.1vw,51px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{width:min(100%,742px);justify-self:center}svg{touch-action:none;cursor:crosshair;max-height:none;user-select:none}i{display:block;width:27px;height:27px;border-radius:50%;border:1px solid var(--line)}div{display:flex;gap:9px}div button{display:grid;place-items:center;min-width:63px}nav button{padding:.4em;font-size:.94em}
  main{background:#223f9c;--paper:#16409b;--ink:#f8eed6;--key:#fce542;--on:#17121d}figure{background:#fff4da;padding:15px;border-radius:74px 2px 74px 2px}h1{font-size:clamp(45px,6vw,71px);letter-spacing:-.06em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
