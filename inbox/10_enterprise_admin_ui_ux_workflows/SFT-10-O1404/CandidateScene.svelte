<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const [sky,land,rim,detail]=["#f2c91e", "#192338", "#1e40ad", "#f45522"];
  const names=["West", "East", "South"];
  let pick=$state(0);
  const cap=[9, 8, 10];
  let booked=$state([1,3,5]);
</script>

<main>
  <article>
    <header><span>Urban passes</span><h1>Tram Nine</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Tram Nine" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill={sky}/><path d="M0 464H600M0 54H600" stroke={land} stroke-width="12"/><rect x="48" y="148" width="504" height="257" rx="47" fill={rim}/><path d="M81 243H531" stroke={sky} stroke-width="95" stroke-linecap="butt" stroke-dasharray="61 36"/>{#each [152,439] as x(x)}<circle cx={x} cy="419" r="43" fill={land}/>{/each}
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
  main{--paper:#252320;--ink:#eadfcd;--key:#e7b870;--on:#28221b;--wash:#46433b;--alt:#e2dcd0;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}figure{background:radial-gradient(var(--line) .7px,transparent .9px) 0 0/18px 18px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:500 26px Georgia,serif}svg{border-radius:0 55px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
