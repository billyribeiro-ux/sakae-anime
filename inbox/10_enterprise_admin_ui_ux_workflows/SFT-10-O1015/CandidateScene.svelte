<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const seed=[16,221,320,81,179];
  let hues=$state(seed.slice());
  let active=$state(1);
  let sat=$state(78);
  let light=$state(false);
</script>

<main>
  <article>
    <header><small>◩　BRAND</small><span>Color desk</span><h1>Spectrum</h1></header>
    <figure>
{#each hues as h,i(i)}<button style:background={'hsl('+h+' '+sat+'% '+(light?78:30)+'%)'} style:color={light?'#141421':'#fff'} aria-pressed={active===i} onclick={()=>active=i}><b>0{i+1}</b><strong>{h}°</strong></button>{/each}    </figure>
    <aside>
<label>Hue 0{active+1}<input type="range" max="359" bind:value={hues[active]}/></label>
<label>Saturation · {sat}<input type="range" bind:value={sat}/></label>
<button aria-pressed={light} onclick={()=>light=!light}>Light paper</button>
<button class="go" onclick={()=>{hues=seed.slice();sat=78;light=false}}>Restore</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a1919;--ink:#f6f4ec;--key:#eef654;--on:#1a1616;--wash:#5e51e1;--alt:#f35a33;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}

  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f f" "a a";grid-template-columns:1fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}@media(min-width:900px){aside{grid-auto-flow:column;align-items:center;justify-content:space-between}}header{border-left:8px solid var(--key);padding-left:18px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure{display:flex;min-height:clamp(226px,36dvh,410px)}figure button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:1em .1em;transition:flex .46s}figure button[aria-pressed=true]{flex:1.7}b{font-size:clamp(23px,4vw,77px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
