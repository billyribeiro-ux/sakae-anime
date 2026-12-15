<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const flavors=["Berry", "Citrus", "Lime", "Mocha"];
  const colors=['#ff798f','#ffca42','#7adf9f','#a65b46'];
  let layers=$state([3, 1, 0]);

</script>

<main>
  <article>
    <header><span>Float fountain · 18:45</span><h1>Cloud Soda</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Cloud Soda" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M195 73 255 311M452 34 330 282" stroke="#faf3ca" stroke-width="24"/><path d="M195 73 255 311M452 34 330 282" stroke="#fa6358" stroke-width="25" stroke-dasharray="20 26"/>
{#each layers as k,j (j)}<g transform="translate(300 {378-88*j})"><g class="lift"><path d="M{-88-17*j} -42h{176+34*j}l-17 92H{-71-17*j}Z" fill={colors[k]}/><ellipse cy="-42" rx={88+j*17} ry="27" fill={colors[k]}/><ellipse cy="-42" rx={88+j*17} ry="27" fill="url(#glaze)"/></g></g>{/each}
<path d="M145 53 221 466Q300 495 379 466L455 53Z" stroke="#fff" stroke-width="7" fill="#fff2"/>
{#each Array(22) as _,i(i)}<circle cx={300+55*Math.sin(i*5)} cy={442-i*13} r={3+i%7} stroke="#fff9" stroke-width="3"/>{/each}<path d="M180 92 234 410" stroke="#fff7" stroke-width="16"/>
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
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  header{padding:1.3em;background:var(--key);color:var(--on);border-radius:22px 22px 0 0}aside{padding-inline:12px}button{border-radius:8px}figure{background:radial-gradient(var(--line) 1px,transparent 1px) 0 0/15px 15px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:1fr 1fr;gap:9px}div button{display:flex;align-items:center;gap:8px}i{display:block;width:20px;height:20px;border-radius:60%;box-shadow:inset 0 -5px #32092c32}
  .lift{animation:roll .54s cubic-bezier(.31,.96,.24,1.2)}@keyframes roll{from{translate:0 -80px;opacity:0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
