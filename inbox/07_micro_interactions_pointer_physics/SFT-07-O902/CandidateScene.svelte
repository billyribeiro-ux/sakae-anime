<script lang="ts">
  import '@fontsource-variable/newsreader';
  const flavors=["Peach", "Yuzu", "Matcha", "Plum"];
  const colors=['#ff798f','#ffca42','#7adf9f','#a15186'];
  let layers=$state([1, 3, 2]);

</script>

<main>
  <article>
    <header><span>Parisian stack · 18:00</span><h1>Macaron Mile</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Macaron Mile" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M82 420H518Q500 477 300 477T82 420" fill="#278084"/><ellipse cx="300" cy="418" rx="219" ry="38" fill="#fffee9" stroke="#bdb18a" stroke-width="6"/>
{#each layers as k,j (j)}<g transform="translate({300+23*Math.cos(j*2)} {375-j*89}) rotate({j%2?-5:3})"><g class="lift">
<rect x="-129" y="-47" width="258" height="94" rx="47" fill={colors[k]}/><rect x="-129" y="-47" width="258" height="94" rx="47" fill="url(#glaze)"/>
<rect x="-124" y="-10" width="248" height="20" rx="10" fill="#fff2c7"/><path d="M-114 -14H115M-112 13H112" stroke={colors[k]} stroke-width="12" stroke-dasharray="1 13"/></g></g>{/each}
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
  main{--paper:#f3ead9;--ink:#342d28;--key:#82371b;--on:#fff8e5;--wash:#a3ad8f;--alt:#c18961;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:1fr 1fr;gap:9px}div button{display:flex;align-items:center;gap:8px}i{display:block;width:20px;height:20px;border-radius:60%;box-shadow:inset 0 -5px #32092c32}
  .lift{animation:roll .54s cubic-bezier(.31,.96,.24,1.2)}@keyframes roll{from{translate:0 -80px;opacity:0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
