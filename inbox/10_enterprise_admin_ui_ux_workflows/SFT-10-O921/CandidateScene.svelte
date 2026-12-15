<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const stops=['Pier','Tent','Lake','Zoo','Gate'];
  let from=$state(0);
  let to=$state(3);
  let choosing=$state(0);
  let issued=$state(false);
  function choose(i:number){
    if(choosing===0)from=i;else to=i;
    choosing=1-choosing;
  }
</script>

<main>
  <article>
    <header><span>Platform tickets</span><h1>Night Tram</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Night Tram" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="rotate(-12 300 260)">
<path d="M30 272H570" stroke="var(--wash)" stroke-width="32" stroke-dasharray="5 8"/>
<path d="M{76+from*112} 272H{76+to*112}" stroke="var(--key)" stroke-width="17"/>
{#each stops as stop,i(i)}<g transform="translate({76+i*112} 272)"><circle r="24" fill="var(--paper)" stroke={i===from||i===to?'var(--key)':'var(--ink)'} stroke-width="9"/>
<text y="70" font-size="28" fill="currentColor" text-anchor="middle">{stop}</text></g>{/each}
<g style:translate={76+112*(issued?to:from)+'px 0'}>
<rect x="-63" y="121" width="126" height="117" rx="18" fill="#f35943"/><path d="M-43 164H43" stroke="#fff1dc" stroke-width="39" stroke-dasharray="38 10"/><circle r="13" cy="211" fill="#ffe16a"/></g></g>
      </svg>
    </figure>
    <aside>
<span>{issued?'Issued locally':'Choose '+(choosing?'arrival':'departure')}</span>
<output>{stops[from]} → {stops[to]} · {Math.abs(to-from)*2} tokens</output>
{#if !issued}<nav>{#each stops as stop,i(i)}<button aria-pressed={i===from||i===to} disabled={i===(choosing?from:to)} onclick={()=>choose(i)}>{stop}</button>{/each}</nav>{/if}
<button class="go" onclick={()=>issued=!issued}>{issued?'Edit route':'Issue ticket'}</button>
<button onclick={()=>{[from,to]=[to,from];issued=false}}>Reverse journey</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid;padding-block:16px}h1{letter-spacing:-.065em}figure{border:2px dashed var(--line);border-radius:36px}button{border-radius:2em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}g{transition:translate 1.1s cubic-bezier(.45,0,.31,1)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
