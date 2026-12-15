<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {line as trace,curveNatural} from 'd3-shape';
  const pens=["#ef7457", "#c5985c", "#a15b36"];
  const line=trace().curve(curveNatural);
  let pass=$state(0);
  let q=$state(53);
  let layer=$state(0);
  let samples=$derived(Array.from({length:10},(_,j)=>
    Array.from({length:23},(_,i)=>.5+.49*Math.sin(i*10.76+j*7.26+pass*8))));
  function points(j:number):[number,number][]{
    return samples[j].map((raw,i)=>{
      const a=i*Math.PI*2/23;
      return [88+15*i+132*Math.cos(a*2+j*.075),89+i*16+(q*.85+raw*13)*Math.sin(a*2+j*.075)];
    });
  }
</script>

<main>
  <article>
    <header><span>Shell resonance</span><h1>Horn Fold</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Horn Fold" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each samples as _,j(j)}
  {const ink = $derived(pens[(j+pass)%3])}
  <g class={{muted:layer===1?j>=samples.length/2:layer===2?j<samples.length/2:false}}>
  <path d={line(points(j))} stroke={ink} stroke-width="8"/>
  </g>
{/each}
      </svg>
    </figure>
    <aside>
<span>Study {pass+1} · 10 traces</span>
<nav>{#each ["All","First","Last"] as key,i(i)}<button aria-pressed={layer===i} onclick={()=>layer=i}>{key}</button>{/each}</nav>
<label>Offset · {q}<input type="range" min="11" max="97" bind:value={q}/></label>
<button class="go" onclick={()=>pass++}>Resample</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#252320;--ink:#eadfcd;--key:#e7b870;--on:#28221b;--wash:#46433b;--alt:#e2dcd0;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}@media(min-width:940px){article{grid-template-areas:"h" "a" "f";grid-template-columns:1fr}header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}aside{display:flex;flex-wrap:wrap;justify-content:center;align-items:center}aside>*{min-width:110px}}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}g{transition:opacity .42s ease,transform .47s cubic-bezier(.24,.73,.23,1);transform-origin:center}g.muted{opacity:.06;transform:rotate(20deg)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
