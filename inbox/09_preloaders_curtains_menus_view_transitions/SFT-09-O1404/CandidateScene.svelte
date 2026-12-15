<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const [sky,land,rim,detail]=["#321223", "#99282c", "#f9773d", "#ffd388"];
  const names=["Lot", "Stage", "Neon"];
  let pick=$state(0);
  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  let marked=$state([false,false,false]);
  function go(i:number){
    if(prefersReducedMotion.current||!document.startViewTransition){pick=i;return}
    document.startViewTransition(()=>flushSync(()=>{pick=i}));
  }
</script>

<main>
  <article>
    <header><span>Cinema row</span><h1>Night Port</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" aria-label="Cinema row" role="img"><g transform="translate({-pick*57} {-pick*66}) scale({1+pick*.21})"><rect width="600" height="520" fill={sky}/><circle cx="313" cy="252" r="167" fill={rim}/>{#each Array(9) as _,i(i)}<rect x={68*i} y={120+(i*63)%183} width="67" height="510" fill={i%2?land:sky}/><path d="M{39+68*i} 344v130" stroke={detail} stroke-width="29" stroke-dasharray="9 23"/>{/each}<path d="M0 399Q287 329 600 402V530H0" fill="#194456"/><path d="M99 424H373L338 474H139Z" fill="#ecb263"/><path d="M147 413H260V253ZM273 413H349L273 322Z" fill="#ffeed5"/><path d="M26 491H576" stroke="#8dcac7" stroke-width="11" stroke-dasharray="29 51"/></g><rect width="600" height="520" fill={["#fff4a8","#b24b2c","#182167"][pick]} opacity={pick*.11}/>{#if marked[pick]}<circle cx="486" cy="404" r="73" fill="#feedd9" stroke="#9f3116" stroke-width="8" stroke-dasharray="3 5"/><path d="M449 403 478 428 526 368" stroke="#9f3116" stroke-width="22"/>{/if}</svg><div><strong>{names[pick]}</strong><span>Daybook 0{pick+1}</span></div>
    </figure>
    <aside>
<span>Collected · {marked.filter(Boolean).length} / 3</span>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>go(i)}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>marked[pick]=!marked[pick]}>{marked[pick]?'Remove stamp':'Stamp view'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.38fr}header{align-self:end}aside{align-self:start}}
  header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}figure{border-radius:20px;background:var(--tint)}
  nav{display:grid;gap:7px}figure{view-transition-name:journal;border:8px solid var(--ink)}svg{width:100%;max-height:52dvh;display:block}strong{font:italic clamp(26px,4vw,59px) Georgia,serif}div{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}
  article{border-block:6px double var(--ink);padding-block:12px}figure{border-radius:43% 43% 7px 7px;background:#351423;color:#fff0cd}figure div{padding:12px}svg{max-height:53dvh}h1{font:italic clamp(49px,7vw,84px) Georgia,serif}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
