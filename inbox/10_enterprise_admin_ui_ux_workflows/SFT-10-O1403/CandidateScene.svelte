<script lang="ts">
  import '@fontsource-variable/inter';
  const [sky,land,rim,detail]=["#9f8df5", "#48347a", "#fe79c6", "#fef4de"];
  const names=["Blue", "Pink", "Gold"];
  let pick=$state(2);
  const cap=[8, 8, 10];
  let booked=$state([1,3,5]);
</script>

<main>
  <article>
    <header><span>Balloon bookings</span><h1>Cloud Seven</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Cloud Seven" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect width="600" height="520" fill={sky}/><path d="M230 331Q14 93 300 41Q588 93 370 331Z" fill={rim}/><path d="M281 331Q192 86 300 41Q413 87 319 331Z" fill={detail}/><rect x="253" y="385" width="91" height="61" fill={land}/><path d="M230 331 258 385M370 331 341 385" stroke={land} stroke-width="9"/>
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
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.74fr 1fr}header{align-self:end}aside{align-self:start}}
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:500 26px Georgia,serif}svg{border-radius:13px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
