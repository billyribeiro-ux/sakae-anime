<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const outlines=["M19 -46A48 48 0 1 0 43 23Q-31 27 19 -46", "M0 -55 45 0 0 55 -45 0Z", "M12 -55 -43 9H-8L-18 56 43 -11H9Z", "M0 46C-121 -42 -19 -71 0 -26C19 -71 121 -42 0 46"];
  const labels=["Moon", "Diamond", "Bolt", "Heart"];
  let order=$state([1, 0, 3, 2]);
  let selected=$state(-1);
  let dx=$state(0);
  let start=0;
  let dragging=$state(-1);
  let solved=$derived(order.every((k,i)=>k===i));
  function swap(a:number,b:number){
    [order[a],order[b]]=[order[b],order[a]];
    selected=-1;
  }
  function grab(e:PointerEvent & {currentTarget:HTMLButtonElement},i:number){
    e.currentTarget.setPointerCapture(e.pointerId);
    start=e.clientX;dragging=i;
  }
  function release(e:PointerEvent & {currentTarget:HTMLButtonElement},i:number){
    const step=Math.round((e.clientX-start)/(e.currentTarget.offsetWidth+7));
    if(step)swap(i,Math.max(0,Math.min(3,i+step)));
    dragging=-1;dx=0;
  }
</script>

<main>
  <article>
    <header><span>Illusionist</span><h1>Magic Hat</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Magic Hat" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each order as k,i(i)}
 <g transform="translate({93+i*138} 0)"><rect x="-61" y="43" width="122" height="425" rx="58" fill="var(--tint)" stroke="var(--line)" stroke-width="3"/>
 <path d={outlines[i]} transform="translate(0 139)" fill-rule="evenodd" fill="var(--paper)" stroke="var(--key)" stroke-width="4" stroke-dasharray="5 8"/>
 <path d="M0 226V284" stroke="currentColor" stroke-width="4" stroke-dasharray="3 12"/>
 {#key k}<g class="shift"><circle cy="381" r="61" fill={selected===i?'var(--key)':'var(--ink)'}/>
 <path d={outlines[k]} fill-rule="evenodd" transform="translate(0 381)" fill={selected===i?'var(--on)':'var(--paper)'}/></g>{/key}
 {#if i===k}<path d="M-23 265 0 284 28 246" stroke="var(--key)" stroke-width="12"/>{/if}</g>
{/each}
      </svg>
    </figure>
    <aside>
<output>{solved?'Perfect match!':'Drag buttons or tap two to swap.'}</output>
<nav>{#each order as k,i(i)}
<button aria-pressed={selected===i} style:translate={dragging===i?dx+'px 0':'0 0'}
 onpointerdown={e=>grab(e,i)} onpointermove={e=>{if(dragging===i)dx=e.clientX-start}}
 onpointerup={e=>release(e,i)} onpointercancel={()=>{dragging=-1;dx=0}}
 onclick={e=>{if(e.detail&&Math.abs(e.clientX-start)>8)return;if(selected===-1)selected=i;else swap(selected,i)}}>{labels[k]}</button>
{/each}</nav><button class="go" onclick={()=>{order=[order[3],...order.slice(0,3)];selected=-1}}>Rotate row</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#211624;--ink:#f8e4da;--key:#fdbc63;--on:#2c111a;--wash:#623d75;--alt:#f46e62;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:2fr 3fr}header{align-self:end}aside{align-self:start}}
  article{border-top:10px double;border-bottom:10px double;padding-block:1.5em}header{text-align:center}button{border:2px solid;border-radius:10px}figure{background:repeating-linear-gradient(90deg,transparent 0 24px,var(--tint) 24px 48px);border-radius:50%}
  nav{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;overflow:clip;padding:6px}nav button{font-size:13px;padding:.45em 0;touch-action:none;cursor:grab;user-select:none}.shift{animation:swap .43s ease-out}@keyframes swap{from{translate:0 -40px;opacity:.2}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
