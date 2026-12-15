<script lang="ts">
  import '@fontsource-variable/fraunces';
  const flavors=["Guava", "Mango", "Mint", "Cocoa"];
  const colors=['#ff798f','#ffca42','#7adf9f','#a65b46'];
  let layers=$state([3, 2, 0]);

</script>

<main>
  <article>
    <header><span>Scoops · 17:40</span><h1>Gelato Moon</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Gelato Moon" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M190 288H410L306 491Q300 504 294 491Z" fill="#e7a55e" stroke="#8d4f24" stroke-width="6"/><path d="M224 313l120 86m-90-90 104 71m22-63-117 89m77-103-90 71" stroke="#f7c979" stroke-width="8"/>
{#each layers as k,j (j)}<g class="lift" transform="translate({300+Math.sin(j*3.8)*19} {286-68*j})">
<circle r="87" fill={colors[k]}/><circle r="87" fill="url(#glaze)"/><path d="M-61 -24q12 -35 47 -39" stroke="#fff9" stroke-width="13"/>
{#each Array(6) as _,i (i)}<circle cx={i*30-75} cy={33-5*(i%2)} r="21" fill={colors[k]}/>{/each}</g>{/each}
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
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:4fr 7fr}header{align-self:end}aside{align-self:start}}
  figure{background:var(--tint);border-radius:48% 48% 2px 2px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:1fr 1fr;gap:9px}div button{display:flex;align-items:center;gap:8px}i{display:block;width:20px;height:20px;border-radius:60%;box-shadow:inset 0 -5px #32092c32}
  .lift{animation:roll .54s cubic-bezier(.31,.96,.24,1.2)}@keyframes roll{from{translate:0 -80px;opacity:0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
