<script lang="ts">
  import '@fontsource-variable/fraunces';
  let first=$state(52);
  let second=$state(57);
  let u=$derived(first/100);
  let v=$derived(second/100);
  let mirrored=$state(false);

</script>

<main>
  <article>
    <header><span>Planetary garden</span><h1>Lichen</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Lichen" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform={mirrored?'translate(600 0) scale(-1 1)':'translate(0 0)'}>
{#each Array(84) as _,i(i)}<circle cx={300+Math.sqrt(i)*23*Math.sin(i*(2.4+.14*u))} cy={260+Math.sqrt(i)*23*Math.cos(i*(2.4+.14*u))} r={10+v*25+i%6} fill={i%7?'#78bd5b':'#e6c957'} stroke="#143a25" stroke-width="4"/>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Spread · {first}<input type="range" bind:value={first}/></label>
<label>Age · {second}<input type="range" bind:value={second}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Reflect</button><button class="go" onclick={()=>{first=52;second=57;mirrored=false}}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.5fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse;border-block:2px solid;padding-block:.55em}aside{align-self:center}button{border-radius:2em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure g{transition:transform .67s cubic-bezier(.14,.8,.23,1)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
