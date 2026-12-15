<script lang="ts">
  import '@fontsource-variable/fraunces';
  const palette=["#b4b347", "#18544a", "#db5c38"];
  const seed=[{"x":68,"y":403,"turn":70,"tone":1,"scale":1.05},{"x":134,"y":362,"turn":29,"tone":0,"scale":1.22},{"x":200,"y":261,"turn":-5,"tone":1,"scale":0.83},{"x":266,"y":152,"turn":7,"tone":0,"scale":0.81},{"x":332,"y":90,"turn":-20,"tone":1,"scale":1.1},{"x":398,"y":108,"turn":24,"tone":0,"scale":1.14},{"x":464,"y":197,"turn":50,"tone":1,"scale":0.96},{"x":530,"y":310,"turn":-50,"tone":2,"scale":0.96}];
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
    stamps.push({x,y,turn:Math.atan2(dy,dx)*180/Math.PI,tone:toneIndex,scale:size/82});
  }
  function mark(e:PointerEvent){
    if(e.pointerId!==pressed||stamps.length>=96)return;
    const b=(e.currentTarget as SVGSVGElement).getBoundingClientRect();
    let x=(e.clientX-b.x)*600/b.width,y=(e.clientY-b.y)*520/b.height;
    if(x<0||x>600||y<0||y>520)return;
    
    const last=stamps.at(-1);
    if(stamps.length>start&&last&&Math.hypot(x-last.x,y-last.y)<63)return;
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
    <header><span>Vine drawing</span><h1>Trellis Cut</h1></header>
    <figure>
      <svg onpointerdown={begin} onpointermove={mark} onpointerup={finish} onpointercancel={finish} viewBox="0 0 600 520" role="img" aria-label="Trellis Cut" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill="#f2ebbc"/><path d="M0 116H600M0 395H600" stroke="#d9d08e" stroke-width="100"/>
{#each stamps as dot,i(i)}
 {const tone=$derived(palette[dot.tone])}
 {#if i>0}<path d="M{stamps[i-1].x} {stamps[i-1].y}L{dot.x} {dot.y}" stroke={tone} stroke-width="9"/>{/if}<g transform="translate({dot.x} {dot.y}) rotate({dot.turn}) scale({dot.scale})"><ellipse cx="-23" cy="-14" rx="25" ry="15" transform="rotate(27)" fill={tone}/><ellipse cx="25" cy="-8" rx="25" ry="15" transform="rotate(-27)" fill={tone}/><circle r="8" fill="#ab4328"/></g>
{/each}
      </svg>
    </figure>
    <aside>
<span>Draw to connect the points</span>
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
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}article{gap:16px}aside{box-shadow:4px 4px 0 var(--key);padding:12px;border:1px solid}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{width:min(100%,742px);justify-self:center}svg{touch-action:none;cursor:crosshair;max-height:none;user-select:none}i{display:block;width:27px;height:27px;border-radius:50%;border:1px solid var(--line)}div{display:flex;gap:9px}div button{display:grid;place-items:center;min-width:63px}nav button{padding:.4em;font-size:.94em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
