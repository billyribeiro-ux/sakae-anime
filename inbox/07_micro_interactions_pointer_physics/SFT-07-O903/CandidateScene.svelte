<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const flavors=["Peony", "Kuri", "Sencha", "Redbean"];
  const colors=['#ff798f','#ffca42','#7adf9f','#a15186'];
  let layers=$state([0, 1, 2]);

</script>

<main>
  <article>
    <header><span>Tea house · 18:13</span><h1>Yokan Bar</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Yokan Bar" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M47 366 278 270 550 363 294 491Z" fill="#3f2823"/><path d="M53 368 294 483 542 365" stroke="#b2613c" stroke-width="8"/>
{#each layers as k,j (j)}<g transform="translate(300 {311-j*69})"><g class="lift"><path d="M-167 -7 0 -72 167 -7V60L0 132 -167 60Z" fill={colors[k]}/><path d="M-167 -7 0 63V132L-167 60Z" fill="#270c1990"/><path d="M0 63 167 -7V60L0 132Z" fill="#270c1940"/><path d="M-167 -7 0 -72 167 -7 0 63Z" fill="url(#glaze)"/>
{#each Array(15) as _,i(i)}<circle cx={i*19-135} cy={84-Math.abs(i-7)*8+11*Math.cos(i)} fill="#fff8df99" r={4+i%5}/>{/each}</g></g>{/each}
      </svg>
    </figure>
    <aside>
<span>Build your own　 {layers.length} / 4</span>
<div>{#each flavors as flavor,i (flavor)}
  <button disabled={layers.length===4} onclick={()=>layers.push(i)}><i style:background={colors[i]}></i>{flavor}</button>
{/each}</div>
<output>{layers.map(i=>flavors[i]).join(' · ') || 'Choose a flavor'}</output>
<nav><button disabled={!layers.length} onclick={()=>layers.pop()}>Undo</button>
<button class="go" disabled={!layers.length} onclick={()=>layers=[]}>Clear all</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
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
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid;padding-block:16px}h1{letter-spacing:-.065em}figure{border:2px dashed var(--line);border-radius:36px}button{border-radius:2em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:1fr 1fr;gap:9px}div button{display:flex;align-items:center;gap:8px}i{display:block;width:20px;height:20px;border-radius:60%;box-shadow:inset 0 -5px #32092c32}
  .lift{animation:roll .54s cubic-bezier(.31,.96,.24,1.2)}@keyframes roll{from{translate:0 -80px;opacity:0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
