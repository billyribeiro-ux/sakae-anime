<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let turns=$state(67);
  let ink=$state('#eb3359');
  const dyes=['#eb3359','#6443c1','#128967'];

</script>

<main>
  <article>
    <header><span>Dip station</span><h1>Velvet Glaze</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Velvet Glaze" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><g transform="rotate(-22 300 260)"><rect x="265" y="248" width="70" height="255" rx="32" fill="#eca977"/><path d="M280 416V466" stroke="#ffc785" stroke-width="8"/><defs><clipPath id="ice"><rect x="159" y="41" width="282" height="353" rx="115"/></clipPath></defs>
<g clip-path="url(#ice)"><rect width="600" height="410" fill="#f5e3bd"/>
<path d="M100 0H500V{turns*3.6}H100Z" fill={ink}/>
{#each Array(7) as _,i (i)}<rect x={159+41*i} y={turns*3.6-35} width="42" height={48+23*Math.sin(i*2)+19} rx="20" fill={ink}/>{/each}
{#each Array(48) as _,i(i)}{#if 55+i*4<turns*3.6}<path d="M{173+i*67%252} {55+i*4}l{9*Math.sin(i)} 9" stroke={i%2?'#fff9d5':'#ffbc47'} stroke-width="6"/>{/if}{/each}<rect x="159" y="41" width="282" height="353" fill="url(#glaze)"/><path d="M184 169Q187 93 236 82" stroke="#fff7" stroke-width="16"/></g></g>
      </svg>
    </figure>
    <aside>
<label><strong>Dip depth　{turns}%</strong>
<input type="range" min="25" max="97" bind:value={turns}/></label>
<nav>{#each ["Raspberry", "Violet", "Matcha"] as dye,i(dye)}
<button aria-pressed={ink===dyes[i]} onclick={()=>ink=dyes[i]}>{dye}</button>{/each}</nav>
<button onclick={()=>{ink=dyes[0];turns=67}}>Reset design</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .33s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
