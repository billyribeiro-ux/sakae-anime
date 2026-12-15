<script lang="ts">
  import '@fontsource-variable/syne';
  const titles=['Intro','Orbit','Lake','Glow','End'];
  let order=$state([0,1,2,3,4]);
  let secs=$state([6,5,9,3,7]);
  let active=$state(1);
  let pos=$derived(order.indexOf(active));
  function move(d:number){
    const k=pos;[order[k],order[k+d]]=[order[k+d],order[k]]
  }
</script>

<main>
  <article>
    <header><small>◩　MOTION</small><span>Shot editor</span><h1>Cut List</h1></header>
    <figure>
<section>{#each order as j(j)}<i style:flex={secs[j]} style:background-color={'hsl('+j*56+' 48% 48%)'}></i>{/each}</section>
<div>{#each order as j(j)}<button aria-pressed={j===active} onclick={()=>active=j}>{titles[j]}<br/>{secs[j]}s</button>{/each}</div>
<output>{secs.reduce((a,b)=>a+b)} seconds</output>    </figure>
    <aside>
<label>{titles[active]} · {secs[active]}s<input type="range" min="2" max="18" bind:value={secs[active]}/></label>
<nav><button disabled={pos===0} onclick={()=>move(-1)}>← Earlier</button><button disabled={pos===4} onclick={()=>move(1)}>Later →</button></nav>
<button class="go" onclick={()=>{order=[0,1,2,3,4];secs=[6,5,9,3,7];active=1}}>Restore cut</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Syne Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}

  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f f" "a a";grid-template-columns:1fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}@media(min-width:900px){aside{grid-auto-flow:column;align-items:center;justify-content:space-between}}header{border-left:8px solid var(--key);padding-left:18px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}section,div{display:flex;gap:5px;margin-bottom:15px}div button{flex:1;padding:6px 0}i{height:clamp(110px,24dvh,270px);transition:flex .35s;background-image:repeating-linear-gradient(65deg,#fff3 0 2px,transparent 2px 17px)}output{font-size:1.5em}
  main{--paper:#151014;--ink:#fff0dd;--key:#ff8b6c;--on:#171018}i{border-block:15px dotted var(--paper)}@media(max-width:899px){article{grid-template-areas:"h" "a" "f"}header{border-left:none}section{transform:rotate(-6deg);margin-block:22px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
