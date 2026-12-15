<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const [sky,land,rim,detail]=["#111b3c", "#45548b", "#889fe6", "#bdecff"];
  const names=["Berg", "Fjord", "Sound"];
  let pick=$state(2);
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
    <header><span>Blue grotto</span><h1>Ice Falls</h1></header>
    <figure>
<svg viewBox="0 0 600 520" fill="none" aria-label="Blue grotto" role="img"><g transform="translate({-pick*50} {-pick*66}) scale({1+pick*.21})"><rect width="600" height="520" fill={sky}/><path d="M0 0H600V520H501L433 196 197 86 124 103 0 520" fill={land}/><path d="M0 0H534L386 193 341 60 214 308 133 82 38 338" fill={rim}/><path d="M0 380H600V520H0" fill={detail}/></g><rect width="600" height="520" fill={["#fff4a8","#b24b2c","#182167"][pick]} opacity={pick*.11}/>{#if marked[pick]}<circle cx="486" cy="404" r="73" fill="#feedd9" stroke="#9f3116" stroke-width="8" stroke-dasharray="3 5"/><path d="M449 403 478 428 526 368" stroke="#9f3116" stroke-width="22"/>{/if}</svg><div><strong>{names[pick]}</strong><span>Daybook 0{pick+1}</span></div>
    </figure>
    <aside>
<span>Collected · {marked.filter(Boolean).length} / 3</span>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>go(i)}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>marked[pick]=!marked[pick]}>{marked[pick]?'Remove stamp':'Stamp view'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}aside{border:1px dashed var(--key);padding:16px}h1{text-transform:uppercase;font-size:clamp(31px,4.1vw,51px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}figure{view-transition-name:journal;border-inline:12px dotted var(--paper)}svg{width:100%;max-height:52dvh;display:block}strong{font:italic clamp(26px,4vw,59px) Georgia,serif}div{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
