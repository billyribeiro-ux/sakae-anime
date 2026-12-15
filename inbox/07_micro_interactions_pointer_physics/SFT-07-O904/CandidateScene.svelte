<script lang="ts">
  import '@fontsource-variable/archivo';
  const flavors=["Sakura", "Lemon", "Melon", "Coffee"];
  const colors=['#ff798f','#ffca42','#7adf9f','#a65b46'];
  let layers=$state([2, 1, 0]);

</script>

<main>
  <article>
    <header><span>Sweet skewer · 18:24</span><h1>Dango Pop</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Dango Pop" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><g transform="rotate(29 300 260)"><path d="M300 16V521" stroke="#dfb881" stroke-width="23"/>
{#each layers as k,j (j)}<g transform="translate(300 {369-92*j})"><g class="lift">
<ellipse rx="115" ry="65" fill={colors[k]}/><ellipse rx="115" ry="65" fill="url(#glaze)"/><path d="M-80 -25Q-40 -55 30 -48" stroke="#fff9" stroke-width="12"/><path d="M-40 -8v10M40 -8v10M-8 6q8 13 16 0" stroke="#21131d" stroke-width="8"/></g></g>{/each}</g>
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
  main{--paper:#2425ce;--ink:#fdf9dc;--key:#e4fb51;--on:#0f121a;--wash:#131583;--alt:#fe785b;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.45fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(90deg,var(--tint) 50%,var(--paper) 50%)}header{display:flex;gap:12px}header span{writing-mode:vertical-rl;text-orientation:sideways}button{border:2px solid}figure{background:var(--paper);border-radius:22px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:1fr 1fr;gap:9px}div button{display:flex;align-items:center;gap:8px}i{display:block;width:20px;height:20px;border-radius:60%;box-shadow:inset 0 -5px #32092c32}
  .lift{animation:roll .54s cubic-bezier(.31,.96,.24,1.2)}@keyframes roll{from{translate:0 -80px;opacity:0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
