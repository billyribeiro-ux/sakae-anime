<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let turns=$state(12);
  let ink=$state('#eb3359');
  const dyes=['#eb3359','#6443c1','#128967'];

</script>

<main>
  <article>
    <header><span>Cake atelier</span><h1>Financier</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Financier" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><g transform="translate(300 260)"><circle r="233" fill="#fff4cd" stroke="#bc8148" stroke-width="5"/><circle r="216" fill="#b86526" stroke="#814215" stroke-width="10" stroke-dasharray="6 14"/><circle r="189" fill="#f8cf75"/>
{#each Array(turns) as _,i(i)}
<g transform="rotate({i*360/turns})"><path d="M0 -15Q{-406/turns} -114 0 -176Q{406/turns} -114 0 -15" fill={ink}/><path d="M0 -64V-150" stroke="#fff5" stroke-width="5"/><circle cy="-202" r="7" fill="#fbe3ac"/></g>
{/each}<circle r="62" fill="#ffefd8"/><circle r="42" fill={ink}/><circle r="42" fill="url(#glaze)"/><circle cx="-14" cy="-14" r="9" fill="white"/></g>
      </svg>
    </figure>
    <aside>
<label><strong>Petals　{turns}</strong>
<input type="range" min="4" max="25" bind:value={turns}/></label>
<nav>{#each ["Garnet", "Hyacinth", "Basil"] as dye,i(dye)}
<button aria-pressed={ink===dyes[i]} onclick={()=>ink=dyes[i]}>{dye}</button>{/each}</nav>
<button onclick={()=>{ink=dyes[0];turns=12}}>Reset design</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:2fr 3fr}header{align-self:end}aside{align-self:start}}
  article{border-top:10px double;border-bottom:10px double;padding-block:1.5em}header{text-align:center}button{border:2px solid;border-radius:10px}figure{background:repeating-linear-gradient(90deg,transparent 0 24px,var(--tint) 24px 48px);border-radius:50%}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .33s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
