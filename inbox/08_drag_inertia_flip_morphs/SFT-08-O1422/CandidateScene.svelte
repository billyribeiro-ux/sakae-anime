<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const [sky,land,rim,detail]=["#351865", "#945be5", "#fa9bda", "#8de9ff"];
  const names=["Cabin", "Ridge", "Summit"];
  let pick=$state(2);
  const stops=[[111, 311], [280, 181], [472, 149]];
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
    <header><span>Violet ascent</span><h1>Snow Spire</h1></header>
    <figure>
      <svg onpointerdown={e=>{drag=e.pointerId;start=e.clientX;previous=pick;e.currentTarget.setPointerCapture(drag)}} onpointermove={sample} onpointerup={()=>drag=-1} onpointercancel={()=>drag=-1} viewBox="0 0 600 520" role="img" aria-label="Snow Spire" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill={sky}/><circle cx="201" cy="233" r="166" fill={rim}/><path d="M0 500 115 212 232 372 391 44 600 457V520H0" fill={land}/><path d="M391 44 347 296 305 289M115 212 73 382 163 304" fill={detail}/>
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
  main{--paper:#101335;--ink:#f2f2ff;--key:#99c2ff;--on:#091223;--wash:#5031c2;--alt:#fc74ac;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}main{background:linear-gradient(155deg,var(--tint) 51%,var(--paper) 51%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:italic 34px Georgia,serif}svg{touch-action:none;cursor:ew-resize}circle{transition:cx .4s ease,cy .4s ease}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
