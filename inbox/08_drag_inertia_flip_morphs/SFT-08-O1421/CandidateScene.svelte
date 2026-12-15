<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const [sky,land,rim,detail]=["#dcae6b", "#574337", "#92492b", "#f4deae"];
  const names=["Quarry", "Portal", "Viaduct"];
  let pick=$state(1);
  const stops=[[111, 311], [280, 115], [472, 277]];
  let seen=$state([false,false,false]);
  let drag=-1,start=0,previous=0;
  function sample(e:PointerEvent){
    if(drag!==e.pointerId)return;
    const width=(e.currentTarget as SVGSVGElement).getBoundingClientRect().width;
    pick=Math.min(2,Math.max(0,Math.round(previous+3*(e.clientX-start)/width)));
  }
</script>

<main>
  <article>
    <header><span>Ochre Line</span><h1>Quiet Rail</h1></header>
    <figure>
      <svg onpointerdown={e=>{drag=e.pointerId;start=e.clientX;previous=pick;e.currentTarget.setPointerCapture(drag)}} onpointermove={sample} onpointerup={()=>drag=-1} onpointercancel={()=>drag=-1} viewBox="0 0 600 520" role="img" aria-label="Quiet Rail" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill={sky}/><path d="M0 231 127 106 231 183 319 93 600 219V520H0" fill={land}/><path d="M0 412Q169 195 319 415Q437 199 600 422M0 251H600" stroke={rim} stroke-width="53"/><path d="M0 228H600" stroke={detail} stroke-width="15" stroke-linecap="butt" stroke-dasharray="13 12"/>
 <polyline points={stops.map(p=>p.join(',')).join(' ')} stroke="#fef3d4" stroke-width="7" stroke-dasharray="12 12"/>
 {#each stops as p,j(j)}
 <circle cx={p[0]} cy={p[1]} r="24" fill={seen[j]?'#f76832':'#fcf7d7'} stroke="#1b1920" stroke-width="6"/>
 {/each}
 <circle cx={stops[pick][0]} cy={stops[pick][1]} r="42" stroke="#171522" stroke-width="10"/>
 <circle cx={stops[pick][0]} cy={stops[pick][1]} r="42" stroke="#fff9d8" stroke-width="4"/>
      </svg>
    </figure>
    <aside>
<span>Slide along the route</span><output>{names[pick]} · {seen.filter(Boolean).length}/3</output>
<nav><button onclick={()=>pick=(pick+2)%3}>Previous</button><button onclick={()=>pick=(pick+1)%3}>Next</button></nav>
<button class="go" aria-pressed={seen[pick]} onclick={()=>seen[pick]=!seen[pick]}>{seen[pick]?'Remove stamp':'Collect stamp'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#252320;--ink:#eadfcd;--key:#e7b870;--on:#28221b;--wash:#46433b;--alt:#e2dcd0;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.67fr minmax(318px,1fr)}}
  header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}aside{background:var(--tint);padding:15px}figure{border-radius:14px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:italic 34px Georgia,serif}svg{touch-action:none;cursor:ew-resize}circle{transition:cx .4s ease,cy .4s ease}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
