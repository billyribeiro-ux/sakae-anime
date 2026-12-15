<script lang="ts">
  import '@fontsource-variable/archivo';
  const jobs=['Island','Courier','Shoreline','Jazz Times','Reed','Tundra'];
  let query=$state('');
  let pick=$state([1,4]);
  let done=$state<number[]>([]);
  function toggle(i:number){pick=pick.includes(i)?pick.filter(j=>j!==i):[...pick,i]}
</script>

<main>
  <article>
    <header><small>◩　PRESS</small><span>Edition proof</span><h1>Plate Room</h1></header>
    <figure>
<svg viewBox="0 0 700 209" role="img" aria-label="Offset rollers">{#each [0,1,2] as y(y)}<g transform="translate(0 {y*66})"><rect x="40" y="11" width="620" height="56" rx="28" fill={['#3872a4','#c3444b','#e1a635'][y]}/><circle cx="75" cy="39" r="22" fill="#291d1a"/><circle cx="625" cy="39" r="22" fill="#291d1a"/><path d="M130 40H570" stroke="#fff6" stroke-width="16" stroke-dasharray="3 22"/></g>{/each}</svg>
<div>{#each jobs as job,i(i)}{#if job.toLowerCase().includes(query.toLowerCase())}
<button aria-pressed={pick.includes(i)} disabled={done.includes(i)} onclick={()=>toggle(i)}>
<i style:--angle={i*17+18+'deg'} style:background={'hsl('+i*49+' 65% 49%)'}>{job[0]}</i><b>{job}</b><small>{done.includes(i)?'Proofed':(i+2)*8+' pp'}</small></button>
{/if}{/each}</div><output>{done.length} of 6 proofed</output>    </figure>
    <aside>
<label>Find edition<input placeholder="Search titles" bind:value={query}/></label>
<button class="go" disabled={!pick.length} onclick={()=>{done=[...done,...pick];pick=[]}}>Proof selected · {pick.length}</button>
<button onclick={()=>{query='';pick=[];done=[]}}>Reset press</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f6f3ea;--ink:#171a21;--key:#c6361c;--on:#fff6e6;--wash:#f9cc4c;--alt:#224fa6;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h h" "a f";grid-template-columns:minmax(326px,1fr) 1.8fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}button{border-radius:1.6em}header{border-bottom:3px double;padding-bottom:14px}
  div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}div button{display:grid;gap:7px;text-align:left;font-size:14px;padding:.45em}i{display:block;color:white;font:italic clamp(44px,7vw,96px) Georgia;text-align:center}div small{color:inherit}input{width:100%;min-height:48px;background:none;font:inherit;padding:0 12px;margin-top:8px}
  main{--paper:#421a30;--ink:#fdf1d5;--key:#ffc352;--on:#231209}input{color:inherit}i{background-image:repeating-linear-gradient(var(--angle),#111b 0 4px,transparent 4px 18px)!important;text-shadow:0 3px 2px #121312ab}@media(max-width:899px){article{grid-template-areas:"a" "h" "f"}aside{padding:12px;grid-template-columns:1fr 1fr}label{grid-column:1/-1}i{font-size:76px}}
  figure svg{width:100%;display:none}@media(min-width:900px){figure svg{display:block;max-height:26dvh}main{--paper:#f4c485;--ink:#2f1a15;--key:#882714;--on:#fcf1da}div{grid-template-columns:repeat(2,1fr)}div button{display:flex;align-items:center;justify-content:space-between;padding:.25em .6em}div i{display:grid;place-items:center;width:58px;font-size:55px}header{font-style:italic}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
