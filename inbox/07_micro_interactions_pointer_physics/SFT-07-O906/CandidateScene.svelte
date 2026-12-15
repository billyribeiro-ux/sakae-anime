<script lang="ts">
  import '@fontsource-variable/inter';
  let turns=$state(5);
  let ink=$state('#eb3359');
  const dyes=['#eb3359','#6443c1','#128967'];
  let strand=$derived(Array.from({length:241},(_,i)=>{
    const t=i/240, a=t*turns*Math.PI*2;
    return (i?'L':'M')+(300+158*t*Math.cos(a))+' '+(212+158*t*Math.sin(a));
  }).join(' '));
</script>

<main>
  <article>
    <header><span>Hand-pulled lollipop</span><h1>Sugar Coil</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Sugar Coil" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M300 206 169 507" stroke="#966842" stroke-width="30"/><path d="M300 206 169 507" stroke="#f8d6ae" stroke-width="21"/>
<circle cx="300" cy="212" r="176" fill="#fbf2cf" stroke="#541930" stroke-width="6"/>
<path d={strand} stroke={ink} stroke-width={85/turns}/>
<circle cx="300" cy="212" r="174" fill="url(#glaze)"/><path d="M176 145Q215 78 282 78" stroke="white" stroke-width="16"/>
      </svg>
    </figure>
    <aside>
<label><strong>Spiral turns　{turns}</strong>
<input type="range" min="2" max="12" bind:value={turns}/></label>
<nav>{#each ["Cherry", "Indigo", "Pistachio"] as dye,i(dye)}
<button aria-pressed={ink===dyes[i]} onclick={()=>ink=dyes[i]}>{dye}</button>{/each}</nav>
<button onclick={()=>{ink=dyes[0];turns=5}}>Reset design</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f6f3ea;--ink:#171a21;--key:#c6361c;--on:#fff6e6;--wash:#f9cc4c;--alt:#224fa6;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .33s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
