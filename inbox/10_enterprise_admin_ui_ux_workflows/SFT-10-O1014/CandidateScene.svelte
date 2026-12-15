<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const parts=['Frame','Brass feet','Spindle','Finish'];
  const price=[279,16,48,33];
  let items=$state([1,4,2,1]);
  let rate=$state(10);
  let hold=$state(false);
  let subtotal=$derived(items.reduce((s,n,i)=>s+n*price[i],0));
</script>

<main>
  <article>
    <header><small>◩　WORKSHOP</small><span>Cost sheet</span><h1>Ledger</h1></header>
    <figure><svg viewBox="0 0 620 231" role="img" aria-label="Workshop drawing"><rect width="620" height="231" fill="#10365d"/>{#each Array(25) as _,i(i)}<path d="M{i*25} 0V231M0 {i*16}H620" stroke="#ffffff28"/>{/each}<g stroke="#f7db95" fill="none" stroke-width="4"><path d="M153 94 389 36 478 85 241 143Z M153 94V168L241 219 478 159V85M241 143V219"/><path d="M89 97 347 29M509 102V181" stroke-dasharray="7 7"/></g></svg>
{#each parts as part,i(i)}
<section><b>{part}<small> €{price[i]} ea</small></b>
<button disabled={hold||items[i]===0} aria-label={'Remove '+part} onclick={()=>items[i]--}>−</button>
{items[i]}<button aria-label={'Add '+part} disabled={hold||items[i]===9} onclick={()=>items[i]++}>+</button><strong>€{items[i]*price[i]}</strong></section>{/each}
<div>Subtotal <b>€{subtotal}</b></div>    </figure>
    <aside>
<label>Rebate　{rate}%<input type="range" max="30" bind:value={rate} disabled={hold}/></label>
<output>€{(subtotal*(100-rate)/100).toFixed(2)}</output>
<button class="go" disabled={!subtotal} onclick={()=>hold=!hold}>{hold?'Edit quote':'Lock quote'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d0cfbe;--ink:#222720;--key:#47412a;--on:#fff6de;--wash:#b39a48;--alt:#545750;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}

  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.65fr minmax(330px,1fr)}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}header{display:grid;gap:10px}figure{border-block:1px solid var(--line);padding-block:18px}header{align-self:end}aside{align-self:start}button{border-radius:5px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}section{display:grid;grid-template-columns:1fr 46px 28px 46px 1fr;align-items:center;text-align:center;padding-block:18px;border-bottom:1px solid var(--line)}section b{text-align:left}b small{display:block;margin-top:6px}strong{text-align:right}output{font:italic clamp(36px,4vw,60px) serif}div{display:flex;justify-content:space-between;margin-top:1.25em}
  figure svg{width:100%}section{padding-block:7px}main{--paper:#e5ebfd;--key:#153c73;--ink:#14365a}aside{background:#ffc55c}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
