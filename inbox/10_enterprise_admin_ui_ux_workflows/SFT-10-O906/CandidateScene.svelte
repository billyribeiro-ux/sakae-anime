<script lang="ts">
  import '@fontsource-variable/archivo';
  const taken=[1, 6, 11];
  let chosen=$state<number[]>([]);
  let booked=$state(false);
  function choose(i:number){
    chosen=chosen.includes(i)?chosen.filter(x=>x!==i):[...chosen,i];
  }
</script>

<main>
  <article>
    <header><span>Sky cabins</span><h1>Sunwheel</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Sunwheel" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M187 488 300 248 413 488Z" stroke="#fa8156" stroke-width="20"/><circle cx="300" cy="270" r="201" stroke="currentColor" stroke-width="8"/>
{#each Array(6) as _,j(j)}<path d="M300 74V466" transform="rotate({30*j} 300 270)" stroke="currentColor" stroke-width="4"/>{/each}<circle cx="300" cy="270" r="32" fill="#ff8866"/>{#each Array(12) as _,i(i)}
<g transform="translate(300 270) rotate({i*30}) translate(0 -198) rotate({-i*30})" fill={taken.includes(i)?'var(--line)':chosen.includes(i)?'var(--key)':'var(--ink)'}>
<rect x="-42" y="-33" width="84" height="73" rx="24" stroke="var(--paper)" stroke-width="5"/><path d="M-44 -33H44" stroke="#fa8156" stroke-width="10"/>
<text text-anchor="middle" y="10" font-size="29" font-weight="700" fill={taken.includes(i)?'var(--ink)':chosen.includes(i)?'var(--on)':'var(--paper)'}>{taken.includes(i)?'×':i+1}</text></g>{/each}
      </svg>
    </figure>
    <aside>
<span>{booked?'Local pass':'Select up to 4'}　·　4 tokens each</span>
{#if booked}<strong>Seats {chosen.map(i=>i+1).join(', ')}</strong>
{:else}<div>{#each Array(12) as _,i(i)}
<button disabled={taken.includes(i)||(!chosen.includes(i)&&chosen.length===4)} aria-pressed={chosen.includes(i)} onclick={()=>choose(i)}>{taken.includes(i)?'×':i+1}</button>
{/each}</div>{/if}
<output>{chosen.length} seats · {chosen.length*4} tokens</output>
<button class="go" disabled={!chosen.length} onclick={()=>booked=!booked}>{booked?'Edit pass':'Confirm seats'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#2425ce;--ink:#fdf9dc;--key:#e4fb51;--on:#0f121a;--wash:#131583;--alt:#fe785b;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  div{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}div button{padding:.33em}g{transition:fill .28s}strong{font-size:1.8em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
