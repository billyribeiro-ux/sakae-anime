<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let turns=$state(7);
  let ink=$state('#eb3359');
  const dyes=['#eb3359','#6443c1','#128967'];
  let icing=$derived(Array.from({length:421},(_,i)=>{
    const a=i*Math.PI/210, r=129+45*Math.cos(a*turns);
    return (i?'L':'M')+r*Math.cos(a)+' '+r*Math.sin(a);
  }).join(' '));
</script>

<main>
  <article>
    <header><span>Cookie lace</span><h1>Royal Icing</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Royal Icing" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><g transform="translate(300 260)"><circle r="240" fill="#995122"/><circle r="230" fill="#ed9e49" stroke="#ffcb77" stroke-width="12" stroke-dasharray="1 21"/><circle r="201" fill={ink}/><circle r="200" fill="url(#glaze)"/>
<path d={icing} stroke="#54182455" stroke-width="22" transform="translate(4 7)"/><path d={icing} stroke="#fff4ce" stroke-width="16"/><path d={icing} stroke="#fff" stroke-width="4" transform="translate(-2 -3)"/>
{#each Array(turns) as _,i(i)}<circle transform="rotate({(i+.5)*360/turns})" cx="162" r="12" fill="#ffca4e"/>{/each}<path d="M0 51C-145 -57 -17 -77 0 -33C17 -77 145 -57 0 51" fill="#fff4ce"/></g>
      </svg>
    </figure>
    <aside>
<label><strong>Lace loops　{turns}</strong>
<input type="range" min="3" max="21" bind:value={turns}/></label>
<nav>{#each ["Ruby", "Iris", "Mint"] as dye,i(dye)}
<button aria-pressed={ink===dyes[i]} onclick={()=>ink=dyes[i]}>{dye}</button>{/each}</nav>
<button onclick={()=>{ink=dyes[0];turns=7}}>Reset design</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#dee3eb;--ink:#19223a;--key:#35386e;--on:#f3f7ff;--wash:#8f94aa;--alt:#514eef;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(350px,5fr) 7fr}header{align-self:end}aside{align-self:start}}
  h1{font-weight:400}aside{background:var(--tint);padding:1.1em;border-radius:1em}button{border-radius:8px}figure{background:radial-gradient(ellipse closest-side,var(--tint) 99%,transparent)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .33s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
