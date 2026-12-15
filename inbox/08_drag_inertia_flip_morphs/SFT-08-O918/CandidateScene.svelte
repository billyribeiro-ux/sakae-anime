<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const outlines=["M-45 44 -9 -48H9L45 44H22L15 23H-15L-22 44Z M-8 3H8L0 -21Z", "M37 -32A47 47 0 1 0 37 32L23 15A27 27 0 1 1 23 -15Z", "M-37 -44H-14V-12H14V-44H37V44H14V10H-14V44H-37Z", "M-43 -43H43V-18H12V45H-12V-18H-43Z"];
  const labels=["A", "C", "H", "T"];
  let order=$state([0, 3, 2, 1]);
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
    <header><span>Alphabet relay</span><h1>Rune Race</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Rune Race" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
  main{--paper:#e2e6df;--ink:#172535;--key:#14479a;--on:#eff8ff;--wash:#92a2a8;--alt:#e4591c;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  nav{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;overflow:clip;padding:6px}nav button{font-size:13px;padding:.45em 0;touch-action:none;cursor:grab;user-select:none}.shift{animation:swap .43s ease-out}@keyframes swap{from{translate:0 -40px;opacity:.2}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
