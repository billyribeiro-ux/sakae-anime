<script lang="ts">
  import '@fontsource-variable/newsreader';
  const [sky,land,rim,detail]=["#a9c280", "#294d39", "#b35a30", "#f8e2a2"];
  const names=["Loft", "Pine", "Hill"];
  let pick=$state(1);
  const cap=[7, 8, 10];
  let booked=$state([1,3,5]);
</script>

<main>
  <article>
    <header><span>Cabin bookings</span><h1>Riverside</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Riverside" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill={sky}/><path d="M0 158 128 31 211 172 411 33 600 193V520H0" fill={land}/><path d="M139 450 139 215 298 104 457 215V450Z" fill={rim}/><rect x="229" y="224" width="133" height="119" fill={detail}/><path d="M295 223V342" stroke={rim} stroke-width="13"/>
<rect x="47" y="407" width="506" height="84" rx="27" fill="#fbf2d6"/>{#each Array(cap[pick]) as _,i(i)}<circle cx={81+i*438/(cap[pick]-1)} cy="449" r="16" fill={i<booked[pick]?"#211827":"none"} stroke="#211827" stroke-width="4"/>{/each}
      <path d="M20 331 99 111 160 331M443 367 510 60 574 367" fill="#528e52"/><path d="M69 331 96 175 131 331" fill="#28582c"/></svg>
    </figure>
    <aside>
<output>{booked[pick]} / {cap[pick]} reserved</output>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>pick=i}>{label}</button>{/each}</nav>
<button class="go" disabled={booked[pick]===cap[pick]} onclick={()=>booked[pick]++}>Reserve one</button>
<button disabled={!booked[pick]} onclick={()=>booked[pick]--}>Release one</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fcf5eb;--ink:#2d2331;--key:#593367;--on:#fbf2dd;--wash:#e1bf9f;--alt:#967650;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}h1{font-style:italic}header{padding-block-end:11px;border-bottom:3px double var(--ink)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:500 26px Georgia,serif}svg{border-radius:35% 35% 16px 16px}
  main{background:#184c3e;--paper:#154535;--ink:#f3f5d3;--key:#ffb167;--on:#182b2b}h1{font-style:italic;font-size:clamp(56px,7vw,79px)}svg{background:#a9c280;border-radius:51% 51% 3px 3px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
