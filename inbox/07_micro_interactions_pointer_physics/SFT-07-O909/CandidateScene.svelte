<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let turns=$state(51);
  let ink=$state('#eb3359');
  const dyes=['#eb3359','#6443c1','#128967'];

</script>

<main>
  <article>
    <header><span>Gummy pearls</span><h1>Fizzy Pearls</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Fizzy Pearls" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M172 45H428V106Q511 140 511 237V386Q511 468 432 468H168Q89 468 89 386V237Q89 140 172 106Z" stroke="currentColor" stroke-width="4" fill="#fff2"/>
{#each Array(turns) as _,i(i)}<g transform="translate({133+i%10*37+(Math.floor(i/10)%2)*9} {431-Math.floor(i/10)*35-5*Math.sin(i)})">
<circle r="20" fill={i%3?ink:"#ffb743"}/><circle r="20" fill="url(#glaze)"/>
<circle cx="-7" cy="-6" r="5" fill="white"/></g>{/each}<path d="M121 286V213Q121 167 175 150" stroke="#fff7" stroke-width="20"/>
<rect x="151" y="29" width="298" height="64" rx="22" fill="var(--key)"/><path d="M177 57H424" stroke="var(--on)" stroke-width="28" stroke-dasharray="1 19"/>
      </svg>
    </figure>
    <aside>
<label><strong>Bubbles　{turns}</strong>
<input type="range" min="8" max="68" bind:value={turns}/></label>
<nav>{#each ["Cherry", "Grape", "Lime"] as dye,i(dye)}
<button aria-pressed={ink===dyes[i]} onclick={()=>ink=dyes[i]}>{dye}</button>{/each}</nav>
<button onclick={()=>{ink=dyes[0];turns=51}}>Reset design</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#091a19;--ink:#eff8e6;--key:#66e3ad;--on:#112924;--wash:#2a4c44;--alt:#f69e53;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:1fr 1.6fr}}
  header{text-align:center}aside{border:1px solid var(--line);border-radius:32px;padding:1em}figure{border-bottom:2px solid}button{border-radius:50px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .33s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
