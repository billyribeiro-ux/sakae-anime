<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const taken=[3, 8, 11];
  let chosen=$state<number[]>([]);
  let booked=$state(false);
  function choose(i:number){
    chosen=chosen.includes(i)?chosen.filter(x=>x!==i):[...chosen,i];
  }
</script>

<main>
  <article>
    <header><span>Airship deck</span><h1>Zeppelin</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Zeppelin" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M534 168 592 101V401L537 355" fill="var(--wash)"/><rect x="23" y="54" width="540" height="402" rx="183" stroke="var(--key)" stroke-width="5"/><path d="M50 173H535M58 351H533" stroke="var(--key)" stroke-width="3"/>{#each Array(12) as _,i(i)}
<g transform="translate({130+i%4*113} {153+Math.floor(i/4)*101})" fill={taken.includes(i)?'var(--line)':chosen.includes(i)?'var(--key)':'var(--ink)'}>
<circle r="40" stroke="var(--paper)" stroke-width="5"/>
<text text-anchor="middle" y="10" font-size="29" font-weight="700" fill={taken.includes(i)?'var(--ink)':chosen.includes(i)?'var(--on)':'var(--paper)'}>{taken.includes(i)?'×':i+1}</text></g>{/each}
      </svg>
    </figure>
    <aside>
<span>{booked?'Local pass':'Select up to 4'}　·　12 tokens each</span>
{#if booked}<strong>Seats {chosen.map(i=>i+1).join(', ')}</strong>
{:else}<div>{#each Array(12) as _,i(i)}
<button disabled={taken.includes(i)||(!chosen.includes(i)&&chosen.length===4)} aria-pressed={chosen.includes(i)} onclick={()=>choose(i)}>{taken.includes(i)?'×':i+1}</button>
{/each}</div>{/if}
<output>{chosen.length} seats · {chosen.length*12} tokens</output>
<button class="go" disabled={!chosen.length} onclick={()=>booked=!booked}>{booked?'Edit pass':'Confirm seats'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#091a19;--ink:#eff8e6;--key:#66e3ad;--on:#112924;--wash:#2a4c44;--alt:#f69e53;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.45fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(90deg,var(--tint) 50%,var(--paper) 50%)}header{display:flex;gap:12px}header span{writing-mode:vertical-rl;text-orientation:sideways}button{border:2px solid}figure{background:var(--paper);border-radius:22px}
  div{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}div button{padding:.33em}g{transition:fill .28s}strong{font-size:1.8em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
