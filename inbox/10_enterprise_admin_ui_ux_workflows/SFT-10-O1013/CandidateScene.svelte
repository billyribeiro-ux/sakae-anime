<script lang="ts">
  import '@fontsource-variable/fraunces';
  const beds=['Kale','Peas','Beet','Rice'];
  let masks=$state([53,10,33,111]);
  let active=$state(0);
  const days=['M','T','W','T','F','S','S'];
  const total=(m:number)=>m.toString(2).replaceAll('0','').length*12;
</script>

<main>
  <article>
    <header><small>◩　FARM</small><span>Irrigation plan</span><h1>Crop Cycle</h1></header>
    <figure><svg viewBox="0 0 640 190" role="img" aria-label="Farm plots"><rect width="640" height="190" fill="#dabc70"/><circle cx="130" cy="85" r="63" fill="#ffeacc"/><path d="M0 120Q183 21 390 91T640 41V190H0Z" fill="#658b64"/><path d="M0 75Q157 178 342 111T640 137V190H0Z" fill="#245041"/>{#each Array(8) as _,i(i)}<path d="M{176+55*i} 184Q{248+i*35} 144 397 117" stroke="#ffdd86" stroke-width="6" fill="none"/>{/each}</svg>
{#each beds as name,i(i)}
<button class="bed" aria-pressed={active===i} onclick={()=>active=i}><b>{name}</b>
{#each days as day,j(j)}<i class={{on:!!(masks[i]&(1<<j))}}>{day}</i>{/each}
<strong>{total(masks[i])} L</strong></button>{/each}    </figure>
    <aside>
<span>{beds[active]} · 12 L per day</span>
<div>{#each days as day,i(i)}<button aria-pressed={!!(masks[active]&(1<<i))} onclick={()=>masks[active]^=1<<i}>{day}</button>{/each}</div>
<output>{masks.reduce((s,m)=>s+total(m),0)} L per week</output>
<button class="go" onclick={()=>masks=masks.map(m=>(m<<1&127)|(m>>6))}>Shift all by one day</button>
<button onclick={()=>masks=[53,10,33,111]}>Restore week</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#e3e4c7;--ink:#233327;--key:#235542;--on:#f8f8e1;--wash:#d5923d;--alt:#7e995d;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:minmax(0,1.9fr) minmax(332px,1fr)}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}article{border-top:5px solid var(--key);padding-top:18px}button{border-radius:8px}
  figure{display:grid;gap:9px}.bed{display:grid;grid-template-columns:2fr repeat(7,1fr) 2fr;align-items:center;padding:.5em;gap:4px;font-size:clamp(12px,1.4vw,20px)}i{display:grid;place-items:center;height:clamp(40px,5vw,82px);font:normal 13px monospace;border:1px solid currentColor;border-radius:50px}.on{background:#87b1ff;color:#15243b}div{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}output{font-size:1.4em}
  figure svg{width:100%}main{--paper:#ffcf70;--ink:#0d4030}i{height:clamp(28px,4vw,58px)}.bed{border-radius:5px}
  @media(max-width:899px){article{grid-template-areas:"f" "h" "a";gap:13px}main{--paper:#19533e;--ink:#fbf1b3;--key:#f7b459;--on:#251808}aside{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px}aside span,aside div,aside output{grid-column:1/-1}aside output{font-size:18px}aside button{font-size:14px}h1{font-size:35px}figure{gap:5px}figure svg{border-radius:40px 40px 0 0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
