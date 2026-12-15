<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const taken=[4, 9, 11];
  let chosen=$state<number[]>([]);
  let booked=$state(false);
  function choose(i:number){
    chosen=chosen.includes(i)?chosen.filter(x=>x!==i):[...chosen,i];
  }
</script>

<main>
  <article>
    <header><span>Supper tables</span><h1>Bistro 12</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Bistro 12" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="34" y="20" width="542" height="480" rx="39" fill="var(--tint)"/><path d="M74 29V489M531 29V489" stroke="#c68b52" stroke-width="13" stroke-dasharray="4 26"/>{#each Array(12) as _,i(i)}
<g transform="translate({134+i%3*163+20*(i%2)} {83+119*Math.floor(i/3)})" fill={taken.includes(i)?'var(--line)':chosen.includes(i)?'var(--key)':'var(--ink)'}>
<rect x="-57" y="-36" width="114" height="72" rx="18"/><path d="M-13 -48H13M-13 48H13" stroke="#c68b52" stroke-width="10"/>
<text text-anchor="middle" y="10" font-size="29" font-weight="700" fill={taken.includes(i)?'var(--ink)':chosen.includes(i)?'var(--on)':'var(--paper)'}>{taken.includes(i)?'×':i+1}</text></g>{/each}
      </svg>
    </figure>
    <aside>
<span>{booked?'Local pass':'Select up to 4'}　·　6 tokens each</span>
{#if booked}<strong>Seats {chosen.map(i=>i+1).join(', ')}</strong>
{:else}<div>{#each Array(12) as _,i(i)}
<button disabled={taken.includes(i)||(!chosen.includes(i)&&chosen.length===4)} aria-pressed={chosen.includes(i)} onclick={()=>choose(i)}>{taken.includes(i)?'×':i+1}</button>
{/each}</div>{/if}
<output>{chosen.length} seats · {chosen.length*6} tokens</output>
<button class="go" disabled={!chosen.length} onclick={()=>booked=!booked}>{booked?'Edit pass':'Confirm seats'}</button>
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
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  div{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}div button{padding:.33em}g{transition:fill .28s}strong{font-size:1.8em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
