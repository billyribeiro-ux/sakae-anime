<script lang="ts">
  import '@fontsource-variable/archivo';
  const palette=["#f6271d", "#131212", "#342ed6"];
  const seed=[{"x":106,"y":329,"turn":-31,"tone":1,"scale":1.15},{"x":171,"y":244,"turn":48,"tone":0,"scale":1.16},{"x":236,"y":166,"turn":34,"tone":1,"scale":0.98},{"x":301,"y":135,"turn":4,"tone":1,"scale":1.25},{"x":366,"y":165,"turn":45,"tone":0,"scale":0.79},{"x":431,"y":241,"turn":18,"tone":0,"scale":0.83},{"x":496,"y":327,"turn":-62,"tone":2,"scale":0.69}];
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
    if(stamps.length>start&&last&&Math.hypot(x-last.x,y-last.y)<52)return;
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
    <header><span>Overprint</span><h1>Type Jump</h1></header>
    <figure>
      <svg onpointerdown={begin} onpointermove={mark} onpointerup={finish} onpointercancel={finish} viewBox="0 0 600 520" role="img" aria-label="Type Jump" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill="#ffdb28"/><path d="M30 63H570M30 452H570" stroke="#272334" stroke-width="9" stroke-dasharray="5 21"/>
{#each stamps as dot,i(i)}
 {const tone=$derived(palette[dot.tone])}
 <g transform="translate({dot.x} {dot.y}) rotate({dot.turn}) scale({dot.scale})"><text text-anchor="middle" font-size="102" font-weight="900" font-family="system-ui" fill={tone} y="39">{["X","Y","Z"][i%3]}</text></g>
{/each}
      <path d="M81 475H487M148 52H557" stroke="#f14228" stroke-width="21"/></svg>
    </figure>
    <aside>
<span>Press and drag to print</span>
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
  main{--paper:#2425ce;--ink:#fdf9dc;--key:#e4fb51;--on:#0f121a;--wash:#131583;--alt:#fe785b;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{width:min(100%,742px);justify-self:center}svg{touch-action:none;cursor:crosshair;max-height:none;user-select:none}i{display:block;width:27px;height:27px;border-radius:50%;border:1px solid var(--line)}div{display:flex;gap:9px}div button{display:grid;place-items:center;min-width:63px}nav button{padding:.4em;font-size:.94em}
  main{background:#f4ddcb;--ink:#221b26;--paper:#f4ddcb;--key:#13114a;--on:white}figure{border-radius:12px;box-shadow:12px 12px #151539}header{border-top:6px solid var(--key)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
