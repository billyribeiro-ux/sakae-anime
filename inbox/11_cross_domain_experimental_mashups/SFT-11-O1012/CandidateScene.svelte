<script lang="ts">
  import '@fontsource-variable/inter';
  let first=$state(46);
  let second=$state(63);
  let u=$derived(first/100);
  let v=$derived(second/100);
  let mirrored=$state(false);

</script>

<main>
  <article>
    <header><span>Editorial maze</span><h1>Unit Test</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Unit Test" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform={mirrored?'translate(600 0) scale(-1 1)':'translate(0 0)'}>
{#each Array(84) as _,i(i)}<path transform="translate({58+i%12*43} {96+Math.floor(i/12)*54}) rotate({90*Math.floor(Math.sin(i*47+u*6)*2)})" d="M-21 0Q0 0 0 -21 M21 0Q0 0 0 21" stroke="#133575" stroke-width={5+15*v}/>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Phase · {first}<input type="range" bind:value={first}/></label>
<label>Weight · {second}<input type="range" bind:value={second}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Reflect</button><button class="go" onclick={()=>{first=46;second=63;mirrored=false}}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a h" "a f";grid-template-columns:1fr 1.6fr}}
  header{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-direction:row-reverse}aside{border-block:1px solid;padding-block:1em}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure g{transition:transform .67s cubic-bezier(.14,.8,.23,1)}@media(min-width:900px){article{grid-template-areas:"h" "f" "a";grid-template-columns:1fr}header{display:flex;flex-direction:row;justify-content:space-between;align-items:center}aside{grid-template-columns:1fr 1fr 1fr;align-items:center}svg{max-height:56dvh}}
  @media(max-width:899px){article{grid-template-areas:"h" "a" "f"}main{--paper:#132654;--ink:#feeaae;--key:#ff9167;--on:#36130d}header{display:block;text-align:center}h1{font-size:57px}aside{padding-inline:0;grid-template-columns:1fr 1fr;gap:10px;border:none}label{min-width:0}nav{grid-column:1/-1}figure{background:#fad49e;border-radius:44% 44% 2% 2%;padding-block:16px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
