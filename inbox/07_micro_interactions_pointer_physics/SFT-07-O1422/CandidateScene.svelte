<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const palette=["#b3d4f3", "#7e68c4", "#5a9db8"];
  const seed=[{"x":74,"y":232,"turn":-66,"tone":2,"scale":0.9},{"x":118,"y":351,"turn":-41,"tone":2,"scale":0.79},{"x":162,"y":273,"turn":5,"tone":0,"scale":0.93},{"x":206,"y":127,"turn":49,"tone":2,"scale":0.85},{"x":250,"y":156,"turn":-53,"tone":2,"scale":0.95},{"x":294,"y":311,"turn":-56,"tone":1,"scale":0.71},{"x":338,"y":335,"turn":30,"tone":1,"scale":1.2},{"x":382,"y":188,"turn":8,"tone":1,"scale":1.14},{"x":426,"y":114,"turn":-1,"tone":1,"scale":1.04},{"x":470,"y":236,"turn":71,"tone":1,"scale":0.91},{"x":514,"y":352,"turn":9,"tone":2,"scale":1.23}];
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
    if(stamps.length>start&&last&&Math.hypot(x-last.x,y-last.y)<21)return;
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
    <header><span>Glass lamp</span><h1>Flame Brush</h1></header>
    <figure>
      <svg onpointerdown={begin} onpointermove={mark} onpointerup={finish} onpointercancel={finish} viewBox="0 0 600 520" role="img" aria-label="Flame Brush" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill="#1a182d"/><circle cx="298" cy="254" r="211" stroke="#8881ac" stroke-width="6"/>
{#each stamps as dot,i(i)}
 {const tone=$derived(palette[dot.tone])}
 <g transform="translate({dot.x} {dot.y}) rotate({dot.turn}) scale({dot.scale})"><path d="M-64 0Q0 -83 63 14Q-5 46 -64 0" fill={tone}/><path d="M-31 -9Q0 -31 28 -16" stroke="#fff7" stroke-width="9"/></g>
{/each}
      </svg>
    </figure>
    <aside>
<span>Paint a trail</span>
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
  main{--paper:#0c1624;--ink:#e4eeff;--key:#9cd8ff;--on:#17172a;--wash:#34539f;--alt:#bbeaed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}main{background:radial-gradient(ellipse at bottom left,var(--tint),transparent 70%),var(--paper)}figure{border-block:1px solid var(--line);padding-block:6px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{width:min(100%,742px);justify-self:center}svg{touch-action:none;cursor:crosshair;max-height:none;user-select:none}i{display:block;width:27px;height:27px;border-radius:50%;border:1px solid var(--line)}div{display:flex;gap:9px}div button{display:grid;place-items:center;min-width:63px}nav button{padding:.4em;font-size:.94em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
