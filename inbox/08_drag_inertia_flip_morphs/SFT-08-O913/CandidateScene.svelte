<script lang="ts">
  import '@fontsource-variable/archivo';
  const colors=['#2733be','#ff6161','#ffc22a','#148153'];
  let inventory=$state(Array.from({length:20},(_,i)=>i%4));
  let prize=$state(-1);
  function turn(){
    const i=Math.floor(Math.random()*inventory.length);
    prize=inventory.splice(i,1)[0];
  }
</script>

<main>
  <article>
    <header><span>Capsule machine</span><h1>Gumball</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Gumball" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M178 274H422L474 495H126Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="10"/><rect x="127" y="30" width="346" height="286" rx="73" fill="#fffa" stroke="#18161f" stroke-width="11"/>
{#each inventory as k,i(i)}<g transform="translate({176+i%5*62} {267-63*Math.floor(i/5)})"><circle r="31" fill={colors[k]}/><circle r="31" fill="url(#glaze)"/></g>{/each}
<rect x="310" y="346" width="100" height="130" fill="#1e1b28" rx="43"/>
{#key inventory.length}
<g transform="translate(222 411)"><circle r="50" fill="#fff" stroke="#221f19" stroke-width="9"/><path d="M-32 0H32" stroke="#221f19" stroke-width="17"/></g>
{#if prize>=0}<circle cx="360" cy="431" r="35" fill={colors[prize]}/>{/if}{/key}
      </svg>
    </figure>
    <aside>
<span>{inventory.length} remaining</span>
<div>{#each ['Blue','Red','Gold','Jade'] as name,i(i)}<b>{name}　{5-inventory.filter(k=>k===i).length}</b>{/each}</div>
<button class="go" disabled={!inventory.length} onclick={turn}>Turn handle</button><button onclick={()=>{inventory=Array.from({length:20},(_,i)=>i%4);prize=-1}}>Refill</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fb5a23;--ink:#1b1312;--key:#1d1917;--on:#fff3bc;--wash:#ff9a22;--alt:#411ec1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:1fr 1.6fr}}
  header{text-align:center}aside{border:1px solid var(--line);border-radius:32px;padding:1em}figure{border-bottom:2px solid}button{border-radius:50px}
  div{display:grid;grid-template-columns:1fr 1fr;gap:15px}path[stroke-width="17"]{animation:turn .5s}@keyframes turn{from{transform:rotate(-180deg)}}circle[cx="360"]{animation:fall .42s ease-in}@keyframes fall{from{translate:0 -98px;opacity:0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
