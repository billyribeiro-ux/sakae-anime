<script lang="ts">
  import '@fontsource-variable/archivo';
  let pull=$state(55);
  let folds=$state(3);
  let berry=$state(true);
  let count=$derived(2**folds);
</script>

<main>
  <article>
    <header><span>Saltwater taffy</span><h1>Silk Pull</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Silk Pull" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="rotate(-19 300 260)">
{#each [64,536] as x (x)}<rect {x} y="102" width="28" height="322" rx="13" fill="#d3a277"/>{/each}
{#each Array(count) as _,i(i)}<path d="M84 {160+215*i/count}C{120+4*pull} {i%2?470:50} {480-4*pull} {i%2?50:470} 533 {160+215*i/count}" stroke={i%2?'#fff2d1':berry?'#ff4f72':'#24daae'} stroke-width={226/count}/>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Pull · {pull}%<input type="range" bind:value={pull}/></label>
<output>{count} strands</output><nav><button class="go" onclick={()=>folds=folds===5?1:folds+1}>{folds===5?'Unwind':'Fold'}</button>
<button onclick={()=>berry=!berry}>{berry?'Try mint':'Try berry'}</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a1919;--ink:#f6f4ec;--key:#eef654;--on:#1a1616;--wash:#5e51e1;--alt:#f35a33;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
