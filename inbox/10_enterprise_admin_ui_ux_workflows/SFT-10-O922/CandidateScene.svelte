<script lang="ts">
  import '@fontsource-variable/inter';
  let vouchers=$state([5,1,3]);
  let total=$derived(vouchers.reduce((a,b)=>a+b,0));
  let sealed=$state(false);
</script>

<main>
  <article>
    <header><span>Carnival credit</span><h1>Passbook</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Passbook" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="58" y="188" width="484" height="288" rx="16" fill="var(--key)"/>
{#each vouchers as value,i(i)}<g transform="translate(300 {221-107*i/Math.max(vouchers.length,1)}) rotate({(i%5-2)*7})">
<rect x="-135" y="-94" width="270" height="204" rx="19" fill={value===1?'#f2d373':value===3?'#f27753':value===5?'#93c7a3':'#afa0fa'} stroke="currentColor" stroke-width="4"/>
<text text-anchor="middle" y="9" fill="#1d1619" font-size="122" font-weight="900">{value}</text></g>{/each}
<path d="M58 188 300 362 542 188V476H58Z" fill="var(--alt)"/>
{#if sealed}<path d="M58 193V21H542V193L300 395Z" fill="var(--key)"/>{/if}
<text x="300" y="442" fill="#fff" font-size="44" text-anchor="middle">{total} TOKENS</text>
      </svg>
    </figure>
    <aside>
<output>{sealed?'Sealed':'Fill up to 30 tokens'}　·　{total}/30</output>
{#if !sealed}<nav>{#each [1,3,5,10] as value(value)}<button disabled={total+value>30} onclick={()=>vouchers.push(value)}>+{value}</button>{/each}</nav>
<button disabled={!total} onclick={()=>vouchers.pop()}>Remove last</button>{/if}
<button class="go" disabled={!total} onclick={()=>sealed=!sealed}>{sealed?'Reopen':'Seal envelope'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f6f3ea;--ink:#171a21;--key:#c6361c;--on:#fff6e6;--wash:#f9cc4c;--alt:#224fa6;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
