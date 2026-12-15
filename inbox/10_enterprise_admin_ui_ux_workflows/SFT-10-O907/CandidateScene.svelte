<script lang="ts">
  import '@fontsource-variable/newsreader';
  const taken=[2, 7, 11];
  let chosen=$state<number[]>([]);
  let booked=$state(false);
  function choose(i:number){
    chosen=chosen.includes(i)?chosen.filter(x=>x!==i):[...chosen,i];
  }
</script>

<main>
  <article>
    <header><span>Outdoor cinema</span><h1>Vista</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Vista" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="14" y="14" width="572" height="307" rx="11" fill="#342242"/>
<path d="M35 36H570M35 298H570" stroke="#fee4ad" stroke-width="15" stroke-dasharray="6 32"/>
<rect x="39" y="59" width="522" height="212" fill="#fa8654"/>
<circle cx="241" cy="167" r="93" fill="#ffe995"/>
<path d="M39 173Q133 124 277 217Q400 156 561 85V271H39" fill="#b54c5d"/>
<path d="M39 241Q345 130 561 195V271H39" fill="#593557"/>
<path d="M407 259V190Q382 208 352 258L401 182Q347 179 324 188Q367 149 408 165Q357 99 342 103Q386 83 422 160Q462 83 511 129Q471 111 434 170Q500 147 524 209Q476 178 434 190V268Z" fill="#291637"/>
<path d="M130 117q18 -8 26 6q8 -19 24 -16M177 93q11 -7 24 7q7 -13 19 -10" stroke="#492137" stroke-width="4"/>
{#each Array(12) as _,i(i)}
<g transform="translate({63+i%6*95} {372+89*Math.floor(i/6)+8*Math.sin(i%6*.64)}) scale(.73)" fill={taken.includes(i)?'var(--line)':chosen.includes(i)?'var(--key)':'var(--ink)'}>
<rect x="-48" y="-34" width="96" height="74" rx="11"/><path d="M-53 -10V32H53V-10" stroke="#cb8037" stroke-width="12"/>
<text text-anchor="middle" y="10" font-size="29" font-weight="700" fill={taken.includes(i)?'var(--ink)':chosen.includes(i)?'var(--on)':'var(--paper)'}>{taken.includes(i)?'×':i+1}</text></g>{/each}
      </svg>
    </figure>
    <aside>
<span>{booked?'Local pass':'Select up to 4'}　·　7 tokens each</span>
{#if booked}<strong>Seats {chosen.map(i=>i+1).join(', ')}</strong>
{:else}<div>{#each Array(12) as _,i(i)}
<button disabled={taken.includes(i)||(!chosen.includes(i)&&chosen.length===4)} aria-pressed={chosen.includes(i)} onclick={()=>choose(i)}>{taken.includes(i)?'×':i+1}</button>
{/each}</div>{/if}
<output>{chosen.length} seats · {chosen.length*7} tokens</output>
<button class="go" disabled={!chosen.length} onclick={()=>booked=!booked}>{booked?'Edit pass':'Confirm seats'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fff0b0;--ink:#301732;--key:#aa3038;--on:#fff9de;--wash:#cf9966;--alt:#887663;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.56fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(90deg,var(--tint) 50%,var(--paper) 50%)}header{display:flex;gap:12px}header span{writing-mode:vertical-rl;text-orientation:sideways}button{border:2px solid}figure{background:var(--paper);border-radius:22px}
  div{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}div button{padding:.33em}g{transition:fill .28s}strong{font-size:1.8em}
  aside{border-block:3px double var(--ink);padding-block:16px}figure{background:none}button{border-radius:30px}header{flex-direction:row-reverse;align-items:center;justify-content:space-between}header span{writing-mode:horizontal-tb}h1{font-size:clamp(50px,7vw,102px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
