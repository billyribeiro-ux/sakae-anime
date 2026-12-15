<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const [sky,land,rim,detail]=["#143f58", "#1d7185", "#73d6c5", "#f5af61"];
  const names=["Dawn", "Noon", "Dusk"];
  let pick=$state(0);
  const cap=[6, 8, 10];
  let booked=$state([1,3,5]);
</script>

<main>
  <article>
    <header><span>Charter board</span><h1>Harbor Eye</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Harbor Eye" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill={sky}/><rect x="0" y="284" width="600" height="229" fill={land}/><path d="M69 338H539L476 434H161" fill={detail}/><path d="M157 298H307V59ZM329 293H481L329 137" fill={rim}/>
<rect x="47" y="407" width="506" height="84" rx="27" fill="#fbf2d6"/>{#each Array(cap[pick]) as _,i(i)}<circle cx={81+i*438/(cap[pick]-1)} cy="449" r="16" fill={i<booked[pick]?"#211827":"none"} stroke="#211827" stroke-width="4"/>{/each}
      </svg>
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
  main{--paper:#dee3eb;--ink:#19223a;--key:#35386e;--on:#f3f7ff;--wash:#8f94aa;--alt:#514eef;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}header{border-top:6px solid var(--key);padding-top:12px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:500 26px Georgia,serif}svg{border-radius:3px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
